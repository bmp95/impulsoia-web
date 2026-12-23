/**
 * LAS PIEZAS QUE IMPRIME LA PRENSA
 *
 * Cada pieza es un volumen descrito con matemáticas (un campo de distancias),
 * no un modelo descargado: por eso la animación entera pesa menos que una foto
 * y se ve igual de nítida en un móvil que en una pantalla 4K.
 *
 * Cada una define dos funciones en GLSL:
 *   forma(p)    distancia al volumen
 *   naranja(p)  cuánta tinta naranja lleva ese punto: es «la IA» dentro de la
 *               herramienta, siempre en movimiento
 *
 * Para añadir un oficio: copia una pieza, dale nombre, y añade su postura en
 * POSES y su línea en OFICIOS (fondos.ts).
 */

export type Forma =
  | "red" | "llave" | "muela" | "tijeras" | "campana" | "mancuerna" | "telefono" | "silla";

/** Triángulo que cubre todo el lienzo, sin geometría que subir. */
export const VERT = `#version 300 es
void main(){vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(p*2.-1.,0.,1.);}`;

const COMUN = `#version 300 es
precision highp float;
uniform float uLado,uEsc,uT,uNoche,uPot;uniform mat3 uRot;out vec4 sal;
mat2 G(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
float caja(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float caja2(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
float hexa(vec2 p,float r){const vec3 k=vec3(-.866025404,.5,.577350269);p=abs(p);p-=2.*min(dot(k.xy,p),0.)*k.xy;p-=vec2(clamp(p.x,-k.z*r,k.z*r),r);return length(p)*sign(p.y);}
float cil(vec3 p,float r,float h,float e){vec2 d=vec2(length(p.xz)-r,abs(p.y)-h)+e;return min(max(d.x,d.y),0.)+length(max(d,0.))-e;}
float cap(vec3 p,vec3 b,float r){return length(p-b*clamp(dot(p,b)/dot(b,b),0.,1.))-r;}
float cono(vec3 p,vec3 a,vec3 b,float ra,float rb){vec3 u=p-a,v=b-a;float h=clamp(dot(u,v)/dot(v,v),0.,1.);return (length(u-v*h)-mix(ra,rb,h))*.94;}
float lam(float d,float z,float h,float e){vec2 w=vec2(d,abs(z)-h)+e;return min(max(w.x,w.y),0.)+length(max(w,0.))-e;}
`;

/** El plegado del espacio que dibuja la red: calcula un nodo y salen los doce. */
const RED = `
const vec3 nc=vec3(-.5,-.809016994,.309016994);const vec3 V=vec3(0.,.42101,1.10222);
vec3 pliega(vec3 p){for(int i=0;i<5;i++){p.xy=abs(p.xy);p-=2.*min(0.,dot(p,nc))*nc;}return p;}
`;

