(() => {
  const add = (a,b) => a.map((v,i) => v+b[i]);
  const sub = (a,b) => a.map((v,i) => v-b[i]);
  const mul = (a,s) => a.map(v => v*s);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const norm = a => mul(a,1/(Math.hypot(...a)||1));
  const TAU = Math.PI*2;
  const surfaces = {
    knot: (u,v) => {
      const center = t => {
        const r = (2 + Math.cos(3*t))*.43;
        return [r*Math.cos(2*t),r*Math.sin(2*t),.47*Math.sin(3*t)];
      };
      const p = center(u), t = norm(sub(center(u+.001),center(u-.001)));
      const n = norm(cross(t,[0,0,1])), b = norm(cross(t,n));
      return add(p,add(mul(n,.32*Math.cos(v)),mul(b,.32*Math.sin(v))));
    },
    flower: (u,v) => {
      const r = .73 + .26*Math.cos(5*u) + .19*Math.cos(v);
      return [r*Math.cos(u),r*Math.sin(u),.22*Math.sin(v)+.13*Math.cos(5*u)];
    },
    ring: (u,v) => {
      const r = .78+.27*Math.cos(v);
      return [r*Math.cos(u),r*Math.sin(u),.27*Math.sin(v)];
    },
    heart: (u,v) => {
      const x=16*Math.pow(Math.sin(u),3)/16;
      const y=(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))/16;
      const r=Math.cos(v);
      return [x*r,(y+.12)*r,.43*Math.sin(v)];
    },
    orb: (u,v) => {
      const r = 1 + .08*Math.cos(7*u)*Math.sin(v)*Math.sin(v);
      return [r*Math.cos(u)*Math.sin(v),r*Math.sin(u)*Math.sin(v),r*Math.cos(v)];
    }
  };
  const meshes = new Map();
  function crystalCluster() {
    const positions=[], normals=[], indices=[];
    function triangle(a,b,c) {
      const n=norm(cross(sub(b,a),sub(c,a)));
      for(const p of [a,b,c]) { indices.push(indices.length); positions.push(...p); normals.push(...n); }
    }
    for(const [x,y,s,tilt] of [[0,0,1,.12],[-.58,-.27,.58,-.30],[.53,-.25,.65,.38]]) {
      const point=(a,h,r)=>[x+s*(r*Math.cos(a)+h*tilt),y+s*h,s*r*Math.sin(a)];
      const tip=point(0,1.05,0), bottom=point(0,-.94,0);
      for(let i=0;i<6;i++) {
        const a=i*TAU/6,b=(i+1)*TAU/6;
        const p=point(a,.34,.39),q=point(b,.34,.39),r=point(a,-.49,.32),t=point(b,-.49,.32);
        triangle(tip,p,q); triangle(p,r,q); triangle(q,r,t); triangle(r,bottom,t);
      }
    }
    return {positions:new Float32Array(positions),normals:new Float32Array(normals),indices:new Uint16Array(indices)};
  }
  function mesh(kind) {
    if (meshes.has(kind)) return meshes.get(kind);
    if (kind === 'gem') { const data=crystalCluster(); meshes.set(kind,data); return data; }
    const f = surfaces[kind] || surfaces.ring, U = kind === 'knot' ? 220 : 112, V = 36;
    const positions = [], normals = [], indices = [];
    for (let i=0;i<=U;i++) for (let j=0;j<=V;j++) {
      const u=i/U*TAU, v=kind === 'heart' ? (j/V-.5)*Math.PI : j/V*(kind === 'orb' ? Math.PI : TAU);
      const p=f(u,v), du=sub(f(u+.0001,v),f(u-.0001,v)), dv=sub(f(u,v+.0001),f(u,v-.0001));
      positions.push(...p); normals.push(...norm(cross(du,dv)));
      if(i<U && j<V) {
        const a=i*(V+1)+j, b=a+V+1;
        indices.push(a,b,a+1,b,b+1,a+1);
      }
    }
    const data={positions:new Float32Array(positions),normals:new Float32Array(normals),indices:new Uint16Array(indices)};
    meshes.set(kind,data); return data;
  }
  const vertex = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    uniform mat3 uRotation;
    uniform vec3 uOffset;
    uniform float uScale;
    uniform float uAspect;
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vLocal;
    void main() {
      vec3 p = uRotation * aPosition * uScale + uOffset;
      vPosition = p;
      vNormal = uRotation * aNormal;
      vLocal = aPosition;
      float d = 5.0 - p.z;
      gl_Position = vec4(p.x*2.4/uAspect,p.y*2.4,(d-0.1)*1.002-0.2002,d);
    }`;
  const fragment = `
    precision highp float;
    varying vec3 vNormal;
    varying vec3 vPosition;
    varying vec3 vLocal;
    uniform float uPalette;
    float soft(float x,float a,float b,float e) {
      return smoothstep(a-e,a+e,x)*(1.0-smoothstep(b-e,b+e,x));
    }
    void main() {
      vec3 N=normalize(vNormal), V=normalize(vec3(0.,0.,5.)-vPosition);
      if(dot(N,V)<0.) N=-N;
      vec3 R=reflect(-V,N);
      float fres=pow(1.-max(dot(N,V),0.),2.4);
      float t=clamp(.50+.29*vLocal.x+.20*vLocal.y+.13*sin(vLocal.z*3.),0.,1.);
      vec3 purple=vec3(.36,.045,.83), pink=vec3(.98,.065,.43), orange=vec3(1.,.36,.035);
      if(uPalette>0.5 && uPalette<1.5) { purple=vec3(.06,.20,.95); pink=vec3(.24,.58,1.); orange=vec3(.72,.16,.96); }
      if(uPalette>1.5 && uPalette<2.5) { purple=vec3(.82,.055,.36); pink=vec3(1.,.26,.28); orange=vec3(1.,.66,.10); }
      vec3 base=mix(mix(purple,pink,smoothstep(.05,.55,t)),orange,smoothstep(.53,.96,t));
      float light=max(dot(N,normalize(vec3(-.6,.9,1.))),0.);
      float side=max(dot(N,normalize(vec3(.9,-.25,.35))),0.);
      vec3 col=base*(.19+.74*light+.24*side);
      float box1=soft(R.x,-.78,-.25,.12)*soft(R.y,.02,.94,.11);
      float box2=soft(R.x,.18,.52,.09)*soft(R.y,-.70,.82,.12);
      float q=(R.y-.72)/.13;
      float strip=exp(-q*q);
      col+=vec3(1.,.83,.92)*box1*.95+vec3(.60,.74,1.)*box2*.78;
      col+=vec3(.94,.70,1.)*strip*.30;
      col+=mix(vec3(.30,.08,.9),vec3(1.,.32,.19),.5+.5*sin(R.x*5.+R.y*3.))*fres*.65;
      col=col/(col+vec3(.67));
      gl_FragColor=vec4(pow(col,vec3(.78)),1.);
    }`;
  function rotation(x,y,z) {
    const a=Math.cos(x),b=Math.sin(x),c=Math.cos(y),d=Math.sin(y),e=Math.cos(z),f=Math.sin(z);
    return new Float32Array([e*c,f*c,-d,e*d*b-f*a,f*d*b+e*a,c*b,e*d*a+f*b,f*d*a-e*b,c*a]);
  }
  function init() {
    // One WebGL surface serves every visible sculpture, including on mobile.
    const surface=document.createElement('canvas');
    const gl=surface.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false});
    if(!gl) return null;
    const shader=(type,source) => {
      const s=gl.createShader(type); gl.shaderSource(s,source); gl.compileShader(s);
      if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
      return s;
    };
    try {
      const program=gl.createProgram();
      gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex)); gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));
      gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      const attrP=gl.getAttribLocation(program,'aPosition'), attrN=gl.getAttribLocation(program,'aNormal');
      const uniforms=Object.fromEntries(['uRotation','uOffset','uScale','uAspect','uPalette'].map(n=>[n,gl.getUniformLocation(program,n)]));
      const buffers=new Map();
      function buffer(kind) {
        if(buffers.has(kind)) return buffers.get(kind);
        const m=mesh(kind), make=(target,data) => { const b=gl.createBuffer(); gl.bindBuffer(target,b); gl.bufferData(target,data,gl.STATIC_DRAW); return b; };
        const b={p:make(gl.ARRAY_BUFFER,m.positions),n:make(gl.ARRAY_BUFFER,m.normals),i:make(gl.ELEMENT_ARRAY_BUFFER,m.indices),count:m.indices.length};
        buffers.set(kind,b); return b;
      }
      function draw(kind,rot,offset,scale,palette) {
        const b=buffer(kind);
        gl.bindBuffer(gl.ARRAY_BUFFER,b.p); gl.enableVertexAttribArray(attrP); gl.vertexAttribPointer(attrP,3,gl.FLOAT,false,0,0);
        gl.bindBuffer(gl.ARRAY_BUFFER,b.n); gl.enableVertexAttribArray(attrN); gl.vertexAttribPointer(attrN,3,gl.FLOAT,false,0,0);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);
        gl.uniformMatrix3fv(uniforms.uRotation,false,rot); gl.uniform3fv(uniforms.uOffset,offset);
        gl.uniform1f(uniforms.uScale,scale); gl.uniform1f(uniforms.uPalette,palette);
        gl.drawElements(gl.TRIANGLES,b.count,gl.UNSIGNED_SHORT,0);
      }
      gl.enable(gl.DEPTH_TEST);
      return (canvas,time,scroll) => {
        const output=canvas.getContext('2d');
        if(!output) return;
        const dpr=Math.min(devicePixelRatio||1,1.6), w=Math.max(1,Math.round(canvas.clientWidth*dpr)), h=Math.max(1,Math.round(canvas.clientHeight*dpr));
        if(canvas.width!==w || canvas.height!==h) { canvas.width=w; canvas.height=h; }
        if(surface.width!==w || surface.height!==h) { surface.width=w; surface.height=h; }
        gl.viewport(0,0,w,h); gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.useProgram(program); gl.uniform1f(uniforms.uAspect,w/h);
        const kind=canvas.dataset.shape, hero=canvas.closest('.hero-sculpture');
        if(hero) {
          draw(kind,rotation(.35+Math.sin(time*.00045)*.16,-.35+Math.sin(time*.00032)*.18,-.38+Math.sin(time*.00025)*.12+scroll*.2),[0,0,0],1,0);
          draw('flower',rotation(.35,time*.0004,.4),[1.52,1.27,-.65],.22,1);
          draw('orb',rotation(0,time*.0003,0),[-1.48,-1.1,-.55],.16,2);
        } else {
          const palette=kind==='ring'||kind==='gem'?1:kind==='flower'?2:0;
          const scale=kind==='gem'?.87:1;
          draw(kind,rotation(.45+Math.sin(time*.00045)*.17,-.32+Math.sin(time*.00032)*.22,-.3+Math.sin(time*.00025)*.12),[0,0,0],scale,palette);
        }
        output.clearRect(0,0,w,h); output.drawImage(surface,0,0);
        canvas.parentElement.classList.add('sculpture-ready');
      };
    } catch(error) { console.warn('3D sculpture unavailable',error); return null; }
  }
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const items=[...document.querySelectorAll('canvas[data-shape]')].map(canvas=>({canvas,visible:false}));
  const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>entries.forEach(e=>{
    const item=items.find(x=>x.canvas===e.target); if(item) item.visible=e.isIntersecting;
  }),{rootMargin:'120px'}) : null;
  items.forEach(item=>{ if(observer) observer.observe(item.canvas); else item.visible=true; });
  let last=0, render;
  function frame(time) {
    requestAnimationFrame(frame);
    if(document.hidden || time-last<32) return;
    last=time;
    if(render === undefined && items.some(item=>item.visible)) render=init() || null;
    if(render) for(const item of items) if(item.visible)
      render(item.canvas,reduce.matches?0:time,Math.min(scrollY/700,1));
  }
  requestAnimationFrame(frame);
})();
