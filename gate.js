(function(){
var KEY="yuanstudio-materials-unlocked";
try{if(sessionStorage.getItem(KEY)==="1"||localStorage.getItem(KEY)==="1")return;}catch(e){}
var T={
zh:{h:"課件專區",p:"請輸入課件密碼，正確後即可進入。",ph:"請輸入密碼",btn:"進入課件",err:"密碼不正確，請再試一次。",back:"← 回首頁"},
en:{h:"Course Materials",p:"Please enter the materials password to continue.",ph:"Enter password",btn:"Enter Materials",err:"Incorrect password. Please try again.",back:"← Back to Home"},
fr:{h:"Supports de cours",p:"Veuillez saisir le mot de passe des supports pour continuer.",ph:"Saisir le mot de passe",btn:"Accéder aux supports",err:"Mot de passe incorrect. Veuillez réessayer.",back:"← Retour à l'accueil"},
ja:{h:"教材エリア",p:"教材パスワードを入力してください。",ph:"パスワードを入力",btn:"教材へ進む",err:"パスワードが正しくありません。もう一度お試しください。",back:"← ホームへ戻る"}};
var lang="zh";try{lang=localStorage.getItem("yuanstudio-lang")||"zh";}catch(e){}
if(!T[lang])lang="zh";var t=T[lang];
var inSub=/\/materials\//.test(location.pathname);
var home=(inSub?"../":"")+"index.html";
var style=document.createElement("style");
style.textContent=".gate{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;background:radial-gradient(ellipse at 50% 35%,rgba(232,207,158,.16),transparent 55%),linear-gradient(180deg,rgba(5,5,5,.88),rgba(5,5,5,.96));backdrop-filter:blur(10px);font-family:'Noto Serif TC','Noto Serif JP',serif;color:#fff;text-align:center;animation:gateIn .8s cubic-bezier(.22,.61,.36,1) both}@keyframes gateIn{from{opacity:0}to{opacity:1}}.gate-card{max-width:440px;width:100%;padding:48px 36px;border:1px solid rgba(232,207,158,.4);background:rgba(13,12,10,.82);box-shadow:0 30px 80px rgba(0,0,0,.6)}.gate-kicker{letter-spacing:.42em;color:#e8cf9e;font-weight:900;font-size:.8rem;margin:0 0 16px}.gate h1{font-weight:900;letter-spacing:.18em;font-size:2rem;margin:0 0 14px}.gate p{color:rgba(255,255,255,.85);line-height:1.9;margin:0 0 28px}.gate-line{display:block;width:64px;height:2px;background:#e8cf9e;margin:0 auto 28px}.gate input{width:100%;box-sizing:border-box;padding:14px 18px;text-align:center;font-size:1.25rem;letter-spacing:.5em;border:1px solid rgba(232,207,158,.55);background:rgba(255,255,255,.06);color:#fff;outline:none}.gate input:focus{border-color:#e8cf9e}.gate button{width:100%;margin-top:16px;padding:14px;border:1px solid #e8cf9e;background:transparent;color:#fff;font-family:inherit;font-weight:900;letter-spacing:.22em;font-size:1rem;cursor:pointer;transition:background .45s ease,color .45s ease}.gate button:hover{background:#e8cf9e;color:#111}.gate-err{min-height:1.6em;color:#ff9d9d!important;margin:14px 0 0!important;font-size:.95rem}.gate-back{display:inline-block;margin-top:20px;color:rgba(255,255,255,.75);text-decoration:none;font-weight:700;letter-spacing:.12em}.gate.shake .gate-card{animation:gateShake .45s ease}@keyframes gateShake{0%,100%{transform:none}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}";
document.head.appendChild(style);
var gate=document.createElement("div");gate.className="gate";gate.setAttribute("role","dialog");gate.setAttribute("aria-modal","true");
gate.innerHTML='<div class="gate-card"><p class="gate-kicker">YUAN\'S STUDIO</p><h1>'+t.h+'</h1><span class="gate-line"></span><p>'+t.p+'</p><form id="gateForm"><input id="gateInput" type="password" inputmode="numeric" autocomplete="off" placeholder="'+t.ph+'" aria-label="'+t.ph+'"><button type="submit">'+t.btn+'</button></form><p class="gate-err" id="gateErr"></p><a class="gate-back" href="'+home+'">'+t.back+'</a></div>';
function mount(){document.body.appendChild(gate);document.body.style.overflow="hidden";
var input=document.getElementById("gateInput");input.focus();
function norm(v){return v.replace(/[０-９]/g,function(c){return String.fromCharCode(c.charCodeAt(0)-65248);}).replace(/[^0-9]/g,"");}
function unlock(){try{sessionStorage.setItem(KEY,"1");localStorage.setItem(KEY,"1");}catch(err){}
gate.style.transition="opacity .7s ease";gate.style.opacity="0";gate.style.pointerEvents="none";
setTimeout(function(){gate.remove();document.body.style.overflow="";},720);}
function attempt(){if(norm(input.value)==="4455"){unlock();return true;}
document.getElementById("gateErr").textContent=t.err;gate.classList.remove("shake");void gate.offsetWidth;gate.classList.add("shake");input.select();return false;}
document.getElementById("gateForm").addEventListener("submit",function(e){e.preventDefault();attempt();});
input.addEventListener("input",function(){document.getElementById("gateErr").textContent="";if(norm(input.value)==="4455")unlock();});
input.addEventListener("keydown",function(e){if(e.key==="Enter"){e.preventDefault();attempt();}});}
if(document.body)mount();else document.addEventListener("DOMContentLoaded",mount);
})();
