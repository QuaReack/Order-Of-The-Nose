// ==UserScript==
// @name         Order Of The Nose
// @namespace    order-of-the-nose-49903
// @version      1.1.5
// @description  Private faction chain watcher coordination for Torn PDA
// @author       QuaReack
// @match        https://*.torn.com/factions.php*
// @match        https://*.torn.com/loader.php*
// @match        https://*.torn.com/page.php*
// @run-at       document-end
// @connect      aafnnnutzytzdpxyaftp.supabase.co
// @connect      api.torn.com
// ==/UserScript==
(() => {
  'use strict';
  const allowedPage = () => {
    const url = new URL(location.href);
    return url.pathname === '/factions.php' ||
      (['/loader.php', '/page.php'].includes(url.pathname) &&
       url.searchParams.get('sid') === 'attack');
  };
  if (window.top !== window.self || !document.body || !allowedPage()) return;
  const ID = 'nose-49903-v11';
  if (document.getElementById(ID)) return;
  const ENDPOINT = 'https://aafnnnutzytzdpxyaftp.supabase.co/functions/v1/nose-auth';
  const PUBLIC = 'sb_publishable_LCU6xhEg_-38AWfoemUf-w_4NXZgmjg';
  const STORE = 'nose-auto-v112';
  const PDA_KEY = '###PDA-APIKEY###';
  const storage = typeof PDA_storage !== 'undefined' ? PDA_storage : null;
  const host = document.createElement('div'); host.id = ID; document.body.append(host);
  const sh = host.attachShadow({mode:'closed'});
  sh.innerHTML = `<style>
  :host{all:initial;position:fixed;right:8px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:2147482990;color:#e6e8eb;font:13px system-ui,sans-serif;width:min(168px,calc(100vw - 16px))}
  *{box-sizing:border-box}[hidden]{display:none!important}button,input{font:inherit;color:inherit}button{min-height:44px;background:#252b35;border:1px solid #424854;border-radius:8px;padding:6px 9px;cursor:pointer;touch-action:manipulation}button:disabled{opacity:.5}button:focus-visible,input:focus-visible{outline:2px solid #d4af37}button.gold{background:#d4af37;color:#17191e;font-weight:700;border-color:#d4af37}#bar{width:100%;display:flex;align-items:center;gap:4px;background:#141820;border:1px solid #65552a;text-align:left;box-shadow:0 2px 8px #0008;padding:4px 6px;min-height:44px}.grow{flex:1;min-width:0}.title{font-size:9px;letter-spacing:0;font-weight:800;white-space:nowrap;display:block;color:#d4af37}.status{font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}.ok{color:#72d99c}.bad{color:#ff9b94}.muted{color:#aeb6c2}.panel{width:min(260px,calc(100vw - 16px));margin-left:auto;position:absolute;bottom:48px;right:0;background:#141820;border:1px solid #65552a;border-radius:10px;padding:8px;max-height:42vh;max-height:42dvh;overflow:auto;overscroll-behavior:contain;box-shadow:0 4px 15px #0009}.stack{display:grid;gap:5px}.row{display:flex;gap:6px;align-items:center}.row button{flex:1}.small{font-size:11px;line-height:1.4}.message{overflow-wrap:anywhere}.names{max-height:84px;overflow:auto;display:grid;gap:4px}.person{padding:4px;background:#202630;border-radius:6px;overflow-wrap:anywhere}.footer{display:flex;align-items:center;justify-content:space-between;margin-top:5px}.credit{font-size:8px;color:#fff;opacity:.22}.key{width:100%;min-height:44px;background:#252b35;border:1px solid #515966;border-radius:8px;padding:8px;font-size:16px}.policy{border-collapse:collapse;width:100%;font-size:10px;line-height:1.3}.policy th,.policy td{text-align:left;vertical-align:top;padding:4px 2px;border-bottom:1px solid #343943;overflow-wrap:anywhere}.policy th{width:32%;color:#d4af37;font-weight:600}.check{display:flex;align-items:flex-start;gap:5px;line-height:1.4}.check input{width:18px;height:18px;flex:none}.link{color:#d4af37}#dock{flex:0 0 auto;min-width:44px}.footer{flex-wrap:wrap}.stack>.row:last-child{flex-wrap:wrap}.stack>.row:last-child .credit{margin-left:auto}.above{bottom:auto;top:48px}
  
  details{font-size:11px;color:#aeb6c2}summary{cursor:pointer;padding:5px 0} .stop{background:#47262a;color:#ffaaaa;border-color:#704048} .message:empty{display:none} #login p{margin:0} .foot{display:flex;justify-content:space-between;align-items:center}
  </style><button id="bar" aria-expanded="false" type="button"><span aria-hidden="true">🛡</span><span class="grow"><span class="title">ORDER OF THE NOSE</span><span id="summary" class="status muted">Connect with Torn</span></span><span id="arrow" aria-hidden="true">▾</span></button>
  <section id="panel" class="panel" hidden><div class="stack">
    <div id="message" class="small message muted" role="status"></div>
    <form id="login" class="stack">
      <p class="small">Assign a dedicated Public Only key in this script's Torn PDA settings. Reload the page after changing it.</p>
      <details open><summary>API key and privacy information</summary><table class="policy"><tbody>
      <tr><th>Storage</th><td>Player ID, name, faction, watcher status, timestamps and session hash on our Supabase project until logout, replacement or admin deletion. Access lasts 30 minutes and renews automatically.</td></tr>
      <tr><th>Sharing</th><td>Active watcher names and times: verified faction members. Database records: project administrators.</td></tr>
      <tr><th>Purpose</th><td>Identity verification and chain watcher coordination.</td></tr>
      <tr><th>Key</th><td>Checked directly with Torn before sending over HTTPS to our Supabase function for login and periodic renewal. The code does not intentionally store the raw API key or share it with members. Server operators must protect requests and logs.</td></tr>
      <tr><th>Access</th><td>Public Only; key/info and faction/49903/members. Consent, a key fingerprint and a temporary session are saved in PDA's per-script storage, which is not a secure vault.</td></tr>
      </tbody></table></details>
      <label class="check small"><input id="consent" type="checkbox" required> I approve the above data use and automatic login and renewal with my dedicated key.</label>
      <button class="gold" type="submit">Connect with Torn</button>
    </form>
    <div id="dash" class="stack" hidden><div id="identity" class="small muted"></div><div id="names" class="names"></div><button id="toggle" class="gold" type="button">Start watching</button><div id="sync" class="small muted"></div></div>
    <details><summary>⚙ Settings</summary><div class="stack"><button id="refresh" type="button" hidden>Refresh</button><button id="dock" type="button">Move bar</button><button id="logout" type="button" hidden>Disconnect &amp; disable auto-login</button><details><summary>Help and privacy</summary><div class="small">Watching requires an active visible PDA tab on a supported page. After 90 seconds without a heartbeat your status expires. Renewals recheck your Public Only key and membership. A connection is not proof of attention. Disconnect to revoke saved consent and the session. The API key remains in PDA settings; the script stores only its fingerprint, consent and temporary session, not the raw key. Supabase receives the key for authentication and stores player identity, session hash, watcher status and timestamps.</div></details></div></details>
    <div class="foot"><span class="small muted">V1.1.5</span><span class="credit">created by QuaReack</span></div>
  </div></section>`;
  const $ = x => sh.querySelector(x);
  const bar=$('#bar'), panel=$('#panel');
  let record=null, fingerprint=null, session=null, watchers=[], synced=0, serverAt=0, own=false;
  let busy=false, lastBeat=0, lastPoll=0, authRetryAt=0, waitUntil=0, tab=null, top=false;
  let ready=false, pendingToggle=null, drainingToggle=false;
  const POLL_MS=5000;
  const elapsed=()=>performance.now();
  const keyOK=()=>/^[a-zA-Z0-9]{16}$/.test(PDA_KEY);
  const valid=s=>!!s&&/^[a-f0-9]{64}$/.test(s.token||'')&&Number.isSafeInteger(s.player?.id)&&s.player.id>0&&Number(s.player.faction)===49903&&typeof s.player.name==='string'&&Number.isFinite(s.expires)&&s.expires>Date.now();
  const approved=r=>!!fingerprint&&r?.fingerprint===fingerprint&&r?.consent===true&&Number.isSafeInteger(r.playerId)&&r.playerId>0;
  const matches=(a,b)=>a?.fingerprint===b?.fingerprint&&a?.playerId===b?.playerId&&a?.consent===b?.consent&&a?.session?.token===b?.session?.token;
  function fail(message,status=0){const e=new Error(message);e.status=status;return e;}
  function msg(t='',bad=false){$('#message').textContent=t;$('#message').className='small message '+(bad?'bad':'muted');}
  function setExpanded(v){panel.hidden=!v;bar.setAttribute('aria-expanded',String(v));$('#arrow').textContent=v?'▴':'▾';}
  function visible(){return allowedPage()&&!document.hidden&&(tab?tab.isActiveTab===true&&tab.isWebViewVisible===true:document.hasFocus());}
  async function tabState(){try{const t=await window.flutter_inappwebview.callHandler('PDA_getTabState');if(typeof t?.isActiveTab==='boolean'&&typeof t?.isWebViewVisible==='boolean')tab=t;}catch{}}
  window.addEventListener('tornpda:tabState',e=>{const t=e.detail;if(typeof t?.isActiveTab==='boolean'&&typeof t?.isWebViewVisible==='boolean')tab=t;else void tabState();});
  function adopt(r){const next=approved(r)?r.session:null;if(session?.token!==next?.token){watchers=[];synced=0;own=false;lastBeat=0;}record=r;session=next||null;}
  async function readRecord(){return await storage.get(STORE,null);}
  async function refreshRecord(){const r=await readRecord();if(!matches(record,r))adopt(r);}
  async function storeRecord(next,expected){const current=await readRecord();if(!matches(current,expected)){adopt(current);throw fail('Session changed in another tab.');}await storage.set(STORE,next);adopt(next);}
  async function revoke(expected){await storeRecord(null,expected);$('#consent').checked=false;render();}
  async function verifyPublicKey(){
    if(!keyOK())throw fail('Set a dedicated Public Only key in PDA script settings, then reload.',403);
    let r,d;try{r=await PDA_httpGet('https://api.torn.com/v2/key/info',{Authorization:'ApiKey '+PDA_KEY,Accept:'application/json'});d=typeof r.responseText==='string'?JSON.parse(r.responseText):r.responseText;}catch{throw fail('Could not reach Torn to verify the key.');}
    if(d?.error){const code=Number(d.error.code);if([1,2,10,13,16,18].includes(code))throw fail('Torn rejected the configured key. Check PDA settings.',403);throw fail('Torn key verification temporarily unavailable.');}
    if(Number(r.status)!==200)throw fail('Torn key verification unavailable.');
    if(d?.info?.access?.type!=='Public Only')throw fail('Only a dedicated Public Only key is accepted. Your key was not sent to Supabase.',403);
    const id=Number(d.info?.user?.id);if(!Number.isSafeInteger(id)||id<=0)throw fail('Could not verify Torn identity.');return id;
  }
  async function post(body){
    let r,d;try{r=await PDA_httpPost(ENDPOINT,{apikey:PUBLIC,'Content-Type':'application/json',Accept:'application/json'},JSON.stringify(body));d=typeof r.responseText==='string'?JSON.parse(r.responseText):r.responseText;}catch{throw fail('PDA connection failed.');}
    const code=Number(r.status);if(code===429){waitUntil=Date.now()+60000;throw fail('Rate limit reached. Retrying later.',429);}
    if(code===401)throw fail('Session expired or replaced.',401);
    if(code===403)throw fail('Key or faction membership rejected.',403);
    if(code!==200||d?.success!==true)throw fail('Server temporarily unavailable ('+(code||'network')+').',code);
    return d;
  }
  function render(){
    const connected=valid(session),fresh=connected&&synced>0&&elapsed()-synced<45000,age=Math.max(0,elapsed()-synced);
    const active=fresh?watchers.filter(w=>serverAt+age-Date.parse(w.last_seen_at)<90000):[];
    const summary=$('#summary');summary.className='status '+(!connected?'muted':fresh&&active.length?'ok':'bad');
    summary.textContent=!connected?(approved(record)?'Connecting…':'Connect with Torn'):!fresh?'Status unconfirmed':active.length?active.length+' watching · '+active.map(w=>w.name).join(', '):'No confirmed watchers';
    $('#login').hidden=connected||approved(record);$('#dash').hidden=!connected;$('#refresh').hidden=!connected;$('#logout').hidden=!approved(record)&&!connected;
    if(!connected)return;
    if(pendingToggle){summary.textContent=pendingToggle.action==='start'?'Starting…':'Stopping…';summary.className='status muted';}
    $('#identity').textContent='Signed in as '+session.player.name;
    const toggle=$('#toggle');
    toggle.textContent=pendingToggle?(pendingToggle.action==='start'?'Starting…':'Stopping…'):(own?'Stop watching':'Start watching');
    toggle.className=(pendingToggle?pendingToggle.action==='stop':own)?'stop':'gold';
    toggle.disabled=!!pendingToggle||!fresh||Date.now()<waitUntil;
    $('#sync').textContent=fresh?'Updated '+Math.floor(age/1000)+'s ago':'Status unconfirmed';
    const list=$('#names');list.replaceChildren();
    if(!active.length){const n=document.createElement('div');n.className='small muted';n.textContent=fresh?'No active watchers.':'Waiting for confirmation.';list.append(n);}
    for(const w of active){const n=document.createElement('div');n.className='person';n.textContent=w.name+(w.id===session.player.id?' (you)':'');list.append(n);}
  }
  function accept(d){
    const at=Date.parse(d.server_time);if(!Array.isArray(d.watchers)||!Number.isFinite(at))throw fail('Invalid watcher data.');
    watchers=d.watchers.filter(w=>Number.isSafeInteger(Number(w.id))&&typeof w.name==='string'&&Number.isFinite(Date.parse(w.last_seen_at))).map(w=>({...w,id:Number(w.id)}));
    serverAt=at;synced=elapsed();const mine=watchers.find(w=>w.id===session.player.id);own=!!mine;if(mine)lastBeat=elapsed()-Math.max(0,at-Date.parse(mine.last_seen_at));render();
  }
  async function action(a){if(!valid(session))throw fail('Session expired.',401);const token=session.token;const d=await post({action:a,session:token});if(a!=='logout')accept(d);}
  async function authenticate(renew,explicit=false){
    const expected=record,old=session;authRetryAt=Date.now()+60000;
    if(!visible())throw fail('Open the active PDA tab to connect.');
    try{
      const id=await verifyPublicKey();
      if(!explicit&&(!approved(expected)||expected.playerId!==id))throw fail('Account changed. Approve the configured key again.',403);
      if(!matches(await readRecord(),expected)||!visible())throw fail('Tab or session changed. Try again.');
      const body={action:renew?'renew':'login',apiKey:PDA_KEY};if(renew)body.session=old.token;
      const d=await post(body);
      const candidate={token:d.session,player:d.player,expires:Date.parse(d.expiresAt)};
      if(!valid(candidate)||candidate.player.id!==id||(renew&&d.renewed!==true))throw fail('Invalid authentication response.');
      try{await storeRecord({fingerprint,consent:true,playerId:id,session:candidate},expected);}catch(e){try{await post({action:'logout',session:candidate.token});}catch{}throw e;}
      msg();await action('list');
    }catch(e){
      if(e.status===403||e.status===401){
        const current=await readRecord();
        if(matches(current,expected)&&approved(expected)){
          await revoke(expected);if(valid(old))try{await post({action:'logout',session:old.token});}catch{}
        }else adopt(current);
      }
      throw e;
    }
  }
  async function run(fn){
    if(busy||Date.now()<waitUntil)return;
    busy=true;
    for(const b of panel.querySelectorAll('button'))if(b.id!=='toggle')b.disabled=true;
    render();
    try{await fn();}catch(e){
      if(e.status===401&&approved(record)){try{const current=await readRecord();if(matches(current,record))await revoke(record);else adopt(current);}catch{}}
      msg(e.message||'Connection failed.',true);
    }finally{
      busy=false;
      for(const b of panel.querySelectorAll('button'))b.disabled=false;
      render();
      if(pendingToggle&&!drainingToggle)void drainToggle();
    }
  }
  // Serialize writes with an in-flight poll/renewal, but never discard a tap.
  async function drainToggle(){
    if(busy||drainingToggle||!pendingToggle)return;
    drainingToggle=true;
    const command=pendingToggle;
    try{
      if(Date.now()<waitUntil){msg('Rate limited. Try again after one minute.',true);return;}
      await run(async()=>{
        await tabState();
        if(!visible())throw fail('Open the active PDA tab and try again.');
        await refreshRecord();
        if(!valid(session)||session.player.id!==command.playerId)throw fail('Session changed. Reconnect or try again.');
        // One server write; no preliminary watcher-list request.
        try{await action(command.action);}catch(e){
          // A lost response may mean the write succeeded. Do not show old data as confirmed.
          synced=0;lastPoll=-POLL_MS;throw e;
        }
        if(own!==(command.action==='start')){synced=0;lastPoll=-POLL_MS;throw fail('Status not confirmed. Refresh and try again.');}
        lastPoll=elapsed();msg();
      });
    }finally{
      pendingToggle=null;drainingToggle=false;render();
    }
  }
  $('#login').addEventListener('submit',e=>{e.preventDefault();if(!ready||!$('#consent').checked)return;run(async()=>{await tabState();await refreshRecord();if(approved(record))return;msg('Verifying…');await authenticate(false,true);setExpanded(false);});});
  $('#toggle').addEventListener('click',()=>{
    if(pendingToggle||!valid(session)||!synced||elapsed()-synced>=45000||Date.now()<waitUntil)return;
    pendingToggle={action:own?'stop':'start',playerId:session.player.id};
    msg();render();void drainToggle();
  });
  $('#refresh').addEventListener('click',()=>run(async()=>{await tabState();if(!visible())return;await refreshRecord();await action('list');msg();}));
  $('#logout').addEventListener('click',()=>run(async()=>{await refreshRecord();const old=session;await revoke(record);if(valid(old)){try{await post({action:'logout',session:old.token});}catch{msg('Auto-login disabled. Server session may remain until expiry.',true);return;}}msg('Disconnected.');}));
  bar.addEventListener('click',()=>{setExpanded(panel.hidden);render();});
  $('#dock').addEventListener('click',()=>{top=!top;host.style.top=top?'calc(56px + env(safe-area-inset-top,0px))':'';host.style.bottom=top?'auto':'';panel.classList.toggle('above',top);});
  async function cycle(){
    if(!allowedPage()){host.hidden=true;return;}host.hidden=false;render();
    if(!ready||busy||pendingToggle||document.hidden||Date.now()<waitUntil||elapsed()-lastPoll<POLL_MS)return;lastPoll=elapsed();
    await run(async()=>{
      await tabState();if(!visible())return;await refreshRecord();if(!approved(record))return;
      if(!valid(session)){if(Date.now()>=authRetryAt)await authenticate(false);return;}
      if(pendingToggle)return;
      if(own&&elapsed()-lastBeat>=30000)await action('heartbeat');
      else await action('list');
      if(!pendingToggle&&session.expires-Date.now()<=5*60000&&Date.now()>=authRetryAt)await authenticate(true);
      msg();
    });
  }
  async function init(){
    if(!storage||!keyOK()||!crypto.subtle){msg('Set a dedicated Public Only API key in PDA script settings and use a current PDA version, then reload.',true);return;}
    try{const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(PDA_KEY));fingerprint=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');adopt(await readRecord());ready=true;}
    catch{msg('PDA storage unavailable. Automatic login requires native storage.',true);return;}
    render();lastPoll=-POLL_MS;await cycle();setInterval(()=>{void cycle();},1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastPoll=-POLL_MS;void cycle();}});
  }
  void init();
})();