export const PIEZAS: Record<Forma, string> = {
  // La IA antes de instalarse: un icosaedro de neuronas con un núcleo que late.
  red: `${RED}
float forma(vec3 p){
  float n=length(p)-mix(.20,.40,uPot)-.032*uPot*sin(p.x*9.+uT*3.)*sin(p.y*9.)*sin(p.z*9.+uT*2.);
  vec3 q=pliega(p),e=q-V;
  float l=min(length(e-min(0.,e.x)*vec3(1,0,0)),min(length(e-min(0.,e.y)*vec3(0,1,0)),length(e-min(0.,dot(e,nc))*nc)))-.042;
  return min(n,min(smin(length(e)-.150,l,.07),cap(q,V,.030)));}
float naranja(vec3 p){
  float r=length(p);if(r<.50)return .94*uPot;
  vec3 q=pliega(p);
  if(length(q-V)<.20)return uPot*smoothstep(.70,.94,sin(dot(normalize(p),vec3(15.,21.,27.))+uT*1.7));
  return r<1.04?uPot*smoothstep(.17,.07,abs(fract(r*.85-uT*.5)-.5)):0.;}`,

  // Taller mecánico
  llave: `
vec2 L(vec2 p){return G(-.55)*p;}
float forma(vec3 p){
  p.xy=L(p.xy);vec2 q=p.xy;
  float d=caja2(q,vec2(.150,.98))-.03;
  vec2 h=q-vec2(0.,1.06),s=G(.30)*h;
  float c=max(length(h)-.46,-(caja2(s-vec2(0.,.36),vec2(.205,.46))-.02));
  vec2 r=q-vec2(0.,-1.10);
  d=smin(smin(d,c,.14),length(r)-.40,.14);d=max(d,-hexa(r,.215));
  return max(lam(d,p.z,.150,.045),-lam(caja2(q,vec2(.075,.66))-.02,abs(p.z)-.150,.038,.01));}
float naranja(vec3 p){p.xy=L(p.xy);float w=fract(p.y*.75-uT*.55);
  return caja2(p.xy,vec2(.105,.70))<0.&&abs(p.z)<.142?.25+.75*smoothstep(0.,.06,w)*smoothstep(.75,.25,w):0.;}`,

  // Clínica dental
  muela: `
float forma(vec3 p){
  p.y-=.10;vec3 q=p-vec3(0.,.42,0.);
  float c=caja(q,vec3(.74,.50,.62),.36);
  c=smin(c,length(vec3(abs(q.x)-.36,q.y-.40,abs(q.z)-.28))-.30,.22);
  c=smax(c,-(length(q-vec3(0.,.86,0.))-.34),.22);
  return smin(c,cono(vec3(abs(p.x),p.yz),vec3(.40,.12,0.),vec3(.44,-1.18,-.05),.33,.10),.30)*.95;}
float naranja(vec3 p){
  float g=abs(dot(sin(p*4.4+.7),cos(p.yzx*4.4+.7)))/4.4,w=fract(dot(p,vec3(.35,.60,.28))-uT*.34);
  return smoothstep(.062,.026,g)*(.22+.78*smoothstep(0.,.12,w)*smoothstep(.62,.18,w));}`,

  // Peluquería: abre y cierra. Gira sobre el tornillo, pero se centra algo más
  // arriba: los mangos bajan más de lo que suben las hojas
  tijeras: `
float media(vec3 p,float a){
  p.xy=G(a)*p.xy;vec2 q=p.xy,v=vec2(-.36,-.78),u=q-vec2(0.,-.05);
  float an=.155*(1.-smoothstep(-.1,1.45,q.y)*.88);
  float h=max(abs(q.x-.02)-an,max(-q.y-.18,q.y-1.42));
  float s=length(u-v*clamp(dot(u,v)/dot(v,v),0.,1.))-.095;
  vec2 o=(G(-.35)*(q-vec2(-.46,-1.06)))*vec2(1.,.80);
  return lam(smin(smin(h,s,.08),abs(length(o)-.30)-.088,.10),p.z,.056,.022)*.86;}
float forma(vec3 p){
  p*=1.12;p.y-=.10;float a=-.21-.15*sin(uT*3.2);
  return min(min(media(p-vec3(0.,0.,.060),a),media(vec3(-p.x,p.y,p.z+.060),a)),cil(p.xzy,.092,.160,.03))*.89;}
float naranja(vec3 p){p*=1.12;p.y-=.10;return length(p.xy)<.105?1.:smoothstep(-.56,-.64,p.y);}`,

  // Restaurante: se levanta la campana y debajo está el núcleo
  campana: `
float forma(vec3 p){
  p.y+=.42;float ab=smoothstep(.35,.95,.5+.5*sin(uT*1.1));
  float d=min(cil(p+vec3(0.,.07,0.),1.34,.055,.045),cil(p+vec3(0.,.17,0.),.86,.05,.04));
  vec3 q=p+vec3(1.02,0.,0.);q.xy=G(.46*ab)*q.xy;q.x-=1.02;
  d=min(d,max(abs(length(q)-1.02)-.035,.02-q.y));
  d=min(d,min(length(q-vec3(0.,1.20,0.))-.135,cil(q-vec3(0.,1.07,0.),.06,.06,.02)));
  return min(d,length(p-vec3(0.,.34,0.))-.38-.02*sin(uT*4.))*.9;}
float naranja(vec3 p){p.y+=.42;return length(p-vec3(0.,.34,0.))<.43?.95:0.;}`,

  // Gimnasio
  mancuerna: `
float forma(vec3 p){
  p.xy=G(.42)*p.xy;vec3 q=p.yxz;float s=abs(q.y);
  float b=min(cil(q,.105,1.30,.03),cil(q,.150,.42,.04)-.010*sin(q.y*62.));
  return min(min(b,cil(vec3(q.x,s-.62,q.z),.70,.120,.05)),min(cil(vec3(q.x,s-.88,q.z),.53,.100,.045),cil(vec3(q.x,s-1.07,q.z),.20,.06,.02)))*.95;}
float naranja(vec3 p){p.xy=G(.42)*p.xy;float s=abs(p.x),r=length(p.yz);
  if(s<.46&&r<.20)return .3+.7*smoothstep(0.,.3,sin(p.x*13.-uT*5.));
  return s>.70&&r>.44&&r<.60?.9:0.;}`,

  // «Nos sentamos en tu silla»: la IA, sentada en la del cliente
  silla: `${RED}
float forma(vec3 p){
  vec3 q=vec3(abs(p.x)-.54,p.yz);
  float d=caja(p+vec3(0.,.10,0.),vec3(.64,.065,.57),.04);
  d=min(d,caja(q-vec3(0.,-.73,.48),vec3(.058,.58,.058),.02));
  vec3 b=q;b.z+=.50+.16*max(p.y+.1,0.);
  d=min(d,caja(b-vec3(0.,-.02,0.),vec3(.058,1.28,.050),.02));
  vec3 r=vec3(p.x,p.y,b.z);
  d=min(d,min(caja(r-vec3(0.,1.06,0.),vec3(.54,.15,.035),.02),caja(r-vec3(0.,.70,0.),vec3(.54,.07,.030),.02)));
  d=min(d,min(caja(vec3(q.x,p.y+.80,p.z),vec3(.030,.035,.48),.01),caja(p+vec3(0.,.62,-.48),vec3(.52,.035,.030),.01)));
  vec3 k=(p-vec3(0.,.47,.03))/.37,m=pliega(k),e=m-V;
  float l=min(length(e-min(0.,e.x)*vec3(1,0,0)),min(length(e-min(0.,e.y)*vec3(0,1,0)),length(e-min(0.,dot(e,nc))*nc)))-.060;
  float n=min(length(k)-.50-.04*sin(k.x*9.+uT*3.)*sin(k.y*9.)*sin(k.z*9.+uT*2.),min(length(e)-.17,l));
  return min(d*.97,n*.37);}
float naranja(vec3 p){
  vec3 k=(p-vec3(0.,.47,.03))/.37;float r=length(k);
  if(r<.62)return .94;if(r>1.40)return 0.;
  return length(pliega(k)-V)<.22?smoothstep(.10,.80,sin(dot(normalize(k),vec3(15.,21.,27.))+uT*1.7)):0.;}`,

  // La llamada que nadie coge: vibra mientras suena (uPot)
  telefono: `
vec2 T(vec2 p){return G(.62)*p;}
float forma(vec3 p){
  p.xy=T(p.xy);p.x+=sin(uT*44.)*.016*uPot;
  vec3 q=p;q.y-=.46-.40*q.x*q.x;
  vec3 c=vec3(abs(p.x)-.90,p.y+.12,p.z);c.xy=G(.30)*c.xy;
  float d=smin(caja(q,vec3(.92,.180,.215),.15),cil(c,.41,.19,.08),.16);
  return smax(d,-(length(vec2(length(c.xz)-.20,c.y+.20))-.045),.03)*.94;}
float naranja(vec3 p){p.xy=T(p.xy);vec3 c=vec3(abs(p.x)-.90,p.y+.12,p.z);c.xy=G(.30)*c.xy;
  if(length(c.xz)<.46&&c.y<.02&&c.y>-.075)return 1.;
  if(c.y<-.13&&length(c.xz)<.27)return 1.;
  return p.y>-.12?uPot*smoothstep(.35,.75,sin(abs(p.x)*13.-uT*17.)):0.;}`,
};

