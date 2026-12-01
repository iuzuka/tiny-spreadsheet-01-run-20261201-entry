import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),V=E('#VALUE!'),D=E('#DIV/0!'),R=E('#REF!'),Q=E('#NAME?'),A=E('#N/A'),U=E('#NUM!'),C=E('#CIRC!');
const isE=v=>v&&v.e;
const fl=Math.floor,fi=x=>isFinite(x)?x:U;
const N=v=>v===+v,S=v=>!!v?.charAt,B=v=>v===!0||v===!1;
const rf=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([\w.]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function P(src){
const t=[];let m,i=0;T.lastIndex=0;
while(T.lastIndex<src.length&&(m=T.exec(src)))t.push(m);
const o=v=>t[i]?.[5]==v;
const bi=(x,op)=>()=>{let a=x();while(op.includes(t[i]?.[5]))a=['b',t[i++][5],a,x()];return a};
const pr=()=>{
const g=t[i++];
if(g[1])return['l',+g[1]];
if(g[2])return['l',g[2].slice(1,-1).replaceAll('""','"')];
if(g[3]){const[p,q=p]=g[3].replaceAll('$','').split(':').map(rf);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p==q]}
if(g[4]){const w=g[4].toUpperCase();
if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(cm());i++;return['f',w,a]}
return w=='TRUE'?['l',!0]:w=='FALSE'?['l',!1]:['m',w]}
const x=cm();i++;return x};
const un=()=>{let a=o('-')||o('+')?['u',t[i++][5],un()]:pr();for(;o('%');i++)a=['p',a];return a};
const cm=bi(bi(bi(bi(bi(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm()}
function W(text){
const M=new Map(),od=[];
for(const ln of text.split('\n')){
if(!ln)continue;
const[r,x]=ln.split('\t'),[c,d]=rf(r),o={c,d};
if(x[0]=='='){o.a=P(x.slice(1));o.f=1;od.push([c,d,r])}
else o.v=x[0]=="'"?x.slice(1):x=='TRUE'?!0:x=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(x)?+x:x;
M.set(d*32+c,o)}
const F=[...M.values()].filter(x=>x.f),cc=new Set();
const dp=f=>{const s=new Set();const w=n=>{if(n[0]=='g'){const q=n[1];for(const g of M.values())if(g.f&&g.c>=q[0]&&g.c<=q[2]&&g.d>=q[1]&&g.d<=q[3])s.add(g)}else for(const a of n[0]=='b'?[n[2],n[3]]:n[0]=='u'?[n[2]]:n[0]=='p'?[n[1]]:n[0]=='f'?n[2]:[])w(a)};w(f.a);return[...s]};
for(const f of F){
const sn=[],k=dp(f);
while(k.length){const g=k.pop();
if(g==f){cc.add(f);break}
if(!sn.includes(g)){sn.push(g);k.push(...dp(g))}}}
const get=(c,r)=>{
const x=M.get(r*32+c);
if(!x)return null;
if(!x.f)return x.v;
if(cc.has(x))return C;
if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;
return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const tN=v=>N(v)?v:v===null?0:isE(v)?v:B(v)?v?1:0:((m)=>m?m[2]=='%'?+m[1]/100:+m[1]:V)(NT.exec(v));
const tT=v=>S(v)?v:v===null?'':isE(v)?v:B(v)?v?'TRUE':'FALSE':String(+v.toPrecision(15));
const tB=v=>B(v)?v:isE(v)?v:v===null?!1:N(v)?v!==0:/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:V;
const rk=v=>N(v)?0:S(v)?1:2;
const or=(a,b)=>{
if(a==null)a=N(b)?0:S(b)?'':!1;
if(b==null)b=N(a)?0:S(a)?'':!1;
const x=rk(a),y=rk(b);
if(x!=y)return x<y?-1:1;
if(x==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;
return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n[1]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o};
const nm=a=>{
const o=[];
for(const g of a){
const q=rc(g);
if(q){for(const v of al(q)){if(isE(v))return v;if(N(v))o.push(v)}}
else{const v=tN(ev(g));if(isE(v))return v;o.push(v)}}
return o};
const lk=(v,l,t)=>{
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||isE(x)||rk(x)!=rk(v))continue;
const o=or(x,v);
if(o==0&&t==0)return k;
if(t){if(t==1?o<=0:o>=0)f=k;else break}}
return f};
const wh=v=>isE(v)?v:Math.trunc(v);
const ck=(a,l,h)=>a.length<l||a.length>h;
const sd=(a,l)=>{
if(ck(a,1,2))return V;
const t=tT(ev(a[0]));
if(isE(t))return t;
const n=a.length==2?wh(tN(ev(a[1]))):1;
if(isE(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{
if(ck(a,1,1))return V;
let n=tN(ev(a[0]));
if(isE(n))return n;
n=fl(n);
if(n<61||n>2958465)return U;
const dt=new Date((n-25569)*864e5);
return[dt.getUTCFullYear(),dt.getUTCMonth()+1,dt.getUTCDate()][k]};
const FN={
SUM:a=>{const x=nm(a);return isE(x)?x:fi(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=nm(a);return isE(x)?x:x.length?fi(x.reduce((s,v)=>s+v,0)/x.length):D},
MIN:a=>{const x=nm(a);return isE(x)?x:x.length?Math.min(...x):0},
MAX:a=>{const x=nm(a);return isE(x)?x:x.length?Math.max(...x):0},
COUNT:a=>a.reduce((n,g)=>{const q=rc(g);if(q)return n+al(q).filter(N).length;const v=ev(g);return n+(N(v)||B(v)||(S(v)&&!isE(tN(v))))},0),
IF:a=>{
if(ck(a,2,3))return V;
const c=tB(ev(a[0]));
if(isE(c))return c;
return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{
if(ck(a,3,4))return V;
const v=ev(a[0]);
if(isE(v))return v;
if(v===null)return A;
const q=rc(a[1]);
if(!q)return V;
const col=wh(tN(ev(a[2])));
if(isE(col))return col;
const ap=a.length==4?tB(ev(a[3])):!0;
if(isE(ap))return ap;
if(col<1)return V;
if(col>q[2]-q[0]+1)return R;
const k=lk(v,al([q[0],q[1],q[0],q[3]]),ap?1:0);
return k<0?A:get(q[0]+col-1,q[1]+k)},
INDEX:a=>{
if(ck(a,2,3))return V;
const q=rc(a[0]);
if(!q)return V;
let r=wh(tN(ev(a[1])));
if(isE(r))return r;
let c=1;
if(a.length==3){c=wh(tN(ev(a[2])));if(isE(c))return c}
else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return V;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;
return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{
if(ck(a,2,3))return V;
const v=ev(a[0]);
if(isE(v))return v;
if(v===null)return A;
const q=rc(a[1]);
if(!q)return V;
let t=1;
if(a.length==3){t=wh(tN(ev(a[2])));if(isE(t))return t;t=Math.sign(t)}
if(q[1]!=q[3]&&q[0]!=q[2])return A;
const k=lk(v,al(q),t);
return k<0?A:k+1},
CONCAT:a=>{let s='';for(const g of a)for(const v of rc(g)?al(rc(g)):[ev(g)]){const t=tT(v);if(isE(t))return t;s+=t}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(ck(a,1,1))return V;const t=tT(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{
if(ck(a,3,3))return V;
const p=a.map(g=>wh(tN(ev(g))));
for(const x of p)if(isE(x))return x;
if(p[0]<1900||p[0]>9999)return U;
const mo=p[0]*12+p[1]-1,yy=fl(mo/12),dt=new Date(0);
dt.setUTCFullYear(yy,mo-yy*12,p[2]);
const s=dt.getTime()/864e5+25569;
return s<61||s>2958465||s!=s?U:s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){
const k=n[0];
if(k=='l')return n[1];
if(k=='g')return n[2]?get(n[1][0],n[1][1]):V;
if(k=='m')return Q;
if(k=='u'){const v=ev(n[2]);return n[1]=='+'?v:((x)=>isE(x)?x:-x||0)(tN(v))}
if(k=='p')return((x)=>isE(x)?x:x/100)(tN(ev(n[1])));
if(k=='f'){const f=FN[n[1]];return f?f(n[2]):Q}
return bn(n[1],ev(n[2]),ev(n[3]))}
function bn(op,a,b){
if(op=='&'){const s=tT(a),t=tT(b);return isE(s)?s:isE(t)?t:s+t}
if('=<>'.includes(op[0])){
if(isE(a))return a;
if(isE(b))return b;
const o=or(a,b);
return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
const x=tN(a);
if(isE(x))return x;
const y=tN(b);
if(isE(y))return y;
if(op=='+')return fi(x+y);
if(op=='-')return fi(x-y);
if(op=='*')return fi(x*y);
if(op=='/')return y==0?D:fi(x/y);
if(x==0&&y==0)return U;
if(x==0&&y<0)return D;
const p=x**y;
return p!=p?U:fi(p)}
const fm=v=>isE(v)?v.e:B(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):''+v;
return od.map(a=>a[2]+'\t'+fm(get(a[0],a[1]))+'\n').join('')}
for(const d of fs.readdirSync(I).sort())fs.mkdirSync(O+'/'+d,{recursive:!0}),fs.writeFileSync(O+'/'+d+'/values.txt',W(fs.readFileSync(I+'/'+d+'/workbook.txt','utf8')))
