import json,re
d=json.load(open("docs/research-data/baidu-suggest-2026-12-07.json"))
BUY=re.compile(r"哪个好|哪家好|有哪些|排名|排行|多少钱|价格|报价|费用|品牌|厂家|厂商|公司|供应商|免费|软件|app|APP|平台|系统|方案|解决方案|选型|十大|推荐|对比|怎么选|产品|服务商|招标|采购|下载")
WORK=re.compile(r"模板|表格|表|流程|操作|话术|制度|职责|招聘|总结|考试|试题|答案|证书|培训|简历|面试|工资|待遇|是什么|什么意思|定义|英文|ppt|PPT|论文|心得|岗位|规范|标准|内容|记录|要求|怎么写|范文|报告|ppt")
AI=re.compile(r"ai|AI|智能体|大模型|人工智能|deepseek|DeepSeek|agent|Agent")
rows=[]
for g,seeds in d.items():
    for s,sug in seeds.items():
        sug=sug or []
        b=sum(1 for x in sug if BUY.search(x.replace(s,"",1)) )
        w=sum(1 for x in sug if WORK.search(x.replace(s,"",1)) and not BUY.search(x.replace(s,"",1)))
        a=[x for x in sug if AI.search(x)]
        rows.append((g,s,len(sug),b,w,a,sug))
for g in d:
    print("\n=====",g)
    for r in rows:
        if r[0]!=g: continue
        n=r[2] or 1
        print(f"{r[1]:<10} n={r[2]:>2} 采购{r[3]*100//n:>3}% 作业{r[4]*100//n:>3}%  AI={len(r[5])}  | "+"、".join(x.replace(r[1],"~",1) for x in r[6][:10]))
