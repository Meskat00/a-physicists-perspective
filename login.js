/* Optional student login (Firebase) — site works fully without it. Progress (lup_done) syncs to the student's own account. */
(function(){ "use strict";
if(!window.firebase) return;
try{
var CFG={apiKey:"AIzaSyAfD5wwaIhmtPbl50Z6d-Zlvzqk6Ob_FW8",authDomain:"physicists-perspective.firebaseapp.com",projectId:"physicists-perspective",storageBucket:"physicists-perspective.firebasestorage.app",messagingSenderId:"186707877920",appId:"1:186707877920:web:38f757b3016e1af3539c45"};
if(!firebase.apps.length) firebase.initializeApp(CFG);
var APP_CHECK_KEY="6LeG3PotAAAAADlJ4FodEFapAdlI14Hz2KDpPS8T"; /* filled after Firebase App Check registration; empty = off */
function _acAct(){ try{ var _p=(firebase.appCheck.ReCaptchaEnterpriseProvider?new firebase.appCheck.ReCaptchaEnterpriseProvider(APP_CHECK_KEY):APP_CHECK_KEY); firebase.appCheck().activate(_p, true); }catch(e){} }
try{ if(APP_CHECK_KEY){ if(firebase.appCheck){ _acAct(); } else { var _acs=document.createElement("script"); _acs.src="https://www.gstatic.com/firebasejs/10.12.2/firebase-app-check-compat.js"; _acs.onload=_acAct; document.head.appendChild(_acs); } } }catch(e){}
var auth=firebase.auth(), db=firebase.firestore();
try{ var PVK="pv_"+(location.pathname.split("/").pop()||"index.html"); if(!sessionStorage.getItem(PVK)){ sessionStorage.setItem(PVK,"1"); db.collection("pageviews").add({page:PVK.slice(3),ts:firebase.firestore.FieldValue.serverTimestamp()}).catch(function(){}); } }catch(e){}
var host=document.querySelector(".nav-in")||document.querySelector(".nav-links")||document.querySelector("nav.main");
if(!host) return;
var G_SVG='<svg class="lup-g" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H1.97v2.84C3.79 20.53 7.5 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H1.97C1.38 8.45 1 10.18 1 12s.38 3.55 1.03 4.93l3.81-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.5 1 3.79 3.47 1.97 7.07L5.84 9.91c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>';
var wrap=document.createElement("span"); wrap.className="lup-wrap";
var btn=document.createElement("button"); btn.type="button"; btn.className="lup-auth";
btn.innerHTML=G_SVG+"<span>Login</span>";
btn.title="Google দিয়ে login করলে তোমার record সব device-এ sync হবে";
var menu=document.createElement("div"); menu.className="lup-menu";
var mName=document.createElement("div"); mName.className="lup-m-name";
var mMail=document.createElement("div"); mMail.className="lup-m-mail";
var mSync=document.createElement("div"); mSync.className="lup-m-sync"; mSync.textContent="✓ তোমার record সব device-এ sync হচ্ছে";
var out=document.createElement("button"); out.type="button"; out.className="lup-out"; out.textContent="লগ আউট";
menu.appendChild(mName); menu.appendChild(mMail); menu.appendChild(mSync); menu.appendChild(out);
wrap.appendChild(btn); wrap.appendChild(menu);
host.appendChild(wrap);
var tst=document.createElement("div"); tst.className="lup-toast"; document.body.appendChild(tst);
function toast(m){ tst.textContent=m; tst.classList.add("on"); setTimeout(function(){tst.classList.remove("on")},3600); }
function localDone(){ try{ return JSON.parse(localStorage.getItem("lup_done")||"[]"); }catch(e){ return []; } }
function localLec(){ try{ return JSON.parse(localStorage.getItem("lup_lec")||"[]"); }catch(e){ return []; } }
function snapOf(){ return (localStorage.getItem("lup_done")||"[]")+"|"+(localStorage.getItem("lup_lec")||"[]"); }
var user=null, lastSnap=snapOf(), resArr=null;
function fireUser(){
  try{ document.dispatchEvent(new CustomEvent("lupuser",{detail:{signed:!!user,name:user?(user.displayName||""):"",done:localDone(),lec:localLec(),res:resArr||[]}})); }catch(e){}
}
function pushCloud(){
  if(!user) return;
  lastSnap=snapOf();
  var ref=db.collection("users").doc(user.uid);
  var base={name:user.displayName||"",email:user.email||"",photo:user.photoURL||"",updatedAt:firebase.firestore.FieldValue.serverTimestamp()};
  var full={done:localDone(),lec:localLec(),name:base.name,email:base.email,photo:base.photo,updatedAt:base.updatedAt};
  ref.set(full,{merge:true}).catch(function(){
    /* rules v5 publish হওয়ার আগে lec ফিল্ড reject হলে পুরনো field-set দিয়ে done sync চালু রাখো */
    var legacy={done:localDone(),name:base.name,email:base.email,photo:base.photo,updatedAt:base.updatedAt};
    ref.set(legacy,{merge:true}).catch(function(){});
  });
}
window.lupAddResult=function(entry){
  if(!user||!entry) return;
  resArr=(resArr||[]).concat([entry]).slice(-100);
  db.collection("users").doc(user.uid).set({res:resArr,updatedAt:firebase.firestore.FieldValue.serverTimestamp()},{merge:true}).then(function(){ fireUser(); }).catch(function(){});
};
window.lupToggleLec=function(name){
  var a=localLec(), i=a.indexOf(name), on;
  if(i>=0){ a.splice(i,1); on=false; }else{ a.push(name); on=true; }
  try{ localStorage.setItem("lup_lec",JSON.stringify(a)); }catch(e){}
  if(user) pushCloud();
  fireUser();
  return on;
};
function renderOut(){
  wrap.classList.remove("open");
  btn.className="lup-auth";
  btn.innerHTML=G_SVG+"<span>Login</span>";
  btn.title="Google দিয়ে login করলে তোমার record সব device-এ sync হবে";
}
function renderIn(u){
  btn.classList.remove("busy");
  btn.className="lup-chip";
  var first=u.displayName?u.displayName.split(" ")[0]:"Account";
  var av=u.photoURL?'<img class="lup-av" src="'+u.photoURL+'" alt="" referrerpolicy="no-referrer">':'<span class="lup-av-txt">'+(first.charAt(0)||"A")+'</span>';
  btn.innerHTML=av+"<span>"+first+"</span>"+'<span class="lup-chev" aria-hidden="true"></span>';
  btn.title="তোমার অ্যাকাউন্ট — মেনু খুলতে ক্লিক করো";
  btn.setAttribute("aria-haspopup","true");
  btn.setAttribute("aria-expanded","false");
  mName.textContent=u.displayName||"Account";
  mMail.textContent=u.email||"";
}
auth.getRedirectResult().catch(function(){});
auth.onAuthStateChanged(function(u){
  user=u;
  if(u){
    renderIn(u);
    db.collection("users").doc(u.uid).get().then(function(snap){
      var data=snap.exists?snap.data():{};
      var cloud=(data&&data.done)?data.done:[];
      var local=localDone();
      var union=Array.from(new Set([].concat(cloud,local)));
      var changed=JSON.stringify(union.slice().sort())!==JSON.stringify(local.slice().sort());
      if(changed){ localStorage.setItem("lup_done",JSON.stringify(union)); }
      var cloudLec=(data&&data.lec)?data.lec:[];
      var localLecArr=localLec();
      var unionLec=Array.from(new Set([].concat(cloudLec,localLecArr)));
      var lecChanged=JSON.stringify(unionLec.slice().sort())!==JSON.stringify(localLecArr.slice().sort());
      if(lecChanged){ localStorage.setItem("lup_lec",JSON.stringify(unionLec)); }
      resArr=(data&&data.res)?data.res:[];
      pushCloud();
      fireUser();
      if(!sessionStorage.getItem("lup_welcomed")){ sessionStorage.setItem("lup_welcomed","1"); toast("স্বাগতম! তোমার record এখন সব device-এ sync হবে ✓"); }
      if((changed||lecChanged)&&!sessionStorage.getItem("lup_merged")){ sessionStorage.setItem("lup_merged","1"); location.reload(); }
    }).catch(function(){ fireUser(); });
  }else{
    renderOut();
    resArr=null;
    fireUser();
  }
});
btn.addEventListener("click",function(){
  if(user){
    var open=wrap.classList.toggle("open");
    btn.setAttribute("aria-expanded",open?"true":"false");
    return;
  }
  btn.classList.add("busy");
  btn.innerHTML='<span class="lup-spin" aria-hidden="true"></span><span>Login</span>';
  var prov=new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(prov).catch(function(e){
    btn.classList.remove("busy");
    renderOut();
    if(e&&(e.code==="auth/popup-blocked"||e.code==="auth/operation-not-supported-in-this-environment"||e.code==="auth/cancelled-popup-request")){ auth.signInWithRedirect(prov); }
    else if(e&&e.code!=="auth/popup-closed-by-user"){ toast("Login হয়নি — আবার চেষ্টা করো।"); }
  });
});
out.addEventListener("click",function(){
  wrap.classList.remove("open");
  btn.setAttribute("aria-expanded","false");
  auth.signOut().then(function(){ toast("Logout হয়েছে — এই device-এর record রয়ে গেছে।"); });
});
document.addEventListener("click",function(e){
  if(wrap.classList.contains("open")&&!wrap.contains(e.target)){ wrap.classList.remove("open"); btn.setAttribute("aria-expanded","false"); }
});
document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&wrap.classList.contains("open")){ wrap.classList.remove("open"); btn.setAttribute("aria-expanded","false"); }
});
setInterval(function(){ var now=snapOf(); if(user&&now!==lastSnap){ pushCloud(); } },4000);
}catch(e){}})();
