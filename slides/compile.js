const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
const T={primary:"283618",secondary:"606c38",accent:"dda15e",light:"fefae0",bg:"FFFFFF"};
function B(s,n){s.addShape(pres.shapes.OVAL,{x:9.3,y:5.1,w:0.4,h:0.4,fill:{color:T.secondary}});s.addText(String(n),{x:9.3,y:5.1,w:0.4,h:0.4,fontSize:12,fontFace:"Arial",color:"FFFFFF",bold:true,align:"center",valign:"middle"})}
function Tb(s,t){s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:10,h:1.05,fill:{color:T.primary}});s.addText(t,{x:0.6,y:0.12,w:8.8,h:0.8,fontSize:30,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true})}

// Slide 1 - Cover
(()=>{
const s=pres.addSlide();s.background={color:T.primary};
s.addShape(pres.shapes.RECTANGLE,{x:0,y:4.6,w:10,h:0.06,fill:{color:T.accent}});
s.addText("医学文献综述助手",{x:0.7,y:1.2,w:8.6,h:1.4,fontSize:42,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true});
s.addText("Medical Literature Review Assistant",{x:0.7,y:2.5,w:8.6,h:0.5,fontSize:18,fontFace:"Arial",color:T.accent});
s.addShape(pres.shapes.LINE,{x:0.7,y:3.2,w:2.5,h:0,line:{color:T.light,width:3}});
s.addText("PRISMA 2020 · PICO框架 · GRADE证据分级 · Cochrane RoB2",{x:0.7,y:3.5,w:8.6,h:0.5,fontSize:15,fontFace:"Microsoft YaHei",color:T.secondary});
s.addText("循证医学标准 | PubMed + Cochrane Library | v1.0.0",{x:0.7,y:4.9,w:8.6,h:0.4,fontSize:12,fontFace:"Microsoft YaHei",color:T.secondary});
})();

// Slide 2 - TOC
(()=>{
const s=pres.addSlide();s.background={color:T.bg};Tb(s,"目录");B(s,2);
[["01","行业痛点","医学文献综述的核心挑战"],["02","核心功能","PICO+PRISMA+GRADE全流程"],["03","六步工作流","从PICO到证据合成"],["04","GRADE体系","证据等级高/中/低/极低"],["05","技术亮点","标准合规·多数据库·可复现"],["06","应用场景","系统评价·Meta·指南支持"]].forEach((it,i)=>{
const y=1.35+i*0.62;
s.addShape(pres.shapes.OVAL,{x:0.6,y,w:0.42,h:0.42,fill:{color:i<3?T.accent:T.secondary}});
s.addText(it[0],{x:0.6,y,w:0.42,h:0.42,fontSize:13,fontFace:"Arial",color:"FFFFFF",bold:true,align:"center",valign:"middle"});
s.addText(it[1],{x:1.2,y:y-0.02,w:3.5,h:0.28,fontSize:17,fontFace:"Microsoft YaHei",color:T.primary,bold:true});
s.addText(it[2],{x:1.2,y:y+0.23,w:3.5,h:0.22,fontSize:11,fontFace:"Microsoft YaHei",color:T.secondary});
});
s.addShape(pres.shapes.RECTANGLE,{x:5.5,y:1.2,w:4.1,h:4.0,fill:{color:T.primary},rectRadius:0.1});
s.addText("PICO\nPRISMA\nGRADE",{x:5.5,y:1.5,w:4.1,h:3.5,fontSize:34,fontFace:"Arial",color:T.accent,bold:true,align:"center",valign:"middle",lineSpacingMultiple:1.2});
})();

