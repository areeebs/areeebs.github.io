/* Orrery: a dense lit core, thin orbit rings with glowing nodes, and a red intruder that spirals in.
   Same celestial family as the main page rings scene, built as its own object. */
(()=>{
const rnd=(a=1)=>(Math.random()*2-1)*a,gs=()=>(Math.random()+Math.random()+Math.random()-1.5)/1.5,lp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>v<a?a:v>b?b:v;
const RR=[1.0,.8,.62,1.28],RS=[.31,-.23,.17,-.12],RZ=[.12,.2,-.15,.1];
const ringPt=(i,an,T)=>{const x0=RR[i]*Math.cos(an),z0=RR[i]*Math.sin(an),rx=T*RS[i]+i*1.1,rz=T*RZ[i]+i*.7;const y1=-z0*Math.sin(rx),z1=z0*Math.cos(rx);return[x0*Math.cos(rz)-y1*Math.sin(rz),x0*Math.sin(rz)+y1*Math.cos(rz),z1]};
window.Orrery=function(cv,o){
 o=o||{};const ctx=cv.getContext('2d');let W=0,H=0,sc=1;
 const api={active:false,tint:0,tintT:0,shield:0,shieldT:0,flare:0,flareT:0,shard:0,shardT:0,shardR:1.4,shardRT:1.4,build:0,T:0,mx:-9999,my:-9999,onFrame:null};
 const fit=()=>{sc=Math.min(1,Math.sqrt(1.6e6/(innerWidth*innerHeight)));W=Math.floor(innerWidth*sc);H=Math.floor(innerHeight*sc);cv.width=W;cv.height=H};fit();addEventListener('resize',fit);
 const N=o.n||4200,P=[];
 for(let i=0;i<N;i++){const r=Math.random(),p={k:0,x:0,y:0,z:0,w:Math.random(),d:Math.random(),ph:Math.random()*6.283,ox:0,oy:0,vx:0,vy:0,sy:rnd(1.4)};
  const sph=(R)=>{const u=rnd(),a=Math.random()*6.283,s=Math.sqrt(1-u*u);return[s*Math.cos(a)*R,u*R,s*Math.sin(a)*R]};
  if(r<.42){p.k=0;const q=sph(.3*(.86+.14*Math.random()));p.x=q[0];p.y=q[1];p.z=q[2]}
  else if(r<.47){p.k=1;const q=sph(.34+Math.random()*.2);p.x=q[0];p.y=q[1];p.z=q[2]}
  else if(r<.77){p.k=2;p.ri=(Math.random()*4)|0;p.a0=Math.random()*6.283;p.off=rnd(.005)}
  else if(r<.82){p.k=3;p.ri=(Math.random()*4)|0;p.sp=rnd(.1)}
  else if(r<.87){p.k=4;p.j=Math.random()}
  else if(r<.89){p.k=5}
  else if(r<.93){p.k=6;const q=sph(1.2+Math.random()*1.0);p.x=q[0];p.y=q[1]*.8;p.z=q[2]}
  else{p.k=7;if(Math.random()<.5){const l=(1+((Math.random()*8)|0))/9*Math.PI,an=Math.random()*6.283;p.x=.62*Math.sin(l)*Math.cos(an);p.y=.62*Math.cos(l);p.z=.62*Math.sin(l)*Math.sin(an)}else{const m=((Math.random()*12)|0)/12*6.283,l=Math.random()*Math.PI;p.x=.62*Math.sin(l)*Math.cos(m);p.y=.62*Math.cos(l);p.z=.62*Math.sin(l)*Math.sin(m)}}
  P.push(p)}
 let pxs=0,pys=0;
 addEventListener('mousemove',e=>{const r=cv.getBoundingClientRect();api.mx=(e.clientX-r.left)*sc;api.my=(e.clientY-r.top)*sc},{passive:true});
 addEventListener('mouseleave',()=>{api.mx=-9999});
 api.reset=()=>{api.T=0;api.build=0;api.tint=api.tintT=api.shield=api.shieldT=api.flare=api.flareT=api.shard=api.shardT=0;api.shardR=api.shardRT=1.4;P.forEach(p=>{p.ox=p.oy=p.vx=p.vy=0})};
 const B=new Map();
 const put=(x,y,z,r,g,b,al)=>{const q=al>.7?3:al>.45?2:al>.25?1:0,key=((r>>4)<<14)|((g>>4)<<10)|((b>>4)<<6)|(q<<2)|(z>5?2:z>3?1:0);let e=B.get(key);if(!e){e={s:'rgba('+((r>>4)*17)+','+((g>>4)*17)+','+((b>>4)*17)+','+[.28,.5,.78,1][q]+')',z:z>5?7:z>3?3.8:2.2,n:0,pts:[]};B.set(key,e)}e.pts[e.n++]=x;e.pts[e.n++]=y};
 let last=performance.now();
 function frame(now){requestAnimationFrame(frame);const dt=Math.min(.25,(now-last)/1000);last=now;if(!api.active)return;
  api.T+=dt;const T=api.T;if(api.onFrame)api.onFrame(T,api);
  const k1=1-Math.pow(.94,dt*60);for(const a of['tint','shield','flare','shard','shardR'])api[a]+=(api[a+'T']-api[a])*k1;
  api.build=Math.min(1,api.build+dt/(o.buildT||1.6));
  const L=o.layout(W,H),cx=L.cx,cy=L.cy,S=L.S;
  const tx=api.mx>-9000?(api.mx/W-.5):0,ty=api.mx>-9000?(api.my/H-.5):0;pxs+=(tx-pxs)*.05;pys+=(ty-pys)*.05;
  const yaw=T*.17+pxs*1.7,pit=.38+pys*.6+Math.sin(T*.15)*.06,cyw=Math.cos(yaw),syw=Math.sin(yaw),cpt=Math.cos(pit),spt=Math.sin(pit);
  const tn=api.tint,fl=api.flare;
  const ringC=[lp(150,255,tn),lp(185,130,tn),lp(255,116,tn)],nodeC=[lp(235,255,tn),lp(242,170,tn),lp(255,150,tn)];
  ctx.globalCompositeOperation='destination-out';ctx.fillStyle='rgba(0,0,0,'+(.3+(1-api.build)*.3).toFixed(2)+')';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
  const RD=S*.3,mxp=api.mx,myp=api.my,breath=1+.04*Math.sin(T*2.1),sAng=T*1.15,sR=api.shardR;
  const hx=sR*Math.cos(sAng),hz=sR*Math.sin(sAng),hy=Math.sin(T*1.7)*.25*Math.min(1,sR);
  B.forEach(e=>{e.n=0});
  for(let i=0;i<N;i++){const p=P[i];let X=p.x,Y=p.y,Z=p.z,c,dm=1,sz=2.2,core=false;
   const bt=cl(api.build*1.5-p.d*.5,0,1),be=bt*bt*(3-2*bt);
   switch(p.k){
    case 0:core=true;X*=breath;Y*=breath;Z*=breath;break;
    case 1:c=[lp(170,255,tn),lp(190,120,tn),lp(255,110,tn)];dm=.2;X*=breath;Y*=breath;Z*=breath;break;
    case 2:{const an=p.a0+T*(.3+p.ri*.08)*(p.ri%2?-1:1),pt=ringPt(p.ri,an,T);X=pt[0]+p.off;Y=pt[1];Z=pt[2];c=ringC;dm=.55;break}
    case 3:{const an=T*(.55+p.ri*.2)*(p.ri%2?-1:1)+p.ri*2.1+p.sp,pt=ringPt(p.ri,an,T);X=pt[0]+rnd(.012);Y=pt[1]+rnd(.012);Z=pt[2]+rnd(.012);c=nodeC;dm=1.5;sz=p.w<.2?7:3.8;break}
    case 4:{if(api.shard<.02)continue;const a2=sAng-p.j*.9,tr=sR*(1+p.j*.12);X=tr*Math.cos(a2)+rnd(.01);Z=tr*Math.sin(a2)+rnd(.01);Y=hy*(1-p.j)+rnd(.01);c=[255,86,70];dm=api.shard*(1-p.j)*1.2;break}
    case 5:{if(api.shard<.02)continue;X=hx+rnd(.03);Y=hy+rnd(.03);Z=hz+rnd(.03);c=[255,110,86];dm=api.shard*2;sz=p.w<.3?7:3.8;break}
    case 6:c=ringC;dm=.2;X+=Math.sin(T*.3+p.ph)*.03;Y+=Math.cos(T*.25+p.ph)*.03;break;
    default:if(api.shield<.02)continue;c=[170,238,255];dm=api.shield*(.3+.4*Math.sin(T*2.4+p.ph))*.9}
   if(p.k===0||p.k===7){const ib=1-be,an=ib*(2.4+p.w*1.6),ca=Math.cos(an),sa=Math.sin(an),ex=1+ib*(1.1+p.d*.8);const X2=(X*ca+Z*sa)*ex,Z2=(-X*sa+Z*ca)*ex;Y=Y*ex+ib*p.sy*.25;X=X2;Z=Z2;dm*=.2+.8*be}else dm*=be;
   const x1=X*cyw+Z*syw,z1=-X*syw+Z*cyw,y1=Y*cpt-z1*spt,z2=Y*spt+z1*cpt,pp=1/(1+z2*.4);
   if(core){const rr=Math.hypot(x1,y1,z2)||1,sh=cl((x1*-.5+y1*-.55+z2*-.67)/rr/ .95,0,1);dm=(.28+1.15*Math.pow(sh,.8))*(1+fl*.5);c=[255,lp(236-60*(1-sh),180-(1-sh)*60,tn)|0,lp(224-90*(1-sh),160,tn)|0];c=[255,lp(232-80*(1-sh),90,tn),lp(220-110*(1-sh),74,tn)];if(be<1)dm*=.2+.8*be}
   if(dm<.04)continue;
   let sx=cx+x1*S*pp+p.ox,sy=cy+y1*S*pp+p.oy;
   if(mxp>-9000){const dx=sx-mxp,dy=sy-myp,dq=Math.hypot(dx,dy);if(dq<RD&&dq>.5){const w=1-dq/RD,fo=w*w*S*.012;p.vx+=dx/dq*fo-dy/dq*fo*.5;p.vy+=dy/dq*fo+dx/dq*fo*.5;dm*=1+.9*w}}
   p.vx+=-p.ox*.045;p.vy+=-p.oy*.045;p.vx*=.87;p.vy*=.87;p.ox+=p.vx;p.oy+=p.vy;
   const dep=.55+.45*cl(.5-z2*.5,0,1),b=dm*dep*(.85+.45*p.w)*(1+fl*.4)*1.1;
   if(sx<-8||sy<-8||sx>W+8||sy>H+8)continue;
   const r=c[0]*b,g=c[1]*b,bl=c[2]*b,m=Math.max(r,g,bl,1),al=Math.min(1,m/255*1.25),k2=255/m;
   put(sx,sy,sz,(r*k2)|0,(g*k2)|0,(bl*k2)|0,al);
   if(sz>3.5&&al>.5)put(sx,sy,6,(r*k2)|0,(g*k2)|0,(bl*k2)|0,.28);
  }
  B.forEach(e=>{if(!e.n)return;ctx.fillStyle=e.s;ctx.beginPath();const z=e.z,h=z/2;for(let j=0;j<e.n;j+=2)ctx.rect(e.pts[j]-h,e.pts[j+1]-h,z,z);ctx.fill()});
  ctx.globalCompositeOperation='source-over'}
 requestAnimationFrame(frame);
 return api}
})();
