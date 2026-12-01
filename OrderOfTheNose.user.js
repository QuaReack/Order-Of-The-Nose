// ==UserScript==
// @name         Order Of The Nose
// @namespace    order-of-the-nose-49903
// @version      1.2.2
// @description  Private faction chain watcher, ranked war hits and manual HELP for Torn PDA and desktop
// @author       QuaReack
// @match        https://*.torn.com/factions.php*
// @match        https://*.torn.com/loader.php*
// @match        https://*.torn.com/page.php*
// @run-at       document-end
// @connect      aafnnnutzytzdpxyaftp.supabase.co
// @connect      api.torn.com
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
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
  const OPS = ENDPOINT.replace(/nose-auth$/, 'nose-ops');
  const PUBLIC = 'sb_publishable_LCU6xhEg_-38AWfoemUf-w_4NXZgmjg';
  const STORE = 'nose-auto-v112';
  const MOBILE=typeof PDA_storage!=='undefined'&&typeof PDA_httpGet==='function'&&typeof PDA_httpPost==='function';
  const DESKTOP=!MOBILE&&typeof GM_getValue==='function'&&typeof GM_setValue==='function'&&typeof GM_deleteValue==='function'&&typeof GM_xmlhttpRequest==='function';
  let apiKey=MOBILE?'###PDA-APIKEY###':'';
  const storage=MOBILE?PDA_storage:DESKTOP?{
    get:(k,d)=>GM_getValue(k,d),set:(k,v)=>v===null?GM_deleteValue(k):GM_setValue(k,v)
  }:null;
  function desktopRequest(method,url,headers,data){
    return new Promise((resolve,reject)=>GM_xmlhttpRequest({method,url,headers,data,anonymous:true,timeout:25000,
      onload:resolve,onerror:()=>reject(new Error('Network error')),ontimeout:()=>reject(new Error('Timeout')),onabort:()=>reject(new Error('Aborted'))}));
  }
  const httpGet=(url,headers)=>MOBILE?PDA_httpGet(url,headers):desktopRequest('GET',url,headers);
  const httpPost=(url,headers,data)=>MOBILE?PDA_httpPost(url,headers,data):desktopRequest('POST',url,headers,data);
  const host = document.createElement('div'); host.id = ID; document.body.append(host);
  const sh = host.attachShadow({mode:'closed'});
  sh.innerHTML = `<style>
  :host{all:initial;position:fixed;right:8px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:2147482990;color:#e6e8eb;font:13px system-ui,sans-serif;width:min(168px,calc(100vw - 16px))}
  *{box-sizing:border-box}[hidden]{display:none!important}button,input{font:inherit;color:inherit}button{min-height:44px;background:#252b35;border:1px solid #424854;border-radius:8px;padding:6px 9px;cursor:pointer;touch-action:manipulation}button:disabled{opacity:.5}button:focus-visible,input:focus-visible{outline:2px solid #d4af37}button.gold{background:#d4af37;color:#17191e;font-weight:700;border-color:#d4af37}#bar{width:100%;display:flex;align-items:center;gap:4px;background:#141820;border:1px solid #65552a;text-align:left;box-shadow:0 2px 8px #0008;padding:4px 6px;min-height:44px}.grow{flex:1;min-width:0}.title{font-size:9px;letter-spacing:0;font-weight:800;white-space:nowrap;display:block;color:#d4af37}.status{font-size:10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:block}.ok{color:#72d99c}.bad{color:#ff9b94}.muted{color:#aeb6c2}.panel{width:min(260px,calc(100vw - 16px));margin-left:auto;position:absolute;bottom:48px;right:0;background:#141820;border:1px solid #65552a;border-radius:10px;padding:8px;max-height:42vh;max-height:42dvh;overflow:auto;overscroll-behavior:contain;box-shadow:0 4px 15px #0009}.stack{display:grid;gap:5px}.row{display:flex;gap:6px;align-items:center}.row button{flex:1}.small{font-size:11px;line-height:1.4}.message{overflow-wrap:anywhere}.names{max-height:84px;overflow:auto;display:grid;gap:4px}.person{padding:4px;background:#202630;border-radius:6px;overflow-wrap:anywhere}.footer{display:flex;align-items:center;justify-content:space-between;margin-top:5px}.credit{font-size:8px;color:#fff;opacity:.22}.key{width:100%;min-height:44px;background:#252b35;border:1px solid #515966;border-radius:8px;padding:8px;font-size:16px}.policy{border-collapse:collapse;width:100%;font-size:10px;line-height:1.3}.policy th,.policy td{text-align:left;vertical-align:top;padding:4px 2px;border-bottom:1px solid #343943;overflow-wrap:anywhere}.policy th{width:32%;color:#d4af37;font-weight:600}.check{display:flex;align-items:flex-start;gap:5px;line-height:1.4}.check input{width:18px;height:18px;flex:none}.link{color:#d4af37}#dock{flex:0 0 auto;min-width:44px}.footer{flex-wrap:wrap}.stack>.row:last-child{flex-wrap:wrap}.stack>.row:last-child .credit{margin-left:auto}.above{bottom:auto;top:48px}
  
  details{font-size:11px;color:#aeb6c2}summary{cursor:pointer;padding:5px 0} .stop{background:#47262a;color:#ffaaaa;border-color:#704048} .message:empty{display:none} #login p{margin:0} .foot{display:flex;justify-content:space-between;align-items:center}
  .ops-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px}.ops-grid button{display:grid;justify-items:center;gap:3px;min-height:52px;font-weight:800}.ops-hits{border-color:#76632e;color:#d4af37}.ops-help{background:#7c2831;border-color:#b24d58;color:#fff}.ops-value{font-size:18px;font-weight:800;font-variant-numeric:tabular-nums}.ops-label{font-size:9px;color:#aeb6c2;font-weight:500}.ops-card{background:#202630;border-radius:7px;padding:6px;display:grid;gap:5px}.ops-warning{font-size:10px;color:#d4af37}.ops-alert{background:#391d24;border:1px solid #d95f64;border-radius:8px;padding:6px;display:grid;gap:5px}.ops-alert strong{font-size:11px;color:#ffb0ae}.ops-alert button{background:#962f3a;border-color:#bf5962;font-size:11px;font-weight:800;color:white}.ops-alert .ops-cancel{background:#35262d}.ops-compact{margin-top:4px;width:100%;min-height:44px;text-align:center}.ops-compact strong{display:block}.ops-compact span{font-size:10px;overflow-wrap:anywhere}.ops-pulse{animation:nose-pulse 1.8s ease-in-out infinite}@keyframes nose-pulse{50%{box-shadow:0 0 0 2px #d95f6480}}@media(prefers-reduced-motion:reduce){.ops-pulse{animation:none}}#bar.ops-danger{border-color:#e86168;background:#32191e} .panel.ops-raised{bottom:calc(var(--ops-compact-height,64px) + 48px)}.panel.above.ops-raised{bottom:auto;top:calc(var(--ops-compact-height,64px) + 48px)}
  /* Local appearance preferences only. An active HELP alert always uses the full bar. */
  :host(.nose-mini){width:44px}
  :host(.nose-mini) #bar{width:44px;height:44px;padding:0;justify-content:center;font-size:23px;border-radius:10px}
  :host(.nose-mini) #bar .grow,:host(.nose-mini) #arrow{display:none}
  :host(.nose-mini) #bar.nose-watching{border-color:#72d99c;box-shadow:0 0 0 1px #72d99c66}
  :host(.nose-idle) #bar{opacity:var(--nose-idle-opacity,0.7)}
  :host(.nose-idle) #bar:focus-visible{opacity:1}
  .display-controls{display:grid;gap:5px;padding:6px;background:#202630;border-radius:7px}
  .display-controls select{width:100%;min-height:44px;color:#e6e8eb;background:#252b35;border:1px solid #515966;border-radius:7px;font:inherit;padding:5px}
  .display-controls input[type=range]{width:100%;accent-color:#d4af37;margin:5px 0;min-height:28px}
  </style><button id="bar" aria-expanded="false" type="button"><span aria-hidden="true">🛡</span><span class="grow"><span class="title">ORDER OF THE NOSE</span><span id="summary" class="status muted">Connect with Torn</span></span><span id="arrow" aria-hidden="true">▾</span></button>
  <button id="opsCompact" type="button" class="ops-alert ops-compact ops-pulse" hidden><strong>⚠ HELP REQUESTED</strong><span id="opsCompactText"></span><span id="opsCompactAction"></span></button>
  <section id="panel" class="panel" hidden><div class="stack">
    <div id="message" class="small message muted" role="status"></div>
    <form id="login" class="stack">
      <p class="small" id="keyInstructions"></p><input id="desktopKey" class="key" type="password" maxlength="16" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Dedicated Public Only API key" placeholder="Public Only API key" hidden>
      <details open><summary>API key and privacy information</summary><table class="policy"><tbody>
      <tr><th>Storage</th><td>Player ID, name, faction, watcher status, timestamps and session hash on our Supabase project until logout, replacement or admin deletion. Access lasts 30 minutes and renews automatically.</td></tr>
      <tr><th>Sharing</th><td>Active watcher names and times, own-faction hit totals, and explicitly requested HELP links: verified faction members. Database records: project administrators.</td></tr>
      <tr><th>Purpose</th><td>Identity verification, chain watcher coordination, own-faction ranked war statistics, and manually requested assistance.</td></tr>
      <tr><th>Key</th><td>Checked directly with Torn before sending over HTTPS to our Supabase function for login and periodic renewal. On mobile the key stays in PDA settings. On desktop, approving login saves the key in private userscript storage for automatic renewal. It is not shared with members. Server operators must protect requests and logs.</td></tr>
      <tr><th>Access</th><td>Public Only; key/info and faction/49903/members. Consent, key fingerprint and temporary session are stored per script. Desktop also stores the raw key there. This storage is not an encrypted vault.</td></tr>
      </tbody></table></details>
      <label class="check small"><input id="consent" type="checkbox" required> I approve the above data use and automatic login and renewal with my dedicated key.</label>
      <button class="gold" type="submit">Connect with Torn</button>
    </form>
    <div id="dash" class="stack" hidden><div id="identity" class="small muted"></div><div id="names" class="names"></div><button id="toggle" class="gold" type="button">Start watching</button><div id="sync" class="small muted"></div></div>
    <div class="stack" id="opsFeatures" hidden>
      <div class="ops-grid">
        <button class="ops-hits" id="opsHits" type="button" aria-expanded="false">⚔ HITS <span class="ops-value" id="opsHitCount">—</span><span class="ops-label" id="opsHitState">Waiting for data</span></button>
        <button class="ops-help" id="opsHelp" type="button"><span id="opsHelpLabel">⚠ HELP</span><span class="ops-label" style="color:#ffe0e0" id="opsHelpHint">Attack page only</span></button>
      </div>
      <div class="ops-card" id="opsHitPanel" hidden><strong id="opsWarTitle">Ranked war</strong><div class="small" id="opsHitInfo"></div><strong>Faction leaderboard</strong><div id="rankState" class="small muted"></div><div id="rankRows" class="stack" style="max-height:160px;overflow:auto"></div></div>
      <div class="stack" id="opsAlerts" hidden></div>
      <div class="small muted" id="opsFeedback" role="status"></div>
      <div class="small muted">HELP shares your current attack link and name with verified members for 60 seconds. Only tap if assistance is needed.</div>
    </div>
    <details><summary>⚙ Settings</summary><div class="stack"><button id="refresh" type="button" hidden>Refresh</button><div class="display-controls"><strong>Display</strong><label for="noseMode">Minimised style</label><select id="noseMode"><option value="icon">Small shield icon</option><option value="bar">Original bar</option></select><label for="noseOpacity">Idle opacity: <span id="noseOpacityValue">70%</span></label><input id="noseOpacity" type="range" min="30" max="100" step="5" value="70"><div class="small muted" id="noseOpacityPreview" style="padding:5px;border:1px solid #65552a;border-radius:6px;background:#141820;text-align:center">🛡 Idle preview</div><div class="small muted">While watching, expanded, or receiving HELP, the display stays fully visible.</div><button id="dock" type="button">Move bar</button><div id="noseDisplayStatus" class="small muted" role="status"></div></div><button id="logout" type="button" hidden>Disconnect &amp; disable auto-login</button><details><summary>Help and privacy</summary><div class="small">Watching and HELP notifications require an active visible browser or PDA tab on a supported page. HELP requests are manual and expire after 60 seconds. War statistics are collected server-side. HELP opens only a Torn attack page; it never clicks attack controls. After 90 seconds without a heartbeat your status expires. Renewals recheck your Public Only key and membership. A connection is not proof of attention. Disconnect to revoke saved consent and the session. On mobile the API key remains in PDA settings; on desktop it is stored in Tampermonkey script storage and removed when you disconnect. Use a dedicated Public Only key. Supabase receives the key for authentication and stores player identity, session hash, watcher status and timestamps.</div></details></div></details>
    <div class="foot"><span class="small muted">V1.2.2</span><span class="credit">created by QuaReack</span></div>
  </div></section>`;
  const $ = x => sh.querySelector(x);
  const bar=$('#bar'), panel=$('#panel');
  let record=null, fingerprint=null, session=null, watchers=[], synced=0, serverAt=0, own=false;
  let busy=false, lastBeat=0, lastPoll=0, authRetryAt=0, waitUntil=0, tab=null;
  let ready=false, pendingToggle=null, drainingToggle=false, pendingHelp=null, drainingHelp=false;
  let helpRequests=[], warStats=null, opsSynced=0;
  let ranking=null, rankAt=0, rankAttempt=-Infinity;
  const DISPLAY_STORE='nose-display-v122';
  let display={mode:'icon',opacity:70,top:false},displayTouched=false,displayWrites=Promise.resolve();
  function normalizeDisplay(v){return {mode:v?.mode==='bar'?'bar':'icon',opacity:typeof v?.opacity==='number'&&Number.isFinite(v.opacity)?Math.min(100,Math.max(30,Math.round(v.opacity/5)*5)):70,top:v?.top===true};}
  function applyDisplay(hasAlert=bar.classList.contains('ops-danger')){
    const collapsed=panel.hidden;
    host.classList.toggle('nose-mini',collapsed&&display.mode==='icon'&&!hasAlert);
    host.classList.toggle('nose-idle',collapsed&&!hasAlert&&!own&&!pendingToggle);
    bar.classList.toggle('nose-watching',own);
    host.style.setProperty('--nose-idle-opacity',String(display.opacity/100));
    $('#noseOpacityPreview').style.opacity=String(display.opacity/100);
    host.style.top=display.top?'calc(56px + env(safe-area-inset-top,0px))':'';
    host.style.bottom=display.top?'auto':'';
    panel.classList.toggle('above',display.top);
    bar.setAttribute('aria-label','Order Of The Nose. '+(hasAlert?'HELP requested. ':($('#summary').textContent||'')+'. ')+(collapsed?'Open panel':'Close panel'));
  }
  function syncDisplayControls(){
    $('#noseMode').value=display.mode;$('#noseOpacity').value=String(display.opacity);
    $('#noseOpacityValue').textContent=display.opacity+'%';
    $('#dock').textContent=display.top?'Move to bottom':'Move to top';applyDisplay();
  }
  async function loadDisplay(){
    if(!storage)return;
    try{const stored=await storage.get(DISPLAY_STORE,null);if(!displayTouched){display=normalizeDisplay(stored);syncDisplayControls();}}
    catch{$('#noseDisplayStatus').textContent='Display settings could not be loaded.';}
  }
  function saveDisplay(){
    displayTouched=true;const snapshot={...display};
    if(!storage){$('#noseDisplayStatus').textContent='Display settings cannot be saved on this device.';return;}
    displayWrites=displayWrites.catch(()=>{}).then(async()=>{try{await storage.set(DISPLAY_STORE,snapshot);$('#noseDisplayStatus').textContent='Saved on this device.';}catch{$('#noseDisplayStatus').textContent='Could not save display settings.';}});
  }
  const POLL_MS=5000;
  const elapsed=()=>performance.now();
  const keyOK=()=>/^[a-zA-Z0-9]{16}$/.test(apiKey);
  async function keyFingerprint(k){const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(k));return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');}
  async function loadDesktopKey(r){if(DESKTOP){apiKey=typeof r?.desktopKey==='string'?r.desktopKey:'';fingerprint=keyOK()?await keyFingerprint(apiKey):null;}}
  const valid=s=>!!s&&/^[a-f0-9]{64}$/.test(s.token||'')&&Number.isSafeInteger(s.player?.id)&&s.player.id>0&&Number(s.player.faction)===49903&&typeof s.player.name==='string'&&Number.isFinite(s.expires)&&s.expires>Date.now();
  const approved=r=>!!fingerprint&&r?.fingerprint===fingerprint&&r?.consent===true&&Number.isSafeInteger(r.playerId)&&r.playerId>0;
  const matches=(a,b)=>a?.fingerprint===b?.fingerprint&&a?.playerId===b?.playerId&&a?.consent===b?.consent&&a?.session?.token===b?.session?.token&&a?.desktopKey===b?.desktopKey;
  function fail(message,status=0){const e=new Error(message);e.status=status;return e;}
  function msg(t='',bad=false){$('#message').textContent=t;$('#message').className='small message '+(bad?'bad':'muted');}
  function setExpanded(v){panel.hidden=!v;bar.setAttribute('aria-expanded',String(v));$('#arrow').textContent=v?'▴':'▾';opsRender();}
  function visible(){return allowedPage()&&!document.hidden&&(MOBILE&&tab?tab.isActiveTab===true&&tab.isWebViewVisible===true:document.hasFocus());}
  async function tabState(){if(!MOBILE)return;try{const t=await window.flutter_inappwebview.callHandler('PDA_getTabState');if(typeof t?.isActiveTab==='boolean'&&typeof t?.isWebViewVisible==='boolean')tab=t;}catch{}}
  window.addEventListener('tornpda:tabState',e=>{const t=e.detail;if(typeof t?.isActiveTab==='boolean'&&typeof t?.isWebViewVisible==='boolean')tab=t;else void tabState();});
  function adopt(r){const next=approved(r)?r.session:null;if(session?.token!==next?.token){watchers=[];synced=0;own=false;lastBeat=0;helpRequests=[];warStats=null;opsSynced=0;ranking=null;rankAt=0;rankAttempt=-Infinity;}record=r;session=next||null;}
  async function readRecord(){return await storage.get(STORE,null);}
  async function refreshRecord(){const r=await readRecord();if(!matches(record,r)){await loadDesktopKey(r);adopt(r);}}
  async function storeRecord(next,expected){const current=await readRecord();if(!matches(current,expected)){await loadDesktopKey(current);adopt(current);throw fail('Session changed in another tab.');}await storage.set(STORE,next);await loadDesktopKey(next);adopt(next);}
  async function revoke(expected){await storeRecord(null,expected);$('#consent').checked=false;render();}
  async function verifyPublicKey(){
    if(!keyOK())throw fail('Configure a dedicated 16-character Public Only key.',403);
    let r,d;try{r=await httpGet('https://api.torn.com/v2/key/info',{Authorization:'ApiKey '+apiKey,Accept:'application/json'});d=typeof r.responseText==='string'?JSON.parse(r.responseText):r.responseText;}catch{throw fail('Could not reach Torn to verify the key.');}
    if(d?.error){const code=Number(d.error.code);if([1,2,10,13,16,18].includes(code))throw fail('Torn rejected the configured key. Check your API key settings.',403);throw fail('Torn key verification temporarily unavailable.');}
    if(Number(r.status)!==200)throw fail('Torn key verification unavailable.');
    if(d?.info?.access?.type!=='Public Only')throw fail('Only a dedicated Public Only key is accepted. Your key was not sent to Supabase.',403);
    const id=Number(d.info?.user?.id);if(!Number.isSafeInteger(id)||id<=0)throw fail('Could not verify Torn identity.');return id;
  }
  async function post(body,endpoint=ENDPOINT){
    let r,d;try{r=await httpPost(endpoint,{apikey:PUBLIC,'Content-Type':'application/json',Accept:'application/json'},JSON.stringify(body));d=typeof r.responseText==='string'?JSON.parse(r.responseText):r.responseText;}catch{throw fail('Connection failed.');}
    const code=Number(r.status);if(code===429){waitUntil=Date.now()+60000;throw fail('Rate limit reached. Retrying later.',429);}
    if(code===409)throw fail('HELP cooldown. Wait 15 seconds before requesting again.',409);
    if(code===400)throw fail('Invalid HELP target or request.',400);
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
    opsRender();
    if(!connected)return;
    if(pendingToggle){summary.textContent=pendingToggle.action==='start'?'Starting…':'Stopping…';summary.className='status muted';applyDisplay();}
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
    if(!Array.isArray(d.help)||!d.war||typeof d.war.phase!=='string')throw fail('New server features not available.');
    helpRequests=d.help.filter(h=>Number.isSafeInteger(Number(h.id))&&typeof h.name==='string'&&Number.isSafeInteger(Number(h.target))&&Number(h.target)>0&&Number(h.target)<=2147483647&&Number.isFinite(Date.parse(h.expires_at))).map(h=>({...h,id:Number(h.id),target:Number(h.target)}));
    warStats=d.war;opsSynced=elapsed();
    serverAt=at;synced=elapsed();const mine=watchers.find(w=>w.id===session.player.id);own=!!mine;if(mine)lastBeat=elapsed()-Math.max(0,at-Date.parse(mine.last_seen_at));render();
  }
  async function action(a,target=null){if(!valid(session))throw fail('Session expired.',401);const token=session.token;const body={action:a,session:token};if(target!==null)body.target=target;const d=await post(body,a==='logout'?ENDPOINT:OPS);if(a!=='logout')accept(d);}
  async function authenticate(renew,explicit=false){
    const expected=record,old=session;authRetryAt=Date.now()+60000;
    if(!visible())throw fail('Open the active tab to connect.');
    try{
      const id=await verifyPublicKey();
      if(!explicit&&(!approved(expected)||expected.playerId!==id))throw fail('Account changed. Approve the configured key again.',403);
      if(!matches(await readRecord(),expected)||!visible())throw fail('Tab or session changed. Try again.');
      const body={action:renew?'renew':'login',apiKey:apiKey};if(renew)body.session=old.token;
      const d=await post(body);
      const candidate={token:d.session,player:d.player,expires:Date.parse(d.expiresAt)};
      if(!valid(candidate)||candidate.player.id!==id||(renew&&d.renewed!==true))throw fail('Invalid authentication response.');
      try{await storeRecord({fingerprint,consent:true,playerId:id,session:candidate,...(DESKTOP?{desktopKey:apiKey}:{})},expected);}catch(e){try{await post({action:'logout',session:candidate.token});}catch{}throw e;}
      msg();await action('list');
    }catch(e){
      if(e.status===403||e.status===401){
        const current=await readRecord();
        if(matches(current,expected)&&approved(expected)){
          await revoke(expected);if(valid(old))try{await post({action:'logout',session:old.token});}catch{}
        }else {await loadDesktopKey(current);adopt(current);}
      }
      throw e;
    }
  }
  async function run(fn){
    if(busy||Date.now()<waitUntil)return;
    busy=true;
    for(const b of panel.querySelectorAll('button'))if(b.id!=='toggle'&&b.id!=='opsHelp'&&b.id!=='opsHits')b.disabled=true;
    render();
    try{await fn();}catch(e){
      if(e.status===401&&approved(record)){try{const current=await readRecord();if(matches(current,record))await revoke(record);else {await loadDesktopKey(current);adopt(current);}}catch{}}
      msg(e.message||'Connection failed.',true);
    }finally{
      busy=false;
      for(const b of panel.querySelectorAll('button'))b.disabled=false;
      render();
      if(pendingToggle&&!drainingToggle)void drainToggle();
      else if(pendingHelp&&!drainingHelp)void drainHelp();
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
        if(!visible())throw fail('Open the active tab and try again.');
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
      pendingToggle=null;drainingToggle=false;render();if(pendingHelp)void drainHelp();
    }
  }
  $('#login').addEventListener('submit',e=>{e.preventDefault();if(!ready||!$('#consent').checked)return;run(async()=>{
    await tabState();await refreshRecord();if(approved(record))return;
    if(DESKTOP){apiKey=$('#desktopKey').value.trim();if(!keyOK()){apiKey='';throw fail('Enter a 16-character Public Only key.');}fingerprint=await keyFingerprint(apiKey);}
    msg('Verifying…');try{await authenticate(false,true);$('#desktopKey').value='';setExpanded(false);}finally{if(DESKTOP&&!approved(record)){apiKey='';fingerprint=null;}}
  });});
  $('#toggle').addEventListener('click',()=>{
    if(pendingToggle||!valid(session)||!synced||elapsed()-synced>=45000||Date.now()<waitUntil)return;
    pendingToggle={action:own?'stop':'start',playerId:session.player.id};
    msg();render();void drainToggle();
  });
  $('#refresh').addEventListener('click',()=>run(async()=>{await tabState();if(!visible())return;await refreshRecord();await action('list');msg();}));
  $('#logout').addEventListener('click',()=>run(async()=>{await refreshRecord();const old=session;await revoke(record);if(valid(old)){try{await post({action:'logout',session:old.token});}catch{msg('Auto-login disabled. Server session may remain until expiry.',true);return;}}msg('Disconnected.');}));
  bar.addEventListener('click',()=>{setExpanded(panel.hidden);render();});
  $('#dock').addEventListener('click',()=>{display.top=!display.top;syncDisplayControls();saveDisplay();});
  $('#noseMode').addEventListener('change',()=>{display.mode=$('#noseMode').value==='bar'?'bar':'icon';syncDisplayControls();saveDisplay();});
  $('#noseOpacity').addEventListener('input',()=>{displayTouched=true;display.opacity=normalizeDisplay({opacity:Number($('#noseOpacity').value)}).opacity;$('#noseOpacityValue').textContent=display.opacity+'%';applyDisplay();});
  $('#noseOpacity').addEventListener('change',saveDisplay);
  async function cycle(){
    if(!allowedPage()){host.hidden=true;return;}host.hidden=false;render();
    if(!ready||busy||pendingToggle||pendingHelp||document.hidden||Date.now()<waitUntil||elapsed()-lastPoll<POLL_MS)return;lastPoll=elapsed();
    await run(async()=>{
      await tabState();if(!visible())return;await refreshRecord();if(!approved(record))return;
      if(!valid(session)){if(Date.now()>=authRetryAt)await authenticate(false);return;}
      if(pendingToggle||pendingHelp)return;
      if(own&&elapsed()-lastBeat>=30000)await action('heartbeat');
      else await action('list');
      if(!pendingToggle&&!pendingHelp&&session.expires-Date.now()<=5*60000&&Date.now()>=authRetryAt)await authenticate(true);
      if(!pendingToggle&&!pendingHelp&&!panel.hidden&&!$('#opsHitPanel').hidden&&opsFresh()&&['live','finished'].includes(warStats?.phase)&&elapsed()-rankAttempt>=30000)await refreshRanking();
      msg();
    });
  }
  async function init(){
    await loadDisplay();
    $('#desktopKey').hidden=!DESKTOP;
    $('#keyInstructions').textContent=MOBILE?'Assign a dedicated Public Only key in PDA script settings, then reload.':DESKTOP?'Desktop: enter a dedicated Public Only key. Approving login remembers it in Tampermonkey storage for automatic renewal.':'Use Torn PDA or install this script in Tampermonkey.';
    if(!storage||!globalThis.crypto?.subtle||(MOBILE&&!keyOK())){msg(MOBILE?'Set a dedicated Public Only key in PDA script settings and reload.':'Supported userscript storage or browser crypto unavailable.',true);return;}
    try{const r=await readRecord();if(MOBILE)fingerprint=await keyFingerprint(apiKey);else await loadDesktopKey(r);adopt(r);ready=true;}
    catch{msg('Private userscript storage unavailable.',true);return;}
    render();lastPoll=-POLL_MS;await cycle();setInterval(()=>{void cycle();},1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){lastPoll=-POLL_MS;void cycle();}});
  }
  // Live server-confirmed faction operations. Never infer an active fight from the URL alone.
  const opsCompact=$('#opsCompact');
  function targetFromPage(){
    const u=new URL(location.href);if(!['/loader.php','/page.php'].includes(u.pathname)||u.searchParams.get('sid')!=='attack')return null;
    const x=u.searchParams.get('user2ID');if(!/^[1-9][0-9]{0,9}$/.test(x||''))return null;
    const n=Number(x);return Number.isSafeInteger(n)&&n<=2147483647&&n!==session?.player.id?n:null;
  }
  function opsFresh(){return valid(session)&&opsSynced>0&&elapsed()-opsSynced<15000;}
  function activeHelp(){const time=serverAt+Math.max(0,elapsed()-synced);return opsFresh()?helpRequests.filter(h=>Date.parse(h.expires_at)>time):[];}
  function remaining(h){return Math.max(0,Math.ceil((Date.parse(h.expires_at)-serverAt-Math.max(0,elapsed()-synced))/1000));}
  function join(h){if(!visible()||!activeHelp().some(x=>x.id===h.id&&x.target===h.target)||h.id===session?.player.id)return;location.assign('https://www.torn.com/loader.php?sid=attack&user2ID='+encodeURIComponent(String(h.target)));}
  function opsRender(){
    const connected=valid(session),fresh=opsFresh(),alerts=activeHelp(),mine=alerts.find(h=>h.id===session?.player.id),incoming=alerts.filter(h=>h.id!==session?.player.id),first=incoming[0]||mine;
    $('#opsFeatures').hidden=!connected;opsCompact.hidden=!first||!panel.hidden;
    bar.classList.toggle('ops-danger',!!first);panel.classList.toggle('ops-raised',false);applyDisplay(!!first);
    if(first){$('#opsCompactText').textContent=(first.id===session.player.id?'Your request':first.name+' needs help')+' · '+remaining(first)+'s'+(alerts.length>1?' · +'+(alerts.length-1):'');$('#opsCompactAction').textContent=first.id===session.player.id?'Tap to manage':'⚔ JOIN ATTACK';}
    const help=$('#opsHelp');help.disabled=!connected||!fresh||!!pendingHelp||Date.now()<waitUntil||(!mine&&!targetFromPage());
    $('#opsHelpLabel').textContent=pendingHelp?(pendingHelp.action==='help_cancel'?'Cancelling…':'Sending…'):mine?'Cancel HELP':'⚠ HELP';
    $('#opsHelpHint').textContent=!fresh?'Waiting for server':mine?'Expires in '+remaining(mine)+'s':targetFromPage()?'Request assistance':'Attack page only';
    const list=$('#opsAlerts');list.hidden=!alerts.length;list.replaceChildren();
    for(const h of alerts){const div=document.createElement('div');div.className='ops-alert';const title=document.createElement('strong');title.textContent=h.id===session.player.id?'Your HELP request':h.name+' needs assistance!';const count=document.createElement('div');count.className='small';count.textContent='Expires in '+remaining(h)+'s';const b=document.createElement('button');b.type='button';b.textContent=h.id===session.player.id?'Cancel request':'⚔ JOIN ATTACK';b.disabled=h.id===session.player.id&&!!pendingHelp;b.addEventListener('click',()=>h.id===session.player.id?queueHelp('help_cancel'):join(h));div.append(title,count,b);list.append(div);}
    const w=warStats,validWar=fresh&&w&&!w.error&&Number.isFinite(Date.parse(w.checked_at))&&(serverAt+Math.max(0,elapsed()-synced)-Date.parse(w.checked_at)<(w.phase==='live'||w.phase==='syncing'?90000:360000));
    const label=!validWar?'Unavailable':w.phase==='upcoming'?'Upcoming':w.phase==='syncing'?'Catching up':w.phase==='finished'?'Final result':w.phase==='live'?'Live estimate':'No war';
    $('#opsHitState').textContent=label+' · your hits';$('#opsHitCount').textContent=validWar&&['live','finished','upcoming'].includes(w.phase)&&Number.isSafeInteger(Number(w.mine))?String(w.mine):'—';
    $('#opsWarTitle').textContent=validWar&&w.id?'Ranked war #'+w.id:'Ranked war';
    $('#opsHitInfo').textContent=!validWar?'War data unavailable or stale. Server setup or sync may be required.':w.phase==='upcoming'?'Starts '+new Date(w.start*1000).toLocaleString():w.phase==='syncing'?'Retrieving hits from the official war start. Total hidden until caught up.':w.phase==='none'?'No ranked war found.':'Faction hits: '+w.hits+' · Your hits: '+w.mine+' · War score: '+w.score+(w.phase==='live'?' · Chain: '+w.chain+' · Live estimate':' · Official final report');
    renderRanking();
  }
  async function refreshRanking(){
    if(!valid(session)||!visible()||panel.hidden||$('#opsHitPanel').hidden)return;
    rankAttempt=elapsed();
    try{
      const d=await post({action:'leaderboard',session:session.token},OPS);
      if(!Array.isArray(d.leaderboard)||d.leaderboard.length>1000)throw fail('Invalid leaderboard data.');
      const rows=d.leaderboard.filter(x=>Number.isSafeInteger(Number(x.id))&&Number(x.id)>0&&Number.isSafeInteger(Number(x.rank))&&Number(x.rank)>0&&Number.isSafeInteger(Number(x.hits))&&Number(x.hits)>=0&&typeof x.name==='string');
      ranking={...d,leaderboard:rows};rankAt=elapsed();
    }catch(e){ranking=null;rankAt=0;if(e.status===401)throw e;}
    renderRanking();
  }
  function renderRanking(){
    const list=$('#rankRows'),status=$('#rankState');list.replaceChildren();
    if(panel.hidden||$('#opsHitPanel').hidden)return;
    if(!opsFresh()||!warStats||warStats.error){status.textContent='War data unavailable.';return;}
    if(!['live','finished'].includes(warStats.phase)){status.textContent=warStats.phase==='upcoming'?'Starts with the next war.':'Waiting for complete war data.';return;}
    const maxAge=warStats.phase==='live'?90000:360000;
    if(!ranking||String(ranking.war_id)!==String(warStats.id)||ranking.phase!==warStats.phase||ranking.error||!Number.isFinite(Date.parse(ranking.checked_at))||serverAt+Math.max(0,elapsed()-synced)-Date.parse(ranking.checked_at)>=maxAge||elapsed()-rankAt>=60000){status.textContent='Waiting for leaderboard…';return;}
    status.textContent=ranking.leaderboard.length?(warStats.phase==='finished'?'Official final report':'Live estimate · updated periodically'):'No recorded hits yet.';
    for(const r of ranking.leaderboard){const row=document.createElement('div');row.className='person small';row.textContent=r.rank+'. '+r.name+(Number(r.id)===session.player.id?' (you)':'')+' — '+r.hits;list.append(row);}
  }
  function queueHelp(a){
    if(pendingHelp||!opsFresh()||Date.now()<waitUntil||!visible())return;
    const mine=activeHelp().find(h=>h.id===session.player.id),target=a==='help_request'?targetFromPage():null;
    if(a==='help_request'&&(!target||mine))return;if(a==='help_cancel'&&!mine)return;
    pendingHelp={action:a,target,playerId:session.player.id};$('#opsFeedback').textContent=a==='help_request'?'Sending request…':'Cancelling request…';opsRender();void drainHelp();
  }
  async function drainHelp(){
    if(busy||drainingHelp||pendingToggle||!pendingHelp)return;drainingHelp=true;const command=pendingHelp;
    try{
      if(Date.now()<waitUntil){$('#opsFeedback').textContent='Rate limited. Try again later.';return;}
      await run(async()=>{
        await tabState();await refreshRecord();if(!visible()||!valid(session)||session.player.id!==command.playerId){$('#opsFeedback').textContent='Tab or session changed. Try again.';throw fail('Tab or session changed. Try again.');}
        if(command.action==='help_request'&&targetFromPage()!==command.target){$('#opsFeedback').textContent='Attack page changed. Try again.';throw fail('Attack page changed. Try again.');}
        try{await action(command.action,command.target);}catch(e){opsSynced=0;lastPoll=-POLL_MS;$('#opsFeedback').textContent='Request not confirmed. Refreshing…';throw e;}
        const mine=activeHelp().find(h=>h.id===session.player.id);$('#opsFeedback').textContent=command.action==='help_cancel'?(mine?'Cancellation unconfirmed.':'Request cancelled.'):(mine&&mine.target===command.target?'HELP sent to faction.':'Request unconfirmed.');lastPoll=elapsed();
      });
    }finally{pendingHelp=null;drainingHelp=false;opsRender();if(pendingToggle)void drainToggle();}
  }
  $('#opsHits').addEventListener('click',()=>{const p=$('#opsHitPanel');p.hidden=!p.hidden;$('#opsHits').setAttribute('aria-expanded',String(!p.hidden));if(!p.hidden){if(!ranking||String(ranking.war_id)!==String(warStats?.id))rankAttempt=-Infinity;renderRanking();if(!busy&&opsFresh()&&['live','finished'].includes(warStats?.phase)&&elapsed()-rankAttempt>=30000)void run(refreshRanking);}});
  $('#opsHelp').addEventListener('click',()=>queueHelp(activeHelp().some(h=>h.id===session?.player.id)?'help_cancel':'help_request'));
  opsCompact.addEventListener('click',()=>{const alerts=activeHelp(),first=alerts.find(h=>h.id!==session?.player.id);if(first)join(first);else{setExpanded(true);opsRender();}});
  syncDisplayControls();opsRender();void init();
})();
