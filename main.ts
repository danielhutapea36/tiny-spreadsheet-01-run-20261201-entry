import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const _V=['#VALUE!'],_D=['#DIV/0!'],_N=['#NUM!'],_R=['#REF!'],_A=['#N/A'],_C=['#CIRC!'],_M=['#NAME?'],e=Array.isArray;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const J=x=>Number.isFinite(x)?x:_N;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:_V};
const T=v=>typeof v=='number'?String(Number(v.toPrecision(15))):typeof v=='string'?v:v===null?'':e(v)?v:v?'TRUE':'FALSE';
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?!1:typeof v=='number'?v!==0:/^true$/i.test(v)?!0:/^false$/i.test(v)?!1:_V;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const DF=(v,t)=>v===null?t?t==1?'':!1:0:v;
const C=(a,b)=>{a=DF(a,K(b));b=DF(b,K(a));const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const H=(o,a,b)=>{if(o==='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}
if('<>='.includes(o[0])){if(e(a))return a;if(e(b))return b;const c=C(a,b);return o==='='?!c:o==='<>'?!!c:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
return o==='+'?J(x+y):o==='-'?J(x-y):o==='*'?J(x*y):o==='/'?y===0?_D:J(x/y):x===0?y===0?_N:y<0?_D:0:x**y!=x**y?_N:J(x**y)};
const P=(s,rf)=>{const t=[];let m,i=0;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);
const o=v=>t[i]?.[5]===v,pr={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const q=()=>{const m=t[i++];
if(m[1])return['l',+m[1]];
if(m[2])return['l',m[2].slice(1,-1).replace(/""/g,'"')];
if(m[3]){const z=m[3].replace(/\$/g,'').split(':'),a=z.map(y=>[y.charCodeAt(0)-64,+y.slice(1)]),g=z[1]?[Math.min(a[0][0],a[1][0]),Math.min(a[0][1],a[1][1]),Math.max(a[0][0],a[1][0]),Math.max(a[0][1],a[1][1])]:a[0];rf.push(g);return[z[1]?'g':'r',...g]}
if(m[4]){const w=m[4].toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(ex(0));if(o(','))i++;else break}i++;return['f',w,a]}return w==='TRUE'?['l',!0]:w==='FALSE'?['l',!1]:['m',w]}
if(m[5]==='('){const x=ex(0);i++;return x}};
const pm=()=>{let a=q();while(o('%')){i++;a=['p',[a]]}return a};
const un=()=>o('-')||o('+')?['u',t[i++][5],[un()]]:pm();
const ex=p=>{let a=un();for(;;){const k=t[i]?.[5],v=k?pr[k]:0;if(!v||v<=p)break;i++;a=['b',k,[a,ex(v)]]}return a};
return ex(0)};
function wb(text){
const M={};
for(const L of text.split('\n')){if(!L)continue;const[rf,s]=L.split('\t'),f=s[0]==='=',c=rf.charCodeAt(0)-64,r=+rf.slice(1),g=[];
const x=[rf,c,r,f,f?P(s.slice(1),g):null,f?null:s[0]==="'"?s.slice(1):s==='TRUE'?!0:s==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s,g];
M[r*32+c]=x}
const Fs=Object.values(M).filter(x=>x[3]);
for(const f of Fs){const d=new Set(),ad=x=>{if(x&&x[3])d.add(x)};for(const t of f[6]){if(t.length===2)ad(M[t[1]*32+t[0]]);else for(let r=t[1];r<=t[3];r++)for(let c=t[0];c<=t[2];c++)ad(M[r*32+c])}f[7]=[...d]}
for(const f of Fs){const st=[...f[7]],sn=new Set(st);let h=!1;while(st.length){const x=st.pop();if(x===f){h=!0;break}for(const y of x[7])if(!sn.has(y)){sn.add(y);st.push(y)}}if(h)f[8]=1}
const Z=v=>v===null?0:v===void 0?_V:v;
const G=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x[3])return x[5];if(x[8])return _C;return x[5]===null?x[5]=Z(W(x[4])):x[5]};
const A=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const S=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o};
const NM=a=>{const o=[];for(const n of a){const q=A(n),l=q?S(q):[W(n)];for(const v of l){const x=q?v:N(v);if(e(x))throw x;if(typeof x=='number')o.push(x)}}return o};
const LK=(v,l,t)=>{let f=-1;const r=K(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||K(x)!==r)continue;const o=C(x,v);if(t===0){if(!o)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wn=x=>{const v=N(W(x));return e(v)?v:Math.trunc(v)};
const NX=(a,f)=>{try{return f(NM(a))}catch(x){return x}};
const W=n=>{switch(n[0]){
case'l':return n[1];
case'r':return G(n[1],n[2]);
case'g':return _V;
case'm':return _M;
case'u':{const v=W(n[2][0]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:x===0?0:-x}
case'p':{const x=N(W(n[1][0]));return e(x)?x:x/100}
case'f':{const f=U[n[1]];return f?f(n[2]):_M}
case'b':return H(n[1],W(n[2][0]),W(n[2][1]))}};
const U={
SUM:a=>NX(a,x=>J(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>NX(a,x=>x.length?J(x.reduce((s,y)=>s+y,0)/x.length):_D),
MIN:a=>NX(a,x=>x.reduce((m,y)=>y<m?y:m,x.length?x[0]:0)),
MAX:a=>NX(a,x=>x.reduce((m,y)=>y>m?y:m,x.length?x[0]:0)),
COUNT:a=>{let n=0;for(const x of a){const q=A(x);if(q){for(const v of S(q))if(typeof v=='number')n++;continue}const v=W(x);n+=typeof v=='number'?1:typeof v=='boolean'?1:typeof v=='string'&&!e(N(v))?1:0}return n},
IF:a=>{const c=B(W(a[0]));if(e(c))return c;return c?W(a[1]):a[2]?W(a[2]):!1},
VLOOKUP:a=>{const v=W(a[0]);if(e(v))return v;if(v===null)return _A;const q=A(a[1]);if(!q)return _V;const c=wn(a[2]);if(e(c))return c;const p=a[3]?B(W(a[3])):!0;if(e(p))return p;if(c<1)return _V;if(c>q[3]-q[1]+1)return _R;const k=LK(v,S(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return _A;return G(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=A(a[0]);if(!q)return _V;let r=wn(a[1]);if(e(r))return r;let c=1;if(a[2]){c=wn(a[2]);if(e(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return _V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return _R;return G(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const v=W(a[0]);if(e(v))return v;if(v===null)return _A;const q=A(a[1]);if(!q)return _V;let t=1;if(a[2]){const t0=wn(a[2]);if(e(t0))return t0;t=Math.sign(t0)}if(q[2]!==q[4]&&q[1]!==q[3])return _A;const k=LK(v,S(q),t);return k<0?_A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=A(x);for(const v of q?S(q):[W(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>SD(a,1),RIGHT:a=>SD(a,0),
LEN:a=>{const t=T(W(a[0]));return e(t)?t:t.length},
DATE:a=>{const p=a.map(wn);for(const n of p)if(e(n))return n;const[y,m,d]=p;if(y<1900||y>9999)return _N;const s=Math.round(Date.UTC(y,m-1,d)/864e5)+25569;return s>=61&&s<=2958465?s:_N},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function SD(a,l){const t=T(W(a[0]));if(e(t))return t;const n=a[1]?wn(a[1]):1;if(e(n))return n;if(n<0)return _V;return l?t.slice(0,n):n===0?'':t.slice(-n)}
function PT(a,k){let n=N(W(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return _N;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const fm=v=>e(v)?v[0]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
return Fs.map(x=>x[0]+'\t'+fm(G(x[1],x[2]))+'\n').join('')}
for(const d of readdirSync(I)){const o=O+'/'+d;mkdirSync(o,{recursive:!0});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+d+'/workbook.txt')+''))}
