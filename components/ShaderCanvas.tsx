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

// Domain-warped gradient noise drawn as silk: every term is smooth (quintic
// noise, raised-cosine strands, wide smoothsteps), so there are no creases or
// stair-steps at any zoom. A cool braided flow on the left dissolves into the
// warm side on the right; everything drifts slowly along the flow.
const FRAG = `precision highp float;
uniform vec2 r;uniform float t;uniform vec2 m;uniform float k;
uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;
/* sine-free hashes: stable on every GPU, no banding from large arguments */
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy)*2.-1.;}
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
/* gradient noise with quintic fade: C2-continuous, so no lattice creases */
float gn(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*f*(f*(f*6.-15.)+10.);
float a=dot(h2(i),f),b=dot(h2(i+vec2(1.,0.)),f-vec2(1.,0.)),c=dot(h2(i+vec2(0.,1.)),f-vec2(0.,1.)),d=dot(h2(i+1.),f-1.);
return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}
const mat2 R=mat2(.8,.6,-.6,.8);
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*gn(p);p=R*p*1.97+11.3;a*=.5;}return s;}
float fb2(vec2 p){return .5*gn(p)+.25*gn(R*p*1.97+11.3);}
/* a smooth silk strand: raised cosine, sharpened without any kink */
float strand(float x,float e){float s=.5+.5*cos(x);return pow(s,e);}
void main(){
vec2 p=(gl_FragCoord.xy-.5*r)/min(r.y,r.x*1.25);
p+=m*.03;
float T=t*.02;
/* two-stage domain warp gives the liquid folds */
vec2 q=vec2(fb2(p*1.15+vec2(0.,T)),fb2(p*1.15+vec2(5.2,1.3)-T*.7));
vec2 w=p+1.25*q;
vec2 q2=vec2(fb2(w*1.7+vec2(1.7,9.2)+T*1.2),fb2(w*1.7+vec2(8.3,2.8)-T));
vec2 s=w+.55*q2;
float n=fbm(s*1.05+vec2(T*1.6,0.));
float n2=fbm(s*.8+vec2(4.1,-T*1.3)+7.7);
/* two strand families crossing at a shallow angle: the braid */
float a=s.y*1.55-s.x*.62+n*.95;
float b=s.y*1.3+s.x*.5+n2*.95;
float s1=strand(a*30.+T*9.,2.6);
float s2=strand(b*36.-T*7.,3.2);
float f1=strand(a*62.+n2*4.+T*5.,3.);
float body=.5+.5*sin(n*6.5+a*5.);
float gloss=s1*(.55+.45*body)+s2*.5*(1.-.6*s1);
gloss+=f1*.2*(.25+s1)*(1.-.5*s2);
float cross=s1*s2;
float side=smoothstep(-.42,.42,p.x*.95-p.y*.22+q.x*1.5+n*.7);
float depth=smoothstep(-.35,.45,n);
vec3 water=mix(c0+c1*.05,c1*.82,clamp(gloss*(.3+.75*depth),0.,1.));
water+=c1*cross*.22;
vec3 earth=mix(c0+c2*.14,c2,clamp(.18+.6*depth+.38*gloss,0.,1.));
earth=mix(earth,c3,clamp(s1*(.2+.55*depth)+cross*.35,0.,1.));
earth*=.72+.28*body;
vec3 col=mix(water,earth,side);
float seam=exp(-pow((side-.5)*3.6,2.));
col+=mix(c1,c3,.6)*seam*gloss*.2;
vec2 v=gl_FragCoord.xy/r-.5;
col*=1.-dot(v,v)*.85;
col=mix(c0,col,k);
/* triangular dither, about one 8-bit step: removes banding without visible grain */
float g=h1(gl_FragCoord.xy+fract(t*.37)*61.)+h1(gl_FragCoord.xy+17.+fract(t*.37)*61.)-1.;
col+=g*(1.6/255.);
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
    let prev = 0;
    let drew = false;
    let clock = 40; // start mid-flow so the first frame is already rich
    const mouse = [0, 0];
    const eased = [0, 0];

    // Render at the device pixel ratio (up to 2). `quality` only drops when
    // measured frames are slow; the field is smooth, so a lower resolution
    // upscales cleanly instead of showing steps.
    let quality = 1;
    let slow = 0;
    let fast = 0;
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
        // the callback after a draw arrives late when the GPU cannot keep up
        drew = false;
        if (gap > 40) slow++;
        else fast++;
        if (slow + fast >= 24) {
          if (slow > 8 && quality > 0.45) {
            quality *= 0.8;
            resize();
          }
          slow = fast = 0;
        }
      }
      if (now - last < 32) return; // ~30fps is plenty for a slow drift
      clock += Math.min(now - last, 100) / 1000;
      last = now;
      eased[0] += (mouse[0] - eased[0]) * 0.04;
      eased[1] += (mouse[1] - eased[1]) * 0.04;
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
