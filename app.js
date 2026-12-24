(function(){
'use strict';
var LANG=document.documentElement.lang==='te'?'te':'en';
var S={en:{call:"Reach us for the updated rate",per:"per gram",per10:"per savaran (8 g)",g24:"GOLD 24K",g22:"GOLD 22K",g18:"GOLD 18K",silver:"SILVER",upd:"Last updated: ",none:"Rates will be shown here once updated",star:"* Local market rates may differ by about ₹10 to ₹30 per gram. Please check the rate with your metal source before buying.",bn1:"Indicative rate for understanding only",bn2:"Reach us for the updated rate, subject to market price",y5:"5Y",y10:"10Y",y15:"15Y",all:"All since 2005",yr:"Financial year",pr:"₹ per 10 g",ch:"Change",chartLabel:"Line chart of average yearly gold price in Mumbai, rupees per 10 grams, from ",to:" to ",loc:"en-IN",up:"Up",down:"Down",nochg:"No change",today:"Today",mood:"Market",perg:"per gram",steady:"Steady",src:"Rate source: ",mk:" market",near:"Rates in nearby markets may vary slightly.",towns:{}},
te:{call:"తాజా రేటు కోసం మమ్మల్ని సంప్రదించండి",per:"గ్రాముకు",per10:"సవరకు (8 గ్రా)",g24:"బంగారం 24K",g22:"బంగారం 22K",g18:"బంగారం 18K",silver:"వెండి",upd:"చివరిగా నవీకరించినది: ",none:"నవీకరించిన తర్వాత రేట్లు ఇక్కడ కనిపిస్తాయి",star:"* స్థానిక మార్కెట్ రేటు గ్రాముకు సుమారు ₹10 నుండి ₹30 వరకు తేడా ఉండవచ్చు. లోహం కొనే ముందు మీ సరఫరాదారుతో రేటు సరిచూసుకోండి.",bn1:"సూచనా రేటు, అవగాహన కోసం మాత్రమే",bn2:"తాజా రేటు కోసం మమ్మల్ని సంప్రదించండి, మార్కెట్ ధరను బట్టి మారవచ్చు",y5:"5 సం",y10:"10 సం",y15:"15 సం",all:"2005 నుండి అంతా",yr:"ఆర్థిక సంవత్సరం",pr:"₹ 10 గ్రాములకు",ch:"మార్పు",chartLabel:"ముంబైలో సగటు బంగారం ధర గ్రాఫ్, 10 గ్రాములకు రూపాయలు, ",to:" నుండి ",loc:"te-IN",up:"పెరుగుదల",down:"తగ్గుదల",nochg:"మార్పు లేదు",today:"ఈరోజు",mood:"మార్కెట్",perg:"గ్రాముకు",steady:"స్థిరం",src:"రేటు మూలం: ",mk:" మార్కెట్",near:"సమీప మార్కెట్లలో రేటు కొద్దిగా మారవచ్చు.",towns:{nellore:"నెల్లూరు",vellore:"వెల్లూరు",chennai:"చెన్నై",tirupati:"తిరుపతి",chittoor:"చిత్తూరు"}}}[LANG];
function $(s,r){return (r||document).querySelector(s)}
function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
function fmt(n){return Math.round(n).toLocaleString('en-IN')}
function load(u){return fetch(u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw new Error(u);return r.json()})}

/* ---------- rates ---------- */
function fmtDate(s){
  if(!s)return '';
  var m=/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/.exec(s);if(!m)return s;
  var d=new Date(+m[1],+m[2]-1,+m[3],+(m[4]||0),+(m[5]||0));
  var o={day:'numeric',month:'short',year:'numeric'};if(m[4])Object.assign(o,{hour:'2-digit',minute:'2-digit'});
  return d.toLocaleString(S.loc,o);
}
function hasRates(t){return t&&(t.g24||t.g22)}
function trendText(d){
  if(!d.g24||d.change==null)return '';
  var c=+d.change,a=Math.abs(c),x=c>0?S.up+' ₹ '+a:c<0?S.down+' ₹ '+a:S.nochg;
  var t=S.today+': '+x+(c?' '+S.perg:'');
  if(d.mood){var m=/^stud?y$|^steady$/i.test(d.mood)?S.steady:d.mood;t+=' · '+S.mood+': '+m}
  return t;
}
function renderBanner(r,tr){
  var items=[];
  if(hasRates(r)){
    if(r.g24)items.push(S.g24+'  ₹ '+fmt(r.g24)+' / g *');
    if(r.g22)items.push(S.g22+'  ₹ '+fmt(r.g22)+' / g *');
    if(r.market)items.push((S.towns[String(r.market).toLowerCase()]||r.market)+S.mk);
    if(tr)items.push(tr);
    items.push(S.star);
  }
  items.push(S.bn1,S.bn2);
  var tr=$('#track');tr.textContent='';
  for(var k=0;k<2;k++){var d=el('div');if(k)d.setAttribute('aria-hidden','true');items.forEach(function(t){d.appendChild(el('span',null,t))});tr.appendChild(d)}
}
function renderCards(r){
  var box=$('#cards');box.textContent='';
  [['g24',1],['g22',1]].forEach(function(p){
    var c=el('div','card'),v=r[p[0]];
    c.appendChild(el('span','l',S[p[0]]));
    if(v){c.appendChild(el('span','v','₹ '+fmt(v)+' *'));c.appendChild(el('span','s',S.per))}
    else c.appendChild(el('span','v na',S.call));
    box.appendChild(c);
  });
}
function initRates(d){
  if(d.g24&&!d.g22)d.g22=Math.round(d.g24*22/24);
  $('#upd').textContent=d.updated?S.upd+fmtDate(d.updated):S.none;
  var tr=trendText(d);
  renderBanner(d,tr);renderCards(d);initCalc(d);
  $('#trend').textContent=tr;
  if(d.market){var nm=S.towns[String(d.market).toLowerCase()]||d.market;
    $('#mkt').textContent=S.src+nm+S.mk+'. '+S.near}
}

function initCalc(d){
  var w=$('#cw'),k=$('#ck'),o=$('#cout');if(!w)return;
  function go(){var r=d[k.value],g=parseFloat(w.value);
    if(!r){o.textContent=o.dataset.na;o.style.fontSize='16px';return}
    o.style.fontSize='';o.textContent=g>0?'≈ ₹ '+fmt(g*r)+' *':'–'}
  w.addEventListener('input',go);k.addEventListener('change',go);go();
}
/* ---------- chart ---------- */
var NS='http://www.w3.org/2000/svg';
function se(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
function drawChart(rows){
  var svg=$('#chart');svg.textContent='';
  var W=800,H=320,L=64,R=20,T=24,B=44,max=0;
  rows.forEach(function(r){if(r.price>max)max=r.price});
  var step=25000;if(max<60000)step=10000;if(max<25000)step=5000;
  var top=Math.ceil(max/step)*step;
  function X(i){return rows.length===1?L:L+i*(W-L-R)/(rows.length-1)}
  function Y(v){return H-B-v/top*(H-B-T)}
  for(var v=0;v<=top;v+=step){
    svg.appendChild(se('line',{x1:L,x2:W-R,y1:Y(v),y2:Y(v),stroke:'#E6D9BC'}));
    var t=se('text',{x:L-8,y:Y(v)+4,'text-anchor':'end'});t.textContent=fmt(v);svg.appendChild(t);
  }
  var every=Math.ceil(rows.length/6);
  rows.forEach(function(r,i){
    if(i%every===0||i===rows.length-1){
      var t=se('text',{x:X(i),y:H-B+20,'text-anchor':i===rows.length-1?'end':(i===0?'start':'middle')});t.textContent=r.year;svg.appendChild(t);
    }
  });
  var pts=rows.map(function(r,i){return X(i).toFixed(1)+','+Y(r.price).toFixed(1)}).join(' ');
  svg.appendChild(se('polygon',{points:X(0)+','+(H-B)+' '+pts+' '+X(rows.length-1)+','+(H-B),fill:'#B8892B','fill-opacity':'.16'}));
  svg.appendChild(se('polyline',{points:pts,fill:'none',stroke:'#8A6414','stroke-width':3,'stroke-linejoin':'round'}));
  rows.forEach(function(r,i){var c=se('circle',{cx:X(i),cy:Y(r.price),r:4,fill:'#8A6414'});var tt=se('title',{});tt.textContent=r.year+': ₹ '+fmt(r.price);c.appendChild(tt);svg.appendChild(c)});
  svg.setAttribute('viewBox','0 0 '+W+' '+H);
  svg.setAttribute('aria-label',S.chartLabel+rows[0].year+S.to+rows[rows.length-1].year+': ₹ '+fmt(rows[0].price)+' → ₹ '+fmt(rows[rows.length-1].price));
}
function initHistory(d){
  var all=d.data,btns=$('#range');
  [[5,S.y5],[10,S.y10],[15,S.y15],[0,S.all]].forEach(function(p){
    var b=el('button',null,p[1]);b.type='button';b.dataset.n=p[0];btns.appendChild(b);
    b.addEventListener('click',function(){set(p[0])});
  });
  function set(n){
    Array.prototype.forEach.call(btns.children,function(b){b.setAttribute('aria-pressed',(+b.dataset.n===n)?'true':'false')});
    drawChart(n?all.slice(-n):all);
  }
  set(0);
  var tb=$('#tbl');var h=el('tr');[S.yr,S.pr,S.ch].forEach(function(x){h.appendChild(el('th',null,x))});tb.appendChild(h);
  all.forEach(function(r,i){var tr=el('tr');tr.appendChild(el('td',null,r.year));tr.appendChild(el('td',null,fmt(r.price)));
    tr.appendChild(el('td',null,i?((r.price/all[i-1].price-1)*100>=0?'+':'')+((r.price/all[i-1].price-1)*100).toFixed(1)+'%':'–'));tb.appendChild(tr)});
}

load('rates.json').then(initRates).catch(function(){renderBanner({});$('#upd').textContent=S.none;$('#cards').appendChild(el('div','card')).appendChild(el('span','v na',S.call))});
load('history.json').then(initHistory).catch(function(){var c=$('#chart');if(c)c.parentNode.appendChild(el('p','src','…'))});
/* visitor count: sum of the per-page GoatCounter counters (hidden until > 0) */
try{(function(){var dir=location.pathname.replace(/[^\/]*$/,'');var base='https://chiru-sadana.goatcounter.com/counter/';
function get(p){return fetch(base+encodeURIComponent(p)+'.json').then(function(r){return r.ok?r.json():{count:'0'}}).then(function(d){var n=parseInt(String(d.count).replace(/\D/g,''),10);return isNaN(n)?0:n}).catch(function(){return 0})}
Promise.all([get(dir+'index.html'),get(dir),get(dir+'te.html')]).then(function(v){var n=Math.max(v[0],v[1])+v[2];if(n<1)return;$('#vcn').textContent=n.toLocaleString('en-IN');$('#vc').hidden=false})})()}catch(e){}
})();