/** Cámara, luz y sombras. Sale una imagen pequeña con cuatro datos por punto:
 *  tinta, naranja, relieve y silueta. La impresión en alta va después. */
const MARCHA = `
vec3 normal(vec3 p){vec3 n=vec3(0.);for(int i=0;i<4;i++){vec3 k=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.);n+=k*forma(p+k*.0018);}return normalize(n);}
void main(){
  const float RR=1.72;
  vec2 uv=(gl_FragCoord.xy-uLado*.5)/uEsc;
  vec3 ro=vec3(0.,0.,6.),rd=normalize(vec3(uv,-6.));
  float b=dot(ro,rd),h=b*b-dot(ro,ro)+RR*RR;
  sal=vec4(0.);if(h<0.)return;
  h=sqrt(h);float t=-b-h,tm=-b+h,mn=1e3,tn=t,d;
  vec3 O=uRot*ro,D=uRot*rd;bool ok=false;
  for(int i=0;i<88;i++){d=forma(O+D*t);if(d<mn){mn=d;tn=t;}if(d<.0016){ok=true;break;}t+=d;if(t>tm)break;}
  if(!ok)t=tn;
  float z=clamp((6.+RR-t)/(2.*RR),0.,1.),sil=ok?1.:1.-clamp(mn*uEsc/2.4,0.,1.);
  if(sil<=0.){sal=vec4(0.,0.,z,0.);return;}
  vec3 p=O+D*t,n=normal(p),v=-D,L=uRot*normalize(vec3(-.55,.78,.62)),R=uRot*normalize(vec3(.8,-.15,.45));
  float s=.03,so=1.,ao=0.;
  for(int i=0;i<20;i++){float q=forma(p+n*.01+L*s);so=min(so,9.*q/s);s+=clamp(q,.03,.17);if(so<.01||s>1.8)break;}
  so=clamp(so,0.,1.);
  for(int i=1;i<5;i++){float e=.055*float(i);ao+=(e-forma(p+n*e))*exp2(-float(i)*.8);}
  ao=clamp(1.-3.2*ao,0.,1.);
  float fr=1.-max(dot(n,v),0.);
  float luz=clamp(.10*ao+.86*max(dot(n,L),0.)*so*mix(.6,1.,ao)+.20*max(dot(n,R),0.)*ao+.35*pow(max(dot(n,normalize(L+v)),0.),36.)*so,0.,1.);
  float o=clamp(naranja(p),0.,1.),tono;
  if(uNoche<.5){tono=max(1.-pow(luz,.80),smoothstep(.72,.98,fr)*.85);tono=mix(tono,tono*.42,o);}
  else{tono=max(pow(luz,.92),smoothstep(.66,.96,fr)*.55)*(1.-o);}
  sal=vec4(tono,o*mix(1.-.5*luz,min(1.,luz+.35),uNoche),z,sil);
}`;

