
"use strict";

/* ---------- Protocol constants (recovered from BlueService) ---------- */
const AUTH_SERVICE = "0000faa1-0000-1000-8000-00805f8c12ab";
const AUTH_WRITE   = "000021e1-0000-1000-8000-00805f8a12fb"; // write w/ response
const AUTH_NOTIFY  = "000021e2-0000-1000-8000-00805f8a12fb"; // notify
const DATA_SERVICE = "0000fbb2-0000-1000-8000-00805f8c12ab";
const LOCATION     = "000032e1-0000-1000-8000-00805f8a12fb"; // write w/o response
const SECRET_KEY   = "dsfds123";
const SUCCESS      = "authSuc";
// KKlbs (com.lbs.KKlbs) — serial-style module, no secret handshake
const KK_SERVICE   = "0000fff0-0000-1000-8000-00805f9b34fb"; // FFF0 service; chars FFF1/FFF2

/* ---------- i18n (EN / 中文 / 日本語) ---------- */
const I18N = {
  en:{
    subtitle:"Search or click the map to place a point, then inject it — once or as a moving track — to an HHJ or KKlbs gadget over Web Bluetooth.",
    manualBtn:"Manual", manualTitle:"HHJ — User manual",
    device:"Device", connect:"Connect", disconnect:"Disconnect",
    showAll:"Filter to known gadgets", showAllSub:"Show only HHJ / KKlbs by name (off is most compatible)",
    link:"Link", auth:"Auth", deviceLbl:"Device",
    st_disconnected:"disconnected", st_connected:"connected", st_waiting:"waiting…", st_noack:"no ack", st_reconnecting:"reconnecting…", st_failed:"failed", st_ready:"ready",
    browserHint:"Requires a Bluetooth-capable browser.",
    injPoint:"Injection point", latitude:"Latitude", longitude:"Longitude", altitude:"Altitude", metres:"metres",
    injectOnce:"Inject once", stream:"Stream", stopStream:"Stop stream",
    track:"Track injection", pointMode:"Point mode", addWaypoints:"Add waypoints",
    speed:"Speed", every:"Every", sec:"s", playTrack:"Play track", stop:"Stop", clear:"Clear",
    loopTrack:"Loop track", waypoints:"%n waypoints",
    encoding:"Encoding",
    gcjT:"China WGS-84 → GCJ-02 shift", gcjS:"Offset coordinates inside China",
    cksumT:"Append NMEA *checksum", cksumS:"Off by default",
    crlfT:"CRLF between sentences", crlfS:"Off by default",
    wireLog:"Wire log", clearLog:"Clear log",
    footer:'Use only with hardware you own and are authorised to test.',
    searchPh:"Search an address or place…", searchGo:"Search",
    searching:"Searching…", noResults:"No results.", searchFail:"Search failed: %m (needs internet)",
    manual:`<h4>Overview</h4>
<p>The <b>HHJ 尾插</b> ("tail-plug") adapter changes an iPhone's GPS location quickly and precisely. Typical uses include unlocking region-restricted Apple Watch features (e.g. sleep-apnea and hypertension notifications) and other region-locked functionality.</p>
<h4>Software</h4>
<p>This web tool connects to the HHJ device over Bluetooth and injects a GPS location straight from the browser — nothing to install.</p>
<h4>Getting connected</h4>
<ol>
<li>Plug the adapter into the iPhone.</li>
<li>Tap the Bluetooth icon in the right-side menu.</li>
<li>Choose <b>“AAAAA”</b> from the device list. On success it shows <span class="zh">“设备认证成功”</span> (device authenticated).</li>
</ol>
<h4>Layout</h4>
<ul>
<li><b>Left button</b> — shows the current location (the modified one, if changed).</li>
<li><b>Bluetooth</b> — connect / disconnect the device.</li>
<li><b>Settings</b> — currently non-functional.</li>
<li><b>Favourites (★)</b> — save locations for quick access.</li>
<li><b>Lat / Lon</b> — enter coordinates manually.</li>
<li><b>Altitude</b> — set elevation manually.</li>
<li><b>Search</b> — find a place by name.</li>
</ul>
<ul>
<li><b>Blue dot</b> — current GPS position.</li>
<li><b>Red pin</b> — the location sent to the device.</li>
<li><b>Black crosshair</b> — the point about to be selected.</li>
</ul>
<h4>Changing location</h4>
<p><b>Under ~10 km:</b> drag the map so the crosshair sits on your target, then tap <span class="zh">“查看”</span> (View).</p>
<p><b>Farther away — follow this order exactly:</b></p>
<ol>
<li>Search for the location.</li>
<li>Confirm the position is aligned.</li>
<li>Turn on Aeroplane mode.</li>
<li>Turn off Location Services.</li>
<li>Wait 6–10 seconds.</li>
<li>Turn Location Services back on.</li>
<li>Turn off Aeroplane mode.</li>
</ol>
<h4>Resetting</h4>
<p>To restore the real location, unplug the adapter and repeat steps 3–5 (Aeroplane mode on → Location Services off → wait).</p>
`
  },
  zh:{
    subtitle:"搜索或点击地图放置一个点，然后通过 Web 蓝牙将其注入 HHJ 或 KKlbs 设备——单次或作为移动轨迹。",
    manualBtn:"使用手册", manualTitle:"HHJ — 使用手册",
    device:"设备", connect:"连接", disconnect:"断开",
    showAll:"仅筛选已知设备", showAllSub:"仅按名称显示 HHJ / KKlbs（关闭兼容性最好）",
    link:"连接", auth:"认证", deviceLbl:"设备",
    st_disconnected:"未连接", st_connected:"已连接", st_waiting:"等待中…", st_noack:"无应答", st_reconnecting:"重连中…", st_failed:"连接失败", st_ready:"就绪",
    browserHint:"需蓝牙浏览器打开。",
    injPoint:"注入点", latitude:"纬度", longitude:"经度", altitude:"海拔", metres:"米",
    injectOnce:"注入一次", stream:"持续发送", stopStream:"停止发送",
    track:"轨迹注入", pointMode:"点模式", addWaypoints:"添加航点",
    speed:"速度", every:"每", sec:"秒", playTrack:"播放轨迹", stop:"停止", clear:"清除",
    loopTrack:"循环轨迹", waypoints:"%n 个航点",
    encoding:"编码",
    gcjT:"中国 WGS-84 → GCJ-02 偏移", gcjS:"在中国境内偏移坐标",
    cksumT:"追加 NMEA *校验和", cksumS:"默认关闭",
    crlfT:"语句间加 CRLF", crlfS:"默认关闭",
    wireLog:"通信日志", clearLog:"清除日志",
    footer:'仅可用于你拥有并获授权测试的硬件。',
    searchPh:"搜索地址或地点…", searchGo:"搜索",
    searching:"搜索中…", noResults:"无结果。", searchFail:"搜索失败：%m（需要联网）",
    manual:`<h4>概述</h4>
<p><b>HHJ 尾插</b>可快速、精确地更改 iPhone 的 GPS 位置。常见用途包括解锁受地区限制的 Apple Watch 功能（如睡眠呼吸暂停、高血压通知）以及其他地区锁定功能。</p>
<h4>软件</h4>
<p>本网页工具直接在浏览器中通过蓝牙连接 HHJ 设备并注入 GPS 位置，无需安装。</p>
<h4>连接步骤</h4>
<ol>
<li>将尾插插入 iPhone。</li>
<li>点击右侧菜单中的蓝牙图标。</li>
<li>在设备列表中选择 <b>“AAAAA”</b>。连接成功会显示“设备认证成功”。</li>
</ol>
<h4>界面说明</h4>
<ul>
<li><b>左侧按钮</b> — 显示当前位置（若已修改则显示修改后的位置）。</li>
<li><b>蓝牙</b> — 连接 / 断开设备。</li>
<li><b>设置</b> — 暂无功能。</li>
<li><b>收藏（★）</b> — 保存位置以便快速调用。</li>
<li><b>经纬度</b> — 手动输入坐标。</li>
<li><b>海拔</b> — 手动调整高度。</li>
<li><b>搜索</b> — 按名称查找地点。</li>
</ul>
<ul>
<li><b>蓝点</b> — 当前 GPS 位置。</li>
<li><b>红色图钉</b> — 发送到设备的位置。</li>
<li><b>黑色十字</b> — 即将选择的点。</li>
</ul>
<h4>修改位置</h4>
<p><b>10 公里以内：</b>拖动地图使十字对准目标，然后点击“查看”。</p>
<p><b>较远距离——请严格按此顺序：</b></p>
<ol>
<li>搜索该位置。</li>
<li>确认位置已对准。</li>
<li>开启飞行模式。</li>
<li>关闭定位服务。</li>
<li>等待 6–10 秒。</li>
<li>重新开启定位服务。</li>
<li>关闭飞行模式。</li>
</ol>
<h4>还原</h4>
<p>若要恢复真实位置，拔出尾插并重复上面的第 3–5 步（开飞行模式 → 关定位服务 → 等待）。</p>
`
  },
  ja:{
    subtitle:"住所を検索するか地図をクリックして地点を置き、Web Bluetooth 経由で HHJ または KKlbs デバイスに注入します（単発または移動トラック）。",
    manualBtn:"マニュアル", manualTitle:"HHJ — 取扱説明書",
    device:"デバイス", connect:"接続", disconnect:"切断",
    showAll:"既知のデバイスに絞る", showAllSub:"名前で HHJ / KKlbs のみ表示（オフが最も互換）",
    link:"リンク", auth:"認証", deviceLbl:"デバイス",
    st_disconnected:"未接続", st_connected:"接続済み", st_waiting:"待機中…", st_noack:"応答なし", st_reconnecting:"再接続中…", st_failed:"接続失敗", st_ready:"準備完了",
    browserHint:"Bluetooth 対応ブラウザで開いてください。",
    injPoint:"注入地点", latitude:"緯度", longitude:"経度", altitude:"高度", metres:"メートル",
    injectOnce:"1回注入", stream:"連続送信", stopStream:"送信停止",
    track:"トラック注入", pointMode:"ポイント", addWaypoints:"経由点を追加",
    speed:"速度", every:"間隔", sec:"秒", playTrack:"トラック再生", stop:"停止", clear:"クリア",
    loopTrack:"トラックをループ", waypoints:"経由点 %n 個",
    encoding:"エンコード",
    gcjT:"中国 WGS-84 → GCJ-02 補正", gcjS:"中国国内で座標をずらす",
    cksumT:"NMEA *チェックサムを付加", cksumS:"デフォルトはオフ",
    crlfT:"センテンス間に CRLF", crlfS:"デフォルトはオフ",
    wireLog:"通信ログ", clearLog:"ログをクリア",
    footer:"所有し、テストを許可されたハードウェアでのみ使用してください。",
    searchPh:"住所や場所を検索…", searchGo:"検索",
    searching:"検索中…", noResults:"結果がありません。", searchFail:"検索に失敗：%m（インターネットが必要）",
    manual:`<h4>概要</h4>
<p><b>HHJ 尾插</b>（テールプラグ）アダプタは、iPhone の GPS 位置を素早く正確に変更します。地域制限された Apple Watch 機能（睡眠時無呼吸・高血圧通知など）や、地域ロックされた機能の解除に使われます。</p>
<h4>ソフトウェア</h4>
<p>本ウェブツールはブラウザから直接 Bluetooth で HHJ デバイスに接続し、GPS 位置を注入します。インストール不要です。</p>
<h4>接続手順</h4>
<ol>
<li>アダプタを iPhone に挿します。</li>
<li>右側メニューの Bluetooth アイコンをタップします。</li>
<li>デバイス一覧から <b>「AAAAA」</b> を選びます。成功すると「设备认证成功（認証成功）」と表示されます。</li>
</ol>
<h4>画面の説明</h4>
<ul>
<li><b>左のボタン</b> — 現在地を表示（変更済みなら変更後の位置）。</li>
<li><b>Bluetooth</b> — デバイスの接続 / 切断。</li>
<li><b>設定</b> — 現在は機能しません。</li>
<li><b>お気に入り（★）</b> — 位置を保存してすぐ呼び出し。</li>
<li><b>緯度・経度</b> — 座標を手動入力。</li>
<li><b>高度</b> — 高度を手動調整。</li>
<li><b>検索</b> — 名前で場所を検索。</li>
</ul>
<ul>
<li><b>青い点</b> — 現在の GPS 位置。</li>
<li><b>赤いピン</b> — デバイスに送る位置。</li>
<li><b>黒い十字</b> — これから選択する地点。</li>
</ul>
<h4>位置の変更</h4>
<p><b>約 10km 以内：</b>地図をドラッグして十字を目標に合わせ、「查看（表示）」をタップします。</p>
<p><b>遠方の場合 — 必ずこの順序で：</b></p>
<ol>
<li>場所を検索します。</li>
<li>位置が合っているか確認します。</li>
<li>機内モードをオンにします。</li>
<li>位置情報サービスをオフにします。</li>
<li>6〜10 秒待ちます。</li>
<li>位置情報サービスを再びオンにします。</li>
<li>機内モードをオフにします。</li>
</ol>
<h4>リセット</h4>
<p>実際の位置に戻すには、アダプタを抜き、手順 3〜5（機内モードオン → 位置情報オフ → 待機）を繰り返します。</p>
`
  }
};
let LANG="en";
function t(k){ const d=I18N[LANG]||I18N.en; return (k in d)?d[k]:((k in I18N.en)?I18N.en[k]:k); }
function updateWp(){ const el=document.getElementById("wpInfo"); if(el) el.textContent=t("waypoints").replace("%n",waypoints.length); }
function refreshStreamLabel(){ const b=document.getElementById("btnStream"); if(b) b.textContent=streamTimer?t("stopStream"):t("stream"); }
function applyLang(lang){
  if(!I18N[lang]) lang="en";
  LANG=lang;
  try{ localStorage.setItem("hhj_lang",lang); }catch(e){}
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-html]").forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));
  document.querySelectorAll("[data-i18n-ph]").forEach(el=>el.setAttribute("placeholder",t(el.dataset.i18nPh)));
  document.querySelectorAll("[data-k]").forEach(el=>el.textContent=t(el.dataset.k));
  document.getElementById("manualBody").innerHTML=t("manual");
  document.querySelectorAll("#langSel button").forEach(b=>b.classList.toggle("sel",b.dataset.l===lang));
  updateWp(); refreshStreamLabel();
}

