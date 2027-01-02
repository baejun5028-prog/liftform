/* 3D 근육 몸. 실제 해부 자료로 만든 몸(bodydata.js)을 뼈대로 움직인다. 바깥 라이브러리는 쓰지 않는다. */
const B3=(()=>{
const V={a:(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],s:(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]],m:(p,k)=>[p[0]*k,p[1]*k,p[2]*k],d:(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],x:(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l:p=>Math.hypot(p[0],p[1],p[2]),n:p=>{const l=Math.hypot(p[0],p[1],p[2])||1;return[p[0]/l,p[1]/l,p[2]/l]},i:(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t]};
const perp=(v,d)=>V.s(v,V.m(d,V.d(v,d))),mir=v=>[-v[0],v[1],v[2]],D=Math.PI/180;
/* ---------- 뼈대 (선 자세, 팔은 45도) ---------- */
const q=Math.SQRT1_2,dA=[q,-q,0],nA=[q,q,0];
const S0=[.19,1.44,-.01],at=(s,n=0,z=0)=>[S0[0]+dA[0]*s+nA[0]*n,S0[1]+dA[1]*s+nA[1]*n,S0[2]+z];
const J={P:[0,.96,0],L:[0,1.06,-.01],C:[0,1.2,-.015],N:[0,1.49,-.025],K:[.03,1.44,.02],S:S0,E:at(.29),W:at(.55),H:[.095,.93,0],N2:[.115,.5,.01],A:[.12,.085,-.02],T:[.135,.02,.12]};
/* 뼈 번호: 0 골반 1 배 2 가슴 3 머리, 왼쪽 4 쇄골 5 위팔 6 아래팔 7 손 8 허벅지 9 정강이 10 발, 오른쪽 11~17 */
const PIV=[J.P,J.L,J.C,J.N,J.K,J.S,J.E,J.W,J.H,J.N2,J.A];for(let i=4;i<11;i++)PIV.push(mir(PIV[i]));
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1];
/* ---------- 몸: 실제 해부 자료(human-muscle-rig, CC BY 4.0)를 tools/bake.html 로 맞춰 구운 것 ---------- */
const GN=['skin','brief','neck','tib','chest','fdelt','sdelt','rdelt','bi','bra','tri','fore','lat','trap','mid','cuff','ero','abs','obl','glu','quad','ham','add','calf','sol'],NB=36;
const mid0={};
function mesh(){const{n,t,d}=BODY,r=Uint8Array.from(atob(d),c=>c.charCodeAt(0));let q=0;const u8=(w)=>{const o=new Uint8Array(n*w);for(let c=0;c<w;c++)for(let i=0;i<n;i++)o[i*w+c]=r[q++];return o},s16=(k,w)=>{const o=new Float32Array(n*w);for(let c=0;c<w;c++){let p=0;for(let i=0;i<n;i++){p=(p+(r[q+i]|r[q+n+i]<<8))&65535;o[i*w+c]=(p>32767?p-65536:p)/k}q+=2*n}return o};
 const P=s16(16000,3),nor=new Int8Array(u8(3).buffer),bi=u8(4),bw=u8(4),g=u8(1),kd=u8(1),sh=u8(1),fx=s16(30000,1),fy=u8(1),I=new Uint32Array(t);let p=0;for(let i=0;i<t;i++){const z=r[q+i]|r[q+t+i]<<8|r[q+2*t+i]<<16;p+=(z>>>1)^-(z&1);I[i]=p}
 const mg=new Uint8Array(n*4),acc={};for(let i=0;i<n;i++){mg[i*4]=g[i];mg[i*4+1]=kd[i];mg[i*4+2]=sh[i];mg[i*4+3]=fy[i];if(P[i*3]>0&&!kd[i]){const a=acc[g[i]]||(acc[g[i]]={s:[0,0,0],n:0,b:{}});for(let k=0;k<3;k++)a.s[k]+=P[i*3+k];a.n++;a.b[bi[i*4]]=(a.b[bi[i*4]]||0)+1}}
 for(const k in acc){const a=acc[k],b=+Object.keys(a.b).sort((x,y)=>a.b[y]-a.b[x])[0];mid0[GN[k]]={p:V.m(a.s,1/a.n),b:b<18?b:[5,5,5,6,7,8,8,8][b-18]}}
 return{P,nor,bi,bw,mg,fx,I,N:n}}
/* ---------- 자세 계산 ---------- */
const qM=m=>{const[a,b,c]=m,t=a[0]+b[1]+c[2];let r;if(t>0){const s=Math.sqrt(t+1)*2;r=[(b[2]-c[1])/s,(c[0]-a[2])/s,(a[1]-b[0])/s,s/4]}else if(a[0]>b[1]&&a[0]>c[2]){const s=Math.sqrt(1+a[0]-b[1]-c[2])*2;r=[s/4,(b[0]+a[1])/s,(c[0]+a[2])/s,(b[2]-c[1])/s]}else if(b[1]>c[2]){const s=Math.sqrt(1+b[1]-a[0]-c[2])*2;r=[(b[0]+a[1])/s,s/4,(c[1]+b[2])/s,(c[0]-a[2])/s]}else{const s=Math.sqrt(1+c[2]-a[0]-b[1])*2;r=[(c[0]+a[2])/s,(c[1]+b[2])/s,s/4,(a[1]-b[0])/s]}return r};
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qv=(r,v)=>{const u=[r[0],r[1],r[2]],t=V.m(V.x(u,v),2);return V.a(V.a(v,V.m(t,r[3])),V.x(u,t))},qc=r=>[-r[0],-r[1],-r[2],r[3]],qa=(ax,a)=>[ax[0]*Math.sin(a/2),ax[1]*Math.sin(a/2),ax[2]*Math.sin(a/2),Math.cos(a/2)];
const sl=(a,b,t)=>{let c=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],s=1;if(c<0){c=-c;s=-1}let x=1-t,y=t*s;if(c<.9995){const o=Math.acos(c),k=Math.sin(o);x=Math.sin((1-t)*o)/k;y=Math.sin(t*o)/k*s}const r=[0,1,2,3].map(i=>a[i]*x+b[i]*y),l=Math.hypot(...r);return r.map(v=>v/l)};
const qF=(d,f)=>{d=V.n(d);f=V.n(perp(f,d));return qM([d,f,V.x(d,f)])},qR=(d,f,rd,rf)=>qm(qF(d,f),qc(qF(rd,rf)));
const turn=(a,b,v)=>{const x=V.x(a,b),s=V.l(x);if(s<1e-4)return v;return qv(qa(V.m(x,1/s),Math.atan2(s,V.d(a,b))),v)};
const RT=V.n(V.s(J.N2,J.H)),RS=V.n(V.s(J.A,J.N2)),RF=V.n(V.s(J.T,J.A)),LA=.29,LF=.26,LT=V.l(V.s(J.N2,J.H)),LS=V.l(V.s(J.A,J.N2));
const DEF={tp:0,ua:[.13,-1,0],fa:[.1,-1,.14],th:[-.3,0,1],tl:[.1,-1,.02],sl:[.02,-1,-.05],ft:[.25,-.35,1]};
/* 한쪽 팔다리의 처음·끝 회전. s=1 왼쪽, -1 오른쪽 */
function ends(a,b,s){const g=(p,k)=>s<0?p[k+'R']||mir(p[k]):p[k],m=s<0?mir:v=>v,out={};
 for(const[u,f,rd,rf,sg]of[['ua','fa',m(dA),m(dA),1],['tl','sl',m(RT),m(RS),-1]]){const P=[a,b].map(p=>{let U=V.n(g(p,u)),W=V.n(g(p,f));const Q=qa(X,(sg>0?p.cp??p.tp:p.tp)*D);if(p.rel&&sg>0){U=qv(Q,U);W=qv(Q,W)}return{U,W,z:qv(Q,Z),k:V.m(perp(W,U),sg)}});
  const L=P.map(p=>V.l(p.k)),i=L[1]>L[0]?1:0,o=P[1-i];let fr=[];if(L[i]>.3){fr[i]=V.n(P[i].k);const c=turn(P[i].U,o.U,fr[i]);fr[1-i]=V.n(L[1-i]>.3?o.k:V.a(V.m(c,.6),V.m(o.k,1)))}else fr=P.map(p=>V.n(perp(Math.abs(V.d(p.z,p.U))>.9?V.m(Y,-Math.sign(V.d(p.z,p.U))):p.z,p.U)));
  out[u]=P.map((p,j)=>qR(p.U,fr[j],rd,Z));out[f]=P.map((p,j)=>qR(p.W,V.x(V.x(p.U,fr[j]),p.W),rf,Z))}
 out.th=[a,b].map(p=>g(p,'th'));out.ft=[a,b].map(p=>V.n(g(p,'ft')));return out}