export const escena = (f: Forma) => COMUN + PIEZAS[f] + MARCHA;

/** La tirada: buril para la tinta negra (líneas que el relieve curva) y trama
 *  de puntos para la naranja, calculadas a la resolución real de la pantalla. */
export const TIRADA = `#version 300 es
precision highp float;
uniform sampler2D uTex;uniform vec2 uOrig;
uniform float uLadoPx,uDpr,uCel,uDesp,uCab,uDir,uFant,uPase,uTono,uSombra;
uniform vec3 uTinta,uNar,uPapel,uColSombra;out vec4 sal;
float trama(vec2 p,float a,float c){float s=sin(a),k=cos(a);p=mat2(k,-s,s,k)*p*(6.2831853/c);return .5+.25*(cos(p.x)+cos(p.y));}
void main(){
  vec2 px=gl_FragCoord.xy-uOrig,uv=px/uLadoPx;
  vec4 s=texture(uTex,uv);
  float c=uCel*uDpr,la=(px.y-uCab)*uDir,imp=clamp(la/uDpr+.5,0.,1.);
  float ton=s.r*mix(uFant,1.,imp)*uTono;
  float f=(gl_FragCoord.y+s.b*uDesp*uDpr)/c,g=clamp(fwidth(f)*2.,1e-4,.9);
  float A=smoothstep(-g,g,ton*1.06-.02-abs(fract(f)-.5)*2.)*smoothstep(.015,.06,ton);
  float na=s.g*imp,w=1.5/c;
  float B=smoothstep(-w,w,na*1.12-.06-trama(gl_FragCoord.xy,1.309,c*.92))*smoothstep(.02,.07,na);
  float gm=max(fwidth(s.a),1e-4),M=clamp((s.a-.5)/gm+.5,0.,1.);
  float fi=(1.-smoothstep(.55,1.25,abs(s.a-.5)/gm/(uDpr*.75)))*step(.01,s.a)*mix(max(uFant,.35),1.,imp)*min(1.,uTono*1.4);
  float gz=length(vec2(dFdx(s.b),dFdy(s.b)))*uDpr;
  A=max(A*M,max(fi,smoothstep(.012,.026,gz)*M*mix(uFant,1.,imp)*uTono));
  vec3 tin=mix(uTinta,mix(uNar,uTinta,smoothstep(0.,80.*uDpr,la)),imp*uPase);
  vec3 col=mix(mix(uPapel,uNar,B),tin,A);float al=max(M,fi);
  float so=texture(uTex,uv+vec2(-uSombra,uSombra)*uDpr/uLadoPx).a;
  so=clamp((so-.5)/gm+.5,0.,1.)*step(.001,uSombra)*(1.-al)*imp;
  col=mix(col,uColSombra,so*(1.-al));al=max(al,so);
  float x=abs(uv.x-.5),cb=max((1.-smoothstep(.8*uDpr,1.5*uDpr,abs(la)))*step(x,.47),step(abs(la),5.*uDpr)*step(.455,x)*step(x,.47))*uPase;
  col=mix(col,uNar,cb);al=max(al,cb);
  sal=vec4(col*al,al);
}`;