/* ---------- Coordinate + NMEA encoding (see hhj_protocol.md) ---------- */
function outOfChina(lat, lon){
  return !(lon > 72.004 && lon < 137.8347 && lat > 0.8293 && lat < 55.8271);
}
function tLat(x,y){
  let r=-100+2*x+3*y+0.2*y*y+0.1*x*y+0.2*Math.sqrt(Math.abs(x));
  r+=(20*Math.sin(6*x*Math.PI)+20*Math.sin(2*x*Math.PI))*2/3;
  r+=(20*Math.sin(y*Math.PI)+40*Math.sin(y/3*Math.PI))*2/3;
  r+=(160*Math.sin(y/12*Math.PI)+320*Math.sin(y*Math.PI/30))*2/3; return r;
}
function tLon(x,y){
  let r=300+x+2*y+0.1*x*x+0.1*x*y+0.1*Math.sqrt(Math.abs(x));
  r+=(20*Math.sin(6*x*Math.PI)+20*Math.sin(2*x*Math.PI))*2/3;
  r+=(20*Math.sin(x*Math.PI)+40*Math.sin(x/3*Math.PI))*2/3;
  r+=(150*Math.sin(x/12*Math.PI)+300*Math.sin(x/30*Math.PI))*2/3; return r;
}
function wgs84ToGcj02(lat, lon){
  if(outOfChina(lat,lon)) return [lat,lon];
  const ee=0.00669342162296594323, a=6378137.0;
  let dLat=tLat(lon-105,lat-35), dLon=tLon(lon-105,lat-35);
  const rad=lat/180*Math.PI; let m=Math.sin(rad); m=1-ee*m*m; const sm=Math.sqrt(m);
  dLat=(dLat*180)/((a*(1-ee))/(m*sm)*Math.PI);
  dLon=(dLon*180)/(a/sm*Math.cos(rad)*Math.PI);
  return [lat+dLat, lon+dLon];
}
// Reproduces FUN_100055960: "%02d%09.6f" then strip one leading '0'.
function fmtCoord(v){
  const deg=Math.trunc(v);
  const minutes=Math.abs((v-deg)*60);
  let s=String(Math.abs(deg)).padStart(2,"0")+minutes.toFixed(6).padStart(9,"0");
  if(s.startsWith("0")) s=s.slice(1);
  return s;
}
const p2=n=>String(n).padStart(2,"0");
function nmeaChecksum(body){let c=0;for(const ch of body)c^=ch.charCodeAt(0);return c.toString(16).toUpperCase().padStart(2,"0");}

