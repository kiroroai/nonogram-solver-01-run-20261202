import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
let N=0,LIM=30000,AB=false;
function ls(b,k,n){
 const m=b.length;let S=1;const off=[0];
 for(let j=0;j<m;j++){S+=b[j]+1;off.push(off[j]+b[j]+1);}
 const T0=new Int16Array(S).fill(-1),T1=new Int16Array(S).fill(-1);
 for(let j=0;j<=m;j++)for(let t=0;t<=(j<m?b[j]:0);t++){
  const s=off[j]+t;
  if(!t){T0[s]=s;if(j<m)T1[s]=off[j]+1;}
  else{if(t<b[j])T1[s]=off[j]+t+1;if(t==b[j])T0[s]=off[j+1];}
 }
 const F=new Uint8Array((n+1)*S),B=new Uint8Array((n+1)*S);
 F[0]=1;B[n*S+off[m]]=1;if(m)B[n*S+off[m-1]+b[m-1]]=1;
 for(let p=0;p<n;p++)for(let s=0;s<S;s++)if(F[p*S+s]){
  if(k[p]!==1){const t=T0[s];if(t>=0)F[(p+1)*S+t]=1;}
  if(k[p]!==0){const t=T1[s];if(t>=0)F[(p+1)*S+t]=1;}
 }
 for(let p=n-1;p>=0;p--)for(let s=0;s<S;s++){
  let ok=false;
  if(k[p]!==1){const t=T0[s];if(t>=0&&B[(p+1)*S+t])ok=true;}
  if(!ok&&k[p]!==0){const t=T1[s];if(t>=0&&B[(p+1)*S+t])ok=true;}
  if(ok)B[p*S+s]=1;
 }
 const r=new Int8Array(n).fill(-1);
 for(let p=0;p<n;p++){
  let c0=false,c1=false;
  for(let s=0;s<S;s++)if(F[p*S+s]){
   if(k[p]!==1&&!c0){const t=T0[s];if(t>=0&&B[(p+1)*S+t])c0=true;}
   if(k[p]!==0&&!c1){const t=T1[s];if(t>=0&&B[(p+1)*S+t])c1=true;}
   if(c0&&c1)break;
  }
  if(!c0&&!c1)return null;
  if(c0!==c1)r[p]=c1?1:0;
 }
 return r;
}
function prop(g,W,H,RC,CC){
 const q=[],inq=new Uint8Array(H+W),ln=new Int8Array(Math.max(W,H));
 for(let i=0;i<H+W;i++){q.push(i);inq[i]=1;}
 let h=0;
 while(h<q.length){
  if(++N>LIM){AB=true;return false;}
  const id=q[h++];inq[id]=0;
  const isR=id<H,ix=isR?id:id-H,n=isR?W:H,cl=isR?RC[ix]:CC[ix];
  for(let i=0;i<n;i++)ln[i]=isR?g[ix*W+i]:g[i*W+ix];
  const f=ls(cl,ln,n);
  if(!f)return false;
  for(let i=0;i<n;i++)if(f[i]>=0){
   const p=isR?ix*W+i:i*W+ix;
   if(g[p]===-1){g[p]=f[i];const o=isR?H+i:ix;if(!inq[o]){q.push(o);inq[o]=1;}}
   else if(g[p]!==f[i])return false;
  }
 }
 return true;
}
function lineU(g,W,H,RC,CC){
 let bi=-1,bu=1e9,bR=true;
 for(let r=0;r<H;r++){let u=0;for(let c=0;c<W;c++)if(g[r*W+c]<0)u++;if(u&&u<bu){bu=u;bi=r;bR=true;}}
 for(let c=0;c<W;c++){let u=0;for(let r=0;r<H;r++)if(g[r*W+c]<0)u++;if(u&&u<bu){bu=u;bi=c;bR=false;}}
 return[bi,bu,bR];
}
function probe(g,W,H,RC,CC){
 const[bi,bu,bR]=lineU(g,W,H,RC,CC);
 if(bi<0||bu>14)return 0;
 let forced=false;
 const n=bR?W:H;
 for(let i=0;i<n;i++){
  const p=bR?bi*W+i:i*W+bi;
  if(g[p]>=0)continue;
  let o1=false,o0=false;
  for(const v of[1,0]){
   const x=g.slice();x[p]=v;
   if(prop(x,W,H,RC,CC)){if(v)o1=true;else o0=true;}
   if(AB)return 0;
  }
  if(!o1&&!o0)return-1;
  if(o1!==o0){g[p]=o1?1:0;forced=true;}
 }
 return forced?1:0;
}
function dfs(g,W,H,RC,CC){
 if(AB)return false;
 if(!prop(g,W,H,RC,CC))return false;
 let u=0;for(let i=0;i<W*H;i++)if(g[i]<0)u++;
 if(!u)return true;
 const pr=probe(g,W,H,RC,CC);
 if(pr<0)return false;
 if(pr>0)return dfs(g,W,H,RC,CC);
 if(AB)return false;
 const[bi,,bR]=lineU(g,W,H,RC,CC);
 const n=bR?W:H;let c=-1;
 for(let i=0;i<n;i++){const p=bR?bi*W+i:i*W+bi;if(g[p]<0){c=p;break;}}
 for(const v of[1,0]){
  const x=g.slice();x[c]=v;
  if(dfs(x,W,H,RC,CC)){g.set(x);return true;}
  if(AB)return false;
 }
 return false;
}
for(const id of readdirSync(I).sort()){
 const t=readFileSync(join(I,id,'puzzle.txt'),'utf8').trim().split('\n');
 const[W,H]=t[0].split(' ').map(Number);
 const cl=s=>{s=s.trim();return!s||s==='0'?[]:s.split(/\s+/).map(Number);};
 const RC=[],CC=[];
 for(let r=0;r<H;r++)RC.push(cl(t[1+r]));
 for(let c=0;c<W;c++)CC.push(cl(t[1+H+c]));
 const g=new Int8Array(W*H).fill(-1);
 N=0;AB=false;
 dfs(g,W,H,RC,CC);
 const rows=[];
 for(let r=0;r<H;r++){let s='';for(let c=0;c<W;c++)s+=g[r*W+c]===1?'#':'.';rows.push(s);}
 mkdirSync(join(O,id),{recursive:true});
 writeFileSync(join(O,id,'solution.txt'),rows.join('\n')+'\n');
}