// Slide 3 - Pains
(()=>{
const s=pres.addSlide();s.background={color:T.bg};Tb(s,"行业痛点");B(s,3);
[{icon:"📚",title:"文献海量难筛选",desc:"PubMed年均百万篇文献\n人工筛选耗时费力\n容易遗漏关键研究"},{icon:"⚖",title:"质量评价主观",desc:"缺乏统一评价标准\n偏倚风险评估不一致\n证据等级判断混乱"},{icon:"🔄",title:"检索不可复现",desc:"检索策略记录不全\n他人无法复现验证\n学术严谨性存疑"},{icon:"📝",title:"写作规范不熟",desc:"PRISMA 2020标准\nGRADE证据分级\n格式要求繁琐"}].forEach((p,i)=>{
const x=0.4+i*2.35;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y:1.4,w:2.15,h:3.6,fill:{color:T.primary},rectRadius:0.1});
s.addText(p.icon,{x,y:1.6,w:2.15,h:0.8,fontSize:36,align:"center"});
s.addText(p.title,{x:x+0.15,y:2.5,w:1.85,h:0.5,fontSize:17,fontFace:"Microsoft YaHei",color:T.accent,bold:true,align:"center"});
s.addText(p.desc,{x:x+0.15,y:3.1,w:1.85,h:1.6,fontSize:11,fontFace:"Microsoft YaHei",color:"FFFFFF",align:"center",lineSpacingMultiple:1.4});
});
})();

// Slide 4 - Core
(()=>{
const s=pres.addSlide();s.background={color:T.bg};Tb(s,"核心功能");B(s,4);
[{num:"1",title:"PICO框架",desc:"人群/干预/对照/结局\n明确研究问题"},{num:"2",title:"检索策略",desc:"PubMed+Cochrane双库\nMeSH词+自由词"},{num:"3",title:"文献筛选",desc:"PRISMA 2020流程图\n逐阶段记录排除原因"},{num:"4",title:"数据提取",desc:"设计/样本/效应量\nRR/OR/HR+95%CI"},{num:"5",title:"质量评价",desc:"RoB2/NOS/AMSTAR2\n按研究类型匹配"},{num:"6",title:"证据合成",desc:"GRADE证据分级\n高/中/低/极低+A-D"}].forEach((f,i)=>{
const col=i%3,row=Math.floor(i/3),x=0.4+col*3.1,y=1.4+row*2.0;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w:2.9,h:1.8,fill:{color:i%2===0?T.primary:T.secondary},rectRadius:0.08});
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:x+0.12,y:y+0.12,w:0.45,h:0.32,fill:{color:T.accent},rectRadius:0.04});
s.addText(f.num,{x:x+0.12,y:y+0.12,w:0.45,h:0.32,fontSize:12,fontFace:"Arial",color:T.primary,bold:true,align:"center",valign:"middle"});
s.addText(f.title,{x:x+0.12,y:y+0.55,w:2.66,h:0.4,fontSize:17,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true,align:"center"});
s.addText(f.desc,{x:x+0.12,y:y+1.0,w:2.66,h:0.7,fontSize:11,fontFace:"Microsoft YaHei",color:"FFFFFF",align:"center",lineSpacingMultiple:1.3});
});
})();

