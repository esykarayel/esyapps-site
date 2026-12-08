"use client";
import { useEffect, useRef } from "react";

export type BackgroundVariant = "horizon" | "constellation" | "prism";

/** The background every page ships with. Change this one line to switch. */
export const DEFAULT_BACKGROUND: BackgroundVariant = "prism";

type Props = {
  /** base, cool neutral, accent, highlight — hex colours */
  palette: [string, string, string, string];
  /** 0..1 — how strong the background reads behind content */
  intensity?: number;
  /** which background to draw; `?bg=` in the URL overrides it for previews */
  variant?: BackgroundVariant;
  className?: string;
};

const ALIASES: Record<string, BackgroundVariant> = {
  "1": "horizon",
  horizon: "horizon",
  grid: "horizon",
  "2": "constellation",
  constellation: "constellation",
  network: "constellation",
  "3": "prism",
  prism: "prism",
};

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

// Shared by every variant. Everything is analytic: hairlines are antialiased
// from their distance in pixels, so nothing stair-steps at any resolution.
const HEAD = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float f;uniform float k;uniform float sy;
uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;
/* sine-free hashes: stable on every GPU */
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 h3(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
/* a ~1.2px hairline from a distance measured in pixels */
float hair(float e){return 1.-smoothstep(.3,1.3,e);}
vec3 finish(vec3 col){
vec2 v=gl_FragCoord.xy/r-.5;
col*=1.-dot(v,v)*.7;
col=mix(c0,col,k);
/* triangular dither, about one 8-bit step: removes banding in the glows */
float g=h1(gl_FragCoord.xy+fract(t*.37)*61.)+h1(gl_FragCoord.xy+17.+fract(t*.37)*61.)-1.;
return max(col+g*(1.6/255.),0.);}
`;

// 1 — Horizon: a fine perspective grid receding to a lit horizon. Lines are
// drawn at a constant pixel width and dissolve before they could alias; a slow
// scan band and a few travelling pulses bring it to life.
const HORIZON = `
float gridline(float x,float w){float e=abs(fract(x+.5)-.5)/w;return (hair(e)+.22*exp(-e*.4))*(1.-smoothstep(.07,.3,w));}
void main(){
float px=1./r.y,asp=r.x/r.y;
vec2 p=(gl_FragCoord.xy-.5*r)*px;
float T=t;
float hy=.19+m.y*.006;
float x0=asp*.2;
float vx=asp*.07-m.x*.012;
float gy=p.y-hy;
float gx=p.x-x0;
vec3 col=c0;
/* light behind the horizon */
float sg=asp*.42;
float side=exp(-gx*gx/(sg*sg));
col+=c2*.34*exp(-length(vec2(gx*.55,gy*1.5))*4.6);
col+=c2*.22*exp(-abs(gy)*34.)*side;
col+=mix(c2,c3,.6)*.8*exp(-abs(gy)*420.)*side*side;
/* the floor */
float d=max(-gy,1e-4);
float A=2.;
float X=(p.x-vx)/d;
float wx=X*A,wz=A/d+T*.11;
float fx=px*A*sqrt(1.+X*X)/d,fz=px*A/(d*d);
float lx=gridline(wx,fx),lz=gridline(wz,fz);
float near=exp(-d*5.);
float lines=max(lx,lz)+.35*min(lx,lz);
vec3 lc=mix(c1*.4,mix(c2,c3,.3),near*.85);
float amp=(.14+.5*near)*smoothstep(0.,.05,d)*(.35+.65*side);
float zl=log(A/d);
/* slow scan band travelling towards the viewer */
float ph=fract(T*.04);
float band=exp(-pow((zl-mix(4.4,1.2,ph))*2.6,2.))*sin(ph*3.1416);
/* pulses running along a few of the depth lines */
float ix=floor(wx+.5);
vec3 hh=h3(vec2(ix,7.));
float q=fract(hh.x*9.+T*(.018+.02*hh.y));
float u=zl-mix(5.,1.,q);
float pulse=step(.7,hh.z)*exp(-X*X*.12)*(u>0.?exp(-u*7.):exp(u*55.))*sin(q*3.1416);
vec3 fl=lc*lines*amp;
fl+=c3*lines*band*.4*(.3+.7*side);
fl+=c3*lx*pulse*.9;
fl+=c2*band*.022;
fl+=c2*.2*exp(-d*7.5)*side;
col+=fl*step(gy,0.);
gl_FragColor=vec4(finish(col),1.);}`;

// 2 — Constellation: thousands of fine points on three depths (sharp dust,
// a linked mid layer, soft out-of-focus discs up close). Links light up around
// the pointer; without one a focus point wanders slowly on its own.
const CONSTELLATION = `
vec2 node(vec2 id){vec3 h=h3(id+3.1);return .5+.36*vec2(sin(t*(.05+.06*h.x)+h.y*40.),cos(t*(.05+.06*h.y)+h.z*40.));}
float seg(vec2 p,vec2 a,vec2 b,out float len){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);len=length(ba);return length(pa-ba*h);}
vec3 dust(vec2 p,float sc,float rad,float seed,float px){
vec2 q=p*sc+seed,id=floor(q);vec3 h=h3(id);
float dd=length(fract(q)-(.2+.6*h.xy))/sc;
float R=rad*px*(.55+.9*h.z);
float a=1.-smoothstep(R-.7*px,R+.7*px,dd);
float tw=.55+.45*sin(t*(.25+h.x)+h.y*50.);
vec3 c=mix(c1,c3,step(.9,h.z+h.x*.2));
return c*a*tw*(.35+.65*h.y);}
void main(){
float px=1./r.y,asp=r.x/r.y;
vec2 p=(gl_FragCoord.xy-.5*r)*px;
vec2 mp=vec2(m.x*.5*asp,m.y*.5);
vec2 fp=mix(vec2(asp*.22+.2*asp*sin(t*.045),.1+.16*cos(t*.06)),mp,f);
vec3 col=c0;
col+=c2*.13*exp(-length((p-vec2(asp*.3,.14))*vec2(.8,1.15))*2.3);
col+=c1*.035*exp(-length(p-vec2(-asp*.32,-.22))*2.4);
/* far and mid dust */
col+=dust(p+m*.004+vec2(t*.0016,0.),52.,.9,0.,px)*.8;
col+=dust(p+m*.008+vec2(t*.003,t*.0006),27.,1.3,19.,px);
/* linked layer */
float sc=6.2;
vec2 q=(p+m*.016+vec2(t*.006,t*.0015))*sc;
vec2 id=floor(q),fr=fract(q);
vec2 P[9];
for(int y=0;y<3;y++)for(int x=0;x<3;x++){vec2 o=vec2(float(x)-1.,float(y)-1.);P[y*3+x]=o+node(id+o);}
float F=exp(-dot(p-fp,p-fp)/.11);
float e=sc*px,len,ln=0.,dl;
for(int i=0;i<9;i++){dl=seg(fr,P[4],P[i],len);ln+=hair(dl/e)*smoothstep(1.25,.6,len)*step(.01,len);}
dl=seg(fr,P[1],P[3],len);ln+=hair(dl/e)*smoothstep(1.25,.6,len);
dl=seg(fr,P[1],P[5],len);ln+=hair(dl/e)*smoothstep(1.25,.6,len);
dl=seg(fr,P[7],P[3],len);ln+=hair(dl/e)*smoothstep(1.25,.6,len);
dl=seg(fr,P[7],P[5],len);ln+=hair(dl/e)*smoothstep(1.25,.6,len);
ln=min(ln,1.5);
col+=mix(c1*.55,c3,F)*ln*(.1+.55*F);
for(int i=0;i<9;i++){
vec3 h=h3(id+P[i]-fract(P[i])+7.7);
float dd=length(fr-P[i])/e;
float R=1.3+1.4*h.x;
float a=1.-smoothstep(R-.7,R+.7,dd);
vec3 c=mix(c1,c3,max(step(.8,h.y),F*.8));
col+=c*(a*(.5+.5*h.z)+.2*exp(-dd*.22)*(.3+F));}
/* near, out of focus */
sc=2.3;q=(p+m*.04+vec2(t*.011,-t*.003))*sc+41.;id=floor(q);fr=fract(q);
for(int y=0;y<3;y++)for(int x=0;x<3;x++){
vec2 o=vec2(float(x)-1.,float(y)-1.);vec3 h=h3(id+o);
float R=.07+.13*h.z;
float dd=length(fr-o-(.25+.5*h.xy));
float a=1.-smoothstep(R*.72,R,dd);
float rim=smoothstep(R*.6,R*.9,dd)*a;
col+=mix(c1,c2,step(.62,h.x))*(a*.028+rim*.02)*(.4+.6*h.y);}
gl_FragColor=vec4(finish(col),1.);}`;

// 3 — Prism: large straight-edged panes of light stacked at a few angles.
// Each fades away from one crisp edge, so overlaps read as glass in depth.
// The panes keep their shape: nothing swings or slides on its own. Motion
// comes from one slow camera instead — the whole composition turns a few
// degrees as a single piece, panes shift against each other by depth with the
// pointer and the scroll, the light breathes, and a glint crosses the edges
// one after another before resting.
const PRISM = `
void main(){
float px=1./r.y,asp=r.x/r.y;
vec2 p=(gl_FragCoord.xy-.5*r)*px;
vec2 o=vec2(asp*.24,.1);
float ga=.05*sin(t*.045);
float cg=cos(ga),sg=sin(ga);
vec2 pr=mat2(cg,-sg,sg,cg)*(p-o);
float br=.93+.07*sin(t*.42);
vec2 cam=m*.034+vec2(0.,-sy*.15)+vec2(sin(t*.06),.6*sin(t*.12+1.))*.02;
vec3 col=c0;
col+=c2*.1*br*exp(-length((p-o)*vec2(.8,1.1))*2.4);
float cyc=fract(t/15.);
for(int i=0;i<9;i++){
float fi=float(i);vec3 h=h3(vec2(fi*1.7+.3,4.2));
float fam=step(1.5,mod(fi,3.));
float ang=mix(-.62,.98,fam)+(h.x-.5)*.34;
vec2 n=vec2(cos(ang),sin(ang)),tg=vec2(-n.y,n.x);
float depth=.4+.6*h.z;
vec2 c=pr+cam*depth*1.3;
float s=dot(c,n)-(fi-4.)*.13-(h.y-.5)*.1;
float al=dot(c,tg);
float mask=smoothstep(-px,px,s);
float fill=mask*(.6*exp(-s*2.6)+.4*exp(-s*11.));
vec3 tint=mix(c1*.5,c2,step(.45,h.x));
float reach=exp(-al*al*.9);
col+=tint*fill*(.035+.075*depth)*(.35+.65*reach)*br;
float q=clamp((cyc-fi*.072)/.36,0.,1.);
float qe=q*q*(3.-2.*q);
float lit=exp(-pow((al-mix(-1.5,1.5,qe))*1.8,2.))*sin(q*3.1416);
float e=abs(s)/px;
col+=mix(c1*.7,c3,step(.45,h.x))*hair(e)*(.07+.3*reach*depth*.5*br+.62*lit);
col+=c3*exp(-e*.1)*lit*.085*mask;}
gl_FragColor=vec4(finish(col),1.);}`;

const FRAG: Record<BackgroundVariant, string> = {
  horizon: HEAD + HORIZON,
  constellation: HEAD + CONSTELLATION,
  prism: HEAD + PRISM,
};

function rgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16,
  );
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function ShaderCanvas({
  palette,
  intensity = 1,
  variant = DEFAULT_BACKGROUND,
  className = "",
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = palette.join();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    // `?bg=horizon|constellation|prism` (or 1|2|3) previews another variant
    const asked = new URLSearchParams(location.search).get("bg");
    const which = (asked && ALIASES[asked.toLowerCase()]) || variant;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!gl) return; // CSS gradient fallback stays visible
    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG[which]);
    if (!vs || !fs) return;
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const loc = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(prog, name);
    key.split(",").forEach((hex, i) => gl.uniform3fv(u("c" + i), rgb(hex)));
    gl.uniform1f(u("k"), intensity);
    const uR = u("r");
    const uT = u("t");
    const uM = u("m");
    const uF = u("f");
    const uS = u("sy");

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let last = 0;
    let prev = 0;
    let drew = false;
    let clock = 40; // start mid-cycle so the first frame is already lit
    const mouse = [0, 0];
    const eased = [0, 0];
    let pointer = 0; // 0 until the pointer moves, then eases to 1
    let presence = 0;
    let scroll = 0; // how far the page has scrolled, in viewport heights

    // Render at the device pixel ratio (up to 2). `quality` only drops when
    // measured frames are slow; lines are antialiased in pixels, so a lower
    // resolution only softens them instead of showing steps.
    let quality = 1;
    let slow = 0;
    let fast = 0;
    let calm = 0;
    const born = performance.now();
    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      let dpr = Math.min(devicePixelRatio || 1, 2);
      // keep the fragment budget bounded on very large screens
      const budget = 5_400_000;
      if (w * h * dpr * dpr > budget) dpr = Math.sqrt(budget / (w * h));
      dpr = Math.max(0.6, dpr * quality);
      const cw = Math.max(1, Math.round(w * dpr));
      const ch = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
        gl.viewport(0, 0, cw, ch);
      }
      gl.uniform2f(uR, cw, ch);
    };
    const draw = () => {
      gl.uniform1f(uT, clock);
      gl.uniform2f(uM, eased[0], eased[1]);
      gl.uniform1f(uF, presence);
      gl.uniform1f(uS, scroll);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "1";
    };
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      const gap = now - prev;
      prev = now;
      if (drew) {
        // the callback after a draw arrives late when the GPU cannot keep up.
        // Frames are always late while the page is still loading, so nothing
        // is measured for the first seconds: judging then left the scene
        // coarse and streaky for good. Quality drops only on sustained
        // slowness, never below 0.7, and comes back when frames are on time.
        drew = false;
        if (now - born > 3500) {
          if (gap > 34) slow++;
          else fast++;
          if (slow + fast >= 30) {
            if (slow > 18 && quality > 0.7) {
              quality = Math.max(0.7, quality * 0.85);
              calm = 0;
              resize();
            } else if (slow < 4 && quality < 1 && ++calm >= 4) {
              quality = Math.min(1, quality * 1.12);
              calm = 0;
              resize();
            }
            slow = fast = 0;
          }
        }
      }
      if (now - last < 15) return; // every frame at 60Hz, every other at 120Hz
      const dt = Math.min(now - last, 100) / 1000;
      clock += dt;
      last = now;
      // frame-rate independent easing: the scene follows the pointer and the
      // scroll with a soft lag instead of tracking them exactly
      const follow = 1 - Math.exp(-dt * 1.8);
      eased[0] += (mouse[0] - eased[0]) * follow;
      eased[1] += (mouse[1] - eased[1]) * follow;
      presence += (pointer - presence) * (1 - Math.exp(-dt));
      const want = Math.min(scrollY / Math.max(innerHeight, 1), 1.5);
      scroll += (want - scroll) * (1 - Math.exp(-dt * 5));
      draw();
      drew = true;
    };
    const play = () => {
      if (!still && !raf && visible && !document.hidden) {
        last = prev = performance.now();
        drew = false;
        raf = requestAnimationFrame(frame);
      }
    };
    const onResize = () => {
      resize();
      if (still || !raf) draw();
    };
    const onMove = (e: PointerEvent) => {
      mouse[0] = (e.clientX / innerWidth - 0.5) * 2;
      mouse[1] = -(e.clientY / innerHeight - 0.5) * 2;
      if (e.pointerType === "mouse") pointer = 1;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    document.addEventListener("visibilitychange", play);
    if (!still) addEventListener("pointermove", onMove, { passive: true });
    resize();
    draw();
    play();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", play);
      removeEventListener("pointermove", onMove);
    };
  }, [key, intensity, variant]);
  return (
    <div className={`shader ${className}`} data-bg={variant} aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
