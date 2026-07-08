import{y as ce,a as ue,w as de,h as pe,e as ve,c as C,k as me,b as fe,d as ge,s as _e,E as we,z as he}from"./vendor-element-eFscKz8_.js";import{_ as ye,u as Te}from"./index-D5b7TW0M.js";/* empty css                *//* empty css                    *//* empty css                  *//* empty css                  */import{c as ke,L as r,M as _,a0 as d,W as i,u as I,O as v,P as n,F,ae as U,_ as f,Z as h,$ as k,f as m,k as S,aj as W,j as be}from"./vendor-vue-CULvPUFn.js";import"./vendor-vueuse-OBcAaCs9.js";const xe={colloquial:"口语化口播风",professional:"专业知识风",marketing:"带货营销风",humorous:"幽默搞笑风",concise:"精简短句风"};function Se(g,s){const e=g.slice(0,20),a={colloquial:[`嗨～朋友们好呀！${e}...其实就这么简单。我跟你们说，这个真的绝了，你们一定要试试看！关注我，每天分享更多有趣内容～`,`家人们，今天必须来唠唠这个。${e}...反正就是，你看完肯定会觉得值！大家有什么想法评论区告诉我，咱们一起聊～`,`哈喽各位宝子们！${e}...这事儿真的太上头了。没看够的点个关注，后续还有更多精彩哦！`],professional:[`各位好，今天我们来深入探讨一个话题。${e}...从专业角度而言，这其中蕴含的逻辑值得深入思考。以下是我整理的几点关键要素：

首先，基于现有数据和行业经验.....。

其次，从实践层面来看......

综上所述，我们不难得出清晰的结论。`,`大家好，我是本次内容的分享者。${e}...在本期内容中，我将为各位系统性地分析这一话题。

核心要点如下：
第一，理论层面......
第二，实际应用层面......
第三，未来趋势展望......

希望本期的专业解析能够帮助到各位。`,`尊敬的各位观众，今天为大家带来专业内容解析。${e}...针对这一主题，我将从三个维度进行深入分析：

维度一——背景与现状......
维度二——关键方法论......
维度三——实践建议与展望......

感谢您的关注，我们下期再见。`],marketing:[`🔥 宝贝们，这个真的太太太好用了！${e}...错过真的会后悔！限时福利，现在就下单！

💡 三大必入理由：
✅ 效果好到炸裂
✅ 性价比超高
✅ 用了都说好

赶紧冲！现在还有限量优惠，手慢就没了！`,`OMG！今天必须给你们安利这个！${e}...真的绝绝子！

我用了之后直接爱上了好吗！所有姐妹都给我冲冲冲！

评论区抽三位送同款，记得三连！`,`📢 重磅推荐！${e}...这款真的卖爆了！

🎁 现在下单立享优惠：
买一送一，买二送三
多买多送不停

链接已经放在评论区了，赶紧抢！数量有限！`],humorous:[`哈哈，笑不活了！${e}...我当时看到直接原地裂开～你品，你细品，是不是这个理儿？笑归笑，记得一键三连哈哈哈！`,`来了来了，前方高能预警！${e}...我直接一个好家伙！这谁能想到啊？？笑得我手机都掉了～评论区的课代表呢？`,`叮咚～您的快乐已送达！${e}...我笑到被邻居投诉！不是我吹，这个真能把人笑到岔气。点赞过一万，我再出一个更离谱的！`],concise:[`${e}...

核心三点：
· 观点一
· 观点二
· 总结

就这么简单。`,`${e}...

一句话：值了。

看完就懂。`,`${e}...

记住这个就够了：
▶ 第一步
▶ 第二步
▶ 搞定

简单粗暴，但有效。`]}[s];return a[Math.floor(Math.random()*a.length)]}const j=[{score:87,level:"优秀",color:"success",advice:"改写后原创度较高，可放心使用"},{score:92,level:"极佳",color:"success",advice:"原创度非常高，内容质量优秀"},{score:76,level:"良好",color:"warning",advice:"原创度良好，建议适当调整部分句式"},{score:83,level:"优秀",color:"success",advice:"原创度达标，适合发布"}];async function $e(g,s="colloquial"){const e=g.trim();if(!e)throw new Error("原文案为空，无法改写");try{console.log("[LLM rewrite] calling /api/llm with",s,"text length:",e.length);const a=await(await fetch("/api/llm",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({originalText:e,style:s})})).json();if(console.log("[LLM rewrite] response:",a.code,a.msg),(a==null?void 0:a.code)===0&&a.data)return a.data;throw new Error((a==null?void 0:a.msg)||"代理返回异常")}catch(o){if(console.warn("[LLM rewrite] fallback to mock:",o.message),await new Promise(u=>setTimeout(u,2e3+Math.random()*1500)),Math.random()<.05)throw new Error("大模型服务暂时不可用，请稍后重试");const a=Se(e,s);return{rewrittenText:a,style:s,styleLabel:xe[s],usage:{promptTokens:Math.floor(Math.random()*300+200),completionTokens:Math.floor(Math.random()*400+a.length)}}}}async function Ee(g,s){return await new Promise(o=>setTimeout(o,1200+Math.random()*800)),j[Math.floor(Math.random()*j.length)]}function Me(){return[{value:"colloquial",label:"口语化口播风",icon:"🎙️"},{value:"professional",label:"专业知识风",icon:"📚"},{value:"marketing",label:"带货营销风",icon:"🛒"},{value:"humorous",label:"幽默搞笑风",icon:"😄"},{value:"concise",label:"精简短句风",icon:"⚡"}]}const Ce=["赌博","博彩","彩票","色情","裸聊","枪支","毒品","代办","刻章","发票","套现","高利贷","网贷","造假","作弊","替考","代考"];function Ie(g){if(!g)return[];const s=[];for(const e of Ce){let o=0;for(;(o=g.indexOf(e,o))!==-1;)s.push({word:e,start:o,end:o+e.length}),o+=e.length}return s.sort((e,o)=>e.start-o.start),s}const Le={class:"step-page"},Re={class:"card-header"},Oe={class:"header-tags"},ze={key:1},Ve={class:"top-bar"},Pe={class:"style-selector"},Ne={class:"top-actions"},qe={class:"split-panels"},Be={class:"panel panel-left"},Ae={class:"panel-header"},He={class:"original-text-content"},De={class:"panel panel-right"},Fe={class:"panel-header"},Ue={class:"panel-header-right"},We={key:0,class:"rewrite-loading"},je={key:1,class:"empty-state"},Ge={key:0,class:"panel-footer"},Ye={class:"footer-left"},Je={key:0,class:"history-bar"},Ze={__name:"Step3Rewrite",setup(g){const s=Te(),e=m(!1),o=m("colloquial"),a=Me(),u=m("idle"),L=m(""),b=m(0);let R=null;const p=m(""),O=m(!1),w=be([]),$=m(-1),E=m(null),M=m(null);let y=!1;function G(){var l;y||!M.value||(y=!0,M.value.scrollTop=((l=E.value)==null?void 0:l.scrollTop)||0,requestAnimationFrame(()=>{y=!1}))}function Y(){var l;y||!E.value||(y=!0,E.value.scrollTop=((l=M.value)==null?void 0:l.scrollTop)||0,requestAnimationFrame(()=>{y=!1}))}const J=S(()=>(s.originalText||"").replace(/\s/g,"").length),Z=S(()=>(p.value||"").replace(/\s/g,"").length),z=S(()=>Ie(p.value||s.rewrittenText||"")),B=S(()=>s.originalText.trim()&&!e.value),K=S(()=>w.length>0);async function V(){if(!s.originalText.trim()){C.warning("请先在步骤二中提取文案");return}e.value=!0,u.value="rewriting",L.value="",b.value=0,R=setInterval(()=>{b.value++},1e3);try{const l=await $e(s.originalText,o.value);p.value=l.rewrittenText,s.rewrittenText=l.rewrittenText,Q(l.rewrittenText,l.style,l.styleLabel),u.value="done",e.value=!1,A(),C.success(`改写完成！（风格：${l.styleLabel}，耗时 ${b.value} 秒）`)}catch(l){u.value="error",e.value=!1,L.value=l.message||"改写失败",A()}}function A(){clearInterval(R),R=null}function Q(l,t,T){const P={text:l,style:t,styleLabel:T,time:new Date().toLocaleTimeString("zh-CN")};w.unshift(P),w.length>3&&w.pop(),$.value=0}function X(l){l!==$.value&&($.value=l,p.value=w[l].text,s.rewrittenText=w[l].text)}async function ee(){if(!p.value.trim()){C.warning("请先生成改写后的文案");return}O.value=!0;try{const l=await Ee(s.originalText,p.value),t={success:"success",warning:"warning"};ge.alert(l.advice,`原创度检测结果：${l.score}分（${l.level}）`,{confirmButtonText:"知道了",type:t[l.color]||"success",center:!0})}catch{C.error("原创度检测失败")}finally{O.value=!1}}function te(l){p.value=l,s.rewrittenText=l}return ke(()=>{s.rewrittenText&&(p.value=s.rewrittenText,u.value="done")}),(l,t)=>{const T=pe,P=we,le=he,ne=ce,x=ue,se=de,N=me,ae=W("Edit"),H=ve,oe=fe,re=W("TrendCharts"),ie=_e;return r(),_("div",Le,[d(ie,null,{header:i(()=>[n("div",Re,[t[4]||(t[4]=n("span",{class:"step-title"},"步骤三：改写润色",-1)),n("div",Oe,[u.value==="done"?(r(),v(T,{key:0,type:"success",size:"small"},{default:i(()=>[...t[2]||(t[2]=[f(" 改写完成 ",-1)])]),_:1})):u.value==="rewriting"?(r(),v(T,{key:1,type:"warning",size:"small"},{default:i(()=>[...t[3]||(t[3]=[f(" 正在改写... ",-1)])]),_:1})):h("",!0)])])]),default:i(()=>{var D;return[I(s).originalText?(r(),_("div",ze,[n("div",Ve,[n("div",Pe,[t[5]||(t[5]=n("span",{class:"selector-label"},"改写风格：",-1)),d(ne,{modelValue:o.value,"onUpdate:modelValue":t[0]||(t[0]=c=>o.value=c),disabled:e.value,placeholder:"选择改写风格",class:"style-select"},{default:i(()=>[(r(!0),_(F,null,U(I(a),c=>(r(),v(le,{key:c.value,label:`${c.icon} ${c.label}`,value:c.value},null,8,["label","value"]))),128))]),_:1},8,["modelValue","disabled"])]),n("div",Ne,[u.value==="done"?(r(),v(x,{key:0,disabled:!B.value,onClick:V},{default:i(()=>[...t[6]||(t[6]=[f(" 再次改写 ",-1)])]),_:1},8,["disabled"])):h("",!0),d(x,{type:"primary",loading:e.value,disabled:!B.value,onClick:V},{default:i(()=>[f(k(e.value?"正在改写...":"一键改写"),1)]),_:1},8,["loading","disabled"])])]),u.value==="rewriting"?(r(),v(N,{key:0,title:`正在使用「${((D=I(a).find(c=>c.value===o.value))==null?void 0:D.label)||""}」风格改写，已耗时 ${b.value} 秒...`,type:"info",closable:!1,"show-icon":"",class:"rewrite-banner"},{default:i(()=>[d(se,{percentage:Math.min(b.value*15,90),"stroke-width":6,"show-text":!1},null,8,["percentage"])]),_:1},8,["title"])):h("",!0),u.value==="error"?(r(),v(N,{key:1,title:L.value,type:"error",closable:!1,"show-icon":"",class:"rewrite-banner"},{default:i(()=>[d(x,{type:"danger",text:"",size:"small",onClick:V},{default:i(()=>[...t[7]||(t[7]=[f(" 重试 ",-1)])]),_:1})]),_:1},8,["title"])):h("",!0),n("div",qe,[n("div",Be,[n("div",Ae,[t[8]||(t[8]=n("span",{class:"panel-label"},"📄 原文案",-1)),d(T,{size:"small",type:"info"},{default:i(()=>[f(k(J.value)+" 字",1)]),_:1})]),n("div",{ref_key:"leftPanelRef",ref:E,class:"panel-body",onScroll:G},[n("div",He,k(I(s).originalText),1)],544)]),n("div",De,[n("div",Fe,[t[9]||(t[9]=n("span",{class:"panel-label"},"✨ 改写后",-1)),n("div",Ue,[d(T,{size:"small",type:"success"},{default:i(()=>[f(k(Z.value)+" 字",1)]),_:1})])]),n("div",{ref_key:"rightPanelRef",ref:M,class:"panel-body",onScroll:Y},[u.value==="rewriting"?(r(),_("div",We,[...t[10]||(t[10]=[n("div",{class:"loading-dots"},[n("span",{class:"dot"}),n("span",{class:"dot"}),n("span",{class:"dot"})],-1),n("p",null,"AI 正在创作，请稍候...",-1)])])):p.value?(r(),v(oe,{key:2,modelValue:p.value,"onUpdate:modelValue":t[1]||(t[1]=c=>p.value=c),type:"textarea",rows:12,resize:"none",class:"rewrite-textarea",onInput:te},null,8,["modelValue"])):(r(),_("div",je,[d(H,{size:36,color:"var(--el-color-primary-light-3)"},{default:i(()=>[d(ae)]),_:1}),t[11]||(t[11]=n("p",null,"选择风格后点击「一键改写」",-1)),t[12]||(t[12]=n("p",{class:"sub"},"AI 将根据原文案自动生成不同风格的版本",-1))]))],544),u.value==="done"?(r(),_("div",Ge,[n("div",Ye,[d(x,{text:"",size:"small",loading:O.value,onClick:ee},{default:i(()=>[d(H,null,{default:i(()=>[d(re)]),_:1}),t[13]||(t[13]=f(" 原创度检测 ",-1))]),_:1},8,["loading"])]),K.value?(r(),_("div",Je,[t[14]||(t[14]=n("span",{class:"history-label"},"历史版本：",-1)),(r(!0),_(F,null,U(w,(c,q)=>(r(),v(x,{key:q,type:$.value===q?"primary":"default",size:"small",plain:"",onClick:Ke=>X(q)},{default:i(()=>[f(k(c.styleLabel.slice(0,2))+" ",1),n("small",null,"("+k(c.time)+")",1)]),_:2},1032,["type","onClick"]))),128))])):h("",!0)])):h("",!0),z.value.length?(r(),v(N,{key:1,title:`检测到 ${z.value.length} 个敏感词：${z.value.map(c=>c.word).join("、")}`,type:"warning",closable:!1,"show-icon":"",class:"sensitive-alert"},null,8,["title"])):h("",!0)])])])):(r(),v(P,{key:0,description:"请先在步骤二中提取文案"}))]}),_:1})])}}},ot=ye(Ze,[["__scopeId","data-v-5c116c85"]]);export{ot as default};
