import {gunzipSync} from 'zlib';
import fs from 'fs';import {geoConicConformal,geoPath} from 'd3-geo';
const rd=n=>JSON.parse(gunzipSync(fs.readFileSync('geo/'+n+'.json.gz')));
const p=geoConicConformal().parallels([40,56]).rotate([-14,0]).center([0,48]).scale(6371).translate([0,0]).clipExtent([[-3600,-3300],[3600,3300]]).precision(1);
const path=geoPath(p).digits(1);
const out={c:[],riv:[],lakes:'',pts:{}};
for(const f of rd('ukr').features){const d=path(f);if(d)out.c.push({a:f.properties.ADM0_A3,m:f.properties.MAPCOLOR7,d,e:lo(d)});}
function lo(d){return d.split('M').filter(Boolean).map(r=>{const z=r.endsWith('Z');const o=[];let l='';for(const q of r.replace('Z','').split('L')){const k=q.split(',').map(v=>(Math.round(v/.9)*.9).toFixed(1)).join(',');if(k!=l){o.push(k);l=k}}return o.length<4?'':'M'+o.join('L')+(z?'Z':'')}).join('')}
const inb=f=>{const b=path.bounds(f);return b[1][0]>-2600&&b[0][0]<2900&&b[1][1]>-2300&&b[0][1]<2300};
for(const n of ['ne_10m_rivers_lake_centerlines','ne_10m_rivers_europe'])for(const f of rd(n).features){if(!f.geometry||!inb(f))continue;const d=path(f);if(d)out.riv.push({r:f.properties.scalerank,n:f.properties.name,d});}
for(const f of rd('ne_10m_lakes').features){if(!f.geometry||f.properties.scalerank>6||!inb(f))continue;out.lakes+=path(f)||'';}
const P={botosani:[26.669,47.749],bucuresti:[26.103,44.427],sighisoara:[24.792,46.219],snagov:[26.18,44.70],hobita:[22.915,45.045],paris:[2.352,48.857],eastwell:[.874,51.189],sinaia:[25.551,45.350],scornicesti:[24.553,44.570],targoviste:[25.457,44.925],borzesti:[26.80,46.25],suceava:[26.256,47.651],floci:[27.83,44.72],turda:[23.84,46.55],brancoveni:[24.30,44.32],istanbul:[28.97,41.01],silisteni:[28.03,46.55],dmitrovsk:[35.14,52.505],sigmaringen:[9.216,48.087],aubonne:[6.391,46.495],cannes:[7.017,43.553],craiova:[23.80,44.32],stefanesti:[24.95,44.87],horea:[22.95,46.47],albaiulia:[23.57,46.07],vladimiri:[23.50,44.81],palermo:[13.36,38.12],bintinti:[23.28,45.915],banesti:[25.77,45.10],benesti:[23.90,44.62],sibiu:[24.15,45.80],nurnberg:[11.08,49.45],vidra:[22.783,46.383],baiadecris:[22.713,46.173],vadeni:[23.27,45.02],muncelu:[27.02,45.96],barlad:[27.67,46.23],heidelberg:[8.69,49.41],onesti:[26.75,46.26],munchen:[11.58,48.14],viena:[16.37,48.21],valcea:[24.37,45.105],arges:[24.67,45.14],sacaresti:[26.93,47.27],iasi:[27.59,47.16],simleu:[22.80,47.23],sighet:[23.89,47.93],chisinau:[28.86,47.01],bruxelles:[4.35,50.85]};
const L={'ROMÂNIA':[23.9,46.5],'BULGARIA':[25.2,42.75],'UNGARIA':[19.3,47.05],'UCRAINA':[30.8,49.2],'R. MOLDOVA':[28.7,47.25],'SERBIA':[20.8,44.0],'POLONIA':[19.3,52.1],'GERMANIA':[10.3,51.0],'FRANȚA':[2.6,46.8],'ITALIA':[12.3,43.2],'AUSTRIA':[14.4,47.5],'CEHIA':[15.4,49.8],'SPANIA':[-3.5,40.2],'ANGLIA':[-1.4,52.6],'TURCIA':[32,39.3],'GRECIA':[21.9,39.6],'RUSIA':[36.6,54.6],'BELARUS':[28,53.4],'ELVEȚIA':[8.2,46.85],'SLOVACIA':[19.5,48.75]};
const S={'MAREA NEAGRĂ':[31.6,43.4],'MAREA NORDULUI':[3.4,55.4],'CANALUL MÂNECII':[-1.7,50.05]};
const R={'Moldova':[27.1,46.75],'Transilvania':[23.9,46.55],'Muntenia':[26.6,44.95],'Oltenia':[23.75,44.35],'Apuseni':[22.33,46.2],'Banat':[21.6,45.4],'Dobrogea':[28.35,44.4],'Crișana':[21.95,46.75],'Maramureș':[23.9,47.7]};
const M=[[25.0,47.6],[25.35,47.25],[25.75,46.9],[26.05,46.5],[26.3,46.1],[26.45,45.7],[26.05,45.5],[25.35,45.55],[24.85,45.6],[24.4,45.58],[23.75,45.5],[23.2,45.35],[22.6,45.3],[22.75,46.5],[24.6,47.75],[23.4,48.5],[20.1,49.2],[7,45.9],[8,46.4],[9.5,46.5],[10.8,46.9],[12.3,47.1],[13.5,47.3]];
const pr=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,p(v)]));
out.pts=pr(P);out.lab=pr(L);out.sea=pr(S);out.reg=pr(R);out.mt=M.map(m=>p(m));
fs.writeFileSync('map8.js','window.MAP='+JSON.stringify(out));console.log(out.c.length,out.riv.length,fs.statSync('map8.js').size,out.pts);