/* 손 모양: 1 쥔 손, 2 편 손 [왼쪽, 오른쪽]. 적지 않은 운동은 모두 쥔 손 */
const HV={pushup:[2,2],'bird-dog':[2,2],hyper:[2,2],'one-pulldown':[1,2],cuff:[1,2],concentration:[1,2]},hands=id=>HV[id]||[1,1];
/* 몸에 얹은 바: 손이 바를 정확히 잡게 한다 [뼈, 자리, 팔꿈치 방향] */
const HOLD={back:[2,[.43,1.485,-.125],[.45,-1,-.35]],hip:[0,[.42,.99,.135],[1,.2,-.3]]};
const cache={};
function full(id){if(cache[id])return cache[id];const e=EXP[id],a={...DEF,...e.b,...e.s},b={...DEF,...e.b,...e.e};return cache[id]={a,b,l:ends(a,b,1),r:ends(a,b,-1),e}}
const ik=(o,t,l1,l2,pole)=>{let v=V.s(t,o),L=V.l(v);const m=(l1+l2)*.9985;if(L>m){v=V.m(v,m/L);L=m}const d=V.m(v,1/L),c=(l1*l1+L*L-l2*l2)/(2*l1*L),p=V.n(perp(pole,d)),A=V.a(V.m(d,c),V.m(p,Math.sqrt(Math.max(0,1-c*c))));return[A,V.n(V.s(v,V.m(A,l1))),p]};
function pose(id,t){const f=full(id),{a,b}=f,lp=(p,q)=>p+(q-p)*t,tp=lp(a.tp,b.tp),cp=lp(a.cp??a.tp,b.cp??b.tp),hd=lp(a.hd??-a.tp*.12,b.hd??-b.tp*.12),Q=Array(NB),O=Array(NB),j={};
 Q[0]=qa(X,tp*D);Q[1]=qa(X,(tp+cp)/2*D);Q[2]=qa(X,cp*D);Q[3]=qa(X,(cp+hd)*D);O[0]=[0,0,0];
 const from=(b0,p)=>V.a(O[b0],qv(Q[b0],V.s(p,PIV[b0])));O[1]=from(0,PIV[1]);O[2]=from(1,PIV[2]);O[3]=from(2,PIV[3]);
 const arm=(s,U,W,ov)=>{const o=s<0?7:0,m=s<0?mir:v=>v,up=V.d(U,qv(Q[2],Y)),el=Math.asin(Math.max(-1,Math.min(1,up)))/D+45;Q[4+o]=qm(Q[2],qa(Z,s*Math.max(-7,el*.2)*D));O[4+o]=from(2,PIV[4+o]);O[5+o]=from(4+o,PIV[5+o]);return O[5+o]};
 const hand=(s,W,th)=>{const o=s<0?7:0,m=s<0?mir:v=>v;Q[7+o]=qR(W,V.l(perp(th,V.n(W)))<.05?V.a(th,[.02,.05,.03]):th,m(dA),m(nA))};
 const legs=(s)=>{const o=s<0?7:0,m=s<0?mir:v=>v,F=s<0?f.r:f.l;Q[8+o]=sl(...F.tl,t);Q[9+o]=sl(...F.sl,t);O[8+o]=from(0,PIV[8+o])};
 const foot=(s)=>{const o=s<0?7:0,m=s<0?mir:v=>v,F=s<0?f.r:f.l,k=Q[9+o];O[9+o]=from(8+o,PIV[9+o]);O[10+o]=from(9+o,PIV[10+o]);const d=V.n(V.i(...F.ft,t));Q[10+o]=qR(d,V.m(qv(k,m(RS)),-1),m(RF),Y)};
 for(const s of[1,-1]){const o=s<0?7:0,m=s<0?mir:v=>v,F=s<0?f.r:f.l;Q[5+o]=sl(...F.ua,t);Q[6+o]=sl(...F.fa,t);arm(s,qv(Q[5+o],m(dA)));O[6+o]=from(5+o,PIV[6+o]);const W=qv(Q[6+o],m(dA));hand(s,W,V.i(...F.th,t));O[7+o]=V.a(O[6+o],V.m(W,LF));legs(s);foot(s)}
 const pt={P:()=>O[0],A:()=>O[10],AR:()=>O[17],T:()=>from(10,J.T),W:()=>O[7]},an=a.an||['A',.085,0],bn=b.an||an,g=pt[an[0]](),mv=[0,lp(an[1],bn[1])-g[1],lp(an[2],bn[2])-g[2]];for(let i=0;i<18;i++)O[i]=V.a(O[i],mv);
 for(const s of[1,-1]){const o=s<0?7:0,m=s<0?mir:v=>v,F=s<0?f.r:f.l,k=s<0?'R':'';const ha=a['hh'+k]||(s<0&&a.hh&&mir(a.hh)),hb=b['hh'+k]||(s<0&&b.hh&&mir(b.hh));
  if(ha){const T=V.i(ha,hb,t),pl=m(V.i(a.po||[.6,0,-1],b.po||[.6,0,-1],t));let U,W,p;for(let n=0;n<3;n++){[U,W,p]=ik(O[5+o],T,LA,LF,pl);arm(s,U)}const fr=V.m(p,-1);Q[5+o]=qR(U,fr,m(dA),Z);Q[6+o]=qR(W,V.x(V.x(U,fr),W),m(dA),Z);O[6+o]=from(5+o,PIV[6+o]);hand(s,W,V.i(...F.th,t));O[7+o]=V.a(O[6+o],V.m(W,LF))}
  const ho=HOLD[(f.e.g||[]).find(g=>HOLD[g])];if(ho){const B0=from(ho[0],m(ho[1])),pl=qv(Q[ho[0]],m(ho[2]));let W=qv(Q[6+o],m(dA)),T=V.s(B0,V.m(W,.082));for(let n=0;n<8;n++){const[U,w,p]=ik(O[5+o],T,LA,LF,pl);arm(s,U);W=w;const fr=V.m(p,-1);Q[5+o]=qR(U,fr,m(dA),Z);Q[6+o]=qR(W,V.x(V.x(U,fr),W),m(dA),Z);hand(s,W,V.i(...F.th,t));O[6+o]=from(5+o,PIV[6+o]);O[7+o]=V.a(O[6+o],V.m(W,LF));T=V.s(B0,qv(Q[7+o],V.s(m(at(.632,-.004,.029)),PIV[7+o])))}}
  const fa=a['ff'+k]||(s<0&&a.ff&&mir(a.ff)),fb=b['ff'+k]||(s<0&&b.ff&&mir(b.ff));if(fa){const T=V.i(fa,fb,t),[U,W,p]=ik(O[8+o],T,LT,LS,m(a.kp||[.25,.3,1]));Q[8+o]=qR(U,p,m(RT),Z);Q[9+o]=qR(W,V.x(V.x(U,p),W),m(RS),Z);foot(s)}}
 /* 관절이 꺾일 때 살이 접히지 않게 중간 뼈를 둔다 */
 const PV=PIV.slice();for(const s of[0,1]){const o=s*7,e=18+s*8,g=(k,a,b,t,p)=>{Q[e+k]=sl(Q[a],Q[b],t);O[e+k]=O[p];PV[e+k]=PIV[p]};{const m=s?mir:v=>v,u=qv(Q[4+o],m(dA)),w=qv(Q[5+o],m(dA)),x=V.x(u,w),l=V.l(x),sw=l<1e-4?Q[4+o]:qm(qa(V.m(x,1/l),Math.atan2(l,V.d(u,w))),Q[4+o]);[1/3,2/3].forEach((t,k)=>{const a=sl(Q[4+o],sw,t),b=sl(Q[4+o],Q[5+o],t);Q[e+k]=sl(a,b,k?.35:.1);O[e+k]=O[5+o];PV[e+k]=PIV[5+o]})}g(2,5+o,6+o,.5,6+o);g(3,6+o,7+o,1/3,6+o);g(4,6+o,7+o,2/3,6+o);g(5,0,8+o,1/3,8+o);g(6,0,8+o,2/3,8+o);g(7,8+o,9+o,.5,9+o)}
 /* 손 모양만 따로 도는 뼈: 바닥을 짚을 때 손목을 젖힌다 */
 for(const s of[1,-1]){const k=s<0?'R':'',w=lp(a['wb'+k]??a.wb??0,b['wb'+k]??b.wb??0),h=s<0?14:7,e=s<0?35:34;Q[e]=qm(Q[h],qa(s<0?mir(nA):nA,s*w*D));O[e]=O[h];PV[e]=PIV[h]}
 const M=new Float32Array(NB*12);for(let i=0;i<NB;i++){const c=[X,Y,Z].map(v=>qv(Q[i],v)),p=V.s(O[i],qv(Q[i],PV[i]));for(let r=0;r<3;r++)M.set([c[0][r],c[1][r],c[2][r],p[r]],i*12+r*4)}
 for(const s of[1,-1]){const o=s<0?7:0,m=s<0?mir:v=>v,k=s<0?'R':'',h=7+o;j['G'+k]=from(h,m(at(.632,-.004,.029)));j['X'+k]=qv(Q[h],m(nA));j['W'+k]=O[h];j['E'+k]=O[6+o];j['S'+k]=O[5+o];j['H'+k]=O[8+o];j['N'+k]=O[9+o];j['A'+k]=O[10+o];j['T'+k]=from(10+o,m(J.T));j['q'+k]=Q[9+o];j['f'+k]=Q[10+o]}
 j.P=O[0];j.C=O[2];j.D=O[3];j.Q=Q;j.on=(b0,p)=>from(b0,p);return{M,j}}
