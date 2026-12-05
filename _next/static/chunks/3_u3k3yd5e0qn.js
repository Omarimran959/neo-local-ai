(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,45317,a=>{var b=a.i(43476),c=a.i(46932),d=a.i(71645),e=a.i(53034),f=a.i(37806),g=a.i(47414);function h({children:a,...c}){let i=(0,d.useContext)(f.f);(c={...i,...c}).transition=(0,e.f)(c.transition,i.transition),c.isStatic=(0,g.f)(()=>c.isStatic);let j=(0,d.useMemo)(()=>c,[JSON.stringify(c.transition),c.transformPagePoint,c.reducedMotion,c.skipAnimations,c.isValidProp]);return(0,b.jsx)(f.f.Provider,{value:j,children:a})}let i="dark";function j(a,b,c){return Math.min(c,Math.max(b,a))}function k(a,b,c=1){return Math.max(c,Math.round(a*b))}function l(){if("u"<typeof document)return"dark";let a=document.documentElement,b=a.dataset.scheme??a.dataset.theme;return"light"===b||"dark"===b?b:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}function m(a,b){return"function"==typeof a?a(b):a}let n={title:"Particle Drift",source:`<!doctype html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Zenith Compute Network</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://code.iconify.design/iconify-icon/1.0.7/iconify-icon.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&family=Playfair+Display:wght@400&display=swap" rel="stylesheet">
</head>
<body class="bg-[#030509] min-h-screen flex items-center justify-center p-4 md:p-12 font-sans antialiased text-[#FFFFFF] overflow-x-hidden selection:bg-[#60A5FA] selection:text-[#030509]">

    <!-- Gradient Border Shell Technique -->
    <div class="w-full max-w-[1440px] shadow-[0px_100px_80px_rgba(0,0,0,0.12),_0px_41.8px_33.4px_rgba(0,0,0,0.086),_0px_22.3px_17.9px_rgba(0,0,0,0.07)]" style="display:inline-block; padding:1px; border-radius:24px; background:linear-gradient(to right bottom, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.03), rgba(0, 0, 0, 0));">

        <!-- Main Inner Surface -->
        <div class="relative w-full flex flex-col md:flex-row overflow-hidden min-h-[600px] md:min-h-[650px]" style="background:#030509; border-radius:23px; box-shadow:rgba(255, 255, 255, 0.02) 0px 0px 40px 0px inset;">

            <!-- Canvas Particle System Background Field -->
            <canvas id="particle-canvas" class="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-100"></canvas>

            <!-- Matte Noise Texture Overlay -->
            <div class="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none z-10" style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E');"></div>

            <!-- Left Column: Copy & Controls -->
            <div class="w-full md:w-[38%] px-8 lg:px-16 py-10 md:py-14 flex flex-col justify-between relative z-20 shrink-0 border-r border-white/5">

                <!-- Lineart Detail: Corner Brackets -->
                <div class="absolute top-6 left-6 w-3 h-3 border-t border-l border-white/20"></div>
                <div class="absolute top-6 right-6 w-3 h-3 border-t border-r border-white/20"></div>
                <div class="absolute bottom-6 left-6 w-3 h-3 border-b border-l border-white/20"></div>
                <div class="absolute bottom-6 right-6 w-3 h-3 border-b border-r border-white/20"></div>

                <!-- Top Badge -->
                <div class="fade-in-el opacity-0 inline-flex items-center gap-2 px-3 py-1 text-xs font-light tracking-widest uppercase mb-16 border border-white/10 text-[#60A5FA] rounded-full w-max bg-white/5 backdrop-blur-sm">
                    <iconify-icon icon="solar:server-square-linear" stroke-width="1.5" class="text-sm"></iconify-icon>
                    ZENITH COMPUTE
                </div>

                <!-- Heading (Playfair Display) -->
                <div>
                    <h1 id="hero-heading" class="text-5xl md:text-7xl tracking-tight text-[#FFFFFF] mb-6 leading-none opacity-0 font-light" style="font-family: 'Playfair Display', serif;">
                        Infinite execution threads.<br>The cognitive backbone.
                    </h1>

                    <!-- Body Text -->
                    <p class="fade-in-el opacity-0 text-[#9CA3AF] text-lg leading-relaxed max-w-[320px] font-light mb-8" style="font-family: 'Inter', sans-serif;">
                        An autonomous state-management protocol synchronizing distributed workloads across edge micro-clusters and centralized servers. Adjust the target environment to refine processing speed.
                    </p>

                    <!-- Primary Action Button -->
                    <button class="fade-in-el opacity-0 bg-[#60A5FA] text-[#030509] px-8 py-3.5 rounded-full text-sm font-light w-max hover:bg-blue-300 transition-colors flex items-center gap-2" style="font-family: 'Inter', sans-serif;">
                        Provision Network
                        <iconify-icon icon="solar:cpu-linear" stroke-width="1.5" class="text-lg"></iconify-icon>
                    </button>
                </div>

                <!-- Custom Slider Control -->
                <div class="fade-in-el opacity-0 mt-16 pt-8 w-full relative">
                    <!-- Track Line -->
                    <div class="w-full h-[1px] bg-white/10 relative">
                        <!-- Thumb / Active Indicator -->
                        <div class="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-[#60A5FA] rounded-full shadow-[0_0_12px_rgba(96,165,250,0.6)]"></div>
                    </div>

                    <!-- Labels -->
                    <div class="flex justify-between mt-4 w-full" style="font-family: 'Inter', sans-serif;">
                        <span class="text-xs font-light tracking-widest uppercase text-white/30 transition-colors hover:text-[#60A5FA] cursor-pointer">Local</span>
                        <span class="text-xs font-light tracking-widest uppercase text-white/30 transition-colors hover:text-[#60A5FA] cursor-pointer">Edge</span>
                        <span class="text-xs font-light tracking-widest uppercase text-[#60A5FA] cursor-default">Ring</span>
                        <span class="text-xs font-light tracking-widest uppercase text-white/30 transition-colors hover:text-[#60A5FA] cursor-pointer">Core</span>
                        <span class="text-xs font-light tracking-widest uppercase text-white/30 transition-colors hover:text-[#60A5FA] cursor-pointer">Cloud</span>
                    </div>
                </div>

            </div>

            <!-- Right Column: Media Frame -->
            <div class="w-full md:w-[62%] relative bg-transparent overflow-hidden min-h-[400px] md:min-h-0 border-t md:border-t-0 border-white/5 pointer-events-none" style="transform-style: preserve-3d;">

                <!-- Deep Integration Gradients -->
                <div class="absolute inset-0 z-30 pointer-events-none bg-gradient-to-r from-[#030509] via-transparent to-transparent opacity-90"></div>
                <div class="absolute inset-0 z-30 pointer-events-none bg-gradient-to-t from-[#030509] via-[#030509]/30 to-transparent opacity-80"></div>

                <!-- Glassmorphism Floating Logic Card -->
                <div id="floating-card" class="absolute top-[25%] right-[12%] z-40 bg-white/[0.03] backdrop-blur-xl border border-[#60A5FA]/20 p-5 rounded-2xl shadow-[0_22px_40px_rgba(0,0,0,0.4)] w-[220px] text-[#60A5FA] pointer-events-auto">
                    <div class="flex items-center gap-3 mb-4">
                        <div class="w-8 h-8 rounded-full bg-[#60A5FA]/10 border border-[#60A5FA]/20 text-[#60A5FA] flex items-center justify-center">
                            <iconify-icon icon="solar:transfer-horizontal-linear" stroke-width="1.5"></iconify-icon>
                        </div>
                        <span class="text-xs uppercase tracking-widest font-light" style="font-family: 'Inter', sans-serif;">Throughput</span>
                    </div>
                    <div class="text-3xl leading-9 tracking-tighter mb-1" style="font-family: 'Inter', sans-serif;">128.6 PB/s</div>
                    <div class="text-xs uppercase tracking-widest text-[#60A5FA]/60" style="font-family: 'Inter', sans-serif;">Sync Efficiency</div>
                </div>

            </div>
        </div>
    </div>

    <script>
        document.addEventListener("DOMContentLoaded", () => {
            gsap.registerPlugin(ScrollTrigger);

            // --- ASCII Particle System Implementation ---
            const canvas = document.getElementById('particle-canvas');
            const ctx = canvas.getContext('2d');

            let width, height;
            let nodes = [];
            let beams = [];
            const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*()'.split('');
            let mouse = { x: -1000, y: -1000 };

            function resize() {
                width = canvas.clientWidth;
                height = canvas.clientHeight;
                const dpr = window.devicePixelRatio || 1;
                canvas.width = width * dpr;
                canvas.height = height * dpr;
                ctx.scale(dpr, dpr);
            }

            window.addEventListener('resize', () => {
                resize();
                initParticles();
            });

            window.addEventListener('mousemove', e => {
                const rect = canvas.getBoundingClientRect();
                mouse.x = e.clientX - rect.left;
                mouse.y = e.clientY - rect.top;
            });

            function initParticles() {
                nodes = Array.from({ length: 90 }).map(() => ({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vy: (Math.random() * 0.4) + 0.1,
                    char: chars[Math.floor(Math.random() * chars.length)]
                }));

                beams = Array.from({ length: 25 }).map(() => ({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    length: Math.random() * 100 + 50,
                    speed: (Math.random() * 6) + 3,
                    opacity: Math.random() * 0.5 + 0.3
                }));
            }

            resize();
            initParticles();

            function draw() {
                ctx.clearRect(0, 0, width, height);

                // 1. Upward Beams (Fast)
                beams.forEach(b => {
                    b.y -= b.speed;
                    if (b.y + b.length < 0) {
                        b.y = height + 100;
                        b.x = Math.random() * width;
                    }
                    let g = ctx.createLinearGradient(b.x, b.y, b.x, b.y + b.length);
                    g.addColorStop(0, \`rgba(96, 165, 250, $\{b.opacity})\`);
                    g.addColorStop(1, 'transparent');
                    ctx.strokeStyle = g;
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(b.x, b.y);
                    ctx.lineTo(b.x, b.y + b.length);
                    ctx.stroke();
                });

                // 2. Interactive Nodes (ASCII)
                ctx.font = '12px monospace';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';

                // Proximity Lines
                ctx.lineWidth = 0.5;
                for(let i = 0; i < nodes.length; i++) {
                    let n1 = nodes[i];
                    for(let j = i + 1; j < nodes.length; j++) {
                        let n2 = nodes[j];
                        let d = Math.hypot(n1.x - n2.x, n1.y - n2.y);
                        if(d < 120) {
                            ctx.strokeStyle = \`rgba(156, 163, 175, $\{0.15 * (1 - d/120)})\`;
                            ctx.beginPath();
                            ctx.moveTo(n1.x, n1.y);
                            ctx.lineTo(n2.x, n2.y);
                            ctx.stroke();
                        }
                    }
                }

                nodes.forEach(n => {
                    n.y += n.vy; // Slow drift
                    if(n.y > height + 20) {
                        n.y = -20;
                        n.x = Math.random() * width;
                    }

                    let dist = Math.hypot(mouse.x - n.x, mouse.y - n.y);

                    // Dynamic Character Swap
                    if (dist < 180 || Math.random() > 0.98) n.char = chars[Math.floor(Math.random() * chars.length)];

                    // Mouse Connection
                    if (dist < 180) {
                        ctx.strokeStyle = \`rgba(96, 165, 250, $\{0.5 * (1 - dist/180)})\`;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(mouse.x, mouse.y);
                        ctx.stroke();
                    }

                    ctx.fillStyle = dist < 180 ? '#60A5FA' : 'rgba(156, 163, 175, 0.4)';
                    ctx.fillText(n.char, n.x, n.y);
                });

                requestAnimationFrame(draw);
            }
            draw();

            // --- GSAP Timeline Reveals ---
            const heading = document.getElementById('hero-heading');

            // Staggered vertical masked word setup
            const words = heading.innerHTML.trim().split(/(<br\\s*\\/?>|\\s+)/).filter(w => w.trim().length > 0 || w.toLowerCase().includes('<br'));
            let newHTML = '';
            words.forEach(word => {
                if(word.toLowerCase().includes('<br')) {
                    newHTML += '<br/>';
                } else if (word.trim() !== '') {
                    newHTML += \`<span class="inline-block overflow-hidden align-bottom pb-1 -mb-1"><span class="reveal-word inline-block translate-y-full opacity-0">$\{word}</span></span> \`;
                }
            });
            heading.innerHTML = newHTML;
            heading.style.opacity = 1;

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: heading,
                    start: "top 85%"
                },
                delay: 0.1
            });

            tl.to('.reveal-word', {
                y: 0,
                opacity: 1,
                duration: 1.2,
                stagger: 0.04,
                ease: "power4.out"
            }, 0);

            tl.to('.fade-in-el', {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out"
            }, 0.6);

            // Canvas Timeline Integration
            tl.to(canvas, { opacity: 1, duration: 2, ease: "power2.inOut" }, 0.2);

            // Floating Logic independent 3D shifts
            gsap.to('#floating-card', {
                y: "-=12",
                rotationX: 4,
                rotationY: -4,
                duration: 4,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut"
            });
        });
    </script>
</body>
</html>`,supportsMode:!0,background:a=>"light"===a?"#eef1f6":"#030509",targets:[{selector:"#particle-canvas",role:"background"}],patch(a,{size:b,length:c,density:d,mode:e}){let f=Math.round(120*c),g=a.replace("Array.from({ length: 90 })",`Array.from({ length: ${k(90,1,12)} })`.replace(String(k(90,1,12)),String(k(90,d,12)))).replace("Array.from({ length: 25 })",`Array.from({ length: ${k(25,d,4)} })`).replace("length: Math.random() * 100 + 50,",`length: (Math.random() * 100 + 50) * ${c},`).replace("n.y += n.vy; // Slow drift","n.y += n.vy * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1); // Slow drift").replace("b.y -= b.speed;","b.y -= b.speed * ((window.__SF_CONTROLS&&window.__SF_CONTROLS.speed)||1);").replace("if(d < 120) {",`if(d < ${f}) {`).replace("0.15 * (1 - d/120)",`${"light"===e?.22:.15} * (1 - d/${f})`).replace("ctx.lineWidth = 1.5;",`ctx.lineWidth = ${Number((1.5*b).toFixed(2))};`);return"light"===e&&(g=g.replaceAll("rgba(96, 165, 250,","rgba(37, 99, 235,").replaceAll("rgba(156, 163, 175,","rgba(36, 48, 68,").replace("ctx.fillStyle = dist < 180 ? '#60A5FA' : 'rgba(36, 48, 68, 0.4)';","ctx.fillStyle = dist < 180 ? '#2563EB' : 'rgba(36, 48, 68, 0.55)';")),g}};function o({mode:a,speed:c=1,size:e=1,gap:f=2,length:g=1,density:h=1,strokeWidth:k=1,opacity:p=1,hue:q=0,saturation:r=1,brightness:s=1,className:t,style:u}){let v=(0,d.useRef)(null),w=a??n.defaultMode??i,x=function(a){let[b,c]=(0,d.useState)(l);return(0,d.useEffect)(()=>{if(!a||"u"<typeof document)return;let b=document.documentElement,d=window.matchMedia("(prefers-color-scheme: dark)"),e=()=>c(l()),f=new MutationObserver(e);return f.observe(b,{attributes:!0,attributeFilter:["data-scheme","data-theme"]}),d.addEventListener("change",e),e(),()=>{f.disconnect(),d.removeEventListener("change",e)}},[a]),b}("auto"===w),y="auto"===w?x:function(a,b="dark"){return null==a?b:"light"===a||1===a||"1"===a?"light":"dark"}(w,i),z=m(n.background,y),A=j(c,0,3),B=j(e,.05,200),C=j(f,0,64),D=j(g,.35,2.5),E=j(h,.25,2.5),F=j(k,.25,8),G=j(p,.05,1),H=j(q,-180,180),I=j(r,0,2),J=j(s,.35,1.65),K=(0,d.useMemo)(()=>{var a;let b,c,d,e,f,g,h,i;return b=(a={mode:y,speed:1,size:B,gap:C,length:D,density:E,strokeWidth:F,opacity:1}).mode,c=m(n.background,b),d=JSON.stringify(n.targets).replace(/</g,"\\u003c"),e=JSON.stringify({mode:b,speed:a.speed,size:a.size,gap:a.gap,length:a.length,density:a.density,strokeWidth:a.strokeWidth,opacity:a.opacity}).replace(/</g,"\\u003c"),f=n.patch?n.patch(n.source,{size:a.size,gap:a.gap,length:a.length,density:a.density,strokeWidth:a.strokeWidth,mode:b}):n.source,g=`<style data-threeui-focus>
html, body { width: 100% !important; height: 100% !important; min-height: 0 !important; margin: 0 !important; padding: 0 !important; overflow: hidden !important; background: ${c} !important; }
body { position: relative !important; display: flex !important; align-items: center !important; justify-content: center !important; }
body > * { visibility: hidden !important; }
body[data-threeui-ready] > [data-threeui-role] { visibility: visible !important; }
[data-threeui-residual] { display: none !important; }
[data-threeui-role="background"] { position: fixed !important; inset: 0 !important; width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; z-index: 0 !important; opacity: 1 !important; pointer-events: none !important; }
[data-threeui-role="ui"] { position: relative !important; z-index: 1 !important; width: min(calc(100% - 32px), var(--threeui-target-width, 1040px)) !important; max-width: none !important; max-height: calc(100% - 32px) !important; margin: auto !important; overflow: auto !important; opacity: 1 !important; transform: none !important; filter: none !important; flex: none !important; box-sizing: border-box !important; }
${n.focusCss??""}
</style>`,h=`<script data-threeui-controls>
(function () {
  var controls = ${e};
  window.__SF_CONTROLS = controls;
  var origin = performance.now();
  var virtual = 0;
  var last = origin;
  var performanceNow = performance.now.bind(performance);
  var dateNow = Date.now.bind(Date);
  var dateOrigin = dateNow();
  performance.now = function () {
    var real = performanceNow();
    virtual += (real - last) * (controls.speed || 1);
    last = real;
    return origin + virtual;
  };
  Date.now = function () {
    return dateOrigin + (performance.now() - origin);
  };
  var raf = window.requestAnimationFrame.bind(window);
  window.requestAnimationFrame = function (callback) {
    return raf(function () {
      callback(performance.now());
    });
  };
  function applyVisual() {
    var opacity = controls.opacity == null ? 1 : controls.opacity;
    var size = controls.size == null ? 1 : controls.size;
    Array.prototype.forEach.call(document.querySelectorAll('[data-threeui-role]'), function (element) {
      element.style.opacity = String(opacity);
      if (element.getAttribute('data-threeui-role') === 'ui') {
        element.style.transform = 'scale(' + size + ')';
        element.style.transformOrigin = 'center center';
      }
    });
  }
  window.addEventListener('message', function (event) {
    if (!event.data || event.data.type !== 'threeui-controls') return;
    var next = event.data.controls || {};
    Object.keys(next).forEach(function (key) { controls[key] = next[key]; });
    applyVisual();
  });
  window.__SF_APPLY_CONTROLS = applyVisual;
})();
</script>`,i=`<script data-threeui-focus>
(function () {
  var isolated = false;
  function isolate() {
    if (isolated) return;
    var specs = ${d};
    var roots = [];
    specs.forEach(function (spec) {
      var element = document.querySelector(spec.selector);
      if (!element) return;
      element.setAttribute('data-threeui-role', spec.role);
      if (spec.width) element.style.setProperty('--threeui-target-width', spec.width);
      if (!roots.some(function (root) { return root.contains(element); })) roots.push(element);
    });
    if (!roots.length) return;
    isolated = true;
    roots.forEach(function (root) { document.body.appendChild(root); });
    Array.from(document.body.children).forEach(function (element) {
      if (roots.indexOf(element) !== -1) return;
      element.setAttribute('data-threeui-residual', '');
      element.setAttribute('aria-hidden', 'true');
      if ('inert' in element) element.inert = true;
    });
    document.body.setAttribute('data-threeui-ready', '');
    if (window.__SF_APPLY_CONTROLS) window.__SF_APPLY_CONTROLS();
    requestAnimationFrame(function () { window.dispatchEvent(new Event('resize')); });
  }
  function scheduleIsolation() { setTimeout(isolate, 100); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scheduleIsolation, { once: true });
  else scheduleIsolation();
  window.addEventListener("load", isolate, { once: true });
})();
</script>`,f.replace(/<head([^>]*)>/i,`<head$1>${h}${g}`).replace(/<\/body>/i,`${i}</body>`)},[y,E,C,D,B,F]);(0,d.useEffect)(()=>{let a=v.current?.contentWindow;a&&a.postMessage({type:"threeui-controls",controls:{mode:y,speed:A,size:B,gap:C,length:D,density:E,strokeWidth:F,opacity:G}},"*")},[y,E,C,D,G,B,A,F,K]);let L=0===H&&1===I&&1===J?void 0:`hue-rotate(${H}deg) saturate(${I}) brightness(${J})`;return(0,b.jsx)("iframe",{ref:v,className:t,title:n.title,srcDoc:K,sandbox:"allow-scripts",loading:"eager",style:{display:"block",width:"100%",height:"100%",border:0,background:z,filter:L,...u}})}function p(){return(0,b.jsx)("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0",children:(0,b.jsx)("div",{className:"sticky top-0 h-[100svh] w-full",children:(0,b.jsx)(o,{mode:"dark",hue:-70,saturation:.9,opacity:.9,className:"h-full w-full mix-blend-screen"})})})}var q=a.i(33708),q=q,r=a.i(56420);let s={name:"badge-check",size:24,node:[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76",key:"18242g"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["verified"]};s.node;let t=(0,r.f)(s),u={name:"circle-dot",size:24,node:[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]};u.node;let v=(0,r.f)(u),w={name:"compass",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]]};w.node;let x=(0,r.f)(w);var y=a.i(28623);let z=["Omar Imran is an independent creator and founder whose work explores artificial intelligence, software, and interactive experiences.","With a commerce background and a self-directed approach to technical learning, he is developing his skills in Python, AI and large language model integration, APIs, automation, and interface design.","He is an AI engineer in training, learning by combining structured courses with hands-on project work."],A=["Python","AI & LLM integration","APIs","Automation","Interface design"],B=[{id:"max-axiom",name:"MAX / AXIOM",status:"Work in progress · early-stage prototype",kind:"Personal-intelligence project",summary:"An early-stage personal-intelligence project, split into the experience and the system that supports it.",parts:[{name:"MAX",text:"The user-facing experience."},{name:"AXIOM",text:"The supporting system for model routing, task state, memory, permissions, tools and recovery."}],detailTitle:"Prototype work explores",details:["Python","FastAPI endpoints","Local and cloud model routing","SQLite task checkpoints","Usage-budget controls","Health checks","Readable Markdown memory"],tone:"mint",cover:"/founder/max-axiom-cover.webp"},{id:"heisttown",name:"HeistTown",status:"In development",kind:"Original game project · Unity",summary:"An original PC-first, third-person game, inspired by games like Schedule I. Its design direction centres on a compact, reactive neighbourhood.",detailTitle:"The loop it is designed around",details:["Objectives","Escape","Sell the loot","Progression","Character customisation"],tone:"coral",cover:"/founder/heisttown-cover.webp"}],C=[{title:"Introduction to AI",from:"Google · Coursera",date:"Dec 5, 2026",verify:"https://coursera.org/verify/Q2KTPI6VX7P4",file:"/founder/certificates/google-introduction-to-ai.pdf"},{title:"Maximize Productivity With AI Tools",from:"Google · Coursera",date:"Dec 5, 2026",verify:"https://coursera.org/verify/DOTA0F8CPD3O",file:"/founder/certificates/google-maximize-productivity-with-ai-tools.pdf"},{title:"Kaggle AI Agent"},{title:"Google AI Essentials"},{title:"Google AI Professional"},{title:"Python for Everybody",from:"University of Michigan"}],D=[{area:"Education",text:"Pursue further study in artificial intelligence."},{area:"Engineering",text:"Strengthen software-engineering fundamentals."},{area:"Systems",text:"Create dependable, human-centred intelligent systems."},{area:"Projects",text:"Take projects from early prototypes toward complete, useful experiences."}],E=["Useful model routing","Resilient automation","Thoughtful interface design","Clear user control over memory and permissions"],F=["AI","Software","Student technology communities","Creative projects"],G=[{label:"omarimran959@gmail.com",href:"mailto:omarimran959@gmail.com"},{label:"GitHub",href:"https://github.com/Omarimran959"}];function H({children:a,delay:d=0,className:e}){return(0,b.jsx)(c.f.div,{className:e,initial:{opacity:0,y:28},whileInView:{opacity:1,y:0},viewport:{once:!0,margin:"0px 0px -10% 0px"},transition:{duration:.8,delay:d,ease:[.16,1,.3,1]},children:a})}function I({n:a,children:c}){return(0,b.jsxs)("p",{className:"fd-mono mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#8fe3b9]",children:[(0,b.jsx)("span",{className:"text-[#ff9a73]",children:a}),(0,b.jsx)("span",{className:"h-px w-10 bg-gradient-to-r from-[#8fe3b9] to-transparent"}),c]})}function J({children:a}){return(0,b.jsx)("h2",{className:"fd-display text-[clamp(2.3rem,6vw,4.6rem)] font-black uppercase leading-[0.92] tracking-[-0.03em] text-[#f2faf5]",children:a})}function K(){return(0,b.jsx)("section",{id:"about","aria-labelledby":"about-h",className:"mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32",children:(0,b.jsxs)("div",{className:"grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20",children:[(0,b.jsxs)(H,{children:[(0,b.jsx)(I,{n:"01",children:"About"}),(0,b.jsxs)("h2",{id:"about-h",className:"fd-display text-[clamp(2.3rem,6vw,4.6rem)] font-black uppercase leading-[0.92] tracking-[-0.03em] text-[#f2faf5]",children:["Curious,",(0,b.jsx)("br",{}),(0,b.jsx)("span",{className:"bg-gradient-to-r from-[#8fe3b9] via-[#a9d8ff] to-[#ff9a73] bg-clip-text text-transparent",children:"self-taught,"}),(0,b.jsx)("br",{}),"building."]})]}),(0,b.jsxs)("div",{children:[z.map((a,c)=>(0,b.jsx)(H,{delay:.08*c,children:(0,b.jsx)("p",{className:0===c?"mb-5 text-xl leading-relaxed text-[#eaf5ee] sm:text-2xl":"mb-5 text-lg leading-relaxed",children:a})},c)),(0,b.jsxs)(H,{delay:.25,children:[(0,b.jsx)("p",{className:"fd-mono mt-8 mb-3 text-[11px] uppercase tracking-[0.2em] text-[#8aa596]",children:"Currently studying"}),(0,b.jsx)("ul",{className:"flex flex-wrap gap-2","aria-label":"Areas of study",children:A.map(a=>(0,b.jsx)("li",{className:"rounded-full border border-[#8fe3b9]/30 bg-[#8fe3b9]/[0.07] px-4 py-1.5 text-sm text-[#d9f3e5]",children:a},a))})]})]})]})})}let L={mint:{ring:"from-[#8fe3b9] via-[#0f8a5f] to-[#a9d8ff]",text:"text-[#8fe3b9]",chip:"border-[#8fe3b9]/30 bg-[#8fe3b9]/[0.08]",glow:"bg-[#0f8a5f]/40"},coral:{ring:"from-[#ffb48f] via-[#f0734a] to-[#ffd36e]",text:"text-[#ff9a73]",chip:"border-[#ff9a73]/30 bg-[#ff9a73]/[0.08]",glow:"bg-[#f0734a]/35"}};function M(){return(0,b.jsxs)("section",{id:"projects","aria-labelledby":"projects-h",className:"mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32",children:[(0,b.jsxs)(H,{children:[(0,b.jsx)(I,{n:"02",children:"Projects"}),(0,b.jsx)("div",{id:"projects-h",children:(0,b.jsx)(J,{children:"Works in progress"})}),(0,b.jsx)("p",{className:"mt-5 max-w-xl text-lg",children:"Both projects are still being built. What follows is what they are designed to be, not finished products."})]}),(0,b.jsx)("div",{className:"mt-14 grid gap-6 lg:grid-cols-2",children:B.map((a,c)=>(0,b.jsx)(H,{delay:.1*c,children:(0,b.jsx)(N,{p:a})},a.id))})]})}function N({p:a}){let c=L[a.tone];return(0,b.jsx)("article",{"aria-labelledby":`${a.id}-h`,className:`relative h-full rounded-[22px] bg-gradient-to-br p-px ${c.ring}`,children:(0,b.jsxs)("div",{className:"group relative flex h-full flex-col overflow-hidden rounded-[21px] bg-[#0e2018] p-7 sm:p-9",children:[a.cover&&(0,b.jsxs)("div",{className:"relative -mx-7 -mt-7 mb-7 h-56 overflow-hidden sm:-mx-9 sm:-mt-9 sm:h-64",children:[(0,b.jsx)("img",{src:a.cover,alt:`${a.name} cover art`,loading:"lazy",className:"h-full w-full object-cover object-[center_62%] transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"}),(0,b.jsx)("div",{"aria-hidden":!0,className:"absolute inset-0 bg-gradient-to-b from-transparent via-[#0e2018]/20 to-[#0e2018]"})]}),(0,b.jsx)("div",{"aria-hidden":!0,className:`pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full blur-3xl ${c.glow}`}),(0,b.jsxs)("div",{className:"relative flex flex-wrap items-center justify-between gap-3",children:[(0,b.jsx)("span",{className:"fd-mono text-[11px] uppercase tracking-[0.2em] text-[#8aa596]",children:a.kind}),(0,b.jsxs)("span",{className:`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${c.chip} ${c.text}`,children:[(0,b.jsx)(v,{"aria-hidden":!0,className:"size-3.5 animate-pulse motion-reduce:animate-none"}),a.status]})]}),(0,b.jsx)("h3",{id:`${a.id}-h`,className:"fd-display relative mt-6 text-[clamp(2rem,4.4vw,3.2rem)] font-black uppercase leading-none tracking-[-0.03em] text-[#f2faf5]",children:a.name}),(0,b.jsx)("p",{className:"relative mt-4 text-lg leading-relaxed",children:a.summary}),a.parts&&(0,b.jsx)("dl",{className:"relative mt-6 grid gap-3 sm:grid-cols-2",children:a.parts.map(a=>(0,b.jsxs)("div",{className:"rounded-xl border border-white/10 bg-white/[0.03] p-4",children:[(0,b.jsx)("dt",{className:`fd-display text-lg font-black uppercase ${c.text}`,children:a.name}),(0,b.jsx)("dd",{className:"mt-1 text-sm leading-relaxed",children:a.text})]},a.name))}),(0,b.jsx)("p",{className:"fd-mono relative mt-7 mb-3 text-[11px] uppercase tracking-[0.2em] text-[#8aa596]",children:a.detailTitle}),(0,b.jsx)("ul",{className:"relative mt-auto flex flex-wrap gap-2",children:a.details.map((d,e)=>(0,b.jsxs)("li",{className:"flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-[#e2f1e8]",children:["heisttown"===a.id&&(0,b.jsx)("span",{className:`fd-mono text-[10px] ${c.text}`,children:String(e+1).padStart(2,"0")}),d]},d))})]})})}function O(){return(0,b.jsxs)("section",{id:"learning","aria-labelledby":"learning-h",className:"mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32",children:[(0,b.jsxs)(H,{children:[(0,b.jsx)(I,{n:"03",children:"Certificates & learning"}),(0,b.jsx)("div",{id:"learning-h",children:(0,b.jsx)(J,{children:"Completed so far"})})]}),(0,b.jsx)("ul",{className:"mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",children:C.map((a,c)=>(0,b.jsx)("li",{children:(0,b.jsx)(H,{delay:.07*c,className:"h-full",children:(0,b.jsxs)("div",{className:"group flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-6 transition-colors hover:border-[#8fe3b9]/40",children:[(0,b.jsx)(t,{"aria-hidden":!0,className:"size-7 text-[#8fe3b9]"}),(0,b.jsx)("p",{className:"fd-display mt-8 text-xl font-black leading-tight text-[#f2faf5]",children:a.title}),a.from&&(0,b.jsx)("p",{className:"mt-2 text-sm text-[#a9d8ff]",children:a.from}),(0,b.jsxs)("p",{className:"fd-mono mt-auto pt-6 text-[10px] uppercase tracking-[0.2em] text-[#8aa596]",children:["Completed",a.date?` \xb7 ${a.date}`:""]}),(a.verify||a.file)&&(0,b.jsxs)("div",{className:"mt-4 flex flex-wrap gap-2 text-xs",children:[a.file&&(0,b.jsxs)("a",{href:a.file,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1 rounded-full border border-[#8fe3b9]/30 bg-[#8fe3b9]/[0.07] px-3 py-1.5 text-[#d9f3e5] transition hover:border-[#8fe3b9]/70",children:["View certificate ",(0,b.jsx)(q.f,{"aria-hidden":!0,className:"size-3.5"})]}),a.verify&&(0,b.jsxs)("a",{href:a.verify,target:"_blank",rel:"noreferrer",className:"inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-[#cfe2d7] transition hover:border-white/40",children:["Verify ",(0,b.jsx)(q.f,{"aria-hidden":!0,className:"size-3.5"})]})]})]})})},a.title))}),(0,b.jsx)(H,{delay:.3,children:(0,b.jsx)("p",{className:"mt-6 text-sm text-[#8aa596]",children:"More to come. Learning continues on this foundation."})})]})}function P(){return(0,b.jsxs)("section",{id:"goals","aria-labelledby":"goals-h",className:"mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32",children:[(0,b.jsxs)(H,{children:[(0,b.jsx)(I,{n:"04",children:"Goals"}),(0,b.jsx)("div",{id:"goals-h",children:(0,b.jsx)(J,{children:"Where this is going"})})]}),(0,b.jsx)("ol",{className:"mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2",children:D.map((a,c)=>(0,b.jsx)("li",{className:"bg-[#0d1e16] p-7 sm:p-9",children:(0,b.jsxs)(H,{delay:.06*c,children:[(0,b.jsxs)("p",{className:"fd-mono text-[11px] uppercase tracking-[0.2em] text-[#ff9a73]",children:[String(c+1).padStart(2,"0")," · ",a.area]}),(0,b.jsx)("p",{className:"mt-4 text-xl leading-snug text-[#eaf5ee] sm:text-2xl",children:a.text})]})},a.area))}),(0,b.jsx)(H,{delay:.2,children:(0,b.jsxs)("div",{className:"mt-10 flex flex-col gap-4 sm:flex-row sm:items-center",children:[(0,b.jsxs)("p",{className:"fd-mono flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#8aa596]",children:[(0,b.jsx)(x,{"aria-hidden":!0,className:"size-4 text-[#a9d8ff]"})," Project interests"]}),(0,b.jsx)("ul",{className:"flex flex-wrap gap-2",children:E.map(a=>(0,b.jsx)("li",{className:"rounded-full border border-[#a9d8ff]/30 bg-[#a9d8ff]/[0.07] px-4 py-1.5 text-sm text-[#dcefff]",children:a},a))})]})})]})}function Q(){return(0,b.jsx)("section",{id:"contact","aria-labelledby":"contact-h",className:"mx-auto max-w-6xl scroll-mt-24 px-5 pt-24 pb-20 sm:px-8 sm:pt-32",children:(0,b.jsx)(H,{children:(0,b.jsxs)("div",{className:"relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0f8a5f] via-[#0c6b4b] to-[#0b1a13] p-8 sm:p-14",children:[(0,b.jsx)("div",{"aria-hidden":!0,className:"pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[#ff9a73]/30 blur-3xl"}),(0,b.jsx)(I,{n:"05",children:"Contact"}),(0,b.jsx)("h2",{id:"contact-h",className:"fd-display relative max-w-3xl text-[clamp(2.1rem,5.4vw,4.2rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] text-white",children:"Let’s build something thoughtful."}),(0,b.jsx)("p",{className:"relative mt-6 max-w-2xl text-lg text-[#e3f5ea]",children:"Omar welcomes thoughtful collaboration around:"}),(0,b.jsx)("ul",{className:"relative mt-4 flex flex-wrap gap-2",children:F.map(a=>(0,b.jsxs)("li",{className:"flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm text-white",children:[(0,b.jsx)(y.f,{"aria-hidden":!0,className:"size-3.5 text-[#ffd36e]"}),a]},a))}),G.length>0&&(0,b.jsx)("ul",{className:"relative mt-10 flex flex-wrap gap-3",children:G.map(a=>(0,b.jsx)("li",{children:(0,b.jsxs)("a",{href:a.href,target:a.href.startsWith("http")?"_blank":void 0,rel:"noreferrer",className:"inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-medium text-[#0b1a13] transition hover:bg-[#ffd36e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white",children:[a.label," ",(0,b.jsx)(q.f,{"aria-hidden":!0,className:"size-4"})]})},a.href))})]})})})}a.s(["FounderSections",0,function(){return(0,b.jsx)(h,{reducedMotion:"user",children:(0,b.jsxs)("div",{className:"fd-sans relative overflow-hidden bg-[#0b1a13] text-[#cfe2d7]",children:[(0,b.jsxs)("div",{"aria-hidden":!0,className:"pointer-events-none absolute inset-0",children:[(0,b.jsx)("div",{className:"absolute -left-40 top-20 h-[38rem] w-[38rem] rounded-full bg-[#0f8a5f]/25 blur-[120px]"}),(0,b.jsx)("div",{className:"absolute -right-40 top-[45%] h-[34rem] w-[34rem] rounded-full bg-[#f0734a]/15 blur-[120px]"}),(0,b.jsx)("div",{className:"absolute bottom-0 left-1/3 h-[30rem] w-[30rem] rounded-full bg-[#5aa9e6]/15 blur-[120px]"})]}),(0,b.jsx)(p,{}),(0,b.jsxs)("div",{className:"relative",children:[(0,b.jsx)(K,{}),(0,b.jsx)(M,{}),(0,b.jsx)(O,{}),(0,b.jsx)(P,{}),(0,b.jsx)(Q,{}),(0,b.jsxs)("footer",{className:"mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-8 text-sm text-[#8aa596] sm:px-8",children:[(0,b.jsxs)("span",{children:["© ",new Date().getFullYear()," ","Omar Imran"]}),(0,b.jsxs)("span",{className:"flex flex-wrap items-center gap-6",children:[(0,b.jsx)("a",{href:"/",className:"rounded-md underline-offset-4 hover:text-[#f2faf5] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8fe3b9]",children:"← Back to XENON AI"}),(0,b.jsx)("a",{href:"#top",className:"rounded-md underline-offset-4 hover:text-[#f2faf5] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8fe3b9]",children:"Back to top ↑"})]})]})]})]})})}],45317)},62858,a=>{var b=a.i(43476),c=a.i(71645),d=a.i(49492),e=a.i(88653),f=a.i(23070),g=a.i(8149);let h=Object.assign({renderer:a.i(54505).f},f.f,g.f);var i=a.i(48070),j=a.i(13565);function k({children:a,features:d,strict:e=!1}){let[,f]=(0,c.useState)(!l(d)),g=(0,c.useRef)(void 0);if(!l(d)){let{renderer:a,...b}=d;g.current=a,(0,j.f)(b)}return(0,c.useEffect)(()=>{l(d)&&d().then(({renderer:a,...b})=>{(0,j.f)(b),g.current=a,(0,c.startTransition)(()=>f(!0))})},[]),(0,b.jsx)(i.f.Provider,{value:{renderer:g.current,strict:e},children:a})}function l(a){return"function"==typeof a}var m=a.i(46932);let n=(0,a.i(7051).f)();m.f;var o=a.i(83411),p=a.i(12381);function q(a,...b){let c=a.length;return(0,p.f)(b.filter(o.f),function(){let d="";for(let e=0;e<c;e++){d+=a[e];let c=b[e];c&&(d+=(0,o.f)(c)?c.get():c)}return d})}var r=a.i(35382),s=a.i(72328),t=a.i(91994),u=a.i(95420),v=a.i(56420);let w={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};w.node;let x=(0,v.f)(w);var y=a.i(33708),y=y;let z=(...a)=>a.filter(Boolean).join(" "),A=[.16,1,.3,1],B={delays:{nav:0,first:.1,last:.25,portrait:.4,book:.6,pad:.7,intro:.8,socials:1.15},letterStagger:.055,depth:{portrait:14,first:6,last:9},letter:{perCharacter:.075,pauseAfterPunctuation:.36,beforeSeal:1.4,press:.8,sealHold:4.8},bookTilt:14,bookOpen:34,bookCycle:3,spotlight:{radius:145,readyAfter:2.1},cursor:{dot:10,ring:44,disc:72,readLabel:"Click"}},C={drawAt:.1,drawDuration:.75,floodAt:.7,floodDuration:.65,openAt:1.4,openDuration:.85,fontTimeout:1.2},D="(hover: hover) and (pointer: fine)",E={eyebrow:"",greeting:"",stamp:"",postmark:"",seal:"",sealing:"",messages:[],counter:""},F=(0,c.createContext)(null),G=()=>{let a=(0,c.useContext)(F);if(!a)throw Error("Elias parts must render inside <Elias>");return a},H=()=>{let{REDUCED:a}=G(),b=(0,s.f)();return a??b},I=(0,c.createContext)(!0),J=()=>(0,c.useContext)(I),K=(0,c.createContext)(!0),L=()=>(0,c.useContext)(K),M=a=>{let b=(0,c.useCallback)(b=>{let c=window.matchMedia(a);return c.addEventListener("change",b),()=>c.removeEventListener("change",b)},[a]);return(0,c.useSyncExternalStore)(b,()=>window.matchMedia(a).matches,()=>!1)},N=(a,b,c=1)=>a?{duration:0}:{delay:b,duration:c,ease:A},O=a=>(0,b.jsxs)("svg",{width:"0",height:"0","aria-hidden":!0,focusable:"false",className:"absolute",...a,children:[(0,b.jsxs)("filter",{id:"ea-ink-duotone",colorInterpolationFilters:"sRGB",children:[(0,b.jsx)("feColorMatrix",{type:"matrix",values:"0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0"}),(0,b.jsxs)("feComponentTransfer",{children:[(0,b.jsx)("feFuncR",{type:"table",tableValues:"0.043 0.08 0.06 0.945"}),(0,b.jsx)("feFuncG",{type:"table",tableValues:"0.102 0.2 0.54 0.969"}),(0,b.jsx)("feFuncB",{type:"table",tableValues:"0.075 0.16 0.37 0.941"})]})]}),(0,b.jsxs)("filter",{id:"ea-ink-outline",children:[(0,b.jsx)("feMorphology",{in:"SourceAlpha",operator:"erode",radius:"2",result:"inside"}),(0,b.jsx)("feComposite",{in:"SourceGraphic",in2:"inside",operator:"out"})]})]}),P=({label:a,icon:c="right",href:d,disabled:e=!1,onClick:f,className:g})=>{let h="up-right"===c?y.f:x,i=z("ea-cta","up-right"===c&&"ea-cta-diagonal",g),j=(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("span",{className:"ea-cta-label",children:a}),(0,b.jsxs)("span",{"aria-hidden":!0,className:"ea-cta-mark",children:[(0,b.jsx)(h,{className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),(0,b.jsx)(h,{className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})]});return d?(0,b.jsx)("a",{href:d,className:i,children:j}):(0,b.jsx)("button",{type:"button",className:i,disabled:e,onClick:f,children:j})},Q=({text:a,delay:d,from:e,reverse:f=!1})=>{let{MOTION:g}=G(),[h,i]=(0,c.useState)([]),j=(0,c.useRef)(null),k=H(),l=J(),m=[...a],o="below"===e?"105%":"-105%";return(0,c.useEffect)(()=>{let b=!0;return document.fonts.ready.then(()=>{b&&j.current&&i(((a,b)=>{let c=document.createElement("canvas").getContext("2d");if(!c)return[];let d=getComputedStyle(a),e="uppercase"===d.textTransform?b.toUpperCase():b;return c.font=`${d.fontWeight} 100px ${d.fontFamily}`,[...e].map((a,b)=>{let d,f=e[b+1];return f?(d=a+f,(c.measureText(d).width-c.measureText(a).width-c.measureText(f).width)/100):0})})(j.current,a))}),()=>{b=!1}},[a]),(0,b.jsx)("span",{ref:j,"aria-hidden":!0,className:"inline-block whitespace-nowrap",children:m.map((a,c)=>{let e=f?m.length-1-c:c;return(0,b.jsx)("span",{className:"ea-letter-mask inline-block",style:h[c]?{marginRight:`${h[c]}em`}:void 0,children:(0,b.jsx)(n.span,{className:"inline-block",initial:{transform:`translateY(${o})`},animate:l?{transform:"translateY(0%)"}:void 0,transition:N(k,d+e*g.letterStagger,1.05),children:a})},`${a}-${c}`)})})},R={stiffness:420,damping:34,mass:.5},S=()=>{let[a,d]=(0,c.useState)("dot"),e=(0,c.useRef)(null),f=(0,c.useRef)("dot"),g=(0,r.f)(-100),h=(0,r.f)(-100),i=(0,r.f)(0),j=(0,t.f)(g,R),k=(0,t.f)(h,R),{MOTION:l}=G(),{dot:m,ring:o,disc:p,readLabel:q}=l.cursor;return(0,c.useEffect)(()=>{let a=e.current?.parentElement;if(!a)return;let b=b=>{var c;let e=a.getBoundingClientRect(),j=(c=b.target)instanceof Element?c.closest(".ea-book-frame")?"read":c.closest("a, button")?"link":"dot":"dot";g.set(b.clientX-e.left),h.set(b.clientY-e.top),i.set(1),j!==f.current&&(f.current=j,d(j))},c=()=>i.set(0);return a.addEventListener("pointermove",b,{passive:!0}),a.addEventListener("pointerleave",c),()=>{a.removeEventListener("pointermove",b),a.removeEventListener("pointerleave",c)}},[g,h,i]),(0,b.jsxs)("div",{ref:e,"aria-hidden":!0,className:"pointer-events-none absolute inset-0 z-[60] overflow-hidden",children:[(0,b.jsxs)(n.div,{className:"absolute top-0 left-0",style:{x:j,y:k,opacity:i},children:[(0,b.jsx)(n.div,{className:"border-ea-accent absolute rounded-full border-[1.5px]",style:{width:o,height:o,left:-o/2,top:-o/2},initial:{transform:"scale(0.2)",opacity:0},animate:"link"===a?{transform:"scale(1)",opacity:1}:{transform:"scale(0.2)",opacity:0},transition:{duration:.35,ease:A}}),(0,b.jsx)(n.div,{className:"bg-ea-accent text-ea-page absolute grid place-items-center rounded-full text-[11px] font-medium tracking-[0.18em] uppercase",style:{width:p,height:p,left:-p/2,top:-p/2},initial:{transform:"scale(0)",opacity:0},animate:"read"===a?{transform:"scale(1)",opacity:1}:{transform:"scale(0)",opacity:0},transition:{duration:.4,ease:A},children:q})]}),(0,b.jsx)(n.div,{className:"absolute top-0 left-0",style:{x:g,y:h,opacity:i},children:(0,b.jsx)(n.div,{className:"bg-ea-accent ring-ea-page absolute rounded-full ring-2",style:{width:m,height:m,left:-m/2,top:-m/2},animate:{transform:"dot"===a?"scale(1)":"link"===a?"scale(0.5)":"scale(0)"},transition:{duration:.3,ease:A}})})]})},T=[.76,0,.24,1],U=({onOpen:a})=>{let{INTRO:e,NAME:f,SPLASH:g}=G(),[h,i]=(0,c.useState)(!1),[j,k]=(0,c.useState)(!1),l=(0,c.useRef)(!1),m=(0,c.useId)(),o=(0,r.f)(0),p=(0,u.f)(o,a=>a-1),s=q`radial-gradient(circle ${o}px at 50% 50%, transparent ${p}px, #000 ${o}px)`,t=(0,c.useId)(),v=(0,c.useCallback)(()=>{if(l.current)return;l.current=!0,a();let b=Math.hypot(window.innerWidth,window.innerHeight)/2+24;(0,d.f)(o,b,{duration:g.openDuration,ease:T}).then(()=>k(!0))},[o,a]);return((0,c.useEffect)(()=>{let a=!0,b=new Promise(a=>window.setTimeout(a,1e3*g.fontTimeout));return Promise.race([document.fonts.ready,b]).then(()=>{a&&i(!0)}),()=>{a=!1}},[]),(0,c.useEffect)(()=>{if(!h)return;let a=window.setTimeout(v,1e3*g.openAt);return()=>window.clearTimeout(a)},[h,v]),(0,c.useEffect)(()=>{if(j)return;let a=document.documentElement,b=a.style.overflow;return a.style.overflow="hidden",window.addEventListener("keydown",v),()=>{a.style.overflow=b,window.removeEventListener("keydown",v)}},[j,v]),j)?null:(0,b.jsxs)(n.div,{"aria-hidden":!0,className:"ea-splash bg-ea-ink fixed top-0 left-0 z-50 flex h-svh w-full flex-col",style:{maskImage:s,WebkitMaskImage:s},onPointerDown:v,children:[(0,b.jsx)("div",{className:"ea-wrap flex h-19 shrink-0 items-center",children:(0,b.jsx)(n.p,{className:"text-ea-page/70 flex gap-[0.6em] text-[11px] font-medium tracking-[0.2em] uppercase",initial:{opacity:0},animate:h?{opacity:1}:void 0,transition:{delay:.2,duration:.8},children:e.roles.map((a,d)=>(0,b.jsxs)(c.Fragment,{children:[d>0&&(0,b.jsx)("span",{className:"text-ea-accent",children:"/"}),(0,b.jsx)("span",{children:a})]},a))})}),(0,b.jsx)("div",{className:"pointer-events-none absolute inset-0 flex items-center justify-center",children:(0,b.jsxs)("svg",{viewBox:"0 23 1000 414",className:"ea-splash-name font-ea-display font-black",children:[(0,b.jsxs)("defs",{children:[(0,b.jsx)("clipPath",{id:t,children:(0,b.jsx)(n.rect,{x:0,y:0,width:1e3,height:440,style:{originX:0},initial:{scaleX:0},animate:h?{scaleX:1}:void 0,transition:{delay:g.drawAt,duration:g.drawDuration,ease:A}})}),(0,b.jsx)("clipPath",{id:m,children:(0,b.jsx)(n.circle,{cx:0,cy:230,r:70,initial:{x:-260,scale:1},animate:h?{x:500,scale:760/70}:void 0,transition:{delay:g.floodAt,duration:g.floodDuration,ease:T}})})]}),(0,b.jsxs)("g",{clipPath:`url(#${t})`,filter:"url(#ea-ink-outline)",textAnchor:"middle",children:[(0,b.jsx)("text",{x:500,y:255,fontSize:300,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:f.first.toUpperCase()}),(0,b.jsx)("text",{x:500,y:424,fontSize:196,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:f.last.toUpperCase()})]}),(0,b.jsxs)("g",{clipPath:`url(#${m})`,textAnchor:"middle",children:[(0,b.jsx)("text",{x:500,y:255,fontSize:300,letterSpacing:"0.02em",fill:"var(--color-ea-accent)",children:f.first.toUpperCase()}),(0,b.jsx)("text",{x:500,y:424,fontSize:196,letterSpacing:"0.02em",fill:"var(--color-ea-page)",children:f.last.toUpperCase()})]})]})})]})},V=({label:a,href:c,active:d=!1,step:e})=>{let{MOTION:f}=G(),g=H(),h=J();return(0,b.jsx)(n.li,{initial:{opacity:0,transform:"translateY(8px)"},animate:h?{opacity:1,transform:"translateY(0px)"}:void 0,transition:N(g,f.delays.nav+.15+.08*e,.8),children:(0,b.jsx)("a",{href:c,"aria-current":d?"page":void 0,className:z("ea-nav-link inline-flex min-h-10 items-center gap-2 font-medium uppercase",d?"text-ea-accent":"text-ea-ink"),children:(0,b.jsxs)("span",{className:"ea-roll",children:[(0,b.jsx)("span",{children:a}),(0,b.jsx)("span",{"aria-hidden":!0,children:a})]})})})},W=()=>{let{BRAND:a,MOTION:c,NAV_CTA:d,NAV_LINKS:e,NAV_STATUS:f}=G(),g=H(),h=J(),{left:i,right:j}=e;return(0,b.jsx)("header",{className:"ea-wrap",children:(0,b.jsxs)("nav",{"aria-label":"Main",className:"ea-nav",children:[(0,b.jsx)("a",{href:a.href,className:"ea-nav-logo font-ea-display text-ea-accent overflow-y-clip leading-none font-black tracking-[-0.045em] uppercase",children:(0,b.jsx)(n.span,{className:"block",initial:{transform:"translateY(105%)"},animate:h?{transform:"translateY(0%)"}:void 0,transition:N(g,c.delays.nav,.9),children:a.name})}),(0,b.jsxs)(n.p,{className:"ea-nav-status",initial:{opacity:0},animate:h?{opacity:1}:void 0,transition:N(g,c.delays.nav+.5,.8),children:[(0,b.jsx)("span",{"aria-hidden":!0,className:"ea-nav-status-dot"}),f.label,(0,b.jsx)("span",{"aria-hidden":!0,className:"text-ea-accent",children:"·"}),(0,b.jsx)("span",{className:"text-ea-ink",children:f.detail})]}),(0,b.jsx)("ul",{className:"ea-nav-left",children:i.map((a,c)=>(0,b.jsx)(V,{...a,step:i.length-1-c},a.label))}),(0,b.jsx)("ul",{className:"ea-nav-right",children:j.map((a,c)=>(0,b.jsx)(V,{...a,step:c},a.label))}),(0,b.jsx)(n.div,{className:"ea-nav-cta",initial:{opacity:0,transform:"translateY(8px)"},animate:h?{opacity:1,transform:"translateY(0px)"}:void 0,transition:N(g,c.delays.nav+.15+.08*j.length,.8),children:d&&(0,b.jsx)(P,{label:d.label,href:d.href,icon:"up-right"})})]})})},X={opacity:0,transform:"translateY(0.45em)",clipPath:"inset(0% 0% 100% 0%)"},Y={opacity:1,transform:"translateY(0em)",clipPath:"inset(-20% -5% -35% -5%)"},Z=()=>{let{INTRO:a,MOTION:d}=G(),e=H(),f=J(),g=d.delays.intro;return(0,b.jsxs)("div",{className:"ea-intro",children:[(0,b.jsx)(n.p,{className:"ea-intro-roles text-ea-ink font-medium uppercase",initial:X,animate:f?Y:void 0,transition:N(e,g,.9),children:a.roles.map((a,d)=>(0,b.jsxs)(c.Fragment,{children:[d>0&&(0,b.jsx)("span",{"aria-hidden":!0,className:"text-ea-accent",children:"/"}),(0,b.jsx)("span",{children:a})]},a))}),(0,b.jsx)("p",{className:"ea-intro-headline text-ea-ink font-medium",children:a.headline.map((a,c)=>(0,b.jsx)(n.span,{className:"block",initial:X,animate:f?Y:void 0,transition:N(e,g+.1+.09*c,1),children:a},a))}),(0,b.jsx)(n.hr,{className:"ea-intro-rule bg-ea-accent origin-left border-0",initial:{transform:"scaleX(0)"},animate:f?{transform:"scaleX(1)"}:void 0,transition:N(e,g+.45,.9)}),(0,b.jsx)(n.p,{className:"ea-intro-description text-ea-muted font-light",initial:{opacity:0,transform:"translateY(10px)"},animate:f?{opacity:1,transform:"translateY(0px)"}:void 0,transition:N(e,g+.55,.9),children:a.description})]})},$=()=>{let{MOTION:a,SOCIAL_LINKS:d}=G(),e=H(),f=J(),g=b=>N(e,a.delays.socials+.07*b,.8);return(0,b.jsx)("ul",{"aria-label":"Social links",className:"ea-socials text-ea-ink flex items-center gap-2.5 text-[14px] lg:gap-2 lg:text-[13px]",children:d.map((a,d)=>(0,b.jsxs)(c.Fragment,{children:[d>0&&(0,b.jsx)(n.li,{"aria-hidden":!0,className:"text-ea-accent",initial:{opacity:0},animate:f?{opacity:1}:void 0,transition:g(2*d-1),children:"/"}),(0,b.jsx)(n.li,{initial:{opacity:0,transform:"translateY(8px)"},animate:f?{opacity:1,transform:"translateY(0px)"}:void 0,transition:g(2*d),children:(0,b.jsx)("a",{href:a.href,target:"_blank",rel:"noreferrer",className:"ea-link inline-flex min-h-10 items-center",children:a.label})})]},a.label))})},_=()=>{let a=new Date;return a.setDate(a.getDate()+1),a.toLocaleDateString("en-US",{month:"short",day:"numeric"})},aa=a=>String(a).padStart(2,"0"),ab=({date:a})=>{let{LETTER:c}=G(),d=H(),e=(a,b)=>d?{duration:0}:{delay:a,duration:b,ease:A};return(0,b.jsxs)("span",{"aria-hidden":!0,className:"ea-envelope",children:[(0,b.jsx)(n.span,{className:"ea-envelope-letter",initial:{transform:"translateY(-78%)"},animate:{transform:"translateY(6%)"},transition:e(.2,1.05)}),(0,b.jsx)("span",{className:"ea-envelope-side ea-envelope-left"}),(0,b.jsx)("span",{className:"ea-envelope-side ea-envelope-right"}),(0,b.jsx)("span",{className:"ea-envelope-bottom"}),(0,b.jsx)(n.span,{className:"ea-envelope-flap",initial:{transform:"rotateX(180deg)",opacity:0},animate:{transform:"rotateX(0deg)",opacity:1},transition:e(1.2,.95),children:(0,b.jsx)("span",{className:"ea-envelope-flap-shape"})}),(0,b.jsx)(n.span,{className:"ea-wax-seal font-ea-display",initial:{transform:"scale(2.2)",opacity:0},animate:{transform:"scale(1)",opacity:1},transition:e(2.25,.55),children:c.seal}),(0,b.jsxs)(n.span,{className:"ea-postmark",initial:{transform:"scale(1.7) rotate(-34deg)",opacity:0},animate:{transform:"scale(1) rotate(-12deg)",opacity:1},transition:e(2.75,.55),children:[(0,b.jsx)("span",{children:c.postmark}),(0,b.jsx)("span",{className:"ea-postmark-date",children:a})]})]})},ac=()=>{let{LETTER:a,MOTION:d}=G(),[f,g]=(0,c.useState)(0),[h,i]=(0,c.useState)(0),[j,k]=(0,c.useState)("typing"),l=(0,c.useRef)({step:"",ms:0}),m=H(),o=J(),p=L(),q=d.letter,r=a.messages[f],s=m?r:r.slice(0,h),t=s.length===r.length,u=m?{duration:0}:{duration:.75,ease:A};return(0,c.useEffect)(()=>{let b,c;if(!o||m||!p)return;if("typing"===j&&h<r.length){let a=r[h-1]??"";b=q.perCharacter+(/[,.]/.test(a)?q.pauseAfterPunctuation:0),c=()=>i(a=>a+1)}else"typing"===j?(b=q.beforeSeal,c=()=>k("pressing")):"pressing"===j?(b=q.press,c=()=>k("sealing")):(b=q.sealHold,c=()=>{g(b=>(b+1)%a.messages.length),i(0),k("typing")});let d=`${f}:${j}:${h}`,e=l.current.step===d?l.current.ms:0,n=performance.now()-e,s=window.setTimeout(c,Math.max(0,1e3*b-e));return()=>{l.current={step:d,ms:performance.now()-n},window.clearTimeout(s)}},[o,m,p,f,j,h,r,q]),(0,b.jsxs)(n.section,{"aria-label":a.eyebrow,className:"ea-pad",initial:{clipPath:"inset(0% 0% 0% 100%)"},animate:o?{clipPath:"inset(-10% -10% 0% -10%)"}:void 0,transition:N(m,d.delays.pad,1.15),children:[(0,b.jsx)("p",{className:"sr-only",children:`${a.greeting} ${a.messages[0]}`}),(0,b.jsx)("div",{"aria-hidden":!0,className:"ea-pad-inner",children:(0,b.jsx)(e.f,{mode:"wait",initial:!1,children:"sealing"!==j?(0,b.jsxs)(n.div,{className:"ea-letter-sheet",initial:{opacity:0,transform:"translateY(28px) rotate(-1.4deg)"},animate:{opacity:1,transform:"translateY(0px) rotate(-1.4deg)"},exit:{opacity:0,transform:"translateY(40px) scale(0.94) rotate(-1.4deg)"},transition:u,children:[(0,b.jsx)("p",{className:"ea-letter-eyebrow",children:a.eyebrow}),(0,b.jsx)("span",{className:z("ea-letter-stamp",t&&"is-ready","pressing"===j&&"is-pressed"),children:a.stamp}),(0,b.jsx)("p",{className:"ea-letter-greeting",children:a.greeting}),(0,b.jsxs)("p",{className:"ea-letter-field ea-letter-read",children:[s,"typing"===j&&!m&&(0,b.jsx)("span",{className:"ea-letter-caret"})]}),(0,b.jsxs)("p",{className:"ea-letter-meta",children:[a.counter," ",aa(f+1)," / ",aa(a.messages.length)]})]},`sheet-${f}`):(0,b.jsxs)(n.div,{className:"ea-letter-envelope-view",initial:{opacity:0},animate:{opacity:1},exit:{opacity:0,x:"70%",rotate:8},transition:m?{duration:0}:{duration:.9,ease:[.6,0,.35,1]},children:[(0,b.jsxs)("p",{className:"ea-letter-eyebrow",children:[a.sealing," · ",_()]}),(0,b.jsx)(ab,{date:_()})]},`envelope-${f}`)})})]})},ad={sunrise:a=>(0,b.jsxs)("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...a,children:[(0,b.jsx)("rect",{width:"100",height:"139",fill:"#f8dccb"}),(0,b.jsx)("circle",{cx:"50",cy:"96",r:"38",fill:"#fbe7da"}),(0,b.jsx)("path",{d:"M20 96a30 30 0 0 1 60 0Z",fill:"#ff9f80"}),(0,b.jsx)("rect",{y:"96",width:"100",height:"43",fill:"#f3c7ae"}),(0,b.jsx)("rect",{x:"14",y:"104",width:"72",height:"2.4",rx:"1.2",fill:"#eab295"}),(0,b.jsx)("rect",{x:"24",y:"112",width:"52",height:"2.4",rx:"1.2",fill:"#eab295"}),(0,b.jsx)("rect",{x:"34",y:"120",width:"32",height:"2.4",rx:"1.2",fill:"#eab295"})]}),lamp:a=>(0,b.jsxs)("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...a,children:[(0,b.jsx)("rect",{width:"100",height:"139",fill:"#d3e3d2"}),(0,b.jsx)("circle",{cx:"70",cy:"86",r:"30",fill:"#e6efdf"}),(0,b.jsx)("circle",{cx:"70",cy:"86",r:"14",fill:"#f6efd9"}),(0,b.jsx)("rect",{x:"12",y:"112",width:"56",height:"10",rx:"1.5",fill:"#8fb59a"}),(0,b.jsx)("rect",{x:"18",y:"102",width:"46",height:"10",rx:"1.5",fill:"#a9c8b1"}),(0,b.jsx)("rect",{x:"14",y:"92",width:"40",height:"10",rx:"1.5",fill:"#f2e9d6"}),(0,b.jsx)("rect",{x:"0",y:"122",width:"100",height:"17",fill:"#bcd4bd"})]}),path:a=>(0,b.jsxs)("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...a,children:[(0,b.jsx)("rect",{width:"100",height:"139",fill:"#e2daf0"}),(0,b.jsx)("circle",{cx:"84",cy:"30",r:"7",fill:"#f6f1fb"}),(0,b.jsx)("path",{d:"M92 139c-10-14-34-14-30-28s24-12 14-26-46-6-50-18",fill:"none",stroke:"#b4a6d8",strokeWidth:"8",strokeLinecap:"round"}),(0,b.jsxs)("g",{fill:"#f6f1fb",children:[(0,b.jsx)("circle",{cx:"79",cy:"128",r:"1.6"}),(0,b.jsx)("circle",{cx:"65",cy:"116",r:"1.6"}),(0,b.jsx)("circle",{cx:"73",cy:"100",r:"1.6"}),(0,b.jsx)("circle",{cx:"60",cy:"88",r:"1.6"}),(0,b.jsx)("circle",{cx:"42",cy:"82",r:"1.6"})]})]}),days:a=>{let c=Array.from({length:20},(a,b)=>({x:20+b%5*15,y:84+11*Math.floor(b/5),marked:12===b}));return(0,b.jsxs)("svg",{viewBox:"0 0 100 139",preserveAspectRatio:"xMidYMid slice","aria-hidden":!0,...a,children:[(0,b.jsx)("rect",{width:"100",height:"139",fill:"#d3e6f1"}),c.map(a=>(0,b.jsx)("circle",{cx:a.x,cy:a.y,r:a.marked?5:3.4,fill:a.marked?"#ff9f80":"#a3c8de"},`${a.x}-${a.y}`))]})}},ae={stiffness:160,damping:20,mass:.7},af={stiffness:90,damping:17,mass:.9},ag=()=>{let{BOOK_CARD:a,BOOKS:d,MOTION:f,NAME:g}=G(),[h,i]=(0,c.useState)(0),[j,k]=(0,c.useState)(!1),[l,m]=(0,c.useState)(!1),[o,p]=(0,c.useState)(!1),q=(0,c.useRef)(null),s=(0,c.useRef)(null),v=H(),w=J(),x=L(),z=M(D),A=(0,r.f)(0),B=(0,r.f)(0),C=(0,r.f)(0),E=(0,r.f)(0),F=(0,t.f)(A,ae),I=(0,t.f)(B,ae),K=(0,t.f)(C,ae),O=(0,t.f)(E,af),P=(0,u.f)([F,O],([a,b])=>(-24+a*f.bookTilt)*(1-b)+3*a*b),Q=(0,u.f)([I,O],([a,b])=>(6-a*f.bookTilt*.5)*(1-b)-2*a*b),R=(0,u.f)(O,a=>`${50*a}%`),S=(0,u.f)(O,a=>1+.2*a),T=(0,u.f)(O,a=>1+1.1*a),U=(0,u.f)([K,O],([a,b])=>-Math.max(a*f.bookOpen,178*b)),V=z&&!v,{delays:W}=f,X=d[h],Y=ad[X.art],Z={rotateY:P,rotateX:Q,x:R,scale:S,"--ea-cover":X.colors.cover,"--ea-cover-type":X.colors.type,"--ea-spine":X.colors.spine},$=()=>{k(!1),E.set(0)};return(0,c.useEffect)(()=>{if(!j)return;let a=a=>{"Escape"===a.key&&$()};return window.addEventListener("keydown",a),()=>window.removeEventListener("keydown",a)}),(0,c.useEffect)(()=>()=>{q.current&&window.clearTimeout(q.current)},[]),(0,c.useEffect)(()=>{if(!w||o||j||v||!x)return;let a=s.current?.index===h?s.current.ms:0,b=performance.now()-a,c=window.setTimeout(()=>{m(!0),i(a=>(a+1)%d.length)},Math.max(0,1e3*f.bookCycle-a));return()=>{s.current={index:h,ms:performance.now()-b},window.clearTimeout(c)}},[w,o,j,v,x,h]),(0,c.useEffect)(()=>{s.current=null},[o,j]),(0,b.jsxs)("figure",{className:"ea-book",children:[(0,b.jsx)(n.button,{type:"button","aria-expanded":j,"aria-label":`${j?a.close:a.open} ${X.title}`,className:"ea-book-frame block w-full overflow-hidden",initial:{clipPath:"inset(0% 0% 100% 0%)"},animate:w?{clipPath:"inset(0% 0% 0% 0%)"}:void 0,transition:N(v,W.book,1.05),onPointerEnter:()=>{p(!0),V&&!j&&C.set(1)},onPointerMove:a=>{if(!V)return;let b=a.currentTarget.getBoundingClientRect();A.set((a.clientX-b.left)/b.width*2-1),B.set((a.clientY-b.top)/b.height*2-1)},onPointerLeave:()=>{p(!1),A.set(0),B.set(0),C.set(0)},onClick:()=>{if(C.set(0),!j){k(!0),v&&O.jump(1),E.set(1);return}$(),v&&O.jump(0),q.current=window.setTimeout(()=>{m(!0),i(a=>(a+1)%d.length)},650*!v)},children:(0,b.jsxs)("span",{"aria-hidden":!0,className:"ea-book-stage",children:[(0,b.jsx)(n.span,{className:"ea-book-shadow",style:{scaleX:T}}),(0,b.jsx)(e.f,{initial:!1,children:(0,b.jsx)(n.span,{className:"ea-book-slot",initial:{transform:"translateX(100%)"},animate:{transform:"translateX(0%)"},exit:{transform:"translateX(-100%)"},transition:v?{duration:0}:{duration:.9,ease:[.65,0,.35,1]},children:(0,b.jsxs)(n.span,{className:"ea-book-3d",style:Z,initial:!l&&{y:"18%",opacity:0},animate:w?{y:"0%",opacity:1}:void 0,transition:N(v,W.book+.35,1.1),children:[(0,b.jsx)("span",{className:"ea-book-back"}),(0,b.jsx)("span",{className:"ea-book-edge"}),(0,b.jsx)("span",{className:"ea-book-spine",children:(0,b.jsx)("span",{children:X.title})}),(0,b.jsxs)("span",{className:"ea-book-page",children:[(0,b.jsx)("span",{className:"ea-book-page-text",children:X.text}),(0,b.jsx)("span",{className:"ea-book-folio",children:a.folio})]}),(0,b.jsx)("span",{className:"ea-book-hinge",children:(0,b.jsxs)(n.span,{className:"ea-book-cover",style:{rotateY:U},children:[(0,b.jsx)("span",{className:"ea-book-cover-front",children:X.image?(0,b.jsx)("img",{src:X.image.src,alt:X.image.alt,className:"ea-book-art ea-book-photo",draggable:!1}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(Y,{className:"ea-book-art"}),(0,b.jsx)("span",{className:"ea-book-title font-ea-display",children:X.coverLines.map(a=>(0,b.jsx)("span",{className:"block",children:a},a))}),(0,b.jsx)("span",{className:"ea-book-byline",children:(0,b.jsx)("span",{children:`${g.first} ${g.last}`.trim()})})]})}),(0,b.jsxs)("span",{className:"ea-book-cover-inside",children:[(0,b.jsx)("span",{className:"ea-book-page-chapter",children:X.chapter}),(0,b.jsx)("span",{className:"ea-book-inside-title font-ea-display",children:X.chapterTitle})]})]})})]})},h)})]})}),(0,b.jsx)("p",{className:"sr-only","aria-live":"polite",children:j?`${X.title}. ${X.chapter}: ${X.chapterTitle}. ${X.text}`:""}),(0,b.jsxs)("figcaption",{className:"ea-book-caption flex items-center gap-3",children:[(0,b.jsx)(n.span,{className:"ea-book-label text-ea-ink mr-auto text-[15px] font-medium whitespace-nowrap",initial:{opacity:0,transform:"translateX(-12px)"},animate:w?{opacity:1,transform:"translateX(0px)"}:void 0,transition:N(v,W.book+.45,.8),children:(0,b.jsx)(n.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:X.label},h)}),(0,b.jsx)(n.span,{className:"ea-book-topics text-ea-muted text-[13px] whitespace-nowrap",initial:{opacity:0},animate:w?{opacity:1}:void 0,transition:N(v,W.book+.6,.8),children:(0,b.jsx)(n.span,{className:"block",initial:{opacity:0,transform:"translateY(6px)"},animate:{opacity:1,transform:"translateY(0px)"},children:X.topics.map((a,d)=>(0,b.jsxs)(c.Fragment,{children:[d>0&&(0,b.jsx)("span",{"aria-hidden":!0,className:"text-ea-accent",children:" / "}),a]},a))},h)}),(0,b.jsx)(n.a,{href:a.href,"aria-label":`Read about ${X.title}`,className:"ea-book-arrow relative shrink-0 rounded-full after:absolute after:-inset-2",initial:{transform:"scale(0) rotate(-90deg)"},animate:w?{transform:"scale(1) rotate(0deg)"}:void 0,transition:N(v,W.book+.7,.7),children:(0,b.jsxs)("span",{className:"ea-cta-mark ea-cta-diagonal",children:[(0,b.jsx)(y.f,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-out",strokeWidth:2}),(0,b.jsx)(y.f,{"aria-hidden":!0,className:"ea-cta-arrow ea-cta-arrow-in",strokeWidth:2})]})})]})]})},ah={stiffness:50,damping:18,mass:.9},ai={stiffness:380,damping:36,mass:.6},aj=()=>{let{BOOKS:a,IMAGES:e,LETTER:f,MOTION:g,NAME:h,REDUCED:i}=G(),[j,k]=(0,c.useState)(!1),[l,m]=(0,c.useState)(!1),[o,p]=(0,c.useState)(!0),s=(0,c.useRef)(null),v=(0,c.useRef)(null),w=(0,c.useRef)(!1),x=H(),y=M(D),B=M("(min-width: 1024px) and (min-aspect-ratio: 5/4)"),C=M("(prefers-reduced-motion: reduce)"),E=i??C,F=(0,r.f)(0),J=(0,r.f)(0),L=(0,t.f)(F,ah),P=(0,t.f)(J,ah),R=(0,u.f)(L,a=>-(a*g.depth.first)),T=(0,u.f)(P,a=>-(.4*(a*g.depth.first))),V=(0,u.f)(L,a=>-(a*g.depth.last)),X=(0,u.f)(P,a=>-(.3*(a*g.depth.last))),Y=(0,u.f)(L,a=>a*g.depth.portrait),_=(0,r.f)(0),aa=(0,r.f)(0),ab=(0,r.f)(0),ad=(0,t.f)(_,ai),ae=(0,t.f)(aa,ai),af=q`${ad}px`,aj=q`${ae}px`,ak=q`${ab}px`,{delays:al,spotlight:am}=g,an=y&&!x,ao=an&&B&&l,ap=j||E,aq=y&&!E;(0,c.useEffect)(()=>{if(!ap)return;let a=window.setTimeout(()=>m(!0),1e3*am.readyAfter);return()=>window.clearTimeout(a)},[ap,am.readyAfter]),(0,c.useEffect)(()=>{let a=s.current;if(!a)return;let b=!0,c=()=>p(b&&!document.hidden),d=new IntersectionObserver(([a])=>{b=a.isIntersecting,c()});return d.observe(a),document.addEventListener("visibilitychange",c),()=>{d.disconnect(),document.removeEventListener("visibilitychange",c)}},[]);let ar=(0,c.useCallback)(()=>k(!0),[]);return(0,b.jsxs)("section",{ref:s,id:"top","aria-label":`${h.first} ${h.last}`,className:z("ea-hero bg-ea-page text-ea-ink font-ea-sans relative",aq&&"ea-has-cursor"),onPointerMove:a=>{if(!an||(F.set(a.clientX/window.innerWidth*2-1),J.set(a.clientY/window.innerHeight*2-1),!ao||!v.current))return;let b=v.current.getBoundingClientRect(),c=a.clientX-b.left,e=a.clientY-b.top;w.current||(w.current=!0,1>ab.get()&&(ad.jump(c),ae.jump(e)),(0,d.f)(ab,am.radius,{duration:.6,ease:A})),_.set(c),aa.set(e)},onPointerLeave:()=>{F.set(0),J.set(0),w.current=!1,(0,d.f)(ab,0,{duration:.45,ease:A})},children:[(0,b.jsx)(O,{}),aq&&(0,b.jsx)(S,{}),!E&&(0,b.jsx)(U,{onOpen:ar}),(0,b.jsxs)(I.Provider,{value:ap,children:[(0,b.jsx)(W,{}),(0,b.jsx)("div",{className:"ea-wrap ea-stage",children:(0,b.jsxs)(n.div,{ref:v,className:"ea-canvas",style:{"--ea-spot-x":af,"--ea-spot-y":aj,"--ea-spot-r":ak},children:[(0,b.jsxs)("div",{className:"ea-figure",children:[(0,b.jsx)("div",{className:"ea-layer ea-layer-name ea-layer-base",children:(0,b.jsxs)("h1",{className:"ea-name font-ea-display font-black uppercase",children:[(0,b.jsx)("span",{className:"sr-only",children:`${h.first} ${h.last}`}),(0,b.jsx)(n.span,{className:"ea-name-first text-ea-accent",style:{x:R,y:T},children:(0,b.jsx)(Q,{text:h.first,delay:al.first,from:"below"})}),(0,b.jsx)(n.span,{className:"ea-name-last text-ea-ink",style:{x:V,y:X},children:(0,b.jsx)(Q,{text:h.last,delay:al.last,from:"above",reverse:!0})})]})}),ao&&(0,b.jsx)("div",{"aria-hidden":!0,className:"ea-layer ea-layer-name ea-layer-ink",children:(0,b.jsxs)("div",{className:"ea-name font-ea-display font-black uppercase",children:[(0,b.jsx)(n.span,{className:"ea-name-first ea-ink-first",style:{x:R,y:T},children:h.first}),(0,b.jsx)(n.span,{className:"ea-name-last ea-ink-last",style:{x:V,y:X},children:h.last})]})}),(0,b.jsx)("div",{className:"ea-layer ea-layer-portrait ea-layer-base",children:e.portrait&&(0,b.jsx)(n.img,{src:e.portrait.src,alt:e.portrait.alt,width:e.portrait.width,height:e.portrait.height,fetchPriority:"high",decoding:"async",className:"ea-portrait origin-bottom",style:{x:Y},initial:{clipPath:"inset(100% 0% 0% 0%)",scale:1.06},animate:ap?{clipPath:"inset(0% 0% 0% 0%)",scale:1}:void 0,transition:N(x,al.portrait,1.3)})}),ao&&e.portrait&&(0,b.jsx)("div",{"aria-hidden":!0,className:"ea-layer ea-layer-portrait ea-layer-ink",children:(0,b.jsx)(n.img,{src:e.portrait.src,alt:"",width:e.portrait.width,height:e.portrait.height,decoding:"async",className:"ea-portrait ea-ink-portrait",style:{x:Y}})})]}),(0,b.jsx)(Z,{}),(0,b.jsxs)(K.Provider,{value:o,children:[f.messages.length>0&&(0,b.jsx)(ac,{}),a.length>0&&(0,b.jsx)(ag,{})]}),(0,b.jsx)($,{})]})})]})]})},ak={width:"100%"},al=`/* Theme tokens of the block (its @theme), scoped to the component */
[data-slot='elias'],
.ea-hero {
  --color-ea-page: #f6f4f0;
  --color-ea-accent: #ff4829;
  --color-ea-ink: #171412;
  --color-ea-muted: #77716e;
  --color-ea-paper: #efe9df;

  --font-ea-display: 'Inter', ui-sans-serif, system-ui, sans-serif;
  --font-ea-sans: 'Figtree', ui-sans-serif, system-ui, sans-serif;
  --font-ea-mono: 'IBM Plex Mono', ui-monospace, 'Courier New', monospace;
}

/* The utilities the block's @theme generated (bg-ea-page, text-ea-ink, font-ea-display, ...), defined here because the host's Tailwind does not know these tokens */
@layer utilities {
  .bg-ea-page {
    background-color: var(--color-ea-page);
  }
  .bg-ea-ink {
    background-color: var(--color-ea-ink);
  }
  .bg-ea-accent {
    background-color: var(--color-ea-accent);
  }
  .text-ea-page {
    color: var(--color-ea-page);
  }
  .text-ea-page\\/70 {
    color: color-mix(in oklab, var(--color-ea-page) 70%, transparent);
  }
  .text-ea-ink {
    color: var(--color-ea-ink);
  }
  .text-ea-accent {
    color: var(--color-ea-accent);
  }
  .text-ea-muted {
    color: var(--color-ea-muted);
  }
  .border-ea-accent {
    border-color: var(--color-ea-accent);
  }
  .ring-ea-page {
    --tw-ring-color: var(--color-ea-page);
  }
  .font-ea-display {
    font-family: var(--font-ea-display);
  }
  .font-ea-sans {
    font-family: var(--font-ea-sans);
  }
  .font-ea-mono {
    font-family: var(--font-ea-mono);
  }
}

/**
 * The navbar and the composition share one centred container with a 16, 24 then 40px gutter; the hero is the
 * size container they measure it from. On the wide composition the container fills the screen's width up to
 * 1440px (--ea-w) and the design scales with it; past that nothing grows and the extra space goes to the sides.
 */
.ea-hero {
  --ea-gutter: 16px;
  --ea-nav-h: 84px;
  --ea-w: min(100cqw - 2 * var(--ea-gutter), 1440px);
  container-type: inline-size;
  min-height: 100svh;
  overflow: clip;
}

@media (min-width: 640px) {
  .ea-hero {
    --ea-gutter: 24px;
  }
}

@media (min-width: 1024px) {
  .ea-hero {
    --ea-gutter: 40px;
  }
}

.ea-wrap {
  width: var(--ea-w);
  margin-inline: auto;
}

/**
 * Navbar below 1024px: the logo centred on the first row with the contact button at its right end, and the four
 * links spread across the second row with equal space between them (the two link lists dissolve into the grid,
 * which spaces its four columns evenly). From 1024px it becomes a single row.
 */
.ea-nav {
  container-type: inline-size;
  display: grid;
  grid-template-columns: repeat(4, auto);
  justify-content: space-between;
  align-items: center;
  row-gap: 6px;
  padding-block: 14px 6px;
}

.ea-nav-logo {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: center;
}

.ea-nav-cta {
  grid-row: 1;
  grid-column: 1 / -1;
  justify-self: end;
}

.ea-nav-left,
.ea-nav-right {
  display: contents;
  white-space: nowrap;
}

.ea-nav-left > li,
.ea-nav-right > li {
  grid-row: 2;
}

/**
 * Below 1024px (phones and tablets) the contact button is its arrow disc alone; its label stays for screen
 * readers. On a desktop it shows the label beside the disc.
 */
@media (max-width: 1023px) {
  .ea-nav-cta .ea-cta {
    gap: 0;
    padding: 4px;
  }

  .ea-nav-cta .ea-cta-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

/* The note at the navbar's left edge: shown from 1024px, where it balances the contact button */
.ea-nav-status {
  display: none;
}

/* Rolling labels: the visible copy slides up and out as its twin slides up into place */
.ea-roll {
  position: relative;
  display: inline-block;
  overflow: hidden;
  line-height: 1.25;
}

.ea-roll > span {
  display: block;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-roll > span + span {
  position: absolute;
  inset: 0;
  transform: translateY(100%);
}

@media (hover: hover) {
  .ea-nav-link:hover .ea-roll > span:first-child {
    transform: translateY(-100%);
  }

  .ea-nav-link:hover .ea-roll > span + span {
    transform: translateY(0);
  }
}

/* Menu type: medium capitals with open tracking; the current page is marked with a small orange dot */
.ea-nav-link {
  font-size: clamp(12px, 3.4vw, 13px);
  letter-spacing: 0.06em;
}

.ea-nav-link[aria-current='page']::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.ea-nav-logo {
  font-size: 28px;
}

/**
 * From 640px the navbar is one row: the wordmark in the exact centre and the four links mirroring each other
 * around it with one equal gap (--ea-nav-gap); the contact button ends on the right edge. Type and spacing
 * follow the screen only within set limits, tighter on a tablet so everything fits on the row.
 */
@media (min-width: 640px) {
  .ea-nav {
    --ea-nav-u: calc(100cqw / 1280);
    --ea-nav-gap: clamp(16px, 2.6vw, 28px);
    grid-template-columns: 1fr auto 1fr;
    grid-template-areas: 'left logo right';
    justify-content: normal;
    height: var(--ea-nav-h);
    padding-block: 0;
  }

  .ea-nav-logo {
    grid-area: logo;
  }

  .ea-nav-left,
  .ea-nav-right {
    display: flex;
  }

  .ea-nav-left {
    grid-area: left;
    justify-self: end;
    gap: var(--ea-nav-gap);
    margin-right: var(--ea-nav-gap);
  }

  .ea-nav-right {
    grid-area: right;
    justify-self: start;
    gap: var(--ea-nav-gap);
    margin-left: var(--ea-nav-gap);
  }

  .ea-nav-cta {
    grid-area: right;
  }

  .ea-nav-link {
    font-size: clamp(13px, 14 * var(--ea-nav-u), 15px);
  }

  .ea-nav-logo {
    font-size: clamp(26px, 29 * var(--ea-nav-u), 32px);
  }
}

@media (min-width: 1024px) {
  .ea-nav {
    --ea-nav-gap: clamp(36px, 64 * var(--ea-nav-u), 80px);
  }
}

/* The navbar's status note needs the room a wider screen gives, so it appears from 1280px */
@media (min-width: 1280px) {
  .ea-nav-status {
    grid-area: left;
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--color-ea-muted);
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    white-space: nowrap;
  }

  /* A live dot: a soft ring breathes out from it, slowly, so it reads as present without pulling focus */
  .ea-nav-status-dot {
    position: relative;
    width: 7px;
    height: 7px;
    margin-right: 2px;
    border-radius: 50%;
    background: var(--color-ea-accent);
  }

  .ea-nav-status-dot::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: var(--color-ea-accent);
    animation: ea-breathe 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
  }
}

/**
 * The ink button (CONTACT and the letter's actions): an outlined pill with an orange arrow disc at its end. On
 * hover or keyboard focus a circle of ink grows out of the disc until it fills the pill, the label turns to
 * the page colour, and the arrow leaves its disc as a fresh one arrives from the other side.
 */
.ea-cta {
  --ea-cta-mark: 34px;
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  height: 44px;
  padding-inline: 20px 5px;
  overflow: hidden;
  border: 1px solid rgb(23 20 18 / 0.4);
  border-radius: 999px;
  color: var(--color-ea-ink);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transition:
    color 0.4s cubic-bezier(0.16, 1, 0.3, 1),
    border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

/* The ink starts as a dot at the disc's centre; scaled up 14 times it covers any of these pills */
.ea-cta::before {
  content: '';
  position: absolute;
  z-index: -1;
  top: 50%;
  right: calc(5px + var(--ea-cta-mark) / 2);
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  margin: calc(var(--ea-cta-mark) / -2) calc(var(--ea-cta-mark) / -2) 0 0;
  border-radius: 50%;
  background: var(--color-ea-ink);
  transform: scale(0);
  transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-mark {
  position: relative;
  display: grid;
  place-items: center;
  width: var(--ea-cta-mark);
  height: var(--ea-cta-mark);
  overflow: hidden;
  border-radius: 50%;
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow {
  position: absolute;
  width: 44%;
  height: 44%;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.ea-cta-arrow-in {
  transform: translateX(-160%);
}

.ea-cta-diagonal .ea-cta-arrow-in {
  transform: translate(-160%, 160%);
}

.ea-cta:disabled {
  opacity: 0.4;
}

@media (hover: hover) {
  .ea-cta:not(:disabled):hover {
    border-color: var(--color-ea-ink);
    color: var(--color-ea-page);
  }

  .ea-cta:not(:disabled):hover::before {
    transform: scale(14);
  }

  .ea-cta:not(:disabled):hover .ea-cta-mark {
    transform: scale(1.06);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-out {
    transform: translateX(160%);
  }

  .ea-cta-diagonal:not(:disabled):hover .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-cta:not(:disabled):hover .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

.ea-cta:focus-visible {
  border-color: var(--color-ea-ink);
  color: var(--color-ea-page);
  outline: 2px solid var(--color-ea-accent);
  outline-offset: 3px;
}

.ea-cta:focus-visible::before {
  transform: scale(14);
}

/**
 * Phones and tablets: the name and portrait form one framed figure, the portrait standing on a sheet of paper;
 * the introduction, the writing pad, the book and the social links follow it
 */
.ea-stage {
  padding-block: 12px 40px;
}

.ea-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-areas:
    'figure'
    'intro'
    'pad'
    'book'
    'socials';
  row-gap: 40px;
}

.ea-figure {
  grid-area: figure;
  position: relative;
  container-type: inline-size;
}

/* The name and portrait layers only matter on the wide composition; on smaller screens they leave no box */
.ea-layer {
  display: contents;
}

/* The ink spotlight's twins: the name as outlined type, the portrait through the ink duotone filter */
.ea-ink-first,
.ea-ink-last {
  color: var(--color-ea-accent);
  filter: url(#ea-ink-outline);
}

.ea-ink-last {
  color: var(--color-ea-ink);
}

.ea-ink-portrait {
  filter: url(#ea-ink-duotone);
}

.ea-name {
  position: relative;
  display: flex;
  flex-direction: column;
  line-height: 0.8;
}

/* Set on each line, not the heading, so the em resolves against the giant size rather than 16px */
.ea-name-first,
.ea-name-last {
  letter-spacing: 0.02em;
}

/**
 * Each letter of the name is revealed inside a mask that hugs the capitals (overshoot included) rather than the
 * line box, so a letter in motion only ever shows within its own line and never crosses the other one
 */
.ea-name {
  --ea-mask-top: 0.015em;
  --ea-mask-bottom: 0.015em;
}

.ea-letter-mask {
  clip-path: inset(var(--ea-mask-top) -0.25em var(--ea-mask-bottom) -0.25em);
}

/**
 * Inter's capitals start 0.039em inside their box and MONROE's box ends 0.05em past its last stroke (its
 * trailing letter-spacing included), so the margins put the ink itself on the container edges
 */

.ea-name-first {
  font-size: 27.4cqw;
  margin-left: -0.039em;
}

.ea-name-last {
  align-self: flex-end;
  font-size: 22.3cqw;
  margin-right: -0.05em;
}

/* The paper the portrait stands on, where the composition's desk sits on a wide screen */
.ea-figure::after {
  content: '';
  display: block;
  width: 64cqw;
  height: 60cqw;
  margin: 3cqw 0 0 auto;
  border-radius: 10px 10px 0 0;
  background: var(--color-ea-paper);
}

.ea-portrait {
  position: absolute;
  z-index: 1;
  top: 9cqw;
  left: -3cqw;
  height: calc(100% - 9cqw);
  width: auto;
  max-width: none;
}

.ea-intro {
  grid-area: intro;
}

.ea-intro-roles {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75em;
  font-size: 11px;
  letter-spacing: 0.2em;
  margin-bottom: 14px;
}

.ea-intro-headline {
  font-size: 24px;
  line-height: 1.14;
  letter-spacing: -0.01em;
  margin-bottom: 22px;
}

.ea-intro-rule {
  width: 52px;
  height: 2px;
  margin-bottom: 22px;
}

.ea-intro-description {
  max-width: 260px;
  font-size: 15px;
  line-height: 1.55;
}

.ea-book {
  grid-area: book;
}

.ea-book-frame {
  position: relative;
  aspect-ratio: 324 / 207;
  border-radius: 10px;
  background: var(--color-ea-paper);
  container-type: size;
}

.ea-book-caption {
  margin-top: 12px;
}

.ea-socials {
  grid-area: socials;
}

@media (min-width: 640px) {
  .ea-canvas {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    grid-template-areas:
      'figure figure'
      'intro book'
      'pad pad'
      'socials socials';
    column-gap: 32px;
  }

  .ea-figure::after {
    height: 48cqw;
  }
}

/**
 * The letter to tomorrow. The area holds one view at a time: the letter sheet, the sealed envelope, the sent note,
 * the waiting envelope, or the opened letter. The sheet is the paper, tipped slightly as if just set down.
 */
.ea-pad {
  grid-area: pad;
  position: relative;
}

.ea-pad-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 380px;
}

.ea-letter-sheet,
.ea-letter-envelope-view {
  position: relative;
  display: flex;
  flex: 1;
  flex-direction: column;
}

.ea-letter-sheet {
  padding: 24px 22px 18px;
  border-radius: 4px;
  background: #fbf9f5;
  box-shadow: 0 18px 40px -18px rgb(23 20 18 / 0.45);
}

.ea-letter-eyebrow {
  padding-right: 64px;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}

.ea-letter-stamp {
  position: absolute;
  top: 14px;
  right: 14px;
  display: grid;
  place-items: center;
  width: 76px;
  height: 76px;
  padding: 0 0 0 0.16em;
  border: 2px solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 10.5px;
  font-weight: 700;
  line-height: 1.3;
  text-align: center;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  transform: rotate(12deg);
  transition:
    transform 0.45s cubic-bezier(0.16, 1, 0.3, 1),
    background-color 0.3s,
    color 0.3s,
    opacity 0.4s;
}

/* Dim while the letter is being typed, full once it is finished, and pressed flat in orange as it seals */
.ea-letter-stamp {
  opacity: 0.35;
}

.ea-letter-stamp.is-ready {
  opacity: 1;
}

.ea-letter-stamp.is-pressed {
  background: var(--color-ea-accent);
  color: var(--color-ea-page);
  transform: rotate(0deg) scale(0.86);
}

.ea-letter-greeting {
  display: block;
  margin-top: 20px;
  color: var(--color-ea-ink);
  font-family: var(--font-ea-mono);
  font-size: 17px;
}

.ea-letter-field {
  flex: 1;
  width: 100%;
  min-height: 84px;
  margin-top: 4px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-ea-ink);
  caret-color: var(--color-ea-accent);
  font-family: var(--font-ea-mono);
  font-size: 17px;
  line-height: 1.65;
  resize: none;
  outline: none;
}

.ea-letter-read {
  white-space: pre-wrap;
}

/* The typewriter's caret: an orange block that blinks after the last typed character */
.ea-letter-caret {
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  margin-left: 2px;
  background: var(--color-ea-accent);
  vertical-align: -0.2em;
  animation: ea-caret 1s steps(2, jump-none) infinite;
}

@keyframes ea-caret {
  50% {
    opacity: 0;
  }
}

.ea-letter-meta {
  margin-top: auto;
  color: var(--color-ea-muted);
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.ea-letter-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-top: auto;
}

.ea-letter-row .ea-letter-meta {
  margin-top: 0;
}

/* The sealing view: its label above the envelope, both centred in the letter's space at every width */
.ea-letter-envelope-view {
  align-items: center;
  justify-content: center;
  gap: 18px;
  text-align: center;
}

/* The label here has no stamp to clear, so it drops the sheet's right inset and stays truly centred */
.ea-letter-envelope-view .ea-letter-eyebrow {
  padding-right: 0;
}

/**
 * The envelope from the back: paper body, two side folds and a bottom fold meeting under a top flap that is
 * hinged at the top edge. Sized in its own width (cqw) so the seal and postmark keep their proportions.
 */
.ea-envelope {
  position: relative;
  display: block;
  width: min(100%, 320px);
  aspect-ratio: 1.62;
  border-radius: 6px;
  background: #e6dccb;
  box-shadow:
    0 22px 40px -22px rgb(23 20 18 / 0.55),
    0 2px 6px -2px rgb(23 20 18 / 0.18);
  container-type: inline-size;
  perspective: 900px;
}

.ea-envelope > span {
  position: absolute;
}

/* The letter being packed: a folded sheet with a few typed lines, slid down behind the folds */
.ea-envelope-letter {
  inset: 6% 7% auto;
  height: 86%;
  border-radius: 3px;
  background:
    repeating-linear-gradient(to bottom, transparent 0 9cqw, rgb(23 20 18 / 0.22) 9cqw 9.6cqw) 12% 22% / 62% 40%
      no-repeat,
    #fbf9f5;
  box-shadow: 0 2px 6px rgb(23 20 18 / 0.15);
}

.ea-envelope-side {
  inset: 0;
  border-radius: 6px;
  background: #ece3d4;
}

.ea-envelope-left {
  clip-path: polygon(0 0, 52% 56%, 0 100%);
}

.ea-envelope-right {
  clip-path: polygon(100% 0, 48% 56%, 100% 100%);
}

.ea-envelope-bottom {
  inset: 0;
  border-radius: 6px;
  background: #f4eee4;
  clip-path: polygon(0 100%, 50% 47%, 100% 100%);
}

/* The flap's soft shadow comes from a filter on its wrapper, since a clip-path would cut a box-shadow off */
.ea-envelope-flap {
  inset: 0 0 auto;
  height: 60%;
  filter: drop-shadow(0 3px 3px rgb(23 20 18 / 0.18));
  transform-origin: top center;
}

.ea-envelope-flap-shape {
  position: absolute;
  inset: 0;
  border-radius: 6px 6px 0 0;
  background: linear-gradient(to bottom, #ddd0bb, #e3d7c4);
  clip-path: polygon(0 0, 100% 0, 50% 100%);
}

/* The wax seal, pressed where the flap's tip meets the folds: a slightly domed disc with a raised rim */
.ea-wax-seal {
  top: 60%;
  left: 50%;
  display: grid;
  place-items: center;
  width: 17cqw;
  aspect-ratio: 1;
  margin: -8.5cqw 0 0 -8.5cqw;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #4fd19c, var(--color-ea-accent) 55%, #075438);
  box-shadow:
    0 3px 6px rgb(23 20 18 / 0.3),
    inset 0 0 0 0.9cqw rgb(255 255 255 / 0.16);
  color: rgb(246 244 240 / 0.9);
  font-size: 7.5cqw;
  font-weight: 900;
  line-height: 1;
}

/* A round postmark on the bottom fold, with cancellation bars running off to its left */
.ea-postmark {
  right: 7%;
  bottom: 9%;
  display: grid;
  place-items: center;
  align-content: center;
  width: 23cqw;
  aspect-ratio: 1;
  border: 0.5cqw solid var(--color-ea-accent);
  border-radius: 50%;
  color: var(--color-ea-accent);
  font-size: 2.6cqw;
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  opacity: 0.88;
}

.ea-postmark::before {
  content: '';
  position: absolute;
  inset: 7%;
  border: 0.25cqw solid currentColor;
  border-radius: 50%;
}

.ea-postmark::after {
  content: '';
  position: absolute;
  top: 30%;
  right: 100%;
  width: 26cqw;
  height: 40%;
  background: repeating-linear-gradient(to bottom, currentColor 0 0.4cqw, transparent 0.4cqw 2.2cqw);
  opacity: 0.7;
}

.ea-postmark-date {
  font-family: var(--font-ea-mono);
  font-weight: 400;
  letter-spacing: 0.04em;
}

/**
 * Landscape screens from 1024px: the design's composition, measured on a 1280px grid in units of --ea-u, so
 * it scales with the container (1.0625px at 1440, never more). The canvas fills the hero below the navbar.
 */
@media (min-width: 1024px) and (min-aspect-ratio: 5/4) {
  .ea-hero {
    display: grid;
    grid-template-rows: auto 1fr;
  }

  /**
   * Never shorter than the name, the introduction and the social links need at their smallest scale, so nothing
   * can collide; only a very short window scrolls
   */
  .ea-stage {
    position: relative;
    min-height: calc(var(--ea-w) * 621 / 1600 + 40px);
    padding: 0;
  }

  /**
   * --ea-slack is the height beyond the composition's minimum. A small share opens above the name and the rest
   * lengthens the portrait and the writing pad, which both run to the bottom edge. The portrait stops at
   * 738 units (784px at 1440, never under 640px); past that the name moves down so the head stays over ELIAS.
   */
  /**
   * --ea-u follows the width, but on a wide, short window it follows the height instead (the name, introduction
   * and social links need 621 units plus 40px), so the design still fits one screen while staying anchored to
   * both edges; it never drops below 80% of the width's unit
   */
  .ea-canvas {
    --ea-u: max(min(100cqw / 1280, (100cqh - 40px) / 621), 100cqw / 1600);
    --ea-slack: max(0px, 100cqh - 685 * var(--ea-u));
    --ea-head: calc(55 * var(--ea-u));
    --ea-portrait-max: max(738 * var(--ea-u), 640px);

    /* The portrait keeps its place against MONROE (which is set from the right edge), never nearer than 221px */
    --ea-portrait-left: max(100cqw - 1070 * var(--ea-u), 221px);
    --ea-top: max(10 * var(--ea-u) + var(--ea-slack) * 0.15, 100cqh - var(--ea-portrait-max) - var(--ea-head));
    --ea-portrait-h: min(100cqh - var(--ea-top) - var(--ea-head), var(--ea-portrait-max));
    /* The name's two lines: ELIAS's cap top, then MONROE's, then MONROE's baseline */
    --ea-last-top: calc(var(--ea-top) + 242 * var(--ea-u));
    --ea-last-base: calc(var(--ea-top) + 406 * var(--ea-u));
    position: absolute;
    inset: 0;
    display: block;
    container-type: size;
  }

  .ea-figure {
    display: contents;
  }

  /**
   * Each layer covers the composition exactly, so the twins inside it land on the same pixels as the originals.
   * The originals are masked to everything outside the spotlight and the twins to the inside. The twins reach
   * 1px past the originals' soft edge, so no seam of page shows between them; at a radius of 0 the originals
   * show whole and the twins not at all.
   */
  .ea-layer {
    position: absolute;
    inset: 0;
    display: block;
    pointer-events: none;
  }

  .ea-layer-name {
    z-index: 0;
  }

  .ea-layer-portrait {
    z-index: 2;
  }

  .ea-layer-base {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      transparent calc(var(--ea-spot-r, 0px) - 1px),
      #000 calc(var(--ea-spot-r, 0px) + 1px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  .ea-layer-ink {
    --ea-spot: radial-gradient(
      circle var(--ea-spot-r, 0px) at var(--ea-spot-x, 0px) var(--ea-spot-y, 0px),
      #000 calc(var(--ea-spot-r, 0px) + 1px),
      transparent calc(var(--ea-spot-r, 0px) + 2px)
    );
    mask-image: var(--ea-spot);
    -webkit-mask-image: var(--ea-spot);
  }

  /* At a line height of 1 the capitals sit 0.124em below the box top and end 0.124em above its bottom */
  .ea-name {
    --ea-mask-top: 0.115em;
    --ea-mask-bottom: 0.115em;
    position: static;
    display: block;
    line-height: 1;
  }

  /**
   * Placed by their cap tops (0.136em is the gap Inter leaves above a capital at a line height of 1): ELIAS
   * 220px tall and 881px wide, MONROE 164px tall and 1008px wide, with the ink on the container edges
   */
  .ea-name-first,
  .ea-name-last {
    position: absolute;
    white-space: nowrap;
  }

  .ea-name-first {
    top: calc(var(--ea-top) - 0.136em);
    left: -0.039em;
    margin: 0;
    font-size: calc(302 * var(--ea-u));
  }

  .ea-name-last {
    top: calc(var(--ea-last-top) - 0.136em);
    right: -0.05em;
    margin: 0;
    font-size: calc(225 * var(--ea-u));
  }

  .ea-figure::after {
    display: none;
  }

  /* Fills the space under MONROE, sharing the book's right edge; the letter inside runs off the bottom edge */
  .ea-pad {
    position: absolute;
    z-index: 1;
    top: calc(var(--ea-last-base) + 16 * var(--ea-u));
    left: calc(620 * var(--ea-u));
    width: calc(100% - 620 * var(--ea-u));
    height: calc(100% - var(--ea-last-base) - 16 * var(--ea-u));
  }

  /**
   * The letter starts clear of the portrait's coat, which reaches the full width of the cut-out (1072 of its
   * 1336px height) and drifts up to 14px with the cursor; the inset is measured from the portrait's real size
   */
  .ea-pad-inner {
    min-height: 0;
    padding: calc(14 * var(--ea-u)) calc(18 * var(--ea-u)) 0
      max(
        120 * var(--ea-u),
        var(--ea-portrait-left) + var(--ea-portrait-h) * 1072 / 1336 - 620 * var(--ea-u) + 14px + 24 * var(--ea-u)
      );
  }

  .ea-letter-sheet {
    padding: calc(24 * var(--ea-u)) calc(26 * var(--ea-u)) calc(18 * var(--ea-u));
    border-radius: 4px 4px 0 0;
  }

  .ea-letter-eyebrow,
  .ea-letter-meta {
    font-size: max(10px, 11 * var(--ea-u));
  }

  .ea-letter-stamp {
    top: calc(16 * var(--ea-u));
    right: calc(18 * var(--ea-u));
    width: max(64px, 78 * var(--ea-u));
    height: max(64px, 78 * var(--ea-u));
    font-size: max(9px, 10.5 * var(--ea-u));
  }

  .ea-letter-greeting {
    margin-top: calc(22 * var(--ea-u));
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-letter-field {
    min-height: 0;
    font-size: max(14px, 18 * var(--ea-u));
  }

  .ea-envelope {
    width: min(100%, 330 * var(--ea-u));
  }

  /**
   * Stands on the bottom edge with the top of its head 55px under the top of ELIAS. Its left edge stays put as
   * it grows, never nearer than 221px, so the coat clears the social links and leaves MONROE's M readable
   */
  .ea-portrait {
    z-index: 2;
    top: calc(100% - var(--ea-portrait-h));
    left: var(--ea-portrait-left);
    height: var(--ea-portrait-h);
  }

  .ea-intro {
    position: absolute;
    z-index: 3;
    top: calc(var(--ea-last-top) + 44 * var(--ea-u));
    left: 0;
    width: calc(250 * var(--ea-u));
  }

  /* Spacing grows down the stack: label to heading, then heading to rule and rule to description */
  .ea-intro-roles {
    gap: 0.4em 0.55em;
    font-size: max(10px, 11 * var(--ea-u));
    letter-spacing: 0.15em;
    margin-bottom: calc(18 * var(--ea-u));
  }

  .ea-intro-headline {
    font-size: max(19px, 26 * var(--ea-u));
    line-height: 1.12;
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-rule {
    width: calc(52 * var(--ea-u));
    margin-bottom: calc(26 * var(--ea-u));
  }

  .ea-intro-description {
    max-width: calc(240 * var(--ea-u));
    font-size: max(14px, 15.5 * var(--ea-u));
    line-height: 1.6;
    text-wrap: pretty;
  }

  /* Its image spans ELIAS's upper 200px and its caption ends just above MONROE */
  .ea-book {
    position: absolute;
    z-index: 1;
    top: var(--ea-top);
    right: 0;
    width: calc(344 * var(--ea-u));
  }

  .ea-book-frame {
    border-radius: calc(12 * var(--ea-u));
  }

  .ea-book-frame {
    height: calc(200 * var(--ea-u));
    aspect-ratio: auto;
  }

  .ea-book-caption {
    gap: calc(10 * var(--ea-u));
    margin-top: calc(8 * var(--ea-u));
  }

  .ea-book-label {
    font-size: max(12px, 14 * var(--ea-u));
  }

  .ea-book-topics {
    font-size: max(11px, 12.5 * var(--ea-u));
  }

  .ea-socials {
    position: absolute;
    z-index: 3;
    font-size: max(13px, 13 * var(--ea-u));

    /* Near the bottom edge, or just under the introduction when the screen is too short for that */
    top: max(var(--ea-last-top) + 44 * var(--ea-u) + max(305 * var(--ea-u), 280px), 100% - 78 * var(--ea-u) - 40px);
    left: 0;
  }
}

/**
 * Hover feedback, only where the device can hover: a hairline drawn in from the left and wiped out to the
 * right, the contact button filling with ink from below, and the book's arrow swapping for a fresh one
 */
.ea-link {
  position: relative;
}

/**
 * The book's arrow is the CONTACT disc at a smaller size, shrinking with the composition on a smaller desktop
 * so the caption always clears the top of MONROE (--ea-u exists only there; elsewhere it stays 28px)
 */
.ea-book-arrow .ea-cta-mark {
  --ea-cta-mark: clamp(22px, 28 * var(--ea-u, 1px), 28px);
}

@media (hover: hover) {
  .ea-link::after {
    content: '';
    position: absolute;
    inset-inline: 0;
    bottom: calc(50% - 0.95em);
    height: 1px;
    background: currentColor;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .ea-link:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-out {
    transform: translate(160%, -160%);
  }

  .ea-book:hover .ea-book-arrow .ea-cta-arrow-in {
    transform: translate(0, 0);
  }
}

/* The splash's name fills most of the width but never grows past its 1440 size, and keeps clear of the edges */
.ea-splash-name {
  width: min(88vw, 130svh);
  max-height: 70%;
  height: auto;
  overflow: visible;
}

/* With reduced motion the splash never shows, even for the moment before the script decides to skip it */
@media (prefers-reduced-motion: reduce) {
  .ea-splash {
    display: none;
  }
}

/* The custom cursor stands in for the system one everywhere in the hero, links and the splash included */
.ea-has-cursor,
.ea-has-cursor * {
  cursor: none;
}

/**
 * The code-built hardcover, sized from its frame (cqh) so it keeps its proportion at every width. It is a box:
 * back, page edges, orange spine, the first page, and a cover hinged on its left edge so it can swing open.
 */
/**
 * Holds one book while it slides in or out, so the book's own turning and opening stay independent of the swap.
 * Each fills the card, so the leaving and arriving books share the same place as they pass.
 */
.ea-book-slot {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
}

/* Left-aligned like a printed page, rather than centred like the button the book sits in */
.ea-book-stage {
  position: absolute;
  inset: 0;
  text-align: left;
  display: grid;
  place-items: center;
  perspective: 900px;
}

.ea-book-shadow {
  position: absolute;
  bottom: 9cqh;
  width: 46cqh;
  height: 7cqh;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(23 20 18 / 0.35), transparent);
  filter: blur(4px);
}

.ea-book-3d {
  --ea-book-depth: 9cqh;
  position: relative;
  display: block;
  height: 74cqh;
  aspect-ratio: 0.72;
  transform-style: preserve-3d;
}

.ea-book-3d > span {
  position: absolute;
}

.ea-book-back {
  display: block;
  inset: 0;
  border-radius: 2px 5px 5px 2px;
  background: color-mix(in srgb, var(--ea-cover, #171412) 78%, black);
  transform: translateZ(calc(var(--ea-book-depth) / -2));
}

/* The page block's fore-edge, finely ruled like stacked leaves */
.ea-book-edge {
  display: block;
  top: 2%;
  right: 0;
  width: var(--ea-book-depth);
  height: 96%;
  background: repeating-linear-gradient(to right, #f3eee6 0 1.5px, #ddd5c8 1.5px 2.5px);
  transform: translateX(50%) rotateY(90deg);
}

.ea-book-spine {
  top: 0;
  left: 0;
  width: var(--ea-book-depth);
  height: 100%;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: var(--ea-spine, var(--color-ea-accent));
  transform: translateX(-50%) rotateY(-90deg);
}

.ea-book-spine > span {
  color: var(--ea-cover-type, var(--color-ea-ink));
  font-size: 3.4cqh;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  white-space: nowrap;
  transform: rotate(90deg);
}

.ea-book-page {
  inset: 2% 3% 2% 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 10% 0 14%;
  background: linear-gradient(to right, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: translateZ(calc(var(--ea-book-depth) / 2 - 2px));
}

.ea-book-page-chapter {
  color: var(--color-ea-accent);
  font-size: 3cqh;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.ea-book-page-text {
  color: #2a2522;
  font-size: 3.8cqh;
  line-height: 1.5;
}

.ea-book-folio {
  position: absolute;
  bottom: 6%;
  left: 0;
  right: 0;
  color: var(--color-ea-muted);
  font-size: 3cqh;
  text-align: center;
}

/* Motion writes the cover's whole transform as it swings, so the front-face depth lives on this wrapper */
.ea-book-hinge {
  inset: 0;
  transform: translateZ(calc(var(--ea-book-depth) / 2));
  transform-style: preserve-3d;
}

.ea-book-cover {
  position: absolute;
  inset: 0;
  transform-origin: left center;
  transform-style: preserve-3d;
}

/* The cover's two faces: the dark front, and the inside that faces the reader once the cover has swung over */
.ea-book-cover-front,
.ea-book-cover-inside {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  backface-visibility: hidden;
}

.ea-book-cover-front {
  justify-content: space-between;
  padding: 11% 10% 9%;
  border-radius: 2px 5px 5px 2px;
  overflow: hidden;
  background: var(--ea-cover, var(--color-ea-ink));
  color: var(--ea-cover-type, var(--color-ea-page));
  box-shadow: inset 3px 0 0 rgb(255 255 255 / 0.25);
}

.ea-book-cover-inside {
  justify-content: center;
  gap: 2.5cqh;
  padding: 0 12%;
  border-radius: 5px 2px 2px 5px;
  background: linear-gradient(to left, rgb(23 20 18 / 0.12), transparent 14%), #fbf9f5;
  transform: rotateY(180deg);
}

.ea-book-inside-title {
  color: var(--color-ea-ink);
  font-size: 8cqh;
  font-weight: 900;
  line-height: 0.95;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-title {
  font-size: 9.6cqh;
  font-weight: 900;
  line-height: 0.92;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.ea-book-byline {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  font-size: 2.8cqh;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

/* The cover's pastel illustration fills the board behind the title and byline */
.ea-book-art {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border-radius: inherit;
}

.ea-book-photo {
  object-fit: cover;
  object-position: center top;
  user-select: none;
}

.ea-book-title,
.ea-book-byline {
  position: relative;
}

@keyframes ea-breathe {
  0% {
    opacity: 0.55;
    transform: scale(1);
  }

  70%,
  100% {
    opacity: 0;
    transform: scale(3);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ea-nav-status-dot::after,
  .ea-letter-caret {
    animation: none;
  }
}
`;a.s(["default",0,({brand:a={name:"",href:"#"},navLinks:c={left:[],right:[]},navCta:d,navStatus:e={label:"",detail:""},name:f={first:"",last:""},intro:g={roles:[],headline:[],description:""},portrait:i,books:j=[],bookCard:l={href:"#",open:"Open",close:"Close and show the next book",folio:"1"},letter:m,socialLinks:n=[],motion:o,splash:p,reducedMotion:q,className:r})=>{let s={BRAND:a,NAV_LINKS:c,NAV_CTA:d,NAV_STATUS:e,NAME:f,INTRO:g,IMAGES:{portrait:i},BOOKS:j,BOOK_CARD:l,LETTER:m??E,SOCIAL_LINKS:n,MOTION:{...B,...o,delays:{...B.delays,...o?.delays},depth:{...B.depth,...o?.depth},letter:{...B.letter,...o?.letter},spotlight:{...B.spotlight,...o?.spotlight},cursor:{...B.cursor,...o?.cursor}},SPLASH:{...C,...p},REDUCED:q};return(0,b.jsx)(F.Provider,{value:s,children:(0,b.jsxs)(k,{features:h,children:[(0,b.jsx)("style",{children:al}),(0,b.jsx)("main",{"data-slot":"elias",className:z("bg-ea-page",r),style:ak,children:(0,b.jsx)(aj,{})})]})})}],62858)},33708,a=>{var b=a.i(56420);let c={name:"arrow-up-right",size:24,node:[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]};c.node;let d=(0,b.f)(c);a.s(["f",0,d])}]);})()