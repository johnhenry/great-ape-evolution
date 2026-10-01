(() => {
'use strict';
const taxa = window.TAXA || [];
const sources = window.SOURCES || [];
const $ = id => document.getElementById(id);
const scene=$('scene'), svg=$('tree'), layer=$('billboards');
const NS='http://www.w3.org/2000/svg';
const colors={pongine:'#a06535',gorillin:'#627b3e',panin:'#416f8b',hominin:'#934958'};
const groupNames={pongine:'Orangutan relatives',gorillin:'Gorilla relatives',panin:'Pan relatives',hominin:'Human relatives'};
const state={angle:0,spread:.50,auto:false,view:'depth',scale:'expanded',selected:'sapiens',visibleGroups:new Set(Object.keys(colors)),drag:null,selectionCount:0};
const angles={ankarapithecus:-2.8,sivapithecus:-2.48,gigantopithecus:-2.76,pongo:-2.5,chororapithecus:-1.48,gorilla:-1.25,'early-pan':-.53,chimpanzee:-.35,bonobo:.35,sahelanthropus:.85,orrorin:1.1,ardipithecus:1.3,anamensis:1.5,afarensis:1.65,africanus:1.38,paranthropus:1.15,habilis:1.85,erectus:2.25,heidelbergensis:1.65,neanderthalensis:1.1,denisovan:2.45,sapiens:1.75};
let width=1000,height=790,dirty=true,lastFrame=0,lastGesture=null;
const elements=new Map();
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>n===0?'present':n>=1?`${Number(n.toFixed(2))} Ma`:`${Math.round(n*1000)} ka`;
function dateText(t){if(t.status==='hypothetical')return 'Schematic · no dated taxon';return t.status==='living'?(t.id==='sapiens'?'~300 ka–present':'Living today'):t.startMa===t.endMa?`~${fmt(t.startMa)}`:`~${fmt(t.startMa)}–${fmt(t.endMa)}`;}
function fraction(ma){ma=Math.max(0,Math.min(16,ma));if(state.scale==='linear')return (16-ma)/16;if(ma>=8)return (16-ma)/8*.28;if(ma>=2)return .28+(8-ma)/6*.34;return .62+(2-ma)/2*.38;}
// All branches and billboards share the same perspective camera. Positive z faces the viewer.
function axisX(ma){return 50+fraction(ma)*(width*.79-50);}
function point(ma,theta){
  const t=fraction(ma),radius=height*.31*state.spread,r=t*radius,a=theta+state.angle;
  const z=Math.sin(a)*r,y=Math.cos(a)*r,focal=height*1.15,scale=focal/(focal-z);
  return {x:width*.5+(axisX(ma)-width*.5)*scale,y:height*.52+y*scale,z,t,scale,depth:radius?z/radius:0};
}
function svgEl(tag,attrs,parent=svg){const el=document.createElementNS(NS,tag);for(const[k,v]of Object.entries(attrs))el.setAttribute(k,v);parent.appendChild(el);return el;}
function pathBetween(ma1,theta1,ma2,theta2,attrs){const points=[];for(let i=0;i<=28;i++){const q=i/28,s=q*q*(3-2*q),p=point(ma1+(ma2-ma1)*q,theta1+(theta2-theta1)*s);points.push(`${i?'L':'M'}${p.x.toFixed(1)},${p.y.toFixed(1)}`);}return svgEl('path',{d:points.join(' '),fill:'none',...attrs});}
function figure(t,detailed=false){const alt=detailed?(t.status==='hypothetical'?'Speculative cartoon of hypothetical early Pan, inspired by living chimpanzees and bonobos; anatomy unknown':`${t.name} ${t.illustrationType==='cartoon'?'stylized cartoon':'interpretive'} reconstruction walking to the right`):'';return `<img src="${esc(t.image)}?v=20261001-final" alt="${esc(alt)}" draggable="false">`;}
function speculation(t){return t.status==='hypothetical'?'<span class="speculative-caption">Speculative cartoon</span>':'';}
for(const t of taxa){const b=document.createElement('button');b.type='button';b.className=`taxon ${t.status}`;b.dataset.taxon=t.id;b.setAttribute('aria-label',`${t.name}, ${dateText(t)}. ${t.status==='hypothetical'?'Speculative cartoon. ':''}${t.placement==='uncertain'?'Uncertain placement. ':''}Open field notes.`);b.setAttribute('aria-pressed','false');b.innerHTML=`${figure(t)}<span class="taxon-name">${esc(t.shortName||t.name)}</span>${speculation(t)}<span class="taxon-date"><i class="status-icon"></i>${esc(t.status==='hypothetical'?'Undated · hypothetical':dateText(t))}</span>`;layer.appendChild(b);elements.set(t.id,b);}
$('taxon-select').innerHTML=taxa.map(t=>`<option value="${esc(t.id)}">${esc(t.name)}</option>`).join('');
$('sources-list').innerHTML=`<ol>${sources.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a></li>`).join('')}</ol>`;
function showDetail(){const t=taxa.find(t=>t.id===state.selected)||taxa[0];if(!t)return;state.selected=t.id;const refs=(t.sourceIds||[]).map(id=>sources.find(s=>s.id===id)).filter(Boolean);$('detail-content').innerHTML=`<div class="detail-figure">${figure(t,true)}</div><p class="detail-tag">${esc(groupNames[t.group])} · ${t.status==='living'?'Living':t.status==='hypothetical'?'Hypothetical · speculative cartoon':'Extinct'}</p><h2 id="detail-name">${esc(t.name)}</h2><div class="detail-facts"><div class="fact"><span>${t.status==='hypothetical'?'Timeline marker':t.status==='living'?'Time':'Approximate fossil range'}</span>${esc(dateText(t))}</div><div class="fact"><span>Where</span>${esc(t.location)}</div></div><p class="detail-copy">${esc(t.summary)}</p><div class="note"><h3>${t.placement==='uncertain'?'Uncertain placement':'What the tree can tell us'}</h3><p>${esc(t.uncertainty)}</p></div><div class="note"><h3>${t.status==='hypothetical'?'About this extrapolation':'About this reconstruction'}</h3><p>${esc(t.reconstruction)}</p></div><div class="detail-sources">${refs.length?'Sources':''}${refs.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>`).join('')}</div>`;$('taxon-select').value=t.id;for(const[id,b]of elements)b.setAttribute('aria-pressed',String(id===t.id));}
function showLineage(){
  const selected=taxa.find(t=>t.id===state.selected),lineage=window.LINEAGES?.[state.selected];
  if(!selected||!lineage)return;
  const focused=document.activeElement?.dataset.lineageTaxon;
  $('lineage-name').textContent=selected.name;
  $('lineage-note').textContent=lineage.note;
  $('lineage-track').innerHTML=lineage.taxa.map(id=>{
    const t=taxa.find(t=>t.id===id),current=id===selected.id;
    return `<li class="lineage-step ${current?'current':''}"><button type="button" data-lineage-taxon="${esc(id)}" aria-label="${esc(t.name)}. ${t.status==='hypothetical'?'Speculative cartoon; anatomy unknown. ':''}${current?'Selected entry':'Explore this earlier relative'}." aria-pressed="${current}"><span class="lineage-figure">${figure(t)}</span><span class="lineage-step-name">${esc(t.shortName||t.name)}</span>${speculation(t)}<span class="lineage-step-date">${esc(dateText(t))}</span><span class="lineage-step-role">${current?(t.status==='hypothetical'?'Selected marker':'Selected species'):t.status==='hypothetical'?'Evidence gap':'Earlier relative · uncertain link'}</span></button></li>`;
  }).join('');
  if(focused)$('lineage-track').querySelector(`[data-lineage-taxon="${focused}"]`)?.focus({preventScroll:true});
  syncLineageScroll();
}
function syncLineageScroll(){const box=document.querySelector('.lineage-scroll'),max=box.scrollWidth-box.clientWidth;$('lineage-scroll-hint').hidden=max<=1;box.scrollLeft=max;}
function select(id){if(!elements.has(id))return;state.selected=id;state.visibleGroups.add(taxa.find(t=>t.id===id).group);syncLineageToggles();state.selectionCount++;showDetail();showLineage();dirty=true;if(innerWidth<=1250)$('lineage').scrollIntoView({block:'start',behavior:'instant'});}
function syncLineageToggles(){for(const button of document.querySelectorAll('[data-lineage-toggle]'))button.setAttribute('aria-pressed',String(state.visibleGroups.has(button.dataset.lineageToggle)));}
for(const button of document.querySelectorAll('[data-lineage-toggle]'))button.addEventListener('click',()=>{const group=button.dataset.lineageToggle;if(state.visibleGroups.has(group))state.visibleGroups.delete(group);else state.visibleGroups.add(group);syncLineageToggles();dirty=true;});
function render(){dirty=false;$('empty-tree').hidden=state.visibleGroups.size>0;svg.replaceChildren();$('timeline').replaceChildren();svg.setAttribute('viewBox',`0 0 ${width} ${height}`);
// The reference timeline remains fixed; perspective only changes the projected tree.
const root=point(16,0);svgEl('line',{x1:root.x,y1:root.y,x2:axisX(0),y2:root.y,stroke:'#c8d1c2','stroke-width':1,'stroke-dasharray':'2 7'});
svgEl('line',{x1:50,y1:height-58,x2:axisX(0),y2:height-58,stroke:'#bdc9b8','stroke-width':1});
const ticks=state.scale==='linear'?[16,12,8,4,0]:[16,12,8,4,2,1,0];for(const ma of ticks){const tick=document.createElement('span');tick.className='tick';tick.style.left=`${axisX(ma)}px`;tick.textContent=ma?`${ma} Ma`:'Present';$('timeline').appendChild(tick);}const caption=document.createElement('span');caption.className='axis-caption';caption.textContent=`TIME MOVES LEFT TO RIGHT · Ma = million years ago · ka = thousand years ago${state.scale==='expanded'?' · Nonlinear scale':''}`;$('timeline').appendChild(caption);
const branchTheta=(a,b,ma)=>{const q=Math.max(0,Math.min(1,(a[0]-ma)/(a[0]-b[0])));return a[1]+(b[1]-a[1])*q*q*(3-2*q);};
const segments={pongine:[[16,0],[0,-2.5]],gorillin:[[9,-.6],[0,-1.25]],panin:[[6.5,.5],[2,0]],hominin:[[6.5,.5],[0,1.75]],shared:[[9,-.6],[6.5,.5]]};
const branches=[{a:[16,0],b:[0,-2.5],g:'pongine'},{a:[16,0],b:[9,-.6],g:null},{a:[9,-.6],b:[0,-1.25],g:'gorillin'},{a:[9,-.6],b:[6.5,.5],g:null},{a:[6.5,.5],b:[2,0],g:'panin'},{a:[2,0],b:[0,-.35],g:'panin'},{a:[2,0],b:[0,.35],g:'panin'},{a:[6.5,.5],b:[0,1.75],g:'hominin'}];
const archaicStart=[.7,branchTheta(...segments.hominin,.7)],archaicSplit=[.4,1.82];
branches.push({a:archaicStart,b:archaicSplit,g:'hominin'},{a:archaicSplit,b:[.12,angles.neanderthalensis],g:'hominin'},{a:archaicSplit,b:[.15,angles.denisovan],g:'hominin'});
branches.sort((a,b)=>point(a.b[0],a.b[1]).z-point(b.b[0],b.b[1]).z);for(const b of branches){if(b.g?!state.visibleGroups.has(b.g):!(b.b[0]===9?['gorillin','panin','hominin']:['panin','hominin']).some(g=>state.visibleGroups.has(g)))continue;const p=point(b.b[0],b.b[1]);pathBetween(...b.a,...b.b,{'data-lineage-group':b.g||'shared',stroke:b.g?colors[b.g]:'#8c9c87','stroke-width':b.g?2.1:1.7,opacity:.4+(p.depth+1)*.28});}
const cards=[];
for(const t of taxa){const b=elements.get(t.id);b.hidden=!state.visibleGroups.has(t.group);if(b.hidden)continue;const p=point(t.anchorMa??4,angles[t.id]??1.7);const size=state.view==='depth'?p.scale:1,cardW=(b.offsetWidth||138)*size,cardH=(b.offsetHeight||123)*size;const extant=t.status==='living';if(!extant){let attachMa=t.id==='gigantopithecus'?11:Math.min(15.8,(t.startMa??4)+Math.max(.3,(t.startMa??4)*.13));let segment=segments[t.group];if(t.id==='sahelanthropus'||t.id==='orrorin'){attachMa=8.1;segment=segments.shared;}attachMa=Math.min(attachMa,segment[0][0]);const theta=branchTheta(...segment,attachMa);if(!['neanderthalensis','denisovan'].includes(t.id))pathBetween(attachMa,theta,t.anchorMa??4,angles[t.id],{'data-lineage-group':t.group,stroke:colors[t.group],'stroke-width':1.4,'stroke-dasharray':'4 5',opacity:.63});}
// Ranges are time intervals, not branches asserting ancestry.
if(!extant&&t.status!=='hypothetical'){const start=point(t.startMa,angles[t.id]),end=point(t.endMa,angles[t.id]);svgEl('path',{'data-lineage-group':t.group,d:`M ${start.x} ${start.y} L ${end.x} ${end.y}`,stroke:colors[t.group],'stroke-width':4,opacity:.13,'stroke-linecap':'round'});}
cards.push({t,b,p,size,w:cardW,h:cardH,x:p.x-cardW/2,y:p.y-cardH-10,desired:p.y-cardH-10});}
// Optional reading layout separates cards without moving their underlying 3D nodes.
if(state.view==='spread'){
for(const c of cards){c.x=Math.max(4,Math.min(width-c.w-4,c.x));c.y=Math.max(38,Math.min(height-c.h-78,c.y));}
cards.sort((a,b)=>a.t.anchorMa-b.t.anchorMa||a.desired-b.desired);
const placed=[];let needsGrid=false;
for(const c of cards){const targetX=c.x,targetY=c.y;let best=null;let score=Infinity;
const candidates=[{x:targetX,y:targetY}];
for(let y=38;y<=height-c.h-78;y+=22)for(let x=6;x<=width-c.w-6;x+=28)candidates.push({x,y});
for(const q of candidates){if(placed.some(p=>q.x<p.x+p.w+7&&q.x+c.w+7>p.x&&q.y<p.y+p.h+7&&q.y+c.h+7>p.y))continue;const cost=(q.x-targetX)**2*2+(q.y-targetY)**2;if(cost<score){score=cost;best=q;}}
if(best){c.x=best.x;c.y=best.y;}else{needsGrid=true;}placed.push(c);}
if(needsGrid){
const cw=Math.max(...cards.map(c=>c.w)),ch=Math.max(...cards.map(c=>c.h));
const cols=Math.floor((width-12)/(cw+7)),rows=Math.floor((height-108)/(ch+7));const slots=[];
for(let row=0;row<rows;row++)for(let col=0;col<cols;col++)slots.push({x:6+col*(width-cw-12)/(cols-1),y:38+row*(height-ch-116)/(rows-1)});
for(const c of cards){const tx=c.p.x-c.w/2,ty=c.desired;slots.sort((a,b)=>(a.x-tx)**2*2+(a.y-ty)**2-((b.x-tx)**2*2+(b.y-ty)**2));const slot=slots.shift();if(slot){c.x=slot.x;c.y=slot.y;}}
}
}
for(const c of cards){const {t,b,p}=c;svgEl('line',{'data-lineage-group':t.group,x1:p.x,y1:p.y,x2:c.x+c.w/2,y2:c.y+c.h-7,stroke:colors[t.group],'stroke-width':.7,opacity:.4});svgEl('circle',{'data-lineage-group':t.group,cx:p.x,cy:p.y,r:state.selected===t.id?4.8:3.2,fill:t.status==='living'?colors[t.group]:'#f7f8f3',stroke:colors[t.group],'stroke-width':1.5});b.style.transform=`translate(${c.x.toFixed(1)}px, ${c.y.toFixed(1)}px) scale(${c.size.toFixed(4)})`;b.style.zIndex=String(Math.round(1000+p.z));b.style.opacity=String(state.view==='depth'?.58+(p.depth+1)*.21:1);b.dataset.depth=p.depth.toFixed(4);b.dataset.scale=c.size.toFixed(4);b.dataset.nodeX=p.x.toFixed(2);b.dataset.nodeY=p.y.toFixed(2);}
svgEl('circle',{cx:root.x,cy:root.y,r:4,fill:'#203830'});$('angle-display').textContent=`${Math.round(((state.angle*180/Math.PI)%360+360)%360)%360}°`;syncPan();}
function rotate(delta){state.angle+=delta;dirty=true;}
function setAuto(value){state.auto=value;$('auto-rotate').setAttribute('aria-pressed',String(value));$('auto-rotate').textContent=value?'Pause rotation':'Auto-rotate';}
$('rotate-left').addEventListener('click',()=>rotate(-Math.PI/12));$('rotate-right').addEventListener('click',()=>rotate(Math.PI/12));$('auto-rotate').addEventListener('click',()=>setAuto(!state.auto));$('spread').addEventListener('input',e=>{state.spread=Number(e.target.value)/100;$('spread-value').textContent=`${e.target.value}%`;dirty=true;});$('time-scale').addEventListener('change',e=>{state.scale=e.target.value;dirty=true;});$('taxon-select').addEventListener('change',e=>select(e.target.value));$('view-mode').addEventListener('change',e=>{state.view=e.target.value;scene.dataset.view=state.view;dirty=true;});$('lineage-track').addEventListener('click',e=>{const id=e.target.closest('[data-lineage-taxon]')?.dataset.lineageTaxon;if(id)select(id);});
scene.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0||state.drag)return;lastGesture=null;state.drag={id:e.pointerId,startX:e.clientX,lastX:e.clientX,lastY:e.clientY,base:state.angle,total:0,target:e.target.closest('[data-taxon]')?.dataset.taxon||null,moved:false};scene.setPointerCapture(e.pointerId);});
scene.addEventListener('pointermove',e=>{const d=state.drag;if(!d||e.pointerId!==d.id)return;const events=e.getCoalescedEvents?.()||[];for(const p of events.length?events:[e]){d.total+=Math.hypot(p.clientX-d.lastX,p.clientY-d.lastY);d.lastX=p.clientX;d.lastY=p.clientY;}if(d.total>6){d.moved=true;scene.classList.add('dragging');state.angle=d.base+(e.clientX-d.startX)*.008;dirty=true;}});
function finish(e,cancelled=false){const d=state.drag;if(!d||e.pointerId!==d.id)return;d.total+=Math.hypot(e.clientX-d.lastX,e.clientY-d.lastY);lastGesture={target:d.target,suppressed:cancelled||d.moved||d.total>6,time:performance.now()};state.drag=null;scene.classList.remove('dragging');if(scene.hasPointerCapture(e.pointerId))scene.releasePointerCapture(e.pointerId);}
scene.addEventListener('pointerup',e=>finish(e));scene.addEventListener('pointercancel',e=>finish(e,true));scene.addEventListener('lostpointercapture',e=>{if(state.drag?.id===e.pointerId)finish(e,true);});
// Exactly one selection path: native click, including Enter/Space/assistive activation.
scene.addEventListener('click',e=>{let id;if(e.detail===0){id=e.target.closest('[data-taxon]')?.dataset.taxon;}else if(lastGesture&&performance.now()-lastGesture.time<1000){const g=lastGesture;lastGesture=null;if(g.suppressed)return;id=g.target;}else{id=e.target.closest('[data-taxon]')?.dataset.taxon;}if(id)select(id);});
scene.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();rotate((e.key==='ArrowLeft'?-1:1)*Math.PI/12);}});
scene.addEventListener('dragstart',e=>e.preventDefault());
const scroller=document.querySelector('.scene-scroll');const pan=$('time-pan');function syncPan(){const max=scroller.scrollWidth-scroller.clientWidth;pan.closest('.pan-control').hidden=max<=1;pan.value=max?String(Math.round(scroller.scrollLeft/max*100)):'0';}pan.addEventListener('input',()=>{scroller.scrollLeft=(scroller.scrollWidth-scroller.clientWidth)*Number(pan.value)/100;});scroller.addEventListener('scroll',syncPan,{passive:true});new ResizeObserver(syncPan).observe(scroller);
new ResizeObserver(entries=>{width=entries[0].contentRect.width;height=entries[0].contentRect.height;dirty=true;}).observe(scene);
new ResizeObserver(syncLineageScroll).observe(document.querySelector('.lineage-scroll'));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');reduced.addEventListener('change',()=>{if(reduced.matches)setAuto(false);});
document.addEventListener('visibilitychange',()=>{lastFrame=0;});
function frame(now){const dt=lastFrame?Math.min(50,now-lastFrame):0;lastFrame=now;if(state.auto&&!state.drag&&!document.hidden){rotate(dt*.00011);}if(dirty)render();requestAnimationFrame(frame);}scene.dataset.view=state.view;showDetail();showLineage();requestAnimationFrame(frame);
// Small public interface for reproducible interaction verification and supported browser agents.
window.apeExplorer={getState:()=>({angle:state.angle,spread:state.spread,auto:state.auto,view:state.view,scale:state.scale,visibleGroups:[...state.visibleGroups],selected:state.selected,dragging:!!state.drag,selectionCount:state.selectionCount}),selectTaxon:select};
if(document.modelContext?.registerTool){try{Promise.resolve(document.modelContext.registerTool({name:'select_ape_taxon',title:'Explore an ape relative',description:'Select a taxon in the evolutionary tree and display its evidence and reconstruction notes.',inputSchema:{type:'object',properties:{taxonId:{type:'string',enum:taxa.map(t=>t.id)}},required:['taxonId'],additionalProperties:false},annotations:{readOnlyHint:false,untrustedContentHint:false},execute:async input=>{if(!input||typeof input.taxonId!=='string'||!elements.has(input.taxonId))throw new Error('Unknown taxonId');select(input.taxonId);return{selected:state.selected};}})).catch(()=>{});}catch{}}
})();