/* ---------- WebGL ---------- */
const cv=document.createElement('canvas');let gl=cv.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:false});if(!gl)return{ok:false};
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u}};
const LIT=`vec3 lit(vec3 c,vec3 n,vec3 v,float sp,float gl){vec3 l=normalize(rt*.55+up*.75+v*.65),l2=normalize(-rt*.9+up*.1+v*.25);float d=max(dot(n,l),0.),w=max(dot(n,l2),0.),h=.5+.5*n.y;vec3 r=c*(mix(vec3(.30,.27,.27),vec3(.50,.50,.52),h)+d*vec3(.72,.69,.65)+w*vec3(.13,.14,.17));r+=sp*pow(max(dot(n,normalize(l+v)),0.),gl);r*=1.-.32*pow(1.-max(dot(n,v),0.),2.6);return r;}`;
let body,prop,MB,cnt,GB,cub,cyl,sph,dsk;
let kept;function init(){const m=kept||(kept=mesh());
 body=prog(`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec4 bi;layout(location=3)in vec4 bw;layout(location=4)in vec4 mg;layout(location=5)in float fx;uniform vec4 M[108];uniform mat4 vp;uniform float hot[25];uniform float pump;uniform vec2 hv;out vec3 N;out vec3 W;out vec3 R;out vec4 H;flat out int kd;
 void main(){vec4 r0=vec4(0),r1=vec4(0),r2=vec4(0);for(int k=0;k<4;k++){int b=int(bi[k])*3;r0+=M[b]*bw[k];r1+=M[b+1]*bw[k];r2+=M[b+2]*bw[k];}kd=int(mg.y);float h=kd==0||int(mg.x)==16?hot[int(mg.x)]:0.,y=mg.w/255.;vec4 p=vec4(a+n*h*pump*.005*sin(3.14159*y),1.);W=vec3(dot(r0,p),dot(r1,p),dot(r2,p));N=vec3(dot(r0.xyz,n),dot(r1.xyz,n),dot(r2.xyz,n));H=vec4(h,mg.z/255.,fx,y);R=a;gl_Position=vp*vec4(W,1.);if(kd==3&&mg.x>.5&&abs(mg.x-(a.x>0.?hv.x:hv.y))>.5)gl_Position=vec4(2,2,2,1);}`,
 `in vec3 N;in vec3 W;in vec3 R;in vec4 H;flat in int kd;uniform vec3 eye,rt,up;uniform float pump;out vec4 o;
 float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){float cs=(abs(R.x)-.19)*.70711-(R.y-1.44)*.70711;bool hf=abs(R.x)>.3?cs>.525:R.y<.125;if(hf?kd!=3:(kd==3&&R.y<1.4))discard;vec3 n=normalize(N),v=normalize(eye-W),q=R+3.;if(dot(n,v)<-.25)n=-n;float h=H.x,ao=mix(.30,1.,H.y),m1=ns(q*11.)-.5,m2=ns(q*45.)-.5;
  /* 근육 결: 굵은 다발과 가는 실 */
  float u1=H.z*420.,u2=H.z*1300.,w1=1.-smoothstep(.35,1.1,fwidth(u1)),w2=1.-smoothstep(.35,1.1,fwidth(u2)),f1=(ns(vec3(u1,H.w*7.,3.))-.5)*w1,f2=(ns(vec3(u2,H.w*9.,8.))-.5)*w2,e=min(H.w,1.-H.w),tn=1.-smoothstep(.015,.13,e+f1*.09+f2*.03);
  float ms=kd==0?1.:0.,ht=ms*(1.-tn*.7)*(f1*.0010+f2*.00032);
  vec3 px=dFdx(W),py=dFdy(W),r1=cross(py,n),r2=cross(n,px);float dt=dot(px,r1);vec3 gr=sign(dt)*(dFdx(ht)*r1+dFdy(ht)*r2);n=normalize(abs(dt)*n-gr+1e-12);
  vec3 c;
  if(kd==0){vec3 rest=vec3(.34,.105,.075),on=mix(vec3(.60,.13,.055),vec3(.62,.012,.010),smoothstep(.55,1.,h));c=mix(rest,on,smoothstep(.1,.45,h));c*=1.+m1*.22+m2*.22+f1*.55+f2*.32+.12*pump*h;c=mix(c,mix(vec3(.66,.50,.40),vec3(.72,.34,.24),step(.2,h)),tn*.72);}
  else if(kd==1)c=vec3(.66,.55,.40)*(1.+m1*.2+m2*.2);
  else if(kd==2){c=vec3(.60,.47,.385)*(1.+m1*.15+m2*.15+(ns(vec3(q.x*260.,q.y*40.,q.z*260.))-.5)*.25);c=mix(c,vec3(.62,.05,.035),smoothstep(.1,1.,h)*.62);}
  else{float nl=abs(R.x)>.3?clamp(H.z,0.,1.):0.;c=mix(vec3(.50,.385,.31)*(1.+m1*.08),vec3(.60,.47,.40),nl*.8);}
  vec3 oc=pow(vec3(ao),vec3(.9,1.1,1.15)),l=normalize(rt*.62+up*.85+v*.5),l2=normalize(-rt*.95+up*.25-v*.2),l3=normalize(-rt*.5+v*.8);
  vec3 wr=vec3(.26,.10,.07),d1=clamp((dot(n,l)+wr)/(1.+wr),0.,1.);float d2=max(dot(n,l2),0.),d3=max(dot(n,l3),0.),hm=.5+.5*n.y,nv=max(dot(n,v),0.);
  vec3 L=d1*vec3(1.45,1.36,1.27)*mix(vec3(1.),oc,.75)+(mix(vec3(.16,.12,.11),vec3(.34,.35,.39),hm)+d3*vec3(.24,.23,.22))*oc+d2*vec3(.50,.58,.72)*ao,k=c*L,hv=normalize(l+v),h2=normalize(l2+v);
  float gs=(kd==3?.45:kd==1?.5:1.)*ao*ao*(1.+m2*.6+f1*.5),nh=max(dot(n,hv),0.),fr=.03+.45*pow(1.-nv,5.);k+=gs*((pow(nh,22.)*.10+pow(nh,110.)*.26)*step(0.,dot(n,l))*vec3(1.,.95,.9)+(pow(max(dot(n,h2),0.),16.)*.12+fr*.28*hm)*vec3(.8,.9,1.));
  k=(k*(2.51*k+.03))/(k*(2.43*k+.59)+.14);o=vec4(pow(clamp(k,0.,1.),vec3(1./2.2)),1.);}`);
 prop=prog(`layout(location=0)in vec3 a;layout(location=1)in vec3 n;uniform mat4 vp,m;out vec3 N;out vec3 W;out vec3 A;void main(){vec4 w=m*vec4(a,1.);W=w.xyz;A=a;N=mat3(m)*n;gl_Position=vp*w;}`,`in vec3 N;in vec3 W;in vec3 A;uniform vec3 eye,rt,up;uniform vec4 c;uniform float md;out vec4 o;${LIT}void main(){if(md>1.5){float r=length(A.xz);o=vec4(.12,.09,.08,.34*smoothstep(1.,.0,r));return;}if(md>.5){o=c;return;}vec3 v=normalize(eye-W);o=vec4(lit(c.rgb,normalize(N),v,.28,34.),c.a);}`);
 MB=gl.createVertexArray();gl.bindVertexArray(MB);const B=(l,d,n,z)=>{gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,d instanceof Uint8Array?gl.UNSIGNED_BYTE:d instanceof Int8Array?gl.BYTE:gl.FLOAT,!!z,0,0)};
 B(0,m.P,3);B(1,m.nor,3,1);B(2,m.bi,4);B(3,m.bw,4,1);B(4,m.mg,4);B(5,m.fx,1);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.I,gl.STATIC_DRAW);cnt=m.I.length;api.verts=m.N;
 const geo=(p,n)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);B(0,new Float32Array(p),3);B(1,new Float32Array(n),3);return[v,p.length/3]};
 let p=[],n=[];const tri=(a,b,c,x,y,z)=>{p.push(...a,...b,...c);n.push(...x,...(y||x),...(z||x))};
 for(let k=0;k<3;k++)for(const s of[-1,1]){const c=(u,v)=>{const r=[0,0,0];r[k]=s*.5;r[(k+1)%3]=u*.5;r[(k+2)%3]=v*.5;return r},N=[0,0,0];N[k]=s;tri(c(-1,-1),c(1,-1),c(1,1),N);tri(c(-1,-1),c(1,1),c(-1,1),N)}cub=geo(p,n);
 p=[];n=[];const Cc=28,cs=i=>[Math.cos(i/Cc*2*Math.PI),Math.sin(i/Cc*2*Math.PI)];for(let i=0;i<Cc;i++){const[a,b]=cs(i),[c,d]=cs(i+1);tri([a,-.5,b],[c,-.5,d],[c,.5,d],[a,0,b],[c,0,d],[c,0,d]);tri([a,-.5,b],[c,.5,d],[a,.5,b],[a,0,b],[c,0,d],[a,0,b]);tri([0,.5,0],[a,.5,b],[c,.5,d],Y);tri([0,-.5,0],[a,-.5,b],[c,-.5,d],[0,-1,0])}cyl=geo(p,n);
 p=[];n=[];const sp=(i,k)=>{const t=i/10*Math.PI,f=k/16*2*Math.PI;return[Math.sin(t)*Math.cos(f),Math.cos(t),Math.sin(t)*Math.sin(f)]};for(let i=0;i<10;i++)for(let k=0;k<16;k++){const a=sp(i,k),b=sp(i+1,k),c=sp(i+1,k+1),d=sp(i,k+1);tri(a,b,c,a,b,c);tri(a,c,d,a,c,d)}sph=geo(p,n);
 p=[];n=[];for(let i=0;i<Cc;i++){const[a,b]=cs(i),[c,d]=cs(i+1);tri([0,0,0],[a,0,b],[c,0,d],Y)}dsk=geo(p,n)}