function kkField(v,degDigits){
  const av=Math.abs(v), deg=Math.trunc(av), minutes=(av-deg)*60;
  let mi=Math.floor(minutes), mf=Math.round((minutes-mi)*1e6);
  if(mf>=1000000){ mf-=1000000; mi+=1; }
  return String(deg).padStart(degDigits,"0")+String(mi).padStart(2,"0")+"."+String(mf).padStart(6,"0");
}
function buildLocation(lat, lon, alt){
  if(document.getElementById("gcj").checked) [lat,lon]=wgs84ToGcj02(lat,lon);
  const ns=lat>=0?"N":"S", ew=lon>=0?"E":"W";
  if(devKind==="kklbs"){
    // KKlbs: "%02d%02d.%06d,%@,%03d%02d.%06d,%@,%@" → ddmm.mmmmmm,N,dddmm.mmmmmm,E,<alt>
    return kkField(lat,2)+","+ns+","+kkField(lon,3)+","+ew+","+(Number(alt)||0);
  }
  const cks=document.getElementById("cksum").checked;
  const crlf=document.getElementById("crlf").checked;
  const la=fmtCoord(lat), lo=fmtCoord(lon);
  const d=new Date();
  const utc=p2(d.getUTCHours())+p2(d.getUTCMinutes())+p2(d.getUTCSeconds())+".00";
  const date=p2(d.getUTCDate())+p2(d.getUTCMonth()+1)+String(d.getUTCFullYear()).slice(2);
  const gga="GPGGA,"+utc+","+la+","+ns+","+lo+","+ew+",1,09,0.6,"+(alt||0)+",M,-27.0,M,,";
  const rmc="GPRMC,"+utc+",A,"+la+","+ns+","+lo+","+ew+",0.0,0.0,"+date+",0.0,E,A";
  const s1=cks?("$"+gga+"*"+nmeaChecksum(gga)):("$"+gga);
  const s2=cks?("$"+rmc+"*"+nmeaChecksum(rmc)):("$"+rmc);
  return s1+(crlf?"\r\n":"")+s2+(crlf?"\r\n":"");
}
function buildAuth(){ return Math.floor(Date.now()/1000)+"_"+SECRET_KEY; }

