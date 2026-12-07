// Draped-silk renderer: a height field of warped folds, lit like satin.

export type Rgb = [number, number, number];
export type SilkColors = { shadow: Rgb; mid: Rgb; light: Rgb; sheen: Rgb };

export type SilkFrame = {
  width: number;
  height: number;
  time: number;
  seed: number;
  scale: number;
  pointer: [number, number];
  press: number;
  colors: SilkColors;
};

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 uRes,uPtr;
uniform float uTime,uSeed,uScale,uPress;
uniform vec3 uShadow,uMid,uLight,uSheen;

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){return .68*noise(p)+.32*noise(p*2.03+7.3);}

float cloth(vec2 q){
  vec2 d=q-uPtr;
  q+=d*exp(-dot(d,d)*5.)*uPress;
  vec2 p=mat2(.80,-.60,.60,.80)*q+uSeed*vec2(3.17,1.73);
  float w=fbm(vec2(p.x*.75,p.y*.42)+uTime*.030);
  float v=fbm(vec2(p.x*.95-1.8*w,p.y*.5+w)-uTime*.022);
  float x=p.x*1.25+w*3.0+v*1.3;
  float broad=sin(x*2.1);
  float fold=1.-abs(sin(x*1.55+v*2.2));
  float h=broad*.30+fold*fold*.26+v*.55;
  h+=noise(vec2(x*3.2,p.y*.8))*.07;
  return h;
}

void main(){
  vec2 uv=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y)*uScale;
  float e=.006;
  float h=cloth(uv);
  vec2 g=vec2(cloth(uv+vec2(e,0.))-h,cloth(uv+vec2(0.,e))-h)/e;
  vec3 n=normalize(vec3(-g*.62,1.));
  vec3 l=normalize(vec3(-.55,.62,.72));
  float diff=dot(n,l)*.5+.5;
  float spec=pow(max(dot(n,normalize(l+vec3(0.,0.,1.))),0.),22.);
  float rim=pow(1.-n.z,1.6);
  vec3 c=mix(uShadow,uMid,smoothstep(.28,.72,diff));
  c=mix(c,uLight,smoothstep(.70,.99,diff));
  c=mix(c,uSheen,rim*.42);
  c=mix(c,vec3(1.)*max(uLight,uSheen),spec*.45);
  c+=(hash(gl_FragCoord.xy)-.5)*.012;
  gl_FragColor=vec4(c,1.);
}`;

export function createSilk(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram()!;
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(prog, name);
  const U = {
    res: u("uRes"), ptr: u("uPtr"), time: u("uTime"), seed: u("uSeed"), scale: u("uScale"), press: u("uPress"),
    shadow: u("uShadow"), mid: u("uMid"), light: u("uLight"), sheen: u("uSheen"),
  };

  return (f: SilkFrame) => {
    if (canvas.width !== f.width || canvas.height !== f.height) {
      canvas.width = f.width;
      canvas.height = f.height;
    }
    gl.viewport(0, 0, f.width, f.height);
    gl.uniform2f(U.res, f.width, f.height);
    gl.uniform2f(U.ptr, f.pointer[0], f.pointer[1]);
    gl.uniform1f(U.time, f.time);
    gl.uniform1f(U.seed, f.seed);
    gl.uniform1f(U.scale, f.scale);
    gl.uniform1f(U.press, f.press);
    gl.uniform3fv(U.shadow, f.colors.shadow);
    gl.uniform3fv(U.mid, f.colors.mid);
    gl.uniform3fv(U.light, f.colors.light);
    gl.uniform3fv(U.sheen, f.colors.sheen);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

const rgb = (hex: string): Rgb => {
  const n = parseInt(hex.trim().slice(1), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

/** Reads --silk-* custom properties (six-digit hex) from an element. */
export function readColors(el: Element): SilkColors {
  const s = getComputedStyle(el);
  const get = (k: string) => rgb(s.getPropertyValue(`--silk-${k}`));
  return { shadow: get("shadow"), mid: get("mid"), light: get("light"), sheen: get("sheen") };
}
