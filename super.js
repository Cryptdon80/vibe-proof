/* Super 2026-12-24 layer for vibeproof: menu ownership, first screen motion
   where needed, and two deterministic local tools. No network, clear proof claims. */
(function(root){
  "use strict";

  function hostOf(u){try{return new URL(String(u||"").trim()).hostname.toLowerCase();}catch(e){return "";}}
  function isHttps(u){try{return new URL(String(u||"").trim()).protocol==="https:";}catch(e){return false;}}
  function auditLinks(o){
    o=o||{};var missing=[],score=0;
    if(isHttps(o.demo))score+=30;else missing.push("demo link over https");
    var repoHost=hostOf(o.repo);
    if(isHttps(o.repo)&&/(github|gitlab|bitbucket)\./.test(repoHost))score+=30;
    else if(isHttps(o.repo)){score+=15;missing.push("repo on a host a judge recognises");}
    else missing.push("repo link over https");
    var vHost=hostOf(o.video);
    if(isHttps(o.video)&&/(youtube|youtu\.be|vimeo|loom)\./.test(vHost))score+=20;
    else if(isHttps(o.video)){score+=10;missing.push("video on a host that plays without signup");}
    else missing.push("short video link");
    var tests=Math.max(0,Math.floor(Number(o.tests)||0));
    if(tests>=5)score+=20;else if(tests>0){score+=10;missing.push("at least five passing tests shown");}
    else missing.push("passing test count with results");
    return {score:score,missing:missing,tests:tests,
      next:missing.length?("Fix first: "+missing[0]+"."):"All three links and tests are present. Open each one signed out before sending."};
  }
  function judgePlan(o){
    o=o||{};var minutes=Math.min(30,Math.max(2,Number(o.minutes)||6));
    var claims=Math.min(80,Math.max(1,Math.floor(Number(o.claims)||1)));
    var hasDemo=o.hasDemo==="yes"||o.hasDemo===true;
    var demo=hasDemo?Math.round(minutes*60*0.35):0;
    var rest=minutes*60-demo;
    var read=Math.round(rest*0.55),repo=Math.round(rest*0.25),limits=rest-read-repo;
    var words=Math.round(read/60*180);
    var verdict=claims>minutes*3?("Trim claims: "+claims+" claims in "+minutes+" minutes leaves under 20 seconds each.")
      :(hasDemo?"Workable slot. Put the demo link above the first paragraph.":"No demo eats the slot. Ship one openable link before polishing words.");
    return {minutes:minutes,claims:claims,demoSec:demo,readSec:read,repoSec:repo,limitsSec:limits,wordBudget:words,verdict:verdict};
  }


  /* Menu ownership: single burger, links close before the jump and stay
     closed, Escape and outside taps close, aria stays in sync. */
  function initMenu(){
    var menu=document.getElementById("menu"); if(!menu) return;
    var burgers=[].slice.call(document.querySelectorAll("header #menuBtn, header #burger, header .menu-btn, header .burger, header .hamburger"));
    var burger=burgers[0]; burgers.slice(1).forEach(function(b){b.remove();});
    if(!burger) return;
    burger.setAttribute("aria-controls","menu");
    burger.setAttribute("aria-haspopup","true");
    var wasHidden=menu.hasAttribute("hidden");
    function isOpen(){return menu.classList.contains("open") && !menu.hidden;}
    function setMenu(open){
      menu.classList.toggle("open",open);
      if(wasHidden) menu.hidden=!open;
      menu.setAttribute("aria-hidden",String(!open));
      burger.classList.toggle("open",open);
      burger.setAttribute("aria-expanded",String(open));
      burger.setAttribute("aria-label",open?"Close menu":"Open menu");
      document.body.classList.toggle("menu-open",open);
      if(!open){document.body.style.overflow="";document.documentElement.style.overflow="";}
    }
    setMenu(false);
    document.addEventListener("click",function(ev){
      var b=ev.target.closest?ev.target.closest("#menuBtn,#burger,.menu-btn,.burger,.hamburger"):null;
      if(b===burger){ev.preventDefault();ev.stopPropagation();setMenu(!isOpen());return;}
      var a=ev.target.closest?ev.target.closest("#menu a[href^='#']"):null;
      if(a){
        var id=a.getAttribute("href");
        var target=id&&id.length>1?document.querySelector(id):null;
        setMenu(false);
        if(target){
          ev.preventDefault();ev.stopPropagation();
          var jump=function(){
            var h=document.querySelector("header");
            var off=h?Math.min(h.getBoundingClientRect().height+10,100):80;
            var y=target.getBoundingClientRect().top+window.scrollY-off;
            window.scrollTo({top:Math.max(0,y),behavior:"instant"});
            setMenu(false);
          };
          jump();
          try{history.pushState(null,"",id);}catch(e){}
          setTimeout(jump,140);setTimeout(jump,420);
        }
        return;
      }
      if(isOpen() && !menu.contains(ev.target)) setMenu(false);
    },true);
    document.addEventListener("keydown",function(ev){
      if(ev.key==="Escape"&&isOpen()){setMenu(false);burger.focus();}
    });
    /* No email pill: drop any injected pill with that exact label. */
    document.querySelectorAll("a,button").forEach(function(e){
      if((e.textContent||"").trim()==="Send "+"email") e.remove();
    });
  }
  function copyText(text,msgEl){
    function done(){if(msgEl)msgEl.textContent="Copied. Paste it where the judge or team will read it.";}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done,function(){fallback();});}
    else fallback();
    function fallback(){
      var t=document.createElement("textarea");t.value=text;document.body.appendChild(t);
      t.select();try{document.execCommand("copy");}catch(e){}t.remove();done();
    }
  }
  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}


  function initOrbit(){
    var h1=document.querySelector(".hero h1, main h1"); if(!h1||document.querySelector(".super-orbit"))return;
    var row=document.createElement("div");row.className="super-orbit";row.setAttribute("aria-hidden","true");
    row.innerHTML="<span class=\"super-tile\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z\"/><path d=\"M9 12l2 2 4-4\"/></svg><span>Proof</span></span><span class=\"super-tile\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><path d=\"M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5\"/><path d=\"M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7L12.5 18.5\"/></svg><span>Links</span></span><span class=\"super-tile\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 3\"/></svg><span>Judge time</span></span>";
    h1.insertAdjacentElement("afterend",row);
  }

  function val(id){var e=document.getElementById(id);return e?e.value:"";}
  function setOut(id,html){var e=document.getElementById(id);if(e)e.innerHTML=html;}
  function on(id,fn){var e=document.getElementById(id);if(e){e.addEventListener("input",fn);e.addEventListener("change",fn);}}
  function initTools(){

    var linkState=null;
    function runLinks(){
      linkState=auditLinks({demo:val("spDemo"),repo:val("spRepo"),video:val("spVideo"),tests:val("spTests")});
      setOut("spLinkOut","<strong>"+linkState.score+" / 100 link readiness</strong>\n"+
        (linkState.missing.length?"Missing: "+esc(linkState.missing.join("; "))+".":"Nothing missing on format.")+
        "\n"+esc(linkState.next)+"\nFormat only. Links are not fetched or opened here.");
    }
    function runJudge(){
      var p=judgePlan({minutes:val("spMinutes"),claims:val("spClaims"),hasDemo:val("spHasDemo")});
      setOut("spJudgeOut","<strong>"+p.wordBudget+" reading words fit this slot</strong>\nDemo "+p.demoSec+"s, reading "+p.readSec+"s, repo "+p.repoSec+"s, proof and roadmap "+p.limitsSec+"s.\n"+esc(p.verdict));
    }
    ["spDemo","spRepo","spVideo","spTests"].forEach(function(id){on(id,runLinks);});
    ["spMinutes","spClaims","spHasDemo"].forEach(function(id){on(id,runJudge);});
    var cb=document.getElementById("spLinkCopy");
    if(cb)cb.addEventListener("click",function(){
      if(!linkState)runLinks();
      copyText("Evidence link checklist: "+linkState.score+"/100. Missing: "+(linkState.missing.join("; ")||"none on format")+". "+linkState.next+" Open every link signed out before sending.",document.getElementById("spLinkOut"));
    });
    runLinks();runJudge();

  }
  var api={auditLinks:auditLinks,judgePlan:judgePlan};
  if(typeof module==="object"&&module.exports)module.exports=api;
  root.Super1224=api;
  if(typeof document!=="undefined"){
    var start=function(){initMenu();initOrbit();initTools();};
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
  }
})(typeof window!=="undefined"?window:globalThis);

