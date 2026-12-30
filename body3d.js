/* 3D 근육 몸. 근육마다 덩어리를 만들어 하나의 피부로 잇고, 뼈대로 움직인다. 바깥 라이브러리는 쓰지 않는다. */
const B3=(()=>{
const V={a:(p,q)=>[p[0]+q[0],p[1]+q[1],p[2]+q[2]],s:(p,q)=>[p[0]-q[0],p[1]-q[1],p[2]-q[2]],m:(p,k)=>[p[0]*k,p[1]*k,p[2]*k],d:(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],x:(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]],l:p=>Math.hypot(p[0],p[1],p[2]),n:p=>{const l=Math.hypot(p[0],p[1],p[2])||1;return[p[0]/l,p[1]/l,p[2]/l]},i:(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t]};
const perp=(v,d)=>V.s(v,V.m(d,V.d(v,d))),mir=v=>[-v[0],v[1],v[2]],D=Math.PI/180;
/* ---------- 뼈대 (선 자세, 팔은 45도) ---------- */
const q=Math.SQRT1_2,dA=[q,-q,0],nA=[q,q,0];
const S0=[.19,1.44,-.01],at=(s,n=0,z=0)=>[S0[0]+dA[0]*s+nA[0]*n,S0[1]+dA[1]*s+nA[1]*n,S0[2]+z];
const J={P:[0,.96,0],L:[0,1.06,-.01],C:[0,1.2,-.015],N:[0,1.49,-.025],K:[.03,1.44,.02],S:S0,E:at(.29),W:at(.55),H:[.095,.93,0],N2:[.115,.5,.01],A:[.12,.085,-.02],T:[.135,.02,.12]};
/* 뼈 번호: 0 골반 1 배 2 가슴 3 머리, 왼쪽 4 쇄골 5 위팔 6 아래팔 7 손 8 허벅지 9 정강이 10 발, 오른쪽 11~17 */
const PIV=[J.P,J.L,J.C,J.N,J.K,J.S,J.E,J.W,J.H,J.N2,J.A];for(let i=4;i<11;i++)PIV.push(mir(PIV[i]));
/* ---------- 근육 덩어리: [이름, 시작, 끝, 굵기(시작, 가운데 부풀기, 끝), 넓이, 넓은 방향, 뼈, 뼈] ---------- */
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],mid=[
['skin',[0,1.13,-.012],[0,1.39,-.018],.078,.012,.07,1.5,X,1,2],['skin',[0,.99,0],[0,1.15,-.005],.08,-.004,.076,1.32,X,0,1],['brief',[-.055,.94,-.005],[.055,.94,-.005],.082,.006,.082,1.05,Y,0,0],
['skin',[0,1.45,-.03],[0,1.57,-.008],.05,-.002,.05,1.05,X,2,3],['skin',[0,1.678,-.03],[0,1.703,.012],.081,0,.078,1,X,3,3],['skin',[0,1.64,.03],[0,1.598,.05],.057,0,.031,1.12,X,3,3],['skin',[0,1.665,.09],[0,1.637,.103],.008,0,.012,1,X,3,3],['skin',[-.034,1.697,.078],[.034,1.697,.078],.013,0,.013,1,X,3,3],['skin',[-.014,1.618,.082],[.014,1.618,.082],.007,0,.007,1,X,3,3]];
const side=[
['skin',[.081,1.685,-.015],[.078,1.65,-.008],.014,0,.009,1.5,Z,3,3],
['trap',[.016,1.56,-.04],[.15,1.472,-.026],.015,.012,.012,1.3,Z,3,4],['trap',[.014,1.5,-.058],[.158,1.462,-.05],.013,.013,.012,1.3,Y,2,4],
['neck',[.05,1.6,-.02],[.018,1.445,.045],.012,.005,.008,1,X,3,2],['neck',[.05,1.56,-.018],[.075,1.462,.005],.012,.003,.01,1,X,3,2],['neck',[.012,1.57,.03],[.014,1.45,.04],.011,.002,.009,1,X,3,2],
['skin',[.025,1.437,.05],[.17,1.468,.018],.011,0,.012,1,X,2,4],
['chest',[.045,1.428,.05],[.212,1.422,.034],.012,.017,.009,1.95,Y,2,5],['chest',[.024,1.4,.064],[.213,1.413,.033],.014,.018,.009,1.95,Y,2,5],['chest',[.022,1.368,.073],[.212,1.405,.031],.015,.019,.009,1.95,Y,2,5],['chest',[.024,1.335,.076],[.21,1.397,.029],.015,.02,.009,1.95,Y,2,5],['chest',[.036,1.302,.072],[.206,1.39,.027],.015,.02,.009,1.95,Y,2,5],
['fdelt',[.135,1.463,.036],at(.15,.006,.024),.012,.022,.009,1.15,nA,4,5],['fdelt',[.168,1.468,.026],at(.158,.018,.016),.013,.023,.009,1.15,nA,4,5],
['sdelt',[.188,1.476,.008],at(.168,.027,.006),.015,.024,.009,1.1,Z,4,5],['sdelt',[.186,1.476,-.022],at(.168,.026,-.008),.015,.024,.009,1.1,Z,4,5],
['rdelt',[.165,1.462,-.046],at(.158,.018,-.018),.013,.022,.009,1.15,nA,4,5],['rdelt',[.135,1.445,-.064],at(.15,.004,-.026),.012,.022,.009,1.15,nA,4,5],
['mid',[.013,1.435,-.078],[.14,1.446,-.074],.012,.01,.011,1.4,Y,2,4],['mid',[.012,1.39,-.087],[.13,1.425,-.082],.012,.011,.011,1.4,Y,2,4],['mid',[.012,1.345,-.09],[.108,1.405,-.088],.01,.011,.011,1.4,Y,2,4],['mid',[.012,1.24,-.084],[.098,1.39,-.09],.008,.01,.011,1.35,X,2,4],
['cuff',[.075,1.37,-.09],[.188,1.42,-.052],.012,.015,.009,1.4,Y,4,5],['cuff',[.085,1.33,-.086],[.19,1.402,-.048],.012,.014,.009,1.4,Y,4,5],['lat',[.1,1.292,-.078],[.206,1.384,-.036],.014,.016,.009,1.2,Y,4,5],
['lat',[.03,1.235,-.082],[.202,1.378,-.032],.012,.02,.009,1.35,[1,-.4,0],2,5],['lat',[.045,1.165,-.074],[.203,1.372,-.028],.014,.021,.009,1.4,[1,-.4,0],1,5],['lat',[.07,1.09,-.06],[.203,1.366,-.022],.014,.022,.009,1.4,[1,-.4,0],1,5],['lat',[.106,1.12,-.028],[.2,1.36,-.012],.012,.023,.009,1.4,Z,1,5],
['ero',[.03,.985,-.068],[.03,1.21,-.08],.024,.008,.015,1.05,X,0,2],
['abs',[.03,1.238,.066],[.041,1.24,.063],.024,0,.022,1,Y,2,2],['abs',[.03,1.185,.07],[.041,1.186,.066],.024,0,.022,1,Y,1,1],['abs',[.03,1.13,.071],[.041,1.131,.067],.024,0,.021,1,Y,1,1],['abs',[.03,1.082,.068],[.021,.985,.068],.024,.004,.013,1,X,1,0],
['obl',[.092,1.2,.05],[.078,1.04,.056],.013,.01,.013,1.5,X,2,0],['obl',[.116,1.2,.014],[.112,1.03,.014],.016,.012,.018,1.8,Z,2,0],['obl',[.1,1.19,-.03],[.1,1.03,-.034],.014,.008,.014,1.5,X,1,0],
...[0,1,2,3].map(i=>['obl',[.114-.003*i,1.335-.034*i,.054],[.146-.004*i,1.362-.03*i,.004],.007,.007,.008,1,Y,2,2]),
['glu',[.045,.995,-.06],[.142,.915,-.045],.026,.026,.02,1.25,X,0,8],['glu',[.045,.95,-.064],[.136,.872,-.048],.032,.028,.02,1.25,X,0,8],['glu',[.1,1.018,-.022],[.146,.905,-.012],.022,.016,.018,1.4,Z,0,8],['glu',[.098,1.0,.022],[.138,.87,.014],.014,.012,.012,1.2,Z,0,8],
['skin',J.H,J.N2,.046,0,.036,1,X,8,8],
['quad',[.1,.915,.046],[.114,.575,.06],.016,.026,.011,1.1,X,8,8],['quad',[.146,.88,.026],[.15,.57,.034],.018,.029,.011,1.15,Z,8,8],['quad',[.126,.86,.03],[.134,.6,.05],.014,.02,.01,1.1,Z,8,8],['quad',[.066,.78,.036],[.082,.545,.05],.012,.019,.022,1.1,Z,8,8],
['skin',[.114,.525,.048],[.115,.49,.045],.02,0,.017,1.1,X,8,9],
['tib',[.1,.98,.05],[.076,.52,.02],.011,.004,.009,1.15,X,0,9],['add',[.03,.905,.02],[.09,.72,.02],.022,.014,.012,1.3,Z,8,8],['add',[.038,.9,-.012],[.08,.58,-.004],.026,.018,.01,1.35,Z,8,8],
['ham',[.112,.865,-.044],[.146,.5,-.03],.019,.026,.009,1.05,X,8,9],['ham',[.09,.868,-.048],[.104,.6,-.052],.016,.024,.012,1,X,8,9],['ham',[.07,.86,-.04],[.084,.485,-.028],.017,.024,.009,1.05,X,8,9],
['skin',J.N2,J.A,.036,0,.027,1,X,9,9],['tib',[.13,.46,.03],[.117,.13,.012],.015,.014,.01,1,X,9,9],
['tib',[.146,.45,.006],[.135,.12,-.018],.012,.012,.008,1,Z,9,9],['calf',[.094,.49,-.026],[.111,.265,-.04],.018,.029,.012,1.1,X,9,9],['calf',[.14,.485,-.026],[.129,.285,-.04],.017,.026,.012,1.1,X,9,9],['sol',[.12,.36,-.03],[.12,.13,-.046],.03,.008,.013,1.15,X,9,9],
['skin',[.12,.1,-.05],[.12,.042,-.052],.014,0,.031,1,X,9,10],['skin',[.12,.05,-.03],[.137,.026,.115],.036,.002,.021,1.3,X,10,10],['skin',[.115,.02,.145],[.165,.02,.125],.018,0,.014,1,X,10,10],['skin',[.122,.085,0],[.13,.045,.06],.032,0,.022,1,X,9,10],
['skin',S0,at(.29),.034,0,.028,1,Z,5,5],
['bi',at(.06,.012,.024),at(.272,.004,.02),.013,.027,.011,1,nA,5,6],['bi',at(.06,-.014,.022),at(.272,-.004,.02),.013,.026,.011,1,nA,5,6],['bra',at(.16,.026,.004),at(.285,.018,.012),.01,.016,.012,1.1,Z,5,6],
['tri',at(.05,-.026,-.018),at(.262,-.006,-.024),.013,.027,.009,1.05,nA,5,5],['tri',at(.07,.02,-.018),at(.255,.01,-.022),.012,.025,.009,1.05,nA,5,5],['tri',at(.16,-.006,-.03),at(.275,.002,-.026),.012,.014,.01,1.2,nA,5,5],['tri',at(.15,-.03,-.006),at(.268,-.016,-.012),.01,.013,.009,1.1,Z,5,5],
['skin',at(.28,0,-.022),at(.3,0,-.018),.016,0,.016,1,nA,5,6],['skin',at(.29),at(.55),.029,0,.022,1.1,nA,6,6],
['fore',at(.225,.026,.01),at(.45,.014,.008),.01,.02,.008,1,Z,5,6],['fore',at(.27,-.014,.02),at(.47,.002,.014),.011,.018,.007,1,nA,6,6],['fore',at(.272,-.026,.008),at(.47,-.012,.008),.011,.018,.007,1,Z,6,6],['fore',at(.275,-.022,-.012),at(.47,-.012,-.008),.01,.017,.007,1,Z,6,6],['fore',at(.27,.022,-.01),at(.48,.012,-.008),.011,.016,.007,1,Z,6,6],['fore',at(.275,.002,-.022),at(.48,.002,-.014),.011,.015,.007,1,nA,6,6],
['skin',at(.545),at(.625),.021,.002,.022,1.6,nA,7,7],...[-.03,-.01,.01,.03].map(n=>['skin',at(.63,n,.004),at(.628,n*.95,.05),.011,0,.0095,1,nA,7,7]),...[-.03,-.01,.01,.03].map(n=>['skin',at(.625,n*.95,.052),at(.595,n*.9,.05),.0095,0,.009,1,nA,7,7]),['skin',at(.575,.034,.012),at(.615,.036,.05),.013,0,.01,1,nA,7,7]];
const BULK={chest:1.35,fdelt:1.3,sdelt:1.35,rdelt:1.25,bi:1.25,tri:1.3,fore:1.2,lat:1.3,trap:1.35,quad:1.15,ham:1.2,calf:1.2,glu:1.15};
const PR=[];const addP=(m,fl)=>{const s=fl?mir:v=>v,b=i=>fl&&i>3?i+7:i,a=s(m[1]),e=s(m[2]),ax=V.s(e,a),L=V.l(ax),d=V.m(ax,1/L);let u=V.n(perp(s(m[7]),d));if(!isFinite(u[0])||V.l(perp(s(m[7]),d))<.01)u=V.n(perp(Math.abs(d[0])<.8?X:Y,d));PR.push({g:m[0],a,d,L,r0:m[3],rm:m[4]*(BULK[m[0]]||1),r1:m[5],w:m[6],u,v:V.x(d,u),A:b(m[8]),B:b(m[9]),e,mid:V.i(a,e,.5),sd:fl?-1:1})};
mid.forEach(m=>{addP(m);PR[PR.length-1].sd=0});side.forEach(m=>{addP(m);addP(m,1)});
const BL={5:[J.S,J.E],6:[J.E,J.W],8:[J.H,J.N2],9:[J.N2,J.A]};
PR.forEach(p=>{const o=p.A>10?p.A-7:p.A,b=BL[o]||BL[p.B>10?p.B-7:p.B],torso=o<5;let c=[0,p.mid[1],-.01];if(!torso&&b){const[s,e]=p.A>10?b.map(mir):b,d=V.n(V.s(e,s));c=V.a(s,V.m(d,V.d(V.s(p.mid,s),d)))}let q=perp(V.s(p.mid,c),p.d);p.o=V.l(q)>.004?V.n(q):p.v;p.sdv=V.x(p.d,p.o);p.rr=(p.r0+p.r1)/2+p.rm;p.ph=Math.abs(p.mid[0]*37+p.mid[1]*53+p.mid[2]*71)%1});
const fib=(p,x,y,z)=>{const a=V.s([x,y,z],p.a),s=V.d(a,p.d);return[Math.atan2(V.d(a,p.sdv),V.d(a,p.o))*p.rr,Math.max(0,Math.min(1,s/p.L))]};
const dist=(p,x,y,z)=>{const a=x-p.a[0],b=y-p.a[1],c=z-p.a[2],s=a*p.d[0]+b*p.d[1]+c*p.d[2],t=s<0?0:s>p.L?1:s/p.L,e=s-t*p.L,U=(a*p.u[0]+b*p.u[1]+c*p.u[2])/p.w,W=a*p.v[0]+b*p.v[1]+c*p.v[2];dist.t=t;return Math.sqrt(e*e+U*U+W*W)-(p.r0+(p.r1-p.r0)*t+p.rm*4*t*(1-t))};
/* ---------- 피부 만들기 ---------- */
const GN=['skin','brief','neck','tib','chest','fdelt','sdelt','rdelt','bi','bra','tri','fore','lat','trap','mid','cuff','ero','abs','obl','glu','quad','ham','add','calf','sol'];
function mesh(fine){const h=fine?.0058:.0072,K=.0038,n0=2*Math.ceil(.74/h)+1,o=[-(n0-1)/2*h,-.02,-.2],n=[n0,Math.ceil(1.83/h),Math.ceil(.4/h)],[nx,ny,nz]=n,F=new Float32Array(nx*ny*nz);
 const hf=(n0-1)/2;for(const p of PR){if(p.sd<0&&Math.min(p.a[0],p.e[0])<-.12&&Math.max(p.a[0],p.e[0])<-.1)continue;const R=Math.max(p.r0,p.r1)+Math.max(0,p.rm)+.028,lo=[],hi=[];for(let k=0;k<3;k++){const w=R*(1+(p.w-1)*Math.abs(p.u[k]));lo[k]=Math.max(0,Math.floor((Math.min(p.a[k],p.e[k])-w-o[k])/h));hi[k]=Math.min(n[k]-1,Math.ceil((Math.max(p.a[k],p.e[k])+w-o[k])/h))}
  lo[0]=Math.max(lo[0],hf);for(let z=lo[2];z<=hi[2];z++)for(let y=lo[1];y<=hi[1];y++)for(let x=lo[0];x<=hi[0];x++){const d=dist(p,o[0]+x*h,o[1]+y*h,o[2]+z*h);if(d<.04)F[x+nx*(y+ny*z)]+=Math.exp(-d/K)}}
 for(let z=0;z<nz;z++)for(let y=0;y<ny;y++){const r=nx*(y+ny*z);for(let x=0;x<hf;x++)F[r+x]=F[r+nx-1-x]}
 for(let i=0;i<F.length;i++)F[i]=F[i]>0?Math.max(-.05,-K*Math.log(F[i])-.0032):.05;
 const id=new Int32Array(nx*ny*nz).fill(-1),P=[],I=[],off=[0,1,nx,nx+1,nx*ny,nx*ny+1,nx*ny+nx,nx*ny+nx+1],ed=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];
 for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){const c=x+nx*(y+ny*z);let m=0;for(let k=0;k<8;k++)if(F[c+off[k]]<0)m|=1<<k;if(!m||m==255)continue;let a=0,b=0,g=0,N=0;for(const[i,j]of ed){if((m>>i&1)==(m>>j&1))continue;const f=F[c+off[i]],t=f/(f-F[c+off[j]]);a+=(i&1)+((j&1)-(i&1))*t;b+=(i>>1&1)+((j>>1&1)-(i>>1&1))*t;g+=(i>>2)+((j>>2)-(i>>2))*t;N++}id[c]=P.length/3;P.push(o[0]+(x+a/N)*h,o[1]+(y+b/N)*h,o[2]+(z+g/N)*h)}
 const quad=(a,b,c,d,f)=>{a=id[a];b=id[b];c=id[c];d=id[d];if(a<0||b<0||c<0||d<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(let z=1;z<nz-1;z++)for(let y=1;y<ny-1;y++)for(let x=1;x<nx-1;x++){const c=x+nx*(y+ny*z),s=F[c]<0;if(s!=F[c+1]<0)quad(c,c-nx,c-nx-nx*ny,c-nx*ny,!s);if(s!=F[c+nx]<0)quad(c,c-nx*ny,c-1-nx*ny,c-1,!s);if(s!=F[c+nx*ny]<0)quad(c,c-1,c-1-nx,c-nx,!s)}
 const N=P.length/3,nor=new Float32Array(N*3),bi=new Uint8Array(N*4),bw=new Float32Array(N*4),mg=new Uint8Array(N*2),mw=new Float32Array(N*2),fb=new Float32Array(N*3);
 const f=(x,y,z)=>{x=(x-o[0])/h;y=(y-o[1])/h;z=(z-o[2])/h;const a=x|0,b=y|0,c=z|0;x-=a;y-=b;z-=c;const i=a+nx*(b+ny*c),l=(p,q,t)=>p+(q-p)*t;return l(l(l(F[i],F[i+1],x),l(F[i+nx],F[i+nx+1],x),y),l(l(F[i+nx*ny],F[i+nx*ny+1],x),l(F[i+nx*ny+nx],F[i+nx*ny+nx+1],x),y),z)};
 const B=new Float64Array(18);
 for(let i=0;i<N;i++){const x=P[i*3],y=P[i*3+1],z=P[i*3+2],e=.006,g=V.n([f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)]);nor.set(g,i*3);B.fill(0);let d1=9,d2=9,g1=0,g2=0;
  for(const p of PR){if(p.sd&&p.sd*x<-.012)continue;const mx=x-p.mid[0],my=y-p.mid[1],mz=z-p.mid[2],mr=p.L/2+.15;if(mx*mx+my*my+mz*mz>mr*mr)continue;const d=dist(p,x,y,z);if(d>.1)continue;const t=dist.t,w=Math.exp(-d/.0115),s=t*t*(3-2*t);B[p.A]+=w*(1-s);B[p.B]+=w*s;if(d<d1){d2=d1;g2=g1;d1=d;g1=p}else if(d<d2){d2=d;g2=p}}
  const o4=[...B.keys()].sort((a,b)=>B[b]-B[a]).slice(0,4);let s=0;o4.forEach(k=>s+=B[k]);o4.forEach((k,j)=>{bi[i*4+j]=k;bw[i*4+j]=B[k]/s});
  mg[i*2]=GN.indexOf(g1.g);mg[i*2+1]=g2?GN.indexOf(g2.g):0;const k=g1.g==g2.g?(q=>q+(1-q)*Math.min(1,(d2-d1)/.0105))(g1.g=='chest'?.56:.24):Math.min(1,(d2-d1)/.0125),fz=g1.g=='skin'||g1.g=='brief'?0:1,ff=fib(g1,x,y,z);fb[i*3]=ff[0]+g1.ph;fb[i*3+1]=g1.g=='abs'?.5:ff[1];fb[i*3+2]=fz*(g1.g=='abs'?.75:1);mw[i*2]=.5+.5*k;mw[i*2+1]=g1.g=='skin'&&g2.g=='skin'?1:k}
 return{P:new Float32Array(P),I:new Uint32Array(I),nor,bi,bw,mg,mw,fb,N}}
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
const cache={};
function full(id){if(cache[id])return cache[id];const e=EXP[id],a={...DEF,...e.b,...e.s},b={...DEF,...e.b,...e.e};return cache[id]={a,b,l:ends(a,b,1),r:ends(a,b,-1),e}}
const ik=(o,t,l1,l2,pole)=>{let v=V.s(t,o),L=V.l(v);const m=(l1+l2)*.9985;if(L>m){v=V.m(v,m/L);L=m}const d=V.m(v,1/L),c=(l1*l1+L*L-l2*l2)/(2*l1*L),p=V.n(perp(pole,d)),A=V.a(V.m(d,c),V.m(p,Math.sqrt(Math.max(0,1-c*c))));return[A,V.n(V.s(v,V.m(A,l1))),p]};
function pose(id,t){const f=full(id),{a,b}=f,lp=(p,q)=>p+(q-p)*t,tp=lp(a.tp,b.tp),cp=lp(a.cp??a.tp,b.cp??b.tp),hd=lp(a.hd??-a.tp*.12,b.hd??-b.tp*.12),Q=Array(18),O=Array(18),j={};
 Q[0]=qa(X,tp*D);Q[1]=qa(X,(tp+cp)/2*D);Q[2]=qa(X,cp*D);Q[3]=qa(X,(cp+hd)*D);O[0]=[0,0,0];
 const from=(b0,p)=>V.a(O[b0],qv(Q[b0],V.s(p,PIV[b0])));O[1]=from(0,PIV[1]);O[2]=from(1,PIV[2]);O[3]=from(2,PIV[3]);
 const arm=(s,U,W,ov)=>{const o=s<0?7:0,m=s<0?mir:v=>v,up=V.d(U,qv(Q[2],Y)),el=Math.asin(Math.max(-1,Math.min(1,up)))/D+45;Q[4+o]=qm(Q[2],qa(Z,s*Math.max(-7,el*.2)*D));O[4+o]=from(2,PIV[4+o]);O[5+o]=from(4+o,PIV[5+o]);return O[5+o]};
 const hand=(s,W,th)=>{const o=s<0?7:0,m=s<0?mir:v=>v;Q[7+o]=qR(W,V.l(perp(th,V.n(W)))<.05?V.a(th,[.02,.05,.03]):th,m(dA),m(nA));Q[6+o]=sl(Q[6+o],Q[7+o],.45)};
 const legs=(s)=>{const o=s<0?7:0,m=s<0?mir:v=>v,F=s<0?f.r:f.l;Q[8+o]=sl(...F.tl,t);Q[9+o]=sl(...F.sl,t);O[8+o]=from(0,PIV[8+o])};
 const foot=(s)=>{const o=s<0?7:0,m=s<0?mir:v=>v,F=s<0?f.r:f.l,k=Q[9+o];O[9+o]=from(8+o,PIV[9+o]);O[10+o]=from(9+o,PIV[10+o]);const d=V.n(V.i(...F.ft,t));Q[10+o]=qR(d,V.m(qv(k,m(RS)),-1),m(RF),Y)};
 for(const s of[1,-1]){const o=s<0?7:0,m=s<0?mir:v=>v,F=s<0?f.r:f.l;Q[5+o]=sl(...F.ua,t);Q[6+o]=sl(...F.fa,t);arm(s,qv(Q[5+o],m(dA)));O[6+o]=from(5+o,PIV[6+o]);const W=qv(Q[6+o],m(dA));hand(s,W,V.i(...F.th,t));O[7+o]=V.a(O[6+o],V.m(W,LF));legs(s);foot(s)}
 const pt={P:()=>O[0],A:()=>O[10],AR:()=>O[17],T:()=>from(10,J.T),W:()=>O[7]},an=a.an||['A',.085,0],bn=b.an||an,g=pt[an[0]](),mv=[0,lp(an[1],bn[1])-g[1],lp(an[2],bn[2])-g[2]];for(let i=0;i<18;i++)O[i]=V.a(O[i],mv);
 for(const s of[1,-1]){const o=s<0?7:0,m=s<0?mir:v=>v,F=s<0?f.r:f.l,k=s<0?'R':'';const ha=a['hh'+k]||(s<0&&a.hh&&mir(a.hh)),hb=b['hh'+k]||(s<0&&b.hh&&mir(b.hh));
  if(ha){const T=V.i(ha,hb,t),pl=m(V.i(a.po||[.6,0,-1],b.po||[.6,0,-1],t));let U,W,p;for(let n=0;n<3;n++){[U,W,p]=ik(O[5+o],T,LA,LF,pl);arm(s,U)}const fr=V.m(p,-1);Q[5+o]=qR(U,fr,m(dA),Z);Q[6+o]=qR(W,V.x(V.x(U,fr),W),m(dA),Z);O[6+o]=from(5+o,PIV[6+o]);hand(s,W,V.i(...F.th,t));O[7+o]=V.a(O[6+o],V.m(W,LF))}
  const fa=a['ff'+k]||(s<0&&a.ff&&mir(a.ff)),fb=b['ff'+k]||(s<0&&b.ff&&mir(b.ff));if(fa){const T=V.i(fa,fb,t),[U,W,p]=ik(O[8+o],T,LT,LS,m(a.kp||[.25,.3,1]));Q[8+o]=qR(U,p,m(RT),Z);Q[9+o]=qR(W,V.x(V.x(U,p),W),m(RS),Z);foot(s)}}
 const M=new Float32Array(18*12);for(let i=0;i<18;i++){const c=[X,Y,Z].map(v=>qv(Q[i],v)),p=V.s(O[i],qv(Q[i],PIV[i]));for(let r=0;r<3;r++)M.set([c[0][r],c[1][r],c[2][r],p[r]],i*12+r*4)}
 for(const s of[1,-1]){const o=s<0?7:0,m=s<0?mir:v=>v,k=s<0?'R':'',h=7+o;j['G'+k]=from(h,m(at(.6,0,.03)));j['X'+k]=qv(Q[h],m(nA));j['W'+k]=O[h];j['E'+k]=O[6+o];j['S'+k]=O[5+o];j['H'+k]=O[8+o];j['N'+k]=O[9+o];j['A'+k]=O[10+o];j['T'+k]=from(10+o,m(J.T));j['q'+k]=Q[9+o];j['f'+k]=Q[10+o]}
 j.P=O[0];j.C=O[2];j.D=O[3];j.Q=Q;j.on=(b0,p)=>from(b0,p);return{M,j}}