/* ---------- Logging ---------- */
const logEl=document.getElementById("log");
function log(kind,msg){
  const ts=new Date().toLocaleTimeString();
  const span=document.createElement("span");
  span.className=kind;
  span.textContent=`[${ts}] ${msg}\n`;
  logEl.appendChild(span); logEl.scrollTop=logEl.scrollHeight;
}

/* ---------- BLE ---------- */
let device=null, locChar=null, authWrite=null, authNotify=null, authed=false;
let connecting=false, manualDisconnect=false, reconnectTimer=null, devKind=null;
const enc=new TextEncoder(), dec=new TextDecoder();

function setPill(id,cls,txt){const e=document.getElementById(id);e.className="pill "+cls;e.textContent=txt;delete e.dataset.k;}
function setPillK(id,cls,key){const e=document.getElementById(id);e.className="pill "+cls;e.dataset.k=key;e.textContent=t(key);}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function withTimeout(p,ms,label){return Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error((label||"operation")+" timed out")),ms))]);}
function refreshButtons(){
  const linked=!!locChar;
  document.getElementById("btnConnect").disabled=connecting||linked;
  document.getElementById("btnDisconnect").disabled=!device;
  document.getElementById("btnInject").disabled=!linked;
  document.getElementById("btnStream").disabled=!linked;
  document.getElementById("btnPlay").disabled=!linked||waypoints.length<2;
}