/** La roseta: el entramado de seguridad de un billete, vivo. Cada curva es una
 *  cinta de un píxel; se dibujan todas en una sola llamada. */
export const ROSETA_V = `#version 300 es
precision highp float;
uniform vec2 uRes,uC,uRaton;uniform float uE,uT,uDpr,uSeg,uRat,uAncho;uniform vec2 uGolpe;
uniform vec4 uFA[6],uFB[6],uSalva[3];uniform int uNF;
out float vS;flat out float vN;out float vA;
vec2 punto(float th,vec4 a,vec4 b,float k){
  float env=.62+.38*sin(b.y*th-uT*b.x*1.7+k*.15);
  float r=(a.x+a.y*env*sin(a.z*th+k+uT*b.x))*uE;
  float o=(r-uGolpe.x*760.)/90.;r+=uGolpe.y*26.*exp(-o*o)*sin(o*2.6);
  vec2 p=uC+r*vec2(cos(th),sin(th)),d=p-uRaton;
  return p+d*uRat*.34*exp(-dot(d,d)/26000.);}
void main(){
  int j=0,base=0;
  for(int i=0;i<uNF;i++){int n=int(uFA[i].w);if(gl_InstanceID<base+n){j=i;break;}base+=n;}
  vec4 a=uFA[j],b=uFB[j];float k=6.2831853*float(gl_InstanceID-base)/a.w;
  float th=6.2831853*float(gl_VertexID>>1)/uSeg,la=(gl_VertexID&1)==1?1.:-1.;
  vec2 P=punto(th,a,b,k),Q=punto(th+.003,a,b,k),t=normalize(Q-P);
  float w=uAncho*.5+.8/uDpr;P+=vec2(-t.y,t.x)*la*w;vS=la*w;
  float m=1.;for(int i=0;i<3;i++){vec4 r=uSalva[i];if(r.z>r.x){vec2 d=max(max(r.xy-P,P-r.zw),0.);m*=mix(.16,1.,smoothstep(0.,170.,length(d)));}}
  m*=smoothstep(0.,150.,uRes.y-P.y)*smoothstep(-20.,90.,P.y);
  vA=m*b.z;vN=b.w;
  gl_Position=vec4(P.x/uRes.x*2.-1.,1.-P.y/uRes.y*2.,0.,1.);
}`;

export const ROSETA_F = `#version 300 es
precision highp float;
uniform float uAncho,uDpr;uniform vec3 uTinta,uNar;in float vS;flat in float vN;in float vA;out vec4 sal;
void main(){float a=vA*clamp((uAncho*.5-abs(vS))*uDpr+.5,0.,1.);sal=vec4(mix(uTinta,uNar,vN)*a,a);}`;
