const V='https://www.gstatic.com/firebasejs/12.19.0/firebase-';
const $=id=>document.getElementById(id);
const APP='./index.html';
let signup=false,A,F,auth,db;
const swap=async change=>change();
const buttons=['btnGoogleAuth','btnGuestAuth','btnAuthSubmit'].map($);
const busy=v=>buttons.forEach(b=>b.disabled=v);
const say=(t,ok)=>{$('msg').textContent=t;$('msg').className=ok?'ok':'';};
const errors={
  timeout:'No response. Open the hosted link in Chrome or Safari, not a preview or in-app browser.',
  'auth/operation-not-supported-in-this-environment':'Sign-in does not work here. Open the hosted link in Chrome or Safari.',
  'auth/weak-password':'Password is too weak.',
  'auth/too-many-requests':'Too many attempts. Try again later.',
  'auth/user-disabled':'This account is disabled.',
  'auth/email-already-in-use':'This email is already in use.',
  'auth/invalid-email':'Enter a valid email address.',
  'auth/invalid-credential':'Sign-in rejected. Check your password, or the Google client ID in Firebase.',
  'auth/unauthorized-domain':'Add this domain in Firebase > Authentication > Authorized domains.',
  'auth/operation-not-allowed':'Enable this sign-in method in Firebase Authentication.',
  'auth/admin-restricted-operation':'Enable Anonymous sign-in in Firebase Authentication.',
  'auth/popup-blocked':'Popup blocked. Allow popups and try again.',
  'auth/popup-closed-by-user':'Google sign-in cancelled.',
  'auth/network-request-failed':'Network error. Check your connection.'
};
async function run(task){
  if(!/^https?:$/.test(location.protocol))return say('This file is opened locally. Host it (https) to sign in.');
  busy(true);
  let timer;
  const limit=new Promise((_,no)=>timer=setTimeout(()=>no({code:'timeout'}),30000));
  try{await Promise.race([task(),limit]);}
  catch(e){console.error(e);say(errors[e.code]||(e.message==='TAKEN'?'Username already taken.':'Failed: '+(e.code||e.message)));}
  finally{clearTimeout(timer);busy(false);}
}

let view='signup',setupMode=false;
const main=document.querySelector('main');
function render(v){
  view=['login','step2'].includes(v)?v:'signup';
  signup=view!=='login';
  main.className=(signup?'signup':'login')+(view==='step2'?' step2':'')+(main.classList.contains('known')?' known':'');
  $('title').textContent=signup?'Get your free account':'Log in to Nyktara';
  $('btnAuthSubmit').textContent=!signup?'Login':view==='step2'?'Create account':'Continue with Email';
  $('authPassword').autocomplete=signup?'new-password':'current-password';
  say('');
}
const open_=v=>{history.pushState({v},'');render(v);};
$('btnToggleAuthMode').onclick=()=>open_('login');
$('back').onclick=()=>{if(!setupMode&&view==='signup')open_('login');else history.back();};
let onBack=()=>{};
$('eye').onclick=()=>{const f=$('authPassword');f.type=f.type==='password'?'text':'password';$('eye').style.opacity=f.type==='text'?.5:1;};
addEventListener('popstate',e=>setupMode?onBack():render(e.state?.v));
const reveal=()=>{document.documentElement.classList.remove('boot');clearTimeout(bootTimer);};
const bootTimer=setTimeout(()=>reveal(),8000);
if(!/^https?:$/.test(location.protocol))reveal(); /* preview from a file */
$('privacyLink').onclick=e=>{e.preventDefault();$('privacyText').hidden=!$('privacyText').hidden;};
$('authForm').onsubmit=e=>e.preventDefault();
render(history.state?.v);