const IR=[.2,.2,.22,1],STL=[.62,.65,.69,1],PAD=[.62,.1,.08,1],CAB=[.16,.16,.18,1];
const mat=(x,y,z,p)=>[...x,0,...y,0,...z,0,...p,1];
const put=(g,m,c,md=0)=>{gl.uniformMatrix4fv(prop.u.m,false,m);gl.uniform4fv(prop.u.c,c);gl.uniform1f(prop.u.md,md);gl.bindVertexArray(g[0]);gl.drawArrays(gl.TRIANGLES,0,g[1])};
const rod=(a,b,r,c)=>{const v=V.s(b,a),L=V.l(v),d=V.m(v,1/L),x=V.n(perp(Math.abs(d[0])<.8?X:Y,d));put(cyl,mat(V.m(x,r),V.m(d,L),V.m(V.x(d,x),r),V.i(a,b,.5)),c)};
const box=(c,s,pt=0,col=PAD)=>{const r=qa(X,pt*D);put(cub,mat(V.m(X,s[0]),V.m(qv(r,Y),s[1]),V.m(qv(r,Z),s[2]),c),col)};
let late=[],ghost=1;const disc=(a,b,r)=>ghost<1?late.push([a,b,r]):rod(a,b,r,IR);
const barb=(c,d,w,pl,r=.225)=>{const p=k=>V.a(c,V.m(d,k));rod(p(-w),p(w),.014,STL);if(pl)for(const s of[-1,1]){disc(p(s*(w-.2)),p(s*(w-.15)),r);disc(p(s*(w-.15)),p(s*(w-.115)),r*.78);rod(p(s*(w-.21)),p(s*(w-.225)),.04,STL)}};
const GEAR={bar(j){const c=V.i(j.G,j.GR,.5);barb(c,V.n(V.s(j.G,j.GR)),1,1)},sbar(j){const c=V.i(j.G,j.GR,.5);barb(c,V.n(V.s(j.G,j.GR)),.72,1,.14)},bar0(j,e,w=.5){const c=V.i(j.G,j.GR,.5),d=V.n(V.s(j.G,j.GR));rod(V.a(c,V.m(d,-w)),V.a(c,V.m(d,w)),.014,STL)},
 back(j){barb(j.on(2,[0,1.485,-.125]),X,1,1)},hip(j){barb(j.on(0,[0,.99,.135]),X,1,1)},
 db(j,e,k){for(const s of k?[k]:['','R']){if(s=='L')continue;const c=j['G'+s],d=j['X'+s],p=t=>V.a(c,V.m(d,t));rod(p(-.13),p(.13),.014,STL);for(const t of[-1,1])rod(p(t*.07),p(t*.155),.055,IR)}},dbL(j){const c=j.G,d=j.X,p=t=>V.a(c,V.m(d,t));rod(p(-.13),p(.13),.014,STL);for(const t of[-1,1])rod(p(t*.07),p(t*.155),.055,IR)},
 cab(j,e,x,y,z){rod(V.i(j.G,j.GR,.5),[x,y,z],.005,CAB);rod([x-.03,y,z],[x+.03,y,z],.05,IR)},cabL(j,e,x,y,z){rod(j.G,[x,y,z],.005,CAB);rod([x-.03,y,z],[x+.03,y,z],.05,IR);GEAR.grip(j,e,1)},cab2(j,e,x,y,z){for(const s of[1,-1]){const g=s>0?j.G:j.GR;rod(g,[x*s,y,z],.005,CAB);rod([x*s-.03,y,z],[x*s+.03,y,z],.05,IR)}GEAR.grip(j)},rope(j,e,x,y,z){const c=V.i(V.i(j.G,j.GR,.5),[x,y,z],.12);rod(j.G,c,.012,CAB);rod(j.GR,c,.012,CAB);rod(c,[x,y,z],.005,CAB);rod([x-.03,y,z],[x+.03,y,z],.05,IR)},
 grip(j,e,one){for(const s of one?['']:['','R'])rod(V.a(j['G'+s],V.m(j['X'+s],-.07)),V.a(j['G'+s],V.m(j['X'+s],.07)),.016,IR)},
 lev(j,e,x,y,z){for(const s of[1,-1]){const g=s>0?j.G:j.GR,X0=j[s>0?'X':'XR'];const o=V.a(g,V.m(X0,-.08));rod(o,[x*s,y,z],.018,STL)}GEAR.grip(j)},
 box(j,e,...a){box(a.slice(0,3),a.slice(3,6),a[6]||0)},st(j,e,...a){box(a.slice(0,3),a.slice(3,6),a[6]||0,STL)},pole(j,e,a,b,r=.03){rod(a,b,r,STL)},
 roll(j,e,f=1,k=0){for(const s of k==1?['']:k==2?['R']:['','R']){const c=V.a(j['A'+s],V.a(qv(j['q'+s],[0,.05,0]),qv(j['q'+s],[0,0,f*.075])));rod(V.a(c,[-.09,0,0]),V.a(c,[.09,0,0]),.042,PAD)}if(!k){const c=V.i(V.a(j.A,qv(j.q,[0,.05,f*.075])),V.a(j.AR,qv(j.qR,[0,.05,f*.075])),.5);rod(V.a(c,[-.2,0,0]),V.a(c,[.2,0,0]),.018,STL)}},
 sled(j){const n=qv(j.f,[0,-1,0]),c=V.a(V.i(j.T,j.TR,.5),V.a(V.m(n,.045),qv(j.f,[0,.02,-.06]))),r=j.f,z=V.n([0,...V.n(j.f?qv(r,Z):Z).slice(1)]),y=V.n([0,n[1],n[2]]);put(cub,mat(V.m(X,.62),V.m(y,.035),V.m(z,.42),c),STL);for(const s of[-1,1])disc(V.a(V.a(c,V.m(y,.1)),[s*.34,0,0]),V.a(V.a(c,V.m(y,.1)),[s*.44,0,0]),.2)},
 knp(j){for(const s of['','R']){const g=s?-1:1,c=V.a(j['N'+s],[-g*.075,.02,-.04]);put(cub,mat(V.m(X,.05),V.m(Y,.17),V.m(Z,.2),c),PAD)}},kntop(j){const c=V.a(V.i(j.N,j.NR,.5),[0,.085,-.05]);rod(V.a(c,[-.26,0,0]),V.a(c,[.26,0,0]),.045,PAD)},
 shp(j){for(const s of[1,-1]){const c=j.on(4+(s<0?7:0),[s*.13,1.51,-.01]);put(cub,mat(V.m(X,.1),V.m(Y,.05),V.m(Z,.2),c),PAD);rod(V.a(c,[0,.02,-.05]),V.a(c,[0,.02,-.55]),.02,STL)}}};