async function connect(){
  if(!navigator.bluetooth){ log("er","Web Bluetooth unavailable — use Chrome/Edge over https or file://."); return; }
  if(connecting) return;
  manualDisconnect=false;
  if(!device){
    try{
      // Default to acceptAllDevices — cross-browser reliable (namePrefix can't do the
      // HHJ "br29" substring, and many devices don't advertise name/service UUIDs).
      // The checkbox opts INTO name/service filtering for a shorter chooser list.
      const opts={ optionalServices:[AUTH_SERVICE,DATA_SERVICE,KK_SERVICE] };
      if(document.getElementById("chkAll").checked){
        opts.filters=[{name:"AAAAA"},{namePrefix:"br29"},{namePrefix:"KKlbs"},{services:[AUTH_SERVICE]},{services:[KK_SERVICE]}];
      } else {
        opts.acceptAllDevices=true;
      }
      log("sys","Requesting device…");
      device=await navigator.bluetooth.requestDevice(opts);
      device.addEventListener("gattserverdisconnected",onDisconnected);
      document.getElementById("stName").textContent=device.name||device.id;
    }catch(e){ log("er","No device selected: "+e.message); return; }
  }
  runConnect();
}

// Connect + discover + authenticate, retrying on the flaky drops these modules exhibit.
async function runConnect(){
  if(connecting||!device) return;
  connecting=true; clearTimeout(reconnectTimer); refreshButtons();
  const ATTEMPTS=5;
  for(let i=1;i<=ATTEMPTS;i++){
    if(manualDisconnect||!device) break;
    try{
      log("sys",`Connecting… (attempt ${i}/${ATTEMPTS})`);
      await withTimeout(setupConnection(),13000,"connect");
      connecting=false; refreshButtons();
      log("sys","Ready. Location characteristic acquired.");
      return;
    }catch(e){
      log("er",`Attempt ${i} failed: ${e.message}`);
      try{ if(device&&device.gatt.connected) device.gatt.disconnect(); }catch(_){}
      authed=false; locChar=null; authWrite=null; authNotify=null;
      if(i<ATTEMPTS && !manualDisconnect) await sleep(600+500*i);   // cooldown so the module can reset
    }
  }
  connecting=false; refreshButtons();
  if(!manualDisconnect){ setPillK("stLink","bad","st_failed"); log("er","Could not establish a stable connection — click Connect to retry."); }
}

async function setupConnection(){
  const gatt=device.gatt;
  await gatt.connect();
  setPillK("stLink","good","st_connected");
  if(!gatt.connected) throw new Error("dropped immediately after connect");
  // Discover the target service straight away — these modules drop an idle link,
  // and a targeted getPrimaryService is far lighter than enumerating everything.
  let kind=null, svc=null;
  for(const [k,uuid] of [["hhj",AUTH_SERVICE],["kklbs",KK_SERVICE]]){
    try{ svc=await gatt.getPrimaryService(uuid); kind=k; break; }
    catch(e){ if(!gatt.connected) throw new Error("dropped during discovery"); /* service absent → try next */ }
  }
  if(!kind) throw new Error("no recognised HHJ / KKlbs service");
  devKind=kind;
  if(kind==="hhj") await setupHHJ(gatt, svc);
  else await setupKK(gatt, svc);
  document.getElementById("stName").textContent=(device.name||device.id)+" · "+devKind.toUpperCase();
  refreshButtons();
}

async function setupHHJ(gatt, aSvc){
  authWrite=await aSvc.getCharacteristic(AUTH_WRITE);
  authNotify=await aSvc.getCharacteristic(AUTH_NOTIFY);
  await authNotify.startNotifications();
  authNotify.addEventListener("characteristicvaluechanged",onNotify);
  const dSvc=await gatt.getPrimaryService(DATA_SERVICE);
  locChar=await dSvc.getCharacteristic(LOCATION);
  // If the location characteristic can report a position, surface it on the map.
  try{
    const pr=locChar.properties||{};
    if(pr.notify||pr.indicate){ await locChar.startNotifications(); locChar.addEventListener("characteristicvaluechanged",onDeviceLoc); }
    else if(pr.read){ onDeviceLoc({target:{value:await locChar.readValue()}}); }
  }catch(_){}
  await sleep(250);                                  // let the notify CCCD settle before the write
  if(!gatt.connected) throw new Error("dropped before handshake");
  const a=buildAuth();
  log("tx","auth → "+a);
  await authWrite.writeValueWithResponse(enc.encode(a));
  if(!authed) setPillK("stAuth","off","st_waiting");   // a fast 'authSuc' notify may already have landed
  setTimeout(()=>{ if(!authed && locChar){ setPillK("stAuth","off","st_noack"); log("sys","No 'authSuc' yet — injecting is still enabled (firmware may not ack)."); } },10000);
}

