import {gunzipSync} from 'zlib';
// glob: tari simplificate (lon/lat), pentru proiectie dinamica
import fs from 'fs';import {geoArea} from 'd3-geo';
const F=JSON.parse(gunzipSync(fs.readFileSync('geo/ukr.json.gz'))).features,o=[];
const S=.18;
for(const f of F){const g=f.geometry,ps=g.type=='Polygon'?[g.coordinates]:g.coordinates,out=[];
 for(const p of ps){const r=p[0];let a=0;for(let i=0;i<r.length-1;i++)a+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];a=Math.abs(a/2);if(a<.12)continue;
  const q=[];let l=null;for(const c of r){if(!l||Math.hypot(c[0]-l[0],c[1]-l[1])>S){const k=[+c[0].toFixed(2),+c[1].toFixed(2)];q.push(k);l=k}}
  if(q.length<4)continue;q[q.length-1]=q[0];if(q.length>=4){const P={type:'Polygon',coordinates:[q]};if(geoArea(P)>6.28)q.reverse();out.push([q])}}
 if(out.length)o.push({a:f.properties.ADM0_A3,m:f.properties.MAPCOLOR7,g:{type:'MultiPolygon',coordinates:out}})}
fs.writeFileSync('globe.js','window.GLOBE='+JSON.stringify(o));console.log(o.length,o.reduce((s,c)=>s+c.g.coordinates.reduce((t,p)=>t+p[0].length,0),0),fs.statSync('globe.js').size)
