(function(g){'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const roundEven=v=>{const f=Math.floor(v),d=v-f;return d===.5?(f%2?f+1:f):Math.round(v);};
function reflect(v,n){while(v<0||v>=n)v=v<0?-v:2*n-v-2;return v;}
function correlate(a,k,x,y){const r=(k.length-1)/2,terms=[];let sum=0;for(let j=0;j<k.length;j++)for(let i=0;i<k.length;i++){const v=a[reflect(y+j-r,a.length)][reflect(x+i-r,a[0].length)],weight=k[j][i];sum+=v*weight;terms.push({v,weight,product:v*weight});}return {sum,terms};}
function apply(a,k){return a.map((row,y)=>row.map((_,x)=>correlate(a,k,x,y).sum));}
function integral(a){const h=a.length,w=a[0].length,p=Array.from({length:h+1},()=>Array(w+1).fill(0));for(let y=0;y<h;y++)for(let x=0;x<w;x++)p[y+1][x+1]=a[y][x]+p[y][x+1]+p[y+1][x]-p[y][x];return p;}
function rectangle(p,x,y,w,h){return p[y+h][x+w]-p[y][x+w]-p[y+h][x]+p[y][x];}
function transpose(a,k,s,count=Infinity){const size=n=>n*s+Math.max(k.length-s,0),o=Array.from({length:size(a.length)},()=>Array(size(a[0].length)).fill(0));a.forEach((row,y)=>row.forEach((v,x)=>{if(y*a[0].length+x<count)k.forEach((kr,j)=>kr.forEach((kv,i)=>o[y*s+j][x*s+i]+=v*kv));}));return o;}
function iou(a,b){const w=Math.max(0,Math.min(a[2],b[2])-Math.max(a[0],b[0])),h=Math.max(0,Math.min(a[3],b[3])-Math.max(a[1],b[1])),area=w*h;return area/((a[2]-a[0])*(a[3]-a[1])+(b[2]-b[0])*(b[3]-b[1])-area||1);}
function nms(items,t){const q=[...items].sort((a,b)=>b.score-a.score),out=[];while(q.length){const a=q.shift();out.push(a);for(let i=q.length-1;i>=0;i--)if(a.label===q[i].label&&iou(a.box,q[i].box)>t)q.splice(i,1);}return out;}
const api={clamp,roundEven,reflect,correlate,apply,integral,rectangle,transpose,iou,nms};g.CVLabMath=api;if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