/* ---------- WebGL ---------- */
const cv=document.createElement('canvas');let gl=cv.getContext('webgl2',{antialias:true,alpha:true,preserveDrawingBuffer:false});if(!gl)return{ok:false};
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
const prog=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const k=gl.getActiveUniform(p,i).name.replace('[0]','');u[k]=gl.getUniformLocation(p,k)}return{p,u}};
const LIT=`vec3 lit(vec3 c,vec3 n,vec3 v,float sp,float gl){vec3 l=normalize(rt*.55+up*.75+v*.65),l2=normalize(-rt*.9+up*.1+v*.25);float d=max(dot(n,l),0.),w=max(dot(n,l2),0.),h=.5+.5*n.y;vec3 r=c*(mix(vec3(.30,.27,.27),vec3(.50,.50,.52),h)+d*vec3(.72,.69,.65)+w*vec3(.13,.14,.17));r+=sp*pow(max(dot(n,normalize(l+v)),0.),gl);r*=1.-.32*pow(1.-max(dot(n,v),0.),2.6);return r;}`;
let body,prop,MB,cnt,GB,cub,cyl,sph,dsk;
let kept;function init(){const m=kept||(kept=mesh(!matchMedia('(pointer:coarse)').matches||(navigator.hardwareConcurrency||4)>=6));
 body=prog(`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=2)in vec4 bi;layout(location=3)in vec4 bw;layout(location=4)in vec2 mg;layout(location=5)in vec2 mw;layout(location=6)in vec3 fb;out vec3 fi;uniform vec4 M[54];uniform mat4 vp;uniform float hot[25];uniform float pump;out vec3 N;out vec3 W;out vec2 H;out vec3 R;out float br;
 void main(){vec4 r0=vec4(0),r1=vec4(0),r2=vec4(0);for(int k=0;k<4;k++){int b=int(bi[k])*3;r0+=M[b]*bw[k];r1+=M[b+1]*bw[k];r2+=M[b+2]*bw[k];}int g=int(mg.x),g2=int(mg.y);float h=mix(hot[g2],hot[g],mw.x);vec4 p=vec4(a+n*max(h,0.)*pump*.0045*mw.y,1.);W=vec3(dot(r0,p),dot(r1,p),dot(r2,p));N=vec3(dot(r0.xyz,n),dot(r1.xyz,n),dot(r2.xyz,n));H=vec2(h,mw.y);fi=fb;R=a;br=g==1||g==3||g==19||g==22||g==21||g==20||g==0||g==16||g==18?1.:0.;gl_Position=vp*vec4(W,1.);}`,
 `in vec3 N;in vec3 W;in vec2 H;in vec3 R;in vec3 fi;in float br;uniform vec3 eye,rt,up;uniform float pump;out vec4 o;${LIT}void main(){vec3 n=normalize(N),v=normalize(eye-W);float e=smoothstep(.02,.8,H.y);
 float ms=smoothstep(.3,.9,fi.z),tn=1.-smoothstep(.03,.17,min(fi.y,1.-fi.y));
 float bz=smoothstep(.852+abs(R.x)*.35,.856+abs(R.x)*.35,R.y)*smoothstep(1.004,1.,R.y)*br*step(abs(R.x),.24);ms*=1.-bz;
 float a1=fi.x*900.+sin(fi.y*9.)*.5,a2=fi.x*2300.,w1=1.-smoothstep(.7,2.4,fwidth(a1)),w2=1.-smoothstep(.7,2.2,fwidth(a2));
 float am=ms*smoothstep(.25,.8,H.y)*(1.-.55*tn),s1=sin(a1),s2=sin(a2),ht=(s1*.00042*w1+s2*.00014*w2)*am;
 vec3 px=dFdx(W),py=dFdy(W),r1=cross(py,n),r2=cross(n,px);float dt=dot(px,r1);vec3 gr=sign(dt)*(dFdx(ht)*r1+dFdy(ht)*r2);n=normalize(abs(dt)*n-gr);
 vec3 c=mix(vec3(.87,.68,.56),vec3(.80,.53,.43),ms);c=mix(c,vec3(.93,.82,.71),ms*tn*.75);c*=1.+am*(s1*.07*w1+s2*.04*w2);
float x=abs(R.x);float s=smoothstep(.852+x*.35,.856+x*.35,R.y)*smoothstep(1.004,1.,R.y)*br;c=mix(c,vec3(.17,.18,.21),s*step(x,.24));float h=clamp(H.x,0.,1.);vec3 red=mix(vec3(.93,.45,.36),vec3(.80,.10,.07),smoothstep(.45,1.,h));red*=1.+.12*pump;red*=1.+am*(s1*.10*w1+s2*.05*w2);red=mix(red,vec3(.93,.72,.62),tn*.5);c=mix(c,red,smoothstep(.12,.42,h));c*=mix(vec3(.47,.31,.27),vec3(1.),e);o=vec4(lit(c,n,v,.13,22.),1.);}`);
 prop=prog(`layout(location=0)in vec3 a;layout(location=1)in vec3 n;uniform mat4 vp,m;out vec3 N;out vec3 W;out vec3 A;void main(){vec4 w=m*vec4(a,1.);W=w.xyz;A=a;N=mat3(m)*n;gl_Position=vp*w;}`,`in vec3 N;in vec3 W;in vec3 A;uniform vec3 eye,rt,up;uniform vec4 c;uniform float md;out vec4 o;${LIT}void main(){if(md>1.5){float r=length(A.xz);o=vec4(.12,.09,.08,.34*smoothstep(1.,.0,r));return;}if(md>.5){o=c;return;}vec3 v=normalize(eye-W);o=vec4(lit(c.rgb,normalize(N),v,.28,34.),c.a);}`);
 MB=gl.createVertexArray();gl.bindVertexArray(MB);const B=(l,d,n)=>{gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,n,d instanceof Uint8Array?gl.UNSIGNED_BYTE:gl.FLOAT,false,0,0)};
 B(0,m.P,3);B(1,m.nor,3);B(2,m.bi,4);B(3,m.bw,4);B(4,m.mg,2);B(5,m.mw,2);B(6,m.fb,3);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,m.I,gl.STATIC_DRAW);cnt=m.I.length;api.verts=m.N;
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
const focus=(id,P)=>{const g=full(id).e.m[0].split(' ')[0],l=PR.filter(p=>p.g==g&&p.sd>=0);let s=[0,0,0];for(const p of l){const w=P.j.on(p.A,p.mid);s=V.a(s,w)}s=V.m(s,1/l.length);return s};
function render(id,t,o){const w=o.w,h=o.h;if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);
 const P=pose(id,t),fr=frame(id),a=o.yaw*D,p=(o.pit??8)*D,asp=w/h,F=3.4,b=[Math.sin(a)*Math.cos(p),Math.sin(p),Math.cos(a)*Math.cos(p)],x=V.n(V.x(Y,b)),y=V.x(b,x),pt=full(id).pts,R=o.fit?Math.max(...pt.map(q=>Math.max((Math.abs(V.d(q,x))+.1)*F/asp,(Math.abs(V.d(q,y))+.1)*F)+V.d(q,b))):Math.max(fr.h*F/asp,(fr.v*Math.cos(p)+fr.h*.75*Math.abs(Math.sin(p))+.1)*F)+fr.h*.55,zz=o.zm||0,ct=zz?V.i(fr.c,focus(id,P),zz):fr.c,RR=R*(1-zz)+zz*Math.min(R,.3*F/Math.min(1,asp)+.35),eye=V.a(ct,V.m(b,RR)),vw=[x[0],y[0],b[0],0,x[1],y[1],b[1],0,x[2],y[2],b[2],0,-V.d(x,eye),-V.d(y,eye),-V.d(b,eye),1],vp=mul(persp(F,asp,Math.max(.1,RR-3.5),RR+5),vw),e=EXP[id];
 gl.useProgram(prop.p);const U=pr=>{gl.uniformMatrix4fv(pr.u.vp,false,vp);gl.uniform3fv(pr.u.eye,eye);gl.uniform3fv(pr.u.rt,x);gl.uniform3fv(pr.u.up,y)};U(prop);
 gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);if(p>-.02){gl.depthMask(false);put(dsk,[fr.r*.95,0,0,0,0,1,0,0,0,0,fr.r*.95,0,fr.c[0],.001,fr.c[2],1],IR,2);gl.depthMask(true)}
 late=[];ghost=1-.85*Math.min(1,Math.max(0,(Math.abs(Math.sin(a))-.45)/.3));
 for(const g of e.g||[])typeof g=='string'?GEAR[g](P.j,e):GEAR[g[0]](P.j,e,...g.slice(1));
 gl.useProgram(body.p);U(body);gl.uniform4fv(body.u.M,P.M);const H=new Float32Array(25);(e.m[1]||'').split(' ').forEach(k=>k&&(H[GN.indexOf(k)]=.5));e.m[0].split(' ').forEach(k=>H[GN.indexOf(k)]=1);gl.uniform1fv(body.u.hot,H);gl.uniform1f(body.u.pump,o.pump||0);gl.bindVertexArray(MB);gl.drawElements(gl.TRIANGLES,cnt,gl.UNSIGNED_INT,0);
 if(late.length){gl.useProgram(prop.p);gl.depthMask(false);const G=[.2,.2,.22,ghost];late.forEach(q=>rod(q[0],q[1],q[2],G));gl.depthMask(true)}
 if(o.path!==false){gl.useProgram(prop.p);gl.disable(gl.DEPTH_TEST);const k=e.k||'G',f0=full(id),way=f0.way||(f0.way=Array.from({length:19},(_,i)=>pose(id,i/18).j[k])),dot=(q,r,c)=>put(sph,[r,0,0,0,0,r,0,0,0,0,r,0,...q,1],c,1),s=fr.r/.95*(1-.55*zz);if(!o.mark)for(let i=0;i<=18;i++)dot(way[i],.0085*s,[.06,.38,.84,.85]);
  const mk=(q,on)=>{dot(q,.034*s,[1,1,1,.95]);dot(q,.026*s,on?[0,.54,.29,1]:[.06,.38,.84,1])};if(o.mark)mk(P.j[k],1);else{mk(way[0],0);mk(way[18],1)}gl.enable(gl.DEPTH_TEST)}
 gl.disable(gl.BLEND)}
const api={ok:true,GN,init,render,cv,pose,snap(c,id,t,o){const w=c.width,h=c.height,x=c.getContext('2d');render(id,t,{w,h,...o});x.clearRect(0,0,w,h);x.drawImage(cv,0,0)}};
return api})();