/* 앞뒤 색이 뒤집히지 않게 바깥쪽 법선만 쓴다 */
const persp=(f,a,n,r)=>[f/a,0,0,0,0,f,0,0,0,0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0],mul=(a,b)=>{const o=Array(16).fill(0);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[j*4+i]+=a[k*4+i]*b[j*4+k];return o};
/* 카메라 틀: 처음·끝 자세가 모두 들어오게 */
function frame(id){const f=full(id);if(f.fr)return f.fr;let lo=[9,9,9],hi=[-9,-9,-9];for(const t of[0,.5,1]){const{j}=pose(id,t);for(const k of['G','GR','E','ER','A','AR','T','TR','N','NR','P','D','S','SR'])for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],j[k][i]);hi[i]=Math.max(hi[i],j[k][i])}const h=j.on(3,[0,1.79,0]);for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],h[i]);hi[i]=Math.max(hi[i],h[i])}}const c=V.i(lo,hi,.5);f.pts=[];for(const t of[0,.5,1]){const{j}=pose(id,t);for(const k of['G','GR','E','ER','A','AR','T','TR','N','NR','P','S','SR'])f.pts.push(V.s(j[k],c));f.pts.push(V.s(j.on(3,[0,1.79,0]),c))}return f.fr={c,r:V.l(V.s(hi,lo))/2+.1,h:Math.max(.62,...f.pts.map(p=>Math.hypot(p[0],p[2])))+((f.e.g||[]).some(g=>g=='bar'||g=='back'||g=='hip')?.14:.04),v:(hi[1]-lo[1])/2}}
/* 주로 쓰는 근육의 가운데 (왼쪽 기준) */
const focus=(id,P)=>{const a=mid0[full(id).e.m[0].split(' ')[0]];return a?P.j.on(a.b,a.p):P.j.C};
function render(id,t,o){const w=o.w,h=o.h;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
 const P=pose(id,t),fr=frame(id),a=o.yaw*D,p=(o.pit??8)*D,asp=w/h,F=3.4,b=[Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)],x=V.n(V.x(Y,b)),y=V.x(b,x),pt=full(id).pts,R=o.fit?Math.max(...pt.map(q=>Math.max((Math.abs(V.d(q,x))+.1)*F/asp,(Math.abs(V.d(q,y))+.1)*F)+V.d(q,b))):Math.max(fr.h*F/asp,(fr.v*Math.cos(p)+fr.h*.75*Math.abs(Math.sin(p))+.1)*F)+fr.h*.55,zz=o.zm||0,ct=zz?V.i(fr.c,focus(id,P),zz):fr.c,RR=R*(1-zz)+zz*Math.min(R,.3*F/Math.min(1,asp)+.35),eye=V.a(ct,V.m(b,RR)),vw=[x[0],y[0],b[0],0,x[1],y[1],b[1],0,x[2],y[2],b[2],0,-V.d(x,eye),-V.d(y,eye),-V.d(b,eye),1],vp=mul(persp(F,asp,Math.max(.1,RR-3.5),RR+5),vw),e=EXP[id];
 gl.useProgram(prop.p);const U=pr=>{gl.uniformMatrix4fv(pr.u.vp,false,vp);gl.uniform3fv(pr.u.eye,eye);gl.uniform3fv(pr.u.rt,x);gl.uniform3fv(pr.u.up,y)};U(prop);
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);if(p>-.02){gl.depthMask(false);put(dsk,[fr.r*.95,0,0,0,0,1,0,0,0,0,fr.r*.95,0,fr.c[0],.001,fr.c[2],1],IR,2);gl.depthMask(true)}
 late=[];ghost=1-.85*Math.min(1,Math.max(0,(Math.abs(Math.sin(a))-.45)/.3));
 for(const g of e.g||[])typeof g=='string'?GEAR[g](P.j,e):GEAR[g[0]](P.j,e,...g.slice(1));
 gl.useProgram(body.p);U(body);gl.uniform4fv(body.u.M,P.M);const H=new Float32Array(25);(e.m[1]||'').split(' ').forEach(k=>k&&(H[GN.indexOf(k)]=.5));e.m[0].split(' ').forEach(k=>H[GN.indexOf(k)]=1);gl.uniform1fv(body.u.hot,H);gl.uniform1f(body.u.pump,o.pump||0);gl.uniform2fv(body.u.hv,hands(id));gl.bindVertexArray(MB);gl.drawElements(gl.TRIANGLES,cnt,gl.UNSIGNED_INT,0);
 if(late.length){gl.useProgram(prop.p);gl.depthMask(false);const G=[.2,.2,.22,ghost];late.forEach(q=>rod(q[0],q[1],q[2],G));gl.depthMask(true)}
 if(o.path!==false){gl.useProgram(prop.p);gl.disable(gl.DEPTH_TEST);const k=e.k||'G',f0=full(id),way=f0.way||(f0.way=Array.from({length:19},(_,i)=>pose(id,i/18).j[k])),dot=(q,r,c)=>put(sph,[r,0,0,0,0,r,0,0,0,0,r,0,...q,1],c,1),s=fr.r/.95*(1-.55*zz);if(!o.mark)for(let i=0;i<=18;i++)dot(way[i],.0085*s,[.06,.38,.84,.85]);
  const mk=(q,on)=>{dot(q,.034*s,[1,1,1,.95]);dot(q,.026*s,on?[0,.54,.29,1]:[.06,.38,.84,1])};if(o.mark)mk(P.j[k],1);else{mk(way[0],0);mk(way[18],1)}gl.enable(gl.DEPTH_TEST)}
 gl.disable(gl.BLEND)}
const api={ok:true,k:{V,J,dA,nA,qR,qv,qa,qm,sl,qc,RT,RS,RF},GN,hands,init,render,cv,pose,snap(c,id,t,o){const w=c.width,h=c.height,x=c.getContext('2d');render(id,t,{w,h,...o});x.clearRect(0,0,w,h);x.drawImage(cv,0,0)}};
return api})();