try{
  const fsLoad=import(V+'firestore-lite.js');
  const [app,a]=await Promise.all([import(V+'app.js'),import(V+'auth.js')]);
  A=a;
  const fb=app.initializeApp({apiKey:"AIzaSyDZWHHSGkbdN5NLRdBKwecHHf7m2yu5cAk",authDomain:"yuki-820b3.firebaseapp.com",projectId:"yuki-820b3",storageBucket:"yuki-820b3.firebasestorage.app",messagingSenderId:"1055284096143",appId:"1:1055284096143:web:f9463859371eb606db14fa"});
  auth=A.initializeAuth(fb,{persistence:[A.indexedDBLocalPersistence,A.browserLocalPersistence]});
  const ready=fsLoad.then(f=>{F=f;db=f.getFirestore(fb);});
  ready.catch(e=>{console.error(e);say('Could not connect. Reload the page.');});
  let current;
  const go=()=>{
    const hops=JSON.parse(sessionStorage.getItem('hops')||'[]').filter(t=>Date.now()-t<30000);
    if(hops.length>=3){reveal();say('Could not open the chat. Reload the page.');return;}
    sessionStorage.setItem('hops',JSON.stringify([...hops,Date.now()]));
    localStorage.setItem('ready',current);
    location.replace(APP);
  };
  const setup=u=>swap(()=>{
    setupMode=true;main.className='signup step2 setup';
    $('title').textContent='Set up your profile';
    reveal();
    history.pushState({v:'setup'},'');
    onBack=()=>run(async()=>{
      if(u.isAnonymous)await A.deleteUser(u).catch(()=>A.signOut(auth));
      else await A.signOut(auth);
      location.reload();
    });
    $('authName').value=u.displayName||'';
    $('authUsername').value=(u.email||'').split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g,'_').slice(0,20);
    $('btnAuthSubmit').textContent='Done';say('Choose a name and username',true);
    $('authForm').onsubmit=e=>{
      e.preventDefault();
      const name=$('authName').value.trim(),user=$('authUsername').value.trim().toLowerCase().replace(/^@/,'');
      if(!name)return say('Enter your name.');
      if(!/^[a-z0-9_]{3,20}$/.test(user))return say('Username: 3-20 characters (a-z, 0-9, _).');
      run(async()=>{
        await ready;
        await F.runTransaction(db,async t=>{
          const h=F.doc(db,'usernames',user);
          if((await t.get(h)).exists())throw new Error('TAKEN');
          t.set(h,{uid:u.uid,at:F.serverTimestamp()});
          t.set(F.doc(db,'users',u.uid),{username:user,display:name,email:u.email||'',isGuest:u.isAnonymous,createdAt:F.serverTimestamp(),lastSeen:F.serverTimestamp(),emailVerified:u.emailVerified});
        });
        go();
      });
    };
  });
  A.onAuthStateChanged(auth,async u=>{
    if(!u){localStorage.removeItem('ready');reveal();return;}
    if(!u.isAnonymous&&!u.emailVerified){reveal();return;}
    current=u.uid;
    if(u.providerData?.some(x=>x.providerId==='google.com'))localStorage.setItem('last',JSON.stringify({name:u.displayName,email:u.email}));
    if(localStorage.getItem('ready')===u.uid)return go();
    const m=u.metadata||{};
    if(u.isAnonymous&&m.creationTime&&m.creationTime===m.lastSignInTime)return setup(u);
    try{
      await ready;
      const d=await F.getDoc(F.doc(db,'users',u.uid));
      if(d.exists()&&d.data().username)go();else setup(u);
    }catch(e){console.error(e);reveal();say('Could not connect. Check your internet and reload.');}
  });

  /* Google: sheet on this page; if the browser can't show it, same tab redirect. Never a new tab. */
  const CLIENT='1055284096143-ea00o5l199nd1g6ovmlgrs4alijl4s64.apps.googleusercontent.com';
  const rand=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(n=>n.toString(16).padStart(2,'0')).join('');
  const signIn=token=>run(()=>A.signInWithCredential(auth,A.GoogleAuthProvider.credential(token)));
  const redirect=hint=>{
    const state=rand(),nonce=rand();
    sessionStorage.setItem('oauth',JSON.stringify({state,nonce}));
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?'+new URLSearchParams({client_id:CLIENT,redirect_uri:location.origin+'/login.html',response_type:'id_token',scope:'openid email profile',...(typeof hint==='string'?{login_hint:hint}:{prompt:'select_account'}),state,nonce}));
  };
  $('btnGoogleAuth').onclick=()=>{
    if(!window.google?.accounts?.id||!('IdentityCredential' in window))return redirect();
    say('');
    google.accounts.id.initialize({client_id:CLIENT,use_fedcm_for_prompt:true,callback:res=>signIn(res.credential)});
    google.accounts.id.prompt(m=>{if(m.isSkippedMoment())redirect();});
  };
  let last=null;try{last=JSON.parse(localStorage.getItem('last'));}catch{}
  if(last?.email){
    main.classList.add('known');
    $('cont').hidden=false;
    $('cont').querySelector('span').textContent='Continue as '+(last.name||'you');
    $('cont').querySelector('small').textContent=last.email;
    $('cont').onclick=()=>redirect(last.email);
    $('btnGuestAuth').lastChild.textContent='Guest';
    $('btnGoogleAuth').lastChild.textContent='Google';
  } /* only for browsers without the in-page sheet */
  const back=new URLSearchParams(location.hash.slice(1));
  if(back.has('id_token')||back.has('error')){
    const saved=JSON.parse(sessionStorage.getItem('oauth')||'{}');
    sessionStorage.removeItem('oauth');
    history.replaceState(null,'',location.pathname);
    const token=back.get('id_token');
    let nonce;try{nonce=JSON.parse(atob(token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).nonce;}catch{}
    if(token&&saved.state===back.get('state')&&saved.nonce===nonce)signIn(token);
    else say('Google sign-in cancelled.');
  }
  $('btnGuestAuth').onclick=()=>{
    const b=$('btnGuestAuth'),label=b.lastChild,text=label.textContent;
    label.textContent='Please wait…';
    run(()=>A.signInAnonymously(auth)).finally(()=>label.textContent=text);
  };

  $('forgot').onclick=()=>{
    const email=$('authEmail').value.trim();
    if(!email||!$('authEmail').checkValidity())return say('Enter your email first.');
    run(async()=>{await A.sendPasswordResetEmail(auth,email);say('If this account exists, a reset link was sent.',true);});
  };
  $('authForm').onsubmit=e=>{
    e.preventDefault();
    const email=$('authEmail').value.trim().toLowerCase(),pass=$('authPassword').value;
    const name=$('authName').value.trim(),user=$('authUsername').value.trim().toLowerCase().replace(/^@/,'');
    if(view==='signup'){
      if(!email||!$('authEmail').checkValidity())return say('Enter a valid email address.');
      return open_('step2');
    }
    if(signup&&!name)return say('Enter your name.');
    if(signup&&!/^[a-z0-9_]{3,20}$/.test(user))return say('Username: 3-20 characters (a-z, 0-9, _).');
    if(!$('authEmail').checkValidity()||!email)return say('Enter a valid email address.');
    if(pass.length<6)return say('Password must be at least 6 characters.');
    
    run(async()=>{
      if(!signup){
        const c=await A.signInWithEmailAndPassword(auth,email,pass);
        if(!c.user.emailVerified){
          await A.sendEmailVerification(c.user).catch(()=>{});
          await A.signOut(auth);
          say('Verify your email first. Check your inbox.');
        }
        return;
      }
      const c=await A.createUserWithEmailAndPassword(auth,email,pass);
      try{
        await ready;
        await F.runTransaction(db,async t=>{
          const h=F.doc(db,'usernames',user);
          if((await t.get(h)).exists())throw new Error('TAKEN');
          t.set(h,{uid:c.user.uid});
          t.set(F.doc(db,'users',c.user.uid),{username:user,display:name,email,createdAt:F.serverTimestamp(),lastSeen:F.serverTimestamp(),emailVerified:false});
        });
      }catch(err){await A.deleteUser(c.user).catch(()=>{});throw err;}
      await A.sendEmailVerification(c.user);
      await A.signOut(auth);
      open_('login');
      say('Verification email sent. Verify, then sign in.',true);
    });
  };
}catch(e){console.error(e);reveal();say('Could not connect. Check your internet and reload.');}
