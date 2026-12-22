// node --test scripts/project-rating.test.cjs — 项目评级 V3.2，用例取自 qm-sale 的 rating.v32.spec.ts，两边结果必须一致。
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const assert = require('node:assert/strict');
const { test } = require('node:test');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(readFileSync(f, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText, f);
const r = Module.createRequire(__filename)(resolve('lib/project-rating.ts'));
const top = { location: 'core', strategic: 4, areaBand: 'a_ge100k', headcountBand: 'h35', guarantee: 'full' };

test('城市档位', () => {
  for (const [p, c, t] of [['北京市', '市辖区', 'tier1'], ['广东省', '广州市', 'tier1'], ['重庆市', '县', 'capital'], ['浙江省', '温州市', 'developed'],
    ['云南省', '红河哈尼族彝族自治州', 'developed'], ['湖北省', '恩施土家族苗族自治州', 'other'], ['', '', 'other']]) assert.equal(r.cityTierOf(p, c), t, c);
});
test('在岗人数选项按城市系数换算', () => {
  const labels = (t) => r.headcountOptions(t).map((o) => o.label);
  assert.deepEqual(labels('tier1'), ['40人及以上', '27—39人', '17—26人', '10—16人', '10人以下']);
  assert.deepEqual(labels('capital'), ['50人及以上', '34—49人', '21—33人', '13—20人', '13人以下']);
  assert.deepEqual(labels('developed'), ['60人及以上', '40—59人', '25—39人', '15—24人', '15人以下']);
  assert.deepEqual(labels('other'), ['71人及以上', '48—70人', '30—47人', '18—29人', '18人以下']);
});
test('计分与等级', () => {
  assert.deepEqual(r.computeV32(top, 'tier1'), { scores: { location: 11, strategic: 4, area: 20, headcount: 35, density: 8, guarantee: 20 }, total: 98, grade: 'A' });
  const low = r.computeV32({ location: 'suburb', strategic: 0, areaBand: 'a_ge100k', headcountBand: 'h12', guarantee: 'lt40' }, 'tier1');
  assert.deepEqual([low.total, low.grade], [40, 'reserve']);
  assert.equal(r.computeV32({ ...top, areaBand: 'a_10k_30k' }, 'other').scores.density, 10);
});
test('输入只收合法代码；电话校验', () => {
  assert.deepEqual(r.parseDraft({ ...top, traffic: 4 }), top);
  assert.equal(r.parseDraft({ ...top, strategic: 3 }), null);
  assert.equal(r.parseDraft(null), null);
  assert.equal(r.isComplete(r.parseDraft({ location: 'core' })), false);
  for (const [s, ok] of [['13800138000', true], ['020-8985 3580', true], ['12345', false], ['abc1234567', false]]) assert.equal(r.validPhone(s), ok, s);
});
