"use client";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createMap, PLACE_ZOOM, reverseGeocode, searchPlaces, type MapHandle, type PlaceHit } from "@/lib/amap-client";
import type { MapConfig } from "@/lib/amap-service";
import { regionText, type ProjectLocation } from "@/lib/project-rating";

const PICK_FAILED = "这个位置没能解析出地址，请换个点再试，或直接在下面填写。";

/**
 * 项目位置（与生态伙伴系统报备页同一种录入：搜索地点或点地图，带出省、市、区、地址，都可以改）。
 * 官网多一层兜底：没配地图 Key、地图加载失败时，直接手工填写省市和地址也能提交。
 */
export default function LocationPicker({ value, onChange, config }: { value: ProjectLocation; onChange: (v: ProjectLocation) => void; config: MapConfig }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MapHandle | null>(null);
  const latest = useRef({ value, onChange });
  latest.current = { value, onChange };
  const pickSeq = useRef(0);
  const searchSeq = useRef(0);
  const chosen = useRef<string | null>(null); // 刚选中的地点名：留在搜索框里，但不再拿它去搜
  const listId = useId();
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [attempt, setAttempt] = useState(0);
  const [keyword, setKeyword] = useState("");
  const [hits, setHits] = useState<PlaceHit[]>([]);
  const [message, setMessage] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    if (!config || !box.current) return;
    let alive = true;
    let made: MapHandle | null = null;
    setStatus("loading");
    const { lng, lat } = latest.current.value;
    const at = lng !== null && lat !== null ? { lng, lat } : undefined;
    createMap(box.current, config, { center: at, isAlive: () => alive })
      .then((h) => {
        if (!h) return;
        if (!alive) return h.destroy();
        made = map.current = h;
        if (at) h.setMarker(at);
        h.onClick(async (x, y) => {
          const seq = ++pickSeq.current;
          h.setMarker({ lng: x, lat: y });
          setNote("");
          if (chosen.current !== null) { chosen.current = null; setKeyword(""); }
          try {
            const g = await reverseGeocode(x, y);
            if (!g.adcode) throw new Error("no adcode");
            if (alive && seq === pickSeq.current) latest.current.onChange({ ...g, lng: x, lat: y });
          } catch {
            if (!alive || seq !== pickSeq.current) return;
            const prev = latest.current.value;
            h.setMarker(prev.lng !== null && prev.lat !== null ? { lng: prev.lng, lat: prev.lat } : null);
            setNote(PICK_FAILED);
          }
        });
        setStatus("ready");
      })
      .catch(() => alive && setStatus("failed"));
    return () => {
      alive = false;
      made?.destroy();
      if (map.current === made) map.current = null;
    };
  }, [config, attempt]);

  // 搜索：停顿 300 毫秒再查，过期的结果丢掉
  useEffect(() => {
    const q = keyword.trim();
    const seq = ++searchSeq.current;
    if (!config || !q || keyword === chosen.current) { setHits([]); setMessage(""); return; }
    const timer = window.setTimeout(() => {
      searchPlaces(q)
        .then((r) => { if (seq === searchSeq.current) { setHits(r.slice(0, 8)); setMessage(r.length ? "" : "没有找到相关地点"); } })
        .catch(() => { if (seq === searchSeq.current) { setHits([]); setMessage("搜索没有成功，请稍后重试，或直接在下面填写。"); } });
    }, 300);
    return () => window.clearTimeout(timer);
  }, [keyword, config]);

  const choose = useCallback(async (h: PlaceHit) => {
    searchSeq.current++;
    const seq = ++pickSeq.current;
    chosen.current = h.title;
    setKeyword(h.title); setHits([]); setMessage(""); setNote("");
    let { province, city, district, adcode } = h;
    if (!adcode || !province || !city || !district) {
      // 搜索结果缺行政区时用坐标补齐；东莞、中山等本来就没有区，补不上就留空
      try {
        const g = await reverseGeocode(h.lng, h.lat);
        province ||= g.province;
        city ||= g.city;
        if (!district && g.city === city) { district = g.district; adcode = g.adcode || adcode; }
      } catch { /* 省市缺了由表单校验提示补填 */ }
      if (seq !== pickSeq.current) return;
    }
    map.current?.setMarker({ lng: h.lng, lat: h.lat });
    map.current?.setCenter(h.lng, h.lat, PLACE_ZOOM);
    latest.current.onChange({ province, city, district, adcode, address: h.address, lng: h.lng, lat: h.lat });
  }, []);

  // 手工改了省市区，原来的坐标就对不上了：清掉坐标和标记。只改详细地址（补楼栋号）时保留坐标
  const edit = (key: "province" | "city" | "district" | "address", text: string) => {
    if (key === "address") return onChange({ ...value, address: text });
    pickSeq.current++;
    map.current?.setMarker(null);
    onChange({ ...value, [key]: text, adcode: "", lng: null, lat: null });
  };
  const field = (key: "province" | "city" | "district" | "address", label: string, max: number, placeholder: string) => (
    <div className="dp-field">
      <label htmlFor={`dp-loc-${key}`}>{label}</label>
      <input id={`dp-loc-${key}`} maxLength={max} value={value[key]} placeholder={placeholder} onChange={(e) => edit(key, e.target.value)} />
    </div>
  );

  return <>
    {config && <div className="dp-map">
      <div className="dp-field dp-map-search">
        <label htmlFor="dp-map-keyword">搜索项目位置</label>
        <input id="dp-map-keyword" autoComplete="off" maxLength={50} placeholder="输入楼宇、园区或地址，也可以直接点地图" value={keyword}
          onChange={(e) => { chosen.current = null; setKeyword(e.target.value); }}
          onKeyDown={(e) => { if (e.key === "Enter") e.preventDefault(); if (e.key === "Escape") setHits([]); }}
          aria-describedby={listId} />
        <div id={listId} aria-live="polite">
          {hits.length > 0 && <ul className="dp-map-hits" aria-label="候选地点">{hits.map((h) => <li key={h.id}><button type="button" onClick={() => choose(h)}><b>{h.title}</b><span>{regionText({ ...h })}</span></button></li>)}</ul>}
          {message && <small>{message}</small>}
        </div>
      </div>
      <div className="dp-map-canvas" hidden={status === "failed"}><div ref={box} aria-label="项目位置地图" />{status === "loading" && <span>地图加载中…</span>}</div>
      {status === "failed" && <p className="dp-message" role="status">地图没有加载成功，可以直接在下面填写位置。<button type="button" className="dp-link" onClick={() => setAttempt((n) => n + 1)}>重新加载地图</button></p>}
      {note && <p className="dp-message" role="status">{note}</p>}
    </div>}
    <div className="dp-fields dp-fields-3">
      {field("province", "省 *", 40, "如 广东省")}
      {field("city", "市 *", 40, "如 广州市")}
      {field("district", "区（县）", 40, "没有可留空")}
    </div>
    {field("address", "详细地址 *", 200, "街道、门牌或楼宇名称")}
    {config && <div className="dp-fields dp-fields-3">
      {([["经度", value.lng], ["纬度", value.lat], ["行政区划代码", value.adcode]] as const).map(([label, v]) => <div className="dp-field" key={label}><label htmlFor={`dp-ro-${label}`}>{label}</label><input id={`dp-ro-${label}`} readOnly value={v ?? ""} placeholder="地图选点后带出" /></div>)}
    </div>}
  </>;
}
