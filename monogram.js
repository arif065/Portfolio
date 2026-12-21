// Arif Irfan | two milled, bevelled solids. Each contour is in model space.
(() => {
  'use strict';
  const canvas = document.querySelector('#emblem canvas');
  const scene = document.querySelector('#home');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' });
  function staticLogo() {
    const emblem=canvas.parentElement;
    emblem.classList.remove('ready');
    emblem.classList.add('fallback');
    emblem.disabled=true;
    emblem.setAttribute('aria-label','Arif Irfan monogram');
  }
  if (!gl) return staticLogo();

  const vertex = `
    attribute vec3 point, normal;
    uniform vec3 turn;
    uniform float aspect;
    varying vec3 eye, norm, local;
    mat2 rotate(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
    vec3 spin(vec3 p){
      p.yz = rotate(turn.x)*p.yz;
      p.xz = rotate(turn.y)*p.xz;
      p.xy = rotate(turn.z)*p.xy;
      return p;
    }
    void main(){
      vec3 p = spin(point);
      local = point;
      eye = vec3(0.,0.,5.8) - p;
      norm = spin(normal);
      gl_Position = vec4(p.xy * vec2(1.,aspect) * 4.08,-p.z,eye.z);
    }`;
  const fragment = `
    precision highp float;
    varying vec3 eye,norm,local;
    uniform float phase;
    float stripe(float x,float y,float w,float softness) {
      return 1.0-smoothstep(w,w+softness,abs(x-y));
    }
    float studio(vec3 r,vec3 p) {
      // Softboxes, a silver horizon and a black studio flag reflected on the bevels.
      float a = r.y + r.x*.37 + .24*p.y - .095*p.x + .075*sin(r.x*5.+p.x*2.);
      float v = mix(.035,.77,smoothstep(-.39,.31,a));
      v += .51*stripe(a,.32,.09,.19);
      v -= .38*stripe(a,.72,.06,.31);
      v += .69*stripe(a,-.59,.045,.17);
      v += .26*stripe(a,-.84,.015,.13);
      v *= 1.-.92*stripe(a,-.15,.027,.13);
      v += .42*stripe(a,-.221,.003,.023);
      v += .87*stripe(r.x + .36*r.z + .15*p.x,-.89,.045,.08);
      v *= 1.-.86*stripe(r.x-.24*r.y,.57,.035,.145);
      v += .94*stripe(r.x-.1*r.y,.83,.027,.07);
      v += .75*stripe(r.y-.65*r.x,.2,.01,.04)*smoothstep(0.,.78,-r.z);
      return v;
    }
    void main(){
      vec3 n=normalize(norm);
      vec3 v=normalize(eye);
      vec3 p=local;
      // Slightly crowned faces pick up the long diagonal strip lights.
      float face=smoothstep(.165,.24,abs(p.z));
      n=normalize(n+face*vec3(.027*sin(4.*p.x+2.*p.y), .092*sin(4.*p.y-3.*p.x)+.14*p.y,0.));
      vec3 r=reflect(-v,n);
      float f=pow(1.-max(dot(n,v),0.),3.);
      float g=studio(r,p);
      float seam = p.x+.39493*p.y-.398;
      g *= 1.-.74*(1.-smoothstep(.08,.29,abs(seam)))*(1.-face*.92);
      g += .21*f;
      vec3 color=mix(vec3(.027,.035,.054),vec3(.88,.917,.97),g);
      color+=.10*smoothstep(.70,1.15,g);
      // Narrow, moving glint from the overhead light.
      color+=.4*stripe(p.x+p.y*.52,sin(phase*.53)*2.,.0,.12)*max(0.,g-.44);
      gl_FragColor=vec4(color,1.);
    }`;
  function shader(type, code) {
    const s=gl.createShader(type);
    gl.shaderSource(s,code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    return s;
  }
  const program=gl.createProgram();
  try {
    gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));
    gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return staticLogo();
  } catch { return staticLogo(); }
  gl.useProgram(program);
  const triangles=[];
  function solid(contour, center) {
    const unit=(x,y)=>[x/Math.hypot(x,y),y/Math.hypot(x,y)];
    const rings=[];
    const points=[];
    // Quadratic corners with explicit outward normals keep the bevel continuous.
    contour.forEach(([x,y],i)=>{
      const a=contour.at(i-1), b=contour[(i+1)%contour.length];
      const [ax,ay]=unit(a[0]-x,a[1]-y), [bx,by]=unit(b[0]-x,b[1]-y);
      const rad=i===5 ? .145 : .112;
      for(let j=0;j<=14;j++){
        const t=j/14,u=1-t;
        const [nx,ny]=unit(ay*u-by*t,bx*t-ax*u);
        points.push([x+rad*(ax*u*u+bx*t*t), y+rad*(ay*u*u+by*t*t),nx,ny]);
      }
    });
    for(const sign of [-1,1]){
      for(let j=0;j<=12;j++){
        const angle=(sign===1?j:12-j)*Math.PI/24;
        const c=Math.cos(angle),s=Math.sin(angle);
        const bevel=.068;
        rings.push(points.map(([x,y,nx,ny])=>[
          x+bevel*(c-1)*nx,y+bevel*(c-1)*ny,sign*(.175+bevel*s),c*nx,c*ny,s*sign
        ]));
      }
    }
    for(let i=0;i<points.length;i++){
      const j=(i+1)%points.length;
      for(let k=1;k<rings.length;k++){
        const a=rings[k-1],b=rings[k];
        triangles.push(...a[i],...a[j],...b[i],...b[i],...b[j],...a[j]);
      }
      for(const sign of [-1,1]){
        const ring=sign>0?rings.at(-1):rings[0];
        triangles.push(...ring[i],...ring[j],...center,.243*sign,0,0,sign);
      }
    }
  }
  solid([[-1.18,-.69],[-.38,.69],[.045,.69],[.59,-.69],[.13,-.69],[-.213,.20],[-.703,-.69]],[-.188,.44]);
  solid([[.753,-.69],[.208,.69],[.627,.69],[1.172,-.69]],[.696,0]);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(triangles),gl.STATIC_DRAW);
  ['point','normal'].forEach((key,i)=>{
    const id=gl.getAttribLocation(program,key);
    gl.enableVertexAttribArray(id);
    gl.vertexAttribPointer(id,3,gl.FLOAT,false,24,i*12);
  });
  gl.enable(gl.DEPTH_TEST);
  const uniform=name=>gl.getUniformLocation(program,name);
  const turn=uniform('turn'), phase=uniform('phase'), aspect=uniform('aspect');
  let x=0,y=0,tx=0,ty=0,visible=true,frame,last=0,clock=0,delta=0;
  let spin=0,target=0;
  const emblem=canvas.parentElement;
  const active=()=>!still.matches && !document.body.classList.contains('paused');
  function size() {
    const scale=Math.min(devicePixelRatio||1,2.5,1050/Math.max(canvas.clientWidth,1));
    canvas.width=Math.round(canvas.clientWidth*scale);
    canvas.height=Math.round(canvas.clientHeight*scale);
    gl.uniform1f(aspect,canvas.width/canvas.height);
    gl.viewport(0,0,canvas.width,canvas.height);
  }
  function draw(t){
    const dt=last?Math.min(.06,(t-last)/1000):0;
    last=t;
    if(active())clock+=dt;
    const v=1-Math.exp(-dt*5);
    x+=(tx-x)*v;
    y+=(ty-y)*v;
    spin+=(target-spin)*(1-Math.exp(-dt*4.5));
    delta=active()?Math.min(1,Math.max(0,-scene.getBoundingClientRect().top/innerHeight)):0;
    const intro=active()?Math.pow(Math.max(0,1-clock/1.55),4):0;
    gl.uniform3f(turn, .125+.075*Math.cos(.89*clock)+y*.29+delta*.4,
      -.33+Math.sin(clock*.65)*.235+x*.54+spin+intro*2.42+delta*1.7, .125+.065*Math.sin(clock*.95)-.075*x-.3*intro);
    gl.uniform1f(phase,clock);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES,0,triangles.length/6);
    emblem.classList.add('ready');
    frame=0;
    if (visible && !document.hidden && active()) frame=requestAnimationFrame(draw);
  }
  function refresh(){
    cancelAnimationFrame(frame);
    last=0;
    if(visible&&!document.hidden&&!gl.isContextLost()) frame=requestAnimationFrame(draw);
  }
  scene.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!active())return;
    tx=e.clientX/innerWidth*2-1;
    ty=e.clientY/innerHeight*2-1;
  });
  scene.addEventListener('pointerleave',()=>{tx=ty=0;});
  emblem.addEventListener('click',()=>{if(active())target+=Math.PI*2;});
  new ResizeObserver(()=>{size();refresh()}).observe(canvas);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;refresh()}).observe(scene);
  document.addEventListener('visibilitychange',refresh);
  document.addEventListener('motionchange',refresh);
  canvas.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(frame);staticLogo();});
  still.addEventListener('change',refresh);
  size();
  refresh();
})();
