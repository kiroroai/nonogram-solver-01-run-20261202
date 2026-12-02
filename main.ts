import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
let W,H,RS,CS,work=0,cap=0;
const _F=new Uint8Array(64*72),_B=new Uint8Array(64*72),_e=new Int16Array(72),_f=new Int16Array(72),_m=new Int16Array(72);
const _rb=new Int8Array(70),_ro=new Int8Array(70),_cb=new Int8Array(70),_co=new Int8Array(70);
function sl(a,c,o,L){
 const k=c.length,e=_e,f=_f,F=_F,B=_B,m=_m,S=L+1;
 e[0]=0;f[0]=0;
 for(let i=0;i<L;i++){e[i+1]=e[i]+(a[i]==2?1:0);f[i+1]=f[i]+(a[i]==1?1:0);}
 for(let i=0;i<=L;i++)F[i]=f[i]==0?1:0;
 for(let j=1;j<=k;j++){const l=c[j-1],Fb=j*S,Pl=(j-1)*S;
  F[Fb]=0;
  for(let i=1;i<=L;i++){let ok=F[Fb+i-1]&&a[i-1]!=1;
   const s=i-l;
   if(!ok&&s>=0&&e[i]-e[s]==0)ok=j==1?F[s]==1:s>=1&&a[s-1]!=1&&F[Pl+s-1]==1;
   F[Fb+i]=ok?1:0;}}
 if(!F[k*S+L])return 0;
 for(let i=0;i<=L;i++)B[k*S+i]=f[L]-f[i]==0?1:0;
 for(let j=k-1;j>=0;j--){const l=c[j],Fb=j*S,Nb=(j+1)*S;
  B[Fb+L]=0;
  for(let i=L-1;i>=0;i--){let ok=a[i]!=1&&B[Fb+i+1];
   const t=i+l;
   if(!ok&&t<=L&&e[t]-e[i]==0)ok=j==k-1?B[k*S+t]==1:t<L&&a[t]!=1&&B[Nb+t+1]==1;
   B[Fb+i]=ok?1:0;}}
 m.fill(0,0,L+1);
 for(let j=0;j<k;j++){const l=c[j],Fb=j*S,Nb=(j+1)*S;
  for(let s=0;s+l<=L;s++){if(e[s+l]-e[s])continue;
   if(!(j==0?F[s]==1:s>=1&&a[s-1]!=1&&F[Fb+s-1]==1))continue;
   const t=s+l;
   if(j==k-1?B[k*S+t]==1:t<L&&a[t]!=1&&B[Nb+t+1]==1){m[s]++;m[t]--;}}}
 let r=0;
 for(let i=0;i<L;i++){r+=m[i];
  let ce=0;
  if(a[i]!=1)for(let j=0;j<=k;j++)if(F[j*S+i]&&B[j*S+i+1]){ce=1;break;}
  if(r==0&&!ce)return 0;
  o[i]=a[i]==1?1:r>0&&ce?0:r>0?1:2;}
 return 1;
}
function prop(g,rd,cd){
 for(let m=1;m;){
  m=0;
  for(let y=0;y<H;y++){if(!rd[y])continue;rd[y]=0;
   for(let x=0;x<W;x++)_rb[x]=g[y*W+x];
   if(++work>cap)throw 1;
   if(!sl(_rb,RS[y],_ro,W))return 0;
   for(let x=0;x<W;x++)if(_ro[x]!=_rb[x]){g[y*W+x]=_ro[x];cd[x]=1;m=1;}}
  for(let x=0;x<W;x++){if(!cd[x])continue;cd[x]=0;
   for(let y=0;y<H;y++)_cb[y]=g[y*W+x];
   if(++work>cap)throw 1;
   if(!sl(_cb,CS[x],_co,H))return 0;
   for(let y=0;y<H;y++)if(_co[y]!=_cb[y]){g[y*W+x]=_co[y];rd[y]=1;m=1;}}
 }
 for(let i=0;i<g.length;i++)if(!g[i])return 2;
 return 1;
}
function dirtyAll(){return[new Uint8Array(H).fill(1),new Uint8Array(W).fill(1)];}
function trial(g,cell,v){
 const h=g.slice();h[cell]=v;
 const rd=new Uint8Array(H),cd=new Uint8Array(W);
 rd[(cell/W)|0]=1;cd[cell%W]=1;
 return{s:prop(h,rd,cd),g:h};
}
function probe(g){
 let[rd,cd]=dirtyAll();
 let r=prop(g,rd,cd);
 if(r!=2)return r;
 for(let moved=1;moved;){
  moved=0;
  for(let cell=0;cell<g.length;cell++){
   if(g[cell])continue;
   const A=trial(g,cell,1);
   if(A.s==1){g.set(A.g);return 1;}
   const B=trial(g,cell,2);
   if(B.s==1){g.set(B.g);return 1;}
   if(A.s==0&&B.s==0)return 0;
   if(A.s==0){g.set(B.g);moved=1;}
   else if(B.s==0){g.set(A.g);moved=1;}
   else{let ch=0;
   for(let i=0;i<g.length;i++)if(!g[i]&&A.g[i]&&A.g[i]==B.g[i]){g[i]=A.g[i];ch=1;}
   if(ch){moved=1;[rd,cd]=dirtyAll();r=prop(g,rd,cd);if(r!=2)return r;}}
  }
 }
 return 2;
}
function branch(g){
 let bi=-1,bn=1e9;
 for(let y=0;y<H;y++){let n=0,f=-1;
  for(let x=0;x<W;x++)if(!g[y*W+x]){n++;if(f<0)f=y*W+x;}
  if(n&&n<bn){bn=n;bi=f;}}
 for(let x=0;x<W;x++){let n=0,f=-1;
  for(let y=0;y<H;y++)if(!g[y*W+x]){n++;if(f<0)f=y*W+x;}
  if(n&&n<bn){bn=n;bi=f;}}
 return bi;
}
let left=400000;
function dfs(g){
 const s=probe(g);
 if(s==1)return g;
 if(s==0)return null;
 const c=branch(g);
 for(const v of[1,2]){const h=g.slice();h[c]=v;const r=dfs(h);if(r)return r;}
 return null;
}
function solve(){
 const g=new Int8Array(W*H);
 work=0;
 cap=Math.min(150000,left);
 try{
  if(cap<=0){cap=10000;const a=dirtyAll();prop(g,a[0],a[1]);return g;}
  if(probe(g)==1)return g;
  const r=dfs(g);
  if(r)return r;
 }catch(e){}
 finally{left-=work;}
 return g;
}
for(const id of readdirSync(I).sort()){
 const t=readFileSync(join(I,id,'puzzle.txt'),'utf8').trim().split('\n');
 [W,H]=t[0].split(' ').map(Number);
 const cl=l=>l.trim()=='0'?[]:l.trim().split(/\s+/).map(Number);
 RS=t.slice(1,1+H).map(cl);
 CS=t.slice(1+H,1+H+W).map(cl);
 const g=solve();
 const out=[];
 for(let y=0;y<H;y++){let r='';for(let x=0;x<W;x++)r+=g[y*W+x]==1?'#':'.';out.push(r);}
 mkdirSync(join(O,id),{recursive:true});
 writeFileSync(join(O,id,'solution.txt'),out.join('\n')+'\n');
}
