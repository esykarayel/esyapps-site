"use client";
import { useEffect, useRef } from "react";

type Props = {
  /** base, cool flow, warm terrain, highlight — hex colours */
  palette: [string, string, string, string];
  /** 0..1 — how strong the flow reads behind content */
  intensity?: number;
  className?: string;
};

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

// Domain-warped fbm. A cool, braided "river" field on the left dissolves into
// warm ridged terrain on the right; everything drifts slowly along the flow.
const FRAG = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float k;
uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);}
const mat2 R=mat2(.8,.6,-.6,.8);
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=R*p*2.03;a*=.5;}return s;}
float fbm3(vec2 p){float a=.5,s=0.;for(int i=0;i<3;i++){s+=a*noise(p);p=R*p*2.03;a*=.5;}return s;}
/* ridged multifractal: crisp vein networks */
float rm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){float n=1.-abs(2.*noise(p)-1.);s+=a*n*n;p=R*p*2.07;a*=.5;}return s;}
void main(){
vec2 p=(gl_FragCoord.xy-.5*r)/min(r.y,r.x*1.25);
p+=m*.035;
float T=t*.022;
vec2 q=vec2(fbm3(p*1.25+vec2(0.,T)),fbm3(p*1.25+vec2(5.2,1.3)-T*.7));
vec2 w=p+.95*(q-.5);
vec2 q2=vec2(fbm3(w*1.9+vec2(1.7,9.2)+T*1.3),fbm3(w*1.9+vec2(8.3,2.8)-T));
vec2 s=w+.42*(q2-.5);
/* stretch along the flow so ridges read as braided channels */
vec2 st=vec2(s.x*.9+s.y*.55,s.y*4.2-s.x*2.3);
float n=fbm(st*.85+vec2(T*2.,0.));
/* two channel families crossing at a shallow angle: that is the braid */
vec2 sb=vec2(s.x*1.05+s.y*.2,s.y*3.9-s.x*1.05)+7.3;
float b1=max(rm(st*1.7+q2*.8+vec2(T*3.,0.)),rm(sb*1.9+q2*.6+vec2(T*2.4,0.))*.96);
float b2=rm(st*4.6+q*1.6+vec2(T*4.5,3.));
float veins=smoothstep(.46,.68,b1);
float threads=smoothstep(.44,.7,b2);
float side=smoothstep(-.4,.4,p.x*.95-p.y*.22+(q.x-.5)*1.3+(n-.5)*.9);
/* channels thin out into threads on the banks */
float flow=clamp(veins*(.55+.45*threads)+threads*.4*smoothstep(.25,.5,b1),0.,1.);
vec3 water=mix(c0+c1*.06,c1,flow*(.35+.9*n));
float rock=smoothstep(.25,.75,n);
vec3 earth=mix(c0+c2*.16,c2*1.05,rock*.75+veins*.3);
earth=mix(earth,c3,veins*threads*(.3+.6*rock));
earth*=1.-.55*threads*(1.-veins);
vec3 col=mix(water,earth,side);
/* bright seam where the two meet */
float seam=exp(-pow((side-.5)*4.,2.));
col+=mix(c1,c3,.6)*seam*flow*.28;
vec2 v=gl_FragCoord.xy/r-.5;
col*=1.-dot(v,v)*.9;
col=mix(c0,col,k);
col+=(hash(gl_FragCoord.xy+fract(t)*91.)-.5)*.022;
gl_FragColor=vec4(max(col,0.),1.);}`;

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
  className = "",
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = palette.join();
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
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
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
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

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let last = 0;
    let clock = 40; // start mid-flow so the first frame is already rich
    const mouse = [0, 0];
    const eased = [0, 0];

    const resize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      let dpr = Math.min(devicePixelRatio || 1, 1.5);
      // keep the fragment budget bounded on very large screens
      const budget = 1_700_000;
      if (w * h * dpr * dpr > budget) dpr = Math.sqrt(budget / (w * h));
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
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      canvas.dataset.ready = "1";
    };
    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      if (now - last < 32) return; // ~30fps is plenty for a slow drift
      clock += Math.min(now - last, 100) / 1000;
      last = now;
      eased[0] += (mouse[0] - eased[0]) * 0.04;
      eased[1] += (mouse[1] - eased[1]) * 0.04;
      draw();
    };
    const play = () => {
      if (!still && !raf && visible && !document.hidden) {
        last = performance.now();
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
  }, [key, intensity]);
  return (
    <div className={`shader ${className}`} aria-hidden="true">
      <canvas ref={ref} />
    </div>
  );
}
