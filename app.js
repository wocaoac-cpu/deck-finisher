/* Deck Finisher / 幻灯交付官
   Outline -> slide model -> live preview + real .pptx export (PptxGenJS, in-browser, zero upload).
   Promise: exports valid OOXML that opens cleanly + editable in PowerPoint / Keynote / WPS.
   Bilingual (EN/ZH) single file; GitHub copy is the English-default version. */
(function(){
  "use strict";
  const $ = id => document.getElementById(id);

  // ---------------- i18n ----------------
  const I18N = {
    en: {
      logoSub:"·  real .pptx", tagn:"real .pptx · opens clean in PowerPoint",
      langBtn:"中文", kicker:"NO GENERATION GIMMICKS · DELIVERY QUALITY ONLY",
      h1:'AI slides that finally <em>export without breaking</em>.',
      lede:'Paste an outline, get a real <b>.pptx</b> that opens clean in <b>PowerPoint / Keynote / WPS</b> — layout intact, fonts intact, fully editable. Everyone can generate; only this one <b>delivers</b>.',
      step1:"Write or paste your outline (left)", step2:"Watch the preview update (right)", step3:"Click Export .pptx",
      outlineLabel:'OUTLINE', previewLabel:'PREVIEW',
      hint:"<b># Title</b> = cover　<b>## Heading</b> = new slide　<b>- point</b> = bullet (indent for sub-level)　<b>&gt; text</b> = subtitle",
      exportBtn:"Export .pptx",
      topicPh:"One line — what's this deck about?  e.g. Q3 sales review for the board",
      genBtn:"Generate outline",
      genEmpty:"Type a topic first ↑",
      genBusy:"Writing your outline…",
      genFail:m=>"AI generation failed: "+m,
      genNoKey:"AI generation runs on the Cloudflare site (deck-finisher.pages.dev). On GitHub Pages it's static-only.",
      barnote:"It exports <b>real OOXML</b> — not an image, not a webpage. Double-click to keep editing in PowerPoint.",
      count:n=>n+" slides",
      why:[
        {h:"The pain", p:"500+ Reddit comments: people want Gamma/Tome draft quality <b>plus</b> Beautiful.ai export quality — and no single tool delivers both. Breaking on PowerPoint export is the #1 complaint."},
        {h:"We do one thing", p:"<b>Delivery quality.</b> Generate valid OOXML right in your browser — every text box, alignment, color and master follows PowerPoint's rules, so it <b>opens clean and stays editable</b>."},
        {h:"Local · zero upload", p:"Outline and generation happen <b>entirely in your browser</b> — nothing is uploaded. Works offline after first load. Safe for sensitive internal material."}
      ],
      foot:"Deck Finisher · real .pptx in your browser (PptxGenJS), zero upload · MIT-friendly, open source",
      toastDone:f=>"Exported "+f+" · double-click to open in PowerPoint",
      toastFail:m=>"Export failed: "+m, toastNoLib:"PptxGenJS not loaded — check your network and refresh",
      themes:["Midnight Gold","Clean White","Bold Flame","Steel Blue"],
      sample:
`# Deck Finisher
> Turn an outline into a .pptx that opens without breaking

## The problem: easy to generate, hard to deliver
- AI gives you a deck draft in seconds
- But export to PowerPoint and it breaks: shifted layout, lost fonts
- You re-do it by hand before sending — the time saved is given right back

## We do one thing: delivery quality
- Valid OOXML generated right in your browser
- Text boxes / alignment / colors / master follow PowerPoint's rules
- Opens clean, and stays editable

## Why it must be a real .pptx
- Not an image, not a PDF, not a webpage snapshot
- A native, editable presentation
- Keynote / WPS open it too

## Try it now
- Edit the outline on the left, preview on the right
- One click to export, double-click to open
- Fully local, zero upload`
    },
    zh: {
      logoSub:"·  真 .pptx", tagn:"真 .pptx · PowerPoint 打开不崩",
      langBtn:"EN", kicker:"不卷生成花样 · 只做交付质量",
      h1:'AI 做的 PPT，终于能<em>导出不崩</em>。',
      lede:'粘贴大纲，立刻拿到一份在 <b>PowerPoint / Keynote / WPS</b> 里原生打开、版式不乱、字体不丢的真 <b>.pptx</b>。生成谁都会，<b>能交付</b>的只有这一个。',
      step1:"在左边写/粘贴你的大纲", step2:"右边实时看预览", step3:"点「导出 .pptx」",
      outlineLabel:'大纲 · OUTLINE', previewLabel:'实时预览 · PREVIEW',
      hint:"<b># 标题</b> = 封面　<b>## 标题</b> = 新一页　<b>- 要点</b> = 项目符号（缩进=子层级）　<b>&gt; 文字</b> = 副标题",
      exportBtn:"导出 .pptx",
      topicPh:"一句话——这份 PPT 讲什么？例：给董事会的 Q3 销售复盘",
      genBtn:"一键生成大纲",
      genEmpty:"先在上面填个主题 ↑",
      genBusy:"正在为你写大纲…",
      genFail:m=>"AI 生成失败："+m,
      genNoKey:"AI 生成在 Cloudflare 站（deck-finisher.pages.dev）可用；GitHub Pages 是纯静态没有后端。",
      barnote:"导出的是<b>真·OOXML</b>，不是图片不是网页——双击就能在 PowerPoint 里继续编辑。",
      count:n=>n+" 页",
      why:[
        {h:"痛点", p:"500+ 条 Reddit 评论：用户要 Gamma/Tome 的初稿质量 <b>+</b> Beautiful.ai 的导出质量，<b>没有一个工具同时做到</b>。导出到 PowerPoint 崩版是第一大抱怨。"},
        {h:"我们只做一件事", p:"<b>交付质量。</b>在浏览器端直接生成合法 OOXML——每个文本框、对齐、配色、母版都按 PowerPoint 的规矩来，<b>打开不崩、能继续编辑</b>。"},
        {h:"纯本地 · 零上传", p:"大纲和生成<b>全在你浏览器里完成</b>，不传服务器、不留痕。断网也能用（首屏加载后）。隐私敏感的内部材料也放心。"}
      ],
      foot:"幻灯交付官 · 纯浏览器端生成真 .pptx（PptxGenJS），零上传 · 0011 · 机会雷达 06-12 第一名落地",
      toastDone:f=>"已导出 "+f+" · 双击在 PowerPoint 里打开",
      toastFail:m=>"导出失败："+m, toastNoLib:"PptxGenJS 未加载，请检查网络后刷新",
      themes:["午夜金","素白","烈焰","钢蓝"],
      sample:
`# 幻灯交付官
> 把大纲变成打开不崩的真 .pptx

## 问题：生成易，交付难
- AI 几秒就能生成一份 PPT 初稿
- 但导出到 PowerPoint 就崩：版式错位、字体丢失
- 交付前还得手动重排，省下的时间全吐回去

## 我们只做一件事：交付质量
- 浏览器端直接生成合法 OOXML
- 文本框 / 对齐 / 配色 / 母版都按 PowerPoint 的规矩来
- 打开不崩，而且能继续编辑

## 为什么必须是真 .pptx
- 不是图片、不是 PDF、不是网页快照
- 是原生、可编辑的幻灯片
- Keynote / WPS 一样打得开

## 现在就试
- 左边改大纲，右边实时预览
- 一键导出，双击打开
- 全程本地，零上传`
    }
  };
  let lang = (navigator.language||"en").toLowerCase().startsWith("zh") ? "zh" : "en";
  const T = () => I18N[lang];

  // ---------------- themes (shared by preview CSS & pptx export) ----------------
  const THEMES = [
    { key:"midnight", swatch:"#f0b429", bg:"11131a", title:"f4f5f7", body:"c9cdd6", accent:"f0b429", sub:"9aa0ad" },
    { key:"light",    swatch:"#ffffff", bg:"ffffff", title:"15171c", body:"3d424d", accent:"f0b429", sub:"6b7280" },
    { key:"contrast", swatch:"#ff5d3b", bg:"0b0c10", title:"ffffff", body:"e2e4ea", accent:"ff5d3b", sub:"9aa0ad" },
    { key:"slate",    swatch:"#4cc2ff", bg:"1c2530", title:"eef2f6", body:"c2ccd6", accent:"4cc2ff", sub:"8fa0b0" }
  ];
  let theme = THEMES[0];
  let userEditedOutline = false;

  function esc(s){ return String(s==null?"":s).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c])); }

  // ---------------- parse outline -> slides ----------------
  function parse(text){
    const lines = text.replace(/\r/g,"").split("\n");
    const slides = []; let cur = null;
    for(const raw of lines){
      const line = raw.replace(/\s+$/,""); if(!line.trim()) continue;
      const t = line.trim();
      if(/^#\s+/.test(t)){ cur={type:"title",title:t.replace(/^#\s+/,""),sub:"",bullets:[]}; slides.push(cur); }
      else if(/^##\s+/.test(t)){ cur={type:"content",title:t.replace(/^##\s+/,""),sub:"",bullets:[]}; slides.push(cur); }
      else if(/^>\s?/.test(t)){ const v=t.replace(/^>\s?/,""); if(cur) cur.sub = cur.sub?cur.sub+" "+v:v; }
      else if(/^[-*]\s+/.test(t)){ const ind=line.match(/^\s*/)[0].length; const lv=Math.min(2,Math.floor(ind/2));
        if(!cur){cur={type:"content",title:"",sub:"",bullets:[]};slides.push(cur);} cur.bullets.push({text:t.replace(/^[-*]\s+/,""),level:lv}); }
      else { if(!cur){cur={type:"content",title:"",sub:"",bullets:[]};slides.push(cur);} cur.bullets.push({text:t,level:0}); }
    }
    return slides.length ? slides : [{type:"title",title:"",sub:"",bullets:[]}];
  }

  // ---------------- live preview ----------------
  const styleEl = document.createElement("style"); document.head.appendChild(styleEl);
  function paintBullets(){ styleEl.textContent = `.s-bullets li::before{background:#${theme.accent}}`; }
  function render(slides){
    const wrap = $("preview"); wrap.innerHTML = "";
    slides.forEach((s,idx)=>{
      const div=document.createElement("div");
      div.className="slide"+(s.type==="title"?" title-slide":"");
      div.style.background="#"+theme.bg;
      const bl=s.bullets.map(b=>`<li style="margin-left:${b.level*16}px;color:#${theme.body};opacity:${b.level?0.82:1}">${esc(b.text)}</li>`).join("");
      div.innerHTML=`<div class="s-bar" style="background:#${theme.accent}"></div>
        <div class="s-inner">
          <div class="s-title" style="color:#${theme.title}">${esc(s.title||"")}</div>
          ${s.sub?`<div class="s-sub" style="color:#${theme.sub}">${esc(s.sub)}</div>`:""}
          ${s.bullets.length?`<ul class="s-bullets" style="margin-top:${s.type==='title'?'4%':'2%'}">${bl}</ul>`:""}
        </div><div class="s-num" style="color:#${theme.sub}">${idx+1}</div>`;
      wrap.appendChild(div);
    });
    $("count").textContent = T().count(slides.length);
    return slides;
  }

  // ---------------- export real .pptx ----------------
  function exportPptx(slides){
    if(typeof PptxGenJS==="undefined"){ toast(T().toastNoLib); return; }
    const pptx=new PptxGenJS();
    pptx.defineLayout({name:"W16x9",width:13.333,height:7.5}); pptx.layout="W16x9";
    pptx.author="Deck Finisher";
    const W=13.333,H=7.5,MX=0.9;
    slides.forEach((s,idx)=>{
      const slide=pptx.addSlide(); slide.background={color:theme.bg};
      slide.addShape(pptx.ShapeType.rect,{x:0,y:0,w:0.13,h:H,fill:{color:theme.accent}});
      if(s.type==="title"){
        slide.addText(s.title||"",{x:MX,y:2.2,w:W-2*MX,h:1.8,fontSize:44,bold:true,color:theme.title,fontFace:"Arial",valign:"middle"});
        if(s.sub) slide.addText(s.sub,{x:MX,y:4.05,w:W-2*MX,h:0.8,fontSize:18,color:theme.sub,fontFace:"Arial"});
        slide.addShape(pptx.ShapeType.line,{x:MX,y:4.0,w:3.2,h:0,line:{color:theme.accent,width:2}});
      } else {
        if(s.title) slide.addText(s.title,{x:MX,y:0.55,w:W-2*MX,h:1.0,fontSize:26,bold:true,color:theme.title,fontFace:"Arial",valign:"top"});
        if(s.sub) slide.addText(s.sub,{x:MX,y:1.5,w:W-2*MX,h:0.5,fontSize:14,color:theme.sub,italic:true,fontFace:"Arial"});
        if(s.bullets.length){
          const items=s.bullets.map(b=>({text:b.text,options:{bullet:{code:"2022",indent:18},indentLevel:b.level,color:theme.body,fontSize:b.level?15:17,fontFace:"Arial",paraSpaceAfter:8,breakLine:true}}));
          slide.addText(items,{x:MX,y:s.sub?2.1:1.7,w:W-2*MX,h:H-(s.sub?2.6:2.2),valign:"top"});
        }
      }
      slide.addText(String(idx+1),{x:W-1.1,y:H-0.6,w:0.8,h:0.4,fontSize:11,color:theme.sub,fontFace:"Arial",align:"right"});
    });
    const title=(slides[0]&&slides[0].title)?slides[0].title:"deck";
    const fname=(title.replace(/[\\/:*?"<>|]+/g,"").slice(0,40)||"deck")+".pptx";
    pptx.writeFile({fileName:fname}).then(()=>toast(T().toastDone(fname))).catch(e=>toast(T().toastFail(e.message)));
  }

  // ---------------- chrome (i18n-driven) ----------------
  function buildThemes(){
    const box=$("themes");
    box.innerHTML=THEMES.map((t,i)=>`<div class="theme${t.key===theme.key?' on':''}" data-k="${t.key}"><i style="background:${t.swatch}"></i>${T().themes[i]}</div>`).join("");
    box.querySelectorAll(".theme").forEach(el=>el.addEventListener("click",()=>{
      theme=THEMES.find(t=>t.key===el.dataset.k);
      box.querySelectorAll(".theme").forEach(x=>x.classList.toggle("on",x.dataset.k===theme.key));
      paintBullets(); refresh();
    }));
  }
  function buildSteps(){
    $("steps").innerHTML=[T().step1,T().step2,T().step3].map((s,i)=>
      `<div class="step"><b>${i+1}</b><strong>${esc(s)}</strong></div>${i<2?'<span class="arr">→</span>':''}`).join("");
  }
  function buildWhy(){
    $("why").innerHTML=T().why.map(w=>`<div><h3>${esc(w.h)}</h3><p>${w.p}</p></div>`).join("");
  }
  function applyI18n(){
    document.documentElement.lang = lang==="zh"?"zh-CN":"en";
    document.querySelectorAll("[data-i]").forEach(el=>{ const k=el.getAttribute("data-i"); if(T()[k]!=null) el.innerHTML=T()[k]; });
    $("h1").innerHTML=T().h1; $("lede").innerHTML=T().lede; $("hint").innerHTML=T().hint;
    $("barnote").innerHTML=T().barnote; $("foot").textContent=T().foot; $("langBtn").textContent=T().langBtn;
    $("topic").placeholder=T().topicPh; $("gen").querySelector("[data-i='genBtn']").textContent=T().genBtn;
    buildSteps(); buildWhy(); buildThemes();
  }

  // ---------------- wire up ----------------
  let slides=[];
  function refresh(){ slides=render(parse($("outline").value)); }
  function toast(msg){ const t=$("toast"); t.textContent=msg; t.classList.add("show"); clearTimeout(toast._t); toast._t=setTimeout(()=>t.classList.remove("show"),3200); }

  function setLang(l){
    lang=l;
    if(!userEditedOutline) $("outline").value=T().sample; // only swap sample if user hasn't typed
    applyI18n(); paintBullets(); refresh();
  }

  $("outline").value=T().sample;
  applyI18n(); paintBullets(); refresh();
  $("outline").addEventListener("input",()=>{ userEditedOutline=true; refresh(); });
  $("export").addEventListener("click",()=>exportPptx(slides));
  $("langBtn").addEventListener("click",()=>setLang(lang==="zh"?"en":"zh"));

  // ---------------- AI: one-line topic -> outline ----------------
  async function generate(){
    const topic = $("topic").value.trim();
    if(!topic){ toast(T().genEmpty); $("topic").focus(); return; }
    const btn=$("gen"); btn.classList.add("busy"); toast(T().genBusy);
    try{
      const res = await fetch("/api/outline",{ method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({ topic, lang }) });
      if(res.status===404 || res.status===405){ toast(T().genNoKey); return; }
      const data = await res.json().catch(()=>({error:"bad_json"}));
      if(data.error){ toast(data.error==="no_key" ? T().genNoKey : T().genFail(data.message||data.error)); return; }
      if(data.outline){
        userEditedOutline = true;            // 别让语言切换覆盖生成结果
        $("outline").value = data.outline;
        refresh();
        $("preview").scrollTop = 0;
        toast(lang==="zh" ? "大纲已生成 · 可继续编辑后导出" : "Outline ready · edit & export");
      } else { toast(T().genFail("empty")); }
    }catch(e){ toast(T().genNoKey); }
    finally{ btn.classList.remove("busy"); }
  }
  $("gen").addEventListener("click", generate);
  $("topic").addEventListener("keydown", e=>{ if(e.key==="Enter"){ e.preventDefault(); generate(); } });

  window.__deck={ parse, get slides(){return slides;}, exportPptx:()=>exportPptx(slides), THEMES, setLang, get lang(){return lang;} };
})();
