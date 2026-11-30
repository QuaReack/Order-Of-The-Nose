// ==UserScript==
// @name         Order Of The Nose
// @namespace    order-of-the-nose-49903
// @version      1.1.1
// @description  Private faction chain watcher coordination for Torn PDA
// @author       QuaReack
// @match        https://*.torn.com/factions.php*
// @match        https://*.torn.com/loader.php*
// @run-at       document-end
// @connect      aafnnnutzytzdpxyaftp.supabase.co
// @connect      api.torn.com
// ==/UserScript==
(() => {
  'use strict';
  const allowedPage = () => location.pathname === '/factions.php' || (location.pathname === '/loader.php' && new URL(location.href).searchParams.get('sid') === 'attack');
  if (window.top !== window.self || !document.body || !allowedPage()) return;
  const ID = 'nose-49903-v11';
  if (document.getElementById(ID)) return;
  const ENDPOINT = 'https://aafnnnutzytzdpxyaftp.supabase.co/functions/v1/nose-auth';
  const PUBLIC = 'sb_publishable_LCU6xhEg_-38AWfoemUf-w_4NXZgmjg';
  const STORE = 'nose-session-v11';
  const storage = typeof PDA_storage !== 'undefined' ? PDA_storage : null;
  const host = document.createElement('div'); host.id = ID; document.body.append(host);
  const sh = host.attachShadow({mode:'closed'});
  sh.innerHTML = `<style>
  :host{all:initial;position:fixed;right:8px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:2147482990;color:#e6e8eb;font:13px system-ui,sans-serif;width:min(168px,calc(100vw - 16px))}
  *{box-sizing:border-box}[hidden]{display:none!important}button,input{font:inherit;color:inherit}button{min-height:44px;background:#252b35;border:1px solid #424854;border-radius:8px;padding:6px 9px;cursor:pointer;touch-action:manipulation}button:disabled{opacity:.5}button:focus-visible,input:focus-visible{outline:2px solid #d4af37}button.gold{background:#d4af37;color:#17191e;font-weight:700;border-color:#d4af37}#bar{width:100%;display:flex;align-items:center;gap:4px;background:#141820;border:1px solid #65552a;text-align:left;box-shadow:0 2px 8px #0008;padding:4px 6px;min-height:44px}.grow{flex:1;min-width:0}.title{font-size:9px;letter-spacing:0;font-weight:800;white-space:nowrap;display:block;color:#d4af37}.status{font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}.ok{color:#72d99c}.bad{color:#ff9b94}.muted{color:#aeb6c2}.panel{width:min(260px,calc(100vw - 16px));margin-left:auto;position:absolute;bottom:48px;right:0;background:#141820;border:1px solid #65552a;border-radius:10px;padding:8px;max-height:42vh;max-height:42dvh;overflow:auto;overscroll-behavior:contain;box-shadow:0 4px 15px #0009}.stack{display:grid;gap:5px}.row{display:flex;gap:6px;align-items:center}.row button{flex:1}.small{font-size:11px;line-height:1.4}.message{overflow-wrap:anywhere}.names{max-height:84px;overflow:auto;display:grid;gap:4px}.person{padding:4px;background:#202630;border-radius:6px;overflow-wrap:anywhere}.footer{display:flex;align-items:center;justify-content:space-between;margin-top:5px}.credit{font-size:8px;color:#fff;opacity:.22}.key{width:100%;min-height:44px;background:#252b35;border:1px solid #515966;border-radius:8px;padding:8px;font-size:16px}.policy{border-collapse:collapse;width:100%;font-size:10px;line-height:1.3}.policy th,.policy td{text-align:left;vertical-align:top;padding:4px 2px;border-bottom:1px solid #343943;overflow-wrap:anywhere}.policy th{width:32%;color:#d4af37;font-weight:600}.check{display:flex;align-items:flex-start;gap:5px;line-height:1.4}.check input{width:18px;height:18px;flex:none}.link{color:#d4af37}#dock{flex:0 0 auto;min-width:44px}.footer{flex-wrap:wrap}.stack>.row:last-child{flex-wrap:wrap}.stack>.row:last-child .credit{margin-left:auto}.above{bottom:auto;top:48px}
  </style><button id="bar" aria-expanded="false" type="button"><span aria-hidden="true">🛡</span><span class="grow"><span class="title">ORDER OF THE NOSE</span><span id="summary" class="status muted">Connect with Torn</span></span><span id="arrow" aria-hidden="true">▾</span></button>
  <section id="panel" class="panel" hidden><div class="stack">
    <div id="message" class="small message muted" role="status">Private pilot · faction #49903</div>
    <form id="login" class="stack" autocomplete="off">
      <label for="key">Dedicated Public Only Torn API key</label><input id="key" class="key" type="password" maxlength="16" required autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="16-character API key">
      <table class="policy"><tbody>
      <tr><th>Data storage</th><td>Player ID, name, faction, watcher status, timestamps and session hash on our Supabase project until logout, replacement or admin deletion. Access expires in 30 min.</td></tr>
      <tr><th>Data sharing</th><td>Active watcher names and times: verified faction members. Database records: project administrators.</td></tr>
      <tr><th>Purpose</th><td>Identity verification and chain watcher coordination.</td></tr>
      <tr><th>Key handling</th><td>Checked directly with Torn first, then sent over HTTPS to our Supabase function and Torn API for verification. Not intentionally stored by the code or shared with faction members. Server operators must protect requests and logs.</td></tr>
      <tr><th>Access</th><td>Public Only; key/info and faction/49903/members. Never enter a Torn password.</td></tr>
      </tbody></table>
      <label class="check small"><input id="consent" type="checkbox" required> I agree to the above data and key use.</label>
      <label class="check small" id="remember-label"><input id="remember" type="checkbox"> Keep temporary session in PDA storage across pages (not the API key). Device/script access is not a secure vault.</label>
      <button class="gold" type="submit">Connect with Torn</button>
    </form>
    <div id="dash" class="stack" hidden><div id="identity" class="small muted"></div><div id="names" class="names"></div><div class="row"><button id="toggle" class="gold" type="button">Start watching</button><button id="refresh" type="button">Refresh</button></div><button id="logout" type="button">Disconnect</button><div id="sync" class="small muted"></div><div class="small muted">Minimise to keep the bar visible. Monitoring pauses when inactive; status expires without a heartbeat. A connection is not proof of attention.</div></div>
    <div class="row"><button id="dock" type="button" class="small">Move bar</button><span class="grow small muted">V1.1.1 · pilot</span><span class="credit">created by QuaReack</span></div>
  </div></section>`;
  const $ = x => sh.querySelector(x);
  const bar=$('#bar'), panel=$('#panel');
  let session=null, watchers=[], synced=0, serverAt=0, own=false, busy=false, lastBeat=0, lastPoll=0, waitUntil=0, tab=null, top=false;
  const elapsed = () => performance.now();
  const valid = s => !!s && /^[a-f0-9]{64}$/.test(s.token || '') && Number.isSafeInteger(s.player?.id) && s.player.id>0 && Number(s.player.faction)===49903 && typeof s.player.name==='string' && Number.isFinite(s.expires) && s.expires>Date.now();
  function msg(t, bad=false){$('#message').textContent=t;$('#message').className='small message '+(bad?'bad':'muted');}
  function setExpanded(v){panel.hidden=!v;bar.setAttribute('aria-expanded',String(v));$('#arrow').textContent=v?'▴':'▾';}
  function visible(){return allowedPage() && !document.hidden && (tab ? tab.isActiveTab===true && tab.isWebViewVisible===true : document.hasFocus());}
  async function tabState(){try{const t=await window.flutter_inappwebview.callHandler('PDA_getTabState'); if(typeof t?.isActiveTab==='boolean'&&typeof t?.isWebViewVisible==='boolean')tab=t;}catch{}}
  window.addEventListener('tornpda:tabState', e=>{const t=e.detail;if(typeof t?.isActiveTab==='boolean'&&typeof t?.isWebViewVisible==='boolean')tab=t;else void tabState();});
  async function forget(old){if(!storage||!old?.remember)return;try{const saved=await storage.get(STORE,null);if(saved?.token===old.token)await storage.delete(STORE);}catch{}}
  async function save(){if(!storage||!session?.remember)return;try{await storage.set(STORE,session);}catch{session.remember=false;msg('Session storage unavailable; reconnect after page changes.',true);}}
  async function clear(){const old=session;session=null;watchers=[];own=false;synced=0;lastBeat=0;await forget(old);render();}
  async function verifyPublicKey(key){
    let d, r;
    try{
      if(typeof PDA_httpGet!=='function')throw Error();
      r=await PDA_httpGet('https://api.torn.com/v2/key/info', {Authorization:'ApiKey '+key,Accept:'application/json'});
      d=typeof r.responseText==='string'?JSON.parse(r.responseText):r.responseText;
    }catch{throw new Error('Could not verify the key directly with Torn.');}
    if(Number(r.status)!==200||d?.error||d?.info?.access?.type!=='Public Only')throw new Error('Torn rejected this key or it is not Public Only. Use a dedicated Public Only key.');
  }
  async function post(body){
    let r;
    try{if(typeof PDA_httpPost!=='function')throw Error();r=await PDA_httpPost(ENDPOINT,{apikey:PUBLIC,'Content-Type':'application/json',Accept:'application/json'},JSON.stringify(body));}catch{throw new Error('PDA connection failed. Check network and try again.');}
    let d;try{d=typeof r.responseText==='string'?JSON.parse(r.responseText):r.responseText;}catch{throw new Error('Unexpected server response.');}
    const code=Number(r.status);
    if(code===401&&body.action!=='login'){await clear();throw new Error('Session expired or replaced. Reconnect with Torn.');}
    if(code===429){waitUntil=Date.now()+60000;throw new Error('Rate limit reached. Try again in one minute.');}
    if(code!==200||d?.success!==true){const safe=['Use a dedicated Public Only API key','You are not a member of faction 49903','Authentication unavailable or key rejected','Login protection unavailable','Watcher service unavailable'];throw new Error(safe.includes(d?.error)?d.error:'Request rejected ('+(code||'network')+').');}
    return d;
  }
  function render(){
    const connected=valid(session), fresh=connected&&synced>0&&elapsed()-synced<45000;
    const age= Math.max(0, elapsed()-synced);
    const active=fresh?watchers.filter(w=>serverAt+age-Date.parse(w.last_seen_at)<90000):[];
    const summary=$('#summary');summary.className='status '+(!connected?'muted':fresh&&active.length?'ok':'bad');
    summary.textContent=!connected?'Connect with Torn':!fresh?'Watcher status unconfirmed':active.length?active.length+' watching · '+active.map(w=>w.name).join(', '):'No confirmed watchers';
    $('#login').hidden=connected;$('#dash').hidden=!connected;
    if(!connected)return;
    $('#identity').textContent='Signed in as '+session.player.name;
    $('#toggle').textContent=own?'Stop watching':'Start watching';
    $('#sync').textContent=(fresh?'Updated '+Math.floor(age/1000)+'s ago':'Not synced / stale')+' · session '+Math.max(0,Math.ceil((session.expires-Date.now())/60000))+'m left';
    const list=$('#names');list.replaceChildren();
    if(!active.length){const n=document.createElement('div');n.className='small '+(fresh?'bad':'muted');n.textContent=fresh?'No confirmed active watchers.':'Waiting for server confirmation.';list.append(n);}
    for(const w of active){const n=document.createElement('div');n.className='person';n.textContent=w.name+(w.id===session.player.id?' (you)':'');list.append(n);}
  }
  async function accept(d){
    const at=Date.parse(d.server_time);if(!Array.isArray(d.watchers)||!Number.isFinite(at))throw new Error('Invalid watcher data.');
    watchers=d.watchers.filter(w=>Number.isSafeInteger(Number(w.id))&&typeof w.name==='string'&&Number.isFinite(Date.parse(w.last_seen_at))).map(w=>({...w,id:Number(w.id)}));
    serverAt=at;synced=elapsed();const mine=watchers.find(w=>w.id===session.player.id);own=!!mine;if(mine)lastBeat=elapsed()-Math.max(0,at-Date.parse(mine.last_seen_at));render();
  }
  async function action(a){if(!valid(session)){await clear();throw new Error('Session expired. Connect again.');}const d=await post({action:a,session:session.token});if(a==='logout'){await clear();return;}await accept(d);}
  async function run(fn){if(busy||Date.now()<waitUntil)return;busy=true;for(const b of panel.querySelectorAll('button'))b.disabled=true;try{await fn();}catch(e){msg(e.message||'Connection failed.',true);render();}finally{busy=false;for(const b of panel.querySelectorAll('button'))b.disabled=false;}}
  $('#login').addEventListener('submit',e=>{e.preventDefault();const key=$('#key').value.trim();$('#key').value='';if(!$('#consent').checked||!(/^[a-zA-Z0-9]{16}$/).test(key)){msg('Enter a valid dedicated Public Only key and confirm consent.',true);return;}const remember=!!storage&&$('#remember').checked;run(async()=>{msg('Verifying with Torn…');await verifyPublicKey(key);const d=await post({action:'login',apiKey:key});const candidate={token:d.session,player:d.player,expires:Date.parse(d.expiresAt),remember};if(!valid(candidate))throw new Error('Invalid login response.');session=candidate;own=false;await save();msg('Connected. Start watching when ready.');await action('list');setExpanded(false);});});
  $('#toggle').addEventListener('click',()=>run(async()=>{const a=own?'stop':'start';await action(a);msg(own?'Watching. Keep the active PDA tab visible.':'Watch stopped.');setExpanded(false);}));
  $('#refresh').addEventListener('click',()=>run(async()=>{await action('list');msg('Watcher list refreshed.');}));
  $('#logout').addEventListener('click',()=>run(async()=>{try{await action('logout');msg('Disconnected.');}catch(e){await clear();msg('Disconnected locally; server session may remain until expiry.',true);}}));
  bar.addEventListener('click',()=>{setExpanded(panel.hidden);render();});
  $('#dock').addEventListener('click',()=>{top=!top;host.style.top=top?'calc(56px + env(safe-area-inset-top,0px))':'';host.style.bottom=top?'auto':'';panel.classList.toggle('above',top);});
  async function cycle(){
    if(!allowedPage()){host.hidden=true;return;}host.hidden=false;
    if(session&&!valid(session)){await clear();msg('Session expired. Connect again.',true);return;}
    render();if(!session||busy||document.hidden||Date.now()<waitUntil)return;
    if(elapsed()-lastPoll<15000)return;lastPoll=elapsed();
    await tabState();if(!visible()||busy||!valid(session))return;
    await run(async()=>{await action(own&&elapsed()-lastBeat>=30000?'heartbeat':'list');msg(own?'Watching.':'Connected.');});
  }
  async function init(){
    if(!storage)$('#remember-label').hidden=true;
    else try{const old=await storage.get(STORE,null);if(valid(old)&&old.remember){session=old;msg('Restoring temporary session…');}else if(old)await storage.delete(STORE);}catch{}
    render();await tabState();if(session&&visible())await run(()=>action('list'));lastPoll=elapsed();
    setInterval(cycle,3000);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)void cycle();});
  }
  void init();
})();