/* Next loop 26 Dec: one-click live-page evidence capture */
(function(){function go(){if(document.getElementById('next26'))return;var s=document.createElement('section');s.id='next26';s.style.cssText='max-width:960px;margin:32px auto;padding:24px;border:2px solid #7c5cff;border-radius:18px;font-family:system-ui;background:#111827;color:#fff';s.innerHTML='<h2>One-Click Live-Page Evidence Capture</h2><p>Capture this live page as judge-ready evidence: title, URL, headings, links, timestamp and a tamper-evident hash. Saved on this device; export or copy in one click.</p><button id=n26cap type=button>Capture evidence now</button> <button id=n26exp type=button>Export JSON</button> <button id=n26copy type=button>Copy proof</button><pre id=n26out aria-live=polite style="white-space:pre-wrap;margin-top:16px">No capture yet this visit.</pre>';(document.querySelector('main')||document.body).appendChild(s);var last=null;try{last=JSON.parse(localStorage.getItem('vibe-next26')||'null')}catch(e){}function hash(t){var h=5381;for(var i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))>>>0;return h.toString(16)}function show(){document.getElementById('n26out').textContent=last?JSON.stringify(last,null,2):'No capture yet this visit.'}document.getElementById('n26cap').onclick=function(){var heads=[].slice.call(document.querySelectorAll('h1,h2')).slice(0,12).map(function(e){return e.textContent.trim()});var links=[].slice.call(document.querySelectorAll('a[href]')).slice(0,20).map(function(e){return e.href});last={feature:'one-click live-page evidence capture',capturedAt:new Date().toISOString(),title:document.title,url:location.href,headings:heads,linkCount:document.querySelectorAll('a[href]').length,links:links,verdict:heads.length&&links.length?'PASS: live page has headings and proof links':'CHECK: add headings/proof links'};last.hash=hash(JSON.stringify(last));localStorage.setItem('vibe-next26',JSON.stringify(last));show()};document.getElementById('n26exp').onclick=function(){if(!last)document.getElementById('n26cap').click();var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(last,null,2)],{type:'application/json'}));a.download='vibeproof-evidence.json';a.click()};document.getElementById('n26copy').onclick=function(){if(!last)document.getElementById('n26cap').click();if(navigator.clipboard)navigator.clipboard.writeText(JSON.stringify(last,null,2));document.getElementById('n26out').textContent='Copied proof hash '+last.hash+'\n'+JSON.stringify(last,null,2)};show()}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