async function setupKK(gatt, svc){
  const chars=await svc.getCharacteristics();
  let writeC=null, notifyC=null;
  for(const c of chars){ const p=c.properties;
    if(!writeC && (p.write||p.writeWithoutResponse)) writeC=c;
    if(!notifyC && (p.notify||p.indicate)) notifyC=c; }
  if(!writeC) throw new Error("KKlbs: no writable characteristic in FFF0");
  locChar=writeC;
  if(notifyC){ try{ await notifyC.startNotifications(); notifyC.addEventListener("characteristicvaluechanged",onKKNotify); }catch(_){} }
  authed=true; setPillK("stAuth","good","st_ready");   // KKlbs has no secret handshake
  log("sys","KKlbs ready — write "+writeC.uuid.slice(4,8)+(notifyC?(", notify "+notifyC.uuid.slice(4,8)):""));
}
function onNotify(ev){
  const dv=ev.target.value;
  const bytes=new Uint8Array(dv.buffer,dv.byteOffset,dv.byteLength);
  const hex=[...bytes].map(b=>b.toString(16).padStart(2,"0")).join(" ");
  const txt=dec.decode(dv);
  log("rx","notify ← "+JSON.stringify(txt)+"  ["+hex+"]");
  // tolerant match: device may append a NUL / whitespace / length byte around "authSuc"
  if(txt.includes(SUCCESS)){ authed=true; setPill("stAuth","good","authSuc"); }
}
function onDisconnected(){
  log("sys","Device disconnected.");
  authed=false; locChar=null; authWrite=null; authNotify=null;
  stopStream(); stopTrack();
  setPill("stAuth","off","—"); refreshButtons();
  if(manualDisconnect){ setPillK("stLink","off","st_disconnected"); return; }
  if(connecting){ setPillK("stLink","off","st_reconnecting"); return; }   // the retry loop owns it
  // unexpected drop while connected → auto-reconnect with the same device (no chooser)
  setPillK("stLink","off","st_reconnecting");
  clearTimeout(reconnectTimer);
  reconnectTimer=setTimeout(()=>{ if(device && !manualDisconnect) runConnect(); },1500);
}
async function disconnect(){
  manualDisconnect=true; clearTimeout(reconnectTimer);
  try{ if(device && device.gatt.connected) device.gatt.disconnect(); }catch(e){}
  stopStream(); stopTrack();
  connecting=false; authed=false; locChar=null; authWrite=null; authNotify=null; device=null; devKind=null;
  setPillK("stLink","off","st_disconnected"); setPill("stAuth","off","—");
  document.getElementById("stName").textContent="—";
  refreshButtons();
}

let writing=false;
async function writeLocation(lat,lon,alt){
  if(!locChar) return;
  const text=buildLocation(lat,lon,alt);
  if(writing) return;             // drop if a write is still in flight (avoid GATT-busy)
  writing=true;
  try{
    const bytes=enc.encode(text);
    const pr=locChar.properties||{};
    if(pr.writeWithoutResponse && locChar.writeValueWithoutResponse) await locChar.writeValueWithoutResponse(bytes);
    else await locChar.writeValue(bytes);
    log("tx","loc → "+text.replace(/\r\n/g," "));
  }catch(e){ log("er","write failed: "+e.message); }
  finally{ writing=false; }
}

/* ---------- Map ---------- */
const MONTE_CARLO=[43.7384,7.4246];
const map=L.map("map").setView(MONTE_CARLO,13);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{
  maxZoom:19, attribution:"© OpenStreetMap contributors"}).addTo(map);

