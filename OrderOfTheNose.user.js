
// ==UserScript==
// @name         Order Of The Nose
// @namespace    order-of-the-nose-49903
// @version      1.3.2
// @description  War target reservations, FFScouter estimates and faction coordination
// @author       QuaReack
// @updateURL    https://raw.githubusercontent.com/QuaReack/Order-Of-The-Nose/main/OrderOfTheNose.user.js
// @downloadURL  https://raw.githubusercontent.com/QuaReack/Order-Of-The-Nose/main/OrderOfTheNose.user.js
// @match        https://*.torn.com/factions.php*
// @match        https://*.torn.com/loader.php*
// @match        https://*.torn.com/page.php*
// @run-at       document-end
// @connect      aafnnnutzytzdpxyaftp.supabase.co
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// ==/UserScript==
(() => {
  'use strict';
  const allowed = () => location.pathname === '/factions.php' ||
    (['/loader.php','/page.php'].includes(location.pathname) && new URL(location.href).searchParams.get('sid')==='attack');
  if(window.top!==window.self || !document.body || !allowed() || document.getElementById('nose-49903-v11')) return;
  const BASE='https://aafnnnutzytzdpxyaftp.supabase.co';
  const PUBLIC='sb_publishable_LCU6xhEg_-38AWfoemUf-w_4NXZgmjg';
  const STORE='nose-auto-v112', DISPLAY='nose-display-v122';
  const MOBILE=typeof PDA_storage!=='undefined' && typeof PDA_httpPost==='function';
  const DESKTOP=!MOBILE && typeof GM_getValue==='function' && typeof GM_setValue==='function' && typeof GM_deleteValue==='function' && typeof GM_xmlhttpRequest==='function';
  const storage=MOBILE?PDA_storage:DESKTOP?{get:(k,d)=>GM_getValue(k,d),set:(k,v)=>v===null?GM_deleteValue(k):GM_setValue(k,v)}:null;
  let key=MOBILE?'###PDA-APIKEY###':'', fp=null, record=null, session=null;
  let snapshot=null, received=0, busy=false, ready=false, pending=null, nextPoll=0, retryAuth=0, ranking=null, rankAt=0, problem='';
  let targetData=null, targetAt=0, targetNext=0, targetBeat=0, targetProblem='', targetRenderKey='';
  let display={mode:'icon',opacity:70,height:35,side:'right',sort:'strong'};
  const POLICY='nose-policy-v132', AUTH_GUARD='nose-auth-guard-v132:';let policyApproval=null;
  const policyOK=()=>!!fp&&policyApproval?.fingerprint===fp&&policyApproval?.playerId===record?.playerId;
  const host=document.createElement('div');host.id='nose-49903-v11';document.body.append(host);
  const sh=host.attachShadow({mode:'closed'});
  sh.innerHTML=`<style>
  :host{all:initial;position:fixed;right:8px;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:2147482990;font:13px system-ui,sans-serif;color:#e6e8eb}*{box-sizing:border-box}[hidden]{display:none!important}button,input,select{font:inherit;color:inherit}button{min-height:44px;padding:7px;border:1px solid #65552a;background:#252b35;border-radius:8px;cursor:pointer}button:disabled{opacity:.5}button.gold{background:#d4af37;color:#16191e;font-weight:800}button.red{background:#702a33;color:#fff}.muted,small{font-size:11px;color:#aeb6c2;line-height:1.4}.ok{color:#72d99c}.bad{color:#ff9b94}.title{font-weight:800;color:#d4af37}#bar{background:#141820;min-width:44px;min-height:44px;padding:5px;display:flex;gap:5px;align-items:center}#bar.icon{width:44px;justify-content:center;font-size:22px}#bar.alert{background:#6e242d;border-color:#ff7777;opacity:1!important}#bar.watching{border-color:#72d99c}#bar .words{font-size:10px;text-align:left;max-width:180px;overflow-wrap:anywhere}#panel{position:absolute;right:0;bottom:50px;width:min(285px,calc(100vw - 16px));max-height:48vh;max-height:48dvh;overflow:auto;overscroll-behavior:contain;padding:10px;background:#141820;border:1px solid #65552a;border-radius:10px;box-shadow:0 4px 15px #0009;display:grid;gap:8px}#panel.top{top:50px;bottom:auto}.stack{display:grid;gap:6px}.row{display:flex;gap:6px}.row button{flex:1}.item{background:#202630;border-radius:6px;padding:6px;overflow-wrap:anywhere}.alertbox{background:#391d24;border:1px solid #d95f64;padding:7px;border-radius:7px;display:grid;gap:5px}input[type=password],select{width:100%;padding:7px;background:#252b35;border:1px solid #515966;border-radius:6px;min-height:44px}input[type=range]{width:100%;accent-color:#d4af37}label{display:block}summary{cursor:pointer;padding:5px 0}.foot{display:flex;justify-content:space-between;color:#89919d;font-size:9px}#msg{white-space:pre-wrap;overflow-wrap:anywhere}#msg:empty{display:none}#helpList,#rankList,#watchers{max-height:140px;overflow:auto}.count{font-size:18px;font-weight:800;color:#d4af37;display:block}
  #targetPanel{gap:7px}#targetList{display:grid;gap:6px}#targetList .targetcard{background:#141820;border:1px solid #3c414c;border-radius:7px;padding:7px;display:grid;gap:5px}#targetList .targetcard.mine{border-color:#d4af37}#targetList .targetcard.taken{border-color:#70464a}#targetList .targetname{font-weight:700;overflow-wrap:anywhere;min-width:0}#targetList .estimate{color:#d4af37;font-weight:800;white-space:nowrap}#targetList .targethead{display:flex;justify-content:space-between;gap:5px;align-items:baseline}#targetSearch{width:100%;min-height:38px;border:1px solid #515966;border-radius:6px;padding:6px;background:#252b35}#targetList button{width:100%}#targetSummary{overflow-wrap:anywhere}.row.three{gap:4px}.row.three button{min-width:0;padding:5px 2px;font-size:11px}.row.three small{font-size:10px}
  #panel{width:min(320px,calc(100vw - 16px));max-height:65vh;max-height:65dvh}#targetPanel{padding:5px;gap:5px;min-width:0}#targetList{gap:4px}#targetList .targetcard{padding:6px;gap:3px}#targetList .targethead{align-items:center}#targetList .targetname{color:#e6e8eb;text-decoration:underline;text-underline-offset:2px;font-size:13px;min-height:28px;display:flex;align-items:center}#targetList .estimate{font-size:13px}#targetList .targetmeta{display:flex;flex-wrap:wrap;align-items:center;gap:4px;font-size:11px;color:#aeb6c2}#targetList .targetage{margin-left:auto}#targetList .status-okay{color:#72d99c}#targetList .status-travel{color:#78aeff}#targetList .status-hospital{color:#ff8989}#targetList .status-jail{color:#f4b65c}#targetList .status-other{color:#b6bbc5}#targetList .targetactions{display:flex;gap:5px;align-items:center;justify-content:space-between;flex-wrap:wrap}#targetList .targetactions button,#targetList .targetactions a{width:auto;min-height:36px;flex:0 0 auto;font-size:11px;padding:5px 9px}#targetList .targetactions .owner{flex:1;min-width:60px;font-size:11px;overflow-wrap:anywhere}.navbtn{display:inline-flex;align-items:center;justify-content:center;border:1px solid #65552a;border-radius:7px;background:#d4af37;color:#16191e;font-weight:800;text-decoration:none;min-height:44px;padding:6px}.targettools{display:flex;align-items:center;gap:5px}.targettools strong{flex:1}.targettools button{min-width:36px;min-height:36px;padding:3px 7px;font-size:16px}.targettools select{width:auto;max-width:120px;min-height:36px;font-size:11px;padding:3px}#targetSearch{min-height:36px}#policyTable{width:100%;border-collapse:collapse;font-size:10px;color:#c5cbd5}#policyTable th,#policyTable td{border:1px solid #424854;text-align:left;vertical-align:top;padding:4px;overflow-wrap:anywhere}#policyTable th{width:29%;color:#d4af37}#bar{max-width:calc(100vw - 16px)}
  </style><button id="bar" class="icon" aria-expanded="false" type="button"><span>🛡</span><span class="words" id="barWords" hidden></span></button>
  <section id="panel" hidden><strong class="title">ORDER OF THE NOSE</strong><div id="msg" role="status" class="bad"></div>
  <details id="policy" open><summary>API data policy</summary><table id="policyTable"><tbody><tr><th>Data Storage</th><td>Persistent in project database until removed by operator: war history, enemy roster, estimates and SHA-256 key fingerprints with API protection status. Session hashes expire after 30 min; watcher, HELP and claim records are temporary; display settings, session token and key-specific retry restrictions are local. Expired records may remain until cleanup.</td></tr><tr><th>Data Sharing</th><td>Verified faction 49903 members see coordination and war data; project administrators can access stored data. Server hosting and database: Supabase. Server uses Torn and FFScouter; member keys are not sent to FFScouter.</td></tr><tr><th>Purpose of Use</th><td>Faction coordination, competitive ranked-war tracking and manual navigation; no automated gameplay.</td></tr><tr><th>Key Storage &amp; Sharing</th><td>Member key in PDA or private desktop userscript storage (not encrypted vault); sent over HTTPS to Supabase nose-auth, which verifies it via the official Torn API. Backend retains key fingerprints for abuse prevention, not raw member keys by design. Operator war and FFScouter keys are stored as server secrets.</td></tr><tr><th>Key Access Level</th><td>Members: dedicated Public Only. Operator: faction-authorised Limited for war data; registered Custom key for FFScouter (subject to its own data policy).</td></tr></tbody></table><small>Disconnect stops this script and requests session revocation. Contact the project operator for retained data removal. <a href="https://www.torn.com/api.html" style="color:#a8c9ff">Torn API terms</a> · <a href="https://ffscouter.com/" style="color:#a8c9ff">FFScouter</a></small></details><div id="policyGate" class="stack" hidden><strong class="title">Updated data policy</strong><small>Review the policy above before continuing.</small><button id="approvePolicy" class="gold" type="button">Accept data policy</button></div><div id="login" class="stack"><input id="desktopKey" type="password" autocomplete="off" maxlength="16" placeholder="Dedicated Public Only API key" hidden><div class="muted">On PDA, assign a dedicated Public Only key in script settings. The key is sent to our Supabase authentication function, which verifies it with Torn. Rejected keys are suspended; API limits and temporary errors trigger cooldowns. Supabase stores your player identity, hashed session, watcher status and timestamps. Verified faction members see watcher names, war hits, manually requested HELP links and target claims. Claims share your player name with faction members and are maintained while this script is active. Desktop remembers your key in private script storage (not an encrypted vault). Sessions last 30 minutes and renew while active.</div><label class="muted"><input type="checkbox" id="consent"> I accept the API data policy and approve authentication, automatic renewal and faction coordination.</label><button id="connect" class="gold" type="button">Connect with Torn</button></div>
  <div id="dash" class="stack" hidden><div id="identity" class="muted"></div><div id="watchers" class="stack"></div><button class="gold" id="watch" type="button">Start watching</button><div class="muted" id="sync"></div>
  <div class="row three"><button id="hits" type="button">⚔ HITS<span id="hitCount" class="count">—</span><small>Your hits</small></button><button class="red" id="help" type="button">⚠ HELP</button><button id="targets" type="button">TARGETS<span class="count" id="targetCount">—</span><small>Your claims</small></button></div><div id="helpList" class="stack"></div><div id="hitPanel" class="stack item" hidden><div id="warInfo" class="muted"></div><strong>Faction leaderboard</strong><div id="rankList" class="stack"></div></div><div id="targetPanel" class="stack item" hidden><div class="targettools"><strong class="title">WAR TARGETS</strong><select id="targetSort" aria-label="Sort estimates"><option value="strong">Strongest ↓</option><option value="weak">Weakest ↓</option></select><button id="targetSearchToggle" type="button" hidden aria-label="Toggle search" title="Search">⌕</button><button id="targetReload" type="button" aria-label="Refresh targets" title="Refresh">↻</button></div><div id="targetSummary" class="muted"></div><div id="targetMessage" class="bad" role="status"></div><input type="search" id="targetSearch" placeholder="Search name or ID" aria-label="Search war targets" hidden><button id="releaseAll" class="red" type="button" hidden>Release all</button><div id="targetList"></div><small>FFScouter estimates · Claims expire after 90s without heartbeat.</small></div></div>
  <details id="settings"><summary>⚙ Settings</summary><div class="stack"><button id="refresh" type="button">Refresh</button><label class="muted">Minimised style<select id="mode"><option value="icon">Small shield icon</option><option value="bar">Original bar</option></select></label><label class="muted">Idle opacity: <span id="opacityLabel"></span><input id="opacity" type="range" min="30" max="100" step="5"></label><label class="muted">Vertical position: <span id="heightLabel"></span><input id="height" type="range" min="0" max="100" step="5" aria-label="Vertical position, lower to higher"></label><label class="muted">Screen side<select id="side"><option value="right">Right</option><option value="left">Left</option></select></label><button id="resetPosition" type="button">Reset position</button><button id="logout" type="button">Disconnect &amp; disable auto-login</button></div></details><div id="footer" class="foot"><span>V1.3.2</span><span>created by QuaReack</span></div></section>`;
  const $=s=>sh.querySelector(s);
  const mono=()=>performance.now();
  const keyOK=()=>/^[a-zA-Z0-9]{16}$/.test(key);
  const valid=s=>!!s && /^[a-f0-9]{64}$/.test(s.token||'') && Number.isSafeInteger(s.player?.id)&&s.player.id>0&&Number(s.player.faction)===49903&&typeof s.player.name==='string'&&Number.isFinite(s.expires)&&s.expires>Date.now();
  const approved=r=>!!fp&&r?.consent===true&&r.fingerprint===fp&&Number.isSafeInteger(r.playerId)&&r.playerId>0;
  const same=(a,b)=>a?.consent===b?.consent&&a?.fingerprint===b?.fingerprint&&a?.playerId===b?.playerId&&a?.session?.token===b?.session?.token&&a?.desktopKey===b?.desktopKey;
  async function fingerprint(k){return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(k))),b=>b.toString(16).padStart(2,'0')).join('');}
  async function active(){if(document.hidden||!allowed())return false;if(MOBILE){try{const t=await window.flutter_inappwebview.callHandler('PDA_getTabState');return t?.isActiveTab===true&&t?.isWebViewVisible===true&&!document.hidden&&allowed();}catch{return false;}}return document.hasFocus();}
  function error(message,code=0){return Object.assign(new Error(message),{code});}
  async function http(method,url,headers,data){let r;if(method!=='POST'||!url.startsWith(BASE+'/'))throw error('Unsupported network request');if(MOBILE)r=await PDA_httpPost(url,headers,data);else r=await new Promise((resolve,reject)=>GM_xmlhttpRequest({method,url,headers,data,anonymous:true,timeout:20000,onload:resolve,onerror:()=>reject(error('Network error')),ontimeout:()=>reject(error('Network timeout')),onabort:()=>reject(error('Request aborted'))}));let d;try{d=typeof r.responseText==='string'?JSON.parse(r.responseText):r.responseText;}catch{throw error('Invalid server response');}return {code:Number(r.status),d};}
  const post=(path,body)=>http('POST',BASE+path,{apikey:PUBLIC,'Content-Type':'application/json',Accept:'application/json'},JSON.stringify(body));
  function checked(r){if(r.code!==200||r.d?.success!==true)throw error(r.code===429?'Rate limited; retry shortly.':r.code===401?'Session expired or replaced.':r.code===409?'HELP cooldown; retry after 15 seconds.':r.code===403?'Faction or key rejected.':'Request failed: HTTP '+r.code,r.code);return r.d;}
  // Retry restrictions are keyed by a SHA-256 fingerprint, never the raw key.
  async function readGuard(hash=fp){
    if(!hash)return {blocked:false,manual:false,until:0,failures:0};
    const g=await storage.get(AUTH_GUARD+hash,null);
    if(g==null)return {blocked:false,manual:false,until:0,failures:0};
    if(typeof g!=='object'||typeof g.blocked!=='boolean'||typeof g.manual!=='boolean'||!Number.isFinite(g.until)||g.until<0||!Number.isInteger(g.failures)||g.failures<0||g.failures>20)throw error('Authentication retry storage invalid. Contact the project operator.');
    return g;
  }
  async function writeGuard(hash,g){if(!hash)throw error('Missing key fingerprint.');await storage.set(AUTH_GUARD+hash,g);}
  function guardMessage(g){
    if(g.blocked)return 'API key suspended. Configure a new dedicated Public Only key or contact the project operator.';
    if(g.until>Date.now())return 'Authentication paused. Retry in '+Math.ceil((g.until-Date.now())/1000)+'s.';
    if(g.manual)return 'Automatic authentication disabled. Reconnect manually after checking your key and faction membership.';
    return '';
  }
  function invalidateLocal(){session=null;snapshot=null;ranking=null;rankAt=0;pending=null;clearTargets();}
  async function adopt(r){if(DESKTOP){key=typeof r?.desktopKey==='string'?r.desktopKey:'';fp=keyOK()?await fingerprint(key):null;}const next=approved(r)&&valid(r.session)?r.session:null;if(session?.token!==next?.token){snapshot=null;ranking=null;rankAt=0;nextPoll=0;clearTargets();}record=r;session=next;const g=await readGuard();if(g.blocked||g.manual)invalidateLocal();}
  async function read(){const r=await storage.get(STORE,null);if(!same(r,record)){policyApproval=await storage.get(POLICY,null);await adopt(r);}const g=await readGuard();if(g.blocked||g.manual)invalidateLocal();}
  async function save(r,expected){if(!same(await storage.get(STORE,null),expected))throw error('Session changed in another tab.');await storage.set(STORE,r);await adopt(r);}
  async function auth(explicit=false,renew=false){
    if(!explicit&&!policyOK())throw error('Accept the updated data policy first.');
    if(!await active())throw error('Open the active tab.');
    if(!keyOK()||!fp)throw error('Configure a dedicated Public Only key.');
    const expected=record, old=session, hash=fp, authKey=key;
    if(!explicit&&!approved(expected))throw error('Identity changed; disconnect and approve again.');
    if(renew&&!valid(old))throw error('Session expired.',401);
    const prior=await readGuard(hash);
    if(prior.blocked||prior.until>Date.now()||prior.manual&&!explicit)throw error(guardMessage(prior));
    if(!await active()||!same(await storage.get(STORE,null),expected))throw error('Tab or session changed.');
    // Persist an attempt cooldown BEFORE sending; failed writes prevent requests.
    const attempt={blocked:false,manual:prior.manual,until:Date.now()+60000,failures:prior.failures};
    await writeGuard(hash,attempt);retryAuth=attempt.until;
    if(!await active())throw error('Open the active tab.');
    const body={action:renew?'renew':'login',apiKey:authKey};if(renew)body.session=old.token;
    let r;
    try{r=await post('/functions/v1/nose-auth',body);}catch{
      const failures=Math.min(20,prior.failures+1),until=Date.now()+Math.min(3600,60*2**Math.min(failures-1,6))*1000;
      await writeGuard(hash,{...attempt,failures,until});retryAuth=until;throw error('Authentication unavailable; retry paused.');
    }
    if(r.code!==200||r.d?.success!==true){
      const code=r.d?.code;
      const blocked=code==='key_blocked'||code==='key_format';
      const manual=prior.manual||blocked||code==='not_member'||code==='identity_mismatch'||r.code===403||r.code===400;
      const failures=Math.min(20,prior.failures+1);
      const supplied=Number(r.d?.retry_after_seconds);
      const delay=Math.max(code==='not_member'?3600:60,Number.isFinite(supplied)&&supplied>0?Math.min(86400,Math.ceil(supplied)):0,Math.min(3600,60*2**Math.min(failures-1,6)));
      const g={blocked,manual,until:Date.now()+delay*1000,failures};
      if(manual)invalidateLocal();
      await writeGuard(hash,g);retryAuth=g.until;
      throw error(guardMessage(g),r.code===401?401:r.code);
    }
    const d=r.d,s={token:d.session,player:d.player,expires:Date.parse(d.expiresAt)};
    if(!valid(s)||(!explicit&&s.player.id!==expected?.playerId)||(renew&&(d.renewed!==true||s.player.id!==old.player.id))){
      if(valid(s))try{await post('/functions/v1/nose-auth',{action:'logout',session:s.token});}catch{}
      await writeGuard(hash,{...attempt,manual:true});invalidateLocal();throw error('Invalid authentication response. Reconnect manually.');
    }
    try{
      // Do not silently adopt an identity that changed while authentication was pending.
      if(fp!==hash||!await active())throw error('Tab or key changed; reconnect.');
      await writeGuard(hash,{blocked:false,manual:false,until:0,failures:0});retryAuth=0;
      await save({fingerprint:hash,consent:true,playerId:s.player.id,session:s,...(DESKTOP?{desktopKey:authKey}:{})},expected);
    }catch(e){try{await post('/functions/v1/nose-auth',{action:'logout',session:s.token});}catch{}throw e;}
  }
  async function rpc(action='list',target=null){if(!valid(session))throw error('Session expired.',401);const d=checked(await post('/rest/v1/rpc/nose_sync_v130',{p_session:session.token,p_action:action,p_target:target}));if(d.transport!=='database_rpc'||!Array.isArray(d.watchers)||!Array.isArray(d.help)||typeof d.war?.phase!=='string'||!Number.isFinite(Date.parse(d.server_time)))throw error('Invalid database response.');snapshot=d;received=mono();nextPoll=received+5000;}
  const age=()=>mono()-received;
  const serverNow=()=>Date.parse(snapshot?.server_time)+Math.max(0,age());
  const fresh=()=>valid(session)&&snapshot&&age()<15000;
  const watchers=()=>fresh()?snapshot.watchers.filter(w=>typeof w.name==='string'&&Number.isFinite(Date.parse(w.last_seen_at))&&serverNow()-Date.parse(w.last_seen_at)<90000):[];
  const myWatcher=()=>watchers().find(w=>Number(w.id)===session?.player.id);
  const alerts=()=>fresh()?snapshot.help.filter(h=>typeof h.name==='string'&&Number.isSafeInteger(Number(h.target))&&Number(h.target)>0&&Number(h.target)<=2147483647&&Date.parse(h.expires_at)>serverNow()):[];
  const myHelp=()=>alerts().find(h=>Number(h.id)===session?.player.id);
  function target(){if(location.pathname==='/factions.php')return null;const t=new URL(location.href).searchParams.get('user2ID');const n=Number(t);return /^[1-9][0-9]{0,9}$/.test(t||'')&&Number.isSafeInteger(n)&&n<=2147483647&&n!==session?.player.id?n:null;}
  function item(t,cls='item'){const e=document.createElement('div');e.className=cls;e.textContent=t;return e;}
  function openAttack(h){if(!alerts().some(x=>Number(x.id)===Number(h.id)&&Number(x.target)===Number(h.target))||Number(h.id)===session?.player.id)return;location.assign('https://www.torn.com/loader.php?sid=attack&user2ID='+encodeURIComponent(String(h.target)));}
  function clearTargets(){targetData=null;targetAt=0;targetNext=0;targetBeat=0;targetRenderKey='';targetProblem='';}
  const targetOpen=()=>!$('#panel').hidden&&!$('#targetPanel').hidden;
  const targetAge=()=>mono()-targetAt;
  const targetFresh=()=>!!(valid(session)&&targetData&&targetAge()<(targetData.phase==='upcoming'?45000:18000)&&fresh()&&String(snapshot.war?.id)===String(targetData.war_id)&&snapshot.war?.phase===targetData.phase&&!snapshot.war?.error);
  const targetNow=()=>Date.parse(targetData?.server_time)+Math.max(0,targetAge());
  const targetOwner=t=>t?.claimed_by_id!=null&&Date.parse(t.claim_expires_at)>targetNow()?Number(t.claimed_by_id):null;
  const ownTargets=()=>targetFresh()?targetData.targets.filter(t=>targetOwner(t)===session.player.id):[];
  const claimAllowed=()=>!!(targetFresh()&&targetData.claiming_enabled===true&&targetData.roster_ready===true&&targetData.phase==='live');
  const targetPollDelay=()=>targetData?.phase==='upcoming'?15000:targetOpen()?5000:10000;
  function targetError(r){const code=r.d?.code;const messages={already_claimed:'Already claimed by another member.',maximum_three_targets:'Maximum three targets reached.',war_not_confirmed_live:'War is not confirmed live.',war_changed:'War changed. Refresh targets.',roster_unavailable:'Enemy roster is unavailable or stale.',invalid_target:'Target is no longer eligible.',claim_conflict:'Claim conflict. Refresh and try again.',rate_limited:'Too soon. Try again shortly.',unauthorized:'Session expired or replaced.'};return error(messages[code]||'Target request failed: HTTP '+r.code,r.code);}
  function formatEstimate(value){if(typeof value!=='string'||!/^\d{1,40}$/.test(value)||!/[1-9]/.test(value))return 'Unknown';const n=Number(value);for(const [unit,scale] of [['T',1e12],['B',1e9],['M',1e6],['K',1e3]])if(n>=scale)return '~'+(n/scale).toLocaleString('en-GB',{maximumFractionDigits:1})+unit;return '~'+value;}
  function estimateAge(t){if(t.bs_estimate==null)return 'No estimate available';const stamp=Date.parse(t.estimate_updated_at);if(!Number.isFinite(stamp))return 'Estimate age unknown';const days=Math.max(0,Math.floor((targetNow()-stamp)/86400000));return days===0?'Estimate less than 1 day old':'Estimate '+days+'d old';}
  function statusLabel(t){const state=typeof t.status_state==='string'?t.status_state:'Unknown';return state;}
  const statusClass=t=>({okay:'status-okay',hospital:'status-hospital',abroad:'status-travel',traveling:'status-travel',travelling:'status-travel',jail:'status-jail'})[statusLabel(t).toLowerCase()]||'status-other';
  function hospitalCountdown(t){const end=Number(t.status_until);if(statusLabel(t).toLowerCase()!=='hospital'||!Number.isFinite(end)||end<=0)return '';const seconds=Math.max(0,Math.ceil((end*1000-targetNow())/1000));if(!seconds)return ' · awaiting refresh';const h=Math.floor(seconds/3600),m=Math.floor(seconds%3600/60),sec=seconds%60;return ' · '+(h?h+'h ':'')+String(m).padStart(2,'0')+'m '+String(sec).padStart(2,'0')+'s';}
  function navLink(label,href,cls){const a=document.createElement('a');a.textContent=label;a.href=href;a.className=cls;return a;}
  function attackAllowed(t){return !!(claimAllowed()&&targetOwner(t)===session.player.id&&statusLabel(t).toLowerCase()==='okay'&&Number.isSafeInteger(Number(t.id))&&Number(t.id)>0&&Number(t.id)<=2147483647&&!pending);}
  async function refreshTargets(force=false){
    if(!valid(session)||(!force&&mono()<targetNext))return;
    targetNext=mono()+5000;
    const r=await post('/rest/v1/rpc/nose_targets_panel_v130',{p_session:session.token});
    if(r.code!==200||r.d?.success!==true){targetNext=mono()+5000;throw targetError(r);}
    const d=r.d;
    if(d.transport!=='database_rpc'||!Array.isArray(d.targets)||d.targets.length>1000||typeof d.phase!=='string'||!Number.isFinite(Date.parse(d.server_time))||d.targets.some(t=>!Number.isSafeInteger(Number(t?.id))||Number(t.id)<=0||Number(t.id)>2147483647||typeof t.name!=='string'))throw error('Invalid target data.');
    const previousWar=targetData?.war_id;
    targetData=d;targetAt=mono();targetNext=targetAt+targetPollDelay();targetProblem='';
    if(String(previousWar)!==String(d.war_id))targetBeat=0;
    if(!ownTargets().length)targetBeat=0;
  }
  async function targetAction(action,war,t=null){
    if(!valid(session))throw error('Session expired.',401);
    const r=await post('/rest/v1/rpc/nose_targets_v130',{p_session:session.token,p_action:action,p_war_id:war,p_target:t});
    if(r.code!==200||r.d?.success!==true)throw targetError(r);
    if(r.d.transport!=='database_rpc')throw error('Invalid target response.');
    return r.d;
  }
  async function maintainTargets(){
    if(!valid(session)||!fresh())return;
    const phase=snapshot.war.phase;
    if(targetData&&(String(targetData.war_id)!==String(snapshot.war.id)||targetData.phase!==phase)){clearTargets();}
    try{
      // While a ranked war is live, discover claims after navigation even with the panel closed.
      if((targetOpen()||phase==='live')&&mono()>=targetNext)await refreshTargets();
      if(phase==='live'&&ownTargets().length&&mono()>=targetBeat&&await active()){
        targetBeat=mono()+30000;
        const d=await targetAction('heartbeat',targetData.war_id);
        if(!Array.isArray(d.targets)||!Number.isFinite(Date.parse(d.server_time)))throw error('Invalid heartbeat response.');
        // Keep the server-confirmed ownership and expiration; retain matching stats from panel snapshot.
        const map=new Map(targetData.targets.map(t=>[String(t.id),t]));
        targetData={...targetData,...d,claiming_enabled:targetData.claiming_enabled===true&&d.roster_ready===true,targets:d.targets.map(t=>({...map.get(String(t.id)),...t}))};targetAt=mono();
        if(!ownTargets().length)targetBeat=0;
      }
      targetProblem='';
    }catch(e){if(e.code===401)throw e;targetProblem=e.code!==undefined?e.message:'Target connection failed.';targetNext=Math.max(targetNext,mono()+5000);targetBeat=mono()+10000;}
  }
  function renderTargets(){
    const f=targetFresh(), own=ownTargets(), can=claimAllowed(), d=targetData, open=targetOpen();
    $('#targets').disabled=!valid(session);$('#targetCount').textContent=f?own.length+'/3':'—';
    if(!open)return;
    $('#targetSummary').textContent=!f?'Waiting for confirmed target data…':d.phase==='upcoming'?'Upcoming war · '+d.targets.length+' opponents · Claiming unlocks when war is live':d.phase==='live'?(can?'Live war · '+d.targets.length+' opponents · '+own.length+'/3 claimed':'Live war · roster unavailable or stale'):'No confirmed active war.';
    $('#targetMessage').textContent=targetProblem;
    $('#targetReload').disabled=busy||!!pending;
    $('#releaseAll').hidden=!own.length;$('#releaseAll').disabled=!!pending;
    const searchAvailable=!!(f&&d.targets.length>=30);$('#targetSearchToggle').hidden=!searchAvailable;if(!searchAvailable){$('#targetSearch').hidden=true;$('#targetSearch').value='';}
    const q=$('#targetSearch').hidden?'':$('#targetSearch').value.trim().toLowerCase();
    const rows=f?d.targets.filter(t=>!q||t.name.toLowerCase().includes(q)||String(t.id).includes(q)):[];
    const estimateValue=t=>typeof t.bs_estimate==='string'&&/^\d{1,40}$/.test(t.bs_estimate)&&/[1-9]/.test(t.bs_estimate)?BigInt(t.bs_estimate):null;
    rows.sort((a,b)=>{const ownA=targetOwner(a)===session.player.id,ownB=targetOwner(b)===session.player.id;if(ownA!==ownB)return ownA?-1:1;const x=estimateValue(a),y=estimateValue(b);return x===null&&y!==null?1:y===null&&x!==null?-1:x!==null&&y!==null&&x!==y?((x>y?-1:1)*(display.sort==='weak'?-1:1)):a.name.localeCompare(b.name);});
    // Avoid destroying controls while polling or typing. Rebuild only on meaningful state changes.
    const stamp=JSON.stringify([f,can,q,display.sort,own.length,session?.player.id,pending?.action,pending?.target,rows.map(t=>[t.id,t.name,t.level,t.bs_estimate,estimateAge(t),statusLabel(t),t.status_until,targetOwner(t),t.claimed_by_name])]);
    if(stamp===targetRenderKey){for(const t of rows){const e=$('#hospital-'+t.id);if(e)e.textContent=statusLabel(t)+hospitalCountdown(t);}return;}targetRenderKey=stamp;
    const list=$('#targetList');list.replaceChildren();
    if(!rows.length){list.append(item(f?(q?'No matching opponents.':'No opponents available.'):'Target data not yet confirmed.','muted'));return;}
    for(const t of rows){
      const owner=targetOwner(t), mine=owner===session.player.id, taken=owner!==null&&!mine;
      const card=item('','targetcard'+(mine?' mine':taken?' taken':'')),head=item('','targethead');
      const profile=navLink(t.name,'https://www.torn.com/profiles.php?XID='+encodeURIComponent(String(t.id)),'targetname');head.append(profile,item(formatEstimate(t.bs_estimate),'estimate'));card.append(head);
      const meta=item('','targetmeta'), status=item(statusLabel(t)+hospitalCountdown(t),statusClass(t));status.id='hospital-'+t.id;meta.append(item('Lvl '+(t.level??'—'),'muted'),status,item(estimateAge(t).replace('Estimate ','').replace('less than 1 day','<1d'),'muted targetage'));card.append(meta);
      // No disabled full-width claim button in preview mode.
      if(d.phase==='live'){
        const actions=item('','targetactions');actions.append(item(mine?'Claimed by you':taken?'Reserved by '+(t.claimed_by_name||'faction member'):can?'Available':'Claim unavailable','owner '+(mine?'ok':taken?'bad':'muted')));
        if(mine){
          if(attackAllowed(t)){const a=navLink('⚔ ATTACK','https://www.torn.com/loader.php?sid=attack&user2ID='+encodeURIComponent(String(t.id)),'navbtn');a.addEventListener('click',e=>{const current=targetData?.targets.find(x=>Number(x.id)===Number(t.id));if(!current||!attackAllowed(current)||document.hidden||!allowed())e.preventDefault();});actions.append(a);}
          else{const b=document.createElement('button');b.type='button';b.textContent='Attack';b.disabled=true;actions.append(b);}
        }
        if(mine||(!taken&&can&&own.length<3)){const b=document.createElement('button');b.type='button';b.className=mine?'red':'gold';b.textContent=pending?.target===Number(t.id)&&pending.action.startsWith('target_')?'Updating…':mine?'Release':'Claim';b.disabled=!!pending;b.addEventListener('click',()=>queueTarget(mine?'release':'claim',Number(t.id)));actions.append(b);}
        card.append(actions);
      }list.append(card);
    }
  }
  function queueTarget(action,t=null){
    if(!policyOK()||!targetFresh()||pending)return;
    if(action==='claim'&&(!claimAllowed()||ownTargets().length>=3||!targetData.targets.some(x=>Number(x.id)===t&&targetOwner(x)===null)))return;
    if(action==='release'&&!ownTargets().some(x=>Number(x.id)===t))return;
    if(action==='release_all'&&!ownTargets().length)return;
    pending={action:'target_'+action,target:t,war:targetData.war_id,id:session.player.id};render();void drain();
  }
  async function executeTarget(cmd){
    const action=cmd.action.slice(7);
    if(action==='claim'&&(!claimAllowed()||String(cmd.war)!==String(targetData.war_id)))throw error('Target data changed. Refresh and try again.');
    const d=await targetAction(action,cmd.war,cmd.target);
    if(action==='claim'&&(!Array.isArray(d.targets)||!d.targets.some(t=>Number(t.id)===cmd.target&&Number(t.claimed_by_id)===cmd.id)))throw error('Server did not confirm the claim.');
    if(action!=='claim'&&d.released!==true)throw error('Server did not confirm a release. Refresh targets.');
    // Do not guess ownership after mutations. Refresh after the list rate limit permits it.
    targetData=null;targetAt=0;targetRenderKey='';targetProblem='Server confirmed '+(action==='claim'?'claim.':'release.')+' Refreshing targets…';
    targetNext=mono()+3100;targetBeat=0;nextPoll=Math.min(nextPoll,mono()+3100);
  }
  function updatePolicyPlacement(connected){
    const policy=$('#policy');
    const position=connected?'footer':'policyGate';
    const anchor=$('#'+position);
    // Keep the full policy before key entry; collapse it below Settings after consent.
    if(policy.nextElementSibling!==anchor)anchor.before(policy);
    if(!connected){policy.open=true;}
    else if(policy.dataset.placement!=='footer'){policy.open=false;}
    policy.dataset.placement=position;
  }
  // UI positioning only: no additional network or gameplay operations.
  function positionOverlay(){
    const bar=$('#bar'),panel=$('#panel');
    const h=Math.max(44,Math.ceil(bar.offsetHeight||44));
    const f=display.height/100, down=1-f;
    host.style.left=display.side==='left'?'8px':'auto';
    host.style.right=display.side==='right'?'8px':'auto';
    host.style.bottom='auto';
    // 0% = lower edge; 100% = upper edge. Preserve the original safe-area margins.
    host.style.top='clamp(0px, calc('+100*down+'% + '+(56*f-(76+h)*down)+'px + env(safe-area-inset-top, 0px) * '+f+' - env(safe-area-inset-bottom, 0px) * '+down+'), max(0px, calc(100% - '+h+'px)))';
    panel.style.left=display.side==='left'?'0':'auto';
    panel.style.right=display.side==='right'?'0':'auto';
    const rect=bar.getBoundingClientRect();
    const viewport=window.visualViewport;
    const viewTop=viewport?viewport.offsetTop:0;
    const viewHeight=viewport?viewport.height:window.innerHeight;
    const above=Math.max(0,rect.top-viewTop-8);
    const below=Math.max(0,viewTop+viewHeight-rect.bottom-8);
    const opensDown=below>above;
    panel.classList.toggle('top',opensDown);
    panel.style.top=opensDown?(h+6)+'px':'auto';
    panel.style.bottom=opensDown?'auto':(h+6)+'px';
    panel.style.maxHeight=Math.max(0,Math.floor(Math.min(viewHeight*0.65,Math.max(above,below)-6)))+'px';
  }
  window.addEventListener('resize',positionOverlay);
  window.visualViewport?.addEventListener('resize',positionOverlay);
  window.visualViewport?.addEventListener('scroll',positionOverlay);
  function render(){
    const signed=valid(session), f=fresh(), w=watchers(), own=myWatcher(), all=alerts(), mine=myHelp(), incoming=all.find(h=>Number(h.id)!==session?.player.id), alert=incoming||mine;
    $('#policyGate').hidden=!approved(record)||policyOK();$('#login').hidden=signed||!$('#policyGate').hidden;$('#dash').hidden=!signed||!policyOK();updatePolicyPlacement(signed && policyOK());$('#connect').disabled=!ready||busy;$('#refresh').disabled=!signed||busy;$('#logout').disabled=!ready||busy;$('#desktopKey').hidden=!DESKTOP;
    $('#msg').textContent=problem;$('#identity').textContent=signed?'Signed in as '+session.player.name:'';
    $('#watch').textContent=pending?.action==='start'?'Starting…':pending?.action==='stop'?'Stopping…':own?'Stop watching':'Start watching';$('#watch').className=own?'red':'gold';$('#watch').disabled=!f||!!pending;
    $('#sync').textContent=f?'Updated '+Math.floor(age()/1000)+'s ago':'Status unconfirmed';
    $('#watchers').replaceChildren(...(w.length?w.map(x=>item(x.name+(Number(x.id)===session?.player.id?' (you)':''))):[item(f?'No active watchers.':'Waiting for server.')]));
    const ww=snapshot?.war, warAge=serverNow()-Date.parse(ww?.checked_at), warOK=f&&ww&&!ww.error&&Number.isFinite(warAge)&&warAge<(ww.phase==='live'||ww.phase==='syncing'?90000:360000);
    $('#hitCount').textContent=warOK&&['live','finished','upcoming'].includes(ww.phase)&&Number.isSafeInteger(Number(ww.mine))?String(ww.mine):'—';
    $('#warInfo').textContent=!warOK?'War data unavailable or stale.':ww.phase==='upcoming'?'Starts '+new Date(ww.start*1000).toLocaleString():ww.phase==='syncing'?'Catching up with war history.':ww.phase==='none'?'No ranked war.':'Faction hits: '+ww.hits+' · Your hits: '+ww.mine+' · Score: '+ww.score+(ww.phase==='finished'?' · Final report':' · Live estimate');
    const rankOK=warOK&&ranking&&String(ranking.war_id)===String(ww.id)&&ranking.phase===ww.phase&&!ranking.error&&mono()-rankAt<60000;
    $('#rankList').replaceChildren(...(rankOK?ranking.leaderboard.map(x=>item(x.rank+'. '+x.name+' — '+x.hits)):[item('Waiting for leaderboard.','muted')]));
    $('#help').textContent=pending?.action==='help_request'?'Sending…':pending?.action==='help_cancel'?'Cancelling…':mine?'Cancel HELP':'⚠ HELP';$('#help').disabled=!f||!!pending||(!mine&&!target());
    const list=$('#helpList');list.replaceChildren();for(const h of all){const e=item((Number(h.id)===session?.player.id?'Your HELP request':h.name+' needs help')+' · '+Math.max(0,Math.ceil((Date.parse(h.expires_at)-serverNow())/1000))+'s','alertbox');const b=document.createElement('button');b.type='button';b.textContent=Number(h.id)===session?.player.id?'Cancel request':'⚔ JOIN ATTACK';b.disabled=Number(h.id)===session?.player.id&&!!pending;b.addEventListener('click',()=>Number(h.id)===session?.player.id?queue('help_cancel'):openAttack(h));e.append(b);list.append(e);}
    const bar=$('#bar'), panel=$('#panel'), icon=display.mode==='icon'&&!alert&&panel.hidden;bar.className=(icon?'icon ':'')+(alert?'alert':own?'watching':'');bar.style.opacity=panel.hidden&&!own&&!alert?String(display.opacity/100):'1';$('#barWords').hidden=icon;$('#barWords').textContent=alert?(incoming?incoming.name+' needs HELP':'Your HELP request'):signed?(f?(w.length?w.length+' watching':'No confirmed watchers'):'Status unconfirmed'):'Connect with Torn';bar.setAttribute('aria-label','Order Of The Nose. '+$('#barWords').textContent);
    positionOverlay();renderTargets();
  }
  async function refreshRank(){if(!await active()||!policyOK()||!valid(session)||$('#panel').hidden||$('#hitPanel').hidden||!fresh()||!['live','finished'].includes(snapshot.war.phase))return;rankAt=mono();try{const d=checked(await post('/functions/v1/nose-ops',{action:'leaderboard',session:session.token}));if(!Array.isArray(d.leaderboard)||d.leaderboard.length>1000)throw error('Invalid leaderboard');ranking={...d,leaderboard:d.leaderboard.filter(x=>typeof x.name==='string'&&Number.isSafeInteger(Number(x.rank))&&Number.isSafeInteger(Number(x.hits)))};}catch{ranking=null;}}
  async function run(fn){if(busy)return;busy=true;render();try{await fn();problem='';}catch(e){problem=e?.message&&e?.code!==undefined?e.message:'Connection or storage error.';if(e?.code===401){snapshot=null;ranking=null;session=null;clearTargets();retryAuth=Math.max(retryAuth,Date.now()+60000);}if(e?.code===429)nextPoll=mono()+5000;else nextPoll=mono()+5000;}finally{busy=false;render();if(pending)void drain();}}
  function queue(action,t=null){if(!policyOK()||!fresh()||pending)return;pending={action,target:t,id:session.player.id};render();void drain();}
  async function drain(){if(busy||!pending)return;const cmd=pending;await run(async()=>{try{await read();if(!await active()||!policyOK()||!valid(session)||cmd.id!==session.player.id)throw error('Session or tab changed. Try again.');if(cmd.action.startsWith('target_')){await executeTarget(cmd);return;}if(cmd.action==='help_request'&&target()!==cmd.target)throw error('Attack page changed.');await rpc(cmd.action,cmd.target);if(cmd.action==='start'&&!myWatcher()||cmd.action==='stop'&&myWatcher()||cmd.action==='help_request'&&Number(myHelp()?.target)!==cmd.target||cmd.action==='help_cancel'&&myHelp())throw error('Server did not confirm the action.');}catch(e){if(cmd.action.startsWith('target_')){targetProblem=e.code!==undefined?e.message:'Target request failed.';targetData=null;targetNext=mono()+3100;targetRenderKey='';nextPoll=Math.min(nextPoll,mono()+3100);if(e.code===401)throw e;}else{snapshot=null;throw e;}}finally{pending=null;}});}
  async function tick(){host.hidden=!allowed();render();if(!ready||busy||pending||!allowed()||document.hidden||mono()<nextPoll)return;nextPoll=mono()+5000;await run(async()=>{
    if(!await active())return;await read();const g=await readGuard();
    if(!approved(record)||!policyOK()){if(guardMessage(g))throw error(guardMessage(g));return;}

    if(g.blocked||g.manual){invalidateLocal();throw error(guardMessage(g));}
    const due=Math.max(g.until,retryAuth)<=Date.now();
    if(!valid(session)){if(!due)throw error(guardMessage({...g,until:Math.max(g.until,retryAuth)}));await auth();}
    else if(session.expires-Date.now()<=300000&&due)await auth(false,true);
    if(!await active())return;
    const w=myWatcher();await rpc(w&&serverNow()-Date.parse(w.last_seen_at)>=30000?'heartbeat':'list');await maintainTargets();if(mono()-rankAt>=30000||!rankAt)await refreshRank();
  });}
  $('#bar').addEventListener('click',()=>{const p=$('#panel');p.hidden=!p.hidden;if(!p.hidden&&targetOpen()&&!targetFresh())nextPoll=0;$('#bar').setAttribute('aria-expanded',String(!p.hidden));render();});
  $('#connect').addEventListener('click',()=>{if(!$('#consent').checked){problem='Tick the consent checkbox first.';render();return;}void run(async()=>{await read();if(DESKTOP){key=$('#desktopKey').value.trim();if(!keyOK())throw error('Enter a dedicated Public Only key.');fp=await fingerprint(key);}await auth(true);policyApproval={fingerprint:fp,playerId:record.playerId};await storage.set(POLICY,policyApproval);$('#desktopKey').value='';await rpc();});});
  $('#watch').addEventListener('click',()=>queue(myWatcher()?'stop':'start'));
  $('#help').addEventListener('click',()=>{const mine=myHelp(),t=target();if(mine)queue('help_cancel');else if(t)queue('help_request',t);});
  $('#hits').addEventListener('click',()=>{const p=$('#hitPanel');p.hidden=!p.hidden;if(!p.hidden)$('#targetPanel').hidden=true;render();if(!p.hidden&&!busy&&(!rankAt||mono()-rankAt>=30000))void run(refreshRank);});
  $('#targets').addEventListener('click',()=>{const p=$('#targetPanel');p.hidden=!p.hidden;if(!p.hidden){$('#hitPanel').hidden=true;targetRenderKey='';if(!targetFresh())nextPoll=0;}render();if(!p.hidden)void tick();});
  $('#targetSearch').addEventListener('input',()=>renderTargets());
  $('#targetSearchToggle').addEventListener('click',()=>{const e=$('#targetSearch');e.hidden=!e.hidden;if(e.hidden)e.value='';else e.focus();renderTargets();});
  $('#targetSort').addEventListener('change',()=>{display.sort=$('#targetSort').value==='weak'?'weak':'strong';targetRenderKey='';renderTargets();saveDisplay();});
  $('#approvePolicy').addEventListener('click',()=>void run(async()=>{await read();if(!approved(record))throw error('Connect with Torn first.');policyApproval={fingerprint:fp,playerId:record.playerId};await storage.set(POLICY,policyApproval);nextPoll=0;}));
  $('#targetReload').addEventListener('click',()=>{if(busy||pending)return;targetNext=Math.min(targetNext,Math.max(mono(),targetAt+3100));nextPoll=0;void tick();});
  $('#releaseAll').addEventListener('click',()=>queueTarget('release_all'));
  $('#refresh').addEventListener('click',()=>{if(!busy)void run(async()=>{await read();if(await active()&&policyOK()&&valid(session))await rpc();});});
  $('#logout').addEventListener('click',()=>void run(async()=>{await read();const old=session,expected=record;await save(null,expected);policyApproval=null;await storage.set(POLICY,null);$('#consent').checked=false;if(valid(old)){const r=await post('/functions/v1/nose-auth',{action:'logout',session:old.token});if(r.code!==200||r.d?.success!==true)throw error('Local logout complete; server revocation unconfirmed.');}}));
  let displayWrites=Promise.resolve();function saveDisplay(){const d={...display};displayWrites=displayWrites.catch(()=>{}).then(()=>storage.set(DISPLAY,d)).catch(()=>{problem='Display setting could not be saved.';render();});}
  function controls(){$('#targetSort').value=display.sort;$('#mode').value=display.mode;$('#opacity').value=String(display.opacity);$('#opacityLabel').textContent=display.opacity+'%';$('#height').value=String(display.height);$('#heightLabel').textContent=display.height+'%';$('#side').value=display.side;render();}
  $('#mode').addEventListener('change',()=>{display.mode=$('#mode').value==='bar'?'bar':'icon';controls();saveDisplay();});$('#opacity').addEventListener('input',()=>{display.opacity=Number($('#opacity').value);controls();});$('#opacity').addEventListener('change',saveDisplay);$('#height').addEventListener('input',()=>{display.height=Math.min(100,Math.max(0,Number($('#height').value)||0));$('#heightLabel').textContent=display.height+'%';positionOverlay();});$('#height').addEventListener('change',saveDisplay);$('#side').addEventListener('change',()=>{display.side=$('#side').value==='left'?'left':'right';controls();saveDisplay();});$('#resetPosition').addEventListener('click',()=>{display.height=35;display.side='right';controls();saveDisplay();});
  async function init(){if(!storage||!globalThis.crypto?.subtle){problem='Run in Torn PDA or Tampermonkey.';render();return;}try{const d=await storage.get(DISPLAY,null);display={mode:d?.mode==='bar'?'bar':'icon',opacity:typeof d?.opacity==='number'&&Number.isFinite(d.opacity)?Math.min(100,Math.max(30,d.opacity)):70,height:typeof d?.height==='number'&&Number.isFinite(d.height)?Math.min(100,Math.max(0,d.height)):d?.top===true?100:35,side:d?.side==='left'?'left':'right',sort:d?.sort==='weak'?'weak':'strong'};policyApproval=await storage.get(POLICY,null);if(MOBILE&&keyOK())fp=await fingerprint(key);await adopt(await storage.get(STORE,null));ready=true;controls();await tick();setInterval(()=>void tick(),1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden){nextPoll=0;void tick();}});}catch{problem='Private script storage unavailable.';render();}}
  render();void init();
})();