// Slide 5 - Workflow
(()=>{
const s=pres.addSlide();s.background={color:T.bg};Tb(s,"六步工作流程");B(s,5);
[{num:"1",title:"PICO\n问题定义",desc:"人群/干预\n对照/结局"},{num:"2",title:"检索策略\n制定执行",desc:"MeSH+自由词\n布尔组合"},{num:"3",title:"文献筛选\nPRISMA流程",desc:"去重→标题→\n全文筛选"},{num:"4",title:"数据提取\n质量评价",desc:"效应量+95%CI\nRoB2/AMSTAR2"},{num:"5",title:"证据合成\nGRADE分级",desc:"叙述性/Meta\n高/中/低/极低"},{num:"6",title:"综述撰写\n格式输出",desc:"PRISMA标准\n结构化报告"}].forEach((st,i)=>{
const x=0.3+i*1.58,y=2.1;
s.addShape(pres.shapes.OVAL,{x:x+0.15,y,w:0.9,h:0.9,fill:{color:i===0||i===5?T.accent:T.primary}});
s.addText(st.num,{x:x+0.15,y,w:0.9,h:0.9,fontSize:22,fontFace:"Arial",color:i===0||i===5?T.primary:"FFFFFF",bold:true,align:"center",valign:"middle"});
if(i<5)s.addShape(pres.shapes.LINE,{x:x+1.1,y:y+0.45,w:0.52,h:0,line:{color:T.secondary,width:2}});
s.addText(st.title,{x,y:y+1.0,w:1.4,h:0.7,fontSize:11,fontFace:"Microsoft YaHei",color:T.primary,bold:true,align:"center",lineSpacingMultiple:1.3});
s.addText(st.desc,{x,y:y+1.65,w:1.4,h:0.55,fontSize:9,fontFace:"Microsoft YaHei",color:T.secondary,align:"center",lineSpacingMultiple:1.2});
});
s.addText("默认至少检索2个数据库 · 检索策略完整记录可复现 · 偏倚风险透明标注",{x:0.5,y:4.8,w:9,h:0.4,fontSize:11,fontFace:"Microsoft YaHei",color:T.secondary,italic:true,align:"center"});
})();

// Slide 6 - GRADE
(()=>{
const s=pres.addSlide();s.background={color:T.bg};Tb(s,"GRADE证据等级体系");B(s,6);
[{level:"高",icon:"A",color:"2ecc71",desc:"RCT或高质量观察性研究升级，\n未来研究不太可能改变结论"},{level:"中",icon:"B",color:"3498db",desc:"证据质量有局限性，\n未来研究可能改变结论"},{level:"低",icon:"C",color:"f39c12",desc:"观察性研究或RCT降级，\n未来研究很可能改变结论"},{level:"极低",icon:"D",color:"e74c3c",desc:"病例系列/专家意见，\n任何效应估计均不确定"}].forEach((g,i)=>{
const y=1.3+i*1.0;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.4,y,w:7.5,h:0.9,fill:{color:i%2?T.bg:"f8f8f8"},rectRadius:0.06});
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x:0.5,y:y+0.15,w:1.2,h:0.6,fill:{color:g.color},rectRadius:0.06});
s.addText(`${g.level}证据 (GRADE ${g.icon})`,{x:0.5,y:y+0.15,w:1.2,h:0.6,fontSize:13,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true,align:"center",valign:"middle"});
s.addText(g.desc,{x:1.9,y:y+0.05,w:6,h:0.8,fontSize:11,fontFace:"Microsoft YaHei",color:T.primary,valign:"middle"});
});
})();

// Slide 7 - Highlights
(()=>{
const s=pres.addSlide();s.background={color:T.bg};Tb(s,"技术亮点");B(s,7);
[{icon:"📋",title:"PRISMA 2020",desc:"标准化文献筛选流程\n国际公认报告标准"},{icon:"🔍",title:"多数据库",desc:"PubMed+Cochrane双库\n检索策略完整可复现"},{icon:"⚖",title:"Cochrane RoB2",desc:"偏倚风险评估工具\nRCT质量评价标准"},{icon:"📐",title:"GRADE分级",desc:"证据等级4级体系\n推荐强度A/B/C/D"},{icon:"📊",title:"异质性检测",desc:"I2>50%自动提示\n优先叙述性综合"},{icon:"🔄",title:"可复现检索",desc:"完整记录检索日期/数据库\n关键词组合/过滤器"}].forEach((h,i)=>{
const col=i%3,row=Math.floor(i/3),x=0.4+col*3.1,y=1.4+row*2.0;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w:2.9,h:1.8,fill:{color:row%2===0?T.primary:T.secondary},rectRadius:0.08});
s.addText(h.icon,{x,y:y+0.05,w:2.9,h:0.5,fontSize:26,align:"center"});
s.addText(h.title,{x:x+0.12,y:y+0.6,w:2.66,h:0.4,fontSize:15,fontFace:"Microsoft YaHei",color:T.accent,bold:true,align:"center"});
s.addText(h.desc,{x:x+0.12,y:y+1.05,w:2.66,h:0.65,fontSize:11,fontFace:"Microsoft YaHei",color:"FFFFFF",align:"center",lineSpacingMultiple:1.3});
});
})();