// Position markers: user's real location (green) and the device's reported location (amber).
let geoMarker=null, devMarker=null;
function showGeolocation(){
  if(!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(pos=>{
    const ll=[pos.coords.latitude,pos.coords.longitude];
    if(!geoMarker) geoMarker=L.circleMarker(ll,{radius:7,color:"#22c55e",weight:2,fillColor:"#22c55e",fillOpacity:.9}).addTo(map).bindTooltip("You are here");
    else geoMarker.setLatLng(ll);
    map.setView(ll,14);
    log("sys","Your location: "+ll[0].toFixed(5)+", "+ll[1].toFixed(5));
  }, err=>log("sys","Geolocation unavailable ("+err.message+") — default Monte Carlo."),
     {enableHighAccuracy:false,timeout:8000,maximumAge:60000});
}
showGeolocation();
// Parse a position the device sends back — NMEA GGA/RMC or a plain "lat,lon".
function parsePosition(text){
  const m=text.match(/\$G[NP](?:GGA|RMC),[^*]*?(\d{2,3})(\d{2}\.\d+),([NS]),(\d{2,3})(\d{2}\.\d+),([EW])/);
  if(m){ let lat=(+m[1])+(+m[2])/60; if(m[3]==="S")lat=-lat; let lon=(+m[4])+(+m[5])/60; if(m[6]==="W")lon=-lon; return [lat,lon]; }
  const f=text.match(/(-?\d{1,3}(?:\.\d+)?)[,;\s]+(-?\d{1,3}(?:\.\d+)?)/);
  if(f){ const a=+f[1],b=+f[2]; if(Math.abs(a)<=90&&Math.abs(b)<=180&&(a!==0||b!==0)) return [a,b]; }
  return null;
}
function onKKNotify(ev){
  const dv=ev.target.value;
  const b=new Uint8Array(dv.buffer,dv.byteOffset,dv.byteLength);
  const hex=[...b].map(x=>x.toString(16).padStart(2,"0")).join(" ");
  log("rx","dev ← "+JSON.stringify(dec.decode(dv))+"  ["+hex+"]");
  onDeviceLoc(ev);
}
function onDeviceLoc(ev){
  const pos=parsePosition(dec.decode(ev.target.value));
  if(!pos) return;
  if(!devMarker){ devMarker=L.circleMarker(pos,{radius:7,color:"#f0a92b",weight:2,fillColor:"#f0a92b",fillOpacity:.9}).addTo(map).bindTooltip("Device position");
    log("rx","device position ← "+pos[0].toFixed(6)+", "+pos[1].toFixed(6)); }
  else devMarker.setLatLng(pos);
}

let clickMode="point";
let point=null, pointMarker=null;         // single injection point
let waypoints=[], trackLine=null, wpMarkers=[], moveMarker=null;

function placePoint(lat,lon){
  point=[lat,lon];
  const ll=L.latLng(lat,lon);
  if(!pointMarker){
    pointMarker=L.marker(ll,{draggable:true}).addTo(map);
    pointMarker.on("drag",e=>{const p=e.target.getLatLng();point=[p.lat,p.lng];updatePointReadout();});
  } else pointMarker.setLatLng(ll);
  updatePointReadout();
}
function setPoint(latlng){ placePoint(latlng.lat,latlng.lng); }
function updatePointReadout(){
  const a=document.getElementById("ptLat"), b=document.getElementById("ptLon");
  if(document.activeElement!==a) a.value=point?point[0].toFixed(6):"";
  if(document.activeElement!==b) b.value=point?point[1].toFixed(6):"";
}
// Type coordinates directly into the Lat/Lon fields.
["ptLat","ptLon"].forEach(id=>{
  const el=document.getElementById(id);
  el.addEventListener("input",()=>{
    const la=parseFloat(document.getElementById("ptLat").value);
    const lo=parseFloat(document.getElementById("ptLon").value);
    if(Number.isFinite(la)&&Number.isFinite(lo)&&Math.abs(la)<=90&&Math.abs(lo)<=180) placePoint(la,lo);
  });
  el.addEventListener("change",()=>{ if(point) map.panTo(L.latLng(point[0],point[1])); });
});
function addWaypoint(latlng){
  waypoints.push([latlng.lat,latlng.lng]);
  const m=L.circleMarker(latlng,{radius:5,color:"#4f8cff",fillColor:"#8ab4ff",fillOpacity:1}).addTo(map);
  wpMarkers.push(m);
  if(!trackLine){ trackLine=L.polyline(waypoints,{color:"#4f8cff",weight:3}).addTo(map); }
  else trackLine.setLatLngs(waypoints);
  updateWp();
  refreshButtons();
}
map.on("click",e=>{ if(clickMode==="point") setPoint(e.latlng); else addWaypoint(e.latlng); });

/* ---------- Address search (offline build) ---------- */
const q=document.getElementById("q"), resultsEl=document.getElementById("results");
const esc=s=>s.replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
async function geocode(){
  const query=q.value.trim(); if(!query) return;
  resultsEl.className="show";
  resultsEl.innerHTML='<div class="empty">Offline clone: address search is unavailable. Enter coordinates directly.</div>';
}
function pick(lat,lon,name){
  resultsEl.className=""; q.value=name.split(", ").slice(0,3).join(", ");
  map.flyTo([lat,lon],16,{duration:.8});
  if(clickMode==="point") setPoint({lat,lng:lon});
  log("sys","Jumped to "+name.split(", ")[0]);
}
document.getElementById("btnGo").onclick=geocode;
q.addEventListener("keydown",e=>{ if(e.key==="Enter"){e.preventDefault();geocode();}
  else if(e.key==="Escape"){resultsEl.className="";} });
document.addEventListener("click",e=>{ if(!document.getElementById("searchbar").contains(e.target)) resultsEl.className=""; });

document.querySelectorAll("#clickMode button").forEach(b=>{
  b.onclick=()=>{ clickMode=b.dataset.m;
    document.querySelectorAll("#clickMode button").forEach(x=>x.classList.toggle("sel",x===b)); };
});

/* ---------- Single point: inject / stream ---------- */
document.getElementById("btnInject").onclick=()=>{
  if(!point){ log("er","Place a point on the map first (Point mode)."); return; }
  writeLocation(point[0],point[1],+document.getElementById("alt").value);
};
let streamTimer=null;
function stopStream(){ if(streamTimer){clearInterval(streamTimer);streamTimer=null;}
  document.getElementById("btnStream").classList.remove("on");
  refreshStreamLabel(); }
document.getElementById("btnStream").onclick=()=>{
  if(streamTimer){ stopStream(); return; }
  if(!point){ log("er","Place a point first."); return; }
  const ms=Math.max(200,(+document.getElementById("interval").value||1)*1000);
  streamTimer=setInterval(()=>writeLocation(point[0],point[1],+document.getElementById("alt").value),ms);
  const b=document.getElementById("btnStream"); b.classList.add("on"); refreshStreamLabel();
  log("sys","Streaming current point every "+(ms/1000)+"s.");
};

/* ---------- Track playback ---------- */
function haversine(a,b){
  const R=6371000,r=Math.PI/180;
  const dLat=(b[0]-a[0])*r,dLon=(b[1]-a[1])*r;
  const s=Math.sin(dLat/2)**2+Math.cos(a[0]*r)*Math.cos(b[0]*r)*Math.sin(dLon/2)**2;
  return 2*R*Math.asin(Math.sqrt(s));
}
function interp(a,b,f){ return [a[0]+(b[0]-a[0])*f, a[1]+(b[1]-a[1])*f]; }
let playing=false;
function stopTrack(){ playing=false;
  document.getElementById("btnStop").disabled=true;
  document.getElementById("btnPlay").disabled=!(locChar&&waypoints.length>=2); }
document.getElementById("btnStop").onclick=stopTrack;
document.getElementById("btnClear").onclick=()=>{
  stopTrack(); waypoints=[]; wpMarkers.forEach(m=>map.removeLayer(m)); wpMarkers=[];
  if(trackLine){map.removeLayer(trackLine);trackLine=null;}
  if(moveMarker){map.removeLayer(moveMarker);moveMarker=null;}
  updateWp(); refreshButtons();
};
document.getElementById("btnClearLog").onclick=()=>logEl.textContent="";
document.getElementById("btnPlay").onclick=async()=>{
  if(waypoints.length<2){ log("er","Add at least 2 waypoints (Add waypoints mode)."); return; }
  const segs=[]; let total=0;
  for(let i=0;i<waypoints.length-1;i++){const d=haversine(waypoints[i],waypoints[i+1]);segs.push(d);total+=d;}
  function at(dist){ let d=dist;
    for(let i=0;i<segs.length;i++){ if(d<=segs[i]||i===segs.length-1){const f=segs[i]>0?Math.min(d/segs[i],1):0;return interp(waypoints[i],waypoints[i+1],f);} d-=segs[i]; }
    return waypoints[waypoints.length-1];
  }
  playing=true;
  document.getElementById("btnStop").disabled=false;
  document.getElementById("btnPlay").disabled=true;
  const loop=document.getElementById("loop").checked;
  let travelled=0;
  if(!moveMarker) moveMarker=L.marker(waypoints[0]).addTo(map);
  log("sys",`Playing track: ${total.toFixed(0)} m at ${document.getElementById("speed").value} m/s.`);
  while(playing){
    const interval=Math.max(0.2,+document.getElementById("interval").value||1);
    const speed=Math.max(0,+document.getElementById("speed").value||0);
    const p=at(travelled);
    moveMarker.setLatLng(p);
    await writeLocation(p[0],p[1],+document.getElementById("alt").value);
    await new Promise(r=>setTimeout(r,interval*1000));
    travelled+=speed*interval;
    if(travelled>=total){
      if(loop){ travelled=0; }
      else { log("sys","Track finished."); break; }
    }
  }
  stopTrack();
};

/* ---------- Manual modal ---------- */
const _modal=document.getElementById("manualModal");
document.getElementById("btnManual").onclick=()=>_modal.classList.add("show");
document.getElementById("btnManualClose").onclick=()=>_modal.classList.remove("show");
_modal.addEventListener("click",e=>{ if(e.target===_modal) _modal.classList.remove("show"); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") _modal.classList.remove("show"); });

/* ---------- Wiring + language ---------- */
document.getElementById("btnConnect").onclick=connect;
document.getElementById("btnDisconnect").onclick=disconnect;
document.querySelectorAll("#langSel button").forEach(b=>b.onclick=()=>applyLang(b.dataset.l));

let _saved=null; try{ _saved=localStorage.getItem("hhj_lang"); }catch(e){}
const _nav=(navigator.language||"en").toLowerCase();
const _auto=_nav.startsWith("zh")?"zh":_nav.startsWith("ja")?"ja":"en";
applyLang(_saved||_auto);

if(!navigator.bluetooth) log("er","This browser has no Web Bluetooth. Use Chrome or Edge.");
else log("sys","Ready. Click ‘Connect’ and pick your gadget — HHJ (‘AAAAA’ / ‘br29’) or KKlbs (‘KKlbs…’). Device type is auto-detected.");
