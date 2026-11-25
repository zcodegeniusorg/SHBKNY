import{D as e,On as t,b as n,k as r,mt as i,v as a}from"./Car86Ubo.js";import{y as o}from"#entry";import{t as s}from"./BDNMzG2s.js";import{t as c}from"./BhDuEua8.js";import{t as l}from"./B0lXPXEI.js";import{t as u}from"./CNs_Ozdc.js";import{t as d}from"./CfhGxe9M.js";var f=`<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#061c30">
<title>جولة شبكني</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;700&family=Reem+Kufi:wght@600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@mdi/font@7.4.47/css/materialdesignicons.min.css">
<style>
:root{
  --bg:#f2f5f9; --card:#ffffff; --ink:#132030; --muted:#5a6678; --line:#e0e6ee;
  --navy:#061c30; --navy-2:#0b4a63; --mint:#7ff0dc; --sky:#6fd3ff;
  --c-cust:#0aa0b8; --c-merch:#e8891c; --c-inf:#d9467c; --c-own:#c9a227;
  --soft-cust:#e0f5f8; --soft-merch:#fdf0e1; --soft-inf:#fbe6ee; --soft-own:#f8f1d9;
  --ok:#14a38b; --part:#e3a127; --todo:#c3ccd8;
  --shadow:0 12px 32px rgba(6,28,48,.09); --shadow-lg:0 22px 50px rgba(6,28,48,.18);
}
@media (prefers-color-scheme: dark){
  :root:not([data-theme="light"]){
    --bg:#0c121a; --card:#151f2b; --ink:#e7edf5; --muted:#9db0c4; --line:#253447;
    --soft-cust:#10323b; --soft-merch:#3a2a15; --soft-inf:#3a1b28; --soft-own:#352d14;
    --todo:#3a4a5e; --shadow:0 12px 32px rgba(0,0,0,.35); --shadow-lg:0 22px 50px rgba(0,0,0,.5);
  }
}
:root[data-theme="dark"]{
  --bg:#0c121a; --card:#151f2b; --ink:#e7edf5; --muted:#9db0c4; --line:#253447;
  --soft-cust:#10323b; --soft-merch:#3a2a15; --soft-inf:#3a1b28; --soft-own:#352d14;
  --todo:#3a4a5e; --shadow:0 12px 32px rgba(0,0,0,.35); --shadow-lg:0 22px 50px rgba(0,0,0,.5);
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"IBM Plex Sans Arabic",Tahoma,sans-serif;line-height:1.85;font-size:17px;overflow-x:hidden;
  background-image:radial-gradient(circle at 1px 1px,color-mix(in srgb,var(--muted) 18%,transparent) 1px,transparent 0);background-size:22px 22px}
a{color:var(--c-cust);font-weight:500;text-decoration:none;overflow-wrap:anywhere}
a:hover{text-decoration:underline}
.wrap{max-width:1080px;margin:0 auto;padding:0 16px}
.kufi{font-family:"Reem Kufi","IBM Plex Sans Arabic",sans-serif;word-spacing:.18em}
section,[id^="s"]{scroll-margin-top:64px}

/* ===== top progress + nav ===== */
.progress{position:fixed;top:0;right:0;height:4px;width:0;background:linear-gradient(90deg,var(--c-own),var(--c-inf),var(--c-merch),var(--c-cust));z-index:40}
.nav{position:sticky;top:0;z-index:30;background:color-mix(in srgb,var(--navy) 88%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,.08)}
.nav .wrap{display:flex;gap:6px;overflow-x:auto;padding-top:9px;padding-bottom:9px;scrollbar-width:none}
.nav .wrap::-webkit-scrollbar{display:none}
.nav a{white-space:nowrap;color:#cfe3ee;font-size:.88rem;padding:4px 13px;border-radius:99px;transition:background .2s,color .2s}
.nav a:hover,.nav a.on{background:rgba(127,240,220,.16);color:var(--mint);text-decoration:none}

/* ===== hero ===== */
.dark{position:relative;overflow:hidden;color:#fff;background:radial-gradient(900px 480px at 85% -10%,#0f6a86 0,transparent 60%),radial-gradient(700px 400px at 0% 110%,#123c6a 0,transparent 60%),linear-gradient(135deg,var(--navy),var(--navy-2))}
.dark a{color:var(--mint)}
.blob{position:absolute;border-radius:50%;opacity:.17;animation:float 9s ease-in-out infinite;pointer-events:none}
.b1{width:280px;height:280px;background:var(--mint);top:-80px;left:-60px}
.b2{width:170px;height:170px;background:#ffd27a;bottom:-60px;left:30%;animation-delay:-3s}
.b3{width:120px;height:120px;background:var(--sky);top:38%;right:4%;animation-delay:-6s}
@keyframes float{50%{transform:translateY(-18px) scale(1.05)}}
.hero .wrap{position:relative;display:grid;grid-template-columns:1.25fr .75fr;gap:28px;align-items:center;padding-top:56px;padding-bottom:56px}
.eyebrow{display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);padding:4px 14px;border-radius:99px;font-size:.88rem}
.hero h1{font-size:clamp(2.2rem,6.2vw,3.5rem);line-height:1.25;margin:16px 0 10px}
.grad{background:linear-gradient(90deg,var(--mint),var(--sky));-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{opacity:.92;font-size:1.06rem;margin:0}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:24px}
.stat{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:12px 6px;text-align:center;transition:transform .25s,background .25s}
.stat:hover{transform:translateY(-4px);background:rgba(255,255,255,.13)}
.stat i{font-size:1.5rem;color:var(--mint)}
.stat b{display:block;font-size:1.8rem;line-height:1.2}
.stat span{font-size:.8rem;opacity:.85}
.demo{display:flex;gap:10px;align-items:flex-start;margin-top:18px;background:rgba(255,210,122,.14);border:1px solid rgba(255,210,122,.35);border-radius:12px;padding:10px 14px;font-size:.95rem}
.demo i{color:#ffd27a;font-size:1.35rem;line-height:1.4}
.hero-phones{position:relative;height:440px}
.hero-phones .phone{position:absolute}
.hero-phones .p1{right:6%;top:0;transform:rotate(-6deg);animation:float 7s ease-in-out infinite}
.hero-phones .p2{left:2%;top:46px;transform:rotate(7deg);animation:float 8s ease-in-out infinite;animation-delay:-3s}

/* ===== phone mockup ===== */
.phone{width:210px;border-radius:34px;padding:9px;background:linear-gradient(145deg,#2b3646,#0b121c);box-shadow:var(--shadow-lg),inset 0 0 0 2px rgba(255,255,255,.08)}
.phone .scr{position:relative;border-radius:26px;overflow:hidden;aspect-ratio:9/18;background:#fff}
.phone .scr:before{content:"";position:absolute;top:7px;left:50%;transform:translateX(-50%);width:62px;height:16px;border-radius:12px;background:#0b121c;z-index:2}
.phone img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
.phone-cap{text-align:center;font-size:.82rem;color:var(--muted);margin-top:10px}

/* ===== section headers ===== */
section{position:relative;padding:72px 0 24px}
.sh{text-align:center;margin:0 auto 30px;max-width:680px}
.pill{display:inline-flex;align-items:center;gap:6px;font-size:.82rem;font-weight:700;padding:3px 14px;border-radius:99px;background:var(--soft-cust);color:var(--c-cust)}
.sh h2{font-size:clamp(1.7rem,4.6vw,2.4rem);line-height:1.3;margin:10px 0 6px}
.sh h2:after{content:"";display:block;width:84px;height:5px;border-radius:5px;margin:12px auto 0;background:linear-gradient(90deg,var(--c-own),var(--c-inf),var(--c-merch),var(--c-cust))}
.sh p{color:var(--muted);margin:10px 0 0}
.dark .sh p{color:#c9dbe6}
.dark .pill{background:rgba(127,240,220,.15);color:var(--mint)}

/* ===== who: hub ===== */
.hub{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.who{--c:var(--c-cust);--s:var(--soft-cust);position:relative;background:var(--card);border-radius:20px;padding:22px 18px 18px;box-shadow:var(--shadow);border:1px solid var(--line);overflow:hidden;transition:transform .3s,box-shadow .3s}
.who:before{content:"";position:absolute;inset:0 0 auto 0;height:5px;background:var(--c)}
.who:hover{transform:translateY(-6px);box-shadow:var(--shadow-lg)}
.who .ic{width:58px;height:58px;border-radius:18px;display:grid;place-items:center;font-size:1.9rem;color:#fff;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 60%,#000));box-shadow:0 10px 22px color-mix(in srgb,var(--c) 40%,transparent);margin-bottom:12px}
.who b{display:block;font-size:1.15rem}
.who span{color:var(--muted);font-size:.94rem;line-height:1.7;display:block;margin-top:4px}
.who .bg{position:absolute;left:-14px;bottom:-26px;font-size:7rem;color:var(--c);opacity:.07}
.m{--c:var(--c-merch);--s:var(--soft-merch)} .i{--c:var(--c-inf);--s:var(--soft-inf)} .o{--c:var(--c-own);--s:var(--soft-own)}

/* ===== accounts ===== */
.band-white{background:var(--card);border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.roles{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.role{--c:var(--c-cust);background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:var(--shadow);transition:transform .3s,box-shadow .3s;display:flex;flex-direction:column}
.role:hover{transform:translateY(-6px);box-shadow:var(--shadow-lg)}
.role .cover{position:relative;height:120px;background-size:cover;background-position:center}
.role .cover:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,color-mix(in srgb,var(--c) 75%,transparent))}
.role .cover.adm{background:linear-gradient(135deg,var(--navy),var(--navy-2));display:grid;place-items:center}
.role .cover.adm:after{background:radial-gradient(circle at 50% 120%,color-mix(in srgb,var(--c) 55%,transparent),transparent 70%)}
.role .cover.adm i{font-size:3.4rem;color:#ffe08a;animation:float 6s ease-in-out infinite;position:relative;z-index:1}
.role .who-tag{position:absolute;bottom:10px;right:12px;z-index:1;color:#fff;font-weight:700;font-size:.85rem;display:flex;align-items:center;gap:6px;text-shadow:0 1px 6px rgba(0,0,0,.4)}
.role .body{padding:14px 16px 16px;flex:1;display:flex;flex-direction:column;gap:8px}
.role h3{margin:0;font-size:1.05rem}
.role .lnk{display:inline-flex;align-items:center;gap:6px;font-size:.92rem;color:var(--c)}
.copy{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:8px;background:color-mix(in srgb,var(--c) 10%,var(--card));border:1px dashed color-mix(in srgb,var(--c) 45%,transparent);border-radius:12px;padding:7px 10px;cursor:pointer;font:inherit;color:var(--ink);width:100%;transition:background .2s}
.copy:hover{background:color-mix(in srgb,var(--c) 18%,var(--card))}
.copy code{font-family:Consolas,monospace;font-size:.82rem;direction:ltr;overflow-wrap:anywhere;text-align:left}
.copy i{color:var(--c);font-size:1.15rem}
.role.o{border:2px solid var(--c-own)}
.pw{display:flex;gap:10px;align-items:center;justify-content:center;margin:20px auto 0;max-width:720px;background:var(--soft-own);border-radius:14px;padding:10px 16px;font-size:.95rem}
.pw i{color:var(--c-own);font-size:1.4rem}
.toast{position:fixed;bottom:22px;left:50%;transform:translate(-50%,30px);opacity:0;background:var(--navy);color:#fff;padding:8px 18px;border-radius:99px;font-size:.92rem;transition:all .3s;z-index:50;pointer-events:none}
.toast.show{opacity:1;transform:translate(-50%,0)}

/* ===== chapters (tour) ===== */
.chap{--c:var(--c-cust);--s:var(--soft-cust);position:relative;background:var(--card);border-radius:24px;box-shadow:var(--shadow);border:1px solid var(--line);overflow:hidden;margin-bottom:28px}
.chap-head{position:relative;display:flex;align-items:center;gap:14px;padding:20px 22px;color:#fff;background:linear-gradient(120deg,var(--c),color-mix(in srgb,var(--c) 55%,var(--navy)));overflow:hidden}
.chap-head .ic{flex:none;width:58px;height:58px;border-radius:18px;display:grid;place-items:center;font-size:1.9rem;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.3);backdrop-filter:blur(4px)}
.chap-head h3{font-family:"IBM Plex Sans Arabic",sans-serif!important;font-weight:700;word-spacing:0;margin:0;font-size:clamp(1.25rem,3.4vw,1.6rem);line-height:1.3}
.chap-head small{display:block;opacity:.9;font-size:.86rem}
.chap-head .num{position:absolute;left:18px;top:-24px;font-size:8rem;line-height:1;opacity:.16;font-weight:700}
.time{display:inline-flex;align-items:center;gap:4px;background:rgba(255,255,255,.2);border-radius:99px;padding:1px 10px;font-size:.8rem;margin-inline-start:6px}
.chap-body{display:grid;grid-template-columns:1fr auto;gap:26px;padding:22px;align-items:center}
.chap-body.solo{grid-template-columns:1fr}
.steps{list-style:none;margin:0;padding:0;counter-reset:s}
.steps li{position:relative;padding:0 46px 14px 0;counter-increment:s}
.steps li:before{content:counter(s);position:absolute;right:0;top:0;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:700;color:var(--c);background:var(--s);border:2px solid var(--c)}
.steps li:not(:last-child):after{content:"";position:absolute;right:15px;top:34px;bottom:2px;width:2px;background:color-mix(in srgb,var(--c) 30%,transparent)}
.steps li a{color:var(--c)}
.note{display:flex;gap:10px;margin-top:10px;background:var(--s);border-radius:14px;padding:10px 14px;font-size:.95rem}
.note i{color:var(--c);font-size:1.35rem;line-height:1.35}
.phones{display:flex;gap:0;justify-content:center}
.phones .phone + .phone{margin-right:-40px;margin-top:40px;transform:rotate(5deg)}
.phones .phone:first-child{transform:rotate(-3deg);position:relative;z-index:1}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px}
.tile{display:flex;gap:12px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;color:var(--ink);transition:transform .25s,border-color .25s,box-shadow .25s}
.tile:hover{transform:translateY(-4px);border-color:var(--c);box-shadow:var(--shadow);text-decoration:none}
.tile .ti{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:1.4rem;color:var(--c);background:var(--s)}
.tile b{display:block;font-size:1rem;color:var(--ink)}
.tile span{display:block;font-size:.88rem;color:var(--muted);line-height:1.6}
.lead-in{margin:0 0 14px}
.code{font-family:Consolas,monospace;font-size:.86em;direction:ltr;unicode-bidi:embed;background:var(--s);color:var(--c);padding:2px 8px;border-radius:7px}

/* owner band */
.own{padding:80px 0 72px}
.own .crown{display:inline-grid;place-items:center;width:78px;height:78px;border-radius:24px;font-size:2.6rem;color:#1a1300;background:linear-gradient(135deg,#ffe08a,var(--c-own));box-shadow:0 0 0 8px rgba(255,224,138,.12),0 16px 40px rgba(201,162,39,.45);animation:pulse 3s ease-in-out infinite}
@keyframes pulse{50%{box-shadow:0 0 0 16px rgba(255,224,138,.04),0 16px 40px rgba(201,162,39,.45)}}
.own .sh{margin-bottom:26px}
.key{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(90deg,#ffe08a,var(--c-own));color:#1a1300;font-weight:700;font-size:.82rem;padding:3px 14px;border-radius:99px}
.glass{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.gt{display:flex;flex-direction:column;gap:8px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);border-radius:18px;padding:16px;color:#fff;transition:transform .25s,background .25s,border-color .25s}
.gt:hover{transform:translateY(-5px);background:rgba(255,255,255,.12);border-color:rgba(255,224,138,.55);text-decoration:none}
.gt i{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font-size:1.5rem;color:#ffe08a;background:rgba(255,224,138,.13)}
.gt b{font-size:1.02rem}
.gt span{font-size:.88rem;color:#c9dbe6;line-height:1.65}
.gt.big{grid-column:span 2;background:linear-gradient(135deg,rgba(255,224,138,.16),rgba(255,255,255,.05));border-color:rgba(255,224,138,.4)}
.frank{display:flex;gap:12px;margin-top:18px;background:rgba(255,210,122,.12);border:1px solid rgba(255,210,122,.35);border-radius:16px;padding:14px 16px;color:#f3e7c8}
.frank i{color:#ffd27a;font-size:1.5rem;line-height:1.3}

/* ===== status ===== */
.status{display:grid;grid-template-columns:260px 1fr;gap:28px;align-items:center}
.donut{position:relative;width:240px;height:240px;margin:0 auto}
.donut svg{transform:rotate(-90deg)}
.donut circle{fill:none;stroke-width:26}
.donut .seg{transition:stroke-dasharray 1.6s cubic-bezier(.2,.8,.2,1)}
.donut .mid{position:absolute;inset:0;display:grid;place-items:center;text-align:center}
.donut .mid b{display:block;font-size:2.6rem;line-height:1}
.donut .mid span{font-size:.85rem;color:var(--muted)}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.col{--c:var(--ok);background:var(--card);border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:var(--shadow)}
.col.p{--c:var(--part)} .col.t{--c:var(--todo)}
.col h3{display:flex;align-items:center;gap:8px;margin:0;padding:12px 16px;font-size:1.02rem;background:color-mix(in srgb,var(--c) 16%,var(--card));border-bottom:3px solid var(--c)}
.col h3 .n{margin-inline-start:auto;background:var(--c);color:#fff;border-radius:99px;padding:0 10px;font-size:.85rem}
.col ul{list-style:none;margin:0;padding:12px 16px}
.col li{display:flex;gap:8px;margin-bottom:9px;line-height:1.6;font-size:.93rem}
.col li i{flex:none;color:var(--c);font-size:1.15rem}
.col.t li i{color:var(--muted)}
.hint{color:var(--muted);font-size:.88rem;text-align:center;margin-top:14px}

/* ===== decisions ===== */
.band-soft{background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--c-cust) 9%,transparent) 30%,color-mix(in srgb,var(--c-own) 9%,transparent))}
.decs{display:grid;grid-template-columns:1fr 1fr;gap:18px}
.dec{--c:var(--c-cust);position:relative;background:var(--card);border-radius:22px;padding:22px;box-shadow:var(--shadow);border:1px solid var(--line);overflow:hidden;transition:transform .3s,box-shadow .3s}
.dec:hover{transform:translateY(-5px);box-shadow:var(--shadow-lg)}
.dec:before{content:"";position:absolute;inset:0 0 auto 0;height:5px;background:var(--c)}
.dec .top{display:flex;align-items:center;gap:12px}
.dec .nb{flex:none;width:50px;height:50px;border-radius:16px;display:grid;place-items:center;color:#fff;font-size:1.5rem;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 55%,#000));box-shadow:0 10px 22px color-mix(in srgb,var(--c) 35%,transparent)}
.dec h3{margin:0;font-size:1.15rem}
.dec .opens{display:inline-flex;align-items:center;gap:4px;font-size:.8rem;color:var(--c);font-weight:500}
.dec .why{color:var(--muted);font-size:.95rem;margin:12px 0}
.dec .ask{position:relative;background:color-mix(in srgb,var(--c) 11%,var(--card));border-radius:16px 16px 4px 16px;padding:12px 14px;font-size:.97rem}
.dec .ask b{display:flex;align-items:center;gap:6px;color:var(--c);font-size:.85rem;margin-bottom:2px}
.dec .bgn{position:absolute;left:12px;bottom:-30px;font-size:7rem;font-weight:700;color:var(--c);opacity:.07;line-height:1}

/* ===== closing ===== */
.close{padding:64px 0 48px;text-align:center}
.close h2{font-size:clamp(1.6rem,4.6vw,2.3rem);margin:12px 0 8px}
.close p{max-width:640px;margin:0 auto;color:#c9dbe6}
.cta{display:inline-flex;align-items:center;gap:8px;margin-top:20px;background:linear-gradient(90deg,var(--mint),var(--sky));color:var(--navy)!important;font-weight:700;padding:10px 24px;border-radius:99px;box-shadow:0 12px 30px rgba(111,211,255,.3);transition:transform .2s}
.cta:hover{transform:translateY(-3px);text-decoration:none}
.small{font-size:.82rem;color:#9fb6c7;margin-top:28px}

/* ===== reveal ===== */
.rv{opacity:0;transform:translateY(28px);transition:opacity .75s ease,transform .75s ease}
.rv.in{opacity:1;transform:none}
@media (prefers-reduced-motion: reduce){
  .rv{opacity:1;transform:none;transition:none}
  .blob,.role .cover.adm i,.hero-phones .phone,.own .crown{animation:none}
  html{scroll-behavior:auto}
}

/* ===== responsive ===== */
@media (max-width:900px){
  .hero .wrap{grid-template-columns:1fr}
  .hero-phones{height:330px;max-width:380px;margin:0 auto;width:100%}
  .hero-phones .phone{width:160px;border-radius:28px;padding:7px}
  .hub,.roles{grid-template-columns:1fr 1fr}
  .glass{grid-template-columns:1fr 1fr}
  .status{grid-template-columns:1fr}
  .cols,.decs{grid-template-columns:1fr}
  .chap-body{grid-template-columns:1fr}
}
@media (max-width:560px){
  body{font-size:16px}
  section{padding:56px 0 16px}
  .stats{grid-template-columns:1fr 1fr}
  .hub{grid-template-columns:1fr 1fr;gap:10px}
  .who{padding:16px 14px 14px}.who .ic{width:48px;height:48px;font-size:1.5rem;border-radius:14px}
  .who span{font-size:.86rem}
  .roles{grid-template-columns:1fr}
  .role{flex-direction:row}
  .role .cover{width:110px;height:auto;flex:none}
  .role .who-tag{right:8px;bottom:8px;font-size:.76rem}
  .role .body{padding:12px}
  .glass{grid-template-columns:1fr 1fr;gap:10px}
  .gt{padding:12px;gap:6px}
  .gt i{width:40px;height:40px;font-size:1.3rem}
  .gt b{font-size:.95rem}
  .gt span{font-size:.8rem;line-height:1.55}
  .copy code{font-size:.74rem}
  .chap-head{padding:16px}
  .chap-head .ic{width:48px;height:48px;font-size:1.5rem}
  .chap-body{padding:16px}
  .phone{width:180px}
  .phones .phone{width:150px;border-radius:26px;padding:7px}
  .phones .phone + .phone{margin-right:-30px}
  .donut{width:200px;height:200px}.donut svg{width:200px;height:200px}
  .dec{padding:18px}
}
</style>
</head>
<body>
<div class="progress" id="progress"></div>

<!-- ============ HERO ============ -->
<header class="dark hero">
  <span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>
  <div class="wrap">
    <div>
      <span class="eyebrow"><i class="mdi mdi-compass-outline"></i> جولة 15 دقيقة</span>
      <h1 class="kufi">شبكني — <span class="grad">جولة في موقعك</span></h1>
      <p>أعددنا لك هذه الصفحة لنمرّ معًا على موقعك. نرى الموقع أولًا بعين كل من يستخدمه، ثم نصل إلى دورك أنت، ثم نخبرك بصراحة بما اكتمل وما بقي، وأخيرًا القرارات التي نحتاجها منك. يمكنك أيضًا أن ترجع إليها وحدك بعد الاجتماع.</p>
      <div class="stats">
        <div class="stat"><i class="mdi mdi-storefront-outline"></i><b data-count="6">6</b><span>متاجر</span></div>
        <div class="stat"><i class="mdi mdi-package-variant"></i><b data-count="60">60</b><span>منتجًا</span></div>
        <div class="stat"><i class="mdi mdi-account-star-outline"></i><b data-count="14">14</b><span>مسوّقًا ظاهرًا</span></div>
        <div class="stat"><i class="mdi mdi-bullhorn-outline"></i><b data-count="7">7</b><span>حملات مفتوحة</span></div>
      </div>
      <div class="demo"><i class="mdi mdi-flask-outline"></i><div><strong>كل ما ستراه بيانات تجريبية</strong> وضعناها للعرض. لا يوجد عميل حقيقي ولا مال حقيقي.</div></div>
    </div>
    <div class="hero-phones" aria-hidden="true">
      <div class="phone p1"><div class="scr"><img src="/images/tour/m-store.jpg" alt=""></div></div>
      <div class="phone p2"><div class="scr"><img src="/images/tour/m-influencer.jpg" alt=""></div></div>
    </div>
  </div>
</header>

<nav class="nav"><div class="wrap">
  <a href="#who">ما هو شبكني</a><a href="#accounts">الحسابات</a><a href="#s1">العميل</a><a href="#s2">التاجر</a><a href="#s3">المسوّق</a><a href="#s4">دورك</a><a href="#s5">أين نحن</a><a href="#s6">المطلوب منك</a>
</div></nav>

<main>

<!-- ============ WHO ============ -->
<section id="who"><div class="wrap">
  <div class="sh rv"><span class="pill"><i class="mdi mdi-store-search-outline"></i> البداية</span><h2 class="kufi">ما هو شبكني؟</h2><p>سوق إلكتروني يجمع متاجر كثيرة في مكان واحد. يدخله أربعة أنواع من الناس، ولكل منهم دور:</p></div>
  <div class="hub">
    <div class="who rv"><span class="ic"><i class="mdi mdi-shopping-outline"></i></span><b>العميل</b><span>يتصفح ويشتري.</span><i class="mdi mdi-shopping-outline bg"></i></div>
    <div class="who m rv"><span class="ic"><i class="mdi mdi-storefront-outline"></i></span><b>التاجر</b><span>يفتح متجرًا ويبيع.</span><i class="mdi mdi-storefront-outline bg"></i></div>
    <div class="who i rv"><span class="ic"><i class="mdi mdi-account-star-outline"></i></span><b>المسوّق</b><span>يسميه الموقع «المشهور». ينشر روابط المنتجات ويأخذ عمولة على المبيعات التي تأتي منه.</span><i class="mdi mdi-account-star-outline bg"></i></div>
    <div class="who o rv"><span class="ic"><i class="mdi mdi-shield-crown-outline"></i></span><b>أنت، المالك</b><span>تقبل المتاجر وتتحكم في واجهة الموقع وتراقب المنصة.</span><i class="mdi mdi-shield-crown-outline bg"></i></div>
  </div>
</div></section>

<!-- ============ ACCOUNTS ============ -->
<section id="accounts" class="band-white"><div class="wrap">
  <div class="sh rv"><span class="pill"><i class="mdi mdi-account-key-outline"></i> قبل أن نبدأ</span><h2 class="kufi">الحسابات التجريبية</h2><p>الموقع: <a href="https://shbkny.app-super.com" target="_blank" rel="noopener">shbkny.app-super.com</a>، والدخول من <a href="https://shbkny.app-super.com/login" target="_blank" rel="noopener">صفحة تسجيل الدخول</a>. اضغط على أي بريد لنسخه.</p></div>
  <div class="roles">
    <div class="role rv">
      <div class="cover" style="background-image:url('/images/tour/home.jpg');background-position:center 40%"><span class="who-tag"><i class="mdi mdi-shopping-outline"></i> العميل</span></div>
      <div class="body"><h3>يتسوّق ويشتري</h3><a class="lnk" href="https://shbkny.app-super.com/" target="_blank" rel="noopener"><i class="mdi mdi-open-in-new"></i> الصفحة الرئيسية</a>
        <button class="copy" data-copy="customer1@shbkny.demo"><code>customer1@shbkny.demo</code><i class="mdi mdi-content-copy"></i></button></div>
    </div>
    <div class="role m" style="--c:var(--c-merch)">
      <div class="cover" style="background-image:url('https://api-shbkny.app-super.com/storage/stores/RrFCXLwFyyjr7xIhGvvPVhwYcrbyMm65/img.jpg')"><span class="who-tag"><i class="mdi mdi-storefront-outline"></i> التاجر</span></div>
      <div class="body"><h3>صاحب متجر «نفحات المباركية»</h3><a class="lnk" href="https://shbkny.app-super.com/account/store" target="_blank" rel="noopener"><i class="mdi mdi-open-in-new"></i> لوحة متجره</a>
        <button class="copy" data-copy="merchant3@shbkny.demo"><code>merchant3@shbkny.demo</code><i class="mdi mdi-content-copy"></i></button></div>
    </div>
    <div class="role i" style="--c:var(--c-inf)">
      <div class="cover" style="background-image:url('https://api-shbkny.app-super.com/storage/influencers/covers/fatima.otaibi.jpg')"><span class="who-tag"><i class="mdi mdi-account-star-outline"></i> المسوّق</span></div>
      <div class="body"><h3>فاطمة العتيبي</h3><a class="lnk" href="https://shbkny.app-super.com/fatima.otaibi" target="_blank" rel="noopener"><i class="mdi mdi-open-in-new"></i> صفحتها العامة</a>
        <button class="copy" data-copy="fatima.otaibi@shbkny.demo"><code>fatima.otaibi@shbkny.demo</code><i class="mdi mdi-content-copy"></i></button></div>
    </div>
    <div class="role o" style="--c:var(--c-own)">
      <div class="cover adm"><i class="mdi mdi-shield-crown-outline"></i><span class="who-tag"><i class="mdi mdi-crown-outline"></i> المالك</span></div>
      <div class="body"><h3>لوحة الإدارة</h3><a class="lnk" href="https://shbkny.app-super.com/admin" target="_blank" rel="noopener"><i class="mdi mdi-open-in-new"></i> لوحة الإدارة</a>
        <button class="copy" data-copy="admin@shbkny.com"><code>admin@shbkny.com</code><i class="mdi mdi-content-copy"></i></button></div>
    </div>
  </div>
  <div class="pw rv"><i class="mdi mdi-lock-outline"></i><div>كل الحسابات التجريبية لها <strong>كلمة سر واحدة</strong> نرسلها لك على حدة، ولا نكتبها هنا لأنها تفتح لوحة الإدارة.</div></div>
</div></section>

<!-- ============ TOUR ============ -->
<section id="tour"><div class="wrap">
  <div class="sh rv"><span class="pill"><i class="mdi mdi-map-marker-path"></i> 15 دقيقة</span><h2 class="kufi">خطوات الجولة</h2><p>ثلاث قصص قصيرة بعين من يستخدم الموقع، ثم دورك أنت.</p></div>

  <article class="chap rv" id="s1">
    <div class="chap-head"><span class="ic"><i class="mdi mdi-shopping-outline"></i></span><div><small>الخطوة الأولى <span class="time"><i class="mdi mdi-clock-outline"></i> 3 دقائق</span></small><h3 class="kufi">قصة عميل يبحث عن عطر</h3></div><span class="num kufi">1</span></div>
    <div class="chap-body">
      <div>
        <ol class="steps">
          <li>يبحث عن «عطر»: <a href="https://shbkny.app-super.com/search?q=%D8%B9%D8%B7%D8%B1" target="_blank" rel="noopener">نتائج البحث</a>، فتظهر عطور من متجر «نفحات المباركية».</li>
          <li>يدخل <a href="https://shbkny.app-super.com/stores/nafahat-mubarakiya" target="_blank" rel="noopener">صفحة المتجر</a>، ويرى منتجاته وبانره ومتابعيه.</li>
          <li>يفتح منتجًا ويضيفه إلى <a href="https://shbkny.app-super.com/cart" target="_blank" rel="noopener">السلة</a>، بعد الدخول بحساب العميل.</li>
          <li>يرى طلباته السابقة في <a href="https://shbkny.app-super.com/account/orders" target="_blank" rel="noopener">طلباتي</a>.</li>
        </ol>
        <div class="note"><i class="mdi mdi-cash"></i><div>الدفع اليوم «عند الاستلام» فقط. انظر فقرة «أين نحن».</div></div>
      </div>
      <a href="https://shbkny.app-super.com/stores/nafahat-mubarakiya" target="_blank" rel="noopener" aria-label="صفحة المتجر على الموقع"><div class="phone"><div class="scr"><img src="/images/tour/m-store.jpg" alt="صفحة متجر نفحات المباركية على الهاتف"></div></div><div class="phone-cap">صفحة المتجر على الهاتف الآن</div></a>
    </div>
  </article>

  <article class="chap m rv" id="s2" style="--c:var(--c-merch);--s:var(--soft-merch)">
    <div class="chap-head"><span class="ic"><i class="mdi mdi-storefront-outline"></i></span><div><small>الخطوة الثانية <span class="time"><i class="mdi mdi-clock-outline"></i> 3 دقائق</span></small><h3 class="kufi">التاجر يدير متجره</h3></div><span class="num kufi">2</span></div>
    <div class="chap-body solo">
      <p class="lead-in">ادخل بحساب التاجر، ثم افتح كل بطاقة: <span class="code">merchant3@shbkny.demo</span></p>
      <div class="tiles">
        <a class="tile" href="https://shbkny.app-super.com/account/store/products" target="_blank" rel="noopener"><span class="ti"><i class="mdi mdi-package-variant-closed"></i></span><div><b>منتجاته</b><span>يضيف المنتجات ويعدّلها، بصورها وأسعارها ومقاساتها.</span></div></a>
        <a class="tile" href="https://shbkny.app-super.com/account/store/orders" target="_blank" rel="noopener"><span class="ti"><i class="mdi mdi-truck-delivery-outline"></i></span><div><b>طلباته</b><span>يرى طلبات متجره وينقلها من مرحلة إلى التي تليها.</span></div></a>
        <a class="tile" href="https://shbkny.app-super.com/account/store/campaigns" target="_blank" rel="noopener"><span class="ti"><i class="mdi mdi-bullhorn-outline"></i></span><div><b>حملاته</b><span>يحدد عمولة للمسوقين على منتجاته.</span></div></a>
        <a class="tile" href="https://shbkny.app-super.com/account/store/influencers" target="_blank" rel="noopener"><span class="ti"><i class="mdi mdi-account-group-outline"></i></span><div><b>مسوقو متجره</b><span>من يروّج له الآن.</span></div></a>
      </div>
    </div>
  </article>

  <article class="chap i rv" id="s3" style="--c:var(--c-inf);--s:var(--soft-inf)">
    <div class="chap-head"><span class="ic"><i class="mdi mdi-account-star-outline"></i></span><div><small>الخطوة الثالثة <span class="time"><i class="mdi mdi-clock-outline"></i> 3 دقائق</span></small><h3 class="kufi">المسوّق يروّج ويكسب</h3></div><span class="num kufi">3</span></div>
    <div class="chap-body">
      <div>
        <ol class="steps">
          <li><strong>صفحته العامة</strong> يراها أي زائر: <a href="https://shbkny.app-super.com/fatima.otaibi" target="_blank" rel="noopener">صفحة فاطمة العتيبي</a>. كل المسوقين في <a href="https://shbkny.app-super.com/influencers" target="_blank" rel="noopener">سوق المشاهير</a>، والحملات المفتوحة لهم في <a href="https://shbkny.app-super.com/campaigns" target="_blank" rel="noopener">الحملات</a>.</li>
          <li><strong>روابط التتبع:</strong> بعد الدخول بحسابه، من <a href="https://shbkny.app-super.com/account/influencer?tab=links" target="_blank" rel="noopener">روابط التتبع</a> ينشئ رابطًا خاصًا به لمنتج أو متجر. من يضغط الرابط يُنقل إلى المنتج، ويُسجَّل أن الزيارة جاءت من هذا المسوّق.</li>
          <li><strong>العمولات:</strong> في <a href="https://shbkny.app-super.com/account/influencer?tab=commissions" target="_blank" rel="noopener">العمولات</a> يرى ما ينتظره وما صار مستحقًا له.</li>
        </ol>
      </div>
      <div class="phones">
        <a href="https://shbkny.app-super.com/fatima.otaibi" target="_blank" rel="noopener" class="phone" aria-label="صفحة فاطمة العتيبي"><div class="scr"><img src="/images/tour/m-influencer.jpg" alt="صفحة المسوّقة فاطمة العتيبي على الهاتف"></div></a>
        <a href="https://shbkny.app-super.com/campaigns" target="_blank" rel="noopener" class="phone" aria-label="صفحة الحملات"><div class="scr"><img src="/images/tour/m-campaigns.jpg" alt="صفحة الحملات المفتوحة للمسوقين على الهاتف"></div></a>
      </div>
    </div>
  </article>
</div></section>

<!-- ============ OWNER (key) ============ -->
<section id="s4" class="dark own">
  <span class="blob b1"></span><span class="blob b3"></span>
  <div class="wrap" style="position:relative">
    <div class="sh rv">
      <span class="crown"><i class="mdi mdi-shield-crown-outline"></i></span>
      <div style="margin-top:14px"><span class="key"><i class="mdi mdi-star-four-points"></i> الخطوة الرابعة · أهم فقرة · 4 دقائق</span></div>
      <h2 class="kufi">دورك أنت: <span class="grad">لوحة الإدارة</span></h2>
      <p>ادخل بحساب <span class="code" style="background:rgba(255,255,255,.12);color:var(--mint)">admin@shbkny.com</span>. أنت من يقرر ما يظهر في المنصة ومن يدخلها.</p>
    </div>
    <div class="glass">
      <a class="gt big rv" href="https://shbkny.app-super.com/admin/stores" target="_blank" rel="noopener"><i class="mdi mdi-store-check-outline"></i><b>قبول المتاجر</b><span>كل متجر جديد ينتظر موافقتك قبل أن يظهر للناس، ومن هنا أيضًا تدير المتاجر الحالية.</span></a>
      <a class="gt big rv" href="https://shbkny.app-super.com/admin/influencers" target="_blank" rel="noopener"><i class="mdi mdi-account-star-outline"></i><b>إدارة المسوقين</b><span>تقبل طلبات الانضمام أو ترفضها أو توقف حسابًا، وتخفي صفحة مسوّق أو تميّزها.</span></a>
      <a class="gt rv" href="https://shbkny.app-super.com/admin/banners" target="_blank" rel="noopener"><i class="mdi mdi-image-multiple-outline"></i><b>بانرات الرئيسية</b><span>الصور المتحركة أعلى الصفحة الرئيسية.</span></a>
      <a class="gt rv" href="https://shbkny.app-super.com/admin/promo-strips" target="_blank" rel="noopener"><i class="mdi mdi-message-badge-outline"></i><b>شرائط الترويج</b><span>رسائل أسفل الشريط العلوي، ولكل منها وقت بداية ونهاية.</span></a>
      <a class="gt rv" href="https://shbkny.app-super.com/admin/feature-flags" target="_blank" rel="noopener"><i class="mdi mdi-toggle-switch-outline"></i><b>مفاتيح الميزات</b><span>تشغّل أقسام المنصة الكبيرة أو توقفها.</span></a>
      <a class="gt rv" href="https://shbkny.app-super.com/admin" target="_blank" rel="noopener"><i class="mdi mdi-chart-box-outline"></i><b>نظرة عامة</b><span>أعداد المستخدمين والبلاغات وجلسات الدخول.</span></a>
      <a class="gt rv" href="https://shbkny.app-super.com/admin/audit-log" target="_blank" rel="noopener"><i class="mdi mdi-history"></i><b>سجل التدقيق</b><span>من غيّر ماذا ومتى.</span></a>
      <a class="gt rv" href="https://shbkny.app-super.com/admin/categories" target="_blank" rel="noopener"><i class="mdi mdi-shape-outline"></i><b>التصنيفات والعلامات</b><span>أقسام المتجر والعلامات التجارية.</span></a>
      <a class="gt rv" href="https://shbkny.app-super.com/admin/legal-pages" target="_blank" rel="noopener"><i class="mdi mdi-file-document-edit-outline"></i><b>الصفحات القانونية</b><span>الشروط وسياسة الخصوصية وغيرها.</span></a>
      <a class="gt rv" href="https://shbkny.app-super.com/admin/settings" target="_blank" rel="noopener"><i class="mdi mdi-cog-outline"></i><b>الإعدادات العامة</b><span>القيم التي تعتمد عليها المنصة.</span></a>
    </div>
    <div class="frank rv"><i class="mdi mdi-information-outline"></i><div><strong>بصراحة:</strong> لا توجد بعدُ في لوحتك شاشة لمتابعة <strong>كل الطلبات</strong>. اليوم يرى كل تاجر طلبات متجره فقط. وترتيب أقسام الصفحة الرئيسية جاهز في النظام لكن بلا شاشة لك بعد، فتتحكم اليوم في البانرات والشرائط فقط.</div></div>
  </div>
</section>

<!-- ============ STATUS ============ -->
<section id="s5"><div class="wrap">
  <div class="sh rv"><span class="pill"><i class="mdi mdi-progress-check"></i> الخطوة الخامسة · دقيقتان</span><h2 class="kufi">أين نحن الآن</h2><p>بصدق: ما يعمل، وما يعمل ناقصًا، وما لم يبدأ.</p></div>
  <div class="status">
    <div class="donut rv" role="img" aria-label="من 17 جزءًا: 6 تعمل، 4 تعمل جزئيًا، 7 لم تبدأ">
      <svg width="240" height="240" viewBox="0 0 240 240">
        <circle cx="120" cy="120" r="94" stroke="var(--todo)" opacity=".45"/>
        <circle class="seg" id="segOk" cx="120" cy="120" r="94" stroke="var(--ok)" stroke-dasharray="0 591" stroke-linecap="butt"/>
        <circle class="seg" id="segPart" cx="120" cy="120" r="94" stroke="var(--part)" stroke-dasharray="0 591" stroke-linecap="butt"/>
      </svg>
      <div class="mid"><div><b class="kufi" data-count="17">17</b><span>جزءًا في القائمة</span></div></div>
    </div>
    <div class="cols">
      <div class="col rv">
        <h3><i class="mdi mdi-check-circle" style="color:var(--ok)"></i> يعمل الآن <span class="n">6</span></h3>
        <ul>
          <li><i class="mdi mdi-check"></i>التصفح والبحث وصفحات المتاجر والمنتجات</li>
          <li><i class="mdi mdi-check"></i>السلة وإنشاء الطلب ومتابعته</li>
          <li><i class="mdi mdi-check"></i>لوحة التاجر: المنتجات والطلبات والبانرات والعلامات</li>
          <li><i class="mdi mdi-check"></i>صفحات المسوقين وسوقهم</li>
          <li><i class="mdi mdi-check"></i>روابط التتبع وحساب العمولات</li>
          <li><i class="mdi mdi-check"></i>لوحتك: المتاجر والمسوقون والبانرات والشرائط والتصنيفات والإعدادات</li>
        </ul>
      </div>
      <div class="col p rv">
        <h3><i class="mdi mdi-progress-clock" style="color:var(--part)"></i> يعمل جزئيًا <span class="n">4</span></h3>
        <ul>
          <li><i class="mdi mdi-circle-half-full"></i><span><strong>إتمام الشراء:</strong> خطوة واحدة، والشحن والخصم والضريبة كلها صفر، والدفع عند الاستلام فقط.</span></li>
          <li><i class="mdi mdi-circle-half-full"></i><span><strong>المسوقون:</strong> صفحاتهم وروابطهم وعمولاتهم تعمل. لم نبنِ بعد: أن يرسل التاجر دعوة تعاون لمسوّق فيقبلها، وأن يتابع العميل مسوّقًا، وأن يجمع المسوّق قوائم منتجات يختارها، وأن تظهر أرقام مبيعاته للزوار.</span></li>
          <li><i class="mdi mdi-circle-half-full"></i><span><strong>العمولات</strong> تظهر بعلامة الريال (ر.س) بدل عملة المنصة. خطأ في العرض سيُصحَّح.</span></li>
          <li><i class="mdi mdi-circle-half-full"></i><span><strong>لوحتك:</strong> بلا شاشة لكل الطلبات، وبلا شاشة لترتيب أقسام الرئيسية.</span></li>
        </ul>
      </div>
      <div class="col t rv">
        <h3><i class="mdi mdi-timer-sand" style="color:var(--muted)"></i> لم يبدأ بعد <span class="n">7</span></h3>
        <ul>
          <li><i class="mdi mdi-credit-card-outline"></i><span><strong>الدفع الإلكتروني</strong> (البطاقات والمحافظ)</span></li>
          <li><i class="mdi mdi-truck-outline"></i>حساب الشحن والاسترجاع</li>
          <li><i class="mdi mdi-book-open-variant"></i>السجل المالي ومستحقات التجار</li>
          <li><i class="mdi mdi-ticket-percent-outline"></i>الكوبونات</li>
          <li><i class="mdi mdi-star-circle-outline"></i>النقاط والمكافآت</li>
          <li><i class="mdi mdi-card-account-details-star-outline"></i>الباقات والاشتراكات للتجار</li>
          <li><i class="mdi mdi-email-outline"></i>إرسال البريد فعليًا (لم يُربط بخدمة بريد)</li>
        </ul>
      </div>
    </div>
  </div>
  <p class="hint">الدائرة تعدّ الأجزاء المذكورة هنا فقط، ولا تقيس المشروع كله بالنسبة المئوية.</p>
</div></section>

<!-- ============ DECISIONS ============ -->
<section id="s6" class="band-soft"><div class="wrap">
  <div class="sh rv"><span class="pill"><i class="mdi mdi-gavel"></i> الخطوة الأخيرة</span><h2 class="kufi">المطلوب منك</h2><p>هذه قرارات لا نستطيع اتخاذها نيابة عنك. كل قرار منها يفتح عملًا متوقفًا الآن.</p></div>
  <div class="decs">
    <div class="dec rv" style="--c:var(--c-cust)"><span class="bgn kufi">1</span>
      <div class="top"><span class="nb"><i class="mdi mdi-credit-card-check-outline"></i></span><div><h3>بوابة الدفع</h3><span class="opens"><i class="mdi mdi-lock-open-variant-outline"></i> يفتح: الدفع الإلكتروني</span></div></div>
      <p class="why">الطلبات اليوم بالدفع عند الاستلام فقط. لا يمكن ربط أي بوابة قبل أن يكون عندك حساب تاجر لديها، واختيارها يتوقف على الدول التي نبدأ بها.</p>
      <div class="ask"><b><i class="mdi mdi-chat-question-outline"></i> سؤالنا لك</b>أي بوابة دفع تريد؟ وهل عندك حساب تاجر لديها أم نبدأ في فتحه؟</div>
    </div>
    <div class="dec rv" style="--c:var(--c-merch)"><span class="bgn kufi">2</span>
      <div class="top"><span class="nb"><i class="mdi mdi-email-fast-outline"></i></span><div><h3>البريد الإلكتروني</h3><span class="opens"><i class="mdi mdi-lock-open-variant-outline"></i> يفتح: رسائل التسجيل واستعادة كلمة السر وإشعارات الطلبات</span></div></div>
      <p class="why">آخر فحص مسجّل (30 سبتمبر) وجد أن الموقع يحفظ الرسائل في سجل داخلي بدل إرسالها، لأنه لم يُربط بخدمة بريد بعد.</p>
      <div class="ask"><b><i class="mdi mdi-chat-question-outline"></i> سؤالنا لك</b>من أي عنوان تخرج رسائل الموقع؟ مثلًا عنوان «لا تردّ» باسم موقعك. وهل نستخدم بريد الاستضافة أم خدمة إرسال مستقلة؟</div>
    </div>
    <div class="dec rv" style="--c:var(--c-inf)"><span class="bgn kufi">3</span>
      <div class="top"><span class="nb"><i class="mdi mdi-earth"></i></span><div><h3>الدول وأرقام الهاتف</h3><span class="opens"><i class="mdi mdi-lock-open-variant-outline"></i> يفتح: التسجيل بأرقام كل الدول</span></div></div>
      <p class="why">الموقع اليوم يقبل رقم الهاتف إذا كان 9 أرقام فأكثر، فيرفض الأرقام المحلية الأقصر. فأرقام الدول التي تستخدم 8 أرقام (مثل الكويت وقطر والبحرين) لا تُقبل إلا مع مفتاح الدولة.</p>
      <div class="ask"><b><i class="mdi mdi-chat-question-outline"></i> سؤالنا لك</b>بأي دول نبدأ؟ وهل يختار العميل دولته ويكتب رقمه المحلي فنضيف مفتاحها تلقائيًا؟ وبأي عملة تُعرض الأسعار في كل دولة؟</div>
    </div>
    <div class="dec rv" style="--c:var(--c-own)"><span class="bgn kufi">4</span>
      <div class="top"><span class="nb"><i class="mdi mdi-shield-account-outline"></i></span><div><h3>حساب الأدمن الحقيقي</h3><span class="opens"><i class="mdi mdi-lock-open-variant-outline"></i> يفتح: التشغيل الفعلي</span></div></div>
      <p class="why">حساب الإدارة الحالي حساب تجريبي، وكلمة سره مكتوبة داخل الكود مثل بقية الحسابات التجريبية. لا يصلح للعمل الحقيقي.</p>
      <div class="ask"><b><i class="mdi mdi-chat-question-outline"></i> سؤالنا لك</b>ما البريد الذي تريده لحساب الإدارة الحقيقي؟ ومن غيرك يحتاج صلاحية إدارة؟ وعند الإطلاق نحذف كل الحسابات والبيانات التجريبية.</div>
    </div>
  </div>
</div></section>

</main>

<!-- ============ CLOSING ============ -->
<footer class="dark close">
  <span class="blob b2"></span>
  <div class="wrap" style="position:relative">
    <span class="eyebrow"><i class="mdi mdi-flag-checkered"></i> نهاية الجولة</span>
    <h2 class="kufi">شكرًا على وقتك</h2>
    <p>الخطوة التالية بيدك: قراراتك الأربعة تفتح الدفع والبريد والتسجيل والتشغيل الفعلي. وللرجوع لاحقًا إلى طريقة استخدام كل جزء:</p>
    <a class="cta" href="https://shbkny.app-super.com/guide" target="_blank" rel="noopener"><i class="mdi mdi-book-open-page-variant-outline"></i> دليل الاستخدام داخل الموقع</a>
    <div class="small">أعددناها في 12 نوفمبر 2026، وما فيها عن «أين نحن» صحيح في هذا التاريخ.</div>
  </div>
</footer>

<div class="toast" id="toast">نُسخ البريد</div>

<script>
(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* progress bar + active nav link */
  var prog = document.getElementById('progress');
  var links = [].slice.call(document.querySelectorAll('.nav a'));
  var targets = links.map(function(a){ return document.querySelector(a.getAttribute('href')); });
  function onScroll(){
    var h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
    var cur = -1;
    targets.forEach(function(t, i){ if (t && t.getBoundingClientRect().top < 160) cur = i; });
    links.forEach(function(a, i){
      var on = i === cur;
      if (on && !a.classList.contains('on')) { try { a.scrollIntoView({block:'nearest', inline:'center'}); } catch(e){} }
      a.classList.toggle('on', on);
    });
  }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();

  /* copy e-mail */
  var toast = document.getElementById('toast'), tt;
  function show(msg){ toast.textContent = msg; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(function(){ toast.classList.remove('show'); }, 1600); }
  document.querySelectorAll('.copy').forEach(function(b){
    b.addEventListener('click', function(){
      var v = b.dataset.copy;
      function fallback(){ var t = document.createElement('textarea'); t.value = v; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); show('نُسخ: ' + v); } catch(e){ show(v); } t.remove(); }
      if (navigator.clipboard) navigator.clipboard.writeText(v).then(function(){ show('نُسخ: ' + v); }, fallback); else fallback();
    });
  });

  /* donut */
  var C = 2 * Math.PI * 94, total = 17;
  function donut(){
    var ok = C * 6 / total, part = C * 4 / total;
    var a = document.getElementById('segOk'), b = document.getElementById('segPart');
    a.style.strokeDasharray = ok + ' ' + C;
    b.style.strokeDasharray = part + ' ' + C;
    b.style.strokeDashoffset = -ok;
  }

  /* counters */
  function count(el){
    var end = +el.dataset.count, t0 = null;
    if (reduce) { el.textContent = end; return; }
    function step(t){ if (!t0) t0 = t; var p = Math.min((t - t0) / 1300, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); }
    el.textContent = '0'; requestAnimationFrame(step);
  }

  var els = document.querySelectorAll('.rv');
  if (reduce || !('IntersectionObserver' in window)) {
    els.forEach(function(e){ e.classList.add('in'); }); donut(); return;
  }
  document.querySelectorAll('.hero [data-count]').forEach(count);
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (!en.isIntersecting) return;
      var el = en.target;
      el.classList.add('in');
      if (el.classList.contains('donut')) { donut(); el.querySelectorAll('[data-count]').forEach(count); }
      io.unobserve(el);
    });
  }, {threshold:.1});
  els.forEach(function(e, i){ e.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(e); });
})();
<\/script>
</body>
</html>
`,p=[`srcdoc`],m=s(r({__name:`tour`,setup(r){u({layout:`admin`,middleware:[`admin`]}),o({title:`جولة في الموقع — لوحة الإدارة`});let{can:s}=c(),m=s(`roles.manage`);return(r,o)=>{let s=d,c=l;return i(),n(`div`,null,[e(s,{title:`جولة في الموقع`,subtitle:`شرح المنصة للمالك: الأدوار، ودورك، وأين وصلنا، والقرارات المطلوبة.`,icon:`mdi-compass-outline`,color:`primary`}),t(m)?(i(),n(`iframe`,{key:1,class:`tour-frame`,title:`جولة في الموقع`,srcdoc:t(f),allow:`clipboard-write`},null,8,p)):(i(),a(c,{key:0,type:`warning`,title:`وصول محدود`,text:`هذه الصفحة لمالك المنصة فقط.`,class:`mb-4`}))])}}}),[[`__scopeId`,`data-v-96a1d62c`]]);export{m as default};