// Slide 8 - Scenarios
(()=>{
const s=pres.addSlide();s.background={color:T.bg};Tb(s,"应用场景");B(s,8);
[{icon:"📖",title:"系统评价与Meta分析",desc:"PICO→PRISMA→数据提取→Meta分析，全流程支持学术论文发表"},{icon:"🔎",title:"临床证据快速检索",desc:"快速检索多数据库，筛选高质量证据，为临床决策提供循证支持"},{icon:"🎓",title:"学位论文文献综述",desc:"按学术规范生成文献综述，含质量评价和证据等级标注"},{icon:"📋",title:"临床指南证据支持",desc:"系统检索和评价指南推荐证据，PRISMA+GRADE双重标准合规"}].forEach((sc,i)=>{
const y=1.45+i*0.95;
s.addShape(pres.shapes.OVAL,{x:0.5,y:y+0.05,w:0.55,h:0.55,fill:{color:T.primary}});
s.addText(sc.icon,{x:0.5,y:y+0.05,w:0.55,h:0.55,fontSize:22,align:"center",valign:"middle"});
s.addText(sc.title,{x:1.25,y,w:3.5,h:0.3,fontSize:16,fontFace:"Microsoft YaHei",color:T.primary,bold:true});
s.addText(sc.desc,{x:1.25,y:y+0.3,w:8.2,h:0.48,fontSize:11,fontFace:"Microsoft YaHei",color:T.secondary,lineSpacingMultiple:1.2});
});
})();

// Slide 9 - Summary
(()=>{
const s=pres.addSlide();s.background={color:T.primary};B(s,9);
s.addShape(pres.shapes.RECTANGLE,{x:0,y:0,w:0.1,h:5.625,fill:{color:T.accent}});
s.addText("医学文献综述助手",{x:0.7,y:0.6,w:8.6,h:0.8,fontSize:34,fontFace:"Microsoft YaHei",color:"FFFFFF",bold:true});
s.addShape(pres.shapes.LINE,{x:0.7,y:1.5,w:2.5,h:0,line:{color:T.accent,width:3}});
[["循证标准","PRISMA 2020 + GRADE\n国际公认方法学框架"],["质量保障","Cochrane RoB2 + AMSTAR2\n多工具按类型匹配评价"],["可复现性","检索策略完整记录\n多数据库保障全面性"],["临床应用","不提供诊疗建议\n客观文献证据供参考"]].forEach((v,i)=>{
const col=i%2,row=Math.floor(i/2),x=0.7+col*4.8,y=1.9+row*1.6;
s.addShape(pres.shapes.ROUNDED_RECTANGLE,{x,y,w:0.5,h:0.5,fill:{color:T.accent},rectRadius:0.05});
s.addText(String(i+1),{x,y,w:0.5,h:0.5,fontSize:16,fontFace:"Arial",color:T.primary,bold:true,align:"center",valign:"middle"});
s.addText(v[0],{x:x+0.65,y,w:3.5,h:0.5,fontSize:18,fontFace:"Microsoft YaHei",color:T.accent,bold:true,valign:"middle"});
s.addText(v[1],{x:x+0.65,y:y+0.5,w:4,h:0.9,fontSize:12,fontFace:"Microsoft YaHei",color:T.secondary,lineSpacingMultiple:1.3});
});
s.addText("GitHub: github.com/libra-sys/medical-literature-review",{x:0.7,y:5.1,w:8.6,h:0.3,fontSize:10,fontFace:"Arial",color:T.secondary});
})();

pres.writeFile({fileName:"./output/medical-literature-review.pptx"}).then(()=>console.log("PPTX done")).catch(e=>console.error(e));
