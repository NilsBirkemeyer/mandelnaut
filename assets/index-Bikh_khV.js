(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var P=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],F=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],I=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],R=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],i=e=>Math.hypot(e[0],e[1],e[2]),a=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],o=e=>I(e,1/(i(e)||1)),s=(e,t,n)=>e+(t-e)*n,c=(e,t,n)=>Math.min(n,Math.max(t,e)),l=(e,t,n)=>{let r=c((n-e)/(t-e),0,1);return r*r*(3-2*r)},u=class{scale;budgetMs;fixed=null;min;max;constructor(e){this.scale=e.start,this.budgetMs=e.budgetMs,this.min=e.min,this.max=e.max}get current(){return this.fixed??this.scale}addSample(e,t){if(!(e>0)||this.fixed!==null)return;let n=e/this.budgetMs;if(n>.86&&n<1&&Math.abs(t-this.scale)<.02)return;let r=c(t*Math.sqrt(.93/n),this.min,this.max),i=r<this.scale?.5:.06;this.scale=c(this.scale+(r-this.scale)*i,this.min,this.max)}},d=[`alle`,`eins`,`aus`],f=.5,p=2.5;function m(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||t<12)return 1;let n=Math.max(0,Math.min(1,e/f,(t-e)/p));return n*n}function h(e){if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e);return`${Math.floor(t/60)}:${String(t%60).padStart(2,`0`)}`}var g=class{all;repeat=`alle`;chosen=``;at;constructor(e,t={}){this.all=e,t.mood&&e.some(e=>e.stimmung===t.mood)&&(this.chosen=t.mood),t.repeat&&d.includes(t.repeat)&&(this.repeat=t.repeat),this.at=this.queue.find(e=>e.id===t.track)??this.queue[0]??null}get mood(){return this.chosen}get queue(){return this.chosen?this.all.filter(e=>e.stimmung===this.chosen):this.all}get current(){return this.at}setMood(e){this.chosen=e&&this.all.some(t=>t.stimmung===e)?e:``;let{queue:t}=this;return this.at&&t.includes(this.at)?!1:(this.at=t[0]??null,!0)}select(e){let t=this.all.find(t=>t.id===e);return t?(this.chosen&&t.stimmung!==this.chosen&&(this.chosen=``),this.at=t):null}next(e=!1){let{queue:t}=this;if(t.length===0)return this.at=null;if(e&&this.repeat===`eins`&&this.at)return this.at;let n=this.at?t.indexOf(this.at):-1;return e&&this.repeat===`aus`&&n===t.length-1?(this.at=t[0],null):this.at=t[(n+1)%t.length]}previous(e=0){let{queue:t}=this;if(t.length===0)return this.at=null;if(e>3&&this.at)return this.at;let n=this.at?t.indexOf(this.at):0;return this.at=t[(Math.max(n,0)-1+t.length)%t.length]}},_=62*Math.PI/180;function v(e,t,n=[0,1,0],r=_){let i=o(t),s=a(i,n);Math.hypot(...s)<1e-6&&(s=a(i,[1,0,0]));let c=o(s);return{pos:e,fwd:i,right:c,up:a(c,i),fov:r}}var y=(e,t,n=_)=>v(e,F(t,e),[0,1,0],n);function b(e,t,n,r=4,i=1e-13){let a=r;for(let r=0;r<2e3;r++){let r=e.distance(I(n,a),t);if(r<i)break;if((a-=r*.7)<=0)return 0}return a}function x(e,t,n=e.track.near){let r=o(e.track.dir),i=b(e,t,r),{far:c}=e.track,u=o(a([0,1,0],r));return e=>{if(e<.3){let t=(1-e/.3)*Math.PI*2,n=Math.cos(t),a=Math.sin(t),o=[r[0]*n+r[2]*a,r[1],r[2]*n-r[0]*a];return v(I(o,i+c),I(o,-1))}let t=l(.3,.88,e),a=Math.exp(s(Math.log(c),Math.log(n),t)),o=l(.5,1,e)*1.05,d=P(I(r,-Math.cos(o)),I(u,Math.sin(o)));return v(I(r,i+a),d)}}var S=8192,C=e=>({shape:e,level:0,cell:[0n,0n,0n]}),w=e=>C(e.params.map(e=>e.value)),T=(e,t)=>[e[0]*t.factor+t.offset[0],e[1]*t.factor+t.offset[1],e[2]*t.factor+t.offset[2]],E=64,D=5,O=1e30,k=.0045,ee=1e-4,te=2,ne=1e3,re=128,ie=384,ae=2**50,oe=2**56,se=2e4,ce=16,le=2**-40,ue=2**-14,de=65536,fe=.25/ee,pe=2**-64,me=2**-90,he={spiegel:0,kasten:1,kugel:1,ebene:1,drehung:3,kachel:1,massstab:2},ge={spiegel:1,kasten:2,kugel:2,ebene:1,drehung:0,kachel:2,massstab:0},_e=4,et=6,tt=[[0,0],[1,1],[2,2],[0,1],[0,2],[1,2]],nt=[!0,!0,!0],A=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2];function rt(e,t){let[n,r,i]=o(e),a=t*Math.PI/180,s=Math.cos(a),c=Math.sin(a),l=1-s;return[[l*n*n+s,l*n*r-c*i,l*n*i+c*r],[l*n*r+c*i,l*r*r+s,l*r*i-c*n],[l*n*i-c*r,l*r*i+c*n,l*i*i+s]]}function it(e){switch(e.art){case`spiegel`:return[];case`kasten`:return[...e.grenze,0];case`kugel`:return[e.innen*e.innen,e.aussen*e.aussen,(e.bis??e.aussen)**2,0];case`ebene`:return[...e.n,e.d];case`drehung`:return rt(e.achse,e.winkel).flatMap(e=>[...e,0]);case`kachel`:return[...e.periode.map(e=>e||O),0];case`massstab`:return[...e.plus,e.faktor,e.punkt,0,0,0]}}var at=e=>e.art===`kugel`?[e.radius,0,0,0]:e.art===`halle`?[...e.halb,e.hoehe]:[...e.halb,0];function ot(e){let t=[],n=[],r=e.some(e=>e.art===`kugel`),i=D,a=_e+(r?et:0);for(let r of e)t.push(i),n.push(a),i+=he[r.art],a+=ge[r.art];return{fixed:t,ref:n,base:i,stride:a,room:Math.floor((S/4-i)/a),quad:r}}var j=(e,t=`xyz`)=>`view_data[${e}].${t}`,st=(e,t=`xyz`)=>`view_data[b + ${e}].${t}`,ct=e=>`vec3<bool>(${e.join(`, `)})`;function lt(e,t){return e.map((e,n)=>{let r=t.fixed[n];switch(e.art){case`spiegel`:return`z = select(z, abs(z), ${ct(e.achsen??nt)});`;case`kasten`:return`z = clamp(z, -${j(r)}, ${j(r)}) * 2.0 - z;`;case`kugel`:return`f = ${j(r,`y`)} / clamp(dot(z, z), ${j(r,`x`)}, ${j(r,`z`)}); z *= f; dr *= f;`;case`ebene`:return`z -= 2.0 * min(dot(z, ${j(r)}) - ${j(r,`w`)}, 0.0) * ${j(r)};`;case`drehung`:return`z = vec3f(dot(z, ${j(r)}), dot(z, ${j(r+1)}), dot(z, ${j(r+2)}));`;case`kachel`:return`z -= ${j(r)} * round(z / ${j(r)});`;case`massstab`:return`z = z * ${j(r,`w`)} + ${j(r)} + c * ${j(r+1,`x`)}; dr = dr * abs(${j(r,`w`)}) + abs(${j(r+1,`x`)}) * view_data[0].x;`}}).join(`
      `)}function ut(e,t){return e.map((e,n)=>{let r=t.fixed[n],i=t.ref[n];switch(e.art){case`spiegel`:return`{ let a = ${st(i)}; let t = dl * select(vec3f(-1.0), vec3f(1.0), a >= vec3f(0.0));
        dl = select(dl, select(-(2.0 * abs(a) + t), t, abs(a) + t >= vec3f(0.0)), ${ct(e.achsen??nt)}); }`;case`kasten`:return`{ let lo = -${st(i)}; let hi = ${st(i+1)}; dl = 2.0 * (clamp(dl, lo, hi) - clamp(vec3f(0.0), lo, hi)) - dl; }`;case`kugel`:return`{ let zs = view_data[b + ${i}]; let gap = view_data[b + ${i+1}];
        let e = 2.0 * dot(zs.xyz, dl) + dot(dl, dl);
        let h = clamp(e, gap.x, gap.y); let h0 = clamp(0.0, gap.x, gap.y);
        let cr = zs.w + h; f = ${j(r,`y`)} / cr;
        dl = dl * f - zs.xyz * (${j(r,`y`)} * (h - h0) / (cr * (zs.w + h0))); dr *= f; }`;case`ebene`:return`{ let u = ${st(i,`x`)}; dl -= 2.0 * (min(dot(dl, ${j(r)}), -u) - min(0.0, -u)) * ${j(r)}; }`;case`drehung`:return`dl = vec3f(dot(dl, ${j(r)}), dot(dl, ${j(r+1)}), dot(dl, ${j(r+2)}));`;case`kachel`:return`{ let q = dl / ${j(r)}; let lo = ${st(i)}; let hi = ${st(i+1)};
        dl -= ${j(r)} * (select(vec3f(0.0), floor(q - hi) + 1.0, q >= hi) - select(vec3f(0.0), floor(-q - lo) + 1.0, -q > lo)); }`;case`massstab`:return`dl = dl * ${j(r,`w`)} + d0 * ${j(r+1,`x`)}; dr = dr * abs(${j(r,`w`)}) + abs(${j(r+1,`x`)}) * view_data[0].x;`}}).join(`
      `)}var dt=.6,ft=.5,pt=.5;function mt(e,t,n,r){return[e.hoehe-Math.abs(n),e.saeule>0?Math.hypot(Math.abs(t)-e.halb[0],Math.abs(r)-e.halb[2])-e.saeule:O]}function ht(e,t){let n=e>=0?t:-t;return Math.abs(e)+n>=0?n:-(2*Math.abs(e)+n)}function gt(e,t,n,r,i){let a=ht(t[1],i[1]);if(!(e.saeule>0))return[n-a,O];let o=ht(t[0],i[0]),s=ht(t[2],i[2]),c=Math.abs(t[0])-e.halb[0],l=Math.abs(t[2])-e.halb[2];return[n-a,r+(2*(c*o+l*s)+o*o+s*s)/(Math.hypot(c+o,l+s)+Math.hypot(c,l)+1e-300)]}function _t(e,t,n,r){let i=(e,t)=>t-Math.abs(t-Math.abs(e-4*t*Math.round(e/(4*t))));return Math.min(...mt(e,i(t,e.halb[0]),i(n,e.halb[1]),i(r,e.halb[2])))}var en=(e,t)=>e>0?-Math.expm1(-e*t)/t:e;function tn(e,t,n,r){if(e.art===`halle`)return _t(e,t,n,r);if(e.art===`kugel`)return Math.hypot(t,n,r)-e.radius;let i=[Math.abs(t)-e.halb[0],Math.abs(n)-e.halb[1],Math.abs(r)-e.halb[2]];return Math.hypot(Math.max(i[0],0),Math.max(i[1],0),Math.max(i[2],0))+Math.min(Math.max(...i),0)}function nn(e,t,n,r){return e.art===`halle`?-1/0:e.art===`kugel`?Math.hypot(t,n,r)-e.radius:Math.max(Math.abs(t)-e.halb[0],Math.abs(n)-e.halb[1],Math.abs(r)-e.halb[2])}var rn=(e,t,n)=>Math.min(Math.max(e,t),n);function an({bau:e,layout:t,turns:n,hall:r},i,a,o,s,c=null,l=0,u=e.steps.length){for(let d=0;d<u;d++){let u=e.steps[d],f=l+t.ref[d]*4;switch(u.art){case`spiegel`:c&&c.set(i,f);for(let e=0;e<3;e++)(u.achsen?.[e]??!0)&&(i[e]=Math.abs(i[e]));break;case`kasten`:for(let e=0;e<3;e++){let t=u.grenze[e];c&&(c[f+e]=t+i[e],c[f+4+e]=t-i[e]),i[e]=2*rn(i[e],-t,t)-i[e]}break;case`kugel`:{let t=A(i,i),n=u.innen*u.innen,a=(u.bis??u.aussen)**2;c&&(c.set(i,f),c[f+3]=t,c[f+4]=n-t,c[f+5]=a-t,r&&d===e.steps.length-1&&c.set(mt(r,i[0],i[1],i[2]),f+6));let s=u.aussen*u.aussen/rn(t,n,a);for(let e=0;e<3;e++)i[e]*=s;o*=s;break}case`ebene`:{let e=A(i,u.n)-u.d;if(c&&(c[f]=e),e<0)for(let t=0;t<3;t++)i[t]-=2*e*u.n[t];break}case`drehung`:{let e=n.get(u),[t,r,a]=i;for(let n=0;n<3;n++)i[n]=t*e[n][0]+r*e[n][1]+a*e[n][2];break}case`kachel`:for(let e=0;e<3;e++){let t=u.periode[e],n=t?Math.round(i[e]/t):0,r=t?i[e]/t-n:0;c&&(c[f+e]=r+.5,c[f+4+e]=.5-r),t&&(i[e]-=t*n)}break;case`massstab`:for(let e=0;e<3;e++)i[e]=i[e]*u.faktor+u.plus[e]+a[e]*u.punkt;o=o*Math.abs(u.faktor)+Math.abs(u.punkt)*s}}return o}function on({bau:e,layout:t,turns:n,hall:r},i,a,o,s,c,l,u=null,d=0,f=e.steps.length){for(let p=0;p<f;p++){let f=e.steps[p],m=a+t.ref[p]*4,h=d+t.ref[p]*4;switch(f.art){case`spiegel`:for(let e=0;e<3;e++){let t=i[m+e];if(u&&(u[h+e]=t+o[e]),!(f.achsen?.[e]??!0))continue;let n=t>=0?o[e]:-o[e];o[e]=Math.abs(t)+n>=0?n:-(2*Math.abs(t)+n)}break;case`kasten`:for(let e=0;e<3;e++){let t=-i[m+e],n=i[m+4+e];u&&(u[h+e]=o[e]-t,u[h+4+e]=n-o[e]),o[e]=2*(rn(o[e],t,n)-rn(0,t,n))-o[e]}break;case`kugel`:{let t=[i[m],i[m+1],i[m+2]],n=i[m+3],a=i[m+4],s=i[m+5],l=2*A(t,o)+A(o,o);if(u){for(let e=0;e<3;e++)u[h+e]=t[e]+o[e];u[h+3]=n+l,u[h+4]=a-l,u[h+5]=s-l,r&&p===e.steps.length-1&&u.set(gt(r,t,i[m+6],i[m+7],o),h+6)}let d=rn(l,a,s),g=rn(0,a,s),_=n+d,v=f.aussen*f.aussen,y=v/_,b=v*(d-g)/(_*(n+g));for(let e=0;e<3;e++)o[e]=o[e]*y-t[e]*b;c*=y;break}case`ebene`:{let e=i[m],t=A(o,f.n);u&&(u[h]=e+t);let n=2*(Math.min(t,-e)-Math.min(0,-e));for(let e=0;e<3;e++)o[e]-=n*f.n[e];break}case`drehung`:{let e=n.get(f),[t,r,i]=o;for(let n=0;n<3;n++)o[n]=t*e[n][0]+r*e[n][1]+i*e[n][2];break}case`kachel`:for(let e=0;e<3;e++){let t=f.periode[e],n=i[m+e],r=i[m+4+e],a=t?o[e]/t:0,s=(a>=r?Math.floor(a-r)+1:0)-(-a>n?Math.floor(-a-n)+1:0);u&&(u[h+e]=n+a-s,u[h+4+e]=r-a+s),t&&(o[e]-=t*s)}break;case`massstab`:for(let e=0;e<3;e++)o[e]=o[e]*f.faktor+s[e]*f.punkt;c=c*Math.abs(f.faktor)+Math.abs(f.punkt)*l}}return c}function sn(e,t){if(Math.abs(e)<1e-200)return 0n;let n=Math.floor(Math.log2(Math.abs(e))),r=BigInt(e*2**(54-n)),i=t+n-54;return i>=0?r<<BigInt(i):r>>BigInt(-i)}function cn({bau:e,layout:t,turns:n,hall:r},i,a,o){let s=0n,c=0n,l=1,u=0n,d=e=>{a=e,s=BigInt(e),c=BigInt(Math.max(e-960,0)),l=2**-Math.min(e,960),u=1n<<s-1n};d(a);let f=e=>Number(c?e>>c:e)*l,p=(e,t)=>e*t>>s,m=e=>sn(e,a),h=e=>{let t=e<0n?-e:e,n=Math.max(t.toString(16).length*4-64,0),r=n-a,i=Number(e>>BigInt(n));return r<-900?i*2**-900*2**(r+900):i*2**r},g=[i[0],i[1],i[2]],_=e.steps.map(e=>{switch(e.art){case`spiegel`:return[];case`kasten`:return e.grenze.map(m);case`kugel`:return[m(e.innen*e.innen),m((e.bis??e.aussen)**2),m(e.aussen*e.aussen)];case`ebene`:return[...e.n.map(m),m(e.d)];case`drehung`:return n.get(e).flat().map(m);case`kachel`:return e.periode.map(m);case`massstab`:return[m(e.faktor),...e.plus.map(m),m(e.punkt)]}});r&&_[e.steps.length-1].push(m(r.hoehe),m(r.halb[0]),m(r.halb[2]),m(Math.max(r.saeule,0)));let v=[g[0],g[1],g[2]],y={z:[f(v[0]),f(v[1]),f(v[2])],round(n,i){for(let a=0;a<e.steps.length;a++){let o=e.steps[a],c=_[a],l=i+t.ref[a]*4;switch(o.art){case`spiegel`:for(let e=0;e<3;e++)n[l+e]=f(v[e]),(o.achsen?.[e]??!0)&&v[e]<0n&&(v[e]=-v[e]);break;case`kasten`:for(let e=0;e<3;e++){let t=c[e],r=t+v[e],i=t-v[e];n[l+e]=f(r),n[l+4+e]=f(i),r<0n?v[e]=-2n*t-v[e]:i<0n&&(v[e]=2n*t-v[e])}break;case`kugel`:{let t=p(v[0],v[0])+p(v[1],v[1])+p(v[2],v[2]),i=c[0],o=c[1];for(let e=0;e<3;e++)n[l+e]=f(v[e]);if(n[l+3]=f(t),n[l+4]=f(i-t),n[l+5]=f(o-t),r&&a===e.steps.length-1){let e=(v[0]<0n?-v[0]:v[0])-c[4],t=(v[2]<0n?-v[2]:v[2])-c[5];n[l+6]=h(c[3]-(v[1]<0n?-v[1]:v[1])),n[l+7]=r.saeule>0?h(p(e,e)+p(t,t)-p(c[6],c[6]))/(Math.hypot(f(e),f(t))+r.saeule):O}let u=t<i?i:t>o?o:t,d=(c[2]<<s)/(u>0n?u:1n);for(let e=0;e<3;e++)v[e]=p(v[e],d);break}case`ebene`:{let e=p(c[0],v[0])+p(c[1],v[1])+p(c[2],v[2])-c[3];if(n[l]=f(e),e<0n)for(let t=0;t<3;t++)v[t]-=2n*p(e,c[t]);break}case`drehung`:{let[e,t,n]=v;for(let r=0;r<3;r++)v[r]=p(c[r*3],e)+p(c[r*3+1],t)+p(c[r*3+2],n);break}case`kachel`:for(let e=0;e<3;e++){let t=c[e];if(!t){n[l+e]=n[l+4+e]=.5;continue}let r=(v[e]<<s)/t,i=r+u>>s,a=f(r-(i<<s));n[l+e]=a+.5,n[l+4+e]=.5-a,v[e]-=t*i}break;case`massstab`:for(let e=0;e<3;e++){let t=o.punkt===1?g[e]:o.punkt===0?0n:p(g[e],c[4]);v[e]=p(v[e],c[0])+c[1+e]+t}}}for(let e=0;e<3;e++)y.z[e]=f(v[e])}};return o&&(y.settle=e=>{let t=Math.floor((a-re-Math.max(Math.ceil(-Math.log2(e)),0))/64)*64;if(t<=0)return;let n=BigInt(t);for(let e=0;e<3;e++)v[e]>>=n,g[e]>>=n;for(let e of _)for(let t=0;t<e.length;t++)e[t]>>=n;d(a-t)}),y}var ln=e=>({cols:[[e,0,0],[0,e,0],[0,0,e]],quads:tt.map(()=>[0,0,0]),e,grad:[0,0,0],rho:1/0,tint:0,fold:1,wild:0,wildGrad:[0,0,0]});function un({bau:e,layout:t,turns:n,near:r,hall:i},a,o,s,c){let{cols:l,quads:u,grad:d}=s,f=e=>{l.forEach(e),u.forEach(e)};s.fold=1;for(let p=0;p<e.steps.length;p++){let m=e.steps[p],h=o+t.ref[p]*4;switch(m.art){case`spiegel`:for(let e=0;e<3;e++)(m.achsen?.[e]??!0)&&(s.rho=Math.min(s.rho,Math.abs(a[h+e])/s.e),a[h+e]<0&&f(t=>t[e]=-t[e]));break;case`kasten`:for(let e=0;e<3;e++){let t=a[h+e],n=a[h+4+e];s.rho=Math.min(s.rho,Math.min(Math.abs(t),Math.abs(n))/s.e),(t<0||n<0)&&f(t=>t[e]=-t[e])}break;case`kugel`:{let t=[a[h],a[h+1],a[h+2]],n=a[h+3],o=a[h+4],c=a[h+5],g=Math.sqrt(n);s.rho=Math.min(s.rho,Math.min(Math.abs(o)/(g+m.innen),Math.abs(c)/(g+(m.bis??m.aussen)))/s.e);let _=m.aussen*m.aussen/(n+rn(0,o,c));if(i&&p===e.steps.length-1&&c>0){let e=Math.max(n,m.innen*m.innen),r=m.aussen*m.aussen;for(let n=0;n<3;n++){let i=o<0?(2*s.wild+2/g)*A(t,l[n]):0;s.wildGrad[n]=(s.wildGrad[n]*e+i)/r}s.wild=(s.wild*e+2*Math.sqrt(e))/r}if(o<0&&c>0){s.rho=Math.min(s.rho,r*g/s.e);let e=e=>{let r=2*A(e,t)/n;return[_*(e[0]-r*t[0]),_*(e[1]-r*t[1]),_*(e[2]-r*t[2])]},i=(e,r)=>{let i=A(e,t)/n,a=A(r,t)/n,o=A(e,r)/n;return[0,1,2].map(n=>_*(-(e[n]*a+r[n]*i)-t[n]*o+4*t[n]*i*a))},a=tt.map(([t,n],r)=>{let a=e(u[r]),o=i(l[t],l[n]);return[a[0]+o[0],a[1]+o[1],a[2]+o[2]]});for(let e=0;e<3;e++)d[e]=_*(d[e]-2*s.e/n*A(t,l[e]));u.forEach((e,t)=>e.splice(0,3,...a[t])),l.forEach(t=>t.splice(0,3,...e(t)))}else{f(e=>e.forEach((t,n)=>e[n]=t*_));for(let e=0;e<3;e++)d[e]*=_}s.e*=_,s.fold=_;break}case`ebene`:{let e=a[h];if(s.rho=Math.min(s.rho,Math.abs(e)/s.e),e>=0)break;f(e=>{let t=2*A(e,m.n);for(let n=0;n<3;n++)e[n]-=t*m.n[n]});break}case`drehung`:{let e=n.get(m);f(t=>{let[n,r,i]=t;for(let a=0;a<3;a++)t[a]=n*e[a][0]+r*e[a][1]+i*e[a][2]});break}case`kachel`:for(let e=0;e<3;e++){let t=m.periode[e];t&&(s.rho=Math.min(s.rho,Math.min(a[h+e],a[h+4+e])*t/s.e))}break;case`massstab`:f(e=>e.forEach((t,n)=>e[n]=t*m.faktor));for(let e=0;e<3;e++)l[e][e]+=m.punkt*c;for(let e=0;e<3;e++)d[e]*=Math.abs(m.faktor);s.e=s.e*Math.abs(m.faktor)+Math.abs(m.punkt)*c}}}function dn(e,t,n,r,i,a,o,s){let{bau:c,layout:l,hall:u}=e,d=l.stride*4,f=Math.floor(i.length/d),p=l.ref[c.steps.length-1]*4,m=c.steps[c.steps.length-1],h=u&&m?.art===`kugel`?(m.innen/m.aussen)**2:0,g=0,_=0,v=()=>{_<=a||(i.copyWithin(0,(_-a)*d,_*d),s?.copyWithin(0,(_-a)*3,_*3),_=a)};for(let a=0;;a++){_===f&&v();let m=_*d,{z:y}=t;if(i[m]=y[0],i[m+1]=y[1],i[m+2]=y[2],i[m+3]=n.rho,i.set(n.cols[0],m+4),i[m+7]=n.e,i.set(n.cols[1],m+8),i[m+11]=ee*A(y,y),i.set(n.cols[2],m+12),i[m+15]=n.tint,l.quad&&n.quads.forEach((e,t)=>i.set(e,m+(_e+t)*4)),u){i[m+16+3]=n.wild;for(let e=0;e<3;e++)i[m+(5+e)*4+3]=n.wildGrad[e]}if(s?.set(n.grad,_*3),_++,u){if(g>=ce||n.e>o||a>=se)break}else{let e=nn(c.end,y[0],y[1],y[2]);if(e>c.bailout||n.e>o||a>=se)break;n.rho=Math.min(n.rho,(c.bailout-e)/n.e)}t.round(i,m),un(e,i,m,n,r),t.settle?.(n.e),u&&i[m+p+5]<=0?g++:(g=0,n.tint+=(1-n.fold*h)*(dt*y[1])/Math.max(Math.hypot(y[0],y[1],y[2]),1e-300)+ft*Math.log2(n.fold)-(l.quad?ft:0))}return v(),_}function fn(e,t,n){let r=0,i=e.last;for(;r<i;){let a=r+i+1>>1;e.data[e.base+a*t+3]>=n?r=a:i=a-1}return r}function pn(e,t,n,r,i,a=-1,o=e.bau.bailout,s=1/0){let{bau:c,layout:l,hall:u}=e,d=l.stride*4,{data:f,last:p,u:m}=t,h=a;if(h<0){for(h=fn(t,d,t.margin*Math.fround(Math.hypot(n[0],n[1],n[2])));h>0&&f[t.base+(h-1)*d+7]*r>c.fine;)h--;u&&(h=Math.min(h,Math.max(p-1,0)))}let g=h,_=t.base+h*d,v=f[_+7];if(t.grad)for(let e=0;e<3;e++)v+=t.grad[h*3+e]*n[e];let y=[0,1,2].map(e=>f[_+4+e]*n[0]+f[_+8+e]*n[1]+f[_+12+e]*n[2]);l.quad&&tt.forEach(([e,t],r)=>{let i=(e===t?1:2)*n[e]*n[t];for(let e=0;e<3;e++)y[e]+=f[_+(_e+r)*4+e]*i});let b=[n[0]*m,n[1]*m,n[2]*m],x=[f[_]+y[0],f[_+1]+y[1],f[_+2]+y[2]],S=Math.min(i,p+se);if(u){let i=c.steps.length-1,a=c.steps[i],C=a.aussen*a.aussen,w=a.innen*a.innen,T=l.ref[i]*4,E=()=>h>=S||v*r>c.fine||v>s,D=_+16+3,O=Math.max(f[D]+f[D+4]*n[0]+f[D+8]*n[1]+f[D+12]*n[2],0),k=!1,ee=null;for(;h<p&&A(y,y)<=t.patience*f[_+11];){on(e,f,_,y,b,v,m,null,0,i);let t=[f[_+T],f[_+T+1],f[_+T+2]],n=f[_+T+3],r=f[_+T+4],a=f[_+T+5],o=2*A(t,y)+A(y,y);if((k=o>=a)||E()){ee=Math.min(...gt(u,t,f[_+T+6],f[_+T+7],y));break}let s=Math.max(o,r),c=rn(0,r,a),l=n+s,p=C/l,g=C*(s-c)/(l*(n+c));O=(O*l+2*Math.sqrt(l))/C;for(let e=0;e<3;e++)y[e]=y[e]*p-t[e]*g;v*=p,h++,_+=d;for(let e=0;e<3;e++)x[e]=f[_+e]+y[e]}if(ee===null){for(;;){an(e,x,t.c,v,m,null,0,i);let n=A(x,x);if((k=n>=C)||E())break;let r=Math.max(n,w),a=C/r;O=(O*r+2*Math.sqrt(r))/C;for(let e=0;e<3;e++)x[e]*=a;v*=a,h++}ee=_t(u,x[0],x[1],x[2])}let te=en(ee,O+2/u.spiel)/v;return{d:k?te:Math.min(te,o),rounds:h,start:g,e:v,rest:k}}let C=()=>h>=S||nn(c.end,x[0],x[1],x[2])>o||v*r>c.fine||v>s,w=!1;for(;;){if(C()){w=!0;break}if(h>=p||A(y,y)>t.patience*f[_+11])break;v=on(e,f,_,y,b,v,m),h++,_+=d;for(let e=0;e<3;e++)x[e]=f[_+e]+y[e]}if(!w){let n=[t.c[0]+b[0],t.c[1]+b[1],t.c[2]+b[2]];for(;!C();h++)v=an(e,x,n,v,m)}return{d:tn(c.end,x[0],x[1],x[2])/v,rounds:h,start:g,e:v,rest:!1}}var mn=[.3819660112501051,.2360679774997897,.4142135623730951];function hn(e){let t=new WeakMap,n=n=>{let r=t.get(n);if(!r){let i=e.bau(n),a=new Map;for(let e of i.steps)e.art===`drehung`&&a.set(e,rt(e.achse,e.winkel));let o=i.end.art===`halle`?i.end:null,s=i.steps[i.steps.length-1];if(o&&(s?.art!==`kugel`||s.bis!==void 0||i.steps.some(e=>e.art===`massstab`)))throw Error(`${e.id}: Eine Halle endet mit einer Kugelfaltung ohne "bis" und hat keinen Maßstab`);t.set(n,r={bau:i,turns:a,layout:ot(i.steps),near:function(e){let t=Math.max(1.2,e.reduce((e,t)=>t.art===`massstab`?e*Math.abs(t.faktor):e,1));return k*Math.sqrt((1-1/(t*t))/.75)}(i.steps),hall:o,window:o?le:pe})}return r},r=n(e.params.map(e=>e.value));if(r.layout.room<127)throw Error(`${e.id}: zu viele Schritte je Runde`);let i=r.layout.stride*4,a=new Float64Array(2*ie*i),s=new Float64Array(2*ie*3),c=new Float64Array(254*i),l=({bau:e},t,n,r)=>t.cell.map((i,a)=>sn(e.size,r)*((i<<BigInt(r))+sn(n[a],r))>>BigInt(r+t.level)),u=new WeakMap,d=null;function f(e){let t=u.get(e);if(t)return t;let r=d?.place;if(r&&r.shape===e.shape&&r.level===e.level&&r.cell.every((t,n)=>t===e.cell[n]))t=d.anchor;else{let r=n(e.shape),o=e.level+re,c=r.bau.size*2**-e.level,u=cn(r,l(r,e,mn,o),o,!0),d=[u.z[0],u.z[1],u.z[2]],f=dn(r,u,ln(c),c,a,ie,ae,s),p=a.slice(0,f*i),m=0;for(;m<f-1&&p[(m+1)*i+7]<r.window;)m++;t={ready:r,calm:m,view:{data:p,base:0,last:f-1,u:c,c:d,margin:de,patience:fe,grad:s.slice(0,f*3)}}}return u.set(e,t),d={place:e,anchor:t},t}let p=e=>[e[0]-mn[0],e[1]-mn[1],e[2]-mn[2]],m=0;function h(e,t,n=0){let{ready:r,view:i}=f(t),a=pn(r,i,p(e),n,1/0,-1,r.bau.bailout,oe);return m=a.rounds,a.d}function g(e,t,n,r){let{ready:a,view:o,calm:s}=f(t),{bau:l,layout:u}=a,{data:d,u:m}=o,h=p(e),g=Math.hypot(h[0],h[1],h[2]),_=Math.min(fn(o,i,de*g),s),v=_*i,y=ln(m),b=[0,0,0];for(let e=0;e<3;e++){for(let t=0;t<3;t++)y.cols[e][t]=d[v+4+e*4+t];for(let t=0;t<3;t++)b[t]+=y.cols[e][t]*h[e]}u.quad&&tt.forEach(([e,t],n)=>{let r=v+(_e+n)*4;for(let i=0;i<3;i++){let a=d[r+i];y.quads[n][i]=a,b[i]+=(e===t?1:2)*a*h[e]*h[t],y.cols[e][i]+=2*a*h[t],e!==t&&(y.cols[t][i]+=2*a*h[e])}}),y.e=d[v+7]+o.grad[_*3]*h[0]+o.grad[_*3+1]*h[1]+o.grad[_*3+2]*h[2],y.rho=Math.max(d[v+3]-g,0),y.tint=d[v+15];let{hall:x}=a;if(x){let e=v+16+3;y.wildGrad=[d[e+4],d[e+8],d[e+12]],y.wild=Math.max(d[e]+A(y.wildGrad,h),0)}let S=[h[0]*m,h[1]*m,h[2]*m],C=[o.c[0]+S[0],o.c[1]+S[1],o.c[2]+S[2]],w=dn(a,function(e,t,n,r,i,a){let o=e.layout.stride*4,{data:s,last:c}=t,l=t.base+n*o,u=!1,d=[s[l]+r[0],s[l+1]+r[1],s[l+2]+r[2]];return{z:d,round(f,p){if(u||=n>=c||A(r,r)>t.patience*s[l+11])an(e,d,a,0,0,f,p);else{on(e,s,l,r,i,0,0,f,p),n++,l+=o;for(let e=0;e<3;e++)d[e]=s[l+e]+r[e]}}}}(a,o,_,b,S,C),y,m,c,127,oe,null),T=0;for(;T<w-1&&c[T*i+7]<me;)T++;let D=w-1-T,k=C.map(Math.fround),ee=l.end.art===`kugel`?(l.end.radius+l.bailout)**2:l.bailout;r.set([m,D+E,ee,l.fine,x?2/x.spiel:0,l.color,x?x.saeule:0,D,...at(l.end),...k,0,C[0]-k[0],C[1]-k[1],C[2]-k[2],0]);let te=20;for(let e of l.steps){let t=it(e);r.set(t,te),te+=t.length}r.set(c.subarray(T*i,w*i),u.base*4);for(let e=0;e<=D;e++)r[u.base*4+e*i+3]=Math.min(c[(T+e)*i+3],O)}return{id:e.id,name:e.name,wgsl:function(e){let t=ot(e.steps),n=e.end.art===`halle`,r=lt(e.steps,t),i=ut(e.steps,t),a=`k >= limit || fw_out(z) > bail || dr * fine > view_data[0].w`,o=e=>e?`tint += fw_tint(z, f, dr * tint_fine);`:``,s=e.steps.length-1,c=n?lt(e.steps.slice(0,s),t):``,l=n?ut(e.steps.slice(0,s),t):``,u=j(t.fixed[s],`x`),d=j(t.fixed[s],`y`),f=`k >= limit || dr * fine > view_data[0].w`,p=e=>`
  let d0 = p * view_data[0].x;
  let last = i32(view_data[1].w);
  var k = fixed;
  if (k < 0) {
    // Späteste Runde, bis zu der die Näherung für diesen Abstand zur Kamera gilt. Der Radius fällt von Runde zu Runde.
    let r0 = length(p);
    var hi = last;
    k = 0;
    for (var i = 0; i < 7; i++) {
      if (k >= hi) { break; }
      let mid = (k + hi + 1) / 2;
      if (view_data[FW_REF + mid * FW_STRIDE].w >= r0) { k = mid; } else { hi = mid - 1; }
    }
    // Nie hinter der Runde beginnen, bei der die Details schon zu fein sind.
    for (var i = 0; i < FW_ROUNDS; i++) {
      if (k <= 0 || view_data[FW_REF + (k - 1) * FW_STRIDE + 1].w * fine <= view_data[0].w) { break; }
      k--;
    }${n?`
    // Mindestens eine Runde bleibt bei der Bahn: Nur dort steht, wie weit sie in Ruhe von Boden und Säule entfernt ist.
    k = min(k, max(last - 1, 0));`:``}
  }
  let start = k;
  var b = FW_REF + k * FW_STRIDE;
  var dr = view_data[b + 1].w;
  var dl = view_data[b + 1].xyz * p.x + view_data[b + 2].xyz * p.y + view_data[b + 3].xyz * p.z;
  ${t.quad?`{
    let w = 2.0 * p.xxy * p.yzz;
    dl += view_data[b + 4].xyz * (p.x * p.x) + view_data[b + 5].xyz * (p.y * p.y) + view_data[b + 6].xyz * (p.z * p.z)
        + view_data[b + 7].xyz * w.x + view_data[b + 8].xyz * w.y + view_data[b + 9].xyz * w.z;
  }`:``}
  var f = 1.0;
  var z = view_data[b].xyz + dl;
  var done = false;${n?`
  var rest = false;
  var form = 0.0;
  // Rate, mit der sich die Vergrößerung am Ort höchstens ändert, siehe fw_safe
  var wild = max(view_data[b + ${_e}].w + dot(vec3f(view_data[b + 5].w, view_data[b + 6].w, view_data[b + 7].w), p), 0.0);`:``}
  ${e?`var tint = view_data[b + 3].w;`:``}
  ${n?`// Nahe an der Bahn der Kamera: nur die Abweichung rechnen
  for (var i = 0; i < FW_ROUNDS; i++) {
    if (k >= last || dot(dl, dl) > view_data[b + 2].w) { break; }
      ${l}
    let zs = view_data[b + ${t.ref[s]}];
    let gap = view_data[b + ${t.ref[s]+1}];
    let more = 2.0 * dot(zs.xyz, dl) + dot(dl, dl);
    rest = more >= gap.y;
    if (rest || ${f}) {
      // Die Bahn kennt ihre Abstände zu Boden und Säule genau, der Punkt braucht nur den Unterschied.
      form = fw_form_near(zs.xyz, gap.zw, dl);
      z = zs.xyz + dl;
      done = true;
      break;
    }
    let held = max(more, gap.x);
    let held0 = clamp(0.0, gap.x, gap.y);
    let cr = zs.w + held;
    f = ${d} / cr;
    wild = (wild * cr + 2.0 * sqrt(cr)) / ${d};
    dl = dl * f - zs.xyz * (${d} * (held - held0) / (cr * (zs.w + held0)));
    dr *= f;
    k++;
    b += FW_STRIDE;
    z = view_data[b].xyz + dl;
    ${o(e)}
  }
  if (!done) {
    for (var i = 0; i < FW_ROUNDS; i++) {
      ${c}
      let r2 = dot(z, z);
      rest = r2 >= ${d};
      if (rest || ${f}) { break; }
      let cr = max(r2, ${u});
      f = ${d} / cr;
      wild = (wild * cr + 2.0 * sqrt(cr)) / ${d};
      z *= f;
      dr *= f;
      k++;
      ${o(e)}
    }
    form = fw_shape(z);
  }
  var d = fw_safe(form, wild) / dr;
  // Was nicht zur Ruhe kam, gilt als fest. Die Normale fragt mit großem bail und bekommt den stetigen Wert.
  if (!rest) { d = min(d, bail); }
  ${e?`tint += fw_rest(z, dr * tint_fine);`:``}`:`// Nahe an der Bahn der Kamera: nur die Abweichung rechnen
  for (var i = 0; i < FW_ROUNDS; i++) {
    if (${a}) { done = true; break; }
    if (k >= last || dot(dl, dl) > view_data[b + 2].w) { break; }
      ${i}
    k++;
    b += FW_STRIDE;
    z = view_data[b].xyz + dl;
    ${o(e)}
  }
  if (!done) {
    let c = view_data[3].xyz + (view_data[4].xyz + d0);
    for (var i = 0; i < FW_ROUNDS; i++) {
      if (${a}) { break; }
      ${r}
      k++;
      ${o(e)}
    }
  }
  let d = fw_shape(z) / dr;`}`,m=e.end.art===`kugel`,h=`
// Abstand zu Boden, Decke und Säulen, positiv im Freien. Der Ort wird dafür in den Quader gefaltet.
fn fw_shape(z: vec3f) -> f32 {
  let c = ${j(2)};
  let t = z - 4.0 * c * round(z / (4.0 * c));
  let a = c - abs(c - abs(t));
  let rho = ${j(1,`z`)};
  return min(${j(2,`w`)} - a.y, select(1e30, length(a.xz - c.xz) - rho, rho > 0.0));
}

// |a + d| - |a| ohne Auslöschung
fn fw_abs_delta(a: vec3f, d: vec3f) -> vec3f {
  let t = d * select(vec3f(-1.0), vec3f(1.0), a >= vec3f(0.0));
  return select(-(2.0 * abs(a) + t), t, abs(a) + t >= vec3f(0.0));
}

// Dasselbe für einen Punkt, der um dl neben dem gefalteten Ort q der Bahn liegt. g: Abstände von q zu Boden und Säule.
fn fw_form_near(q: vec3f, g: vec2f, dl: vec3f) -> f32 {
  let ad = fw_abs_delta(q, dl);
  let w = abs(q.xz) - ${j(2,`xz`)};
  return min(g.x - ad.y, g.y + (2.0 * dot(w, ad.xz) + dot(ad.xz, ad.xz)) / (length(w + ad.xz) + length(w) + 1e-30));
}

// Farbe der Ruheform: Sie läuft vom Boden zur Decke. z ist der in den Quader gefaltete Ort.
fn fw_rest(z: vec3f, grain: f32) -> f32 {
  return (1.0 - smoothstep(0.02, 0.5, grain)) * ${pt} * clamp(z.y / ${j(2,`w`)}, -1.0, 1.0);
}

// Vorsichtiger Abstand: Hinter jedem Tor wächst die Vergrößerung, der rohe Abstand d wäre dort zu
// groß. Wächst sie auf dem Weg mit der Rate w, reicht der Weg nur (1 - exp(-d w)) / w weit.
fn fw_safe(d: f32, wild: f32) -> f32 {
  let w = wild + ${j(1,`x`)};
  let x = d * w;
  // Für kleine x als Reihe, sonst löscht sich die Differenz in 32 Bit aus.
  let series = d * (1.0 - x * (0.5 - x * (1.0 / 6.0 - x / 24.0)));
  return select(select((1.0 - exp(-x)) / w, series, x < 0.1), d, d <= 0.0);
}
`,g=n?h:`
// Abstand zur Endform, noch nicht durch die Vergrößerung geteilt
fn fw_shape(z: vec3f) -> f32 {
  ${m?`return length(z) - ${j(2,`x`)};`:`let q = abs(z) - ${j(2)}; return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0);`}
}

// Maß dafür, wie weit ein Punkt draußen ist. Über der Schwelle in view_data[0].z gilt er als entkommen.
fn fw_out(z: vec3f) -> f32 {
  ${m?`return dot(z, z);`:`let q = abs(z) - ${j(2)}; return max(q.x, max(q.y, q.z));`}
}
`;return`
const FW_ROUNDS: i32 = 127;
const FW_REF: i32 = ${t.base};
const FW_STRIDE: i32 = ${t.stride};
const FW_TINT_ANGLE: f32 = 0.0008;
${g}
// Beitrag einer Runde zur Farbe: wohin der Punkt zeigt und wie stark ihn die Kugelfaltung gestreckt hat.
// Runden, deren Muster kleiner wären als ein paar Bildpunkte, blenden aus.${n?`
// In der Halle zählt die Richtung nur, soweit die Kugel wirklich umstülpt. Ganz innen vergrößert sie
// bloß: Dort zeigen Kamera und Bildpunkt von der Mitte aus in verschiedene Richtungen, und die
// Farbe hinge sonst daran, wo die Kamera steht.`:``}
fn fw_tint(z: vec3f, f: f32, grain: f32) -> f32 {
  return (1.0 - smoothstep(0.02, 0.5, grain)) * (${dt} * z.y * inverseSqrt(max(dot(z, z), 1e-30))${n?` * (1.0 - f * ${u} / ${d})`:``} + ${ft} * log2(f) - ${t.quad?ft:0});
}

// Abstand, Zahl der Runden und die Runde, bei der die Rechnung begann. p, fine und der Abstand
// zählen in Einheiten der Ebene. fine: Detailgröße, 0 rechnet alle Runden. fixed: Startrunde
// vorgeben, -1 sucht sie. bail: Schwelle für fw_out, über der ein Punkt als entkommen gilt.
fn fw_dist(p: vec3f, fine: f32, limit: i32, fixed: i32, bail: f32) -> vec3f {
  ${p(!1)}
  return vec3f(d, f32(k), f32(start));
}

fn fractal_de(p: vec3f, foot: f32) -> f32 {
  return fw_dist(p, foot, i32(view_data[0].y), -1, view_data[0].z).x;
}

fn fractal_surface(p: vec3f, foot: f32) -> Surface {
  let fine = foot;
  let tint_fine = length(p) * FW_TINT_ANGLE;
  let limit = i32(view_data[0].y);
  let fixed = -1;
  let bail = view_data[0].z;
  ${p(!0)}
  // Normale aus vier Abständen mit derselben Startrunde und genau derselben Rundenzahl. Sonst
  // rauscht sie an den Stufen der Detailtiefe und überall dort, wo sich Start- oder Endrunde ändern.
  let h = max(max(foot * 0.5, length(p) * 2e-5), d * 2e-3);
  let e = vec2f(1.0, -1.0);
  let g = e.xyy * fw_dist(p + e.xyy * h, 0.0, k, start, 1e30).x + e.yyx * fw_dist(p + e.yyx * h, 0.0, k, start, 1e30).x
        + e.yxy * fw_dist(p + e.yxy * h, 0.0, k, start, 1e30).x + e.xxx * fw_dist(p + e.xxx * h, 0.0, k, start, 1e30).x;
  var s: Surface;
  s.normal = normalize(g + vec3f(1e-30, 0.0, 0.0) + vec3f(d * 0.0));
  s.trap = vec4f(0.0, tint * view_data[1].y, 0.0, 1.0);
  return s;
}
`}(r.bau),params:e.params,constants:()=>({}),distance:h,normal:function(e,t){let{ready:n,view:r}=f(t),a=Math.max(Math.abs(h(e,t))*.001,1e-13),s=p(e),c=fn(r,i,r.margin*(Math.hypot(s[0],s[1],s[2])+a));n.hall&&(c=Math.min(c,Math.max(r.last-1,0)));let l=[0,1,2].map(e=>{let t=[s[0],s[1],s[2]],i=[s[0],s[1],s[2]];return t[e]+=a,i[e]-=a,pn(n,r,t,0,m,c,1/0).d-pn(n,r,i,0,m,c,1/0).d}),u=Math.max(...l.map(Math.abs),1e-300);return o([l[0]/u,l[1]/u,l[2]/u])},local:g,probe(e,t){let r=new Float32Array(S);g(e,t,0,r);let i=n(t.shape),a=[r[12]+r[16],r[13]+r[17],r[14]+r[18]],o={data:r,base:i.layout.base*4,last:r[7],u:r[0],c:a,margin:1,patience:1,grad:null};return(e,t=0)=>pn(i,o,[Math.fround(e[0]),Math.fround(e[1]),Math.fround(e[2])],t,r[1])},exact(e,t){let r=n(t.shape),o=t.level+re,s=r.bau.size*2**-t.level,c=cn(r,l(r,t,e,o),o,!1),u=ln(s),d=dn(r,c,u,s,a,2,oe,null),{hall:f}=r;if(f){let e=(d-2)*i+r.layout.ref[r.bau.steps.length-1]*4,t=d>1&&a[e+5]<=0,n=en(t?Math.min(a[e+6],a[e+7]):_t(f,c.z[0],c.z[1],c.z[2]),u.wild+2/f.spiel)/u.e;return t?n:Math.min(n,r.bau.bailout)}return tn(r.bau.end,c.z[0],c.z[1],c.z[2])/u.e},start:e.start,track:e.track,dive:{kind:`endlos`,factor:te,move:function(e,t,n){let r=n>0&&(t.level>=ne||function(e,t){let{ready:n,view:r}=f(t);if(!n.hall)return!1;let i=pn(n,r,p(e),0,1/0,-1,0,oe);return i.rest&&i.e<ue}(e,t))?t.level:t.level+n,i=r-t.level,a=[0,0,0],o=t.cell.map((t,n)=>{if(r===0)return a[n]=i?Number(t)/2:0,0n;let o=i<0?t>>1n:i>0?2n*t:t,s=i<0?Number(t-2n*o)/2:0,c=Math.round(e[n]*2**i+s);return a[n]=s-c,o+BigInt(c)});return i===0&&a.every(e=>e===0)?{place:t,factor:1,offset:a}:{place:{shape:t.shape,level:r,cell:o},factor:2**i,offset:a}}},maxDistance:e.maxDistance??12,hit:e.hit??.8,relax:e.relax??1.5,steps:192,defaults:e.defaults}}var M=(e,t,n,r,i,a)=>({id:e,name:t,a:n,b:r,c:[1,1,1],d:i,fog:a}),N=[M(`klassisch`,`Klassisch`,[.47,.42,.44],[.47,.42,.44],[0,.1,.22],[.1,.14,.42]),M(`polarlicht`,`Polarlicht`,[.38,.38,.46],[.38,.36,.4],[.82,.42,.24],[.16,.09,.4]),M(`glut`,`Glut`,[.52,.26,.2],[.46,.26,.24],[.1,.2,.52],[.34,.07,.16]),M(`neon`,`Neon`,[.5,.36,.55],[.5,.42,.42],[0,.42,.12],[.22,.03,.36]),M(`tiefsee`,`Tiefsee`,[.24,.42,.5],[.26,.36,.38],[.5,.12,.02],[.01,.13,.3]),M(`smaragd`,`Smaragd`,[.3,.46,.28],[.32,.4,.26],[.62,.92,.3],[.02,.2,.17]),M(`abendrot`,`Abendrot`,[.56,.34,.36],[.44,.3,.32],[.98,.12,.58],[.36,.12,.3]),M(`gletscher`,`Gletscher`,[.32,.45,.56],[.33,.36,.36],[.12,.05,0],[.12,.26,.44]),M(`pfau`,`Pfau`,[.3,.38,.44],[.32,.36,.4],[.3,0,.72],[.02,.16,.26]),M(`kupfer`,`Kupfer`,[.5,.36,.3],[.42,.32,.3],[.05,.12,.42],[.07,.19,.24]),M(`bonbon`,`Bonbon`,[.54,.4,.48],[.42,.42,.38],[.95,.4,.68],[.3,.12,.42]),M(`gift`,`Gift`,[.4,.5,.3],[.38,.46,.34],[.35,.05,.6],[.15,.05,.28])];function gn(e){return N.find(t=>t.id===e)??N[0]}var _n=(e,t)=>[0,1,2].map(n=>Math.min(1,Math.max(0,e.a[n]+e.b[n]*Math.cos(2*Math.PI*(e.c[n]*t+e.d[n]))))),er=e=>e[0]*.21+e[1]*.72+e[2]*.07;function tr(e){let t=Array.from({length:24},(t,n)=>_n(e,n/24)),n=t.map(er),r=t.map(e=>Math.max(...e)-Math.min(...e)),i=e=>e.reduce((e,t)=>e+t,0)/e.length;return{light:i(n),contrast:Math.max(...n)-Math.min(...n),color:i(r)}}function nr(e){let t=(t,n)=>t+(n-t)*e(),n=(e,n)=>[t(e,n),t(e,n),t(e,n)];for(let r=0;;r++){let i=e(),a=e()<.5?-1:1,o=M(`zufall`,`Zufall`,n(.3,.58),n(.3,.46),[i,(i+a*t(.08,.4)+1)%1,(i+a*t(.25,.7)+1)%1],[0,0,0]),s=tr(o);if(r<200&&(s.light<.28||s.light>.5||s.contrast<.4||s.color<.38))continue;let c=Array.from({length:24},(e,t)=>_n(o,t/24)).sort((e,t)=>er(e)-er(t))[2],l=Math.max(...c,.05),u=Math.min(...c),d=c.map(e=>.03+.27*(e-u*.8)/l);return{...o,fog:d}}}var rr=999999,ir=e=>`neuland-${e}`;function ar(e){let t=/^neuland-([1-9]\d{0,6})$/.exec(e);return t&&Number(t[1])<=999999?Number(t[1]):null}var e=Math.SQRT1_2,t=(1+Math.sqrt(5))/2,or=e=>o(e),sr=[{art:`tetraeder`,spiegel:!1,ebenen:[[e,e,0],[e,0,e],[0,e,e]],ecken:[[1,1,1],[1,0,0],[1,1,-1]],massstab:[1.55,2.05]},{art:`oktaeder`,spiegel:!0,ebenen:[[e,-e,0],[e,0,-e],[0,e,-e]],ecken:[[1,0,0],[1,1,0],[1,1,1]],massstab:[1.75,2.6]},{art:`wuerfel`,spiegel:!0,ebenen:[],ecken:[[1,1,1],[1,1,0],[1,.5,.25]],massstab:[1.9,3]},{art:`ikosaeder`,spiegel:!0,ebenen:[or([t,1-t,-1]),or([-1,t,-t-1]),[0,0,1],or([-1,t,-t-1])],ecken:[[0,1,t],[1,1,1],[0,0,1]],massstab:[1.8,2.5]}];function cr(e){let t=(t,n)=>t+(n-t)*e(),n=t=>t[Math.floor(e()*t.length)],r=()=>{let e=t(-1,1),n=t(0,2*Math.PI),r=Math.sqrt(1-e*e);return[r*Math.cos(n),r*Math.sin(n),e]},i=(e,t)=>Math.round(e/t)/Math.round(1/t),a;if(e()<.18){let t=Array.from({length:e()<.5?2:3},r);a={art:`frei`,spiegel:e()<.6,ebenen:t,ecken:[r()],massstab:[1.7,2.4]}}else a=n(sr);let o=or(function(e,t,n){let r=e?[Math.abs(n[0]),Math.abs(n[1]),Math.abs(n[2])]:n;for(let e of t){let t=R(r,e);t<0&&(r=[r[0]-2*t*e[0],r[1]-2*t*e[1],r[2]-2*t*e[2]])}return r}(a.spiegel,a.ebenen,e()<.6?n(a.ecken):r())),s=()=>n([[1,0,0],[0,1,0],[0,0,1],[1,1,1],[1,1,0],o,r()]),c=()=>e()<.35?0:i(t(-45,45),.1),l={achse:s(),winkel:c()},u=i(t(.8,1),.01),d=a.ebenen.length<4&&a.art!==`tetraeder`&&e()<.2?{innen:i(u*t(.6,.85),.01),aussen:u}:null,f=d?null:{achse:s(),winkel:c()};a.art===`wuerfel`&&l.winkel===0&&!f?.winkel&&(l.winkel=i(t(8,40),.1));let p=i(d?t(1.4,1.9):t(...a.massstab),.001);return{art:a.art,spiegel:a.spiegel,ebenen:a.ebenen,vor:l,nach:f,kugel:d,massstab:p,anker:o}}function lr(e,[t=e.massstab,n=e.vor.winkel,r=0],i){let a=[{art:`drehung`,achse:e.vor.achse,winkel:n}];e.spiegel&&a.push({art:`spiegel`});for(let t of e.ebenen)a.push({art:`ebene`,n:t,d:0});e.nach&&a.push({art:`drehung`,achse:e.nach.achse,winkel:r}),e.kugel&&a.push({art:`kugel`,innen:r,aussen:e.kugel.aussen});let[o,s,c]=e.anker;return a.push({art:`massstab`,faktor:t,plus:[o*(1-t),s*(1-t),c*(1-t)],punkt:0}),{steps:a,end:{art:`kugel`,radius:1.01},size:i,bailout:3.5,fine:e.kugel?10:4,color:1}}var ur=[[`Ka`,`Ve`,`Lo`,`Mi`,`Sa`,`Tu`,`Re`,`No`,`A`,`El`,`O`,`Is`,`Um`,`Tha`,`Ze`,`Yl`,`Quo`,`Bra`,`Fe`,`Dru`,`Ny`,`Pha`,`Go`,`Xi`],[`ra`,`li`,`mo`,`ne`,`ta`,`vi`,`do`,`ru`,`sha`,`len`,`kor`,`mir`,`lu`,`san`,`the`,`ri`],[`n`,`s`,`th`,`ria`,`lon`,`mar`,`x`,`dor`,`lis`,`ka`,`um`,`ar`,`is`,`on`,`ea`,`nd`]];function dr(e,t){let n=e.massstab,r=e=>Math.round(e*10)/10,i=e=>Math.round(e*100)/100,a=e=>Math.round(e*1e3)/1e3,o=[{id:`massstab`,name:`Maßstab`,min:a(Math.max(1.3,n*.85)),max:a(n*1.2),step:.001,value:n,unit:``,nice:[a(Math.max(1.3,n*.94)),a(n*1.08)]},{id:`drehung`,name:`Drehung`,min:r(e.vor.winkel-40),max:r(e.vor.winkel+40),step:.1,value:e.vor.winkel,unit:`°`,nice:[r(e.vor.winkel-15),r(e.vor.winkel+15)]},e.nach?{id:`verdrehung`,name:`Verdrehung`,min:r(e.nach.winkel-40),max:r(e.nach.winkel+40),step:.1,value:e.nach.winkel,unit:`°`,nice:[r(e.nach.winkel-15),r(e.nach.winkel+15)]}:{id:`kern`,name:`Kern`,min:.15,max:i(e.kugel.aussen*.9),step:.01,value:e.kugel.innen,unit:``,nice:[i(e.kugel.innen*.8),i(Math.min(e.kugel.innen*1.25,e.kugel.aussen*.85))]}];return hn({id:t.id,name:t.name,params:o.map((e,n)=>{let[r,i]=t.spiel?.[n]??[e.min,e.max];return{...e,min:r,max:i,nice:[Math.max(r,e.nice[0]),Math.min(i,e.nice[1])]}}),bau:n=>lr(e,n,t.size),start:t.start,track:{dir:t.bahn,far:1.7,near:.0017},defaults:t.defaults})}var fr=2;function pr(e,t,n,r){let i=0,a=0;for(let o=1;o<=90;o++){let s=Math.max(i,n*.02)*r,{d:c,rounds:l}=e(I(t,i),s);if(a+=l+fr,c<s)return{t:i,hit:!0,steps:o,work:a,last:l+fr};if((i+=c)>n)return{t:n,hit:!1,steps:o,work:a,last:0}}return{t:i,hit:!0,steps:90,work:a,last:a/90}}function mr(e){return Array.from({length:e},(t,n)=>{let r=1-(2*n+1)/e,i=Math.sqrt(1-r*r),a=n*Math.PI*(3-Math.sqrt(5));return[i*Math.cos(a),i*Math.sin(a),r]})}function hr(e,t,n,r){let i=I(n,r);return pr((n,r)=>({d:e.distance(P(i,n),t,r),rounds:0}),I(n,-1),r,.004)}function gr(e,t,n,r){let i=0,a=[];for(let o of n){let n=hr(e,t,o,r);n.hit&&(a.push(o),i=Math.max(i,r-n.t))}return{decke:a.length/n.length,radius:i,struck:a}}function _r(e,t,n,r,i,s=12,c=8){let l=o(r),u=o(a(l,Math.abs(l[1])>.95?[1,0,0]:[0,1,0])),d=a(u,l),f=Math.tan(31*Math.PI/180),p=[],m=e.probe(n,t),h=(e,t)=>{let n=m(e,t);return{d:n.d,rounds:n.rounds-n.start}},g=0,_=0,v=0;for(let e=0;e<c;e++)for(let t=0;t<s;t++){let n=((t+.5)/s-.5)*2*f,r=((e+.5)/c-.5)*2*f*(c/s),a=o(P(l,P(I(u,n),I(d,r)))),m=pr(h,a,i,2*f/640);g+=m.steps,_+=m.work,v+=m.last,p.push({...m,dir:a,w:1/(m.t*R(a,l))})}let y=0,b=0,x=0,S=0,C=(e,t)=>p[t*s+e],w=(e,t)=>{y++,e.hit!==t.hit&&b++},T=(e,t,n)=>{e.hit&&t.hit&&n.hit&&(x++,S+=Math.min(1,Math.abs(e.w-2*t.w+n.w)/t.w*4))};for(let e=0;e<c;e++)for(let t=0;t<s;t++)t+1<s&&w(C(t,e),C(t+1,e)),e+1<c&&w(C(t,e),C(t,e+1)),t>0&&t+1<s&&T(C(t-1,e),C(t,e),C(t+1,e)),e>0&&e+1<c&&T(C(t,e-1),C(t,e),C(t,e+1));let E=p.filter(e=>e.hit);return{treffer:E.length/p.length,rau:x?S/x:0,kanten:b/y,schritte:g/p.length,runden:_/p.length,tiefe:v/p.length,punkte:E.map(e=>({t:e.t,dir:e.dir}))}}var ei=[[.55,.35,.76],[-.62,.42,.66],[.7,.5,-.5],[-.45,.3,-.84],[.25,.9,.36],[.8,-.35,.48]].map(e=>o(e)),ti=e=>Math.max(0,.0111*e.runden+.103*e.tiefe-.3),ni=4.5,ri=6,ii={id:`probe`,name:``,size:1,start:{pos:[0,0,3],target:[0,0,0]},bahn:[0,0,1],defaults:{palette:`klassisch`,density:1,offset:0}},ai=1.06,oi=.05,si=2.3;function ci(e){let t=dr(e,ii),n=w(t),{decke:r,radius:i,struck:a}=gr(t,n,mr(140),ai),o=ai,s={treffer:0,rau:0,kanten:0,schritte:0,runden:0,tiefe:0,punkte:[]},c=(e,t,n,a,o=[0,0,1])=>({radius:i,decke:r,start:e,bahn:o,fern:t,nah:n,kosten:ti(t),taugt:a===``,grund:a}),l={treffer:0,rau:0,kanten:0,schritte:0,glatt:0,kosten:0,teuer:0};if(i<.05||r<.15)return c({pos:[0,0,3],target:[0,0,0]},s,l,`fast leer`);let u=null;for(let e of ei){let r=_r(t,n,I(e,i*si),I(e,-1),i*3.5),a=r.rau+r.kanten*2-Math.abs(r.treffer-.6);(!u||a>u.score)&&(u={score:a,dir:e,view:r})}let{dir:d,view:f}=u,p=I(d,i*si),m={pos:I(d,si),target:[0,0,0]},h={...l},g=[.14,.32,.5,.68,.86].map(e=>f.punkte[Math.floor(e*f.punkte.length)]).filter(e=>e!==void 0);for(let e of g){let r=P(p,I(e.dir,e.t*(1-1/1024))),i=Math.max(t.distance(r,n),e.t/4096),a=_r(t,n,r,e.dir,i*60,8,6);h.treffer+=a.treffer/g.length,h.rau+=a.rau/g.length,h.kanten+=a.kanten/g.length,h.schritte+=a.schritte/g.length,h.kosten+=ti(a)/g.length,h.teuer=Math.max(h.teuer,ti(a)),a.rau<oi&&a.kanten<.05&&h.glatt++}let _=``;f.treffer<.2?_=`von außen kaum zu sehen`:f.rau<.25&&f.kanten<.17?_=`von außen glatt`:h.treffer<.35?_=`aus der Nähe leer`:h.glatt>=2||h.rau<.2||h.rau<.3&&h.kanten<.06?_=`aus der Nähe glatt`:ti(f)>ni||h.kosten>ni||h.teuer>ri?_=`zu teuer`:t.distance(p,n)<i*.12&&(_=`Start verbaut`);let v=d;if(_===``){let e=[d,...a.sort((e,t)=>R(t,d)-R(e,d))].find(e=>b(t,n,e,o)>i*.05);e?v=e:_=`kein Weg zur Oberfläche`}return c(m,f,h,_,v)}var li=.5,ui=.12,di=40,n=(e,t,n,r,i,a=1,o=.05,s=.01)=>({id:e,name:t,min:o,max:a,step:s,start:{on:n,amount:r},chance:i}),fi=[n(`leuchten`,`Leuchten`,!0,.4,.9),n(`nebel`,`Farbiger Nebel`,!0,.5,.9),n(`verdeckung`,`Umgebungsverdeckung`,!0,1,1),n(`schatten`,`Weiche Schatten`,!0,1,.95),n(`partikel`,`Schwebende Partikel`,!0,.5,.8),n(`spur`,`Leuchtspur`,!1,.35,0),n(`unschaerfe`,`Tiefenunschärfe`,!1,.4,.2),n(`kaleidoskop`,`Kaleidoskop`,!1,6,.15,12,3,1)],pi={density:[.2,3,1],brightness:[.4,2,1],saturation:[0,2,1.15],wander:[0,6,.4]},mi=(e=Math.random)=>1+Math.floor(e()*rr);function hi(e,t){t!==e.world&&(e.worlds=[...e.worlds.filter(n=>n!==e.world&&n!==t),e.world].slice(-12),e.world=t)}var gi=.8,_i=gi*.1,ea=gi*4,ta=e=>({palette:gn(e.defaults.palette),offset:e.defaults.offset,density:e.defaults.density,brightness:pi.brightness[2],saturation:pi.saturation[2],wander:pi.wander[2],effects:Object.fromEntries(fi.map(e=>[e.id,{...e.start}])),shape:e.params.map(e=>e.value)});function na(e,t=Math.random){let n=(e,n)=>e+(n-e)*t(),r=ta(e);r.palette=t()<.5?N[Math.floor(t()*N.length)]:nr(t),r.offset=t(),r.density=n(.6,1.7),r.brightness=n(.85,1.1),r.saturation=n(.95,1.4),r.wander=t()<.7?n(.2,1.2):0;for(let e of fi){let i=n(e.min+(e.max-e.min)*.25,e.min+(e.max-e.min)*.85);r.effects[e.id]={on:t()<e.chance,amount:e.step<1?i:Math.round(i)}}return r.shape=e.params.map(e=>t()<.35?e.value:c(Math.round(n(...e.nice)/e.step)*e.step,e.min,e.max)+0),r}var ra=`mandelnaut.1`,ia=2,aa=(e,t,n,r)=>typeof e==`number`&&Number.isFinite(e)?c(e,t,n):r,oa=e=>Number.isInteger(e)&&e>=1&&e<=999999,sa=e=>Array.isArray(e)&&e.length===3&&e.every(e=>typeof e==`number`&&Math.abs(e)<=4);function ca(e,t){let n=ta(e);if(typeof t!=`object`||!t)return n;let r=t.palette;if(r&&typeof r.id==`string`){let e=N.find(e=>e.id===r.id);e?n.palette=e:[r.a,r.b,r.c,r.d,r.fog].every(sa)&&(n.palette={...r,id:`zufall`,name:`Zufall`})}n.offset=aa(t.offset,-1,1,n.offset);for(let e of[`density`,`brightness`,`saturation`,`wander`])n[e]=aa(t[e],pi[e][0],pi[e][1],n[e]);let i=t.effects??{};for(let e of fi){let t=i[e.id];t&&(n.effects[e.id]={on:t.on===!0,amount:aa(t.amount,e.min,e.max,e.start.amount)})}let a=Array.isArray(t.shape)?t.shape:[];return n.shape=e.params.map((e,t)=>aa(a[t],e.min,e.max,e.value)),n}var la=class{general;looks;timer;constructor(){let e={};try{e=JSON.parse(localStorage.getItem(ra)??`{}`)??{}}catch{}let t=e.general??{},n={speed:gi,sensitivity:1,depth:!0,calm:null,last:``,introduced:!1,warned:!1,world:23,worlds:[],guide:!1,numbers:!1,corner:!0,sound:!0,effects:.7,ambience:.6,music:.8,track:``,mood:``,repeat:`alle`,playing:!1};this.general={speed:aa(t.speed,_i,ea,n.speed),sensitivity:aa(t.sensitivity,.3,2.5,n.sensitivity),depth:typeof t.depth==`boolean`?t.depth:n.depth,calm:typeof t.calm==`boolean`?t.calm:n.calm,last:typeof t.last==`string`?t.last:n.last,introduced:t.introduced===!0,warned:t.warned===!0,world:oa(t.world)?t.world:n.world,worlds:Array.isArray(t.worlds)?t.worlds.filter(oa).slice(-12):n.worlds,guide:t.guide===!0,numbers:t.numbers===!0,corner:t.corner!==!1,sound:t.sound!==!1,effects:aa(t.effects,0,1,n.effects),ambience:aa(t.ambience,0,1,n.ambience),music:aa(t.music,0,1,n.music),track:typeof t.track==`string`?t.track:n.track,mood:typeof t.mood==`string`?t.mood:n.mood,repeat:d.includes(t.repeat)?t.repeat:n.repeat,playing:t.playing===!0},this.looks=function(e,t){if(typeof t==`number`&&t>=2)return e;for(let t of Object.values(e)){let e=t?.effects;e&&typeof e==`object`&&delete e.spur}return e}(typeof e.looks==`object`&&e.looks!==null?e.looks:{},e.version)}look(e){return ca(e,this.looks[e.id])}has(e){return e.id in this.looks}setLook(e,t){this.looks[e.id]=t,this.save()}save(){clearTimeout(this.timer),this.timer=setTimeout(()=>this.flush(),300)}flush(){clearTimeout(this.timer);let e=new Set([this.general.world,...this.general.worlds].map(ir));for(let t of Object.keys(this.looks))t.startsWith(ir(``))&&!e.has(t)&&delete this.looks[t];try{localStorage.setItem(ra,JSON.stringify({version:ia,general:this.general,looks:this.looks}))}catch{}}},ua=5,da=[5,10,25],fa=170,pa=60,ma=400,ha=Math.round(_i/gi*100),ga=Math.round(ea/gi*100),_a=e=>Math.round(e/gi*100),eo=e=>c(Math.round(_a(e)/ua)*ua,ha,ga)/100*gi;function to(e,t,n){let r=e/t;return(n>0?Math.floor(r+1e-6)+1:Math.ceil(r-1e-6)-1)*t}var no=class{rest=0;last=-1/0;lastNotch=-1/0;pace=1/0;turn(e,t,n){(n-this.last>ma||t*this.rest<0)&&(this.rest=0),this.last=n,this.rest+=c(t,-4,4);let r=Math.trunc(this.rest+Math.sign(this.rest)*1e-6);if(r===0)return e;this.rest-=r;let i=(n-this.lastNotch)/Math.abs(r);this.lastNotch=n;let a=Math.max(i,this.pace);this.pace=i;let o=a<pa?da[2]:a<fa?da[1]:da[0],s=r>0?1:-1,l=_a(e);for(let e=0;e<Math.abs(r);e++)l=to(l,o,s);return c(l,ha,ga)/100*gi}},ro=(e,t,n)=>+!!e.has(t)-!!e.has(n),io=class{sensitivity=1;capture=!1;onKey=()=>!1;onKeyUp=()=>{};onWheel=()=>{};onLockChange=()=>{};keys=new Set;canvas;yaw=0;pitch=0;dragging=!1;constructor(e,t){this.canvas=e;let n={signal:t};addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLElement&&e.target.closest(`button, input`)!==null&&[`Space`,`Enter`].includes(e.code)||e.target instanceof HTMLInputElement&&e.target.type===`number`&&![`Tab`,`Escape`].includes(e.code)||(this.capture&&[`Tab`,`Space`].includes(e.code)&&e.preventDefault(),!e.repeat&&this.onKey(e.code)?e.preventDefault():this.keys.add(e.code))},n),addEventListener(`keyup`,e=>{this.keys.delete(e.code),this.onKeyUp(e.code)},n),addEventListener(`blur`,()=>this.clear(),n),document.addEventListener(`pointerlockchange`,()=>{this.yaw=this.pitch=0,this.onLockChange(this.locked)},n),e.addEventListener(`pointerdown`,t=>{this.locked||(this.dragging=!0,e.setPointerCapture(t.pointerId))},n),e.addEventListener(`lostpointercapture`,()=>this.dragging=!1,n),addEventListener(`pointermove`,e=>{if(!this.locked&&!this.dragging)return;let t=.0021*this.sensitivity;this.yaw+=c(e.movementX,-250,250)*t,this.pitch-=c(e.movementY,-250,250)*t},n),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.onWheel(-e.deltaY/(e.deltaMode===0?100:3))},{signal:t,passive:!1})}get locked(){return document.pointerLockElement===this.canvas}clear(){this.keys.clear(),this.yaw=this.pitch=0}async lock(){let e=performance.now()+2600,t=!0;for(;;){if(this.locked)return!0;try{if(await this.canvas.requestPointerLock(t?{unadjustedMovement:!0}:void 0),this.locked)return!0}catch(e){if(t&&e.name===`NotSupportedError`){t=!1;continue}}if(performance.now()>e)return this.locked;await new Promise(e=>setTimeout(e,150))}}release(){this.locked&&document.exitPointerLock()}take(){let e=this.keys,t={move:[ro(e,`KeyD`,`KeyA`),ro(e,`Space`,`KeyC`),ro(e,`KeyW`,`KeyS`)],roll:ro(e,`KeyE`,`KeyQ`),boost:e.has(`ShiftLeft`)||e.has(`ShiftRight`),yaw:this.yaw,pitch:this.pitch};return this.yaw=this.pitch=0,t}},ao=.016,oo=.11,so=1.3,co=[.1,.07,.2],lo=1.5,uo=9,fo=3,po=4.5,mo=.3,ho=1.2,go=.5,_o=3,es=4.5,ts=1.7,ns=240,L=(e,t)=>1-Math.exp(-e*t),rs=(e,t,n)=>{let r=Math.cos(n),i=Math.sin(n);return P(P(I(e,r),I(a(t,e),i)),I(t,R(t,e)*(1-r)))},is=class{pos=[0,0,0];right=[1,0,0];up=[0,1,0];fwd=[0,0,-1];velocity=[0,0,0];scale=1;reach=1;speed=.8;firstPerson=!1;reducedMotion=!1;place;home;fractal;shifts=[];rollSpeed=0;arm=1;boostView=0;settled=[0,0,0];lean=[0,0,0];escape=null;blocked=!1;constructor(e,t){this.fractal=e,this.home=this.place=t,this.reset()}get minScale(){let{dive:e}=this.fractal;return e.kind===`tief`?e.minDistance:this.blocked?mo*go:1e-9}get maxScale(){let{dive:e}=this.fractal;return e.kind===`endlos`?so*e.factor**Math.min(this.place.level,600):so}get depth(){let{dive:e}=this.fractal;return(e.kind===`endlos`?this.place.level*Math.log2(e.factor):0)-Math.log2(this.scale)}takeShifts(){let{shifts:e}=this;return this.shifts=[],e}get radius(){return ao*this.scale}get clearance(){return Math.max(this.radius*1.15,this.minScale*.5)}setShape(e){this.home=C(e),this.place={...this.place,shape:e},this.escape=null,this.blocked=!1}reset(){let{pos:e,target:t}=this.fractal.start;this.place=this.home,this.shifts=[],this.pos=e,this.fwd=o(F(t,e)),this.right=o(a(this.fwd,[0,1,0])),this.up=a(this.right,this.fwd),this.velocity=[0,0,0],this.escape=null,this.blocked=!1,this.rollSpeed=0,this.arm=1,this.boostView=0,this.settled=this.lean=[0,0,0],this.scale=c(this.distance(e),this.minScale,so),this.reach=this.scale}restore(e){this.home=C(e.place.shape),this.place=e.place,this.shifts=[],this.pos=e.pos,this.fwd=o(e.fwd),this.right=o(a(this.fwd,e.up)),this.up=a(this.right,this.fwd),this.velocity=[0,0,0],this.escape=null,this.blocked=!1,this.rollSpeed=0,this.arm=1,this.boostView=0,this.settled=this.lean=[0,0,0];let t=this.distance(e.pos);this.scale=c(e.scale??(t>0?t:1),this.minScale,this.maxScale),this.reach=this.scale}distance(e){return this.fractal.distance(e,this.place)}look(e,t,n=0){let{right:r,up:i,fwd:s}=this;s=rs(s,i,-e),r=rs(r,i,-e),s=rs(s,r,t),i=rs(i,r,t),n&&(i=rs(i,s,n)),this.fwd=o(s),this.right=o(a(this.fwd,i)),this.up=a(this.right,this.fwd)}update(e,t){this.look(t.yaw,t.pitch);let n=Math.min(e,.1);for(let e=0;e<64&&n>1e-7;e++){let e=i(this.velocity)*this.reach,r=Math.max(this.distance(this.pos),this.clearance),a=Math.min(n,1/120,.35*r/Math.max(e,1e-12));this.step(a,t),this.changeLevel(),n-=a}let r=t.boost&&!this.reducedMotion&&i(t.move)>0?1:0;this.boostView+=(r-this.boostView)*L(5,e),this.sway(e)}sway(e){this.settled=P(this.settled,I(F(this.velocity,this.settled),L(lo,e)));let t=I(F(this.velocity,this.settled),1/this.speed),n=this.reducedMotion?0:1/(1+i(t)),r=L(uo,e),a=(e,i,a)=>e+(R(t,i)*n*a-e)*r;this.lean=[a(this.lean[0],this.right,co[0]),a(this.lean[1],this.up,co[1]),a(this.lean[2],this.fwd,co[2])]}changeLevel(){let{dive:e}=this.fractal;if(e.kind!==`endlos`)return;let{level:t}=this.place,n=Math.max(...this.pos.map(Math.abs))>_o,r=this.scale<mo?1:t>0&&this.scale>ho?-1:0;if(r===0&&(t===0||!n))return;let i=e.move(this.pos,this.place,r);r>0&&(this.blocked=i.place.level===t),i.place!==this.place&&(this.pos=T(this.pos,i),this.escape&&={pos:T(this.escape.pos,i),room:this.escape.room*i.factor},this.place=i.place,this.scale*=i.factor,this.reach*=i.factor,this.shifts.push(i))}ahead(e,t){let n=0;for(let r=0;r<24&&n<t;r++){let t=this.distance(P(this.pos,I(e,n)));if(t<this.clearance)break;n+=t}return Math.min(n,t)}step(e,t){this.rollSpeed+=(t.roll*1.5-this.rollSpeed)*L(6,e),Math.abs(this.rollSpeed)>1e-4&&this.look(0,0,this.rollSpeed*e);let n=this.distance(this.pos),r=c(this.escape?.room??(n>0?n:this.scale),this.minScale,this.maxScale);this.scale*=(r/this.scale)**+L(r<this.scale?9:2.2,e);let a=t.move,o=i(a),s=[0,0,0];o>0&&(s=I(P(P(I(this.right,a[0]),I(this.up,a[1])),I(this.fwd,a[2])),this.speed*(t.boost?fo:1)/Math.max(1,o))),this.velocity=P(this.velocity,I(F(s,this.velocity),L(o>0?es:ts,e)));let l=i(this.velocity),u=l>.001?this.ahead(I(this.velocity,1/l),r*400):r,d=c(Math.max(r,.9*Math.sqrt(r*u)),this.minScale,this.maxScale);this.reach*=(d/this.reach)**+L(d<this.reach?14:2.5,e);let f=this.clearance;if(n<f*6){let e=this.fractal.normal(this.pos,this.place),t=R(this.velocity,e)*this.reach,r=-Math.max(0,n-f)*7;t<r&&(this.velocity=P(this.velocity,I(e,(r-t)/this.reach)))}let p=i(this.pos);if(this.place.level===0&&p>3.5){let e=I(this.pos,1/p),t=R(this.velocity,e)*this.reach,n=Math.max(0,po-p)*1.5;t>n&&(this.velocity=P(this.velocity,I(e,(n-t)/this.reach)))}this.pos=P(this.pos,I(this.velocity,this.reach*e)),this.resolve(e)}resolve(e){for(let e=0;e<8&&!this.escape;e++){let e=this.distance(this.pos),t=this.clearance;if(e>=t*.98)return;if(e<=0){this.escape=this.findFree();break}this.pos=P(this.pos,I(this.fractal.normal(this.pos,this.place),(t-e)*1.4))}if(!this.escape)return;let{pos:t,room:n}=this.escape;this.velocity=I(this.velocity,1-L(8,e));let r=F(t,this.pos),a=i(r);this.pos=P(this.pos,I(r,Math.min(L(7,e),this.scale*ns*e/Math.max(a,1e-300)))),i(F(t,this.pos))<n*.3&&(this.escape=null)}findFree(){for(let e=this.clearance*2;e<8;e*=1.35){let t=null;for(let n=0;n<48;n++){let r=1-2*(n+.5)/48,i=Math.sqrt(1-r*r),a=n*2.399963,o=P(this.pos,I([i*Math.cos(a),r,i*Math.sin(a)],e)),s=this.distance(o);s>Math.max(this.clearance,e*.12,t?.room??0)&&(t={pos:o,room:s})}if(t)return t}return null}camera(e){let t=_+this.boostView*.16,{right:n,up:r,fwd:a}=this;if(this.firstPerson)return{pos:this.pos,right:n,up:r,fwd:a,fov:t};let[o,s,l]=this.lean,u=P(P(I(a,-.42-l),I(r,oo-s)),I(n,-o)),d=i(u),f=I(u,1/d),p=d*this.scale,m=Math.min(this.clearance*.6,p*.2),h=0;for(let e=0;e<40&&h<p;e++){let e=this.distance(P(this.pos,I(f,h)))-m;if(e<m*.05)break;h+=e}let g=c(h/p,.05,1);return this.arm=g<this.arm?Math.min(this.arm,this.arm+(g-this.arm)*L(18,e)):this.arm+(g-this.arm)*L(2.5,e),this.arm=Math.min(this.arm,g*1.0001),{pos:P(this.pos,I(f,p*this.arm)),right:n,up:r,fwd:a,fov:t}}},as=360,os=150,ss=3.2,cs=1.5,ls=class{data=new Float32Array(4080);count=0;particles=[];trail=[];time=0;seed=4711;random(){return this.seed=this.seed*16807%0x7fffffff,this.seed/0x7fffffff}clear(){this.particles.length=0,this.trail=[]}shift(e){for(let t of this.particles)t.pos=T(t.pos,e),t.base*=e.factor;for(let t of this.trail)t.pos=T(t.pos,e),t.radius*=e.factor}update(e,t){this.time+=e,this.count=0,t.particles>0?this.float(e,t):this.particles.length=0,t.trail>0&&t.orb?this.follow(e,t,t.orb):this.trail=[]}push(e,t,n,r){this.count>=510||this.data.set([e[0],e[1],e[2],t,n[0],n[1],n[2],r],this.count++*8)}spawn(e,t,n){let r=this.random()*2-1,i=this.random()*Math.PI*2,a=Math.sqrt(1-r*r),o=ss*t*Math.cbrt(n?this.random():.3+.7*this.random());return{pos:[e[0]+a*Math.cos(i)*o,e[1]+r*o,e[2]+a*Math.sin(i)*o],base:t,size:.0035+.0075*this.random()**2,hue:this.random(),phase:this.random()*Math.PI*2,age:+!!n}}float(e,t){let n=Math.round(as*(.3+.7*t.particles)),r=this.particles.length===0;for(;this.particles.length<n;)this.particles.push(this.spawn(t.camera.pos,t.surroundings,r));this.particles.length=n;for(let r=0;r<n;r++){let n=this.particles[r];n.age+=e;let a=n.base/t.surroundings;(a>6||a<1/6||i(F(n.pos,t.camera.pos))>ss*1.05*t.surroundings)&&(n=this.particles[r]=this.spawn(t.camera.pos,t.surroundings,!1));let o=t.calm?0:.035,s=this.time*.35+n.phase,c=n.base/t.surroundings,u=t.camera.pos,d=[(n.pos[0]-u[0])/t.surroundings+Math.sin(s)*o*c,(n.pos[1]-u[1])/t.surroundings+Math.sin(s*1.31+1)*o*c,(n.pos[2]-u[2])/t.surroundings+Math.cos(s*.87)*o*c],f=i(d),p=l(0,1,n.age)*l(ss,ss*.55,f)*l(.06,.25,f)*l(6,2.5,c)*l(1/6,.4,c);p<.004||this.push(d,n.size*c,us(t.palette,n.hue+t.offset),p*(.5+1.3*t.particles))}}follow(e,t,n){for(e>0&&this.trail.push({pos:n.pos,radius:n.radius,time:this.time});this.trail.length>1&&this.time-this.trail[0].time>cs;)this.trail.shift();let{trail:r}=this,a=0;for(let e=1;e<r.length;e++)a+=i(F(r[e].pos,r[e-1].pos))/r[e].radius;if(a<.5)return;let o=Math.max(.7,a/os),s=o*.5;for(let e=r.length-1;e>0;e--){let n=r[e],a=r[e-1],u=F(a.pos,n.pos),d=i(u)/n.radius;for(;s<d;s+=o){let e=s/d,r=c((this.time-(n.time+(a.time-n.time)*e))/cs,0,1),f=I(F([n.pos[0]+u[0]*e,n.pos[1]+u[1]*e,n.pos[2]+u[2]*e],t.camera.pos),1/t.surroundings),p=i(f),m=Math.max(1.05-.75*r,o*1.3),h=(1-r)**2*l(.1,.32,p)*Math.min(1,o/m)*t.trail*1.3;h<.004||this.push(f,m*n.radius/t.surroundings,us(t.palette,t.offset+.15+r*.45),h)}s-=d}}};function us(e,t){let n=_n(e,t),r=Math.max(...n,.05);return[n[0]/r,n[1]/r,n[2]/r].map(e=>.12+.88*e*e)}function ds(e){if(e.length===0)return{avg:0,p99:0,max:0};let t=[...e].sort((e,t)=>e-t),n=Math.min(t.length-1,Math.ceil(t.length*.99)-1);return{avg:e.reduce((e,t)=>e+t,0)/e.length,p99:t[n],max:t[t.length-1]}}var fs=30,ps=class{index=0;frameTimes=[];gpuTimes=[];scaleSum=0;total;constructor(e=900){this.total=e}get u(){return Math.min(1,Math.max(0,this.index-fs)/(this.total-1))}get measuring(){return this.index>=fs}get done(){return this.index>=this.total+fs}addGpu(e,t){this.gpuTimes.push({u:e,ms:t})}next(e,t){this.measuring&&(this.frameTimes.push(e),this.scaleSum+=t),this.index++}result(e,t){let n=Array.from({length:10},(e,t)=>{let n=this.gpuTimes.filter(e=>Math.min(9,Math.floor(e.u*10))===t);return n.length?n.reduce((e,t)=>e+t.ms,0)/n.length:0});return{frames:this.frameTimes.length,frame:ds(this.frameTimes),gpu:ds(this.gpuTimes.map(e=>e.ms)),scale:this.scaleSum/Math.max(1,this.frameTimes.length),width:e,height:t,profile:n,uneven:this.frameTimes.filter((e,t)=>t>0&&Math.abs(e-this.frameTimes[t-1])>2).length}}},r=[{re:`-be7efcceb2ca2d1c3218ca389e18a61071dd2f19`,im:`22237118248974e65f2e064a8e267adc926d754b`,bits:160,period:38,size:-5.209},{re:`-bea3a270b0c43e6433763482729144b34dc653dc`,im:`2209b88dbf66735c19acf316feb450c042bad99f`,bits:160,period:40,size:-7.069},{re:`-bea2dee07c25c55318e92be7c25ef98710a9cb19`,im:`22090aea0da867b4b9d3c58d630451e5b61e37bb`,bits:160,period:69,size:-9.616},{re:`-bea2ef37122b18266e103e2a5de47b038980156a210378e3`,im:`2208f6777aef66937d7491e3989872ca2264f29bdaf9a27f`,bits:192,period:71,size:-10.651},{re:`-bea2ef5c076e489e1d846ee8a82d40cc2186141136c47f86`,im:`2208f689635f2e951a532a16ff9f44c5ee9107ca3d6ce607`,bits:192,period:138,size:-14.927},{re:`-bea2ef5f6628be5f991ca74cd7c42942561fda6e47b2fd47`,im:`2208f685cf4cf2b768a8aa653e7c30a83a10f2e87b282259`,bits:192,period:170,size:-17.324},{re:`-bea2ef5f654cf3d539acd48e5db700212b2a3679901d7fff773f8254`,im:`2208f685d0f0c1de5ccb9e6aa82977ddb708659790aa18ca0bb50ca8`,bits:224,period:251,size:-25.446},{re:`-bea2ef5f654ce7cf233d2a6e027d7c1550f149a92c69783073e7e3be68c0ab86`,im:`2208f685d0f09d98948341433aedaefa96a42e120776bc170011d3fb9e876fd2`,bits:256,period:328,size:-31.297},{re:`-bea2ef5f654ce7cc3f07c7a810d9d0b064998d295317f601c84e7a3a7f86df43`,im:`2208f685d0f09d99f1a6e9cddb84309da1ade74c29cde6069c306dcbb2d76762`,bits:256,period:401,size:-36.983},{re:`-bea2ef5f654ce7cc3ed5124db728e1c1e51a27b6c2646d9b43235d4048c98ff7ed089b67`,im:`2208f685d0f09d99f1d70155087985080819b52a5e0fca19ef82f94999c9f017d5459af3`,bits:288,period:510,size:-43.69},{re:`-bea2ef5f654ce7cc3ed510d9796930089349d4646897d74c6a3884ae25337c09c164394d3eed394d`,im:`2208f685d0f09d99f1d702554cab49e56fb6ab0ff00d1ef945a489d9a78bd2073b90f71665d083f3`,bits:320,period:689,size:-54.847},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d33c72c4c5748f0bb35c1cc785d03b333b7e1044b5a5bccd546b161e1b6`,im:`2208f685d0f09d99f1d702554cab49d90f2f5ad7022feb1994e5e77c0d10c2454af75d759eaa81c9d0c0638dd003ea4b`,bits:384,period:1119,size:-76.931},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469bbcc0fdd8f7d2e2f8b5f419b762834593305ca7d21e785068dadfd6038798172efb`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070580f10d34ed98bb67f8bdb28a0ee1a46bc1b09e40e342f7a61a4950c4bca0071db`,bits:448,period:1437,size:-91.889},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c0b2fd363557dfdd520ce9826ae8311ec30e5b846e4a4fb1daa8bc4641b1fc99514a30a6f999899`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3794c568cbaff7e6f0237f11d9ddb92eac078dfc9dd782855322db73c1b6d036012658ab029ef97a`,bits:544,period:1899,size:-118.099},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06557cc46111db3590f5596f8a5dd58c68bbe337a74756a5d960479f3f75623e452c2e46bfa270027b6eb0a72b514`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f28226c1b8056041876d82d3a0c75b5828ec53e69b3b9be93f8b485f6c50a50d913d925d68394feaf48d7fd3ce`,bits:640,period:2485,size:-144.815},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db6414307529b6d5d0df5a7722c3eb343395e8a4ebba5f1ca7b8eb4ef1aaa32880537cf1684e7df741ef71162513eea2cbd6fb`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063b386da9d104bb4184be6fbd0716f3bef61072cfe6c9a7a323d16b04d665b93edd2ce448a7fc6470c401e8407c9c2135ea9`,bits:736,period:3235,size:-173.855},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c3754e0bd0cbd8de0d9ea78b3e60d75ea6d3ffc4de18e0baeed90fc5cd3cee7b3fdd5bd08fb2eb39586ab88e2515967502215ad602`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a8f353bf1ce4519585bf6ce885cd30289444fb60e2a48ac4471029069dc51d137dee4380d5f27060c9b4b553fe78f6ba3d8ea6a0a73`,bits:832,period:4211,size:-208.329},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c1c2e944867004bef95f6d267f9f1cc088034cd2ad076498dadc2fbcd4ec4f9010ca26bd83be4358be879fc5b85f2ef1a483cdaffb1b5c5b60152cdade232d71034dd862b6`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a901ff217cfffb37de03e7abf20b76c524c80a9c309bd477e54cb9d90aa7c445c6f3aa51e7bd9d3f6bb080ba3cecb714729dc2e0292479b6dbfd4c307eebcf4b96303cd3b77`,bits:960,period:5424,size:-249.473},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c1c2e944867004bef95f6d8a9a10060e1aff1d35edb28e383c2b6497ebfe1dd228f51825e2f5fd8b4417817131d2b2e84c57bb2f0cd45a4ac55304572a6b78d6379551edf7ef81cc1d11d5e69a652506a60a814b4e4abe4c39`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a901ff217cfffb37de03e7aaa07850defebf4f81e1bc0def3c040c74bd9392b43890a7cb8a92529908df6683800e6a5901fce1ddf6426686cdee362887a2eaef0d05f803ff57d6c6863b90cf732b6f656f701898521f9715017`,bits:1120,period:6932,size:-295.271},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c1c2e944867004bef95f6d8a9a10060e1aff1d35edb2982413dadee412efeda7f0dff6ca465b46cff089d9815fcb3d9119b35685198ad38961f242046618935b3c00c8cd493638e1fa90808ddd4873aee252295e65ad948bd903739552d10f14181acc100487041f9eb62c70cd9531abee`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a901ff217cfffb37de03e7aaa07850defebf4f81e1bc0de1cb0bc16d852406d45e0f08d7d4350a366bfe8d8d64182c6f2e470bea69e84df9d6f0253e52240f4a2cac2afcea4df5bc706ee9bdebab011f68fe2731adc98fc6fbc3f82ac2a774d0fe9ccddb39dd8f7c6af78eeb833a9541799`,bits:1312,period:8827,size:-354.477},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c1c2e944867004bef95f6d8a9a10060e1aff1d35edb2982413dadee412efeda7f0dff6ca46651265649742904accd2156a74fa9ce51961d5ca9b2edaea06ce100a2a7e1f1b8323d737351c247f8fba71abf225579f41b227d51df9fb25e8130b7ee4a0c278cebb8c72ea0b9d6310cd1f390b05de8486adf18dbd325bcacc1661a252ba60aa64acfa2ad737b71fb393a3ca`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a901ff217cfffb37de03e7aaa07850defebf4f81e1bc0de1cb0bc16d852406d45e0f08d7d43822f8680ea92da7a5a63392e14d9d7bf21005f8e4c099aff22ecc8321d10e8f2643d1b39e7e8f387774cf7cdd4ae8c777b5fc835e23ea2a34c972804fbfdb42a2a8bf8cbb23d7194294c05184632ba864fd70676f641ea968e6e5b5b4e90c04391aba55eb8cb6593313d8d3a`,bits:1568,period:11260,size:-425.966},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c1c2e944867004bef95f6d8a9a10060e1aff1d35edb2982413dadee412efeda7f0dff6ca46651265649742904accd2156a74fa9ce51962382b2dad67803f2feb55aa1a3c6e106028b84175efc48a5bf6f71dc22adb5493cc377ea2b24a12b7fe44eb0e7675cb29907ceb1e55acaf191a04586a7cdf1a42cf790db486784a3b8df3f742c089b2ed041fe2a6a55d3a6d2e2e7be323672ed2b0e79094d53a12f70a6af91937da545488c600dbbe2de41a498d34d9f12e`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a901ff217cfffb37de03e7aaa07850defebf4f81e1bc0de1cb0bc16d852406d45e0f08d7d43822f8680ea92da7a5a63392e14d9d7bf2100b016b0de11e3de947b797ac680e10126af5e6eb7d7dd443aacff1a11c1cbd6e80a3a31c01a4a76b56d77d9f27bd48a37ab69014dd4e41d01294b61bd992271aab0472c2901c12a91ed1d185761f210ef9f76a9953a4304a5f9890534659afea9769beb7e172a4c604fb43054ad8b3019736ed5c60cd93ae8a0454f91d174`,bits:1856,period:14364,size:-511.627},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c1c2e944867004bef95f6d8a9a10060e1aff1d35edb2982413dadee412efeda7f0dff6ca46651265649742904accd2156a74fa9ce51962382b2dad67803f2feb55aa1a3c6e106028b84175efb8d2ce4b11b6bdf9b78d38b953e54a6a6d2501f5ddb06d9569e24d83547f7fc530af259a8c2c8742d4dfa71753c4b23bab28aaa5ff07fd1fce936ad4503954966bd37fccefde30094d748f99246f489405888adeb94582cf2a14391bcf624e01c161ece35206b16c8050ff44e33758f685689a7357f57ef7f3576a15ba4a2ce6014fcc5f459e7f5faa01078b1eaf67721960bcc108`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a901ff217cfffb37de03e7aaa07850defebf4f81e1bc0de1cb0bc16d852406d45e0f08d7d43822f8680ea92da7a5a63392e14d9d7bf2100b016b0de11e3de947b797ac680e10126af5e6eb7d7f5b7079a9b16fe8541329a9a879a898018d7a78305c4fde0fa931ea8ba3c7f60ab215ffc0296eb5682325dc150ed4962346596c203b7c1aa1e4492e1928c42fe63a997a8f9dfa68b9a551cebce8a2c8ec77aa79f17842c2ac8fb54518ff528fb2d664dd7921f6af49870374a780bd594af1c990910219b5c18e9d8762e43de6175a0a1df7d381d2e13bdcda32418951932b973fd96`,bits:2208,period:18382,size:-617.246},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c1c2e944867004bef95f6d8a9a10060e1aff1d35edb2982413dadee412efeda7f0dff6ca46651265649742904accd2156a74fa9ce51962382b2dad67803f2feb55aa1a3c6e106028b84175efb8d2ce4b11b6bdf9b78d38b953e54a6a6d2501f5ddb06d9569e24f32e5324bcc00880739f086e52844b0cd9aaa107ed653b05df43f289c19d2d334aacc740068fff1e182cfa0a5df57a3e336cbc0618ab2b29ea7b4135c0e7cae2a8c98af4a812fbf304746de638a92450af90eea63153ea196ee4fb88867a66d529894606ccf77d3ba3dc0df48085fa360ca1ef55d832d3a5c99c7a6cd0fd088f0ba1d44087c060bedcfc14fa97e07d2d92945ba2202782e6056d563ec73c67fe592c759dac2c7e77fce48`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a901ff217cfffb37de03e7aaa07850defebf4f81e1bc0de1cb0bc16d852406d45e0f08d7d43822f8680ea92da7a5a63392e14d9d7bf2100b016b0de11e3de947b797ac680e10126af5e6eb7d7f5b7079a9b16fe8541329a9a879a898018d7a78305c4fde0fa931adbb37860ac6cbaacb3f905cfd0df3690e0f4da76a265fe09a5b27c32fbcb4ec487b5989e1e4c01089e5c771b17da31eec4de48559ee936120607abff8478c9d87a9f3b0d33e8d7f709d409c070e8a0de9900690fcd49fa91c5be2cc84017f9f4e1d39a45d309559b868c43757095722977f5562e1c4297803524317a528cf848dfecd90e5b01d42eba9e279c16db4017162aff77a09d003460cbba6905704fd92b35a7c382b18c0c76db`,bits:2592,period:23713,size:-740.405},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c1c2e944867004bef95f6d8a9a10060e1aff1d35edb2982413dadee412efeda7f0dff6ca46651265649742904accd2156a74fa9ce51962382b2dad67803f2feb55aa1a3c6e106028b84175efb8d2ce4b11b6bdf9b78d38b953e54a6a6d2501f5ddb06d9569e24f32e5324bcc00880739f086e52844b0cd9aaa107ed653b05df43f289c19d2e622ccc5d11735868ec1bac30bfda0372a75b8cb78643360677959e1bf04fb88eeb44032c1eacca8cd4ada9258ba1e5151225342db0f58b5d8542ecdff199383f9b63191e55042142907a180c9bde3cec12205919861b863cc580e70add2e88d45d25432b4b0bbbb60c3049ac3cbcb6c2dd7165a083b01227c9bd317f198328870ba2bf6502b9bbc20a1e75ebcbbf61132089efee2cab8ec8addd7a735582397ada40d5b08cc8d0467fdc49686831e8218f36c6a4cef7b01200babe180d30e8e89075d7c60b43bf3680e7dc3`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a901ff217cfffb37de03e7aaa07850defebf4f81e1bc0de1cb0bc16d852406d45e0f08d7d43822f8680ea92da7a5a63392e14d9d7bf2100b016b0de11e3de947b797ac680e10126af5e6eb7d7f5b7079a9b16fe8541329a9a879a898018d7a78305c4fde0fa931adbb37860ac6cbaacb3f905cfd0df3690e0f4da76a265fe09a5b27c32fbcb50088582cc9419c92ca343a12d3e7d743abc9afca67e0d7c85bc9d459cbef9ce2e9cd2408643dad055410d590d31b75da62e0180447f4bbd96d6a40e07b1843d9d4ee8b43f8ad331d83f42b144c72c5869ede0c9ef304c44b9cbe62f4c1385216e2f38e806e403560c14cbd88763810846acbd40de0b5c1f926cc13c3ce67485c07d2ec22dbb178d90844d35aae38bd429b1ab13d1d0c340f098e410a30b21d8548dadde42c72d12f313e6c01682c92ff3e3dd40785423a4452d1ee0656bba438a9f79e47afc8ab8891e0843`,bits:3104,period:30618,size:-890.353},{re:`-bea2ef5f654ce7cc3ed510d97969301432f48d9f0f469aa00476e41b2c1c73afb5a06558328e0708d3db642c5dcccd615b79d0c1c2e944867004bef95f6d8a9a10060e1aff1d35edb2982413dadee412efeda7f0dff6ca46651265649742904accd2156a74fa9ce51962382b2dad67803f2feb55aa1a3c6e106028b84175efb8d2ce4b11b6bdf9b78d38b953e54a6a6d2501f5ddb06d9569e24f32e5324bcc00880739f086e52844b0cd9aaa107ed653b05df43f289c19d2e622ccc5d11735868ec1bac30bfda0372a75b8cb78643360677959e1bf04fb88eeb44032c1e8312d517b0ac3a392af4f412d1d44499f97ba4bc30a6d7790dd57a5f6b4f21264ec3f3c52f41f5d84464649be66cb63766547f04b14cbe04c55f6f96b89d1cf194f2a77566c1ac1ea7e00383a14cc39da79e0a3e85324d72e2196ad75a48886dbd357193d6fb9e3696be1094c80ca4d7dc5ac8572ca134f2a4241b770c73429d1126187061e7df16c62141b73c37e4caf473c4f195fc454fc1359ae0da534f3c25a8e2aaa5ec3539628a254ff2dca5fb6a8d486c354e0366971d5b98ac94ac679dd890084d0a7b5d97b3fe6eab5f0aa04c9b98403d231fd3c07c1643ceac4358`,im:`2208f685d0f09d99f1d702554cab49d90f2f5adabe9070ba2ea2922a3786b7df91ee87f30a36519cbba063dedcc60c09e8018a901ff217cfffb37de03e7aaa07850defebf4f81e1bc0de1cb0bc16d852406d45e0f08d7d43822f8680ea92da7a5a63392e14d9d7bf2100b016b0de11e3de947b797ac680e10126af5e6eb7d7f5b7079a9b16fe8541329a9a879a898018d7a78305c4fde0fa931adbb37860ac6cbaacb3f905cfd0df3690e0f4da76a265fe09a5b27c32fbcb50088582cc9419c92ca343a12d3e7d743abc9afca67e0d7c85bc9d459cbef9ce2e9cd24086440ac42c565b1cadbb5a9c722cdd9b2f0be83ee099b78a63f095c42fea2f58b5cf08cf13a4a86c630c72e9e629a127d396cd16574fe826571511933d5db8978a1f17d84763140e98865a5709f7054aa130778ad2a3b94664a891852b96194d6d6b62cc597dc0563ddd28eeb5347011b1b3d34c56ee06bba4fe08520ba7fc52317a45e85355e54651bb572fa269538c3eb8acf464fe37a633fa53258dcb5992f2d7c3033ac125eb319bd234e5e68340baa02ab231668f93bacc7b2222b600d2b25f51471cd42c3dd6abc0c58d504c7c6912ba9179bdfc635fc2790651c548f897d`,bits:3564,period:39499,size:-1070.892}];function ms(e,t,n=0){return{re:e.re,im:e.im,bits:e.bits,zoom:Math.log2(4)-t*Math.log2(10),angle:n}}var hs=(e,t=.25)=>ms(e,e.size-Math.log10(t)),gs=r[r.length-1],_s=[{name:`Seepferdchental`,zustand:ms(r[0],-2.2)},{name:`Erster Ableger`,zustand:hs(r[0],.3)},{name:`Zehn Milliarden`,zustand:hs(r[2],.02)},{name:`Tiefer als 64 Bit`,zustand:hs(r[5],.02)},{name:`Tiefer als 32 Bit mit Exponent`,zustand:hs(r[9],.02)},{name:`Zehn hoch hundert`,zustand:ms(gs,-100)},{name:`Zehn hoch dreihundert`,zustand:ms(gs,-300)},{name:`Zehn hoch sechshundert`,zustand:ms(gs,-600)},{name:`Zehn hoch tausend`,zustand:ms(gs,-999)}],z=-67108864,ec=new Float64Array(1),tc=new Uint32Array(ec.buffer);function nc(e){return ec[0]=e,(tc[1]>>>20&2047)-1023}function rc(e,t=0){if(e===0||!Number.isFinite(e))return{m:0,e:z};let n=nc(Math.abs(e));return{m:e*2**-n,e:t+n}}function ic(e,t,n=0){let r=Math.max(Math.abs(e),Math.abs(t));if(r===0||!Number.isFinite(r))return{x:0,y:0,e:z};let i=nc(r),a=2**-i;return{x:e*a,y:t*a,e:n+i}}var ac=e=>e.e<=-33554432?-1/0:e.e+Math.log2(Math.hypot(e.x,e.y)),oc=(e,t)=>ic(e.x*t.x-e.y*t.y,e.x*t.y+e.y*t.x,e.e+t.e);function sc(e){let t=e<0n?-e:e;if(t===0n)return 0;let n=t.toString(16);return(n.length-1)*4+(32-Math.clz32(parseInt(n[0],16)))}function cc(e,t,n){if(e===0n&&t===0n)return{x:0,y:0,e:z};let r=Math.max(Math.max(sc(e),sc(t))-62,0),i=BigInt(r);return ic(Number(e>>i),Number(t>>i),r-n)}function B(e,t,n){if(e===0||!Number.isFinite(e)||t<=-33554432)return 0n;let r=nc(Math.abs(e)),i=BigInt(Math.round(e*2**(52-r))),a=t+r-52+n;return a>=0?i<<BigInt(a):i+(1n<<BigInt(-a-1))>>BigInt(-a)}var lc=(e,t)=>B(e,0,t),V=(e,t,n)=>n>=t?e<<BigInt(n-t):e>>BigInt(t-n),uc=e=>e<0n?`-`+(-e).toString(16):e.toString(16);function dc(e){if(!/^-?[0-9a-f]+$/i.test(e))throw Error(`Keine gültige Zahl.`);return e.startsWith(`-`)?-BigInt(`0x`+e.slice(1)):BigInt(`0x`+e)}function fc(e,t){let n=e.trim(),r=/^([+-]?)(\d*)(?:\.(\d*))?$/.exec(n);if(!r||r[2]===``&&(r[3]??``)===``)throw Error(`Keine gültige Dezimalzahl.`);let i=r[3]??``,a=(BigInt((r[2]||`0`)+i)<<BigInt(t+1))/10n**BigInt(i.length)+1n>>1n;return r[1]===`-`?-a:a}function H(e,t,n,r,i,a=0){let o=Math.max(128,Math.ceil((r*3.33+96)/32)*32);return{re:uc(fc(t,o)),im:uc(fc(n,o)),bits:o,zoom:r*Math.log2(10),angle:a,art:e,...i?{parameter:i}:{}}}var pc=[{name:`Sonnenrad`,zustand:H(`julia`,`0.35`,`-0.02`,1,[-.7436438870371587,.1318259042053119],.3)},{name:`Wolkenblüten`,zustand:H(`julia`,`0`,`0`,.55,[.285,.01],Math.PI/2)},{name:`Doppelspirale`,zustand:H(`julia`,`0`,`0`,.5,[.355,.355],1.2)},{name:`Das Auge`,zustand:H(`julia`,`-0.35`,`0`,.9,[-.75,.11])},{name:`Brandung`,zustand:H(`julia`,`0`,`0`,.5,[-.77568377,.13646737])},{name:`Strudel`,zustand:H(`julia`,`-0.43`,`0.27`,1.1,[-.5125,.5213],.6)},{name:`Schneestern`,zustand:H(`julia`,`0`,`0`,1.1,[-.1011,.9563],.9)},{name:`Filigran`,zustand:H(`julia`,`0.3`,`0.45`,1,[.28,.0085])},{name:`Zehn hoch dreihundert`,zustand:{art:`julia`,parameter:[-.7269,.1889],re:`-10532b5751d5b5484a68849abc49ff4ccd57373ee23f4543c1504b8d0aedc36a17d84e6c1b405b17f30397c57727263afffcbf01f0b6b70d42917b27f4ae11add9cdb9c7a1760c494e4058356aff600314aa7bbb7c6652506280c49a2207787b024b9a91a8af8da99370bd69c6f0b0bfd4c39ba922f0729e8315a05005f648f40d6221b1f6ea72052968e6277268be473aeeee7f3`,im:`-2f26eca1d29f713ecbb453af6e10205ecf92fa220236a694d3a8627c7f5b13b8c767ea74ef7649359e8b7e6d278f5fba1eec7150bc0c040dc60571bfd9367b6353fb5e48b6db833711b0e18d073da1ed9023293a11d465fe7838c5b3894c0990506bc71330a6d238471bf5e79cf2ddbbd48849368fafaace54711b2c300805c968a9c88280d45db0bdb8c37d612009d44cf8f4ab`,bits:1184,zoom:997.231,angle:1.899}}],mc=[{re:`-19cbd3198fea9fcc3d098af9f`,im:`c91658ebbe40de687721822`,bits:96,period:13,size:-8.291},{re:`-19cbd316d8f55e652b2c6554f04ab7d40370b28f4`,im:`c9165791066f69b14e024f0fd683954b86d5ad8`,bits:160,period:68,size:-20.709},{re:`-19cbd316d8f55e652cbb043a7f85b896477b1335acba24fc273936588`,im:`c9165791066f69b1429659c1c86fe4dc4329e412fc368354da84a60`,bits:224,period:380,size:-47.834},{re:`-19cbd316d8f55e652cbb043a7f85b896477b1335589e9adb082f36a6fa6195d35b8088f7e24b6d95fcdb2a8eeb81b60abc63a240d`,im:`c9165791066f69b1429659c1c86fe4dc4329e4174a6b1df64f92c3ae131784b3e4b2a26e83bd25a7456a771c751412886c4a7f8`,bits:416,period:2492,size:-101.674}],hc={re:`-1a174a13231c5770d716e6bb7`,im:`bf2cb8ba86e77804e0948e7`,bits:96,period:18,size:-8.332},gc=e=>({art:`schiff`,re:e.re,im:e.im,bits:e.bits,zoom:2-.72*e.size*Math.log2(10),angle:0}),_c=[{name:`Das brennende Schiff`,zustand:H(`schiff`,`-1.7553`,`0.0285`,1.673)},{name:`Takelage`,zustand:H(`schiff`,`-1.7725`,`0.032`,1.824)},{name:`Armada`,zustand:H(`schiff`,`-1.62`,`0.03`,1.398)},{name:`Leuchtturm`,zustand:H(`schiff`,`-1.8622`,`0.003`,2.301)},{name:`Kathedrale`,zustand:H(`schiff`,`-1.941`,`0.0023`,2.602)},{name:`Hafen`,zustand:H(`schiff`,`-1.5765`,`0.008`,1.757)},{name:`Ornament`,zustand:gc(hc)},{name:`Federn`,zustand:gc(mc[2])},{name:`Ringe in der Tiefe`,zustand:gc(mc[3])}],el=[{name:`Perlenketten`,zustand:H(`newton`,`0`,`0`,.55,[1,0],Math.PI/6)},{name:`Seesterne`,zustand:H(`newton`,`0`,`0`,1.3,[.337,1.62365])},{name:`Pfauenauge`,zustand:H(`newton`,`-0.033`,`0.01`,1.8,[.33579,1.62613])},{name:`Schneckenhäuser`,zustand:H(`newton`,`0`,`0`,1.55,[.28412,1.64265])},{name:`Sonnenblumen`,zustand:H(`newton`,`0`,`0`,1.45,[.30469,1.60311])},{name:`Schwarze Insel`,zustand:H(`newton`,`0`,`0`,1.25,[.2885,1.6425])},{name:`Mosaik`,zustand:H(`newton`,`-0.15`,`0`,.3,[.32,1.64])},{name:`Muscheln`,zustand:H(`newton`,`0.033`,`0.008`,1.9,[.337,1.62365])},{name:`Zehn hoch dreihundert`,zustand:{art:`newton`,parameter:[.337,1.62365],re:`ce12ca4764ab29af619989fb865143e0b6a1619408454b9b68445d602814c643251d48510dc825e9a8ab9d0d39ba30cb6b612c68380e56f286df1045fe318f60af32b58048508c50d48549516260c94c84ef01406dc0b4ed9927d09c6364b643f8cb94a69942e120b8d005ae085e4632b155edb4d56187c9f5a61c6efcb0d89cd52f0555e50fc2b781363b1be9d0b3c19b0632e1a0c0d293ad813526`,im:`-7bac0c52c6b87e380214a2fcc484291809bb89bdfeeb7f69bfae8ef185e3e4cb317d4a77e75739c6cf80a094d915f8134e1731f70e216b19b6bb4a36852259de10b3ab338ba1bb72d01c6668de230b8f7967bda46d347e5f5c312366206038cd77c13b5e35acc3aed7787cc1952ec68b0574a99ab82cfdadffb11fc5cfdcb850178460a09625d958f0e8d7b40c6bfb255bd1e66c28da92eabcf038b1`,bits:1248,zoom:996.868,angle:.898}}],tl=[{name:`Galaxie`,c:[-.7436438870371587,.1318259042053119]},{name:`Drache`,c:[-.8,.156]},{name:`Kaninchen`,c:[-.123,.745]},{name:`Doppelspirale`,c:[.355,.355]},{name:`Wolkenblüten`,c:[.285,.01]},{name:`Schneestern`,c:[-.1011,.9563]},{name:`Das Auge`,c:[-.75,.11]},{name:`Brandung`,c:[-.77568377,.13646737]}],nl=[{name:`Klassisch: z³ = 1`,c:[1,0]},{name:`Seesterne`,c:[.337,1.62365]},{name:`Pfauenauge`,c:[.33579,1.62613]},{name:`Schneckenhäuser`,c:[.28412,1.64265]},{name:`Sonnenblumen`,c:[.30469,1.60311]},{name:`Schwarze Insel`,c:[.2885,1.6425]},{name:`Mosaik`,c:[.32,1.64]}],rl=[{id:`mandelbrot`,name:`Mandelbrot-Menge`,kurz:`Zum Hineinzoomen · bis 10¹⁰⁰⁰-fach`,maxTiefe:1e3,orte:_s,start:{re:-.75,im:0,zoom:.45},palette:`klassisch`,parameter:[0,0]},{id:`julia`,name:`Julia-Mengen`,kurz:`Form frei wählbar · bis 10¹⁰⁰⁰-fach`,maxTiefe:1e3,orte:pc,start:{re:0,im:0,zoom:.75},palette:`polarlicht`,parameter:[-.8,.156]},{id:`schiff`,name:`Burning Ship`,kurz:`Masten und Türme · bis 10¹⁰⁰⁰-fach`,maxTiefe:1e3,orte:_c,start:{re:-.52,im:.5,zoom:.85},palette:`glut`,parameter:[0,0]},{id:`newton`,name:`Newton-Fraktal`,kurz:`Gleichung frei wählbar · bis 10¹⁰⁰⁰-fach`,maxTiefe:1e3,orte:el,start:{re:-.15,im:0,zoom:1},palette:`pfau`,parameter:[.337,1.62365]}],il=e=>rl.find(t=>t.id===e)??rl[0],al=e=>e===`mandelbrot`?`tiefenzoom`:`tiefenzoom-${e}`,ol=e=>rl.find(t=>al(t.id)===e)?.id??null;function sl(e){let t=il(e?.art);return{world:al(t.id),name:t.name}}var cl=1,ll=e=>typeof e==`number`&&Number.isFinite(e),ul=(e,t)=>Array.isArray(e)&&e.length===3&&e.every(e=>ll(e)&&Math.abs(e)<=t),dl=e=>e<0n?`-`+(-e).toString(16):e.toString(16);function fl(e){if(typeof e!=`string`||e.length>8193||!/^-?[0-9a-f]+$/.test(e))return null;let t=e.startsWith(`-`),n=BigInt(`0x`+(t?e.slice(1):e));return t?-n:n}function pl(e,t,n,r,i,a=[0,0],o=ml(i)){let{shape:s,level:c,cell:l}=t.place;return{kind:`flug`,id:o,time:i,world:e.id,name:e.name,depth:t.depth*Math.log10(2),shape:[...s],level:c,cell:[dl(l[0]),dl(l[1]),dl(l[2])],pos:[...t.pos],fwd:[...t.fwd],up:[...t.up],scale:t.scale,firstPerson:t.firstPerson,look:structuredClone(n),phase:[a[0],a[1]],thumb:r.length<=9e4?r:``,pinned:!1}}var ml=e=>`${e.toString(36)}-${Math.floor(Math.random()*36**4).toString(36)}`;function hl(e,t,n,r,i=ml(r)){return{kind:`zoom`,id:i,time:r,...sl(e),depth:t,view:structuredClone(e),thumb:n.length<=9e4?n:``,pinned:!1}}var gl={flug:function(e){let{id:t,time:n,world:r,name:o,depth:s,shape:l,level:u,cell:d,pos:f,fwd:p,up:m,scale:h,look:g,thumb:_,phase:v}=e;if(typeof t!=`string`||t.length===0||t.length>64||typeof r!=`string`||!/^[a-z0-9-]{1,48}$/.test(r)||!ll(n)||!ll(s)||!ll(h)||h<=0||!Array.isArray(l)||l.length>8||!l.every(ll)||!Number.isInteger(u)||u<0||u>3e4||!Array.isArray(d)||d.length!==3||d.some(e=>fl(e)===null)||!ul(f,64)||!ul(p,2)||!ul(m,2)||i(a(p,m))<.1)return null;let y=typeof _==`string`&&_.startsWith(`data:image/`)&&_.length<=9e4?_:``,b=typeof g==`object`&&g&&JSON.stringify(g).length<6e3?g:{};return{kind:`flug`,id:t,time:n,world:r,name:typeof o==`string`&&o.length>0?o.slice(0,80):r,depth:c(s,-3,12e3),shape:l,level:u,cell:d,pos:f,fwd:p,up:m,scale:h,firstPerson:e.firstPerson===!0,look:b,phase:Array.isArray(v)&&v.length===2&&v.every(ll)?[v[0],v[1]]:[0,0],thumb:y,pinned:e.pinned===!0}},zoom:function(e){let{id:t,time:n,depth:r,view:i,thumb:a}=e;if(typeof t!=`string`||t.length===0||t.length>64||!ll(n)||!ll(r)||typeof i!=`object`||!i||JSON.stringify(i).length>12e3)return null;let o=typeof a==`string`&&a.startsWith(`data:image/`)&&a.length<=9e4?a:``;return{kind:`zoom`,id:t,time:n,...sl(i),depth:c(r,-3,12e3),view:i,thumb:o,pinned:e.pinned===!0}}};function _l(e){if(!e)return[];let t;try{t=JSON.parse(e)}catch{return[]}if(typeof t!=`object`||!t)return[];let{version:n,spots:r}=t;if(n!==cl||!Array.isArray(r))return[];let i=[],a=new Set;for(let e of r){if(typeof e!=`object`||!e)continue;let t=e,n=null;try{n=(typeof t.kind==`string`&&Object.hasOwn(gl,t.kind)?gl[t.kind](t):null)??null}catch{}n&&!a.has(n.id)&&(a.add(n.id),i.push(n))}return tu(i).slice(0,48)}var eu=e=>JSON.stringify({version:cl,spots:e}),tu=e=>e.sort((e,t)=>t.time-e.time),nu=e=>JSON.stringify(e).length+1,ru=`mandelnaut.orte.1`;function iu(){try{return typeof localStorage>`u`?null:localStorage}catch{return null}}var au=class{spots=[];storage;constructor(e=iu()){this.storage=e;try{this.spots=_l(e?.getItem(ru))}catch{}}add(e){let t=this.spots,n=function(e,t){let n=tu([t,...e.filter(e=>e.id!==t.id)]),r=[],i=n.reduce((e,t)=>e+nu(t),24);for(;n.length>48||i>15e5;){let a=-1;for(let e=n.length-1;e>=0&&a<0;e--)!n[e].pinned&&n[e]!==t&&(a=e);if(a<0)return{ok:!1,spots:[...e],dropped:[]};let[o]=n.splice(a,1);i-=nu(o),r.push(o)}return{ok:!0,spots:n,dropped:r}}(t,e);return!n.ok||(this.spots=n.spots,this.write())?n:(this.spots=t,{ok:!1,spots:t,dropped:[]})}remove(e){this.spots=this.spots.filter(t=>t.id!==e),this.write()}pin(e,t){this.spots=this.spots.map(n=>n.id===e?{...n,pinned:t}:n),this.write()}write(){if(!this.storage)return!0;try{return this.storage.setItem(ru,eu(this.spots)),!0}catch{return!1}}},ou=class{divisor=1;refreshMs=1e3/60;count=0;intervals=[];pressure=0;comfort;constructor(e=.62){this.comfort=e}tick(e){if(this.intervals.length<90&&(this.intervals.push(e),this.intervals.length===90)){let e=[...this.intervals].sort((e,t)=>e-t);this.refreshMs=Math.min(1e3/30,Math.max(1,e[40])),this.divisor=Math.min(this.maxDivisor,Math.max(1,Math.round(1e3/120/this.refreshMs)))}return this.count=(this.count+1)%this.divisor,this.count===0}get maxDivisor(){return Math.max(1,Math.floor(1e3/60/this.refreshMs*1.02))}get budgetMs(){return this.refreshMs*this.divisor*.8}addSample(e,t){if(this.intervals.length<90)return;let n=n=>t*Math.sqrt(this.refreshMs*n*.8/e),r=0;n(this.divisor)<this.comfort*.85&&this.divisor<this.maxDivisor?r=1:this.divisor>1&&n(this.divisor-1)>this.comfort*1.25&&(r=-1),this.pressure=r===0?0:Math.sign(this.pressure)===r?this.pressure+r:r,(this.pressure>60||this.pressure<-480)&&(this.divisor+=r,this.pressure=0)}},su=.006,cu=.002,lu=.06,uu=.015,U=6,du=.5,fu=8,pu=.2,mu=.35,hu=400,gu=56,_u=18,ed=class{origin=[0,0,0];dir=[0,0,1];hit=!1;t=0;detail=0;coarse=0;done=!0;far=1;side=[];stage=0;s=0;steps=0;lastS=0;lastD=0;safe=0;bend=new Float64Array(U);jumps=0;start(e,t,n,r){this.origin=e,this.dir=t,this.far=n;let i=o(a(t,Math.abs(t[1])<.9?[0,1,0]:[1,0,0])),s=a(i,t);this.side=Array.from({length:12},(e,n)=>{let a=r+n*2*Math.PI/U,c=n<U?lu:uu;return o(P(t,P(I(i,Math.cos(a)*c),I(s,Math.sin(a)*c))))}),this.stage=0,this.s=this.steps=this.lastS=this.lastD=this.safe=this.jumps=0,this.hit=!1,this.t=this.detail=this.coarse=0,this.done=!1}shift(e){this.origin=T(this.origin,e);for(let t of[`far`,`s`,`lastS`,`lastD`,`safe`,`t`])this[t]*=e.factor}ring(e){let{bend:t,jumps:n}=this;if(this.jumps=0,n){let e=0,t=0;for(let r=0;r<U;r++){let i=n>>r&1;e+=i,i&&!(n>>(r+1)%U&1)&&t++}return t>1||e>=5?1:pu}let r=0,i=0,a=0,o=0;for(let e=0;e<U;e++){let n=t[e],s=e*4*Math.PI/U;r+=n/U,i+=n*Math.cos(s)/3,a+=n*Math.sin(s)/3,o+=(e%2?-n:n)/U}return Math.min(1,(Math.abs(r)+Math.hypot(i,a)+Math.abs(o))/(du*e))}work(e,t,n){let r=0;for(;r<n&&!this.done;){let{stage:n,origin:i,s:a}=this,o=n===0?this.dir:this.side[n-1],s=e.distance([i[0]+o[0]*a,i[1]+o[1]*a,i[2]+o[2]*a],t);r++;let l=null;if(s<(n>U?cu:su)*a?l=a+c(this.lastD>s&&a>this.lastS?s*(a-this.lastS)/(this.lastD-s):s,0,3*s):a+s>this.far?l=1/0:++this.steps>=(n===0?gu:_u)&&(l=s<.05*a?a+s:1/0),l===null)n===0&&s>.096*a&&(this.safe=a),this.lastS=a,this.lastD=s,this.s=a+s;else{if(n===0)this.hit=l!==1/0,this.t=this.hit?l:Math.min(a+s,this.far),this.hit||(this.done=!0);else{let e=n>U?uu:lu,t=(n-1)%U,r=this.t*Math.sqrt(1+e*e)/l-1;this.bend[t]=r,(r<-8*e||r>fu*e)&&(this.jumps|=1<<t)}n===U?(this.coarse=this.ring(lu),this.coarse<.1&&(this.detail=this.coarse*mu,this.done=!0)):n===12&&(this.detail=this.coarse*(mu+.65*this.ring(uu)),this.done=!0),this.stage++,this.s=this.safe,this.steps=this.lastS=this.lastD=0}}return r}},td={speed:.42,accel:.8},nd={speed:.22,accel:.35},rd=.1,id=1300,ad=.12,od=.25,sd=3,cd=.15,ld=40,ud=30,dd=2,fd=12,pd=16,md=4,hd=3,gd=class{active=!1;mode=`tauchen`;calls=0;retreats=0;fractal;random;clock;goal=null;goalAge=0;way=null;omega=[0,0];roll=0;wall=[0,1,0];wallAge=1;probe=new ed;round=[];planned=[];rounds=0;wide=!1;misses=0;rich=.1;taboos=[];deepest=0;stale=0;cruise=0;cruiseFor=ud;dull=0;moved=0;movedTime=0;blockCheck=0;smooth=!1;smoothTime=0;blocks=0;refuses=!1;ask=null;serial=0;flat=0;riseTo=0;riseLeft=0;allow=0;cost=.003;spent=0;counted=0;constructor(e,t=Math.random,n=null){this.fractal=e,this.random=t,this.clock=n}start(e){this.active=!0,this.mode=`tauchen`,this.goal=this.way=null,this.taboos=[],this.deepest=e.depth,this.blocks=this.misses=this.rounds=this.allow=this.cruise=0,this.cruiseFor=ud*(1+this.random()),this.rich=.1,this.wallAge=1,this.flat=0,this.refuses=!1,this.ask=this.fractal.dive.kind===`endlos`?{point:e.pos,place:e.place,levels:0,need:pd,serial:-1}:null,this.settle(),this.restart()}stop(){this.active=!1}get turning(){return this.active||Math.hypot(this.omega[0],this.omega[1])>1e-4||Math.abs(this.roll)>1e-4}shift(e){this.goal&&={...this.goal,point:T(this.goal.point,e)},this.way&&=T(this.way,e),this.probe.done||this.probe.shift(e);for(let t of this.round)t.point=T(t.point,e);this.taboos=this.taboos.map(t=>({point:T(t.point,e),radius:t.radius*e.factor,left:t.left}))}update(e,t){let n=t.reducedMotion?nd:td;if(!this.active)return this.fade(e,n.accel);let r=this.clock?.()??0,a=this.calls,{pos:s,right:u,up:d,fwd:f}=t;if(this.wallAge+=e,this.wallAge>=1/30){let e=this.fractal.normal(s,t.place);this.calls+=4,this.wall=o(P(this.wall,I(F(e,this.wall),1-Math.exp(-this.wallAge*3)))),this.wallAge=0}this.inquire(t),this.watch(e,t),this.search(e,t);let{wall:p}=this,m=this.goal&&this.goal.worth>=cd?o(F(this.goal.point,s)):null,h,g;if(this.mode===`tauchen`){if(!m&&this.misses>1)h=I(p,-1);else{let e=this.smooth||!m&&this.rounds>1,n=this.hold(t),r=m??f,i=R(r,p),a=!m&&e?i:Math.min(0,i)*Math.max(e?1:.25,n),s=Math.max(e?this.smooth?.2:t.depth<3?-.15:.1:0,n?.3*n:-1);h=o(P(F(r,I(p,a)),I(p,s)))}let e=R(h,u),r=R(h,d),a=Math.hypot(e,r),c=Math.atan2(a,R(h,f)),_=Math.min(c*.75,1.2),v=1-.5*l(.5,2.6,c);m&&(v=Math.min(v,Math.max(.12,.9*n.speed*i(F(this.goal.point,s))/(t.scale*Math.max(c,.001)))));let y=Math.sin(_)*v/Math.max(a,1e-9);g=[e*y,r*y,Math.cos(_)*v]}else{let e=o(P(this.way?o(F(this.way,s)):p,I(p,.35)));h=m??e;let n=.5+.5*l(2,6,t.depth-this.riseTo);g=[R(e,u)*n,R(e,d)*n,R(e,f)*n]}let _=R(h,u),v=R(h,d),y=Math.hypot(_,v),b=Math.atan2(y,R(h,f)),x=Math.min(n.speed,b*1.4,Math.sqrt(2*n.accel*b)*.8),S=y>1e-9?x/y:0;this.turn(y>1e-9?_*S:x,v*S,n.accel*e);let C=c(u[1]*(1-f[1]**2)*.5,-.1,rd)*(t.reducedMotion?.5:1);return this.roll+=c(C-this.roll,-.3*e,.3*e),this.clock&&(this.spent+=this.clock()-r,this.counted+=this.calls-a,this.counted>300&&(this.cost=c(this.spent/this.counted,1e-5,1),this.spent=this.counted=0)),{move:g,roll:this.roll,boost:!1,yaw:this.omega[0]*e,pitch:this.omega[1]*e}}info(){return`${this.mode}${this.wide?` rundum`:``}${this.smooth?` glatt`:``} Ziel ${this.goal?this.goal.worth.toFixed(2):`-`} fein ${this.rich.toFixed(2)} Sperren ${this.taboos.length}`}fade(e,t){return this.turn(0,0,t*2*e),this.roll-=c(this.roll,-.6*e,.6*e),{move:[0,0,0],roll:this.roll,boost:!1,yaw:this.omega[0]*e,pitch:this.omega[1]*e}}turn(e,t,n){let r=e-this.omega[0],i=t-this.omega[1],a=Math.hypot(r,i),o=a>n?n/a:1;this.omega=[this.omega[0]+r*o,this.omega[1]+i*o]}hold(e){let{dive:t}=this.fractal,n=t.kind===`tief`?t.fair??0:0;return n>0?1-l(.75*n,1.5*n,e.scale):0}get worthwhile(){return this.goal!==null&&this.goal.worth>=cd}inquire(e){let t=this.ask,{dive:n}=this.fractal;if(!t||n.kind!==`endlos`)return;let r=n.move(t.point,t.place,1);if(this.calls++,r.place.level!==t.place.level){if(t.point=T(t.point,r),t.place=r.place,++t.levels<t.need)return;this.ask=null,t.serial===this.serial&&(this.flat=0)}else this.ask=null,this.refuses=!0,t.serial===this.serial&&this.mode===`tauchen`&&this.goal&&(this.forbid(this.goal.point,i(F(this.goal.point,e.pos))*.5,45),this.goal=null,this.restart(),this.wide=!0,++this.flat>=md&&(this.flat=0,this.retreat(e,!1)))}watch(e,t){let{dive:n}=this.fractal;this.goalAge+=e,this.rich*=Math.exp(-e/40);for(let t of this.taboos)t.left-=e;if(this.taboos.some(e=>e.left<=0)&&(this.taboos=this.taboos.filter(e=>e.left>0)),this.mode===`steigen`){this.riseLeft-=e,(this.riseLeft<=0||t.depth<=this.riseTo)&&(this.mode=`tauchen`,this.deepest=t.depth,this.way=null,this.settle(),this.restart());return}let r=this.hold(t)>.5;if(t.depth>this.deepest+.25?(this.deepest=t.depth,this.stale=0,this.blocks=Math.max(0,this.blocks-.02)):r?this.stale=0:this.stale+=e,r&&(this.cruise+=e),this.cruise>this.cruiseFor)return this.cruise=0,this.cruiseFor=ud*(1+this.random()),this.rise(t,t.depth*(.4+.3*this.random()),90);if(this.dull=this.worthwhile||this.rounds<2?0:this.dull+e,this.moved+=i(t.velocity)*t.reach*e/t.scale,this.movedTime+=e,n.kind===`tief`&&t.scale<n.minDistance*ld)return this.rise(t,t.depth*(.4+.3*this.random()),90);if(this.blockCheck+=e,n.kind===`endlos`&&this.blockCheck>.25){this.blockCheck=0;let e=t.scale<.34&&n.move(t.pos,t.place,1).place.level===t.place.level;e&&!this.smooth&&this.goal&&i(F(this.goal.point,t.pos))<8*t.scale&&(this.forbid(F(t.pos,I(this.wall,t.scale)),t.scale*40,60),this.goal=null,this.restart(),this.wide=!0),this.smooth=e,e&&(this.refuses=!0)}this.smoothTime=this.smooth?this.smoothTime+e:0;let a=!1;this.movedTime>3&&(a=this.moved<.25,this.moved=this.movedTime=0),(a||this.smoothTime>5||this.stale>24||this.dull>5)&&this.retreat(t,a)}retreat(e,t){if(this.retreats++,this.settle(),e.depth<3){t&&this.goal&&(this.forbid(this.goal.point,i(F(this.goal.point,e.pos))*.5,30),this.goal=null,this.restart()),this.wide=!0;return}this.blocks=Math.min(this.blocks+1,6);let n=1+3*this.blocks+this.random();this.fractal.dive.kind===`tief`&&(n=Math.max(n,e.depth*(.45+.2*this.random()))),this.forbid(F(e.pos,I(this.wall,e.scale)),e.scale*.6*2**n,90),this.rise(e,n,Math.max(6+3*this.blocks,n*2.5))}forbid(e,t,n){this.taboos.push({point:e,radius:t,left:n}),this.taboos.length>6&&this.taboos.shift()}rise(e,t,n){this.mode=`steigen`,this.riseTo=Math.max(e.depth-t,dd),this.riseLeft=n,this.goal=this.way=null,this.restart()}settle(){this.stale=this.dull=this.moved=this.movedTime=this.smoothTime=this.blockCheck=0,this.smooth=!1}restart(){this.round=[],this.planned=[],this.probe.done=!0,this.wide=this.mode===`steigen`,this.goalAge=0}plan(e){let{right:t,up:n,fwd:r}=e,i=this.random;if(this.planned=[],this.wide){let e=i()*6.283,t=i()*6.283,[n,r]=[Math.cos(t),Math.sin(t)];for(let t=0;t<16;t++){let i=1-2*(t+.5)/16,a=Math.sqrt(1-i*i),o=t*2.399963+e,s=[a*Math.cos(o),i,a*Math.sin(o)];this.planned.push([s[0],s[1]*n-s[2]*r,s[1]*r+s[2]*n])}}else for(let e=0;e<3;e++)for(let a=0;a<4;a++){let s=Math.tan(((a+i())/4*2-1)*.95),c=Math.tan(((e+i())/3*2-1)*.6);this.planned.push(o(P(r,P(I(t,s),I(n,c)))))}this.goal&&this.planned.push(o(F(this.goal.point,e.pos)))}search(e,t){let{probe:n}=this;this.allow=Math.min(this.allow+id*e,id*.05);let r=Math.max(2,Math.min(Math.floor(this.allow),this.clock?Math.floor(ad/this.cost):1/0));for(this.allow-=r;r>0;){if(n.done){this.planned.length===0&&(this.round.length>0&&this.decide(t),this.plan(t));let e=this.planned.shift(),r=this.goal!==null&&this.planned.length===0;this.round.push({dir:e,hit:!1,dead:!1,detail:0,point:t.pos,incumbent:r}),n.start(t.pos,e,hu*t.scale,this.random()*1.05)}let e=n.work(this.fractal,t.place,r);if(r-=e,this.calls+=e,n.done){let e=this.round[this.round.length-1];e.hit=n.hit,e.detail=n.detail,e.point=P(n.origin,I(n.dir,n.t));let{dive:r}=this.fractal;e.hit&&r.kind===`endlos`&&(e.dead=r.move(e.point,t.place,1).place.level===t.place.level,e.dead&&(this.refuses=!0),this.calls++)}}}decide(e){let t=this.round;this.round=[],this.rounds++;let{pos:n,fwd:r}=e,a=e.scale;this.rich=Math.max(.1,this.rich,...t.map(e=>e.hit&&!e.dead?e.detail:0));let s=null,c=null,l=null,u=!1,d=this.way?o(F(this.way,n)):null;for(let f of t){let p=o(F(f.point,n)),m=Math.max(i(F(f.point,n)),a*.001);if(this.mode===`steigen`&&!f.incumbent){let e=Math.log2(m/a)*.12+R(p,this.wall)*.25+(d?R(p,d)*.2:0);(!l||e>l.score)&&(l={c:f,score:e,worth:0})}if(!f.hit||(u=!0,f.dead))continue;let h=0,g=0;for(let e of t)e===f||R(e.dir,f.dir)<.9||(h+=e.hit&&!e.dead?e.detail:0,g++);let _=Math.min(1,(g?.65*f.detail+h/g*.35:f.detail)/this.rich);f.incumbent&&(_=Math.max(_,this.goal.worth*.6));let v=_-.12*Math.max(0,Math.log2(m/(2*a)))-.5*(1-R(p,r));for(let e of this.taboos){let t=i(F(f.point,e.point));t<e.radius&&(v-=.6*(1-t/e.radius))}e.place.level===0&&(v-=.5*Math.max(0,i(f.point)-hd)),f.incumbent&&(c={c:f,score:v+=od,worth:_}),(!s||v>s.score)&&(s={c:f,score:v,worth:_})}if(l&&(this.way=l.c.point),!s){this.goal=null,this.misses=u?0:this.misses+1,this.wide=!0;return}this.misses=0;let f=c&&this.goalAge<sd?c:s;f.c.incumbent||(this.goalAge=0),this.goal={point:f.c.point,worth:f.worth},this.serial++,this.refuses&&this.mode===`tauchen`&&f.worth>=cd&&(this.ask={point:f.c.point,place:e.place,levels:0,need:fd,serial:this.serial}),this.mode===`tauchen`&&(this.wide=f.worth<cd&&!this.wide)}},_d=-.10109636384562219,ef=.9562865108091415,tf=2**-60,nf=null,rf=null;function af(e){if(e===nf&&rf)return rf;let t=e[0],n=e[1],r=2**(1/e[2]),i=2*t;return nf=e,rf={K:i,Ku:i*(1+(1-n)*(r-1))/r,lam:r,lr:Math.log2(r)}}var of=(e,t)=>{let n=e-.25,r=n*n+t*t;return r*r+r*n-.25*t*t<0},sf=(e,t)=>(e+1)*(e+1)+t*t-.0625<0,cf=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function lf(e,t,n,r,i,a,o){let s=i-n,c=a-r,l=s*s+c*c,u=l>0?Math.min(1,Math.max(0,((e-n)*s+(t-r)*c)/l)):0,d=e-n-s*u,f=t-r-c*u,p=d*d+f*f;p<o.d2&&(o.d2=p,o.qx=d,o.qy=f,o.ex=s,o.ey=c,o.inner=u>0&&u<1)}function uf(e,t,n,r){if(e<=0)return{d:t,nx:0,ny:1};let i=(e-n.Ku*t)/(1+n.Ku*n.Ku);if(i<=0){let n=Math.hypot(e,t);return{d:n,nx:e/n,ny:t/n}}let a=t+n.Ku*e>0,o=function(e,t,n){let r=t.lam**e/2,i=r*t.lam,a=n>0?1-cf(2,6,2*(i-r)/n):0,o=-t.Ku*r,s=-t.Ku*i,c=-t.K*r;return[r,o,r+(.5*(r+i)-r)*a,c+(.5*(o+s)-c)*a,i,s]}(Math.min(Math.floor(Math.log2((a?i:e)*2)/n.lr),-1),n,r),s={d2:1/0,qx:0,qy:1,ex:1,ey:0,inner:!1};lf(e,t,o[0],o[1],o[2],o[3],s),lf(e,t,o[2],o[3],o[4],o[5],s);let c=1;a||t<(e>=o[2]?o[3]+(o[5]-o[3])*Math.min(1,(e-o[2])/Math.max(o[4]-o[2],1e-300)):o[1]+(o[3]-o[1])*Math.min(1,Math.max(0,(e-o[0])/Math.max(o[2]-o[0],1e-300))))&&(c=-1);let l=Math.sqrt(s.d2),u=Math.hypot(s.ex,s.ey);return s.inner&&u>0?{d:c*l,nx:-s.ey/u,ny:s.ex/u}:l>0?{d:c*l,nx:c*s.qx/l,ny:c*s.qy/l}:{d:0,nx:0,ny:1}}function df(e,t,n){let r=0,i=0,a=0,o=0,s=0,c=0;for(let l=0;l<n;l++){let n=2*(a*a-o*o+r*s-i*c);c=2*(2*a*o+r*c+i*s),s=n;let l=2*(r*a-i*o)+1;o=2*(r*o+i*a),a=l;let u=r*r-i*i+e;i=2*r*i+t,r=u}let l=r*r+i*i,u=a*a+o*o,d=.5*Math.log(l),f=Math.sqrt(l)*d/Math.sqrt(u),p=1+1/d,m=(a*r+o*i)/l*p-(s*a+c*o)/u,h=(o*r-a*i)/l*p-(c*a-s*o)/u;return[f*m,-f*h]}var ff=new Float64Array(961),pf=new Int32Array(224),mf={id:`landschaft`,name:`Mandelbrot-Landschaft`,wgsl:`// Mandelbrot-Landschaft: Die Menge ist die Hochfläche auf Höhe 0, außen fällt das Gelände in Stufen
// mit der Abstandsschätzung b ab. Dieselbe Rechnung steht in landschaft.ts, beide gemeinsam ändern.
//
// Der Shader rechnet nie die Bahn eines Punktes selbst, sondern nur ihre Abweichung von der Bahn des
// Punktes unter der Kamera (view_data, mit 64 Bit gerechnet). So reichen 32 Bit in jeder Tiefe.

// So viele Iterationen darf ein Punkt nach dem Einstieg brauchen, sonst zählt er zur Menge.
const LAND_RUN: f32 = 24.0;
// Zuschlag je Verdopplung des Verhältnisses von Entfernung zu Bildpunkt
const LAND_RISE: f32 = 3.0;
// Zweierlogarithmus des zulässigen Fehlers der Reihe in Bildpunkten, geteilt durch 3e-7
const LAND_LOOSE: f32 = 17.35;
// Farbschritt zwischen den Bändern auf der Hochfläche
const LAND_BAND: f32 = 0.04;
// Umgebungslicht insgesamt und wie stark es zum Fuß jeder Wand hin abnimmt
const LAND_AMB: f32 = 0.7;
const LAND_SHADE: f32 = 0.5;
// Höhenlinien: Abstand in Bildpunkten, Farbschritt und wie stark sie das Umgebungslicht dämpfen
const LAND_GAP: f32 = 24.0;
const LAND_LINE: f32 = 0.2;
const LAND_DARK: f32 = 0.8;

const LAND_LIP: f32 = 2.0;
const LAND_CAP: f32 = 1.0;
const LAND_GAMMA: f32 = 0.1;
const LAND_FULL: i32 = 960;
const LAND_ESC: f32 = 1e10;
// Maßstab der Ableitung, 2 hoch -60
const LAND_SIGMA: f32 = 8.673617379884035e-19;
const LAND_INV_SIGMA: f32 = 1152921504606846976.0;
// Aufbau von view_data wie in landschaft.ts
const LAND_TAB: i32 = 16;
const LAND_TAB_SIZE: i32 = 224;
const LAND_TAB_MIN: f32 = -104.0;
const LAND_REF: i32 = 72;

fn l_mul(a: vec2f, b: vec2f) -> vec2f {
  return vec2f(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

fn l_div(a: vec2f, b: vec2f) -> vec2f {
  return vec2f(a.x * b.x + a.y * b.y, a.y * b.x - a.x * b.y) / dot(b, b);
}

struct LandPoint {
  b: f32,    // Abstandsschätzung, 0 = Menge
  db: f32,   // b minus b unter der Kamera
  g: vec2f,  // Steigung von b
  inner: f32, // in Herzform und Kreis: geschätzter Abstand zum Rand von innen, sonst 0
}

// d: Lage in der Ebene relativ zur Kamera. Was näher als etwa s an der Menge liegt, zählt dazu.
fn land_point(d: vec2f, s: f32, slope: bool) -> LandPoint {
  let head = view_data[0];
  let last = i32(head.x);
  let b0 = view_data[2].w;
  let r2 = dot(d, d);
  var o: LandPoint;
  o.b = 0.0;
  o.db = -b0;
  o.g = vec2f(0.0);
  o.inner = 0.0;

  // Dicht unter der Kamera ist b glatt: Die Änderung direkt ausrechnen, das bleibt in jeder Nähe genau.
  if (head.y > 0.5 && r2 < 1e-4 * b0 * b0) {
    let t = view_data[4];
    let hd = vec2f(t.z * d.x + t.w * d.y, t.w * d.x + view_data[5].x * d.y);
    o.db = dot(t.xy, d) + 0.5 * dot(hd, d);
    o.b = b0 + o.db;
    o.g = t.xy + hd;
    return o;
  }

  // Herzform und Kreis der Periode 2, als Änderung gegenüber dem Punkt unter der Kamera
  let e = view_data[1];
  let dq = 2.0 * (e.x * d.x + e.y * d.y) + r2;
  let q0 = e.x * e.x + e.y * e.y;
  let heart = e.z + dq * (2.0 * q0 + dq) + q0 * d.x + dq * (e.x + d.x) - 0.25 * (2.0 * e.y * d.y + d.y * d.y);
  let disc = e.w + 2.0 * ((e.x + 1.25) * d.x + e.y * d.y) + r2;
  if (disc < 0.0) {
    // Multiplikator 4 (c + 1): Abstand von innen (1 - |mu|^2) / 4
    if (slope) { o.inner = -4.0 * disc; }
    return o;
  }
  if (heart < 0.0) {
    if (slope) {
      // Multiplikator 1 - s mit s = Wurzel(1 - 4c). Aus dem genauen Wert der Randgleichung gerechnet,
      // damit die Linien auch dicht am Rand und in großer Tiefe ruhig bleiben.
      let wv = -4.0 * (e.xy + d);
      let wl = max(length(wv), 1e-30);
      let sr = sqrt(max(0.5 * (wl + wv.x), 0.0));
      let si2 = max(0.5 * (wl - wv.x), 0.0);
      let rho = sqrt(wl);
      o.inner = -heart * 128.0 / (wl * (rho + 2.0 * sr / rho) * (wl + 4.0 * si2 / wl));
    }
    return o;
  }

  // Einstieg: die späteste Iteration, für die die Reihe um die Bahn der Kamera hier noch gilt
  // Die Tabelle gilt für einen Fehler von 3e-7. Wo ein Bildpunkt groß gegen die Entfernung ist, darf
  // der Fehler bis 5e-5 wachsen (ein Bruchteil des Bildpunkts), die Reihe reicht dann weiter.
  let lr2 = log2(max(r2, 1e-37));
  let lod = 0.5 * lr2 - log2(max(s, 1e-37));
  let loose = clamp(LAND_LOOSE - lod, 0.0, 7.38) * 0.6667;
  let slot = max(i32(ceil((lr2 - loose - LAND_TAB_MIN) * 2.0)) - 1, 0);
  var k = 0;
  if (slot < LAND_TAB_SIZE) { k = i32(view_data[LAND_TAB + (slot >> 2u)][slot & 3]); }
  let r0 = view_data[LAND_REF + 2 * k];
  let r1 = view_data[LAND_REF + 2 * k + 1];
  let bd = l_mul(r1.xy, d);
  let cd = l_mul(r1.zw, l_mul(d, d));
  let one = vec2f(1.0, 0.0);
  var u = l_mul(r0.zw, one + 2.0 * bd + 3.0 * cd);
  var v = l_mul(r0.zw, 2.0 * r1.xy + 6.0 * l_mul(r1.zw, d));
  var dl = l_mul(l_mul(r0.zw, one + bd + cd), d * LAND_INV_SIGMA);

  let budget = i32(min(LAND_RUN + LAND_RISE * clamp(lod, 0.0, 11.0) + 48.0 * max(lod - 11.0, 0.0), 2000.0));

  // Ableitung, ab der ein Punkt in der Menge zählt: 1 / s, höchstens was 32 Bit noch fassen
  let cut = min(LAND_SIGMA / max(s, 1e-30), 9.89e14);
  let cut2 = cut * cut;
  let stop = min(LAND_FULL, k + budget);
  var mi = k;
  var n = k;
  var z = vec2f(0.0);
  var m = 0.0;
  var out = false;
  for (var i = 0; i <= LAND_FULL; i++) {
    var zr = view_data[LAND_REF + 2 * mi].xy;
    z = zr + dl;
    m = dot(z, z);
    if (m > LAND_ESC) { out = true; break; }
    if ((m < 4.0 && dot(u, u) > cut2) || n >= stop) { break; }
    // Neu ansetzen, wo die Bahn der Kamera endet oder die Abweichung größer wäre als der Wert selbst
    if (mi >= last || m < dot(dl, dl)) {
      dl = z;
      mi = 0;
      zr = vec2f(0.0);
    }
    if (slope) { v = 2.0 * (l_mul(u, u * LAND_INV_SIGMA) + l_mul(z, v)); }
    u = 2.0 * l_mul(z, u) + vec2f(LAND_SIGMA, 0.0);
    dl = l_mul(2.0 * zr + dl, dl) + d;
    mi++;
    n++;
  }
  if (!out) { return o; }

  let ln = 0.5 * log(m);
  let w = sqrt(m) * ln / length(u);
  o.b = w * LAND_SIGMA;
  o.db = o.b - b0;
  if (slope) {
    // grad b = b * konj((z'/z)(1 + 1/ln|z|) - z''/z')
    let t = w * (l_div(u, z) * (1.0 + 1.0 / ln) - LAND_SIGMA * l_div(v, u));
    o.g = vec2f(t.x, -t.y);
  }
  return o;
}

// Nächste Stelle einer Stufe: Abstand zum Quadrat, Weg von dort zum Punkt, Richtung der Strecke
struct LandNear {
  d2: f32,
  q: vec2f,
  e: vec2f,
  inner: bool,
  below: bool,  // der Punkt liegt unter dem Tritt
}

fn land_seg(p: vec2f, a: vec2f, b: vec2f, best: ptr<function, LandNear>) {
  let e = b - a;
  let l2 = dot(e, e);
  var t = 0.0;
  if (l2 > 0.0) { t = clamp(dot(p - a, e) / l2, 0.0, 1.0); }
  let q = p - a - e * t;
  let d2 = dot(q, q);
  if (d2 < (*best).d2) {
    (*best).d2 = d2;
    (*best).q = q;
    (*best).e = e;
    (*best).inner = t > 0.0 && t < 1.0;
  }
}

// Stufe j in der Ebene (b / LIP, Höhe), alles relativ zum Punkt der Kamera: Wand von der Kante t0
// zum Knick q, Tritt von dort zur nächsten Kante t1.
fn land_far_cell(b0: f32, rel: vec2f, foot: f32) -> LandNear {
  let shape = view_data[5];
  let b1 = b0 * view_data[6].x;
  let cam = vec2f(view_data[2].y, view_data[2].x);
  let t0 = vec2f(b0, -shape.z * b0) - cam;
  let t1 = vec2f(b1, -shape.z * b1) - cam;
  // Stufen, die kleiner als ein paar Bildpunkte sind, werden zur Schräge über ihre Kanten aufgefüllt.
  let f = 1.0 - smoothstep(2.0, 6.0, LAND_LIP * (b1 - b0) / max(foot, 1e-30));
  let q = mix(vec2f(b0, -shape.y * b0) - cam, 0.5 * (t0 + t1), f);
  var best: LandNear;
  best.d2 = 1e38;
  best.q = vec2f(0.0, 1.0);
  best.e = vec2f(1.0, 0.0);
  best.inner = false;
  land_seg(rel, t0, q, &best);
  land_seg(rel, q, t1, &best);
  // Die Höhe des Profils an dieser Stelle entscheidet über innen und außen.
  var h = q.y + (t1.y - q.y) * min(1.0, (rel.x - q.x) / max(t1.x - q.x, 1e-30));
  if (rel.x < q.x) { h = t0.y + (q.y - t0.y) * clamp((rel.x - t0.x) / max(q.x - t0.x, 1e-30), 0.0, 1.0); }
  best.below = rel.y < h;
  return best;
}

// Dasselbe für die drei Stufen um die Kamera. Ihre Lage zur Kamera hat die CPU mit 64 Bit zerlegt in
// Abstand quer zur Strecke und Weg längs davon. So bleibt der Abstand auch dann genau, wenn die Kamera
// viel näher an der Fläche steht, als 32 Bit eine Ecke der Stufe auflösen.
fn land_near_cell(i: i32, rel: vec2f) -> LandNear {
  let r = view_data[8 + 2 * i];
  let t = view_data[9 + 2 * i];
  // Wand: senkrecht, von der Kante nach unten
  let wn = r.x + rel.x;
  let wa = r.y - rel.y;
  let wb = r.z - rel.y;
  let wo = select(max(wb, 0.0), wa, wa < 0.0);
  // Tritt
  let tau = t.xy;
  let up = vec2f(-tau.y, tau.x);
  let along = dot(rel, tau);
  let tn = r.w + dot(rel, up);
  let ta = t.z + along;
  let tb = t.w + along;
  let to = select(max(tb, 0.0), ta, ta < 0.0);
  var best: LandNear;
  best.below = tn < 0.0;
  if (wn * wn + wo * wo < tn * tn + to * to) {
    best.d2 = wn * wn + wo * wo;
    best.q = vec2f(wn, -wo);
    best.e = vec2f(0.0, -1.0);
    best.inner = wo == 0.0;
  } else {
    best.d2 = tn * tn + to * to;
    best.q = up * tn + tau * to;
    best.e = tau;
    best.inner = to == 0.0;
  }
  return best;
}

// Abstand zum Profil mit Vorzeichen, außen positiv, dazu die Richtung vom Profil weg.
// ry: Höhe relativ zur Kamera
fn land_profile(pt: LandPoint, ry: f32, foot: f32) -> vec3f {
  let y = view_data[2].x + ry;
  if (pt.b <= 0.0) { return vec3f(y, 0.0, 1.0); }
  let shape = view_data[5];
  let gap = view_data[2].z;
  var db = min(pt.db, gap);
  if (gap <= 0.0) { db = min(pt.db - gap, 0.0); }
  let beta = min(pt.b, LAND_CAP) / LAND_LIP;
  let rel = vec2f(db / LAND_LIP, ry);
  let bf = (beta - shape.z * y) / (1.0 + shape.z * shape.z);
  if (bf <= 0.0) {
    // Näher an der Kante der Hochfläche als an jeder Stufe
    let l = length(vec2f(beta, y));
    return vec3f(l, beta / l, y / l);
  }
  // Über der Linie durch die Stufenkanten liegt die nächste Stelle immer in der Stufe unter dem Lot auf
  // diese Linie, darunter in der Stufe, in der der Punkt selbst steht.
  let above = y + shape.z * beta > 0.0;
  let j = min(i32(floor(log2(select(beta, bf, above) * LAND_LIP) / shape.w)), -1);
  let b0 = exp2(f32(j) * shape.w) / LAND_LIP;
  let i = j - i32(view_data[0].z) + 1;
  var best: LandNear;
  if (i >= 0 && i <= 2 && LAND_LIP * b0 * (view_data[6].x - 1.0) > 6.0 * foot) {
    best = land_near_cell(i, rel);
  } else {
    best = land_far_cell(b0, rel, foot);
  }
  let side = select(1.0, -1.0, !above && best.below);
  let dist = sqrt(best.d2);
  let l = length(best.e);
  if (best.inner && l > 0.0) { return vec3f(side * dist, -best.e.y / l, best.e.x / l); }
  if (dist > 0.0) { return vec3f(side * dist, side * best.q / dist); }
  return vec3f(0.0, 0.0, 1.0);
}

fn fractal_de(p: vec3f, foot: f32) -> f32 {
  let y = view_data[2].x + p.y;
  let pt = land_point(p.xz, max(foot, LAND_GAMMA * max(y, 0.0)), false);
  return land_profile(pt, p.y, foot).x;
}

// Höhenlinien, nur Farbe: Anteil 0 bis 1, mit dem der Punkt auf einer Linie liegt. Die Linien liegen auf
// festen Bruchteilen der Stufenhöhe, ganze Zahlen am Fuß jeder Wand. Je näher die Kamera kommt, desto
// feinere Hälften blenden ein, so stehen die Linien im Bild immer etwa gleich dicht. Eine glatte Wand
// bleibt damit auch aus nächster Nähe keine leere Fläche.
// ry: Höhe der Stelle auf der Fläche relativ zur Kamera, v: Blickrichtung
fn land_lines(ry: f32, v: vec3f, n: vec3f, foot: f32) -> f32 {
  let ycam = view_data[2].x;
  let y = ycam + ry;
  let steep = sqrt(max(1.0 - n.y * n.y, 0.0));
  if (y >= 0.0 || steep < 0.02) { return 0.0; }
  let lr = view_data[5].w;
  // Richtung des Gefälles auf der Fläche. Blickt man flach an ihr entlang, rücken die Linien im Bild zusammen.
  let down = (vec3f(0.0, 1.0, 0.0) - n * n.y) / steep;
  let along = dot(down, v);
  let across = sqrt(max(1.0 - along * along, 1e-4));
  // So viele Linien der gröbsten Ordnung liegen in einem Bildpunkt.
  let rate = foot * steep / (-y * lr * 0.6931472 * across);
  let level = min(-log2(LAND_GAP * max(rate, 1e-30)), 36.0);
  if (level <= -1.0) { return 0.0; }
  let m = floor(max(level, 0.0));
  let scale = exp2(m);
  var ph: f32;
  if (ycam < 0.0 && abs(ry) < -0.5 * ycam) {
    // Dicht an der Kamera: nur der Unterschied zur Höhe der Kamera. Deren Anteil hat die CPU mit 64 Bit
    // gerechnet und in Stücken zu 20 Bit übergeben, so bleibt er in jeder Ordnung genau.
    let x = ry / ycam;
    var l = log(1.0 + x);
    if (abs(x) < 0.01) { l = x * (1.0 - x * (0.5 - x / 3.0)); }
    let c = view_data[14];
    ph = fract(fract(c.x * exp2(m - 20.0)) + fract(c.y * exp2(m - 40.0)) + c.z * exp2(m - 40.0) + l / (0.6931472 * lr) * scale);
  } else {
    ph = fract(log2(-y * LAND_LIP / view_data[5].y) / lr * scale);
  }
  // Bildpunkte bis zur nächsten Linie dieser Ordnung und bis zur nächsten der feineren dazwischen
  let gap = 1.0 / (scale * rate);
  let whole = min(ph, 1.0 - ph) * gap;
  let half = abs(ph - 0.5) * gap;
  let fine = clamp(level - m, 0.0, 1.0);
  let line = max(1.0 - smoothstep(0.4, 1.4, whole), fine * (1.0 - smoothstep(0.4, 1.4, half)));
  return line * clamp(level + 1.0, 0.0, 1.0) * smoothstep(0.02, 0.06, steep);
}

fn fractal_surface(p: vec3f, foot: f32) -> Surface {
  let y = view_data[2].x + p.y;
  let pt = land_point(p.xz, max(foot, LAND_GAMMA * max(y, 0.0)), true);
  let r = land_profile(pt, p.y, foot);
  var n = vec3f(0.0, r.z, 0.0);
  if (pt.b > 0.0 && pt.b < LAND_CAP) { n = vec3f(r.y * pt.g.x / LAND_LIP, r.z, r.y * pt.g.y / LAND_LIP); }
  let l = length(n);
  var s: Surface;
  s.normal = select(vec3f(0.0, 1.0, 0.0), n / l, l > 0.0 && l < 1e30);

  // Farbe: je Stufe ein Ton. Wo die Stufen kleiner als die Bildpunkte werden, läuft sie gleichmäßig durch.
  var key = 0.37;
  var cav = LAND_AMB;
  if (pt.inner > 0.0) {
    // Auf der Hochfläche Höhenlinien des Abstands zum Rand, im selben Verhältnis wie die Stufen außen.
    // Sie sind nur Farbe. Werden die Bänder schmaler als ein paar Bildpunkte, verlaufen sie von selbst.
    let lr = view_data[5].w;
    let lq = log2(pt.inner) / lr;
    let j = floor(lq);
    let fr = lq - j;
    let edge = pt.inner * min(1.0 - exp2(-fr * lr), exp2((1.0 - fr) * lr) - 1.0) / max(foot, 1e-30);
    key += LAND_BAND * (2.0 * fract(0.5 * j + 0.25) - 0.5) * 2.0 * clamp(edge - 0.25, 0.0, 1.0);
  }
  if (pt.b > 0.0) {
    let lr = view_data[5].w;
    let bk = min(max(pt.b, 6.0 * foot), 0.9999 * LAND_CAP);
    let lb = log2(bk) / lr;
    let j = floor(lb);
    let f = 1.0 - smoothstep(2.0, 6.0, exp2(j * lr) * (view_data[6].x - 1.0) / max(foot, 1e-30));
    key = 0.25 * lr * (j + 0.5 + (lb - j - 0.5) * mix(0.3, 1.0, f));
    // Zum Fuß der Wand hin wird jede Stufe dunkler. Das setzt die helle Kante gegen die Wand darunter ab.
    let fr = 1.0 - (lb - j);
    cav *= 1.0 - LAND_SHADE * fr * fr * (1.0 - f);
    // Der Strahl hält kurz vor der Fläche an, bei flachem Blick ein gutes Stück davor. Die Linien gelten
    // an der Stelle, an der er die Fläche wirklich trifft, sonst fransen sie aus.
    let v = normalize(p);
    var reach = 0.0;
    if (l > 1e-6 && l < 1e30) { reach = clamp(r.x / l / max(-dot(v, s.normal), 0.05), 0.0, 16.0 * foot); }
    let line = land_lines(p.y + v.y * reach, v, s.normal, foot);
    key += LAND_LINE * line;
    cav *= 1.0 - LAND_DARK * line;
  }
  let w = (cav - 0.2) / 1.3;
  s.trap = vec4f(0.0, (key - 1.15 * w) / 0.35, 0.0, w);
  return s;
}
`,params:[{id:`steilheit`,name:`Steilheit`,min:.3,max:3,step:.01,value:1,unit:``,nice:[.6,2]},{id:`stufen`,name:`Stufen`,min:0,max:1,step:.01,value:.6,unit:``,nice:[0,1]},{id:`stufenzahl`,name:`Stufenzahl`,min:.5,max:3,step:.01,value:1.5,unit:``,nice:[.7,2.5]}],constants:()=>({}),distance:function(e,{shape:t},n=0){let r=e[1],i=function(e,t,n){if(of(e,t)||sf(e,t))return 0;let r=e,i=t,a=1,o=0,s=n*n;for(let n=1;;n++){let c=r*r+i*i,l=a*a+o*o;if(c>1e10)return .5*Math.sqrt(c)*Math.log(c)/Math.sqrt(l);if(c<4&&(l*s>1||l>13e65)||n>=960)return 0;let u=2*(r*a-i*o)+1;o=2*(r*o+i*a),a=u;let d=r*r-i*i+e;i=2*r*i+t,r=d}}(_d+e[0],ef+e[2],Math.max(n,.1*Math.max(r,0)));return uf(Math.min(i,1)/2,r,af(t),n).d},normal:function(e,{shape:t}){let n=e[1],r=function(e,t,n){let r={b:0,gx:0,gy:0};if(of(e,t)||sf(e,t))return r;let i=e,a=t,o=1,s=0,c=0,l=0,u=n*n;for(let n=1;;n++){let d=i*i+a*a,f=o*o+s*s;if(d>1e10){let e=.5*Math.log(d),t=Math.sqrt(d)*e/Math.sqrt(f),n=1+1/e,r=(o*i+s*a)/d*n-(c*o+l*s)/f,u=(s*i-o*a)/d*n-(l*o-c*s)/f;return{b:t,gx:t*r,gy:-t*u}}if(d<4&&(f*u>1||f>13e65)||n>=960)return r;let p=2*(o*o-s*s+i*c-a*l);l=2*(2*o*s+i*l+a*c),c=p;let m=2*(i*o-a*s)+1;s=2*(i*s+a*o),o=m;let h=i*i-a*a+e;a=2*i*a+t,i=h}}(_d+e[0],ef+e[2],.1*Math.max(n,0)),i=r.b>=1,a=uf(Math.min(r.b,1)/2,n,af(t),0);return i?[0,a.ny<0?-1:1,0]:o([a.nx*r.gx/2,a.ny+1e-300,a.nx*r.gy/2])},local:function(e,{shape:t},n,r){r.fill(0,0,S);let i=_d+e[0],a=ef+e[2],o=af(t),s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=960,b=!1;for(let e=0;e<=960;e++){let t=(72+2*e)*4,n=l*l+u*u,o=Math.sqrt(n),x=Math.hypot(h,g),S=Math.hypot(_,v),C=Math.min(x>0?Math.cbrt(3e-7*o/x):1/0,S>0?Math.sqrt(Math.sqrt(3e-7*o/S)):1/0),w=0,T=0,E=0,D=0;if(n>0&&(w=(d*l+f*u)/n,T=(f*l-d*u)/n,E=(p*l+m*u)/n,D=(m*l-p*u)/n),Math.max(Math.abs(w),Math.abs(T),Math.abs(E),Math.abs(D),o*tf)<1e36&&C>=0||(C=0,w=T=E=D=0),ff[e]=Math.min(C*C,1e300),r[t]=s,r[t+1]=c,r[t+2]=Math.min(Math.max(l*tf,-3e38),3e38),r[t+3]=Math.min(Math.max(u*tf,-3e38),3e38),r[t+4]=w,r[t+5]=T,r[t+6]=E,r[t+7]=D,s*s+c*c>1e10){y=e,b=!0;break}if(e===960)break;let O=2*(s*_-c*v+l*h-u*g+d*p-f*m),k=2*(s*v+c*_+l*g+u*h+d*m+f*p),ee=2*(s*h-c*g+l*p-u*m)+d*d-f*f,te=2*(s*g+c*h+l*m+u*p)+2*d*f,ne=2*(s*p-c*m+l*d-u*f),re=2*(s*m+c*p+l*f+u*d),ie=2*(s*d-c*f)+l*l-u*u,ae=2*(s*f+c*d)+2*l*u,oe=2*(s*l-c*u)+1,se=2*(s*u+c*l),ce=s*s-c*c+i;c=2*s*c+a,s=ce,l=oe,u=se,d=ie,f=ae,p=ne,m=re,h=ee,g=te,_=O,v=k}pf.fill(0);for(let e=0;e<=y;e++){let t=ff[e];if(!(t>0))continue;let n=Math.min(223,Math.floor((Math.log2(t)- -104)*2)-1);n>=0&&(pf[n]=Math.max(pf[n],e))}for(let e=222;e>=0;e--)pf[e]=Math.max(pf[e],pf[e+1]);for(let e=0;e<224;e++)r[64+e]=pf[e];let x=0;if(b){let e=s*s+c*c,t=l*l+u*u,n=.5*Math.log(e);x=Math.sqrt(e)*n/Math.sqrt(t);let o=df(i,a,y),d=1e-4*Math.min(x,1),f=df(i+d,a,y),p=df(i-d,a,y),m=df(i,a+d,y),h=df(i,a-d,y);r.set([(l*s+u*c)/e,(u*s-l*c)/e,n,x],12),r.set([o[0],o[1],(f[0]-p[0])/(2*d),(f[1]-p[1]+m[0]-h[0])/(4*d)],16),r[20]=(m[1]-h[1])/(2*d)}let C=i-.25,w=C*C+a*a,T=Math.min(x,1)/2,E=x>0?Math.min(Math.floor(Math.log2(T*2)/o.lr),-1):-1e9;if(r.set([y,+!!b,E,0],0),r.set([C,a,w*w+w*C-.25*a*a,(i+1)*(i+1)+a*a-.0625],4),r.set([e[1],T,1-x,x],8),r.set([o.K,o.Ku,o.lr],21),r[24]=o.lam,e[1]<0){let t=Math.log2(-e[1]*2/o.K)/o.lr,n=(t-Math.floor(t))*1048576,i=(n-Math.floor(n))*1048576;r.set([Math.floor(n),Math.floor(i),i-Math.floor(i)],56)}if(x>0){let t=e[1];for(let e=0;e<3&&E-1+e<=-1;e++){let n=o.lam**(E-1+e)/2,i=n*o.lam,a=-o.K*n,s=i-n,c=-o.Ku*i-a,l=Math.hypot(s,c),u=s/l,d=c/l,f=T-n,p=t-a;r.set([f,-o.Ku*n-t,a-t,p*u-f*d],(8+2*e)*4),r.set([u,d,f*u+p*d,(T-i)*u+(t+o.Ku*i)*d],(9+2*e)*4)}}},start:{pos:[.15,.375,.63],target:[0,0,0]},track:{dir:[.2,.5,.84],far:1.7,near:.0017},dive:{kind:`tief`,minDistance:1e-11},maxDistance:12,hit:.7,defaults:{palette:`klassisch`,density:1,offset:0}},hf=Math.PI/180,gf=class{z;j=[[1,0,0],[0,1,0],[0,0,1]];dr=1;c;n;turn;tilt;constructor(e,t){this.c=e,this.n=t[0],this.turn=t[1]*hf,this.tilt=t[2]*hf,this.z=[e[0],e[1],e[2]]}get m(){return this.z[0]**2+this.z[1]**2+this.z[2]**2}get rho(){return Math.max(Math.hypot(this.z[0],this.z[2]),1e-18)}step(){let{n:e,c:t,tilt:n}=this,[r,i,a]=this.z,o=this.rho,s=Math.sqrt(this.m),c=s**(e-1),l=Math.atan2(o,i),u=Math.atan2(r,a)*e+this.turn,d=c*s*Math.cos(l*e+n),f=c*s*Math.sin(l*e+n),p=e*c*Math.cos(l*(e-1)+n),m=e*c*Math.sin(l*(e-1)+n),h=Math.cos(u),g=Math.sin(u);this.dr=e*c*Math.sqrt(Math.max(1,Math.abs(Math.sin(l*e+n))*s/o))*this.dr+1,this.j=this.j.map((t,n)=>{let i=(r*t[0]+a*t[2])/o,s=(t[0]*a-t[2]*r)/(o*o)*e,c=p*t[1]-m*i,l=p*i+m*t[1],u=[l*g+f*h*s,c,l*h-f*g*s];return u[n]+=1,u}),this.z=[f*g+t[0],d+t[1],f*h+t[2]]}},_f={id:`mandelbulb`,name:`Mandelbulb`,wgsl:`// Mandelbulb. shape: Potenz, Drehung, Neigung. Drehung und Neigung drehen den Punkt nach jedem
// Potenzieren um einen festen Winkel. Für die Potenz 8 gibt es eine Fassung ohne
// Winkelfunktionen: dreimaliges komplexes Quadrieren statt acos, atan und pow.
//
// Tiefe: 32-Bit-Zahlen lösen rund um 1 nur etwa 1e-7 auf. Deshalb liefert die CPU die Bahn der
// Kamera (Referenz) mit 64 Bit. Ein Punkt p nahe der Kamera startet bei der letzten Iteration,
// bis zu der z = Referenz + Ableitung * p gilt. Danach wird die Abweichung exakt weitergerechnet,
// und sobald sie groß genug ist, geht es mit gewöhnlichen Zahlen weiter.
override POWER_8: bool = true;
override TURNED: bool = false;
const BULB_ITERATIONS: i32 = 40;
const REF_STRIDE: i32 = 5;
// Farbzeichnung: Jede Iteration trägt ein eigenes Muster bei, sobald es aus dieser Entfernung
// größer ist als ein paar Bildpunkte. So hat jede Tiefe Farbmuster in sichtbarer Größe, statt
// dass eine frühe Iteration ganze Wände einfärbt. Der Winkel ist fest und hängt nicht an der
// internen Auflösung, sonst pumpten die Farben mit dem Regler.
const TINT: f32 = 0.3;
const TINT_ANGLE: f32 = 0.0008;

fn c_sqr(a: vec2f) -> vec2f { return vec2f(a.x * a.x - a.y * a.y, 2.0 * a.x * a.y); }
fn c_mul(a: vec2f, b: vec2f) -> vec2f { return vec2f(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x); }

fn ref_at(k: i32, part: i32) -> vec4f { return view_data[1 + k * REF_STRIDE + part]; }

// Feste Drehungen: um die Achse (Azimut) und gegen die Achse (Polwinkel)
fn turned(b: vec2f) -> vec2f {
  if (TURNED) { return c_mul(b, view_data[1 + BULB_ITERATIONS * REF_STRIDE].xy); }
  return b;
}
fn tilted(a: vec2f) -> vec2f {
  if (TURNED) { return c_mul(a, view_data[1 + BULB_ITERATIONS * REF_STRIDE].zw); }
  return a;
}

fn c_pow(a: vec2f, n: f32) -> vec2f {
  let r = pow(length(a), n);
  let t = atan2(a.y, a.x) * n;
  return r * vec2f(cos(t), sin(t));
}

// (a + d)^n - a^n ohne Auslöschung, an = a^n
fn pow_delta(a: vec2f, an: vec2f, d: vec2f, n: f32) -> vec2f {
  let x = c_mul(d, vec2f(a.x, -a.y)) / max(dot(a, a), 1e-36);
  if (dot(x, x) > 1e-4) { return c_pow(a + d, n) - an; }
  // Binomische Reihe für (1 + x)^n - 1
  let s = vec2f(1.0, 0.0) + c_mul(x, vec2f((n - 3.0) / 4.0, 0.0));
  let t = vec2f(1.0, 0.0) + c_mul(x, s) * ((n - 2.0) / 3.0);
  let u = vec2f(1.0, 0.0) + c_mul(x, t) * ((n - 1.0) / 2.0);
  return c_mul(an, c_mul(x, u) * n);
}

// Letzte Iteration, die für diesen Abstand von der Kamera übersprungen werden darf
fn ref_start(p: vec3f) -> i32 {
  let r = length(p);
  var k = i32(view_data[0].x) - 1;
  while (k > 0 && r > ref_at(k, 0).w) { k--; }
  return k;
}

struct Delta {
  z: vec3f,  // neue Abweichung, noch ohne den Startpunkt
  ay: f32,   // |Imaginärteil| der achten Potenz, für die Ableitung
}

// f(ref + d) - f(ref) ohne Auslöschung
fn bulb_delta(z: vec3f, d: vec3f) -> Delta {
  let rho0 = max(length(z.xz), 1e-18);
  let s = z.xz + d.xz;
  let rho = max(length(s), 1e-18);
  let drho = dot(d.xz, z.xz + s) / (rho + rho0);
  var a = vec2f(z.y, rho0);
  var da = vec2f(d.y, drho);
  var b = z.zx / rho0;
  var db = (d.zx * rho0 - z.zx * drho) / (rho0 * rho);
  if (POWER_8) {
    for (var i = 0; i < 3; i++) {
      da = c_mul(da, 2.0 * a + da);
      a = c_sqr(a);
      db = c_mul(db, 2.0 * b + db);
      b = c_sqr(b);
    }
  } else {
    let n = frame.shape.x;
    let an = c_pow(a, n);
    let bn = c_pow(b, n);
    da = pow_delta(a, an, da, n);
    db = pow_delta(b, bn, db, n);
    a = an;
    b = bn;
  }
  a = tilted(a);
  da = tilted(da);
  b = turned(b);
  db = turned(db);
  var o: Delta;
  o.z = vec3f(da.y * (b.y + db.y) + a.y * db.y, da.x, da.y * (b.x + db.x) + a.y * db.x);
  o.ay = abs(a.y + da.y);
  return o;
}

// r^(n-1) aus m = r^2
fn bulb_r7(m: f32, n: f32) -> f32 {
  if (POWER_8) { return m * m * m * sqrt(m); }
  return pow(m, (n - 1.0) * 0.5);
}

// Die übliche Schätzung n * r^(n-1) für die Ableitung ist an den Polachsen zu klein: Dort
// dreht der Azimut schneller. Ohne die Korrektur springen Strahlen durch dünne Wände.
// Das geometrische Mittel aus beiden Schranken war im Test verletzungsfrei.
fn fractal_de(p: vec3f, foot: f32) -> f32 {
  let c = frame.origin_hi + p;
  var k = ref_start(p);
  let head = ref_at(k, 0).xyz;
  var d = p;
  var dr = 1.0;
  if (k > 0) {
    let jx = ref_at(k, 1);
    d = jx.xyz * p.x + ref_at(k, 2).xyz * p.y + ref_at(k, 3).xyz * p.z;
    dr = jx.w;
  }
  var z = head + d;
  var m = dot(z, z);
  let n = select(frame.shape.x, 8.0, POWER_8);
  let last = i32(view_data[0].x) - 1;
  for (var i = 0; i < BULB_ITERATIONS; i++) {
    if (k >= last || dot(d, d) > 1e-7 || m > 256.0 || (m < 4.0 && dr * foot > 1.5)) { break; }
    let rho = max(length(z.xz), 1e-18);
    let r7 = bulb_r7(m, n);
    let next = bulb_delta(ref_at(k, 0).xyz, d);
    dr = n * sqrt(r7 * max(r7, next.ay / rho)) * dr + 1.0;
    d = next.z + p;
    k++;
    z = ref_at(k, 0).xyz + d;
    m = dot(z, z);
  }
  for (var i = 0; i < BULB_ITERATIONS; i++) {
    // Noch nicht entkommen, aber die Ableitung ist schon so groß, dass alles Weitere
    // kleiner als foot wäre. Eine feste Iterationszahl je Entfernung reicht dafür nicht:
    // An glatten Stellen wächst die Ableitung langsamer, dort entstünden Löcher.
    if (m > 256.0 || (m < 4.0 && dr * foot > 1.5)) { break; }
    let rho = max(length(z.xz), 1e-18);
    var a = vec2f(z.y, rho);
    var b = z.zx / rho;
    if (POWER_8) {
      a = c_sqr(c_sqr(c_sqr(a)));
      b = c_sqr(c_sqr(c_sqr(b)));
    } else {
      a = c_pow(a, n);
      b = c_pow(b, n);
    }
    a = tilted(a);
    b = turned(b);
    let r7 = bulb_r7(m, n);
    dr = n * sqrt(r7 * max(r7, abs(a.y) / rho)) * dr + 1.0;
    z = vec3f(a.y * b.y, a.x, a.y * b.x) + c;
    m = dot(z, z);
  }
  return 0.25 * log(max(m, 1e-20)) * sqrt(m) / dr;
}

// Normale aus der mitgeführten Ableitung statt aus Differenzen: Sie bleibt auch dann
// rauschfrei, wenn ein Pixel kleiner ist als die Auflösung von 32-Bit-Zahlen.
fn fractal_surface(p: vec3f, foot: f32) -> Surface {
  let c = frame.origin_hi + p;
  let n = select(frame.shape.x, 8.0, POWER_8);
  let last = i32(view_data[0].x) - 1;
  var k = ref_start(p);
  var jx = ref_at(k, 1).xyz;
  var jy = ref_at(k, 2).xyz;
  var jz = ref_at(k, 3).xyz;
  var d = jx * p.x + jy * p.y + jz * p.z;
  var near_ref = true;
  var z = ref_at(k, 0).xyz + d;
  var m = dot(z, z);
  var trap = min(vec4f(ref_at(k, 4).xyz, ref_at(k, 2).w), vec4f(abs(z), m));
  var tint = ref_at(k, 4).w;
  let tint_foot = length(p) * TINT_ANGLE;
  for (var i = 0; i < BULB_ITERATIONS; i++) {
    let grow = max(dot(jx, jx), max(dot(jy, jy), dot(jz, jz)));
    if (m > 256.0 || (m < 4.0 && grow * foot * foot > 6.0)) { break; }
    tint += (1.0 - smoothstep(0.004, 0.25, grow * tint_foot * tint_foot)) * (1.0 - smoothstep(1.4, 6.0, m)) * z.y * inverseSqrt(max(m, 1e-12));
    let rho = max(length(z.xz), 1e-18);
    var a7: vec2f; // (y + i rho)^(n-1)
    var b8: vec2f; // Einheitsvektor mit n-fachem Winkel
    if (POWER_8) {
      let a1 = vec2f(z.y, rho);
      let a2 = c_sqr(a1);
      a7 = c_mul(c_mul(c_sqr(a2), a2), a1);
      b8 = c_sqr(c_sqr(c_sqr(z.zx / rho)));
    } else {
      let th = atan2(rho, z.y) * (n - 1.0);
      a7 = pow(sqrt(m), n - 1.0) * vec2f(cos(th), sin(th));
      let ph = atan2(z.x, z.z) * n;
      b8 = vec2f(cos(ph), sin(ph));
    }
    a7 = tilted(a7);
    b8 = turned(b8);
    let a8 = c_mul(a7, vec2f(z.y, rho));
    let ir = 1.0 / rho;
    jx = bulb_tangent(z, jx, ir, a7 * n, a8, b8, n) + vec3f(1.0, 0.0, 0.0);
    jy = bulb_tangent(z, jy, ir, a7 * n, a8, b8, n) + vec3f(0.0, 1.0, 0.0);
    jz = bulb_tangent(z, jz, ir, a7 * n, a8, b8, n) + vec3f(0.0, 0.0, 1.0);
    near_ref = near_ref && k < last && dot(d, d) <= 1e-7;
    if (near_ref) {
      d = bulb_delta(ref_at(k, 0).xyz, d).z + p;
      k++;
      z = ref_at(k, 0).xyz + d;
    } else {
      z = vec3f(a8.y * b8.y, a8.x, a8.y * b8.x) + c;
    }
    m = dot(z, z);
    trap = min(trap, vec4f(abs(z), m));
  }
  let g = vec3f(dot(jx, z), dot(jy, z), dot(jz, z));
  var s: Surface;
  s.normal = normalize(g / max(max(abs(g.x), max(abs(g.y), abs(g.z))), 1e-30));
  s.trap = vec4f(trap.x, trap.y + TINT * tint, trap.z, sqrt(trap.w));
  return s;
}

// Ableitung der Potenzabbildung in Richtung v
fn bulb_tangent(z: vec3f, v: vec3f, ir: f32, da: vec2f, a: vec2f, b: vec2f, n: f32) -> vec3f {
  let drho = (z.x * v.x + z.z * v.z) * ir;
  let dphi = (v.x * z.z - v.z * z.x) * ir * ir * n;
  let ta = c_mul(da, vec2f(v.y, drho));
  let tb = vec2f(-b.y, b.x) * dphi;
  return vec3f(ta.y * b.y + a.y * tb.y, ta.x, ta.y * b.x + a.y * tb.x);
}
`,params:[{id:`potenz`,name:`Potenz`,min:3,max:14,step:.01,value:8,unit:``,nice:[4,11]},{id:`drehung`,name:`Drehung`,min:-180,max:180,step:1,value:0,unit:`°`,nice:[-180,180]},{id:`neigung`,name:`Neigung`,min:-90,max:90,step:1,value:0,unit:`°`,nice:[-60,60]}],constants:e=>({POWER_8:+(e[0]===8),TURNED:e[1]||e[2]?1:0,CONE_SAFE:Number.isInteger(e[0])&&!e[2]?1:0}),distance:function(e,{shape:t},n=0){let r=t[0],i=t[1]*hf,a=t[2]*hf,[o,s,c]=e,l=1,u=o*o+s*s+c*c;for(let t=0;t<40&&!(u>256||u<4&&l*n>1.5);t++){let t=Math.sqrt(u),n=Math.max(Math.hypot(o,c),1e-18),d=t**(r-1),f=Math.atan2(n,s)*r+a;l=r*d*Math.sqrt(Math.max(1,Math.abs(Math.sin(f))*t/n))*l+1;let p=Math.atan2(o,c)*r+i,m=d*t;o=m*Math.sin(f)*Math.sin(p)+e[0],s=m*Math.cos(f)+e[1],c=m*Math.sin(f)*Math.cos(p)+e[2],u=o*o+s*s+c*c}return .25*Math.log(Math.max(u,1e-20))*Math.sqrt(u)/l},normal:function(e,{shape:t}){let n=new gf(e,t);for(let e=0;e<40&&n.m<=256;e++)n.step();let r=n.j.map(e=>e[0]*n.z[0]+e[1]*n.z[1]+e[2]*n.z[2]),i=Math.max(...r.map(Math.abs),1e-300);return o([r[0]/i,r[1]/i,r[2]/i])},local:function(e,{shape:t},n,r){let i=new gf(e,t),a=[1/0,1/0,1/0,1/0],o=1e9,s=0,c=0;for(let e=0;e<40;e++){let[t,n,l]=i.z,u=i.m;if(a[0]=Math.min(a[0],Math.abs(t)),a[1]=Math.min(a[1],Math.abs(n)),a[2]=Math.min(a[2],Math.abs(l)),a[3]=Math.min(a[3],u),r.set([t,n,l,o,...i.j[0],i.dr,...i.j[1],a[3],...i.j[2],0,a[0],a[1],a[2],s],4+e*5*4),c=e+1,u>4)break;let d=Math.min(Math.max((u-1.4)/4.6,0),1);s+=(1-d*d*(3-2*d))*n/Math.sqrt(Math.max(u,1e-12));let f=Math.sqrt(i.j.reduce((e,t)=>e+t[0]**2+t[1]**2+t[2]**2,0));o=Math.min(o,1e-4*i.rho/f),i.step()}let l=t[1]*hf,u=t[2]*hf;r.set([c,0,0,0]),r.set([Math.cos(l),Math.sin(l),Math.cos(u),Math.sin(u)],804)},start:{pos:[1.5,.9,1.9],target:[0,0,0]},track:{dir:[.5,-.1,.86],far:1.7,near:.0017},dive:{kind:`tief`,minDistance:4e-10,fair:4e-4},maxDistance:12,hit:.35,defaults:{palette:`polarlicht`,density:1,offset:.65}},ep=12,tp=10,np=3**tp,rp=Array.from({length:13},(e,t)=>3**t),ip=3**9,ap=1e8,op=(e,t)=>(e%t+t)%t,sp=(e,t,n)=>Math.max(Math.min(e,t),Math.min(Math.max(e,t),n)),cp=e=>e*.1459%1;function lp([e=1/3,t=0,n=0]){let r=[0,1,2].map(r=>{let i=Math.min(.62,e*(r===1?1.7**t:1)),a=(1-i)/2,o=.5+(r===1?-1:1)*n*a*.85;return[Math.round((o-i/2)*np),Math.round((o+i/2)*np)]}),i=r.map(e=>e[0]),a=r.map(e=>e[1]),o=r.map(e=>(e[1]-e[0])/np/2);return{gridLow:i,gridHigh:a,low:i.map(e=>e/np),high:a.map(e=>e/np),reach:sp(...o)}}var up=new WeakMap;function dp(e){let t=up.get(e);return t||up.set(e,t=fp(e)),t}function fp({level:e,cell:t,shape:n}){let r=lp(n),i=Array.from({length:Math.min(e,ep)},(e,n)=>{let r=3n**BigInt(n+1);return t.map(e=>Number(op(e,r)))});if(e<=ep)return{form:r,rest:i,far:[],outerBase:t.map(e=>2*Number(e)+1),outerSlope:[1,1,1],outerWidth:2*3**e};let a={form:r,rest:i,far:[],outerBase:[ap,ap,ap],outerSlope:[0,0,0],outerWidth:4*ap},o=3n**BigInt(e),s=BigInt(ip);t.forEach((e,t)=>{let n=e<s?1:o-e<s?-1:0;n!==0&&(a.outerBase[t]=n*(2*Number(n>0?e:e-o)+1),a.outerSlope[t]=n)});let c=t.map(t=>op(t,o).toString(3).padStart(e,`0`)),l=[.5,.5,.5];for(let n=1;n<=e;n++){for(let t=0;t<3;t++)l[t]=(Number(c[t][e-n])+l[t])/3;if(n<=ep)continue;let i=ip/3**Math.min(n,600)+1e-13,o=l.map((e,a)=>{for(let o of[1,-1]){if(Math.abs(e-(o>0?r.low:r.high)[a])>i)continue;let s=BigInt((o>0?r.gridLow:r.gridHigh)[a])*3n**BigInt(n-tp),c=Number(op(t[a],3n**BigInt(n))-s);return Math.abs(c)<ip?{side:o,gap:c,inside:!0}:{side:0,gap:0,inside:o*c>0}}return{side:0,gap:0,inside:e>r.low[a]&&e<r.high[a]}});if(o.every(e=>e.side===0)||o.filter(e=>e.inside).length<2)continue;let s={base:o.map(e=>e.side?e.side*(2*e.gap+1):e.inside?ap:-1e8),slope:o.map(e=>e.side),tint:cp(e-n),wave:l.map((e,t)=>Math.cos(2*Math.PI*(e-(r.low[t]+r.high[t])/2)))};a.far.push(s)}return a}function pp(e,t,n,r){let i=dp(t),{rest:a,far:o,outerBase:s,outerSlope:c,outerWidth:l}=i,{low:u,high:d,reach:f}=i.form,p=-1/0;for(let t=0;t<3;t++){let n=s[t]+c[t]*e[t],i=Math.max(-n,n-l);i<=p||(p=i,r&&(r[0]=r[1]=r[2]=0,r[t]=-n>n-l?-c[t]:c[t]))}let m=(e,t,n,i,a,o,s)=>{e<=p||(p=e,r&&(r[0]=r[1]=r[2]=0,t===n?r[0]=a:t===i?r[1]=o:r[2]=s))};for(let t of o){let n=t.base[0]+t.slope[0]*e[0],r=t.base[1]+t.slope[1]*e[1],i=sp(n,r,t.base[2]+t.slope[2]*e[2]);m(i,i,n,r,t.slope[0],t.slope[1],t.slope[2])}let h=0,g=0,_=0;for(let t=a.length;t>-28;t--){let r=2*(t>=0?rp[t]:3**t);if(p>=r*f||r*f<=n)break;if(t>0){let n=a[t-1];h=(n[0]+(e[0]+1)/2)/rp[t],g=(n[1]+(e[1]+1)/2)/rp[t],_=(n[2]+(e[2]+1)/2)/rp[t]}else t===0?(h=(e[0]+1)/2,g=(e[1]+1)/2,_=(e[2]+1)/2):(h*=3,g*=3,_*=3);h-=Math.floor(h),g-=Math.floor(g),_-=Math.floor(_);let i=Math.min(h-u[0],d[0]-h),o=Math.min(g-u[1],d[1]-g),s=sp(i,o,Math.min(_-u[2],d[2]-_));m((s-(n>0?Math.min(1,Math.max(0,(2.5*n-r*f)/(1.5*n)))*f:0))*r,s,i,o,2*h<u[0]+d[0]?1:-1,2*g<u[1]+d[1]?1:-1,2*_<u[2]+d[2]?1:-1)}return p}var mp=(e,t,n=0)=>pp(e,t,n,null),hp={id:`menger`,name:`Menger-Schwamm`,wgsl:`// Menger-Schwamm, endlos. Ein Würfel, aus dem auf jeder Ebene drei gekreuzte Schächte
// ausgeschnitten sind, jede Ebene dreimal feiner als die vorige.
//
// Tiefe: Die CPU kennt die Zellnummern exakt und liefert je Ebene, wie weit die Kamera von der
// nächsten Schachtwand entfernt ist. Der Shader rechnet nur relativ dazu und braucht deshalb
// keine großen Zahlen. Aufbau von view_data, siehe local() in menger.ts:
//   0: Anzahl der Ebenen, Breite des ganzen Würfels, Farbe der Außenflächen, größter Abstand zu den Wänden
//   1, 2: Tiefe hinter der nächsten Außenfläche je Achse und ihre Richtung, w: Breite der Schächte
//         (1 waagerecht, 2 senkrecht)
//   danach je Ebene drei Einträge, von grob nach fein:
//     Abstand zur nächsten Wand je Achse in Zellbreiten, Zellbreite
//     Änderung dieses Abstands mit p, Farbe der Ebene
//     feste Farbverläufe, w = 1: benutzen statt selbst rechnen
const SPONGE_FIRST: i32 = 3;
const SPONGE_STRIDE: i32 = 3;

fn sponge_outside(p: vec3f) -> vec3f {
  let z = view_data[1].xyz + view_data[2].xyz * p;
  return max(-z, z - view_data[0].y);
}

// Breite der Schächte je Achse, in Zellbreiten
fn sponge_width() -> vec3f { return vec3f(view_data[1].w, view_data[2].w, view_data[1].w); }

// Abstand hinter der nächsten Schachtwand, wiederholt sich mit jeder Zelle. Null bleibt genau null.
fn sponge_wrap(z: vec3f, width: vec3f) -> vec3f { return z - floor(z + 0.5 * (1.0 - width)); }

fn middle(q: vec3f) -> f32 { return max(min(q.x, q.y), min(max(q.x, q.y), q.z)); }

// Löcher unter wenigen Pixeln Breite schließen sich weich, statt zu flimmern.
fn sponge_shrink(size: f32, foot: f32) -> f32 {
  let reach = view_data[0].w;
  return clamp((2.5 * foot - size * reach) / (1.5 * foot + 1e-30), 0.0, 1.0) * reach;
}

fn fractal_de(p: vec3f, foot: f32) -> f32 {
  let b = sponge_outside(p);
  var d = max(b.x, max(b.y, b.z));
  let count = i32(view_data[0].x);
  let reach = view_data[0].w;
  let width = sponge_width();
  for (var k = 0; k < count; k++) {
    let a = view_data[SPONGE_FIRST + k * SPONGE_STRIDE];
    // Mehr als bis in die Mitte ihrer Schächte können feinere Ebenen den Abstand nicht heben.
    if (d >= a.w * reach || a.w * reach <= foot) { break; }
    let w = sponge_wrap(a.xyz + view_data[SPONGE_FIRST + k * SPONGE_STRIDE + 1].xyz * p, width);
    d = max(d, (middle(min(w, width - w)) - sponge_shrink(a.w, foot)) * a.w);
  }
  return d;
}

fn fractal_surface(p: vec3f, foot: f32) -> Surface {
  let b = sponge_outside(p);
  var d = max(b.x, max(b.y, b.z));
  var axis = select(select(vec3f(0.0, 0.0, 1.0), vec3f(0.0, 1.0, 0.0), b.y == d), vec3f(1.0, 0.0, 0.0), b.x == d);
  let z0 = view_data[1].xyz + view_data[2].xyz * p;
  var normal = axis * view_data[2].xyz * select(vec3f(1.0), vec3f(-1.0), -z0 > z0 - view_data[0].y);
  var tint = view_data[0].z;
  var rims = 0.0;
  let t = length(p);
  let count = i32(view_data[0].x);
  let reach = view_data[0].w;
  let width = sponge_width();
  for (var k = 0; k < count; k++) {
    let at = SPONGE_FIRST + k * SPONGE_STRIDE;
    let a = view_data[at];
    if (d >= a.w * reach || a.w * reach <= foot) { break; }
    let slope = view_data[at + 1];
    let w = sponge_wrap(a.xyz + slope.xyz * p, width);
    let q = min(w, width - w);
    let m = middle(q);
    let shrink = sponge_shrink(a.w, foot);
    let c = (m - shrink) * a.w;
    if (c > d) {
      rims = 0.0;
      d = c;
      axis = select(select(vec3f(0.0, 0.0, 1.0), vec3f(0.0, 1.0, 0.0), q.y == m), vec3f(1.0, 0.0, 0.0), q.x == m);
      normal = axis * sign(slope.xyz) * select(vec3f(-1.0), vec3f(1.0), w < width - w);
      let fixed_wave = view_data[at + 2];
      let wave = select(cos(6.2831853 * (w - width * 0.5)), fixed_wave.xyz, fixed_wave.w > 0.5);
      tint = slope.w + dot(wave, 1.0 - axis) * 0.06;
    } else {
      // Farbsaum um jedes Loch der feineren Ebenen, das ergibt auf jeder Größe ein Muster. Sehr
      // große Säume blenden aus: Ihre Ebenen fehlen in view_data, wenn kein Loch in Sicht ist.
      let e = q + axis;
      let rim = clamp(1.0 + min(e.x, min(e.y, e.z)) * 8.0, 0.0, 1.0);
      rims += rim * rim * (1.0 - shrink / reach) * clamp(2.0 - a.w / (6.0 * t), 0.0, 1.0);
    }
  }
  var s: Surface;
  s.normal = normal;
  s.trap = vec4f(0.0, (tint + rims * 0.11) / 0.35, 0.0, 1.0);
  return s;
}
`,params:[{id:`loch`,name:`Lochgröße`,min:.12,max:.5,step:.001,value:1/3,unit:`%`,nice:[.22,.46]},{id:`streckung`,name:`Streckung`,min:-1,max:1,step:.01,value:0,unit:`%`,nice:[-.9,.9]},{id:`versatz`,name:`Versatz`,min:0,max:1,step:.01,value:0,unit:`%`,nice:[0,.8]}],constants:()=>({}),distance:mp,normal:function(e,t){let n=[0,0,0];return pp(e,t,0,n),n},local:function(e,t,n,r){let i=dp(t),{level:a}=t,{low:o,high:s,reach:c}=i.form,l=[0,0,0],u=[0,0,0];for(let t=0;t<3;t++){let n=i.outerBase[t]+i.outerSlope[t]*e[t],r=i.outerSlope[t];n>i.outerWidth/2&&r!==0&&(n=i.outerWidth-n,r=-r),l[t]=n,u[t]=r}let d=[0,0,0],f=[0,0,0],p=0,m=(e,t,n,i,a,o)=>{r.set([...e,t,...n,i,...a,o],(3+p*3)*4),p++},h=2*rp[ep];for(let t of i.far)m(t.base.map((n,r)=>t.slope[r]===0?n>0?(s[r]-o[r])/2:-.4*(1-s[r]+o[r]):(n+t.slope[r]*e[r])/h),h,t.slope.map(e=>e/h),t.tint,t.wave,1);let g=Math.max(mp(e,t),n*1e-6)*.001,_=[0,0,0];for(let t=i.rest.length;t>-28&&p<48;t--){let r=3**t,c=2*r;if(c<g)break;let l=0;for(let a=0;a<3;a++){let u=(e[a]+1)/2,p=t>0?(i.rest[t-1][a]+u)/r:t===0?u:_[a]*3;_[a]=p-Math.floor(p);let m=2*_[a]<o[a]+s[a],h=m?_[a]-o[a]:s[a]-_[a];d[a]=h,f[a]=(m?1:-1)/c,h*c>-n&&l++}l<2||m(d,c,f,cp(a-t),[0,0,0],0)}r.set([p,i.outerWidth,cp(3),c,...l,s[0]-o[0],...u,s[1]-o[1]],0)},start:{pos:[1.75,1.35,2.3],target:[0,0,0]},track:{dir:[.62,.41,.93],far:1.7,near:.0017},dive:{kind:`endlos`,factor:3,move:function(e,t,n){let r=[0,0,0],i=t.cell.map((t,i)=>{if(n<0){let e=op(t,3n);return r[i]=(2*Number(e)-2)/3,(t-e)/3n}let a=Math.round((n>0?1.5:.5)*e[i]);return r[i]=-2*a,n>0?3n*t+1n+BigInt(a):t+BigInt(a)});return{place:{shape:t.shape,level:t.level+n,cell:i},factor:3**n,offset:r}}},maxDistance:12,hit:.2,steps:192,defaults:{palette:`glut`,density:1,offset:.5}},gp=1e-12;function _p(e){let t=e[0]*Math.PI/180,n=1+e[1]/100,[r,i]=[n*Math.cos(t),n*Math.sin(t)];return[r/2-(r*r-i*i)/4,i/2-r*i/2]}var em=(e,t)=>e*e*Math.max(1,t)<gp;function tm(e,t){let n=.5/Math.sqrt(Math.max(t,1e-20));return(e+(t<4?n:0))*n}function nm([e,t,n],r,i){let[a,o]=_p(r),s=r[2],c=n*n+s*s,l=e,u=t,d=1,f=1,p=0,m=l*l+u*u+c;for(let e=0;e<400&&!(m>256||m<4&&(f*i>1.5||em(f,p)));e++){f*=2*Math.sqrt(m),p=tm(p,m);let e=2*l;l=e*l-m+a,u=e*u+o,d*=e,m=l*l+u*u+c*d*d}if(m<=4)return-Math.min(.05,.5/f);let h=.25*Math.log(m)*Math.sqrt(m);return 2*h/(f*(1+Math.sqrt(1+4*p*h)))}var rm=class{z;j=[[1,0,0],[0,1,0],[0,0,0]];dr=1;sigma;p;c;constructor(e,t){this.p=e,this.c=_p(t),this.z=[e[0],e[1],1],this.sigma=e[2]**2+t[2]**2}get m(){let[e,t,n]=this.z;return e*e+t*t+this.sigma*n*n}step(){let{z:[e,t,n],j:[r,i,a],m:o,sigma:s}=this;this.dr*=2*Math.sqrt(o);let c=e=>[e(0),e(1),e(2)];this.j=[c(o=>2*(e*r[o]-t*i[o]-s*n*a[o])-(o===2?n*n:0)),c(n=>2*(e*i[n]+t*r[n])),c(t=>2*(e*a[t]+n*r[t]))],this.z=[2*e*e-o+this.c[0],2*e*t+this.c[1],2*e*n]}gradient(){let{z:[e,t,n],j:[r,i,a],sigma:s}=this,c=o=>e*r[o]+t*i[o]+s*n*a[o]+(o===2?.5*n*n:0),l=[c(0),c(1),2*this.p[2]*c(2)],u=Math.max(...l.map(Math.abs),1e-300);return o([l[0]/u,l[1]/u,l[2]/u])}},im={id:`quaternion`,name:`Quaternionen-Julia`,wgsl:`// Quaternionen-Julia: q → q² + c als Schnitt durch die vier Richtungen, vorn aufgeschnitten. shape:
// zwei Regler für c, Lage in der vierten Richtung, Lage der Schnittfläche. Gerechnet wird mit drei
// Werten z = (x, u, w) und dem festen sigma, siehe quaternion.ts. |q|² ist x² + u² + sigma·w².
//
// Tiefe wie in der Mandelbulb: Die CPU liefert die Bahn der Kamera (Referenz) mit 64 Bit. Ein Punkt
// p nahe der Kamera startet bei der letzten Runde, bis zu der z = Referenz + Ableitung * p gilt.
// Danach wird die Abweichung exakt weitergerechnet, bis sie so groß ist, dass gewöhnliche Zahlen
// genügen.
const ITERATIONS: i32 = 200;
const REF_MAX: i32 = 300;
const REF_STRIDE: i32 = 5;
// Ist das Quadrat der Abweichung größer, bringt die Referenz nichts mehr.
const FAR_OFF: f32 = 1e-4;
// Schrumpft das Quadrat der Ableitung darunter, entkommt der Punkt nie.
const SETTLED: f32 = 1e-12;
// bend ist das Glied zweiter Ordnung der Ableitung, siehe body() in quaternion.ts.
// Farbzeichnung je Runde, wie in der Mandelbulb. Eine Runde zählt so viel, wie sie das Muster
// verfeinert: Im Inneren kreisen die Bahnen lange, ohne etwas Neues zu zeigen, und ihre Summe
// ergäbe nur Rauschen.
const TINT: f32 = 0.3;
const TINT_ANGLE: f32 = 0.0008;
// Auf der Schnittfläche bekommt das Innere Ringe: je Runde, die eine Bahn braucht, um sich auf
// ihren Kreislauf einzustellen, ein Stück weiter in der Palette.
const RING: f32 = 0.5;

// view_data[0]: Länge der Referenz, sigma, Anstieg von sigma nach z, Abstand zur Schnittfläche, alles
// für die Kamera. view_data[1]: Krümmung von sigma nach z, dann c. Die Einheit von sigma passt zur Tiefe,
// siehe local() in quaternion.ts.
fn ref_at(k: i32, part: i32) -> vec4f { return view_data[2 + k * REF_STRIDE + part]; }

// Letzte Runde, die für diesen Abstand von der Kamera übersprungen werden darf. Der Radius fällt
// mit jeder Runde, also wird halbiert gesucht.
fn ref_start(p: vec3f) -> i32 {
  let r = length(p);
  var lo = 0;
  var hi = i32(view_data[0].x);
  for (var i = 0; i < 9 && hi - lo > 1; i++) {
    let mid = (lo + hi) / 2;
    if (r > ref_at(mid, 0).w) { hi = mid; } else { lo = mid; }
  }
  return lo;
}

// Abweichung des Startpunkts in x, u und sigma
fn seed_delta(p: vec3f) -> vec3f { return vec3f(p.xy, p.z * (view_data[0].z + p.z * view_data[1].x)); }

fn size2(z: vec3f, sigma: f32) -> f32 { return z.x * z.x + z.y * z.y + sigma * z.z * z.z; }

// Ob schon feststeht, was aus dem Punkt wird: entkommen, zu fein für dieses Bild oder gefangen
fn done(m: f32, grow: f32, bend: f32, most: f32) -> bool {
  return m > 256.0 || (m < 4.0 && (grow > most || grow * max(1.0, bend) < SETTLED));
}
fn bent(bend: f32, m: f32) -> f32 {
  let shrink = 0.5 * inverseSqrt(max(m, 1e-20));
  return (bend + select(0.0, shrink, m < 4.0)) * shrink;
}
fn room_of(m: f32, grow: f32, bend: f32) -> f32 {
  let room = 0.25 * log(m) * sqrt(m);
  return 2.0 * room * inverseSqrt(grow) / (1.0 + sqrt(1.0 + 4.0 * bend * room));
}

// Eine Runde, m = |q|²
fn julia(z: vec3f, m: f32) -> vec3f { return 2.0 * z.x * z + vec3f(view_data[1].y - m, view_data[1].z, 0.0); }

// Eine Runde für die Abweichung d von der Referenz r, ohne Auslöschung. ds: Abweichung in sigma
fn julia_delta(r: vec3f, d: vec3f, ds: f32) -> vec3f {
  let z = r + d;
  let e = d * (r + z);
  return vec3f(e.x - e.y - ds * z.z * z.z - view_data[0].y * e.z, 2.0 * (r.x * d.yz + d.x * z.yz));
}

// Abstand zum Körper ohne den Aufschnitt, im Inneren negativ
fn julia_body(p: vec3f, foot: f32) -> f32 {
  let seed = seed_delta(p);
  let sigma = view_data[0].y + seed.z;
  let last = i32(view_data[0].x) - 1;
  var k = ref_start(p);
  let jx = ref_at(k, 1);
  let jw = ref_at(k, 3);
  var d = vec3f(dot(jx.xyz, seed), dot(ref_at(k, 2).xyz, seed), dot(jw.xyz, seed));
  var r = ref_at(k, 0).xyz;
  var z = r + d;
  var m = size2(z, sigma);
  // Quadrat der Ableitung
  var grow = jx.w * jx.w;
  var bend = jw.w;
  let most = 2.25 / (foot * foot);
  for (var i = 0; i < REF_MAX; i++) {
    if (k >= last || size2(d, sigma) > FAR_OFF || done(m, grow, bend, most)) { break; }
    grow *= 4.0 * m;
    bend = bent(bend, m);
    d = julia_delta(r, d, seed.z);
    k++;
    r = ref_at(k, 0).xyz;
    z = r + d;
    m = size2(z, sigma);
  }
  for (var i = 0; i < ITERATIONS; i++) {
    if (done(m, grow, bend, most)) { break; }
    grow *= 4.0 * m;
    bend = bent(bend, m);
    z = julia(z, m);
    m = size2(z, sigma);
  }
  if (m <= 4.0) { return -min(0.05, 0.5 * inverseSqrt(grow)); }
  return room_of(m, grow, bend);
}

fn fractal_de(p: vec3f, foot: f32) -> f32 {
  let cut = view_data[0].w + p.z;
  // Vor der Schnittfläche zählt am Körper nur, was weiter weg ist als sie.
  return max(cut, julia_body(p, max(foot, cut)));
}

// Normale aus der mitgeführten Ableitung: Sie bleibt auch dann rauschfrei, wenn ein Pixel kleiner
// ist als die Auflösung von 32-Bit-Zahlen.
fn fractal_surface(p: vec3f, foot: f32) -> Surface {
  let seed = seed_delta(p);
  let sigma = view_data[0].y + seed.z;
  let last = i32(view_data[0].x) - 1;
  var k = ref_start(p);
  var jx = ref_at(k, 1).xyz;
  var ju = ref_at(k, 2).xyz;
  var jw = ref_at(k, 3).xyz;
  var grow = ref_at(k, 1).w * ref_at(k, 1).w;
  var d = vec3f(dot(jx, seed), dot(ju, seed), dot(jw, seed));
  var near_ref = true;
  var z = ref_at(k, 0).xyz + d;
  var m = size2(z, sigma);
  var trap = min(ref_at(k, 4).xyz, vec3f(abs(z.xy), m));
  var tint = ref_at(k, 2).w;
  var peak = ref_at(k, 4).w;
  var bend = ref_at(k, 3).w;
  var caught = false;
  let first = k;
  let most = 2.25 / (foot * foot);
  let tint_foot = length(p) * TINT_ANGLE;
  for (var i = 0; i < REF_MAX; i++) {
    if (done(m, grow, bend, most)) { break; }
    let before = grow;
    let shown = (1.0 - smoothstep(0.004, 0.25, grow * tint_foot * tint_foot)) * (1.0 - smoothstep(1.4, 6.0, m));
    grow *= 4.0 * m;
    bend = bent(bend, m);
    let finer = max(grow, peak);
    tint += shown * 0.5 * log2(finer / peak) * z.y * inverseSqrt(max(m, 1e-12));
    peak = finer;
    if (!caught && grow * max(1.0, bend) < SETTLED) {
      caught = true;
      tint += RING * (f32(first + i) + clamp(log(before / SETTLED) / log(before / grow), 0.0, 1.0));
    }
    let nx = 2.0 * (z.x * jx - z.y * ju - sigma * z.z * jw) - vec3f(0.0, 0.0, z.z * z.z);
    ju = 2.0 * (z.x * ju + z.y * jx);
    jw = 2.0 * (z.x * jw + z.z * jx);
    jx = nx;
    near_ref = near_ref && k < last && size2(d, sigma) <= FAR_OFF;
    if (near_ref) {
      d = julia_delta(ref_at(k, 0).xyz, d, seed.z);
      k++;
      z = ref_at(k, 0).xyz + d;
    } else {
      z = julia(z, m);
    }
    m = size2(z, sigma);
    trap = min(trap, vec3f(abs(z.xy), m));
  }
  var s: Surface;
  s.trap = vec4f(trap.x, trap.y + TINT * tint, 0.0, sqrt(trap.z));
  let cut = view_data[0].w + p.z;
  if (cut > 0.0 && (m <= 4.0 || room_of(m, grow, bend) <= cut)) {
    s.normal = vec3f(0.0, 0.0, 1.0);
    return s;
  }
  // Anstieg von |q| nach x, u und sigma, dann umgerechnet auf die Richtungen im Raum
  let e = z.x * jx + z.y * ju + sigma * z.z * jw + vec3f(0.0, 0.0, 0.5 * z.z * z.z);
  let g = vec3f(e.xy, (view_data[0].z + 2.0 * p.z * view_data[1].x) * e.z);
  s.normal = normalize(g / max(max(abs(g.x), max(abs(g.y), abs(g.z))), 1e-30));
  return s;
}
`,params:[{id:`winkel`,name:`Spiralwinkel`,min:0,max:180,step:.1,value:38.8,unit:`°`,nice:[28,165]},{id:`oeffnung`,name:`Öffnung`,min:-5,max:30,step:.1,value:5,unit:`%`,nice:[3,12]},{id:`vierte`,name:`Vierte Dimension`,min:0,max:.8,step:.001,value:0,unit:``,nice:[0,.4]},{id:`aufschnitt`,name:`Aufschnitt`,min:-.5,max:1,step:.001,value:0,unit:``,nice:[-.2,.3]}],constants:()=>({}),distance:function(e,{shape:t},n=0){let r=e[2]-t[3];return Math.max(r,nm(e,t,Math.max(n,r)))},normal:function(e,{shape:t}){let n=e[2]-t[3];if(n>0&&nm(e,t,n)<=n)return[0,0,1];let r=new rm(e,t);for(let e=0;e<400&&r.m<=256;e++)r.step();return r.gradient()},local:function(e,{shape:t},n,r){let i=new rm(e,t),a=[1/0,1/0,1/0],o=1e9,s=0,c=0,l=1,u=[];for(let e=0;e<300;e++){let{z:e,j:t,m:n}=i;if(a[0]=Math.min(a[0],Math.abs(e[0])),a[1]=Math.min(a[1],Math.abs(e[1])),a[2]=Math.min(a[2],n),u.push({z:e,j:t,rest:[o,i.dr,s,c,...a,l]}),n>4||em(i.dr,c))break;let r=Math.min(Math.max((n-1.4)/4.6,0),1);o=Math.min(o,.001*Math.sqrt(n)/i.dr),c=tm(c,n),i.step();let d=Math.max(l,i.dr**2);s+=(1-r*r*(3-2*r))*.5*Math.log2(d/l)*e[1]/Math.sqrt(Math.max(n,1e-12)),l=d}let d=i.sigma+1/Math.max(1,l),f=Math.sqrt(d);u.forEach(({z:[e,t,n],j:[i,a,o],rest:[s,c,l,u,...p]},m)=>r.set([e,t,n*f,s,i[0],i[1],i[2]*d,c,a[0],a[1],a[2]*d,l,o[0]*f,o[1]*f,o[2]*d*f,u,...p],8+m*5*4)),r.set([u.length,i.sigma/d,2*e[2]/d,e[2]-t[3],1/d,...i.c,0])},start:{pos:[.72,-.62,1.42],target:[.4092,.329,0]},track:{dir:[.75,.6,-.3],far:1.7,near:.0017},dive:{kind:`tief`,minDistance:1e-9,fair:.005},maxDistance:12,hit:.5,defaults:{palette:`polarlicht`,density:1,offset:.65}},W=Math.SQRT1_2;function am(e,t,n){let r=Math.abs(e),i=e>0?2*n*(r+1)/(r-1):2*n,a=(2*r*n+i)/(r-1);return{steps:[{art:`kasten`,grenze:[n,n,n]},{art:`kugel`,innen:t,aussen:1},{art:`massstab`,faktor:e,plus:[0,0,0],punkt:1}],end:{art:`quader`,halb:[a,a,a]},size:i/1.1,bailout:a*4,fine:16,color:1}}function om(e,t,n,r){let i=Math.hypot(...n);return{steps:[...e,{art:`massstab`,faktor:t,plus:[n[0]*(1-t),n[1]*(1-t),n[2]*(1-t)],punkt:0}],end:{art:`kugel`,radius:i*1.01},size:i/r,bailout:i*3.5,fine:4,color:1}}var sm=hn({id:`mandelbox`,name:`Mandelbox`,params:[{id:`massstab`,name:`Maßstab`,min:1.7,max:3.2,step:.01,value:2,unit:``,nice:[1.8,3]},{id:`kern`,name:`Kern`,min:.15,max:.95,step:.01,value:.5,unit:``,nice:[.25,.85]},{id:`falte`,name:`Faltung`,min:.7,max:1.3,step:.01,value:1,unit:``,nice:[.8,1.2]}],bau:([e=2,t=.5,n=1])=>am(e,t,n),start:{pos:[1.85,1.2,2.5],target:[0,0,0]},track:{dir:[.55,.35,.76],far:1.7,near:.0017},defaults:{palette:`klassisch`,density:1,offset:.3}}),cm=hn({id:`koralle`,name:`Koralle`,params:[{id:`massstab`,name:`Maßstab`,min:-2.2,max:-1.4,step:.01,value:-1.5,unit:``,nice:[-1.9,-1.42]},{id:`kern`,name:`Kern`,min:.2,max:.9,step:.01,value:.5,unit:``,nice:[.3,.8]},{id:`falte`,name:`Faltung`,min:.7,max:1.3,step:.01,value:1,unit:``,nice:[.85,1.2]}],bau:([e=-1.5,t=.5,n=1])=>am(e,t,n),start:{pos:[.95,.7,3.05],target:[0,0,0]},track:{dir:[.55,.35,.76],far:1.7,near:.0017},defaults:{palette:`tiefsee`,density:1,offset:.3}}),lm=[_f,hp,sm,hn({id:`sierpinski`,name:`Sierpinski-Tetraeder`,params:[{id:`massstab`,name:`Maßstab`,min:1.6,max:2.3,step:.001,value:2,unit:``,nice:[1.8,2.1]},{id:`drehung`,name:`Drehung`,min:-60,max:60,step:.1,value:0,unit:`°`,nice:[-40,40]},{id:`verdrehung`,name:`Verdrehung`,min:-60,max:60,step:.1,value:0,unit:`°`,nice:[-40,40]}],bau:([e=2,t=0,n=0])=>om([{art:`drehung`,achse:[1,1,1],winkel:t},{art:`ebene`,n:[W,W,0],d:0},{art:`ebene`,n:[W,0,W],d:0},{art:`ebene`,n:[0,W,W],d:0},{art:`drehung`,achse:[1,1,1],winkel:n}],e,[1,1,1],1.3),start:{pos:[.96,.68,1.32],target:[0,0,0]},track:{dir:[1,1,1],far:1.7,near:.0017},defaults:{palette:`gletscher`,density:1,offset:.3}}),cm,hn({id:`wolkenfels`,name:`Wolkenfels`,params:[{id:`massstab`,name:`Maßstab`,min:1.7,max:2.5,step:.001,value:2,unit:``,nice:[1.85,2.3]},{id:`drehung`,name:`Drehung`,min:-30,max:30,step:.1,value:14,unit:`°`,nice:[-25,25]},{id:`neigung`,name:`Neigung`,min:-45,max:4,step:.1,value:0,unit:``,nice:[-35,0]}],bau:([e=2,t=14,n=0])=>om([{art:`spiegel`},{art:`ebene`,n:[W,-W,0],d:0},{art:`ebene`,n:[W,0,-W],d:0},{art:`ebene`,n:[0,W,-W],d:0},{art:`drehung`,achse:[1,1,0],winkel:t},{art:`drehung`,achse:[0,0,1],winkel:function(e,t,n){let r=-41*(e-2)+30*(e-2)**2+.5*Math.min(t-14,0);return r+n*(r- -45)/45}(e,t,n)}],e,[1,0,0],1.15),start:{pos:[-1,.7,1.55],target:[0,0,0]},track:{dir:[.55,.35,.76],far:1.7,near:.0017},defaults:{palette:`kupfer`,density:1,offset:.3}}),hn({id:`klein`,name:`Kleinsches Fraktal`,params:[{id:`kugel`,name:`Kugel`,min:.8,max:1.3,step:.005,value:1.04,unit:``,nice:[.9,1.2]},{id:`hoehe`,name:`Höhe`,min:.9,max:1.8,step:.005,value:1.4,unit:``,nice:[1,1.7]},{id:`saeulen`,name:`Säulen`,min:0,max:.3,step:.005,value:.12,unit:``,nice:[.04,.25]}],bau:([e=1.04,t=1.4,n=.12])=>function(e,t,n){let r=[1,t+.14,1];return{steps:[{art:`kachel`,periode:[4*r[0],4*r[1],4*r[2]]},{art:`kasten`,grenze:r},{art:`kugel`,innen:.05*e,aussen:e}],end:{art:`halle`,halb:r,hoehe:t,saeule:n<.01?0:n,spiel:e*(1-e/(2*Math.min(r[0],r[1])))},size:.4,bailout:0,fine:2,color:1}}(e,t,n),start:{pos:[2.36,1.75,1.1],target:[0,0,0]},track:{dir:[.95,.309,.05],far:1.3,near:.0017},defaults:{palette:`klassisch`,density:1,offset:.66},relax:1,maxDistance:60}),im,mf],um=new Map;function dm(e){let t=um.get(e);return t||(t=function(e){let{name:t,palette:n,offset:r,entwurf:i,gutachten:a}=function(e){let t=function(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(e),n=function(e){let t=t=>t[Math.floor(e()*t.length)];return t(ur[0])+(e()<.55?t(ur[1]):``)+t(ur[2])}(t),r=N[Math.floor(t()*N.length)].id,i=Math.round(t()*100)/100,a=cr(t),o=ci(a),s=1;for(;s<di&&!o.taugt;s++)a=cr(t),o=ci(a);return{name:n,palette:r,offset:i,entwurf:a,gutachten:o,versuche:s}}(e);return dr(i,{id:ir(e),name:t,size:a.radius||1,start:a.start,bahn:a.bahn,defaults:{palette:n,density:1,offset:r},spiel:function(e){let t=dr(e,ii),n=t.params.map(e=>e.value),r=mr(70),i=gr(t,C(n),r,ai).decke,a=Math.ceil(Math.min(i,Math.max(ui,i*li))*r.length-1e-9),o=e=>{let n=C(e),i=0;for(let[e,o]of r.entries()){if(hr(t,n,o,ai).hit&&i++,i>=a)return!0;if(i+r.length-1-e<a)return!1}return i>=a},s=t.params.map((e,t)=>{let r=e=>n.map((n,r)=>r===t?e:n),i=t=>{if(o(r(t)))return t;let n=e.value,i=t;for(let e=0;e<5;e++){let e=(n+i)/2;o(r(e))?n=e:i=e}return n};return[i(e.min),i(e.max)]}),c=e=>s.map((t,n)=>t[e>>n&1]),l=Array.from({length:1<<s.length},(e,t)=>o(c(t)));for(let e=0;e<16&&l.includes(!1);e++){let e=-1,r=0;for(let i=0;i<s.length*2;i++){let[a,o]=[i>>1,i&1],c=l.filter((e,t)=>!e&&(t>>a&1)===o).length,u=Math.abs(s[a][o]-n[a])/(t.params[a].max-t.params[a].min);c>0&&u>1e-6&&c+u>r&&([e,r]=[i,c+u])}if(e<0)break;let[i,a]=[e>>1,e&1];s[i][a]=n[i]+(s[i][a]-n[i])*.7;for(let e of l.keys())(e>>i&1)===a&&(l[e]=o(c(e)))}return s.map(([e,n],r)=>{let{step:i,value:a}=t.params[r],o=e=>Number((e*i).toFixed(3));return[Math.min(a,o(Math.ceil(e/i-1e-6))),Math.max(a,o(Math.floor(n/i+1e-6)))]})}(i)})}(e),um.size>=16&&um.delete(um.keys().next().value),um.set(e,t)),t}var fm=e=>ar(e.id);function pm(e){let t=ar(e);return t===null?lm.find(t=>t.id===e):dm(t)}var mm=[{name:`Seepferdchental`,text:`Die Kerbe zwischen Körper und Kopf, englisch Seahorse Valley. An ihren Rändern reihen sich Spiralen, die wie Seepferdchen mit eingerolltem Schwanz aussehen. Hier beginnen viele berühmte Zoomfahrten, schon 1985 im Magazin Scientific American.`,re:-.75,im:.095,radius:.1,gespiegelt:!0},{name:`Doppelspirale im Seepferdchental`,text:`Die Mitte einer Spirale mit zwei Armen, bei −0,7757 + 0,1365i. Die Rechnung entkommt hier nie, kommt aber auch nicht gleich zur Ruhe: Erst nach 24 Runden pendelt sie für immer zwischen zwei Werten. Um solche Punkte wickelt sich die Menge zur Spirale.`,re:-.775684,im:.136467,radius:.006,gespiegelt:!0},{name:`Elefantental`,text:`Die Kerbe rechts am Körper, englisch Elephant Valley. An ihren Rändern stehen Formen wie Elefantenköpfe mit Rüssel, aufgereiht und immer kleiner. Auch hier steckt Pi: Nah an der Spitze der Kerbe bei 0,25 ergeben die Rundenzahlen seine Ziffern.`,re:.3,im:0,radius:.055},{name:`Antenne`,text:`Der lange Stachel nach links, von etwa −1,4 bis −2. Er sieht aus wie ein Strich, ist aber mit winzigen Kopien der ganzen Menge besetzt, unendlich vielen. Ganz links bei −2 endet die Menge.`,re:-1.7,im:0,radius:.3},{name:`Spitze der Antenne`,text:`Das linke Ende der Menge, genau bei −2. Die Rechnung läuft hier 0, −2, 2, 2, 2 und bleibt für immer auf der 2 stehen. Sie entkommt also nicht, aber denkbar knapp: Schon ein Hauch weiter links wächst sie über alle Grenzen.`,re:-2,im:0,radius:.03},{name:`Größter Ableger`,text:`Die größte kleine Kopie der ganzen Menge, englisch Minibrot. Sie sitzt mitten auf der Antenne bei −1,75 und ist gut 50-mal kleiner als das Original. In ihrem Körper pendelt die Rechnung zwischen drei Werten.`,re:-1.77,im:0,radius:.03},{name:`Kette der Kreise`,text:`Links am Kopf sitzt ein Kreis, daran ein kleinerer, daran ein noch kleinerer. In jedem braucht die Rechnung doppelt so viele Runden, bis sie sich wiederholt: 4, 8, 16 und so weiter. Fachleute nennen das Periodenverdopplung.`,re:-1.325,im:0,radius:.08},{name:`Feigenbaum-Punkt`,text:`Hier endet die Kette der Kreise, bei −1,401155. Von Kreis zu Kreis nähert sich das Größenverhältnis der Zahl 4,669. Mitchell Feigenbaum fand sie 1975. Sie gilt für viele Rechnungen, die schrittweise ins Chaos kippen. Links davon beginnt die Antenne.`,re:-1.401155,im:0,radius:.035},{name:`Zepter-Tal`,text:`Die Kerbe zwischen dem Kopf und dem nächsten Kreis, bei −1,25. In Robert Munafos Sammlung Mu-Ency heißt sie Scepter Valley oder Seahorse Valley West: ein zweites Seepferdchental, dessen Spiralen kleine Zepter tragen.`,re:-1.25,im:.03,radius:.035,gespiegelt:!0},{name:`Knospe der Periode 3`,text:`Die größte Knospe oben am Körper, unten sitzt ihr Spiegelbild. In ihr pendelt die Rechnung zwischen drei Werten. Zu ihrer Mitte gehört eine berühmte Julia-Menge, das Douady-Kaninchen: eine Figur mit zwei Ohren, die sich im Kleinen überall wiederholt.`,re:-.122561,im:.744862,radius:.1,gespiegelt:!0},{name:`Dreierspiral-Tal`,text:`Wo die große Knospe am Körper ansetzt, liegen links und rechts zwei Kerben. Die Spiralen darin haben drei Arme, passend zur Drei der Knospe. Fans nennen solche Stellen Triple Spiral Valley.`,re:-.125,im:.6495,radius:.03,gespiegelt:!0},{name:`Viererspiral-Tal`,text:`Die Kerben neben der Knospe der Periode 4, bei 0,25 + 0,5i. In Robert Munafos Sammlung Mu-Ency heißt die Stelle Quad Spiral Valley. Der Name sagt, was du siehst: Spiralen mit vier Armen.`,re:.25,im:.5,radius:.04,gespiegelt:!0},{name:`Verzweigung über der Knospe`,text:`Über der großen Knospe treffen sich drei Äste, bei −0,1011 + 0,9563i. Die Rechnung bleibt hier nach vier Runden für immer auf einem Wert stehen. In der Welt Mandelbrot-Landschaft ist genau dieser Punkt der Nullpunkt.`,re:-.101096,im:.956287,radius:.03,gespiegelt:!0},{name:`Astspitze bei i`,text:`Die Spitze eines Astes, genau eine Einheit über der Null. Der Punkt heißt i. Nach zwei Runden pendelt die Rechnung hier für immer zwischen zwei Werten. Punkte, die so enden, heißen Misiurewicz-Punkte, nach dem Mathematiker Michał Misiurewicz.`,re:0,im:1,radius:.03,gespiegelt:!0},{name:`Ableger über der Knospe`,text:`Eine kleine Kopie der ganzen Menge, mitten auf einem Ast über der großen Knospe. In ihrem Körper wiederholt sich die Rechnung alle vier Runden. Auch sie hat Kopf, Antenne und eigene Ableger, und die haben wieder welche. Das endet nie.`,re:-.15652,im:1.032247,radius:.02,gespiegelt:!0}],hm={"Warnung: flackernde Bilder":`Warning: flashing images`,"Mandelnaut zeigt kräftige Farben, feine Muster und schnelle Bewegung. Dabei kann es flackern und blitzen wie bei einem Stroboskop.":`Mandelnaut shows strong colours, fine patterns and fast motion. This can flicker and flash like a strobe light.`,"Bei Menschen mit lichtempfindlicher Epilepsie kann das einen Anfall auslösen, auch wenn davor nie einer aufgetreten ist. Hör sofort auf, wenn dir schwindelig oder unwohl wird oder du Sehstörungen bemerkst.":`This can trigger a seizure in people with photosensitive epilepsy, even if they have never had one before. Stop at once if you feel dizzy or unwell, or if your vision changes.`,"Weniger Bewegung":`Less motion`,"Farben wandern nicht mehr von selbst, und die Kamera schwingt nicht mit.":`Colours no longer drift on their own, and the camera stays steady.`,Verstanden:`Got it`,"Beim nächsten Start nicht mehr zeigen":`Don’t show this again`,Fraktale:`Fractals`,Steuerung:`Controls`,Weiterfliegen:`Keep flying`,Lieblingsorte:`Favourites`,"Ton an":`Sound on`,"Ton aus":`Sound off`,"Taste U":`U key`,"Taste N":`N key`,"Weitere Karten links":`More cards to the left`,"Weitere Karten rechts":`More cards to the right`,"Stelle in der Reihe":`Position in the row`,"{name} · Welt {n} · N würfelt neu":`{name} · World {n} · N rolls a new one`,"{name} · Welt {n}":`{name} · World {n}`,"Mandelbrot in 2D":`Mandelbrot in 2D`,Neuland:`New Worlds`,Tiefenzoom:`Deep Zoom`,Maus:`Mouse`,umsehen:`look around`,fliegen:`fly`,"Leertaste, C":`Space, C`,"hoch, runter":`up, down`,rollen:`roll`,Boost:`boost`,Mausrad:`Wheel`,Tempo:`Speed`,"treiben lassen":`drift`,"Menü und alle Tasten":`menu and all keys`,"Steuerung im Flug":`Flight controls`,"Steuerung im Tiefenzoom":`Deep Zoom controls`,Schließen:`Close`,Bewegen:`Move`,Welt:`World`,"Menü und Anzeigen":`Menu and displays`,Menü:`Menu`,"nächste Seite":`next page`,"Ton an, aus":`sound on, off`,Leistung:`frame rate`,"Haupt­menü":`main menu`,"voriges Stück":`previous track`,"nächstes Stück":`next track`,"Julia-Menge wählen":`Choose a Julia set`,"Diese Karte ist die Mandelbrot-Menge. Zu jedem Punkt auf ihr gehört eine eigene Julia-Menge. Zieh den Punkt: Am Rand sind sie am schönsten. Das Mausrad vergrößert die Karte.":`This map is the Mandelbrot set. Every point on it has a Julia set of its own. Drag the dot: they look best along the edge. The mouse wheel magnifies the map.`,"Gleichung wählen":`Choose an equation`,"Jeder Punkt dieser Karte ist eine andere Gleichung, die Farbe zeigt, welche Lösung die Suche von 0 aus findet. In den schwarzen Flecken findet sie keine. Spannend ist es am Rand, das Mausrad vergrößert die Karte.":`Every point on this map is a different equation. The colour shows which solution the search finds from 0. In the black spots it finds none. The edge is the exciting part, the mouse wheel magnifies the map.`,"Klassisch: z³ = 1":`Classic: z³ = 1`,"Zum Durchfliegen, jede beginnt an ihrem Startpunkt:":`To fly through, each from its starting point:`,"Flach, zum Hineinzoomen:":`Flat, to zoom into:`,hinein:`zoom in`,heraus:`zoom out`,drehen:`rotate`,schneller:`faster`,vor:`forward`,zurück:`back`,links:`left`,rechts:`right`,hoch:`up`,runter:`down`,"Überrasch mich":`Surprise me`,"Ich-Sicht":`first person`,"zum Start":`to the start`,"neue Welt, in Neuland":`roll a new world`,Dauerfahrt:`cruise`,Ort:`place`,Palette:`Palette`,Licht:`Light`,Fäden:`Threads`,"zum Anfang":`to the start`,zoomen:`zoom`,Ziehen:`Drag`,verschieben:`move the view`,"Die Pfeiltasten verschieben auch.":`The arrow keys move the view, too.`,Strg:`Ctrl`,Leertaste:`Space`,Weiter:`Continue`,"Einen Moment …":`One moment …`,"Bild speichern":`Save picture`,Fotomodus:`Photo mode`,"Bild in Ruhe einstellen und speichern. B speichert es im Flug sofort.":`Take your time to set up a picture and save it. In flight, B saves one right away.`,"Ort merken":`Save place`,Tourguide:`Tour guide`,"Erzählt im Bild, was das hier ist, welche Formel dahintersteckt und wer sie gefunden hat":`Tells you on screen what this is, which formula is behind it and who found it`,"Zahlen für Nerds":`Numbers for nerds`,"Zeigt im Bild, was gerade gerechnet wird":`Shows on screen what is being computed right now`,"Im Flug auch mit dem Mausrad":`In flight, the mouse wheel works too`,Vollbild:`Full screen`,Hauptmenü:`Main menu`,"Alle Tasten auf einer Tastatur":`All keys on one keyboard`,"Noch keine Lieblingsorte. „Ort merken“ legt den ersten an.":`No favourites yet. “Save place” adds the first one.`,"Anheften und löschen …":`Pin and delete …`,"Welt wechseln":`Change world`,"Jede Welt beginnt an ihrem Startpunkt.":`Every world begins at its starting point.`,"Farben, Effekte und Form":`Colours, effects and shape`,Farben:`Colours`,"Palette wechseln":`Change palette`,"Orte in der Tiefe":`Places in the deep`,"Ein Klick springt hin. Von dort zoomst du mit dem Mausrad weiter. Im Bild tun es auch die Tasten 1 bis 9.":`Click to jump there, then zoom on with the mouse wheel. Keys 1 to 9 do the same.`,"{ort}, Taste {n}":`{ort}, key {n}`,Mausempfindlichkeit:`Mouse sensitivity`,"Vergrößerung unten anzeigen":`Show magnification at the bottom`,"Hinweis „Esc · Menü“ oben links":`“Esc · Menu” hint at the top left`,Optionen:`Options`,Ton:`Sound`,"Lautstärke: {name}":`Volume: {name}`,"Töne und Fahrtwind":`Sounds and wind`,Raumstimmung:`Ambience`,"Alle Klänge erzeugt die App selbst. Wie laut die Musik ist, stellst du unten am Player ein. Komma und Punkt wechseln das Stück.":`The app creates all of these sounds itself. Set the music volume in the player below. Comma and period change the track.`,"am Start":`at the start`,Musik:`Music`,"Wiederholen: alle Stücke":`Repeat: all tracks`,"Wiederholen: dieses Stück":`Repeat: this track`,"Wiederholen: aus":`Repeat: off`,"Alle Stücke":`All tracks`,"Stelle im Stück":`Position in the track`,Abspielen:`Play`,Anhalten:`Pause`,"Lautstärke der Musik":`Music volume`,"Voriges Stück":`Previous track`,"Nächstes Stück":`Next track`,Alle:`All`,"Noch keine Musik":`No music yet`,"In dieser Fassung sind keine Stücke hinterlegt.":`This version comes without any tracks.`,"„{titel}“ ließ sich nicht abspielen.":`“{titel}” could not be played.`,"Musik: {titel}":`Music: {titel}`,Schweben:`Floating`,"Ruhige Flächen ohne Eile":`Calm soundscapes, no hurry`,Weltraum:`Space`,"Weit, leer und funkelnd":`Wide, empty and sparkling`,Tiefe:`Deep`,"Unter Wasser und immer weiter hinein":`Under water and ever further in`,Traum:`Dream`,"Bunt, verspielt und etwas schräg":`Colourful, playful and a little odd`,Geheimnis:`Mystery`,"Dunkler und rätselhafter":`Darker and more puzzling`,Unterwegs:`On the move`,"Mit Beat, für schnelle Flüge":`With a beat, for fast flights`,Zurück:`Back`,"Gemerkte Orte":`Saved places`,"Noch keine Lieblingsorte. Im Flug und im Tiefenzoom merkt die Taste O den Ort, an dem du gerade bist.":`No favourites yet. In flight and in Deep Zoom, press O to save the place where you are.`,"{n} von {max} Plätzen belegt. Ist die Liste voll, macht der älteste nicht angeheftete Ort Platz.":`{n} of {max} slots used. When the list is full, the oldest unpinned place makes room.`,"Diese Welt gibt es nicht mehr":`This world no longer exists`,Angeheftet:`Pinned`,Anheften:`Pin`,"Angeheftete Orte fallen nie von selbst aus der Liste.":`Pinned places never drop off the list on their own.`,Löschen:`Delete`,"Wirklich löschen?":`Really delete?`,Spielwiese:`Playground`,"Vorige Welt":`Previous world`,"Neue Welt":`New world`,Zurücksetzen:`Reset`,"Nummer der Welt":`World number`,"Nr.":`No.`,"Farben würfeln":`Random colours`,Farbdichte:`Colour density`,Helligkeit:`Brightness`,Sättigung:`Saturation`,Farbwandern:`Colour drift`,aus:`off`,Effekte:`Effects`,"{name}, Stärke":`{name}, strength`,Form:`Shape`,Leuchten:`Glow`,"Farbiger Nebel":`Coloured fog`,Umgebungsverdeckung:`Ambient occlusion`,"Weiche Schatten":`Soft shadows`,"Schwebende Partikel":`Floating particles`,Leuchtspur:`Light trail`,Tiefenunschärfe:`Depth of field`,Kaleidoskop:`Kaleidoscope`,Klassisch:`Classic`,Polarlicht:`Aurora`,Glut:`Embers`,Neon:`Neon`,Tiefsee:`Deep sea`,Smaragd:`Emerald`,Abendrot:`Sunset`,Gletscher:`Glacier`,Pfau:`Peacock`,Kupfer:`Copper`,Bonbon:`Candy`,Gift:`Poison`,Zufall:`Random`,Potenz:`Power`,Drehung:`Rotation`,Neigung:`Tilt`,Lochgröße:`Hole size`,Streckung:`Stretch`,Versatz:`Offset`,Maßstab:`Scale`,Kern:`Core`,Faltung:`Fold`,Verdrehung:`Twist`,Kugel:`Sphere`,Spiralwinkel:`Spiral angle`,Öffnung:`Opening`,Höhe:`Height`,Säulen:`Columns`,Steilheit:`Steepness`,Stufen:`Steps`,Stufenzahl:`Number of steps`,"c waagerecht":`c horizontal`,"c senkrecht":`c vertical`,"Vierte Dimension":`Fourth dimension`,Aufschnitt:`Cutaway`,Mandelbulb:`Mandelbulb`,"Menger-Schwamm":`Menger Sponge`,Mandelbox:`Mandelbox`,"Sierpinski-Tetraeder":`Sierpinski Tetrahedron`,Koralle:`Coral`,Wolkenfels:`Cloud Rock`,"Kleinsches Fraktal":`Kleinian Fractal`,"Mandelbrot-Landschaft":`Mandelbrot Landscape`,"Quaternionen-Julia":`Quaternion Julia`,"Mandelbrot-Menge":`Mandelbrot set`,Seepferdchental:`Seahorse Valley`,"Erster Ableger":`First minibrot`,"Zehn Milliarden":`Ten billion`,"Tiefer als 64 Bit":`Deeper than 64 bits`,"Tiefer als 32 Bit mit Exponent":`Deeper than 32 bits with exponent`,"Zehn hoch hundert":`Ten to the hundred`,"Zehn hoch dreihundert":`Ten to the three hundred`,"Zehn hoch sechshundert":`Ten to the six hundred`,"Zehn hoch tausend":`Ten to the thousand`,"Julia-Mengen":`Julia sets`,"Newton-Fraktal":`Newton fractal`,"Burning Ship":`Burning Ship`,"Zum Hineinzoomen · bis 10¹⁰⁰⁰-fach":`Made for zooming · up to 10¹⁰⁰⁰×`,"Form frei wählbar · bis 10¹⁰⁰⁰-fach":`Pick your own shape · up to 10¹⁰⁰⁰×`,"Masten und Türme · bis 10¹⁰⁰⁰-fach":`Masts and towers · up to 10¹⁰⁰⁰×`,"Gleichung frei wählbar · bis 10¹⁰⁰⁰-fach":`Pick your own equation · up to 10¹⁰⁰⁰×`,Sonnenrad:`Sun wheel`,Wolkenblüten:`Cloud blossoms`,Doppelspirale:`Double spiral`,"Das Auge":`The eye`,Brandung:`Surf`,Strudel:`Whirlpool`,Schneestern:`Snow star`,Filigran:`Filigree`,Galaxie:`Galaxy`,Drache:`Dragon`,Kaninchen:`Rabbit`,"Das brennende Schiff":`The burning ship`,Takelage:`Rigging`,Armada:`Armada`,Leuchtturm:`Lighthouse`,Kathedrale:`Cathedral`,Hafen:`Harbour`,Ornament:`Ornament`,Federn:`Feathers`,"Ringe in der Tiefe":`Rings in the deep`,Perlenketten:`Strings of pearls`,Seesterne:`Starfish`,Pfauenauge:`Peacock eye`,Schneckenhäuser:`Snail shells`,Sonnenblumen:`Sunflowers`,"Schwarze Insel":`Black island`,Mosaik:`Mosaic`,Muscheln:`Seashells`,"Das Bild steht still. Was du hier änderst, gilt nur fürs Foto.":`The picture is frozen. Changes here only affect the photo.`,"Orb zeigen":`Show orb`,"Licht des Orbs":`Orb light`,"Schärfe liegt":`Focus`,"Entfernung der Schärfe":`Focus distance`,vorn:`near`,Mitte:`middle`,hinten:`far`,Details:`Detail`,"wie im Flug":`as in flight`,fein:`fine`,"sehr fein":`very fine`,"H blendet diese Leiste aus und wieder ein.":`H hides this panel and brings it back.`,"Esc · Menü":`Esc · Menu`,"Treiben lassen · T oder Steuern beendet":`Drifting · T or steering ends it`,"Die Maus ließ sich nicht einfangen. Zum Umsehen ziehen.":`The mouse could not be captured. Drag to look around.`,"Der Tiefenzoom ließ sich nicht starten.":`Deep Zoom could not be started.`,"Tempo {n}":`Speed {n}`,"Bild gespeichert":`Picture saved`,"Das Bild ließ sich nicht speichern.":`The picture could not be saved.`,"Kein Platz mehr: erst einen Lieblingsort löschen oder lösen.":`No room left: delete or unpin a favourite first.`,"Ort gemerkt. Der älteste ist dafür entfallen.":`Place saved. The oldest one made room for it.`,"Ort gemerkt":`Place saved`,"Diesen Ort gibt es in dieser Fassung nicht mehr.":`This place no longer exists in this version.`,"Dieser Ort sieht heute anders aus. Es geht am Start weiter.":`This place looks different now. You continue from the start.`,"Die Welt wird geladen":`Loading the world`,"Das Bild wird scharf":`Sharpening the picture`,"Das Bild wird scharf · {n}":`Sharpening the picture · {n}`," · tiefer geht es hier nicht":` · this is as deep as it goes`,"Mausrad zoomt · ziehen verschiebt · Leertaste: Dauerfahrt · 1 bis 9: Orte · P: Palette · O: Ort merken · Esc: Menü":`Wheel zooms · drag moves · Space: cruise · 1 to 9: places · P: palette · O: save place · Esc: menu`,"Palette: {name}":`Palette: {name}`,"Licht an":`Light on`,"Licht aus":`Light off`,"Fäden an":`Threads on`,"Fäden aus":`Threads off`,"{n} %":`{n}%`,"{x}-fach":`{x}×`,"{x}-fach vergrößert":`Magnified {x}×`," Millionen":` million`," Milliarden":` billion`," Billionen":` trillion`," Billiarden":` quadrillion`,"Was ist das?":`What is this?`,"Die Formel":`The formula`,"So entsteht es":`How it is made`,"Woher es kommt":`Where it comes from`,"Wusstest du?":`Did you know?`,"Wo sind wir gerade?":`Where are we now?`,"J blättert weiter · G blendet aus":`J turns the page · G hides this`,"I blendet aus":`I hides this`,"Am Start":`At the start`,keine:`none`,Vergrößerung:`Magnification`,Ebene:`Level`,"{n}, jede {x}-mal kleiner":`{n}, each {x} times smaller`,"Adresse deiner Zelle":`Address of your cell`,"drei Zahlen mit bis zu {n} Stellen":`three numbers with up to {n} digits`,"Strahl in der Mitte":`Ray at the centre`,"trifft nach {n} Schritten":`hits after {n} steps`,"frei nach {n} Schritten":`clear after {n} steps`,"nach {n} Schritten unterwegs":`still going after {n} steps`,"Strahlen je Bild":`Rays per frame`,"Schritte je Strahl":`Steps per ray`,"höchstens {n}":`{n} at most`,"unter dem Mauszeiger":`under the mouse pointer`,"in der Bildmitte":`at the centre`,"c unter dem Mauszeiger":`c under the mouse pointer`,"c in der Bildmitte":`c at the centre`,"z nach Runde {n}":`z after round {n}`,"Dieser Punkt":`This point`,"entkommt nach {n} Runden":`escapes after {n} rounds`,"ist nach {n} Runden noch da":`is still here after {n} rounds`,"Gerechnet mit":`Computed with`,"{n} Nachkommastellen":`{n} decimal places`,"Runden je Bildpunkt":`Rounds per pixel`,"bis zu {n}":`up to {n}`,"Genau gerechnete Bahn":`Exactly computed orbit`,"{n} Runden":`{n} rounds`,Leistungsanzeige:`Performance display`,"Bilder pro Sekunde":`Frames per second`,"GPU-Zeit":`GPU time`,"davon Strahlen":`of that, rays`,"Interne Auflösung":`Internal resolution`,Grafikkarte:`Graphics card`,"Es rechnet der Prozessor statt einer Grafikkarte. Schalte die Grafikbeschleunigung im Browser ein.":`The processor is doing the work instead of a graphics card. Turn on graphics acceleration in your browser.`,"Es läuft die Prozessorgrafik. Steckt eine schnellere Karte im PC: Windows-Einstellungen, System, Bildschirm, Grafik, den Browser auswählen, „Hohe Leistung“ einstellen, Browser neu starten.":`The integrated graphics are in use. If your PC has a faster card: Windows Settings, System, Display, Graphics, select the browser, choose “High performance”, then restart the browser.`,"davon Rechnen":`of that, computing`,"Teststrecke starten":`Start test track`,"Teststrecke läuft …":`Test track running …`,"Durchschnitt {n} Bilder pro Sekunde. ":`Average {n} frames per second. `,"Bildzeit {avg} ms, langsamstes Prozent ab {p99} ms, schlechteste {max} ms. ":`Frame time {avg} ms, slowest percent from {p99} ms, worst {max} ms. `,"GPU {avg} ms, schlechteste {max} ms. ":`GPU {avg} ms, worst {max} ms. `,"Interne Auflösung im Mittel {n}.":`Average internal resolution {n}.`,"Dieser Browser kann Mandelnaut nicht anzeigen":`This browser cannot show Mandelnaut`,"Mandelnaut braucht WebGPU, und das ist hier nicht verfügbar.":`Mandelnaut needs WebGPU, which is not available here.`,"Öffne die Seite in einer aktuellen Version von Chrome oder Edge, auf dem Mac auch in Safari ab Version 26. Unter Linux muss WebGPU je nach Browser erst eingeschaltet werden.":`Open the page in a current version of Chrome or Edge, or on a Mac in Safari 26 or later. On Linux, some browsers need WebGPU to be turned on first.`,"Die Seite muss über localhost oder https geöffnet sein.":`The page must be opened via localhost or https.`,"Der Browser findet keine nutzbare Grafikkarte":`The browser cannot find a usable graphics card`,"Prüfe in den Browser-Einstellungen unter „System“, ob die Grafikbeschleunigung eingeschaltet ist, und starte den Browser danach neu.":`Check in the browser settings under “System” that graphics acceleration is turned on, then restart the browser.`,"Hilft das nicht, aktualisiere den Grafiktreiber.":`If that does not help, update your graphics driver.`,"Die Grafikkarte konnte nicht geöffnet werden":`The graphics card could not be opened`,"Schließe andere Programme, die die Grafikkarte stark nutzen, und lade die Seite neu.":`Close other programs that use the graphics card heavily, then reload the page.`,"Die Verbindung zur Grafikkarte ist mehrmals abgebrochen":`The connection to the graphics card was lost several times`,"Mandelnaut hat neu gestartet, aber das Problem kam wieder.":`Mandelnaut restarted, but the problem came back.`,"Schließe andere Programme, die die Grafikkarte nutzen, und lade die Seite neu. Ein aktueller Grafiktreiber hilft oft.":`Close other programs that use the graphics card, then reload the page. An up-to-date graphics driver often helps.`,"Mandelnaut konnte nicht starten":`Mandelnaut could not start`,"Lade die Seite neu. Die Einzelheiten stehen in der Browser-Konsole.":`Reload the page. The details are in the browser console.`,"Neu laden":`Reload`},gm={"Ein Versuch, das berühmte Apfelmännchen in den Raum zu holen: eine Knolle, auf der Knollen wachsen, auf denen wieder Knollen wachsen.":`An attempt to bring the famous Mandelbrot set into 3D: a bulb with bulbs growing on it, and on those, yet more bulbs.`,"Jeder Punkt im Raum wird einzeln geprüft. Er heißt c und ist zugleich der Start. Eine Runde nimmt den Abstand zur Mitte hoch n und die beiden Richtungswinkel mal n, dann kommt c dazu. Das wiederholt sich. Bleibt das Ergebnis für immer in der Nähe, gehört c zur Knolle. Fliegt es davon, ist dort leerer Raum. Der Regler Potenz ist das n.":`Every point in space is checked on its own. It is called c and is also the start. One round raises the distance from the centre to the power n and multiplies the two direction angles by n, then adds c. This repeats. If the result stays nearby forever, c belongs to the bulb. If it flies off, there is only empty space. The Power slider is that n.`,"Winkel mal n heißt: Der Raum wird mehrfach um die Mitte gewickelt. Weit entfernte Stellen landen so am selben Ort, und jede Beule trägt wieder Beulen. Die Regler Drehung und Neigung zählen in jeder Runde einen festen Winkel dazu: Drehung um die Achse der Knolle herum, Neigung zur Achse hin oder von ihr weg.":`Multiplying angles by n wraps space around the centre several times. Places far apart end up in the same spot, and every bump carries more bumps. The Rotation and Tilt sliders add a fixed angle in every round: Rotation goes around the axis of the bulb, Tilt goes towards the axis or away from it.`,"Von einer Mandelbrot-Menge im Raum träumte der Mathematiker und Autor Rudy Rucker schon Ende der 1980er. Daniel White stellte 2007 die Formel mit den Winkeln vor, Paul Nylander schlug höhere Potenzen vor. 2009 entstanden so die ersten Bilder der Knolle mit Potenz 8.":`The mathematician and author Rudy Rucker was already dreaming of a Mandelbrot set in 3D in the late 1980s. Daniel White presented the formula with the angles in 2007, and Paul Nylander suggested higher powers. This led to the first pictures of the bulb with power 8 in 2009.`,"Eine echte Mandelbrot-Menge in 3D gibt es nicht. Die Rechnung braucht Zahlen, die man malnehmen kann wie Punkte auf einem Blatt. Für Punkte im Raum gibt es so ein Malnehmen nicht. Die Mandelbulb behilft sich mit Winkeln.":`There is no true Mandelbrot set in 3D. The maths needs numbers that multiply the way points on a sheet of paper can. Points in space have no such multiplication. The Mandelbulb makes do with angles.`,"Die flache Mandelbrot-Menge rechnet mit Potenz 2. Im Raum entsteht die knollige Form mit ihren feinen Details erst bei höheren Potenzen. Die meisten Bilder nutzen die 8. Der Regler Potenz zeigt dir die anderen.":`The flat Mandelbrot set uses power 2. In 3D, the bulbous shape with its fine details only appears at higher powers. Most pictures use 8. The Power slider shows you the others.`,"Daniel White nannte die echte Mandelbrot-Menge im Raum den Heiligen Gral der Fraktale. Die Mandelbulb beschrieb er als möglichen Kandidaten. Ob sie es wirklich ist, ließ er offen.":`Daniel White called the true Mandelbrot set in 3D the Holy Grail of fractals. He described the Mandelbulb as a possible candidate. Whether it really is the one, he left open.`,"Im Trickfilm „Baymax“ (Big Hero 6, 2014) fliegen die Helden am Ende durch ein Portal. Dessen Inneres hat Disney aus einer Abwandlung der Mandelbulb gebaut.":`At the end of the animated film “Big Hero 6” (2014), the heroes fly through a portal. Disney built the inside of it from a variation of the Mandelbulb.`,"Hier gibt es keine Dreiecke und kein Modell. Für jeden Bildpunkt tastet sich ein Strahl vor, und eine Formel sagt ihm, wie weit er gefahrlos gehen darf. Die Idee ist von 1989: John C. Hart und Kollegen zeichneten so Fraktale im Raum.":`There are no triangles here and no model. For every pixel, a ray feels its way forward, and a formula tells it how far it can safely go. The idea dates from 1989, when John C. Hart and colleagues drew fractals in 3D this way.`,"Die Formel verzerrt kleine Formen. Fachleute sagen: Sie ist nicht winkeltreu. Tief unten werden die Muster deshalb lang gezogen wie Teig. Die flache Mandelbrot-Menge kennt das nicht, dort behält jede Vergrößerung ihre Form.":`The formula distorts small shapes. Experts say it is not conformal. Deep down, the patterns get stretched like dough. The flat Mandelbrot set does not have this problem: there, every magnification keeps its shape.`,"Anders als im Menger-Schwamm ist hier irgendwann Schluss. Etwa beim Milliardenfachen reichen die Zahlen des Rechners nicht mehr aus, um zwei Nachbarpunkte zu unterscheiden.":`Unlike in the Menger Sponge, there is an end to it here. At around a billion times, the computer’s numbers are no longer fine enough to tell two neighbouring points apart.`,"Ein Würfel, aus dem immer wieder die Mitte herausgebohrt wird. Am Ende ist fast nichts mehr da, und trotzdem hält alles zusammen.":`A cube whose middle gets drilled out again and again. In the end there is almost nothing left, and yet it all holds together.`,"Teile einen Würfel in 3 mal 3 mal 3 kleine Würfel, also 27. Nimm den in der Mitte heraus und die sechs in den Mitten der Seiten. 20 bleiben. Mit jedem der 20 machst du dasselbe, und wieder, und wieder. Der Regler Lochgröße legt fest, wie breit die Schächte sind. Das Original nimmt ein Drittel.":`Divide a cube into 3 by 3 by 3 small cubes, 27 in all. Take out the one in the centre and the six in the middle of the faces. 20 remain. Do the same with each of those 20, and again, and again. The Hole size slider sets how wide the shafts are. The original uses one third.`,"Nach einer Runde sind es 20 Würfel, nach zwei 400, nach drei 8000. Jede Runde bohrt neue, dreimal feinere Schächte in alles, was noch steht. In dieser App hört das nie auf: Fliegst du in einen Schacht, ist die nächste Ebene schon da. Streckung macht die Löcher länglich, Versatz schiebt sie aus der Mitte.":`After one round there are 20 cubes, after two 400, after three 8,000. Every round drills new shafts, three times finer, into everything still standing. In this app it never stops: fly into a shaft and the next level is already there. Stretch makes the holes longer, Offset moves them away from the middle.`,"Der österreichische Mathematiker Karl Menger beschrieb den Schwamm 1926. Er suchte keine schöne Form. Er wollte klären, was eine Kurve eigentlich ist und welche Dimension sie hat. Der Schwamm war sein Beweisstück.":`The Austrian mathematician Karl Menger described the sponge in 1926. He was not looking for a pretty shape. He wanted to work out what a curve really is and what dimension it has. The sponge was his exhibit.`,"Jede Runde lässt nur 20 von 27 Teilen stehen. Der Rauminhalt schrumpft so gegen null, die Oberfläche wächst über alle Grenzen. Am Ende steht ein Körper fast ohne Stoff, aber mit unendlich viel Wand.":`Each round leaves only 20 of 27 parts standing. So the volume shrinks towards zero, while the surface grows beyond all limits. What you get is a solid with almost no substance but infinitely much wall.`,"Mathematiker geben dem klassischen Schwamm die Dimension 2,727. Das heißt: mehr als eine Fläche, weniger als ein Körper. Dreimal so groß gebaut, besteht er aus 20 Kopien seiner selbst. Eine Fläche bräuchte 9, ein voller Würfel 27.":`Mathematicians give the classic sponge the dimension 2.727. That means more than a surface, less than a solid. Built three times as big, it consists of 20 copies of itself. A surface would need 9, a full cube 27.`,"Menger bewies: Jede Kurve, die man sich ausdenken kann, egal wie verzweigt oder verschlungen, passt verbogen in diesen Schwamm. Er heißt deshalb auch universelle Kurve.":`Menger proved that every curve you can think of, however branched or tangled, fits into this sponge if you bend it. That is why it is also called a universal curve.`,"Schneidet man den Schwamm schräg durch die Mitte, quer zur Linie von Ecke zu Ecke, erscheint ein Sechseck voller sechszackiger Sterne. Aufgefallen ist das erst 2007.":`Cut the sponge at a slant through the centre, at right angles to the line from corner to corner, and you get a hexagon full of six-pointed stars. Nobody noticed until 2007.`,"Jede Außenseite zeigt ein bekanntes Muster: ein Quadrat mit einem Loch in der Mitte, drumherum acht kleinere Löcher, und so weiter. Es heißt Sierpinski-Teppich. Der Schwamm ist seine Fassung im Raum.":`Each outer face shows a well-known pattern: a square with a hole in the middle, eight smaller holes around it, and so on. It is called the Sierpinski carpet. The sponge is its 3D version.`,"Im Oktober 2014 falteten Menschen an rund 20 Orten der Welt je einen Schwamm der dritten Stufe aus Visitenkarten, 8000 Würfel pro Schwamm. Zusammen gedacht ergeben sie einen Schwamm der vierten Stufe. Das Projekt hieß MegaMenger.":`In October 2014, people at around 20 places across the world each folded a level three sponge out of business cards, 8,000 cubes per sponge. Put together in your mind, they make a level four sponge. The project was called MegaMenger.`,"Die App merkt sich deinen Ort als Nummer des Würfels, mit beliebig vielen Stellen. Deshalb kannst du tiefer fliegen, als gewöhnliche Rechnerzahlen reichen. Jede Ebene ist dreimal kleiner als die vorige, und es kommt immer noch eine.":`The app remembers where you are as the number of your cube, with as many digits as it takes. That lets you fly deeper than ordinary computer numbers can reach. Each level is three times smaller than the last, and there is always another.`,"Ein Würfel voller Hallen, Bögen und Türme. Er entsteht aus drei Handgriffen: falten, umstülpen, vergrößern.":`A cube full of halls, arches and towers. It takes just three moves to make: fold, turn inside out, enlarge.`,"Eine Runde hat vier Schritte. Kasten: Was über eine Wand hinausragt, wird an ihr zurückgeklappt. Kugel: Was nahe der Mitte liegt, wird nach außen gestülpt. Dann wird alles mit dem Maßstab vergrößert. Zuletzt kommt der Startpunkt c dazu. Punkte, die dabei für immer in der Nähe bleiben, bilden die Mandelbox.":`One round has four steps. Box: whatever sticks out past a wall is folded back at it. Sphere: whatever lies near the centre is turned outwards. Then everything is enlarged by the Scale. Last, the starting point c is added. The points that stay nearby forever make up the Mandelbox.`,"Falten und Vergrößern arbeiten gegeneinander: Das eine holt Punkte zurück, das andere treibt sie fort. Wo es knapp ausgeht, entstehen Kanten und Muster in jeder Größe. Die Kastenfaltung bringt die geraden Mauern, die Kugelfaltung die runden Kuppeln und Nischen.":`Folding and enlarging work against each other: one brings points back, the other drives them away. Where it is a close call, edges and patterns appear at every size. The box fold makes the straight walls, the sphere fold makes the round domes and niches.`,"Tom Lowe fand die Mandelbox 2010. Der Name verbindet Mandelbrot mit Box: Wie bei der Mandelbrot-Menge wird für jeden Startpunkt geprüft, ob er entkommt. Nur wird hier gefaltet statt malgenommen.":`Tom Lowe found the Mandelbox in 2010. The name joins Mandelbrot and box: as with the Mandelbrot set, every starting point is checked to see if it escapes. But here it is folded instead of multiplied.`,"Die Regler stehen am Anfang auf den Werten, die als Standard der Mandelbox gelten: Maßstab 2, Kern 0,5 und Faltung 1.":`The sliders start at the values regarded as standard for the Mandelbox: Scale 2, Core 0.5 and Fold 1.`,"Der Regler Kern ist der innere Rand der Kugelfaltung. Was näher an der Mitte liegt, wird nicht umgestülpt, sondern nur vergrößert. Beim Wert 0,5 auf das Vierfache.":`The Core slider is the inner edge of the sphere fold. Anything closer to the centre is not turned inside out, only enlarged. At a value of 0.5, it becomes four times as big.`,"Die Rechnung braucht kein Malnehmen von Punkten, nur Klappen, Stülpen und Strecken. Deshalb gibt es die Mandelbox in jeder Dimension, auch in vier oder fünf. Gezeichnet wird sie meist in drei.":`The maths never has to multiply points, only fold, turn inside out and stretch. That is why the Mandelbox exists in every dimension, even in four or five. It is mostly drawn in three.`,"Die Kastenfaltung kannst du dir mit Papier vorstellen: Ein Streifen, der über die Tischkante ragt, wird an der Kante zurückgeklappt. Hier passiert das in allen drei Richtungen zugleich.":`You can picture the box fold with paper: a strip that sticks out over the edge of a table is folded back at the edge. Here that happens in all three directions at once.`,"Die Welt hat keinen Boden. Jede Mauer löst sich beim Näherkommen in neue Hallen auf. Die App wechselt dabei unbemerkt die Ebene und rechnet deinen Ort mit beliebig vielen Stellen.":`This world has no floor. As you get closer, every wall dissolves into new halls. The app switches levels without you noticing and computes your position with as many digits as it takes.`,"Das Bild entsteht ohne Dreiecke. Jeder Strahl fragt eine Formel, wie weit die nächste Wand mindestens entfernt ist, und springt so weit. Die Formel nennt lieber zu wenig als zu viel. Sonst schösse der Strahl durch eine Wand, und du sähest Löcher.":`The picture is made without triangles. Each ray asks a formula how far away the next wall is at the very least, and jumps that far. The formula would rather say too little than too much. Otherwise the ray would shoot through a wall and you would see holes.`,"Eine Mandelbox, die sich in jeder Runde umdreht. Statt Mauern wachsen Höhlen, Waben und Äste wie in einem Riff.":`A Mandelbox that flips over in every round. Instead of walls, it grows caves, honeycombs and branches, like a reef.`,"Dieselben Schritte wie in der Mandelbox: an den Wänden eines Kastens zurückklappen, an einer Kugel umstülpen, vergrößern, Startpunkt dazu. Der Unterschied ist das Minus vor dem Maßstab. Es wirft jeden Punkt in jeder Runde durch die Mitte auf die gegenüberliegende Seite.":`The same steps as in the Mandelbox: fold back at the walls of a box, turn inside out at a sphere, enlarge, add the starting point. The difference is the minus in front of the Scale. In every round, it throws each point through the centre to the opposite side.`,"Das ständige Hin und Her durch die Mitte bricht die geraden Fluchten der Mandelbox auf. Übrig bleiben rauere, gewachsen wirkende Formen: Höhlen, Waben, Verästelungen. Beim Maßstab −1,5 ist die Welt besonders dicht gepackt.":`The constant back and forth through the centre breaks up the straight lines of the Mandelbox. What remains are rougher shapes that look as if they had grown: caves, honeycombs, branches. At Scale −1.5, this world is packed especially densely.`,"Die Rechnung stammt von Tom Lowe, der 2010 die Mandelbox fand. Dem Maßstab −1,5 widmet er auf seiner Seite ein eigenes Kapitel, weil dort besonders viele verschiedene Formen stecken. Den Namen Koralle hat diese App vergeben.":`The maths comes from Tom Lowe, who found the Mandelbox in 2010. He gives Scale −1.5 a chapter of its own on his website, because it holds an especially large variety of shapes. The name Coral was given by this app.`,"Ein einziges Vorzeichen trennt diese Welt von der Mandelbox. Dieselben Schritte, dieselben Regler, nur ein Minus vor dem Maßstab. Mehr braucht es nicht für eine völlig andere Landschaft.":`A single sign separates this world from the Mandelbox. Same steps, same sliders, just a minus in front of the Scale. That is all it takes for a completely different landscape.`,"Tom Lowe zeigt in der Box mit Maßstab −1,5 Stellen, die anderen bekannten Fraktalen ähneln: Schneeflocken mit gezackten Rändern, feinen Staub aus Punkten und Muster aus lauter Kreisen wie im Kleinschen Fraktal.":`In the box with Scale −1.5, Tom Lowe shows places that resemble other well-known fractals: snowflakes with jagged edges, fine dust made of points, and patterns made of nothing but circles, as in the Kleinian Fractal.`,"Warum gerade −1,5? Lowe schreibt: Der Wert ist gerade klein genug, dass an den Ecken keine losen Kästen mehr schweben, und die Box wird viel dichter.":`Why −1.5 of all numbers? Lowe writes that the value is just small enough that no loose boxes float at the corners any more, and the box becomes much denser.`,"Bei negativem Maßstab ist die Welt immer gleich groß: viermal die Faltgrenze von Kante zu Kante. Bei positivem Maßstab wächst oder schrumpft sie mit dem Regler.":`With a negative Scale, this world is always the same size: four times the folding limit from edge to edge. With a positive Scale, it grows or shrinks with the slider.`,"Das Verfahren, mit dem das Bild entsteht, heißt Sphere Tracing. Der Strahl denkt sich an jeder Stelle eine Kugel aus freiem Raum und springt bis an ihren Rand. John C. Hart hat es 1996 unter diesem Namen beschrieben.":`The method that makes the picture is called sphere tracing. At every spot, the ray imagines a sphere of free space and jumps to its edge. John C. Hart described it under this name in 1996.`,"Auch hier gibt es keinen Grund. Jede Wabe besteht aus kleineren Waben. Fliegst du hinein, rechnet die App die nächste Ebene einfach weiter.":`There is no bottom here either. Every honeycomb is made of smaller honeycombs. Fly into one, and the app simply computes the next level.`,"Eine Pyramide aus vier kleineren Pyramiden, die wieder aus vier kleineren bestehen. Und so weiter, ohne Ende.":`A pyramid made of four smaller pyramids, each made of four smaller ones again. And so on, without end.`,"Drei unsichtbare Spiegel klappen jeden Punkt in dieselbe Ecke des Raums. Dann wird alles von einer Spitze der Pyramide aus vergrößert, am Anfang auf das Doppelte. Das wiederholt sich. Punkte, die dabei nie davonfliegen, gehören zur Figur. Die Regler Drehung und Verdrehung drehen den Raum vor und nach dem Spiegeln.":`Three invisible mirrors fold every point into the same corner of space. Then everything is enlarged from one tip of the pyramid, at first to double the size. This repeats. Points that never fly off belong to the figure. The Rotation and Twist sliders turn space before and after the mirroring.`,"Das Verdoppeln macht aus jeder Pyramide vier halb so große an ihren Ecken. Die Mitte bleibt leer. Die Spiegel sorgen dafür, dass alle vier Ecken gleich behandelt werden. Schon kleine Drehungen verbiegen die klare Pyramide zu Kristallen und Blüten.":`The doubling turns each pyramid into four at its corners, each half the size. The middle stays empty. The mirrors make sure that all four corners are treated alike. Even small rotations bend the clean pyramid into crystals and blossoms.`,"Der polnische Mathematiker Wacław Sierpiński beschrieb 1915 das Dreieck, das seinen Namen trägt. Diese Pyramide ist dessen Fassung im Raum. Das Muster selbst ist viel älter: Es schmückt schon Steinböden des 13. Jahrhunderts in Italien.":`The Polish mathematician Wacław Sierpiński described the triangle that bears his name in 1915. This pyramid is its 3D version. The pattern itself is much older: it already decorates 13th-century stone floors in Italy.`,"Diese Figur hat genau die Dimension 2, wie ein Blatt Papier. Doppelt so groß gebaut, besteht sie aus 4 Kopien ihrer selbst. Genau das gilt auch für ein Quadrat. Dabei steht sie im Raum und ist fast überall leer.":`This figure has a dimension of exactly 2, like a sheet of paper. Built twice as big, it consists of 4 copies of itself. The same is true of a square. And yet it stands in 3D space and is empty almost everywhere.`,"Mit jeder Runde halbiert sich der Rauminhalt und geht gegen null. Die Oberfläche bleibt dagegen in jeder Runde exakt gleich groß: Vier halb so große Pyramiden haben zusammen so viel Fläche wie die eine große.":`With every round, the volume halves and heads towards zero. The surface, however, stays exactly the same size in every round: four pyramids of half the size have as much surface together as the one big one.`,"Von der richtigen Seite beleuchtet, wirft die löchrige Pyramide einen Schatten ohne ein einziges Loch: ein volles Quadrat.":`Lit from the right side, this pyramid full of holes casts a shadow without a single hole: a full square.`,"Das flache Sierpinski-Dreieck steckt im Pascalschen Dreieck, in dem jede Zahl die Summe der beiden über ihr ist. Färbst du alle ungeraden Zahlen ein, erscheint das Muster.":`The flat Sierpinski triangle hides in Pascal’s triangle, where every number is the sum of the two above it. Colour in all the odd numbers and the pattern appears.`,"Ein Würfelspiel zeichnet das Dreieck von selbst: Nimm drei Ecken und einen Punkt. Würfle eine Ecke aus, geh die halbe Strecke zu ihr, setz einen Punkt. Nach ein paar tausend Würfen steht das Muster da. Das Verfahren heißt Chaos-Spiel.":`A dice game draws the triangle all by itself: take three corners and a point. Roll to pick a corner, go half the way towards it, draw a point. After a few thousand rolls, the pattern is there. The method is called the chaos game.`,"Die Spiegel-Methode hinter dieser Welt hat 2010 ein Nutzer namens knighty im Forum Fractal Forums vorgestellt. Mit ihr lässt sich die Pyramide per Regler verdrehen.":`The mirror method behind this world was presented in 2010 by a user called knighty on the forum Fractal Forums. It lets you twist the pyramid with a slider.`,"Die Welt ist endlos: In jeder Ecke sitzt wieder eine ganze Pyramide. Die App halbiert beim Eintauchen unbemerkt ihren Maßstab, immer wieder.":`This world is endless: in every corner sits another whole pyramid. As you dive in, the app halves its scale without you noticing, again and again.`,"Ein Fels wie aus Blumenkohl oder Gewitterwolken. Gebaut aus Spiegeln, einer kleinen Drehung und einer Lupe.":`A rock like cauliflower or thunderclouds. Built from mirrors, a small rotation and a magnifying glass.`,"Spiegel klappen jeden Punkt in einen schmalen Keil des Raums. Dann wird er ein kleines Stück gedreht. Zuletzt wird alles von einer Ecke aus vergrößert. Das wiederholt sich. Ohne die Drehung käme eine Doppelpyramide aus sechs kleineren Doppelpyramiden heraus, sauber und kantig.":`Mirrors fold every point into a narrow wedge of space. Then it is rotated a little. Last, everything is enlarged from one corner. This repeats. Without the rotation, you would get a double pyramid made of six smaller double pyramids, clean and sharp-edged.`,"Durch die Drehung passen die Kopien nicht mehr sauber aufeinander. Jede Runde setzt sie ein wenig schief an. Aus geraden Kanten werden Knubbel auf Knubbeln, wie die Röschen eines Blumenkohls. Der Regler Neigung hat nur ein schmales Band: Außerhalb davon zerfällt der Fels zu Staub.":`Because of the rotation, the copies no longer fit together neatly. Every round puts them on slightly crooked. Straight edges turn into knobs upon knobs, like the florets of a cauliflower. The Tilt slider has only a narrow range: outside it, the rock crumbles to dust.`,"Name und Rezept stammen aus dieser App. Die Technik heißt Kaleidoscopic IFS, kurz KIFS: spiegeln wie im Kaleidoskop, drehen, vergrößern. Vorgestellt hat sie 2010 ein Nutzer namens knighty im Forum Fractal Forums.":`The name and the recipe come from this app. The technique is called Kaleidoscopic IFS, or KIFS for short: mirror as in a kaleidoscope, rotate, enlarge. It was presented in 2010 by a user called knighty on the forum Fractal Forums.`,"Ein Kaleidoskop macht mit Spiegeln aus wenigen Glasstückchen ein ganzes Muster. Hier passiert dasselbe im Raum, nur wird nach jedem Spiegeln vergrößert und von vorn begonnen.":`A kaleidoscope uses mirrors to turn a few bits of glass into a whole pattern. The same happens here in 3D, but after each mirroring everything is enlarged and it starts over.`,"knighty zeigte mit derselben Technik gleich eine ganze Familie: Fassungen aller fünf regelmäßigen Körper, von der Pyramide bis zum Zwanzigflächner, und auch den Menger-Schwamm.":`With the same technique, knighty showed a whole family at once: versions of all five regular solids, from the pyramid to the one with twenty faces, and the Menger Sponge as well.`,"Dreh den Regler Drehung nur um ein paar Grad. Weil sich jede Abweichung in jeder Runde wiederholt und dabei vergrößert wird, sieht die ganze Welt danach anders aus.":`Move the Rotation slider by just a few degrees. Every deviation repeats in every round and is enlarged each time, so the whole world looks different afterwards.`,"Echter Blumenkohl ist selbst fast ein Fraktal: Jedes Röschen sieht aus wie der ganze Kopf im Kleinen. Am deutlichsten zeigt das die Sorte Romanesco. Nur hört die Natur nach ein paar Stufen auf.":`Real cauliflower is almost a fractal itself: each floret looks like the whole head in miniature. The Romanesco variety shows it best. But nature stops after a few steps.`,"Dieser Fels hört nicht auf. Jeder Knubbel trägt wieder Knubbel, so tief du auch fliegst.":`This rock does not stop. Every knob carries more knobs, no matter how deep you fly.`,"Gezeichnet wird ohne Modell: Eine Formel schätzt für jeden Punkt im Raum, wie weit der Fels mindestens entfernt ist. Mehr braucht der Strahl nicht, um sich heranzutasten.":`It is drawn without a model: for every point in space, a formula estimates how far away the rock is at the very least. That is all the ray needs to feel its way closer.`,"Eine endlose Halle aus Spiegeln. In ihrer Mitte hängt eine Kugel, und in der steckt dieselbe Halle noch einmal, umgestülpt.":`An endless hall of mirrors. A sphere hangs in the middle, and inside it is the same hall once more, turned inside out.`,"Die Wände eines Kastens sind Spiegel und klappen jeden Punkt in den Raum zurück. In der Mitte sitzt eine Kugel. Sie stülpt um: Was knapp unter ihrer Oberfläche liegt, bleibt fast dort. Was tief innen liegt, fliegt weit hinaus. Das wiederholt sich, bis der Punkt außerhalb der Kugel zur Ruhe kommt.":`The walls of a box are mirrors and fold every point back into the room. In the middle sits a sphere. It turns things inside out: what lies just below its surface stays almost there. What lies deep inside flies far out. This repeats until the point comes to rest outside the sphere.`,"Draußen stehen Boden, Decke und Säulen. Die Kugel ist ein Tor: In ihr steckt die ganze Halle noch einmal, nach innen gestülpt, samt ihrer eigenen Kugel. Darin wieder eine, ohne Ende. Die Perlenketten und Blasen an den Wänden sind Spiegelbilder von Spiegelbildern.":`Outside are the floor, the ceiling and the columns. The sphere is a gateway: inside it is the whole hall once more, turned inwards, along with its own sphere. In that one is another, without end. The strings of pearls and bubbles on the walls are mirror images of mirror images.`,"Die Mathematik dahinter heißt Kleinsche Gruppen. Felix Klein und Henri Poincaré begründeten sie 1883. Die Fassung im Raum fand um 2011 ein Nutzer namens Theli-at, der Programmierer knighty machte daraus eine eigene Formel. Fans nennen sie Pseudo-Kleinian.":`The maths behind it is called Kleinian groups. Felix Klein and Henri Poincaré founded it in 1883. The 3D version was found around 2011 by a user called Theli-at, and the programmer knighty turned it into a formula of its own. Fans call it Pseudo-Kleinian.`,"Umstülpen an einer Kugel heißt: Innen und außen tauschen die Plätze. Der ganze Raum außerhalb passt danach in die Kugel. Ein wenig wie ein ganzes Zimmer, das sich in einer Christbaumkugel spiegelt.":`Turning inside out at a sphere means that inside and outside swap places. All the space outside then fits into the sphere. A little like a whole room reflected in a Christmas bauble.`,"Umstülpen macht aus ebenen Flächen Kugeln. Der flache Boden und die Decke der Halle erscheinen in der Kugel deshalb als Blasen, und in jeder Blase stecken wieder kleinere.":`Turning inside out makes spheres out of flat surfaces. That is why the flat floor and the ceiling of the hall appear as bubbles in the sphere, and in every bubble there are smaller ones.`,"Felix Klein zeichnete solche Muster im 19. Jahrhundert von Hand. Wie fein sie wirklich sind, zeigten erst Computer. Das Buch „Indra’s Pearls“ von Mumford, Series und Wright hat sie 2002 bekannt gemacht.":`Felix Klein drew patterns like these by hand in the 19th century. Only computers showed how fine they really are. The book “Indra’s Pearls” by Mumford, Series and Wright made them widely known in 2002.`,"Der Buchtitel meint Indras Netz aus einer buddhistischen Schrift: ein unendliches Netz aus Perlen, in dem sich jede Perle in jeder anderen spiegelt. Genau das siehst du hier.":`The book’s title refers to Indra’s net from a Buddhist scripture: an infinite net of pearls in which every pearl is reflected in every other. That is exactly what you see here.`,"Das erste gedruckte Bild der Mandelbrot-Menge entstand 1978 nebenbei, in einer Arbeit über Kleinsche Gruppen. Die beiden berühmten Fraktale sind also alte Bekannte.":`The first printed picture of the Mandelbrot set came about in 1978 as a side product, in a paper on Kleinian groups. So the two famous fractals are old friends.`,"Das „Pseudo“ im Namen ist ehrlich gemeint: Die Halle sieht aus wie ein Kleinsches Fraktal, wird aber anders gerechnet. Sie nutzt die Faltungen der Mandelbox, nur ohne das Vergrößern.":`The “Pseudo” in the name is meant honestly: the hall looks like a Kleinian fractal but is computed differently. It uses the folds of the Mandelbox, just without the enlarging.`,"Ganz in der Mitte der Kugel stülpt die Rechnung nicht mehr um, sie vergrößert nur noch. Dort liegt ein Stück der Halle 400-fach verkleinert.":`Right at the centre of the sphere, the maths no longer turns things inside out, it only enlarges. A piece of the hall lies there, 400 times smaller.`,"Ein Körper aus vier Dimensionen. Du siehst einen Schnitt durch ihn, und vorn ist er aufgeschnitten wie eine Frucht.":`A solid with four dimensions. You see a slice through it, and at the front it is cut open like a piece of fruit.`,"Ein Quaternion q ist eine Zahl aus vier Teilen. Drei davon sind dein Ort im Raum, den vierten legt der Regler Vierte Dimension fest. Eine Runde nimmt q mal sich selbst und zählt immer dieselbe Zahl c dazu. Bleibt q für immer in der Nähe, gehört der Ort zum Körper. Spiralwinkel und Öffnung wählen das c.":`A quaternion q is a number with four parts. Three of them are your place in space, the fourth is set by the Fourth dimension slider. One round multiplies q by itself and adds the same number c every time. If q stays nearby forever, the place belongs to the solid. Spiral angle and Opening choose the c.`,"Auf der Schnittfläche liegt ein flaches Muster, eine Julia-Menge. Dahinter zieht sich jeder ihrer Punkte zu einem Band in die Tiefe. Der Spiralwinkel bestimmt die Arme: 120° gibt drei, 90° vier, 72° fünf. Mehr Öffnung lockert die Form auf. Der Regler Aufschnitt schiebt die Schnittfläche vor und zurück.":`On the cut surface lies a flat pattern, a Julia set. Behind it, each of its points stretches into a ribbon going into the depth. Spiral angle sets the arms: 120° gives three, 90° four, 72° five. More Opening loosens up the shape. The Cutaway slider moves the cut surface back and forth.`,"William Rowan Hamilton fand die Quaternionen am 16. Oktober 1843 auf einem Spaziergang in Dublin. Julia-Mengen sind nach dem Franzosen Gaston Julia benannt, der sie um 1918 untersuchte. Alan Norton brachte beides 1982 zusammen und zeigte die ersten Bilder solcher Körper.":`William Rowan Hamilton found the quaternions on 16 October 1843 on a walk in Dublin. Julia sets are named after the Frenchman Gaston Julia, who studied them around 1918. Alan Norton brought the two together in 1982 and showed the first pictures of such solids.`,"Hamilton war so begeistert, dass er seine Formel mit dem Taschenmesser in eine Brücke ritzte: i² = j² = k² = ijk = −1. Die Ritzerei ist verschwunden. Heute erinnert an der Broom Bridge in Dublin eine Tafel daran.":`Hamilton was so thrilled that he carved his formula into a bridge with his pocket knife: i² = j² = k² = ijk = −1. The carving is gone. Today a plaque on Broom Bridge in Dublin recalls it.`,"Hamilton suchte lange nach Zahlen aus drei Teilen, die man malnehmen und teilen kann. Erst mit vier Teilen klappte es. 1877 bewies Georg Frobenius, dass es mit drei gar nicht gehen kann.":`Hamilton spent a long time looking for numbers with three parts that you can multiply and divide. Only with four parts did it work. In 1877 Georg Frobenius proved that it cannot be done with three at all.`,"Bei Quaternionen zählt die Reihenfolge: i mal j ist k, aber j mal i ist minus k. Beim Drehen im Raum ist es genauso. Kippe ein Buch erst nach vorn und dann zur Seite, und es liegt anders als umgekehrt.":`With quaternions, the order matters: i times j is k, but j times i is minus k. It is the same with rotations in space. Tip a book forwards and then sideways, and it ends up differently than the other way round.`,"Quaternionen sind Alltag in der Technik. Computergrafik und Robotik rechnen damit Drehungen, und auch die Lage von Raumfahrzeugen wird oft mit ihnen gesteuert.":`Quaternions are everyday tools in technology. Computer graphics and robotics use them to compute rotations, and they often help steer the orientation of spacecraft too.`,"Die Mandelbrot-Menge ist die Landkarte zu dieser Welt. Zu jedem Ort c auf ihr gehört eine eigene Julia-Menge. Der Spiralwinkel wandert am Rand ihres Hauptkörpers entlang, die Öffnung geht ein Stück nach außen.":`The Mandelbrot set is the map of this world. Every place c on it has a Julia set of its own. Spiral angle moves along the edge of its main body, Opening goes a little way outwards.`,"Liegt c außerhalb der Mandelbrot-Menge, zerfällt die flache Julia-Menge in lauter einzelne Punkte. Das wussten Gaston Julia und Pierre Fatou schon lange vor dem ersten Computerbild.":`If c lies outside the Mandelbrot set, the flat Julia set breaks up into nothing but single points. Gaston Julia and Pierre Fatou knew this long before the first computer picture.`,"Auf der Schnittfläche behalten die Spiralen in jeder Vergrößerung ihre Gestalt. An den Flanken werden die Formen dagegen immer länger gezogen, bis nur noch Bänder bleiben. Die schönsten Tauchgänge beginnen deshalb vorn.":`On the cut surface, the spirals keep their shape at every magnification. On the flanks, the shapes are stretched longer and longer until only ribbons are left. That is why the best dives start at the front.`,"Für Körper wie diesen entstand die Technik dieser App. 1989 zeigten John C. Hart, Daniel Sandin und Louis Kauffman, wie eine Abstandsformel einem Sehstrahl sagt, wie weit er springen darf. Ihr Beispiel waren Julia-Mengen aus Quaternionen.":`The technique behind this app was made for solids like this one. In 1989 John C. Hart, Daniel Sandin and Louis Kauffman showed how a distance formula tells a ray how far it can jump. Their example was Julia sets made from quaternions.`,"Die Mandelbrot-Menge als Gebirge: Die Menge selbst ist eine Hochebene, ringsum fällt das Land in Stufen ab.":`The Mandelbrot set as a mountain range: the set itself is a plateau, and all around it the land drops away in steps.`,"Jeder Ort auf der Karte ist eine Zahl c. Start ist z = 0, dann immer wieder: z mal sich selbst, plus c. Bleibt z für immer klein, gehört der Ort zur Menge. Das ist dieselbe Rechnung wie im flachen Tiefenzoom. Hier wird aus dem Ergebnis aber keine Farbe, sondern eine Höhe.":`Every place on the map is a number c. Start with z = 0, then over and over: z times itself, plus c. If z stays small forever, the place belongs to the set. It is the same maths as in the flat Deep Zoom. But here the result becomes a height instead of a colour.`,"Die Menge liegt oben als flache Hochebene. Außerhalb verrät die Rechnung, wie weit der Rand ungefähr entfernt ist. Je weiter weg, desto tiefer liegt das Land. Der Regler Steilheit legt fest, wie schnell es abfällt. Stufen und Stufenzahl schneiden Treppen hinein: wie kantig und wie viele.":`The set lies at the top as a flat plateau. Outside it, the maths reveals roughly how far away the edge is. The further away, the lower the land. The Steepness slider sets how fast it drops. Steps and Number of steps cut stairs into it: how sharp and how many.`,"Das erste Bild der Menge druckten Robert Brooks und Peter Matelski 1978, berühmt machte sie Benoît Mandelbrot ab 1980. Die Formel für den Abstand geht auf William Thurston zurück. Bekannt wurde sie 1986 durch das Buch „The Beauty of Fractals“ von Peitgen und Richter.":`Robert Brooks and Peter Matelski printed the first picture of the set in 1978, and Benoît Mandelbrot made it famous from 1980. The distance formula goes back to William Thurston. It became known in 1986 through the book “The Beauty of Fractals” by Peitgen and Richter.`,"Die Tiefe des Landes richtet sich nach dem Abstand zum Rand der Menge, nicht nach der Zahl der Runden wie die Farben im Tiefenzoom. Bei Steilheit 1 liegt der Boden etwa so tief, wie der Rand entfernt ist.":`The depth of the land depends on the distance to the edge of the set, not on the number of rounds like the colours in Deep Zoom. At Steepness 1, the ground lies about as deep as the edge is far away.`,"Bis zur Kante der Hochebene sind es unendlich viele Stufen. Jede ist um denselben Anteil kleiner als die vorige. Die Stufenzahl sagt, wie viele Stufen auf eine Halbierung des Abstands kommen.":`There are infinitely many steps up to the edge of the plateau. Each is smaller than the last by the same proportion. Number of steps says how many steps it takes to halve the distance.`,"Weil die Tiefe immer im selben Verhältnis zum Abstand steht, sieht das Gelände in jeder Vergrößerung gleich aus. Beim Anflug verlierst du deshalb leicht jedes Gefühl für Größe.":`Because the depth is always in the same proportion to the distance, the terrain looks alike at every magnification. So as you fly in, it is easy to lose all sense of size.`,"Die kleinen Tafelberge im Vorland sind Ableger: verkleinerte Kopien der ganzen Menge. Keiner steht für sich. Adrien Douady und John Hubbard bewiesen 1982, dass alles über haarfeine Grate zusammenhängt.":`The small table mountains in the foothills are minibrots: small copies of the whole set. None of them stands alone. Adrien Douady and John Hubbard proved in 1982 that everything is connected by hair-thin ridges.`,"Der Nullpunkt dieser Welt ist ein besonderer Ort der Menge: Bei −0,1011 + 0,9563i treffen sich drei Äste. Im Tiefenzoom findest du ihn über der großen oberen Knospe.":`The origin of this world is a special place in the set: at −0.1011 + 0.9563i, three branches meet. In Deep Zoom you will find it above the big upper bud.`,"Die Kante der Hochebene ist unendlich lang. Sie ist so stark zerknittert, dass Mathematiker ihr die Dimension 2 geben, wie einer Fläche. Bewiesen hat das Mitsuhiro Shishikura.":`The edge of the plateau is infinitely long. It is so heavily crumpled that mathematicians give it the dimension 2, like a surface. Mitsuhiro Shishikura proved it.`,"Weit draußen ist das Land eine Ebene. Ab einem Abstand von etwa 1 zur Menge fällt es nicht weiter ab. Zum Vergleich: Die ganze Menge ist gut 2 Einheiten breit.":`Far out, the land is a plain. From a distance of about 1 from the set, it drops no further. For comparison: the whole set is a good 2 units wide.`,"Auch dieses Gebirge besteht nicht aus Dreiecken. Die Abstandsformel, die dem Land seine Höhe gibt, sagt zugleich jedem Sehstrahl, wie weit er gefahrlos springen darf.":`These mountains are not made of triangles either. The distance formula that gives the land its height also tells every ray how far it can safely jump.`,"Eine gewürfelte Welt. Ihre Nummer legt das Rezept fest. Entworfen hat sie niemand, gut möglich, dass du sie als erster Mensch siehst.":`A world made by rolling dice. Its number sets the recipe. Nobody designed it, and you may well be the first person to see it.`,"Aus der Nummer entsteht immer dasselbe Rezept. Eine Runde dreht den Punkt, klappt ihn an einigen Spiegeln um, stülpt ihn in manchen Welten an einer Kugel um und vergrößert zuletzt alles von einem festen Punkt aus. Das wiederholt sich. Was dabei nie davonfliegt, ist die Welt.":`The same number always gives the same recipe. One round rotates the point, flips it at a few mirrors, in some worlds turns it inside out at a sphere, and last enlarges everything from a fixed point. This repeats. Whatever never flies off is the world.`,"Die Spiegel geben der Welt ihre Symmetrie, die Drehungen stören sie, das Vergrößern wiederholt alles im Kleinen. Welche Spiegel, welche Winkel und welcher Maßstab gelten, bestimmt allein die Nummer. Mit den Reglern verschiebst du das gewürfelte Rezept ein Stück.":`The mirrors give the world its symmetry, the rotations disturb it, and the enlarging repeats everything in miniature. Which mirrors, which angles and which scale apply is decided by the number alone. The sliders let you shift the rolled recipe a little.`,"Diese Welten hat niemand gefunden oder benannt. Die App würfelt sie aus den Nummern 1 bis 999\xA0999. Die Technik dahinter heißt Kaleidoscopic IFS und stammt von 2010, von einem Nutzer namens knighty im Forum Fractal Forums.":`Nobody has found or named these worlds. The app rolls them from the numbers 1 to 999,999. The technique behind them is called Kaleidoscopic IFS and dates from 2010, from a user called knighty on the forum Fractal Forums.`,"Dieselbe Nummer ergibt auf jedem Rechner dieselbe Welt. Merk sie dir oder gib sie weiter, dann findet jeder genau diesen Ort wieder.":`The same number gives the same world on every computer. Remember it or pass it on, and anyone can find exactly this place again.`,"Nicht jeder Wurf taugt. Ein Gutachter im Programm schaut mit ein paar hundert Strahlen hin und verwirft Welten, die leer, glatt oder zu aufwendig zu rechnen sind. Im Schnitt braucht eine Nummer drei Würfe.":`Not every roll is any good. An inspector in the program takes a look with a few hundred rays and rejects worlds that are empty, smooth or too costly to compute. On average, a number takes three rolls.`,"Die Spiegel stehen meist so wie die Flächen eines regelmäßigen Körpers: Pyramide, Würfel, Achtflächner oder Zwanzigflächner. Manche Welten bekommen stattdessen frei gewürfelte Spiegel.":`The mirrors are mostly set like the faces of a regular solid: a pyramid, a cube, or a solid with eight or twenty faces. Some worlds get freely rolled mirrors instead.`,"Die Namen setzt die App aus Silben zusammen. Es gibt rund 6500 mögliche Namen, aber fast eine Million Nummern. Namen kommen also mehrfach vor, eine Nummer nie.":`The app puts the names together from syllables. There are around 6,500 possible names but almost a million numbers. So names come up more than once, a number never does.`,"Jede dieser Welten passt in eine Kugel. Das Rezept ist so gebaut, dass alles außerhalb mit jeder Runde weiter wegfliegt. So weiß die App sicher, wo die Welt aufhört.":`Each of these worlds fits into a sphere. The recipe is built so that everything outside flies further away with every round. That way the app knows for sure where the world ends.`,"Auch die Regler haben Grenzen, die die App für jede Welt einzeln ausmisst. Jenseits davon würde die Welt zu Staub zerfallen oder ganz verschwinden.":`The sliders have limits too, which the app measures for each world separately. Beyond them, the world would crumble to dust or vanish altogether.`,"Wie alle Welten aus dem Baukasten ist auch diese endlos. Du kannst in jede Ecke hineinfliegen, und es kommt immer noch eine Ebene.":`Like all worlds from the construction kit, this one is endless. You can fly into any corner, and there is always another level.`,"Die Mandelbrot-Menge, das berühmteste Fraktal der Welt. Du kannst bis zum 10¹⁰⁰⁰-Fachen hineinzoomen und findest immer neue Formen.":`The Mandelbrot set, the most famous fractal in the world. You can zoom in up to 10¹⁰⁰⁰ times and will always find new shapes.`,"Jeder Bildpunkt ist eine Zahl c. Start ist z = 0. Dann immer wieder: z mal sich selbst nehmen und c dazuzählen. Bleibt z für immer klein, gehört c zur Menge und wird schwarz. Wächst z über alle Grenzen, zeigt die Farbe, nach wie vielen Runden es entkommen ist.":`Every pixel is a number c. Start with z = 0. Then over and over: multiply z by itself and add c. If z stays small forever, c belongs to the set and turns black. If z grows beyond all limits, the colour shows how many rounds it took to escape.`,"Die Zahlen hier haben zwei Teile und heißen komplexe Zahlen. Stell sie dir als Punkte auf einem Blatt vor: ein Teil für rechts und links, einer für oben und unten. Malnehmen heißt dann drehen und strecken. Dieses Drehen und Strecken, Runde um Runde, erzeugt die Wirbel und Spiralen am Rand.":`The numbers here have two parts and are called complex numbers. Think of them as points on a sheet of paper: one part for left and right, one for up and down. Multiplying then means rotating and stretching. This rotating and stretching, round after round, creates the swirls and spirals at the edge.`,"Die Vorarbeit leisteten Pierre Fatou und Gaston Julia um 1918, ganz ohne Computer. Das erste Bild druckten Robert Brooks und Peter Matelski 1978. Benoît Mandelbrot machte die Menge ab 1980 mit Computerbildern berühmt. Den Namen gaben ihr Adrien Douady und John Hubbard.":`Pierre Fatou and Gaston Julia did the groundwork around 1918, without any computers. Robert Brooks and Peter Matelski printed the first picture in 1978. Benoît Mandelbrot made the set famous with computer images from 1980. Adrien Douady and John Hubbard gave it its name.`,"Auf Deutsch heißt die Menge auch Apfelmännchen. Der Name kommt von der Form: Sie erinnert an eine Figur aus verschieden großen Äpfeln.":`In German, the set is also nicknamed “little apple man”. The name comes from its shape: it looks like a figure made of apples of different sizes.`,"Die Menge ist ein einziges Stück. Jede noch so ferne Insel hängt über haarfeine Fäden mit dem Rest zusammen. Adrien Douady und John Hubbard haben das 1982 bewiesen.":`The set is one single piece. Every island, however distant, is joined to the rest by hair-thin threads. Adrien Douady and John Hubbard proved this in 1982.`,"Überall am Rand sitzen kleine Kopien der ganzen Menge, mit Körper, Kopf und Antenne. Es sind unendlich viele. Hier heißen sie Ableger, auf Englisch Minibrot.":`All along the edge sit small copies of the whole set, with body, head and antenna. There are infinitely many of them. They are called minibrots.`,"Der Rand ist unendlich lang. Er ist so zerknittert, dass Mathematiker ihm die Dimension 2 geben, wie einer Fläche. Mehr geht auf einem Blatt nicht. Bewiesen hat das Mitsuhiro Shishikura Anfang der 1990er.":`The edge is infinitely long. It is so crumpled that mathematicians give it the dimension 2, like a surface. On a sheet of paper, that is as high as it goes. Mitsuhiro Shishikura proved it in the early 1990s.`,"Im Seepferdchental steckt die Zahl Pi. Geh von der Kerbe bei −0,75 ein winziges Stück nach oben und zähl die Runden bis zum Entkommen. Runden mal Abstand ergibt fast 3,14159. Dave Boll hat das 1991 bemerkt, als er etwas ganz anderes prüfen wollte.":`The number pi hides in Seahorse Valley. From the notch at −0.75, go up a tiny bit and count the rounds until escape. Rounds times distance gives almost 3.14159. Dave Boll noticed this in 1991 while trying to check something else entirely.`,"Ein Beispiel dazu: 0,0001 über der Kerbe braucht die Rechnung 31\xA0417 Runden. Je kleiner der Abstand, desto mehr Stellen von Pi erscheinen.":`An example: 0.0001 above the notch, it takes 31,417 rounds. The smaller the distance, the more digits of pi appear.`,"Links am Kopf hängt ein Kreis, daran ein kleinerer, und so weiter. Das Größenverhältnis von einem zum nächsten nähert sich 4,669. Diese Zahl heißt Feigenbaum-Konstante. Sie taucht in ganz anderen Rechnungen wieder auf, immer dort, wo Ordnung ins Chaos kippt.":`A circle hangs on the left of the head, a smaller one on that, and so on. The size ratio from one to the next approaches 4.669. This number is called the Feigenbaum constant. It turns up again in very different calculations, always where order tips over into chaos.`,"Die Fläche der Menge beträgt etwa 1,5066. Mehr als geschätzt ist das nicht: Eine Formel für den genauen Wert kennt bis heute niemand.":`The area of the set is about 1.5066. That is only an estimate: to this day, nobody knows a formula for the exact value.`,"Zu jedem Punkt c gehört ein eigenes Fraktal, seine Julia-Menge. Die Mandelbrot-Menge ist die Landkarte dazu: Liegt c in der Menge, ist seine Julia-Menge ein einziges Stück. Liegt c draußen, zerfällt sie zu Staub.":`Every point c has a fractal of its own, its Julia set. The Mandelbrot set is the map of them all: if c lies inside the set, its Julia set is one single piece. If c lies outside, it crumbles to dust.`,"An manchen Randpunkten sieht die Mandelbrot-Menge aus der Nähe fast genauso aus wie die Julia-Menge, die zu diesem Punkt gehört. Die Mathematikerin Tan Lei hat das 1990 bewiesen.":`At some points on the edge, the Mandelbrot set seen up close looks almost exactly like the Julia set that belongs to that point. The mathematician Tan Lei proved this in 1990.`,"Die berühmteste offene Frage heißt MLC. Grob gesagt: Hängt die Menge auch im Allerkleinsten überall ordentlich zusammen, oder gibt es Stellen, an denen sie unendlich fein zerfasert? Das ist bis heute nicht bewiesen.":`The most famous open question is called MLC. Roughly speaking: is the set neatly connected everywhere, even at the very smallest scale, or are there places where it frays infinitely finely? To this day, there is no proof.`,"Vergrößerst du ein Atom auf die Größe des sichtbaren Universums, ist das ein Zoom von rund 10³⁷. Von der Planck-Länge, unter der die bekannte Physik nichts mehr aussagt, bis zum Universum sind es knapp 10⁶². Dieser Zoom reicht bis 10¹⁰⁰⁰.":`Enlarging an atom to the size of the visible universe is a zoom of around 10³⁷. From the Planck length, below which known physics has nothing more to say, to the universe it is just under 10⁶². This zoom goes to 10¹⁰⁰⁰.`,"So tief rechnet kein Rechner jeden Bildpunkt genau. Der Trick heißt Störungsrechnung: Ein einziger Punkt wird mit bis zu gut tausend Stellen gerechnet, alle anderen nur als winzige Abweichung davon. K. I. Martin hat das 2013 bekannt gemacht.":`At this depth, no computer works out every pixel exactly. The trick is called perturbation: a single point is computed with up to a good thousand digits, all others only as tiny deviations from it. K. I. Martin made this known in 2013.`,"In der Tiefe braucht ein Bildpunkt zehntausende bis hunderttausende Runden. Die App fasst viele Runden zu einem Sprung zusammen, sonst käme nie ein Bild zustande.":`Deep down, one pixel takes tens of thousands to hundreds of thousands of rounds. The app combines many rounds into one jump, otherwise you would never get a picture.`,"Die Farben gehören nicht zur Mathematik. Fest steht nur, was schwarz ist. Außen zählt die Rechnung Runden, und wie daraus Farben werden, ist reine Geschmackssache. Mit P wechselst du die Palette.":`The colours are not part of the maths. The only thing that is fixed is what is black. Outside, the maths counts rounds, and how those become colours is purely a matter of taste. Press P to change the palette.`,"Die ganze Menge passt in einen Kreis mit Radius 2 um die Null. Ist z einmal weiter weg als 2, kehrt es nie zurück. Daran erkennt die Rechnung sicher, dass ein Punkt entkommt.":`The whole set fits into a circle of radius 2 around zero. Once z is further away than 2, it never comes back. That is how the maths knows for sure that a point escapes.`,"Weltberühmt wurde die Menge im August 1985 durch das Titelbild der Zeitschrift Scientific American. Die Bilder dazu kamen aus Bremen, von Heinz-Otto Peitgen und Peter Richter.":`The set became world-famous in August 1985 through the cover of the magazine Scientific American. The pictures came from Bremen, from Heinz-Otto Peitgen and Peter Richter.`,"Es gibt hier unendlich viel zu sehen, weil sich nichts genau wiederholt. Jeder Ableger ähnelt der ganzen Menge, aber keiner ist eine genaue Kopie. Gut möglich, dass noch nie jemand gesehen hat, was gerade auf deinem Bildschirm ist.":`There is infinitely much to see here, because nothing repeats exactly. Every minibrot resembles the whole set, but none is an exact copy. It may well be that nobody has ever seen what is on your screen right now.`,"Die Kerbe zwischen Körper und Kopf, englisch Seahorse Valley. An ihren Rändern reihen sich Spiralen, die wie Seepferdchen mit eingerolltem Schwanz aussehen. Hier beginnen viele berühmte Zoomfahrten, schon 1985 im Magazin Scientific American.":`The notch between body and head. Along its sides are rows of spirals that look like seahorses with curled-up tails. Many famous zooms start here, as early as 1985 in the magazine Scientific American.`,"Doppelspirale im Seepferdchental":`Double spiral in Seahorse Valley`,"Die Mitte einer Spirale mit zwei Armen, bei −0,7757 + 0,1365i. Die Rechnung entkommt hier nie, kommt aber auch nicht gleich zur Ruhe: Erst nach 24 Runden pendelt sie für immer zwischen zwei Werten. Um solche Punkte wickelt sich die Menge zur Spirale.":`The centre of a spiral with two arms, at −0.7757 + 0.1365i. The maths never escapes here, but it does not settle down right away either: only after 24 rounds does it swing between two values forever. Around points like this, the set winds itself into a spiral.`,Elefantental:`Elephant Valley`,"Die Kerbe rechts am Körper, englisch Elephant Valley. An ihren Rändern stehen Formen wie Elefantenköpfe mit Rüssel, aufgereiht und immer kleiner. Auch hier steckt Pi: Nah an der Spitze der Kerbe bei 0,25 ergeben die Rundenzahlen seine Ziffern.":`The notch on the right of the body. Along its sides stand shapes like elephant heads with trunks, lined up and ever smaller. Pi hides here too: close to the tip of the notch at 0.25, the numbers of rounds give its digits.`,Antenne:`Antenna`,"Der lange Stachel nach links, von etwa −1,4 bis −2. Er sieht aus wie ein Strich, ist aber mit winzigen Kopien der ganzen Menge besetzt, unendlich vielen. Ganz links bei −2 endet die Menge.":`The long spike to the left, from about −1.4 to −2. It looks like a line, but it is studded with tiny copies of the whole set, infinitely many of them. At the far left, at −2, the set ends.`,"Spitze der Antenne":`Tip of the antenna`,"Das linke Ende der Menge, genau bei −2. Die Rechnung läuft hier 0, −2, 2, 2, 2 und bleibt für immer auf der 2 stehen. Sie entkommt also nicht, aber denkbar knapp: Schon ein Hauch weiter links wächst sie über alle Grenzen.":`The left end of the set, at exactly −2. Here the maths goes 0, −2, 2, 2, 2 and stays at 2 forever. So it does not escape, but it is as close as can be: just a touch further left, it grows beyond all limits.`,"Größter Ableger":`Largest minibrot`,"Die größte kleine Kopie der ganzen Menge, englisch Minibrot. Sie sitzt mitten auf der Antenne bei −1,75 und ist gut 50-mal kleiner als das Original. In ihrem Körper pendelt die Rechnung zwischen drei Werten.":`The largest small copy of the whole set. It sits in the middle of the antenna at −1.75 and is a good 50 times smaller than the original. In its body, the maths swings between three values.`,"Kette der Kreise":`Chain of circles`,"Links am Kopf sitzt ein Kreis, daran ein kleinerer, daran ein noch kleinerer. In jedem braucht die Rechnung doppelt so viele Runden, bis sie sich wiederholt: 4, 8, 16 und so weiter. Fachleute nennen das Periodenverdopplung.":`On the left of the head sits a circle, on that a smaller one, on that an even smaller one. In each, the maths takes twice as many rounds to repeat itself: 4, 8, 16 and so on. Experts call this period doubling.`,"Feigenbaum-Punkt":`Feigenbaum point`,"Hier endet die Kette der Kreise, bei −1,401155. Von Kreis zu Kreis nähert sich das Größenverhältnis der Zahl 4,669. Mitchell Feigenbaum fand sie 1975. Sie gilt für viele Rechnungen, die schrittweise ins Chaos kippen. Links davon beginnt die Antenne.":`The chain of circles ends here, at −1.401155. From circle to circle, the size ratio approaches the number 4.669. Mitchell Feigenbaum found it in 1975. It holds for many calculations that tip into chaos step by step. To the left, the antenna begins.`,"Zepter-Tal":`Scepter Valley`,"Die Kerbe zwischen dem Kopf und dem nächsten Kreis, bei −1,25. In Robert Munafos Sammlung Mu-Ency heißt sie Scepter Valley oder Seahorse Valley West: ein zweites Seepferdchental, dessen Spiralen kleine Zepter tragen.":`The notch between the head and the next circle, at −1.25. Robert Munafo’s collection Mu-Ency calls it Scepter Valley or Seahorse Valley West: a second Seahorse Valley, whose spirals carry little sceptres.`,"Knospe der Periode 3":`Period 3 bud`,"Die größte Knospe oben am Körper, unten sitzt ihr Spiegelbild. In ihr pendelt die Rechnung zwischen drei Werten. Zu ihrer Mitte gehört eine berühmte Julia-Menge, das Douady-Kaninchen: eine Figur mit zwei Ohren, die sich im Kleinen überall wiederholt.":`The largest bud at the top of the body, with its mirror image at the bottom. In it, the maths swings between three values. Its centre belongs to a famous Julia set, the Douady rabbit: a figure with two ears that repeats everywhere in miniature.`,"Dreierspiral-Tal":`Triple Spiral Valley`,"Wo die große Knospe am Körper ansetzt, liegen links und rechts zwei Kerben. Die Spiralen darin haben drei Arme, passend zur Drei der Knospe. Fans nennen solche Stellen Triple Spiral Valley.":`Where the big bud joins the body, there are two notches, left and right. The spirals in them have three arms, matching the three of the bud. Fans call places like this Triple Spiral Valley.`,"Viererspiral-Tal":`Quad Spiral Valley`,"Die Kerben neben der Knospe der Periode 4, bei 0,25 + 0,5i. In Robert Munafos Sammlung Mu-Ency heißt die Stelle Quad Spiral Valley. Der Name sagt, was du siehst: Spiralen mit vier Armen.":`The notches next to the period 4 bud, at 0.25 + 0.5i. Robert Munafo’s collection Mu-Ency calls this place Quad Spiral Valley. The name says what you see: spirals with four arms.`,"Verzweigung über der Knospe":`Junction above the bud`,"Über der großen Knospe treffen sich drei Äste, bei −0,1011 + 0,9563i. Die Rechnung bleibt hier nach vier Runden für immer auf einem Wert stehen. In der Welt Mandelbrot-Landschaft ist genau dieser Punkt der Nullpunkt.":`Above the big bud, three branches meet, at −0.1011 + 0.9563i. After four rounds, the maths stays at one value forever. In the world Mandelbrot Landscape, this very point is the origin.`,"Astspitze bei i":`Branch tip at i`,"Die Spitze eines Astes, genau eine Einheit über der Null. Der Punkt heißt i. Nach zwei Runden pendelt die Rechnung hier für immer zwischen zwei Werten. Punkte, die so enden, heißen Misiurewicz-Punkte, nach dem Mathematiker Michał Misiurewicz.":`The tip of a branch, exactly one unit above zero. The point is called i. After two rounds, the maths here swings between two values forever. Points that end like this are called Misiurewicz points, after the mathematician Michał Misiurewicz.`,"Ableger über der Knospe":`Minibrot above the bud`,"Eine kleine Kopie der ganzen Menge, mitten auf einem Ast über der großen Knospe. In ihrem Körper wiederholt sich die Rechnung alle vier Runden. Auch sie hat Kopf, Antenne und eigene Ableger, und die haben wieder welche. Das endet nie.":`A small copy of the whole set, in the middle of a branch above the big bud. In its body, the maths repeats every four rounds. It too has a head, an antenna and minibrots of its own, and those have more again. It never ends.`,"Die ganze Mandelbrot-Menge":`The whole Mandelbrot set`,"Das Apfelmännchen in voller Größe: rechts der herzförmige Hauptkörper, links daran die große Kreisscheibe, ganz links die Antenne. Spannend wird es überall am Rand.":`The Mandelbrot set in full view: on the right the heart-shaped main body, to its left the big disc, and at the far left the antenna. It gets exciting everywhere along the edge.`,"Weit draußen":`Far outside`,"Hier entkommt jeder Punkt schon nach ein, zwei Runden. Die Menge liegt ganz innerhalb eines Kreises mit Radius 2 um den Nullpunkt.":`Every point here escapes after just a round or two. The set lies entirely within a circle of radius 2 around the origin.`,"Im Hauptkörper":`In the main body`,"In der Herzform ist alles schwarz: Jeder Punkt hier bleibt für immer gefangen und pendelt sich auf einen einzigen festen Wert ein. Muster gibt es nur am Rand.":`Inside the heart shape, everything is black: every point here stays trapped forever and settles on one single fixed value. There are patterns only at the edge.`,"In der großen Kreisscheibe":`In the big disc`,"Ein exakter Kreis mit Radius ein Viertel um den Punkt −1. Jeder Punkt darin pendelt am Ende zwischen genau zwei Werten hin und her.":`An exact circle with a radius of one quarter around the point −1. Every point in it ends up swinging back and forth between exactly two values.`,"Am Rand der Menge":`At the edge of the set`,"Am Rand entscheidet sich, ob ein Punkt entkommt oder bleibt. Nur hier gibt es Muster, und sie hören nie auf: Jede Vergrößerung zeigt neue.":`The edge decides whether a point escapes or stays. Only here are there patterns, and they never stop: every magnification shows new ones.`,"unsere Milchstraße":`our Milky Way`,"der Weg von der Sonne zum nächsten Stern":`the distance from the Sun to the nearest star`,"die Bahn des Neptun um die Sonne":`Neptune’s orbit around the Sun`,"die Sonne":`the Sun`,"die Erde":`the Earth`,"der Mond":`the Moon`,"Deutschland von Nord nach Süd":`Germany from north to south`,"eine Großstadt":`a big city`,"ein Berg":`a mountain`,"ein Fußballfeld":`a football pitch`,"ein Haus":`a house`,"ein Mensch":`a person`,"eine Hand":`a hand`,"eine Erbse":`a pea`,"ein Sandkorn":`a grain of sand`,"die Dicke eines Haars":`the width of a hair`,"ein rotes Blutkörperchen":`a red blood cell`,"ein Bakterium":`a bacterium`,"ein Virus":`a virus`,"die Dicke eines DNA-Fadens":`the width of a DNA strand`,"ein Atom":`an atom`,"ein Atomkern":`an atomic nucleus`,"ein Proton":`a proton`,"diese Welt":`this world`,"die ganze Menge":`the whole set`,"So stark lässt sich in der Wirklichkeit nichts vergrößern. Vom ganzen beobachtbaren Universum bis zur kleinsten sinnvollen Länge der Physik sind es nur 62 Zehnerpotenzen. Du bist bei {n}.":`Nothing in the real world can be magnified this much. From the whole observable universe down to the smallest meaningful length in physics, it is only 62 powers of ten. You are at {n}.`,"Wäre {was} so groß wie die Erde, wäre das Stück vor dir etwa so groß wie {ding}.":`If {was} were as big as the Earth, what you see would be about as big as {ding}.`,"Wäre {was} so groß wie das beobachtbare Universum, wäre das Stück vor dir etwa so groß wie {ding}.":`If {was} were as big as the observable universe, what you see would be about as big as {ding}.`,"Wäre {was} so groß wie das beobachtbare Universum, wäre das Stück vor dir {x}-mal kleiner als ein Proton.":`If {was} were as big as the observable universe, what you see would be {x} times smaller than a proton.`,"Flieg dicht an die Oberfläche: Je näher du kommst, desto stärker die Vergrößerung und desto feiner die Formen.":`Fly close to the surface: the closer you get, the stronger the magnification and the finer the shapes.`,"So entsteht jeder Bildpunkt: Ein Strahl tastet sich vor. Jeder Kreis ist ein Schritt, so weit wie der Abstand zur nächsten Oberfläche.":`This is how every pixel is made: a ray feels its way forward. Each circle is one step, as far as the distance to the nearest surface.`,"Die Bahn des Punktes {wo}: Runde für Runde springt z weiter und verlässt nach {n} Runden den Kreis. Damit ist klar, dass es entkommt.":`The orbit of the point {wo}: round by round, z jumps on and leaves the circle after {n} rounds. That settles it: the point escapes.`,"Die Bahn des Punktes {wo}: z springt Runde für Runde, bleibt aber in der Nähe. Entkommt es nie, gehört der Punkt zur Menge.":`The orbit of the point {wo}: z jumps round by round but stays nearby. If it never escapes, the point belongs to the set.`,"Julia-Mengen, die Geschwister der Mandelbrot-Menge. Jede Zahl c ergibt ein eigenes Bild, und du suchst sie dir auf der Karte aus.":`Julia sets, the siblings of the Mandelbrot set. Every number c gives a picture of its own, and you pick it on the map.`,"Jeder Bildpunkt ist ein Startwert z. Dann immer wieder: z mal sich selbst nehmen und c dazuzählen. Die Zahl c ist für das ganze Bild gleich. Bleibt z für immer in der Nähe, wird der Punkt schwarz. Fliegt z davon, zeigt die Farbe, nach wie vielen Runden.":`Every pixel is a starting value z. Then over and over: multiply z by itself and add c. The number c is the same for the whole picture. If z stays nearby forever, the point turns black. If z flies away, the colour shows how many rounds it took.`,"Bei der Mandelbrot-Menge beginnt jede Rechnung bei null, und jeder Punkt hat sein eigenes c. Hier ist es umgekehrt: c steht fest, und der Startwert wechselt. Deshalb kehren dieselben Muster überall am Rand wieder, gedreht und verkleinert.":`In the Mandelbrot set, every calculation starts at zero and every point has its own c. Here it is the other way round: c is fixed and the starting value changes. That is why the same patterns return all along the edge, rotated and shrunk.`,"Benannt nach Gaston Julia. Er beschrieb diese Mengen 1918 auf 199 Seiten und bekam dafür den Großen Preis der Pariser Akademie der Wissenschaften. Pierre Fatou kam zur selben Zeit auf sehr ähnliche Ergebnisse.":`Named after Gaston Julia. He described these sets on 199 pages in 1918 and won the Grand Prix of the Paris Academy of Sciences for it. Pierre Fatou reached very similar results at the same time.`,"Die kleine Karte im Escape-Menü ist die Mandelbrot-Menge. Nimmst du ein c aus ihrem Inneren, ist die Julia-Menge ein einziges Stück. Liegt c draußen, zerfällt sie zu Staub.":`The small map in the Escape menu is the Mandelbrot set. If you take a c from its inside, the Julia set is one single piece. If c lies outside, it crumbles to dust.`,"Spannend wird es am Rand der Karte. Schieb c dort nur ein winziges Stück, und aus Wirbeln werden Äste oder Staub.":`Things get exciting at the edge of the map. Move c just a tiny bit there, and swirls turn into branches or dust.`,"Gaston Julia verlor als Soldat im Ersten Weltkrieg seine Nase. Für den Rest seines Lebens trug er ein Lederband quer über dem Gesicht.":`Gaston Julia lost his nose as a soldier in the First World War. For the rest of his life he wore a leather strap across his face.`,"Das erste Bild einer Julia-Menge stammt aus dem Jahr 1925. In Berlin trafen sich damals Mathematiker, um Julias Arbeit zu verstehen, und Hubert Cremer legte seinem Aufsatz ein Bild bei.":`The first picture of a Julia set dates from 1925. Mathematicians were meeting in Berlin to understand Julia’s work, and Hubert Cremer included a picture in his essay.`,"Stell das Bild auf den Kopf, und es sieht genauso aus. Der Grund ist einfach: z und −z ergeben dasselbe, wenn man sie mit sich selbst malnimmt.":`Turn the picture upside down and it looks exactly the same. The reason is simple: z and −z give the same result when multiplied by themselves.`,"Mit c = 0 ist die Julia-Menge ein ganz gewöhnlicher Kreis, mit c = −2 ein gerader Strich von −2 bis 2. Dazwischen liegen all die Wirbel, Äste und Inseln.":`With c = 0, the Julia set is a perfectly ordinary circle, with c = −2 a straight line from −2 to 2. In between lie all the swirls, branches and islands.`,"Die Form „Kaninchen“ heißt nach dem Mathematiker Adrien Douady auch Douady-Kaninchen. Startet man dort bei null, läuft die Rechnung in drei Schritten im Kreis. Deshalb treffen sich an jedem Knoten drei Teile: zwei Ohren und ein Körper.":`The shape “Rabbit” is also called the Douady rabbit, after the mathematician Adrien Douady. Starting from zero, the calculation there goes round in a circle of three steps. That is why three parts meet at every joint: two ears and a body.`,"Auch hier reicht der Zoom bis 10¹⁰⁰⁰. Die Muster einer Julia-Menge ähneln sich aber in jeder Tiefe, denn c bleibt überall gleich. Für Abwechslung zieh den Punkt auf der Karte.":`Here too, the zoom goes to 10¹⁰⁰⁰. But the patterns of a Julia set look alike at every depth, because c is the same everywhere. For variety, drag the point on the map.`,"Burning Ship, das brennende Schiff: die Rechnung der Mandelbrot-Menge mit einer kleinen Änderung. Heraus kommt ein Geisterschiff in Flammen.":`The Burning Ship: the calculation of the Mandelbrot set with one small change. What comes out is a ghost ship in flames.`,"Die Zahl z hat zwei Teile, x und y. Vor jeder Runde verlieren beide ihr Vorzeichen, das bedeuten die Striche in |x| und |y|. Danach geht es weiter wie bei der Mandelbrot-Menge: mit sich selbst malnehmen und c dazuzählen. Die Farbe zeigt, nach wie vielen Runden z entkommt.":`The number z has two parts, x and y. Before every round both lose their sign, which is what the bars in |x| and |y| mean. Then it goes on as in the Mandelbrot set: multiply by itself and add c. The colour shows how many rounds z takes to escape.`,"Ohne Vorzeichen klappt die Ebene in jeder Runde zusammen wie ein Blatt Papier, einmal längs und einmal quer. An den Falten entstehen gerade Kanten und Spitzen. Aus den runden Knospen der Mandelbrot-Menge werden so Rumpf, Masten und Takelage.":`Without signs, the plane folds up like a sheet of paper in every round, once lengthwise and once crosswise. Straight edges and spikes appear along the folds. That is how the round buds of the Mandelbrot set become a hull, masts and rigging.`,"Michael Michelitsch und Otto E. Rössler haben das Fraktal 1992 in der Zeitschrift „Computers & Graphics“ beschrieben. Den Namen hat es von seinem Aussehen: Die Formen erinnern an ein Schiff in Flammen.":`Michael Michelitsch and Otto E. Roessler described the fractal in the journal “Computers & Graphics” in 1992. It owes its name to its looks: the shapes resemble a ship in flames.`,"Meist steht in der Formel ein Plus vor |y|. Dann hängt das Schiff kopfüber, und fast alle Bilder davon sind deshalb gespiegelt. Hier steckt die Spiegelung schon in der Formel.":`The formula usually has a plus in front of |y|. The ship then hangs upside down, so almost all pictures of it are flipped. Here the flip is already part of the formula.`,"Das berühmteste Schiff ist winzig. Es liegt links auf der langen Antenne, in der Nähe von −1,76. Dort fährt eine ganze Flotte kleiner Schiffe, die Armada.":`The most famous ship is tiny. It lies on the long antenna to the left, near −1.76. A whole fleet of small ships sails there, the armada.`,"Die Mandelbrot-Menge sieht oben und unten gleich aus, das Schiff nicht. Ohne die Vorzeichen geht diese Symmetrie verloren.":`The Mandelbrot set looks the same above and below, the ship does not. Without the signs, this symmetry is lost.`,"Mathematiker haben es hier schwerer als bei der Mandelbrot-Menge. Deren stärkste Werkzeuge brauchen eine glatte Formel. Die Striche um x und y machen sie aber eckig.":`Mathematicians have a harder time here than with the Mandelbrot set. Its strongest tools need a smooth formula, but the bars around x and y give this one corners.`,"Auch hier gilt: Ist z einmal weiter als 2 von der Null entfernt, kehrt es nicht mehr zurück. Ein fehlendes Vorzeichen ändert ja nichts daran, wie weit z von der Null weg ist.":`The same rule holds here: once z is further than 2 from zero, it never comes back. After all, a missing sign does not change how far z is from zero.`,"Für die App ist das Schiff mehr Arbeit. Bei der Mandelbrot-Menge ist jede Runde ein Drehen und Strecken, hier kommt ein Spiegeln dazu. Jeder Sprung über viele Runden braucht deshalb doppelt so viele Zahlen.":`The ship is more work for the app. In the Mandelbrot set every round is a rotation and a stretch, here a reflection is added. Each jump over many rounds therefore needs twice as many numbers.`,"Die Flammen sind eine Frage der Farbwahl. Fest steht nur, was schwarz ist. Mit P wechselst du die Palette, dann liegt das Schiff auch mal im Eis.":`The flames are a matter of colour choice. Only the black part is fixed. Press P to change the palette, and the ship may end up in ice.`,"Das Newton-Fraktal: Ein über 300 Jahre alter Rechentrick sucht Lösungen einer Gleichung. Die Farbe zeigt, welche der drei er findet.":`The Newton fractal: a trick more than 300 years old searches for solutions of an equation. The colour shows which of the three it finds.`,"Die Gleichung hat drei Lösungen, und jeder Bildpunkt ist ein erster Tipp z. Das Verfahren legt dort eine Gerade an die Kurve und geht dahin, wo die Gerade null erreicht. Das ist der nächste, meist bessere Tipp. Nach ein paar Runden ist eine Lösung gefunden, und ihre Farbe bekommt der Punkt.":`The equation has three solutions, and every pixel is a first guess z. The method lays a straight line against the curve there and goes to where the line reaches zero. That is the next, usually better guess. After a few rounds a solution is found, and the point gets its colour.`,"Nahe an einer Lösung ist alles klar, dort liegen die großen ruhigen Flächen. Dazwischen reicht ein Hauch, und der nächste Tipp springt weit weg, mal hierhin, mal dorthin. So entstehen die Ketten aus Tropfen, und in jeder Kette stecken wieder kleinere.":`Close to a solution everything is clear, that is where the large calm areas are. In between, the slightest nudge sends the next guess far away, now here, now there. This creates the chains of droplets, and every chain holds smaller ones.`,"Isaac Newton beschrieb das Verfahren 1669, Joseph Raphson veröffentlichte 1690 eine einfachere Fassung. Arthur Cayley fragte 1879, welcher Startwert zu welcher Lösung führt. Bei zwei Lösungen fand er die Antwort, bei dreien nicht. Das Bild zeigt, warum.":`Isaac Newton described the method in 1669, Joseph Raphson published a simpler version in 1690. In 1879, Arthur Cayley asked which starting value leads to which solution. For two solutions he found the answer, for three he did not. The picture shows why.`,"Wo sich zwei Farben treffen, ist immer auch die dritte dabei. Geh so nah heran, wie du willst: Zwischen Gelb und Blau liegt stets noch ein Stück der dritten Farbe. Das heißt Wada-Eigenschaft.":`Wherever two colours meet, the third is always there too. Go as close as you like: between any two colours there is always a bit of the third. This is called the Wada property.`,"Mit nur zwei Lösungen wäre das Bild langweilig: zwei Farben und eine gerade Linie dazwischen. Erst ab drei Lösungen wird ein Fraktal daraus.":`With only two solutions the picture would be boring: two colours with a straight line between them. It takes three solutions to make a fractal.`,"Ist der Tipp schon gut, geht es rasend schnell. Mit jeder Runde verdoppelt sich ungefähr die Zahl der richtigen Stellen.":`Once the guess is good, things move very fast. With every round, the number of correct digits roughly doubles.`,"Vermutlich zogen schon die alten Babylonier so Wurzeln: eine Zahl raten, teilen, die Mitte nehmen und von vorn. Das Newton-Verfahren macht für die Gleichung z² = 2 genau dasselbe.":`The ancient Babylonians probably found square roots this way: guess a number, divide, take the middle and start again. For the equation z² = 2, Newton’s method does exactly the same.`,"Auf der Karte im Escape-Menü gibt es winzige schwarze Flecken. Dort finden manche Startwerte nie eine Lösung, sie laufen ewig im Kreis. Curry, Garnett und Sullivan stießen 1983 darauf: Die Flecken sind kleine Mandelbrot-Mengen.":`The map in the Escape menu has tiny black spots. There, some starting values never find a solution, they go round in circles forever. Curry, Garnett and Sullivan came across them in 1983: the spots are small Mandelbrot sets.`,"Steht die Karte auf a = 1, heißt die Gleichung z³ = 1. Ihre drei Lösungen bilden ein Dreieck mit gleich langen Seiten. Dreh das Bild um ein Drittel, und nur die Farben haben getauscht.":`With the map set to a = 1, the equation is z³ = 1. Its three solutions form a triangle with equal sides. Turn the picture by a third, and only the colours have swapped.`,"Alle Lösungen lassen sich trotzdem sicher finden. Hubbard, Schleicher und Sutherland haben gezeigt, dass dafür eine kurze, feste Liste von Startpunkten genügt. Sie passt für alle Gleichungen mit gleich hoher Hochzahl.":`All solutions can still be found for certain. Hubbard, Schleicher and Sutherland showed that a short, fixed list of starting points is enough. It works for all equations with the same highest power.`,"Die Armada":`The armada`,"Auf der Antenne links vom großen Schiff fährt eine ganze Flotte. Das bekannteste der kleinen Schiffe liegt bei −1,76, und um jedes herum gibt es noch kleinere.":`A whole fleet sails on the antenna to the left of the big ship. The best known of the small ships lies at −1.76, and around each there are smaller ones still.`,"Das große Schiff":`The big ship`,"Der Rumpf liegt unten, darüber stehen die Masten in Flammen. Die lange Antenne nach links trägt viele kleinere Schiffe.":`The hull lies at the bottom, the masts above it stand in flames. The long antenna to the left carries many smaller ships.`,"Hier entkommt jeder Punkt schon nach ein, zwei Runden. Das Schiff liegt ganz innerhalb eines Kreises mit Radius 2 um den Nullpunkt.":`Every point here escapes after just a round or two. The ship lies entirely within a circle of radius 2 around zero.`,"In der Takelage":`In the rigging`,"Gerade Kanten und Spitzen verraten die Falten in der Formel. Jede Vergrößerung zeigt neue Masten, Türme und Bögen.":`Straight edges and spikes give away the folds in the formula. Every magnification shows new masts, towers and arches.`,"Julia-Menge „{name}“":`Julia set “{name}”`,"Julia-Menge zu c = {c}":`Julia set for c = {c}`,"Dieses c liegt in der Mandelbrot-Menge oder haarscharf daneben. Liegt es drin, ist die Julia-Menge ein einziges Stück, in dem alles zusammenhängt.":`This c lies in the Mandelbrot set or a hair’s breadth beside it. If it is inside, the Julia set is one single piece in which everything is connected.`,"Dieses c liegt außerhalb der Mandelbrot-Menge. Deshalb gibt es hier kein Inneres: Die Julia-Menge ist zu Staub aus unendlich vielen einzelnen Punkten zerfallen.":`This c lies outside the Mandelbrot set. That is why there is no inside here: the Julia set has crumbled to dust made of infinitely many single points.`,"Drei Lösungen, drei Farben":`Three solutions, three colours`,"In jeder der großen Flächen steckt eine Lösung der Gleichung. Die Ketten dazwischen sind die Grenze, an der sich alle drei Farben treffen.":`Each of the large areas holds one solution of the equation. The chains in between are the border where all three colours meet.`,"Ohne Ziel":`No destination`,"Von der Bildmitte aus findet die Rechnung so schnell keine Lösung. Entweder springt sie lange umher, oder sie läuft für immer im Kreis.":`From the centre of the picture, the calculation does not find a solution any time soon. Either it jumps around for a long time, or it goes round in circles forever.`,"{n} Runden bis zur Lösung":`{n} rounds to the solution`,"Hier an der Grenze springt die Rechnung erst lange umher, bevor sie sich für eine der drei Lösungen entscheidet.":`Here at the border, the calculation jumps around for a long time before it settles on one of the three solutions.`,"So schnell ist von der Bildmitte aus eine Lösung gefunden. Je näher an der Grenze der Farben, desto länger dauert es.":`That is how quickly a solution is found from the centre of the picture. The closer to the border between colours, the longer it takes.`,"Der Weg des Punktes {wo}: Jeder Sprung ist ein neuer Tipp. Nach {n} Runden ist eine der drei Lösungen gefunden, sie sind als Ringe markiert.":`The path of the point {wo}: every jump is a new guess. After {n} rounds, one of the three solutions is found. They are marked as rings.`,"Der Weg des Punktes {wo}: Er springt umher und findet keine der drei Lösungen. Sie sind als Ringe markiert.":`The path of the point {wo}: it jumps around and finds none of the three solutions. They are marked as rings.`,"c für das ganze Bild":`c for the whole picture`,"a für das ganze Bild":`a for the whole picture`,"Gefundene Lösung":`Solution found`,"ist nach {n} Runden am Ziel":`arrives after {n} rounds`,"ist nach {n} Runden nicht am Ziel":`has not arrived after {n} rounds`,"das ganze Schiff":`the whole ship`,"das ganze Bild":`the whole picture`},_m=[[`de`,`Deutsch`],[`en`,`English`]],eh=`mandelnaut.sprache`,th=function(){if(typeof document>`u`)return`de`;try{let e=localStorage.getItem(eh);if(e===`de`||e===`en`)return e}catch{}return navigator.language.toLowerCase().startsWith(`de`)?`de`:`en`}();function nh(e){if(e!==th){try{localStorage.setItem(eh,e)}catch{return}location.reload()}}var rh=(e,t)=>e.replace(/\{(\w+)\}/g,(e,n)=>String(t[n]??e)),ih=e=>hm[e]??gm[e];function G(e,t){let n=th===`en`?ih(e)??e:e;return t?rh(n,t):n}var ah=th===`de`?`de-DE`:`en-US`,K=(e,t)=>e.toLocaleString(ah,t),oh=e=>G(`{n} %`,{n:Math.round(e*100)}),q=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=G(n)),r},sh=class{root=q(`div`,`hinweis weg`);timer=0;constructor(e){this.root.setAttribute(`role`,`status`),e.append(this.root)}show(e,t=1100){this.root.textContent=G(e),this.root.classList.remove(`weg`),clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.root.classList.add(`weg`),t)}},ch=class{root;constructor(e,t){this.root=q(`div`,`marke`,t),this.root.setAttribute(`role`,`status`),this.root.hidden=!0,e.append(this.root)}show(e){this.root.hidden=!e}},lh=class{root=q(`div`,`ankunft`);text=q(`span`);constructor(e){this.root.setAttribute(`role`,`status`),this.root.hidden=!0,this.root.append(q(`i`),this.text),e.append(this.root)}show(e){this.root.hidden=e===null,e!==null&&e!==this.text.textContent&&(this.text.textContent=e)}},uh=class{root=q(`div`,`ecke`,`Esc · Menü`);constructor(e){this.root.hidden=!0,e.append(this.root)}show(e){this.root.hidden=!e}},dh=class{root=q(`div`,`tiefe`);enabled=!0;text=``;constructor(e){this.root.hidden=!0,e.append(this.root)}enable(e){this.enabled=e}set(e,t,n=``){if(this.root.hidden=!this.enabled||!t||e<.17,this.root.hidden)return;let r=fh(e)+n;r!==this.text&&(this.root.textContent=this.text=r)}},fh=e=>G(`{x}-fach`,{x:ph(e)});function ph(e){if(e>=18)return`10`+[...String(Math.floor(e+1e-9))].map(e=>`⁰¹²³⁴⁵⁶⁷⁸⁹`[Number(e)]).join(``);let t=10**e,n=Math.max(0,Math.floor(e)-1),r=Math.round(t/10**n)*10**n;for(let[e,t]of[[1e15,` Billiarden`],[1e12,` Billionen`],[1e9,` Milliarden`],[1e6,` Millionen`]])if(r>=e)return K(r/e,{maximumFractionDigits:1})+G(t);return K(r)}var mh=4**12,hh=2**-24,gh=class{cx;cy;bits;limit;last=0;escaped=!1;mant;expo;zx=0n;zy=0n;falten;constructor(e,t,n,r,i={}){if(n<64)throw Error(`Die Bahn braucht mindestens 64 Nachkommastellen.`);this.cx=e,this.cy=t,this.bits=n,this.limit=r;let a=Math.min(r+1,4096);if(this.mant=new Float64Array(a*2),this.expo=new Int32Array(a),this.expo[0]=z,this.falten=i.falten??!1,i.start){[this.zx,this.zy]=i.start;let e=cc(this.zx,this.zy,n);this.mant[0]=e.x,this.mant[1]=e.y,this.expo[0]=e.e}}get done(){return this.escaped||this.last>=this.limit}grow(){let e=Math.min(this.limit+1,this.expo.length*2),t=new Float64Array(e*2),n=new Int32Array(e);t.set(this.mant),n.set(this.expo),this.mant=t,this.expo=n}run(e){let t=performance.now()+e,{cx:n,cy:r,bits:i,falten:a}=this,o=BigInt(i),s=BigInt(i-1),c=BigInt(i-60),{zx:l,zy:u}=this;for(;!this.done;){for(let e=0;e<64&&!this.done;e++){let e=l;l=((e-u)*(e+u)>>o)+n,u=e*u>>s,a&&u>0n&&(u=-u),u+=r;let t=++this.last;t>=this.expo.length&&this.grow();let d=Number(l>>c),f=Number(u>>c),p=Math.max(Math.abs(d),Math.abs(f)),m=-60;if(p<2**32){let e=_h(l,u,i);d=e.x,f=e.y,m=e.e,p=Math.max(Math.abs(d),Math.abs(f))}if(p===0){this.mant[t*2]=this.mant[t*2+1]=0,this.expo[t]=z;continue}let h=nc(p),g=2**-h,_=this.mant[t*2]=d*g,v=this.mant[t*2+1]=f*g,y=this.expo[t]=h+m;y>=11&&(_*_+v*v)*4**y>mh&&(this.escaped=!0)}if(performance.now()>t)break}return this.zx=l,this.zy=u,this.done}at(e){return{x:this.mant[e*2],y:this.mant[e*2+1],e:this.expo[e]}}};function _h(e,t,n){if(e===0n&&t===0n)return{x:0,y:0,e:z};let r=n-60;for(;;){r=Math.max(r-256,0);let i=BigInt(r),a=Number(e>>i),o=Number(t>>i);if(r===0||Math.max(Math.abs(a),Math.abs(o))>=2**60)return ic(a,o,r-n)}}function eg(e,t){let n=e.last+1,r=t.last+1,i=new Float64Array((n+r)*2),a=new Int32Array(n+r);return i.set(e.mant.subarray(0,n*2)),i.set(t.mant.subarray(0,r*2),n*2),a.set(e.expo.subarray(0,n)),a.set(t.expo.subarray(0,r),n),{mant:i,expo:a,last:n+r-1}}function tg(e){let t=new Uint32Array((e.last+1)*5),n=new Float32Array(t.buffer),r=new Int32Array(t.buffer);for(let t=0;t<=e.last;t++){let i=e.mant[t*2],a=e.mant[t*2+1],o=t*5,s=Math.fround(i),c=Math.fround(a);n[o]=s,n[o+1]=c,n[o+2]=i-s,n[o+3]=a-c,r[o+4]=e.expo[t]}return t}var ng=()=>({ax:0,ay:0,ae:z,bx:0,by:0,be:z,rm:0,re:z}),J={x:0,y:0,e:0};function rg(e,t,n){let r=Math.max(Math.abs(e),Math.abs(t));if(r===0||!(r<1/0)||n<-33554432){J.x=J.y=0,J.e=z;return}let i=nc(r),a=2**-i;J.x=e*a,J.y=t*a,J.e=n+i}function ig(e,t,n,r){rg(t.ax*e.ax-t.ay*e.ay,t.ax*e.ay+t.ay*e.ax,t.ae+e.ae);let i=J.x,a=J.y,o=J.e,s=t.ax*e.bx-t.ay*e.by,c=t.ax*e.by+t.ay*e.bx,l=t.ae+e.be;if(e.be<=-33554432||t.ae<=-33554432||t.be-l>70)s=t.bx,c=t.by,l=t.be;else if(l-t.be<=70){let e=Math.max(l,t.be),n=2**(l-e),r=2**(t.be-e);s=s*n+t.bx*r,c=c*n+t.by*r,l=e}rg(s,c,l);let u=J.x,d=J.y,f=J.e,p=0,m=z,h=Math.hypot(e.ax,e.ay);if(e.rm>0&&t.rm>0&&h>0){let r=Math.hypot(e.bx,e.by)*n.m,i=r>0?e.be+n.e:z,a=t.rm,o=t.re;if(r>0&&i-t.re>-70){if(i-t.re>3)a=0;else{let e=Math.max(i,t.re);a=t.rm*2**(t.re-e)-r*2**(i-e),o=e}}a>0&&(rg(a/h,0,o-e.ae),p=J.x,(m=J.e)>e.re||m===e.re&&p>e.rm)&&(p=e.rm,m=e.re)}r.ax=i,r.ay=a,r.ae=o,r.bx=u,r.by=d,r.be=f,r.rm=p,r.re=m}var ag=e=>({m:2**(e-Math.floor(e)),e:Math.floor(e)});function og(e){let t=[];for(let n=Math.ceil(e/4);n>0&&t.length<24;n=n>1?Math.ceil(n/2):0)t.push(n);return t}function sg(e,t,n=hh,r=-1){let i=ag(t);return cg(e.last,t,(t,a)=>{let o=e.mant[t*2],s=e.mant[t*2+1],c=e.expo[t];a.ax=o,a.ay=s,a.ae=c<=-33554432?z:c+1,a.bx=1,a.by=0,a.be=0;let l=Math.hypot(o,s);if(a.rm=0,a.re=z,l>0&&c>-33554432&&t!==r){let e=a.ae,t=n*l,r=i.m/l,o=i.e-a.ae,s=t,c=e;if(o-e>3)s=0;else if(o-e>-70){let n=Math.max(e,o);s=t*2**(e-n)-r*2**(o-n),c=n}s>0&&(rg(s,0,c),a.rm=J.x,a.re=J.e)}})}function cg(e,t,n){let r=Math.max(e-1,0),i=ag(t),a=og(r),o=[],s=0;for(let e of a)o.push(s),s+=e;let c=new Float64Array(s*2),l=new Float64Array(s*2),u=new Float64Array(s),d=new Int32Array(s*3),f=(e,t)=>{c[e*2]=t.ax,c[e*2+1]=t.ay,l[e*2]=t.bx,l[e*2+1]=t.by,u[e]=t.rm,d[e*3]=t.ae,d[e*3+1]=t.be,d[e*3+2]=t.re},p=(e,t)=>{t.ax=c[e*2],t.ay=c[e*2+1],t.bx=l[e*2],t.by=l[e*2+1],t.rm=u[e],t.ae=d[e*3],t.be=d[e*3+1],t.re=d[e*3+2]},m=ng(),h=ng(),g=ng();for(let e=0;e<(a[0]??0);e++){let t=1+e*4;n(t,m),Object.assign(h,m);for(let e=t+1;e<t+4&&e<=r;e++)n(e,m),ig(h,m,i,g),[h,g]=[g,h];f(e,h)}let _=ng(),v=ng();for(let e=1;e<a.length;e++){let t=o[e-1],n=o[e];for(let r=0;r<a[e];r++)p(t+r*2,_),r*2+1<a[e-1]?(p(t+r*2+1,v),ig(_,v,i,h),f(n+r,h)):f(n+r,_)}let y=new Uint32Array(Math.max(s,1)*8),b=new Float32Array(y.buffer),x=new Int32Array(y.buffer);for(let e=0;e<s;e++){let t=e*8;b[t]=c[e*2],b[t+1]=c[e*2+1],b[t+2]=l[e*2],b[t+3]=l[e*2+1],x[t+4]=d[e*3],x[t+5]=d[e*3+1],b[t+6]=u[e]*(1-2**-22),x[t+7]=d[e*3+2]}return{data:y,levels:a.length,offsets:o,reach:t}}var lg=64,ug=-40,dg=(e,t)=>[e[0]*t[0]-e[1]*t[1],e[0]*t[1]+e[1]*t[0]];function fg(e){let t=function(e){let t=Math.hypot(e[0],e[1]),n=Math.sqrt(Math.max((t+e[0])/2,0)),r=Math.sqrt(Math.max((t-e[0])/2,0));return[n,e[1]<0?-r:r]}([1-4*e[0],-4*e[1]]);return[[1,0],[(-1+t[0])/2,t[1]/2],[(-1-t[0])/2,-t[1]/2]]}function pg(e){let t=new Float32Array(16);return t.set([e[0],e[1],e[0]-1,e[1]]),fg(e).forEach((n,r)=>{let i=dg(n,n),a=function(e,t){let n=t[0]*t[0]+t[1]*t[1];return[(e[0]*t[0]+e[1]*t[1])/n,(e[1]*t[0]-e[0]*t[1])/n]}([3*n[0],3*n[1]],[3*i[0]+e[0]-1,3*i[1]+e[1]]);t.set([n[0],n[1],a[0]*a[0]+a[1]*a[1],0],4+r*4)}),t}var mg=class{limit;last=0;escaped=!1;z=[];q=[];step=[];x;y;bits;ax;ay;ended=!1;constructor(e,t,n,r,i){this.limit=r,this.bits=n+lg,this.x=e<<BigInt(lg),this.y=t<<BigInt(lg),this.ax=B(i[0],0,this.bits),this.ay=B(i[1],0,this.bits)}get done(){return this.ended}run(e){let t=performance.now()+e,{bits:n,ax:r,ay:i}=this,a=BigInt(n),o=2n*a,s=r-(1n<<a)<<a,c=i<<a,{x:l,y:u}=this;for(;!this.ended;){for(let e=0;e<16&&!this.ended;e++){let e=l*l-u*u,t=2n*l*u,a=3n*e+s,d=3n*t+c;this.z.push(cc(l,u,n)),this.q.push(cc(a,d,2*n));let f=a*a+d*d;if(f===0n){this.step.push(ic(0,0)),this.escaped=this.ended=!0;break}let p=2n*(e*l-t*u>>o)+r,m=2n*(e*u+t*l>>o)+i,h=(p*a+m*d<<o)/f,g=(m*a-p*d<<o)/f,_=cc(l-h,u-g,n);this.step.push(_);let v=ac(_)<ug;if(v||this.last>=this.limit){this.escaped=v,this.ended=!0;break}l=h,u=g,this.last++}if(performance.now()>t)break}return this.x=l,this.y=u,this.ended}};function hg(e,t){let n=[...e.z,...t.z],r=[...e.q,...t.q],i=[...e.step,...t.step],a=n.length-1,o=e.z.length,s=new Uint32Array(n.length*10),c=new Float32Array(s.buffer),l=new Int32Array(s.buffer),u=(e,t)=>{let n=Math.fround(t.x),r=Math.fround(t.y);c[e]=n,c[e+1]=r,c[e+2]=t.x-n,c[e+3]=t.y-r,l[e+4]=t.e};for(let e=0;e<=a;e++)u(e*10,n[e]),u(e*10+5,r[e]);let d=Math.log2(hh);return{ref:s,last:a,zweite:o,table:cg(a,z/2,(e,t)=>{let s=n[e],c=r[e],l=i[e];if(t.bx=t.by=0,t.be=z,t.ax=t.ay=t.rm=0,t.ae=t.re=z,e===o-1||e===a||s.x===0&&s.y===0||l.x===0&&l.y===0)return;let u=oc({x:6*s.x,y:6*s.y,e:s.e},l),f=oc(u,{x:c.x,y:-c.y,e:-c.e}),p=c.x*c.x+c.y*c.y,m=ic(f.x/p,f.y/p,f.e);t.ax=m.x,t.ay=m.y,t.ae=m.e;let h=ac(c),g=ac(u),_=1.585+ac(function(e,t){if(e.e-t.e>70)return e;if(t.e-e.e>70)return t;let n=Math.max(e.e,t.e),r=2**(e.e-n),i=2**(t.e-n);return ic(e.x*r+t.x*i,e.y*r+t.y*i,n)}(s,l))-g,v=2.585+ac(s)-h,y=Math.min(d-1-Math.max(_,v),(d+g-1)/2,(d+h-1.585)/2),b=Math.floor(y),x=rc(2**(y-b),b);t.rm=x.m,t.re=x.e})}}var gg=1e-6;function _g(e,t,n,r=300,i=`mandelbrot`,a=[0,0]){if(i===`newton`)return function(e,t,n,r,i){let a=n+64,o=BigInt(a),s=V(e,n,a),c=V(t,n,a),l=lc(i[0],a),u=lc(i[1],a),d=l-(1n<<o),f=fg(i),p=[],m=e=>({punkte:Float64Array.from(p),entkommen:null,gefunden:e,nullstellen:f});for(let e=0;e<=r;e++){let t=Number(s>>o-40n)/2**40,n=Number(c>>o-40n)/2**40;p.push(t,n);let r=f.findIndex(e=>Math.hypot(t-e[0],n-e[1])<gg);if(r>=0)return m({runden:e,nummer:r});let i=s*s-c*c>>o,a=s*c>>o-1n,h=2n*(i*s-a*c>>o)+l,g=2n*(i*c+a*s>>o)+u,_=3n*i+d,v=3n*a+u,y=_*_+v*v;if(y===0n)break;s=(h*_+g*v<<o)/y,c=(g*_-h*v<<o)/y}return m(null)}(e,t,n,r,a);let o=BigInt(n),s=4n<<o,c=BigInt(Math.max(n-40,0)),l=2**Math.min(n,40),u=new Float64Array(r*2),d=e=>{u[e*2]=Number(f>>c)/l,u[e*2+1]=Number(p>>c)/l},f=0n,p=0n,m=i===`julia`,h=m?lc(a[0],n):e,g=m?lc(a[1],n):t,_=0;m&&(f=e,p=t,d(_++));for(let e=_;e<=r;e++){let t=f*f>>o,n=p*p>>o;if(t+n>s)return{punkte:u.subarray(0,e*2),entkommen:e-_};if(e===r)break;let a=f*p>>o-1n;p=(i===`schiff`&&a>0n?-a:a)+g,f=t-n+h,d(e)}return{punkte:u,entkommen:null}}function e_(e,t,n,r,i=.001,a=96){let o=[],s=0,c=e.distance(n,t),l=c;for(let u=0;u<a;u++){if(!(l>i*(s+c)))return{schritte:o,treffer:!0,frei:!1,weg:s};if(s>e.maxDistance)return{schritte:o,treffer:!1,frei:!0,weg:s};o.push(l),s+=l,l=e.distance([n[0]+r[0]*s,n[1]+r[1]*s,n[2]+r[2]*s],t)}return{schritte:o,treffer:!1,frei:!1,weg:s}}var t_=(e,t)=>(e+1)**2+t*t<1/16,n_=.12,r_=12742e3,i_=88e25,a_=Math.log10(i_/1616e-38),o_=[[95e19,`unsere Milchstraße`],[4e16,`der Weg von der Sonne zum nächsten Stern`],[9e12,`die Bahn des Neptun um die Sonne`],[139e7,`die Sonne`],[r_,`die Erde`],[347e4,`der Mond`],[88e4,`Deutschland von Nord nach Süd`],[3e4,`eine Großstadt`],[3e3,`ein Berg`],[105,`ein Fußballfeld`],[10,`ein Haus`],[1.7,`ein Mensch`],[.18,`eine Hand`],[.007,`eine Erbse`],[7e-4,`ein Sandkorn`],[7e-5,`die Dicke eines Haars`],[7e-6,`ein rotes Blutkörperchen`],[15e-7,`ein Bakterium`],[1e-7,`ein Virus`],[2e-9,`die Dicke eines DNA-Fadens`],[15e-11,`ein Atom`],[1e-14,`ein Atomkern`],[17e-16,`ein Proton`]],s_=e=>[...String(e)].map(e=>e===`-`?`⁻`:`⁰¹²³⁴⁵⁶⁷⁸⁹`[Number(e)]).join(``);function c_(e){let t={name:o_[0][1],off:1/0};for(let[n,r]of o_){let i=Math.abs(Math.log10(e/n));i<t.off&&(t={name:r,off:i})}return t}function l_(e,t=`diese Welt`){if(!(e>=.5))return``;if(e>a_)return G(`So stark lässt sich in der Wirklichkeit nichts vergrößern. Vom ganzen beobachtbaren Universum bis zur kleinsten sinnvollen Länge der Physik sind es nur 62 Zehnerpotenzen. Du bist bei {n}.`,{n:Math.floor(e)});let n=r_/10**e;if(n>=12e-16)return G(`Wäre {was} so groß wie die Erde, wäre das Stück vor dir etwa so groß wie {ding}.`,{was:G(t),ding:G(c_(n).name)});let r=i_/10**e,i=c_(r);if(i.off<=1.5)return G(`Wäre {was} so groß wie das beobachtbare Universum, wäre das Stück vor dir etwa so groß wie {ding}.`,{was:G(t),ding:G(i.name)});let a=Math.round(Math.log10(17e-16/r));return G(`Wäre {was} so groß wie das beobachtbare Universum, wäre das Stück vor dir {x}-mal kleiner als ein Proton.`,{was:G(t),x:`10${s_(a)}`})}function Y(e,t=2){let n=Math.round(e*10**t)/10**t,r=Math.abs(n).toFixed(t);return r.includes(`.`)&&(r=r.replace(/0+$/,``).replace(/\.$/,``)),(n<0?`−`:``)+r.replace(`.`,`,`)}var u_=`⁰¹²³⁴⁵⁶⁷⁸⁹`,d_=e=>`${Y(e,1)}°`;function f_(e,t){let n=Math.round(e*100)/100,r=Math.round((n-1)*100)/100;return`v → ${Y(n)}·${t} − ${r===1?``:`${Y(r)}·`}Ecke`}var p_=(e,t,n)=>`v → ${Y(e)} · Kugel(Kasten(v)) + c, Kern ${Y(t)}, Faltung ${Y(n)}`,m_={mandelbulb:{kurz:`Ein Versuch, das berühmte Apfelmännchen in den Raum zu holen: eine Knolle, auf der Knollen wachsen, auf denen wieder Knollen wachsen.`,formel:([e=8,t=0,n=0])=>`z → z${function(e){let t=Math.round(e*100)/100;return Number.isInteger(t)&&t>=0?String(t).replace(/\d/g,e=>u_.charAt(Number(e))):`^${Y(t)}`}(e)} + c${t?`, Drehung ${d_(t)}`:``}${n?`, Neigung ${d_(n)}`:``}`,rechnung:`Jeder Punkt im Raum wird einzeln geprüft. Er heißt c und ist zugleich der Start. Eine Runde nimmt den Abstand zur Mitte hoch n und die beiden Richtungswinkel mal n, dann kommt c dazu. Das wiederholt sich. Bleibt das Ergebnis für immer in der Nähe, gehört c zur Knolle. Fliegt es davon, ist dort leerer Raum. Der Regler Potenz ist das n.`,bau:`Winkel mal n heißt: Der Raum wird mehrfach um die Mitte gewickelt. Weit entfernte Stellen landen so am selben Ort, und jede Beule trägt wieder Beulen. Die Regler Drehung und Neigung zählen in jeder Runde einen festen Winkel dazu: Drehung um die Achse der Knolle herum, Neigung zur Achse hin oder von ihr weg.`,herkunft:`Von einer Mandelbrot-Menge im Raum träumte der Mathematiker und Autor Rudy Rucker schon Ende der 1980er. Daniel White stellte 2007 die Formel mit den Winkeln vor, Paul Nylander schlug höhere Potenzen vor. 2009 entstanden so die ersten Bilder der Knolle mit Potenz 8.`,wissen:[`Eine echte Mandelbrot-Menge in 3D gibt es nicht. Die Rechnung braucht Zahlen, die man malnehmen kann wie Punkte auf einem Blatt. Für Punkte im Raum gibt es so ein Malnehmen nicht. Die Mandelbulb behilft sich mit Winkeln.`,`Die flache Mandelbrot-Menge rechnet mit Potenz 2. Im Raum entsteht die knollige Form mit ihren feinen Details erst bei höheren Potenzen. Die meisten Bilder nutzen die 8. Der Regler Potenz zeigt dir die anderen.`,`Daniel White nannte die echte Mandelbrot-Menge im Raum den Heiligen Gral der Fraktale. Die Mandelbulb beschrieb er als möglichen Kandidaten. Ob sie es wirklich ist, ließ er offen.`,`Im Trickfilm „Baymax“ (Big Hero 6, 2014) fliegen die Helden am Ende durch ein Portal. Dessen Inneres hat Disney aus einer Abwandlung der Mandelbulb gebaut.`,`Hier gibt es keine Dreiecke und kein Modell. Für jeden Bildpunkt tastet sich ein Strahl vor, und eine Formel sagt ihm, wie weit er gefahrlos gehen darf. Die Idee ist von 1989: John C. Hart und Kollegen zeichneten so Fraktale im Raum.`,`Die Formel verzerrt kleine Formen. Fachleute sagen: Sie ist nicht winkeltreu. Tief unten werden die Muster deshalb lang gezogen wie Teig. Die flache Mandelbrot-Menge kennt das nicht, dort behält jede Vergrößerung ihre Form.`,`Anders als im Menger-Schwamm ist hier irgendwann Schluss. Etwa beim Milliardenfachen reichen die Zahlen des Rechners nicht mehr aus, um zwei Nachbarpunkte zu unterscheiden.`]},menger:{kurz:`Ein Würfel, aus dem immer wieder die Mitte herausgebohrt wird. Am Ende ist fast nichts mehr da, und trotzdem hält alles zusammen.`,formel:([e=1/3,t=0,n=0])=>{let r=`${t?`, Streckung ${Y(t*100,0)} %`:``}${n?`, Versatz ${Y(n*100,0)} %`:``}`;return`Würfel → 20${r?``:` kleinere`}, Loch ${Y(e*100,1)} %${r}`},rechnung:`Teile einen Würfel in 3 mal 3 mal 3 kleine Würfel, also 27. Nimm den in der Mitte heraus und die sechs in den Mitten der Seiten. 20 bleiben. Mit jedem der 20 machst du dasselbe, und wieder, und wieder. Der Regler Lochgröße legt fest, wie breit die Schächte sind. Das Original nimmt ein Drittel.`,bau:`Nach einer Runde sind es 20 Würfel, nach zwei 400, nach drei 8000. Jede Runde bohrt neue, dreimal feinere Schächte in alles, was noch steht. In dieser App hört das nie auf: Fliegst du in einen Schacht, ist die nächste Ebene schon da. Streckung macht die Löcher länglich, Versatz schiebt sie aus der Mitte.`,herkunft:`Der österreichische Mathematiker Karl Menger beschrieb den Schwamm 1926. Er suchte keine schöne Form. Er wollte klären, was eine Kurve eigentlich ist und welche Dimension sie hat. Der Schwamm war sein Beweisstück.`,wissen:[`Jede Runde lässt nur 20 von 27 Teilen stehen. Der Rauminhalt schrumpft so gegen null, die Oberfläche wächst über alle Grenzen. Am Ende steht ein Körper fast ohne Stoff, aber mit unendlich viel Wand.`,`Mathematiker geben dem klassischen Schwamm die Dimension 2,727. Das heißt: mehr als eine Fläche, weniger als ein Körper. Dreimal so groß gebaut, besteht er aus 20 Kopien seiner selbst. Eine Fläche bräuchte 9, ein voller Würfel 27.`,`Menger bewies: Jede Kurve, die man sich ausdenken kann, egal wie verzweigt oder verschlungen, passt verbogen in diesen Schwamm. Er heißt deshalb auch universelle Kurve.`,`Schneidet man den Schwamm schräg durch die Mitte, quer zur Linie von Ecke zu Ecke, erscheint ein Sechseck voller sechszackiger Sterne. Aufgefallen ist das erst 2007.`,`Jede Außenseite zeigt ein bekanntes Muster: ein Quadrat mit einem Loch in der Mitte, drumherum acht kleinere Löcher, und so weiter. Es heißt Sierpinski-Teppich. Der Schwamm ist seine Fassung im Raum.`,`Im Oktober 2014 falteten Menschen an rund 20 Orten der Welt je einen Schwamm der dritten Stufe aus Visitenkarten, 8000 Würfel pro Schwamm. Zusammen gedacht ergeben sie einen Schwamm der vierten Stufe. Das Projekt hieß MegaMenger.`,`Die App merkt sich deinen Ort als Nummer des Würfels, mit beliebig vielen Stellen. Deshalb kannst du tiefer fliegen, als gewöhnliche Rechnerzahlen reichen. Jede Ebene ist dreimal kleiner als die vorige, und es kommt immer noch eine.`]},mandelbox:{kurz:`Ein Würfel voller Hallen, Bögen und Türme. Er entsteht aus drei Handgriffen: falten, umstülpen, vergrößern.`,formel:([e=2,t=.5,n=1])=>p_(e,t,n),rechnung:`Eine Runde hat vier Schritte. Kasten: Was über eine Wand hinausragt, wird an ihr zurückgeklappt. Kugel: Was nahe der Mitte liegt, wird nach außen gestülpt. Dann wird alles mit dem Maßstab vergrößert. Zuletzt kommt der Startpunkt c dazu. Punkte, die dabei für immer in der Nähe bleiben, bilden die Mandelbox.`,bau:`Falten und Vergrößern arbeiten gegeneinander: Das eine holt Punkte zurück, das andere treibt sie fort. Wo es knapp ausgeht, entstehen Kanten und Muster in jeder Größe. Die Kastenfaltung bringt die geraden Mauern, die Kugelfaltung die runden Kuppeln und Nischen.`,herkunft:`Tom Lowe fand die Mandelbox 2010. Der Name verbindet Mandelbrot mit Box: Wie bei der Mandelbrot-Menge wird für jeden Startpunkt geprüft, ob er entkommt. Nur wird hier gefaltet statt malgenommen.`,wissen:[`Die Regler stehen am Anfang auf den Werten, die als Standard der Mandelbox gelten: Maßstab 2, Kern 0,5 und Faltung 1.`,`Der Regler Kern ist der innere Rand der Kugelfaltung. Was näher an der Mitte liegt, wird nicht umgestülpt, sondern nur vergrößert. Beim Wert 0,5 auf das Vierfache.`,`Die Rechnung braucht kein Malnehmen von Punkten, nur Klappen, Stülpen und Strecken. Deshalb gibt es die Mandelbox in jeder Dimension, auch in vier oder fünf. Gezeichnet wird sie meist in drei.`,`Die Kastenfaltung kannst du dir mit Papier vorstellen: Ein Streifen, der über die Tischkante ragt, wird an der Kante zurückgeklappt. Hier passiert das in allen drei Richtungen zugleich.`,`Die Welt hat keinen Boden. Jede Mauer löst sich beim Näherkommen in neue Hallen auf. Die App wechselt dabei unbemerkt die Ebene und rechnet deinen Ort mit beliebig vielen Stellen.`,`Das Bild entsteht ohne Dreiecke. Jeder Strahl fragt eine Formel, wie weit die nächste Wand mindestens entfernt ist, und springt so weit. Die Formel nennt lieber zu wenig als zu viel. Sonst schösse der Strahl durch eine Wand, und du sähest Löcher.`]},koralle:{kurz:`Eine Mandelbox, die sich in jeder Runde umdreht. Statt Mauern wachsen Höhlen, Waben und Äste wie in einem Riff.`,formel:([e=-1.5,t=.5,n=1])=>p_(e,t,n),rechnung:`Dieselben Schritte wie in der Mandelbox: an den Wänden eines Kastens zurückklappen, an einer Kugel umstülpen, vergrößern, Startpunkt dazu. Der Unterschied ist das Minus vor dem Maßstab. Es wirft jeden Punkt in jeder Runde durch die Mitte auf die gegenüberliegende Seite.`,bau:`Das ständige Hin und Her durch die Mitte bricht die geraden Fluchten der Mandelbox auf. Übrig bleiben rauere, gewachsen wirkende Formen: Höhlen, Waben, Verästelungen. Beim Maßstab −1,5 ist die Welt besonders dicht gepackt.`,herkunft:`Die Rechnung stammt von Tom Lowe, der 2010 die Mandelbox fand. Dem Maßstab −1,5 widmet er auf seiner Seite ein eigenes Kapitel, weil dort besonders viele verschiedene Formen stecken. Den Namen Koralle hat diese App vergeben.`,wissen:[`Ein einziges Vorzeichen trennt diese Welt von der Mandelbox. Dieselben Schritte, dieselben Regler, nur ein Minus vor dem Maßstab. Mehr braucht es nicht für eine völlig andere Landschaft.`,`Tom Lowe zeigt in der Box mit Maßstab −1,5 Stellen, die anderen bekannten Fraktalen ähneln: Schneeflocken mit gezackten Rändern, feinen Staub aus Punkten und Muster aus lauter Kreisen wie im Kleinschen Fraktal.`,`Warum gerade −1,5? Lowe schreibt: Der Wert ist gerade klein genug, dass an den Ecken keine losen Kästen mehr schweben, und die Box wird viel dichter.`,`Bei negativem Maßstab ist die Welt immer gleich groß: viermal die Faltgrenze von Kante zu Kante. Bei positivem Maßstab wächst oder schrumpft sie mit dem Regler.`,`Das Verfahren, mit dem das Bild entsteht, heißt Sphere Tracing. Der Strahl denkt sich an jeder Stelle eine Kugel aus freiem Raum und springt bis an ihren Rand. John C. Hart hat es 1996 unter diesem Namen beschrieben.`,`Auch hier gibt es keinen Grund. Jede Wabe besteht aus kleineren Waben. Fliegst du hinein, rechnet die App die nächste Ebene einfach weiter.`]},sierpinski:{kurz:`Eine Pyramide aus vier kleineren Pyramiden, die wieder aus vier kleineren bestehen. Und so weiter, ohne Ende.`,formel:([e=2,t=0,n=0])=>`${f_(e,`Falten(v)`)}${t||n?`, gedreht ${d_(t)}/${d_(n)}`:``}`,rechnung:`Drei unsichtbare Spiegel klappen jeden Punkt in dieselbe Ecke des Raums. Dann wird alles von einer Spitze der Pyramide aus vergrößert, am Anfang auf das Doppelte. Das wiederholt sich. Punkte, die dabei nie davonfliegen, gehören zur Figur. Die Regler Drehung und Verdrehung drehen den Raum vor und nach dem Spiegeln.`,bau:`Das Verdoppeln macht aus jeder Pyramide vier halb so große an ihren Ecken. Die Mitte bleibt leer. Die Spiegel sorgen dafür, dass alle vier Ecken gleich behandelt werden. Schon kleine Drehungen verbiegen die klare Pyramide zu Kristallen und Blüten.`,herkunft:`Der polnische Mathematiker Wacław Sierpiński beschrieb 1915 das Dreieck, das seinen Namen trägt. Diese Pyramide ist dessen Fassung im Raum. Das Muster selbst ist viel älter: Es schmückt schon Steinböden des 13. Jahrhunderts in Italien.`,wissen:[`Diese Figur hat genau die Dimension 2, wie ein Blatt Papier. Doppelt so groß gebaut, besteht sie aus 4 Kopien ihrer selbst. Genau das gilt auch für ein Quadrat. Dabei steht sie im Raum und ist fast überall leer.`,`Mit jeder Runde halbiert sich der Rauminhalt und geht gegen null. Die Oberfläche bleibt dagegen in jeder Runde exakt gleich groß: Vier halb so große Pyramiden haben zusammen so viel Fläche wie die eine große.`,`Von der richtigen Seite beleuchtet, wirft die löchrige Pyramide einen Schatten ohne ein einziges Loch: ein volles Quadrat.`,`Das flache Sierpinski-Dreieck steckt im Pascalschen Dreieck, in dem jede Zahl die Summe der beiden über ihr ist. Färbst du alle ungeraden Zahlen ein, erscheint das Muster.`,`Ein Würfelspiel zeichnet das Dreieck von selbst: Nimm drei Ecken und einen Punkt. Würfle eine Ecke aus, geh die halbe Strecke zu ihr, setz einen Punkt. Nach ein paar tausend Würfen steht das Muster da. Das Verfahren heißt Chaos-Spiel.`,`Die Spiegel-Methode hinter dieser Welt hat 2010 ein Nutzer namens knighty im Forum Fractal Forums vorgestellt. Mit ihr lässt sich die Pyramide per Regler verdrehen.`,`Die Welt ist endlos: In jeder Ecke sitzt wieder eine ganze Pyramide. Die App halbiert beim Eintauchen unbemerkt ihren Maßstab, immer wieder.`]},wolkenfels:{kurz:`Ein Fels wie aus Blumenkohl oder Gewitterwolken. Gebaut aus Spiegeln, einer kleinen Drehung und einer Lupe.`,formel:([e=2,t=14,n=0])=>f_(e,`Drehen(Falten(v); ${d_(t)}; ${Y(n,1)})`),rechnung:`Spiegel klappen jeden Punkt in einen schmalen Keil des Raums. Dann wird er ein kleines Stück gedreht. Zuletzt wird alles von einer Ecke aus vergrößert. Das wiederholt sich. Ohne die Drehung käme eine Doppelpyramide aus sechs kleineren Doppelpyramiden heraus, sauber und kantig.`,bau:`Durch die Drehung passen die Kopien nicht mehr sauber aufeinander. Jede Runde setzt sie ein wenig schief an. Aus geraden Kanten werden Knubbel auf Knubbeln, wie die Röschen eines Blumenkohls. Der Regler Neigung hat nur ein schmales Band: Außerhalb davon zerfällt der Fels zu Staub.`,herkunft:`Name und Rezept stammen aus dieser App. Die Technik heißt Kaleidoscopic IFS, kurz KIFS: spiegeln wie im Kaleidoskop, drehen, vergrößern. Vorgestellt hat sie 2010 ein Nutzer namens knighty im Forum Fractal Forums.`,wissen:[`Ein Kaleidoskop macht mit Spiegeln aus wenigen Glasstückchen ein ganzes Muster. Hier passiert dasselbe im Raum, nur wird nach jedem Spiegeln vergrößert und von vorn begonnen.`,`knighty zeigte mit derselben Technik gleich eine ganze Familie: Fassungen aller fünf regelmäßigen Körper, von der Pyramide bis zum Zwanzigflächner, und auch den Menger-Schwamm.`,`Dreh den Regler Drehung nur um ein paar Grad. Weil sich jede Abweichung in jeder Runde wiederholt und dabei vergrößert wird, sieht die ganze Welt danach anders aus.`,`Echter Blumenkohl ist selbst fast ein Fraktal: Jedes Röschen sieht aus wie der ganze Kopf im Kleinen. Am deutlichsten zeigt das die Sorte Romanesco. Nur hört die Natur nach ein paar Stufen auf.`,`Dieser Fels hört nicht auf. Jeder Knubbel trägt wieder Knubbel, so tief du auch fliegst.`,`Gezeichnet wird ohne Modell: Eine Formel schätzt für jeden Punkt im Raum, wie weit der Fels mindestens entfernt ist. Mehr braucht der Strahl nicht, um sich heranzutasten.`]},klein:{kurz:`Eine endlose Halle aus Spiegeln. In ihrer Mitte hängt eine Kugel, und in der steckt dieselbe Halle noch einmal, umgestülpt.`,formel:([e=1.04,t=1.4,n=.12])=>`w = Spiegeln(v), w → ${Y(e)}²·w/|w|², Höhe ${Y(t)}, Säulen ${Y(n)}`,rechnung:`Die Wände eines Kastens sind Spiegel und klappen jeden Punkt in den Raum zurück. In der Mitte sitzt eine Kugel. Sie stülpt um: Was knapp unter ihrer Oberfläche liegt, bleibt fast dort. Was tief innen liegt, fliegt weit hinaus. Das wiederholt sich, bis der Punkt außerhalb der Kugel zur Ruhe kommt.`,bau:`Draußen stehen Boden, Decke und Säulen. Die Kugel ist ein Tor: In ihr steckt die ganze Halle noch einmal, nach innen gestülpt, samt ihrer eigenen Kugel. Darin wieder eine, ohne Ende. Die Perlenketten und Blasen an den Wänden sind Spiegelbilder von Spiegelbildern.`,herkunft:`Die Mathematik dahinter heißt Kleinsche Gruppen. Felix Klein und Henri Poincaré begründeten sie 1883. Die Fassung im Raum fand um 2011 ein Nutzer namens Theli-at, der Programmierer knighty machte daraus eine eigene Formel. Fans nennen sie Pseudo-Kleinian.`,wissen:[`Umstülpen an einer Kugel heißt: Innen und außen tauschen die Plätze. Der ganze Raum außerhalb passt danach in die Kugel. Ein wenig wie ein ganzes Zimmer, das sich in einer Christbaumkugel spiegelt.`,`Umstülpen macht aus ebenen Flächen Kugeln. Der flache Boden und die Decke der Halle erscheinen in der Kugel deshalb als Blasen, und in jeder Blase stecken wieder kleinere.`,`Felix Klein zeichnete solche Muster im 19. Jahrhundert von Hand. Wie fein sie wirklich sind, zeigten erst Computer. Das Buch „Indra’s Pearls“ von Mumford, Series und Wright hat sie 2002 bekannt gemacht.`,`Der Buchtitel meint Indras Netz aus einer buddhistischen Schrift: ein unendliches Netz aus Perlen, in dem sich jede Perle in jeder anderen spiegelt. Genau das siehst du hier.`,`Das erste gedruckte Bild der Mandelbrot-Menge entstand 1978 nebenbei, in einer Arbeit über Kleinsche Gruppen. Die beiden berühmten Fraktale sind also alte Bekannte.`,`Das „Pseudo“ im Namen ist ehrlich gemeint: Die Halle sieht aus wie ein Kleinsches Fraktal, wird aber anders gerechnet. Sie nutzt die Faltungen der Mandelbox, nur ohne das Vergrößern.`,`Ganz in der Mitte der Kugel stülpt die Rechnung nicht mehr um, sie vergrößert nur noch. Dort liegt ein Stück der Halle 400-fach verkleinert.`]},quaternion:{kurz:`Ein Körper aus vier Dimensionen. Du siehst einen Schnitt durch ihn, und vorn ist er aufgeschnitten wie eine Frucht.`,formel:([e=38.8,t=5,n=0])=>{let[r,i]=_p([e,t]),a=n?`, q₄ = ${Y(n)}`:``;return`q → q² ${r<0?`−`:`+`} ${Y(Math.abs(r),3)} ${i<0?`−`:`+`} ${Y(Math.abs(i),3)}i${a}`},rechnung:`Ein Quaternion q ist eine Zahl aus vier Teilen. Drei davon sind dein Ort im Raum, den vierten legt der Regler Vierte Dimension fest. Eine Runde nimmt q mal sich selbst und zählt immer dieselbe Zahl c dazu. Bleibt q für immer in der Nähe, gehört der Ort zum Körper. Spiralwinkel und Öffnung wählen das c.`,bau:`Auf der Schnittfläche liegt ein flaches Muster, eine Julia-Menge. Dahinter zieht sich jeder ihrer Punkte zu einem Band in die Tiefe. Der Spiralwinkel bestimmt die Arme: 120° gibt drei, 90° vier, 72° fünf. Mehr Öffnung lockert die Form auf. Der Regler Aufschnitt schiebt die Schnittfläche vor und zurück.`,herkunft:`William Rowan Hamilton fand die Quaternionen am 16. Oktober 1843 auf einem Spaziergang in Dublin. Julia-Mengen sind nach dem Franzosen Gaston Julia benannt, der sie um 1918 untersuchte. Alan Norton brachte beides 1982 zusammen und zeigte die ersten Bilder solcher Körper.`,wissen:[`Hamilton war so begeistert, dass er seine Formel mit dem Taschenmesser in eine Brücke ritzte: i² = j² = k² = ijk = −1. Die Ritzerei ist verschwunden. Heute erinnert an der Broom Bridge in Dublin eine Tafel daran.`,`Hamilton suchte lange nach Zahlen aus drei Teilen, die man malnehmen und teilen kann. Erst mit vier Teilen klappte es. 1877 bewies Georg Frobenius, dass es mit drei gar nicht gehen kann.`,`Bei Quaternionen zählt die Reihenfolge: i mal j ist k, aber j mal i ist minus k. Beim Drehen im Raum ist es genauso. Kippe ein Buch erst nach vorn und dann zur Seite, und es liegt anders als umgekehrt.`,`Quaternionen sind Alltag in der Technik. Computergrafik und Robotik rechnen damit Drehungen, und auch die Lage von Raumfahrzeugen wird oft mit ihnen gesteuert.`,`Die Mandelbrot-Menge ist die Landkarte zu dieser Welt. Zu jedem Ort c auf ihr gehört eine eigene Julia-Menge. Der Spiralwinkel wandert am Rand ihres Hauptkörpers entlang, die Öffnung geht ein Stück nach außen.`,`Liegt c außerhalb der Mandelbrot-Menge, zerfällt die flache Julia-Menge in lauter einzelne Punkte. Das wussten Gaston Julia und Pierre Fatou schon lange vor dem ersten Computerbild.`,`Auf der Schnittfläche behalten die Spiralen in jeder Vergrößerung ihre Gestalt. An den Flanken werden die Formen dagegen immer länger gezogen, bis nur noch Bänder bleiben. Die schönsten Tauchgänge beginnen deshalb vorn.`,`Für Körper wie diesen entstand die Technik dieser App. 1989 zeigten John C. Hart, Daniel Sandin und Louis Kauffman, wie eine Abstandsformel einem Sehstrahl sagt, wie weit er springen darf. Ihr Beispiel waren Julia-Mengen aus Quaternionen.`]},landschaft:{kurz:`Die Mandelbrot-Menge als Gebirge: Die Menge selbst ist eine Hochebene, ringsum fällt das Land in Stufen ab.`,formel:([e=1,t=.6,n=1.5])=>`z → z² + c, Tiefe ${Y(e)} × Abstand, Stufen ${Y(t)} / ${Y(n)}`,rechnung:`Jeder Ort auf der Karte ist eine Zahl c. Start ist z = 0, dann immer wieder: z mal sich selbst, plus c. Bleibt z für immer klein, gehört der Ort zur Menge. Das ist dieselbe Rechnung wie im flachen Tiefenzoom. Hier wird aus dem Ergebnis aber keine Farbe, sondern eine Höhe.`,bau:`Die Menge liegt oben als flache Hochebene. Außerhalb verrät die Rechnung, wie weit der Rand ungefähr entfernt ist. Je weiter weg, desto tiefer liegt das Land. Der Regler Steilheit legt fest, wie schnell es abfällt. Stufen und Stufenzahl schneiden Treppen hinein: wie kantig und wie viele.`,herkunft:`Das erste Bild der Menge druckten Robert Brooks und Peter Matelski 1978, berühmt machte sie Benoît Mandelbrot ab 1980. Die Formel für den Abstand geht auf William Thurston zurück. Bekannt wurde sie 1986 durch das Buch „The Beauty of Fractals“ von Peitgen und Richter.`,wissen:[`Die Tiefe des Landes richtet sich nach dem Abstand zum Rand der Menge, nicht nach der Zahl der Runden wie die Farben im Tiefenzoom. Bei Steilheit 1 liegt der Boden etwa so tief, wie der Rand entfernt ist.`,`Bis zur Kante der Hochebene sind es unendlich viele Stufen. Jede ist um denselben Anteil kleiner als die vorige. Die Stufenzahl sagt, wie viele Stufen auf eine Halbierung des Abstands kommen.`,`Weil die Tiefe immer im selben Verhältnis zum Abstand steht, sieht das Gelände in jeder Vergrößerung gleich aus. Beim Anflug verlierst du deshalb leicht jedes Gefühl für Größe.`,`Die kleinen Tafelberge im Vorland sind Ableger: verkleinerte Kopien der ganzen Menge. Keiner steht für sich. Adrien Douady und John Hubbard bewiesen 1982, dass alles über haarfeine Grate zusammenhängt.`,`Der Nullpunkt dieser Welt ist ein besonderer Ort der Menge: Bei −0,1011 + 0,9563i treffen sich drei Äste. Im Tiefenzoom findest du ihn über der großen oberen Knospe.`,`Die Kante der Hochebene ist unendlich lang. Sie ist so stark zerknittert, dass Mathematiker ihr die Dimension 2 geben, wie einer Fläche. Bewiesen hat das Mitsuhiro Shishikura.`,`Weit draußen ist das Land eine Ebene. Ab einem Abstand von etwa 1 zur Menge fällt es nicht weiter ab. Zum Vergleich: Die ganze Menge ist gut 2 Einheiten breit.`,`Auch dieses Gebirge besteht nicht aus Dreiecken. Die Abstandsformel, die dem Land seine Höhe gibt, sagt zugleich jedem Sehstrahl, wie weit er gefahrlos springen darf.`]}},h_={kurz:`Eine gewürfelte Welt. Ihre Nummer legt das Rezept fest. Entworfen hat sie niemand, gut möglich, dass du sie als erster Mensch siehst.`,formel:()=>`v → Maßstab · Drehen(Spiegeln(v)) + fester Punkt`,rechnung:`Aus der Nummer entsteht immer dasselbe Rezept. Eine Runde dreht den Punkt, klappt ihn an einigen Spiegeln um, stülpt ihn in manchen Welten an einer Kugel um und vergrößert zuletzt alles von einem festen Punkt aus. Das wiederholt sich. Was dabei nie davonfliegt, ist die Welt.`,bau:`Die Spiegel geben der Welt ihre Symmetrie, die Drehungen stören sie, das Vergrößern wiederholt alles im Kleinen. Welche Spiegel, welche Winkel und welcher Maßstab gelten, bestimmt allein die Nummer. Mit den Reglern verschiebst du das gewürfelte Rezept ein Stück.`,herkunft:`Diese Welten hat niemand gefunden oder benannt. Die App würfelt sie aus den Nummern 1 bis 999\xA0999. Die Technik dahinter heißt Kaleidoscopic IFS und stammt von 2010, von einem Nutzer namens knighty im Forum Fractal Forums.`,wissen:[`Dieselbe Nummer ergibt auf jedem Rechner dieselbe Welt. Merk sie dir oder gib sie weiter, dann findet jeder genau diesen Ort wieder.`,`Nicht jeder Wurf taugt. Ein Gutachter im Programm schaut mit ein paar hundert Strahlen hin und verwirft Welten, die leer, glatt oder zu aufwendig zu rechnen sind. Im Schnitt braucht eine Nummer drei Würfe.`,`Die Spiegel stehen meist so wie die Flächen eines regelmäßigen Körpers: Pyramide, Würfel, Achtflächner oder Zwanzigflächner. Manche Welten bekommen stattdessen frei gewürfelte Spiegel.`,`Die Namen setzt die App aus Silben zusammen. Es gibt rund 6500 mögliche Namen, aber fast eine Million Nummern. Namen kommen also mehrfach vor, eine Nummer nie.`,`Jede dieser Welten passt in eine Kugel. Das Rezept ist so gebaut, dass alles außerhalb mit jeder Runde weiter wegfliegt. So weiß die App sicher, wo die Welt aufhört.`,`Auch die Regler haben Grenzen, die die App für jede Welt einzeln ausmisst. Jenseits davon würde die Welt zu Staub zerfallen oder ganz verschwinden.`,`Wie alle Welten aus dem Baukasten ist auch diese endlos. Du kannst in jede Ecke hineinfliegen, und es kommt immer noch eine Ebene.`]};function g_(e=0,t=0){let n=(e,t)=>Math.abs(e)<5e-5?``:` ${e<0?`−`:`+`} ${Y(Math.abs(e),4)}${t}`;return n(e,``)+n(t,`·i`)}var __={mandelbrot:{kurz:`Die Mandelbrot-Menge, das berühmteste Fraktal der Welt. Du kannst bis zum 10¹⁰⁰⁰-Fachen hineinzoomen und findest immer neue Formen.`,formel:()=>`z → z² + c`,rechnung:`Jeder Bildpunkt ist eine Zahl c. Start ist z = 0. Dann immer wieder: z mal sich selbst nehmen und c dazuzählen. Bleibt z für immer klein, gehört c zur Menge und wird schwarz. Wächst z über alle Grenzen, zeigt die Farbe, nach wie vielen Runden es entkommen ist.`,bau:`Die Zahlen hier haben zwei Teile und heißen komplexe Zahlen. Stell sie dir als Punkte auf einem Blatt vor: ein Teil für rechts und links, einer für oben und unten. Malnehmen heißt dann drehen und strecken. Dieses Drehen und Strecken, Runde um Runde, erzeugt die Wirbel und Spiralen am Rand.`,herkunft:`Die Vorarbeit leisteten Pierre Fatou und Gaston Julia um 1918, ganz ohne Computer. Das erste Bild druckten Robert Brooks und Peter Matelski 1978. Benoît Mandelbrot machte die Menge ab 1980 mit Computerbildern berühmt. Den Namen gaben ihr Adrien Douady und John Hubbard.`,wissen:[`Auf Deutsch heißt die Menge auch Apfelmännchen. Der Name kommt von der Form: Sie erinnert an eine Figur aus verschieden großen Äpfeln.`,`Die Menge ist ein einziges Stück. Jede noch so ferne Insel hängt über haarfeine Fäden mit dem Rest zusammen. Adrien Douady und John Hubbard haben das 1982 bewiesen.`,`Überall am Rand sitzen kleine Kopien der ganzen Menge, mit Körper, Kopf und Antenne. Es sind unendlich viele. Hier heißen sie Ableger, auf Englisch Minibrot.`,`Der Rand ist unendlich lang. Er ist so zerknittert, dass Mathematiker ihm die Dimension 2 geben, wie einer Fläche. Mehr geht auf einem Blatt nicht. Bewiesen hat das Mitsuhiro Shishikura Anfang der 1990er.`,`Im Seepferdchental steckt die Zahl Pi. Geh von der Kerbe bei −0,75 ein winziges Stück nach oben und zähl die Runden bis zum Entkommen. Runden mal Abstand ergibt fast 3,14159. Dave Boll hat das 1991 bemerkt, als er etwas ganz anderes prüfen wollte.`,`Ein Beispiel dazu: 0,0001 über der Kerbe braucht die Rechnung 31\xA0417 Runden. Je kleiner der Abstand, desto mehr Stellen von Pi erscheinen.`,`Links am Kopf hängt ein Kreis, daran ein kleinerer, und so weiter. Das Größenverhältnis von einem zum nächsten nähert sich 4,669. Diese Zahl heißt Feigenbaum-Konstante. Sie taucht in ganz anderen Rechnungen wieder auf, immer dort, wo Ordnung ins Chaos kippt.`,`Die Fläche der Menge beträgt etwa 1,5066. Mehr als geschätzt ist das nicht: Eine Formel für den genauen Wert kennt bis heute niemand.`,`Zu jedem Punkt c gehört ein eigenes Fraktal, seine Julia-Menge. Die Mandelbrot-Menge ist die Landkarte dazu: Liegt c in der Menge, ist seine Julia-Menge ein einziges Stück. Liegt c draußen, zerfällt sie zu Staub.`,`An manchen Randpunkten sieht die Mandelbrot-Menge aus der Nähe fast genauso aus wie die Julia-Menge, die zu diesem Punkt gehört. Die Mathematikerin Tan Lei hat das 1990 bewiesen.`,`Die berühmteste offene Frage heißt MLC. Grob gesagt: Hängt die Menge auch im Allerkleinsten überall ordentlich zusammen, oder gibt es Stellen, an denen sie unendlich fein zerfasert? Das ist bis heute nicht bewiesen.`,`Vergrößerst du ein Atom auf die Größe des sichtbaren Universums, ist das ein Zoom von rund 10³⁷. Von der Planck-Länge, unter der die bekannte Physik nichts mehr aussagt, bis zum Universum sind es knapp 10⁶². Dieser Zoom reicht bis 10¹⁰⁰⁰.`,`So tief rechnet kein Rechner jeden Bildpunkt genau. Der Trick heißt Störungsrechnung: Ein einziger Punkt wird mit bis zu gut tausend Stellen gerechnet, alle anderen nur als winzige Abweichung davon. K. I. Martin hat das 2013 bekannt gemacht.`,`In der Tiefe braucht ein Bildpunkt zehntausende bis hunderttausende Runden. Die App fasst viele Runden zu einem Sprung zusammen, sonst käme nie ein Bild zustande.`,`Die Farben gehören nicht zur Mathematik. Fest steht nur, was schwarz ist. Außen zählt die Rechnung Runden, und wie daraus Farben werden, ist reine Geschmackssache. Mit P wechselst du die Palette.`,`Die ganze Menge passt in einen Kreis mit Radius 2 um die Null. Ist z einmal weiter weg als 2, kehrt es nie zurück. Daran erkennt die Rechnung sicher, dass ein Punkt entkommt.`,`Weltberühmt wurde die Menge im August 1985 durch das Titelbild der Zeitschrift Scientific American. Die Bilder dazu kamen aus Bremen, von Heinz-Otto Peitgen und Peter Richter.`,`Es gibt hier unendlich viel zu sehen, weil sich nichts genau wiederholt. Jeder Ableger ähnelt der ganzen Menge, aber keiner ist eine genaue Kopie. Gut möglich, dass noch nie jemand gesehen hat, was gerade auf deinem Bildschirm ist.`]},julia:{kurz:`Julia-Mengen, die Geschwister der Mandelbrot-Menge. Jede Zahl c ergibt ein eigenes Bild, und du suchst sie dir auf der Karte aus.`,formel:([e,t])=>`z → z²${g_(e,t)}`,rechnung:`Jeder Bildpunkt ist ein Startwert z. Dann immer wieder: z mal sich selbst nehmen und c dazuzählen. Die Zahl c ist für das ganze Bild gleich. Bleibt z für immer in der Nähe, wird der Punkt schwarz. Fliegt z davon, zeigt die Farbe, nach wie vielen Runden.`,bau:`Bei der Mandelbrot-Menge beginnt jede Rechnung bei null, und jeder Punkt hat sein eigenes c. Hier ist es umgekehrt: c steht fest, und der Startwert wechselt. Deshalb kehren dieselben Muster überall am Rand wieder, gedreht und verkleinert.`,herkunft:`Benannt nach Gaston Julia. Er beschrieb diese Mengen 1918 auf 199 Seiten und bekam dafür den Großen Preis der Pariser Akademie der Wissenschaften. Pierre Fatou kam zur selben Zeit auf sehr ähnliche Ergebnisse.`,wissen:[`Die kleine Karte im Escape-Menü ist die Mandelbrot-Menge. Nimmst du ein c aus ihrem Inneren, ist die Julia-Menge ein einziges Stück. Liegt c draußen, zerfällt sie zu Staub.`,`Spannend wird es am Rand der Karte. Schieb c dort nur ein winziges Stück, und aus Wirbeln werden Äste oder Staub.`,`Gaston Julia verlor als Soldat im Ersten Weltkrieg seine Nase. Für den Rest seines Lebens trug er ein Lederband quer über dem Gesicht.`,`Das erste Bild einer Julia-Menge stammt aus dem Jahr 1925. In Berlin trafen sich damals Mathematiker, um Julias Arbeit zu verstehen, und Hubert Cremer legte seinem Aufsatz ein Bild bei.`,`Stell das Bild auf den Kopf, und es sieht genauso aus. Der Grund ist einfach: z und −z ergeben dasselbe, wenn man sie mit sich selbst malnimmt.`,`Mit c = 0 ist die Julia-Menge ein ganz gewöhnlicher Kreis, mit c = −2 ein gerader Strich von −2 bis 2. Dazwischen liegen all die Wirbel, Äste und Inseln.`,`Die Form „Kaninchen“ heißt nach dem Mathematiker Adrien Douady auch Douady-Kaninchen. Startet man dort bei null, läuft die Rechnung in drei Schritten im Kreis. Deshalb treffen sich an jedem Knoten drei Teile: zwei Ohren und ein Körper.`,`Auch hier reicht der Zoom bis 10¹⁰⁰⁰. Die Muster einer Julia-Menge ähneln sich aber in jeder Tiefe, denn c bleibt überall gleich. Für Abwechslung zieh den Punkt auf der Karte.`]},schiff:{kurz:`Burning Ship, das brennende Schiff: die Rechnung der Mandelbrot-Menge mit einer kleinen Änderung. Heraus kommt ein Geisterschiff in Flammen.`,formel:()=>`z → (|x| − |y|·i)² + c`,rechnung:`Die Zahl z hat zwei Teile, x und y. Vor jeder Runde verlieren beide ihr Vorzeichen, das bedeuten die Striche in |x| und |y|. Danach geht es weiter wie bei der Mandelbrot-Menge: mit sich selbst malnehmen und c dazuzählen. Die Farbe zeigt, nach wie vielen Runden z entkommt.`,bau:`Ohne Vorzeichen klappt die Ebene in jeder Runde zusammen wie ein Blatt Papier, einmal längs und einmal quer. An den Falten entstehen gerade Kanten und Spitzen. Aus den runden Knospen der Mandelbrot-Menge werden so Rumpf, Masten und Takelage.`,herkunft:`Michael Michelitsch und Otto E. Rössler haben das Fraktal 1992 in der Zeitschrift „Computers & Graphics“ beschrieben. Den Namen hat es von seinem Aussehen: Die Formen erinnern an ein Schiff in Flammen.`,wissen:[`Meist steht in der Formel ein Plus vor |y|. Dann hängt das Schiff kopfüber, und fast alle Bilder davon sind deshalb gespiegelt. Hier steckt die Spiegelung schon in der Formel.`,`Das berühmteste Schiff ist winzig. Es liegt links auf der langen Antenne, in der Nähe von −1,76. Dort fährt eine ganze Flotte kleiner Schiffe, die Armada.`,`Die Mandelbrot-Menge sieht oben und unten gleich aus, das Schiff nicht. Ohne die Vorzeichen geht diese Symmetrie verloren.`,`Mathematiker haben es hier schwerer als bei der Mandelbrot-Menge. Deren stärkste Werkzeuge brauchen eine glatte Formel. Die Striche um x und y machen sie aber eckig.`,`Auch hier gilt: Ist z einmal weiter als 2 von der Null entfernt, kehrt es nicht mehr zurück. Ein fehlendes Vorzeichen ändert ja nichts daran, wie weit z von der Null weg ist.`,`Für die App ist das Schiff mehr Arbeit. Bei der Mandelbrot-Menge ist jede Runde ein Drehen und Strecken, hier kommt ein Spiegeln dazu. Jeder Sprung über viele Runden braucht deshalb doppelt so viele Zahlen.`,`Die Flammen sind eine Frage der Farbwahl. Fest steht nur, was schwarz ist. Mit P wechselst du die Palette, dann liegt das Schiff auch mal im Eis.`]},newton:{kurz:`Das Newton-Fraktal: Ein über 300 Jahre alter Rechentrick sucht Lösungen einer Gleichung. Die Farbe zeigt, welche der drei er findet.`,formel:([e=1,t=0])=>Math.abs(e-1)<5e-5&&Math.abs(t)<5e-5?`z → z − (z³ − 1) / 3z²`:`z³ + (a − 1)·z − a = 0,  a =${g_(e,t).replace(/^ \+/,``)||` 0`}`,rechnung:`Die Gleichung hat drei Lösungen, und jeder Bildpunkt ist ein erster Tipp z. Das Verfahren legt dort eine Gerade an die Kurve und geht dahin, wo die Gerade null erreicht. Das ist der nächste, meist bessere Tipp. Nach ein paar Runden ist eine Lösung gefunden, und ihre Farbe bekommt der Punkt.`,bau:`Nahe an einer Lösung ist alles klar, dort liegen die großen ruhigen Flächen. Dazwischen reicht ein Hauch, und der nächste Tipp springt weit weg, mal hierhin, mal dorthin. So entstehen die Ketten aus Tropfen, und in jeder Kette stecken wieder kleinere.`,herkunft:`Isaac Newton beschrieb das Verfahren 1669, Joseph Raphson veröffentlichte 1690 eine einfachere Fassung. Arthur Cayley fragte 1879, welcher Startwert zu welcher Lösung führt. Bei zwei Lösungen fand er die Antwort, bei dreien nicht. Das Bild zeigt, warum.`,wissen:[`Wo sich zwei Farben treffen, ist immer auch die dritte dabei. Geh so nah heran, wie du willst: Zwischen Gelb und Blau liegt stets noch ein Stück der dritten Farbe. Das heißt Wada-Eigenschaft.`,`Mit nur zwei Lösungen wäre das Bild langweilig: zwei Farben und eine gerade Linie dazwischen. Erst ab drei Lösungen wird ein Fraktal daraus.`,`Ist der Tipp schon gut, geht es rasend schnell. Mit jeder Runde verdoppelt sich ungefähr die Zahl der richtigen Stellen.`,`Vermutlich zogen schon die alten Babylonier so Wurzeln: eine Zahl raten, teilen, die Mitte nehmen und von vorn. Das Newton-Verfahren macht für die Gleichung z² = 2 genau dasselbe.`,`Auf der Karte im Escape-Menü gibt es winzige schwarze Flecken. Dort finden manche Startwerte nie eine Lösung, sie laufen ewig im Kreis. Curry, Garnett und Sullivan stießen 1983 darauf: Die Flecken sind kleine Mandelbrot-Mengen.`,`Steht die Karte auf a = 1, heißt die Gleichung z³ = 1. Ihre drei Lösungen bilden ein Dreieck mit gleich langen Seiten. Dreh das Bild um ein Drittel, und nur die Farben haben getauscht.`,`Alle Lösungen lassen sich trotzdem sicher finden. Hubbard, Schleicher und Sutherland haben gezeigt, dass dafür eine kurze, feste Liste von Startpunkten genügt. Sie passt für alle Gleichungen mit gleich hoher Hochzahl.`]}},e1=[{name:`Die Armada`,text:`Auf der Antenne links vom großen Schiff fährt eine ganze Flotte. Das bekannteste der kleinen Schiffe liegt bei −1,76, und um jedes herum gibt es noch kleinere.`,re:-1.76,im:.02,radius:.12}],t1=e=>K(Math.round(e)),n1=(e,t)=>Number(e>>BigInt(Math.max(t-52,0)))/2**Math.min(t,52);function r1(e,t,n){let r=function(e,t,n){let r=e<0n,i=((r?-e:e)*10n**BigInt(n)+(1n<<BigInt(t-1))>>BigInt(t)).toString().padStart(n+1,`0`);return(r?`-`:``)+i.slice(0,-n)+`.`+i.slice(-n)}(e,t,Math.min(Math.max(Math.ceil(n)+4,5),24)).replace(`.`,th===`de`?`,`:`.`).replace(`-`,`−`);return n+4>24?`${r}…`:r}var i1=(e,t)=>{let n=e=>K(Math.abs(e),{minimumFractionDigits:4,maximumFractionDigits:4});return`${e<0?`−`:``}${n(e)} ${t<0?`−`:`+`} ${n(t)}i`},a1=2e3,o1=null,s1=4e3,c1=600;function l1(e,t,n,r=s1){let i=e.dive.kind===`endlos`?e.dive.factor**Math.min(t.level,40):1,a=Math.max(n,1e-12);return{sight:Math.min(e.maxDistance*i,a*r),haze:a*c1}}var u1=`// Gemeinsame Bildwerte. Die Reihenfolge muss zu src/gpu/uniforms.ts passen.
// Alle Positionen sind relativ zur Kamera. Nur das Fraktal selbst kennt den Ursprung.
struct Frame {
  origin_hi: vec3f, time: f32,
  origin_lo: vec3f, max_dist: f32,
  right: vec3f, tan_x: f32,
  up: vec3f, tan_y: f32,
  fwd: vec3f, history_valid: f32,
  prev_right: vec3f, pixel_angle: f32,
  prev_up: vec3f, frame_index: f32,
  prev_fwd: vec3f, haze: f32,
  cam_delta: vec3f, exposure: f32,
  res: vec2f, inv_target: vec2f,
  out_res: vec2f, jitter: vec2f,
  spare: vec4f,    // Umgebungsmaß, Schärfeebene, größte Unschärfe in Pixeln, Segmente im Kaleidoskop
  sun_dir: vec3f, sun_power: f32,
  pal_a: vec3f, pal_density: f32,
  pal_b: vec3f, pal_offset: f32,
  pal_c: vec3f, saturation: f32,
  pal_d: vec3f, prev_tan_ratio: f32,
  fog_color: vec3f, fog: f32,
  shape: vec4f,
  orb: vec3f, orb_radius: f32,       // Lage relativ zur Kamera, Radius 0 = nicht zeichnen
  orb_color: vec3f, orb_light: f32,  // Reichweite des Lichts, 0 = aus
  strength: vec4f, // Leuchten, Umgebungsverdeckung, Schatten, Drehung im Kaleidoskop
}

struct Surface {
  normal: vec3f,
  trap: vec4f,
}

@group(0) @binding(0) var<uniform> frame: Frame;
// Daten, die das Fraktal je Bild mit 64 Bit auf der CPU vorbereitet
@group(0) @binding(5) var<uniform> view_data: array<vec4f, 2048>;

const TILE_COARSE: f32 = 16.0;
const TILE_FINE: f32 = 4.0;
// Der Vorlauf springt mit ganzen Kacheln so weit, wie der Abstand es erlaubt. Das setzt voraus,
// dass der Abstand rundum gilt. Hat eine Form Risse, an denen er nur für eine Seite stimmt,
// schaltet das Fraktal den Vorlauf über seine Konstanten ab: Sonst fehlen im Bild ganze Kacheln.
override CONE_SAFE: bool = true;

// uv: 0..1, Ursprung oben links
fn ray_dir(uv: vec2f) -> vec3f {
  let n = vec2f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0);
  return normalize(frame.fwd + frame.right * (n.x * frame.tan_x) + frame.up * (n.y * frame.tan_y));
}
`,d1=`// Hauptdurchgang: feine Strahlen, Licht und Farbe. Schalter sind Pipeline-Konstanten,
// abgeschaltete Effekte werden beim Übersetzen entfernt.
override USE_AO: bool = true;
override USE_SHADOW: bool = true;
override USE_PREPASS: bool = true;
override HIT_SIZE: f32 = 1.0;   // Trefferschwelle in Pixeln
override RELAX: f32 = 1.25;     // größer als 1: Schritte überziehen und bei Bedarf zurücknehmen
override MAX_STEPS: i32 = 256;
override SHADOW_STEPS: i32 = 10;
// Schattenstrahlen überziehen ihre Schritte: Halbschatten vertragen das, harte Treffer nicht.
const SHADOW_RELAX: f32 = 2.0;
const SHADOW_START: f32 = 0.008;
// Landung: Nach dem Treffer springt der Strahl dorthin, wo die Oberfläche nach dem Verlauf des
// Abstands liegen muss.
override LANDING: bool = true;
// Die Schrittweite passt sich an: Fliegt der Strahl an einer Wand entlang, bleibt der Abstand
// gleich, und er darf das Doppelte springen. Fliegt er gerade auf sie zu, nur den Abstand selbst.
const RELAX_MOST: f32 = 2.0;
// So schnell folgt die Schrittweite dem zuletzt gemessenen Verlauf des Abstands.
const RELAX_LEARN: f32 = 0.3;
// Die Landung bleibt ein Stück vor der geschätzten Oberfläche: Dahinter gibt es nichts zu zeichnen.
const LAND_SHARE: f32 = 0.9;
// Weiter als so viele Abstände springt sie nicht. Ein flacher Anflug sagt wenig darüber, wo die
// Oberfläche liegt.
const LAND_REACH: f32 = 8.0;
// Nachlauf: Wem die Schritte ausgehen, der streift fast immer flach über eine Fläche, im Bild nur
// wenige Pixel von ihr entfernt. Mit sicheren Schritten käme er nie an, und als Treffer gezählt
// ergäbe er einen breiten Saum über jeder Kante, auf die man flach blickt. Der Nachlauf springt
// stattdessen weit voraus und sieht nach: So zeigt sich mit wenigen Rechnungen, ob der Strahl die
// Fläche trifft oder über ihren Rand hinausfliegt. Dabei kann er Feines überspringen, das auf
// der Fläche steht. Das betrifft nur Strahlen, die sonst gar kein richtiges Ergebnis hätten.
override TAIL_STEPS: i32 = 24;
// Nähert sich der Strahl im Bild der Fläche, bleibt der Sprung ein Stück vor der erwarteten
// Berührung. Sonst reicht er so viele Abstände weit.
const TAIL_SHARE: f32 = 0.8;
const TAIL_REACH: f32 = 40.0;
// Näher als so viele Pixel an einer Fläche gilt ein Strahl als streifend.
const GRAZE: f32 = 12.0;
// Dunst: höchste Deckung, Zunahme und Verlauf über die Strecke
const HAZE_MOST: f32 = 0.92;
const HAZE_RATE: f32 = 2.0;
const HAZE_POWER: f32 = 0.8;

@group(0) @binding(1) var pre_tex: texture_2d<f32>;

struct MarchOut {
  @location(0) color: vec4f,
  @location(1) depth: vec4f,
}

fn palette(x: f32) -> vec3f {
  let c = frame.pal_a + frame.pal_b * cos(6.2831853 * (frame.pal_c * x + frame.pal_d));
  let l = dot(c, vec3f(0.2126, 0.7152, 0.0722));
  return max(mix(vec3f(l), c, frame.saturation), vec3f(0.0));
}

fn background(dir: vec3f) -> vec3f {
  let h = dir.y * 0.5 + 0.5;
  let base = mix(frame.fog_color * 0.12, frame.fog_color * 0.7, h * h);
  let s = pow(max(dot(dir, frame.sun_dir), 0.0), 6.0);
  return base + frame.fog_color * s * 0.35;
}

fn ambient_occlusion(p: vec3f, n: vec3f, t: f32) -> f32 {
  var occ = 0.0;
  var weight = 1.0;
  // Reichweite folgt der Entfernung, dadurch sieht jede Tiefe gleich aus.
  for (var i = 1; i <= 4; i++) {
    let h = t * 0.012 * f32(i * i);
    let d = fractal_de(p + n * h, h * 0.25);
    occ += max(h - d, 0.0) / h * weight;
    weight *= 0.75;
  }
  return clamp(1.0 - occ * 0.42, 0.0, 1.0);
}

fn soft_shadow(p: vec3f, l: vec3f, t: f32) -> f32 {
  let reach = min(t * 1.6, frame.max_dist * 0.21);
  var s = t * SHADOW_START;
  var lit = 1.0;
  for (var i = 0; i < SHADOW_STEPS; i++) {
    let d = fractal_de(p + l * s, max(s * 0.02, frame.pixel_angle * t));
    // Gegen Ende der Reichweite zählt ein Hindernis immer weniger. Sonst zieht in geschlossenen
    // Räumen eine harte Lichtgrenze mit der Kamera mit.
    lit = min(lit, mix(10.0 * d / s, 1.0, smoothstep(0.45, 1.0, s / reach)));
    s += clamp(d * SHADOW_RELAX, t * SHADOW_START, reach * 0.2);
    if (lit < 0.01 || s > reach) { break; }
  }
  lit = clamp(lit, 0.0, 1.0);
  return lit * lit * (3.0 - 2.0 * lit);
}

const spec_floor: f32 = 0.05;

fn shade(p: vec3f, dir: vec3f, t: f32) -> vec3f {
  let surf = fractal_surface(p, frame.pixel_angle * t);
  var n = surf.normal;
  // Abgewandte Normalen an Kanten zur Kamera drehen, sonst entstehen schwarze Punkte.
  let facing = dot(n, dir);
  if (facing > 0.0) { n = normalize(n - dir * (facing * 1.02)); }

  let key = surf.trap.w * 1.15 + surf.trap.y * 0.35;
  let albedo = palette(key * frame.pal_density + frame.pal_offset);
  let accent = palette(key * frame.pal_density + frame.pal_offset + 0.3);

  var ao = 1.0;
  if (USE_AO) { ao = mix(1.0, ambient_occlusion(p, n, t), frame.strength.y); }
  let cavity = clamp(surf.trap.w * 1.3 + 0.2, 0.0, 1.0);

  let ndl = max(dot(n, frame.sun_dir), 0.0);
  var sh = 1.0;
  if (USE_SHADOW && ndl > 0.0) {
    sh = mix(1.0, soft_shadow(p + n * (t * 0.002), frame.sun_dir, t), frame.strength.z);
  }

  let view = -dir;
  let half_v = normalize(frame.sun_dir + view);
  let spec = pow(max(dot(n, half_v), 0.0), 48.0) * 0.55;
  let fres = pow(1.0 - max(dot(n, view), 0.0), 4.0);

  let sun = vec3f(1.0, 0.90, 0.76) * (frame.sun_power * ndl * sh);
  let sky = mix(frame.fog_color * 0.5, vec3f(0.55, 0.65, 0.9), n.y * 0.5 + 0.5) * 0.5;
  let cam = vec3f(0.9, 0.95, 1.0) * (0.55 * max(dot(n, view), 0.0));

  // Der Orb leuchtet seine Umgebung aus. Die Reichweite wächst mit dem Abstand zur Wand.
  var glow = vec3f(0.0);
  if (frame.orb_light > 0.0) {
    let to_orb = frame.orb - p;
    let d2 = dot(to_orb, to_orb);
    let l = to_orb / sqrt(max(d2, 1e-20));
    let reach2 = frame.orb_light * frame.orb_light;
    let fall = reach2 / (d2 + reach2 * 0.12);
    let wrap = max(dot(n, l) * 0.8 + 0.2, 0.0);
    let orb_spec = pow(max(dot(n, normalize(l + view)), 0.0), 40.0);
    glow = frame.orb_color * min(fall, 6.0) * (wrap * ao + orb_spec * 0.5) * 0.95;
  }

  var c = albedo * (sun + (sky + cam) * ao * cavity + glow);
  c += glow * spec_floor;
  c += accent * fres * ao * 0.35;
  c += sun * spec;
  c += albedo * albedo * 0.10;
  return c;
}

@fragment
fn fs_march(@builtin(position) pos: vec4f) -> MarchOut {
  let uv = (pos.xy + frame.jitter) / frame.res;
  let dir = ray_dir(uv);

  var t = 0.0;
  if (USE_PREPASS && CONE_SAFE) { t = textureLoad(pre_tex, vec2i(pos.xy / TILE_FINE), 0).x; }

  let limit = frame.pixel_angle * HIT_SIZE;
  var hit = false;
  var d = 0.0;
  if (t < frame.max_dist) {
    var omega = RELAX;
    var step = 0.0;
    var before = 0.0;
    var paced = 0.0;
    // Änderung des Abstands je Weg, geschätzt aus den letzten Schritten: -1 gerade auf die
    // Oberfläche zu, 0 an ihr entlang. Der Anfang entspricht dem festen Faktor der Welt.
    var slope = 1.0 - 2.0 / RELAX;
    for (var i = 0; i < MAX_STEPS; i++) {
      d = fractal_de(dir * t, frame.pixel_angle * t);
      if (RELAX > 1.0) {
        // Berühren sich die beiden freien Kugeln nicht mehr, war der Sprung zu weit.
        if (omega > 1.0 && d + before < step) {
          t -= step - before;
          step = 0.0;
          before = 0.0;
          omega = 1.0;
          slope = -1.0;
          continue;
        }
      }
      // Wie viel Weg der letzte Schritt je Einheit Abstand gebraucht hat. 1 heißt: Die Formel
      // nennt den wahren Abstand, und der Strahl fliegt gerade auf die Oberfläche zu.
      var pace = 0.0;
      if (before > d) { pace = step / (before - d); }
      // Die Schwelle darf nicht von der Schrittzahl abhängen: Nach dem Vorlauf braucht jede
      // Kachel verschieden viele Schritte, das ergäbe sichtbare Kachelkanten.
      if (d < limit * t) {
        // Die Schwelle liegt vor der Oberfläche, und wo die Formel den Abstand unterschätzt, weit
        // davor: So gezeichnet verschmelzen feine Formen zu runden Klumpen. Schrumpft der Abstand
        // gleichmäßig weiter, liegt die Oberfläche dort, wo er null würde. Das kostet keine
        // weitere Abstandsrechnung. Es gilt nur, wenn die beiden letzten Schritte dasselbe sagen:
        // Springt die Formel zwischen zwei Gebieten, landete der Strahl sonst in der Wand.
        if (LANDING) { t += LAND_SHARE * d * min(min(pace, paced), LAND_REACH); }
        hit = true;
        break;
      }
      paced = pace;
      if (RELAX > 1.0) {
        // Bleibt der Abstand auf dem Weg gleich, berühren sich die freien Kugeln noch beim
        // doppelten Sprung. Ob es gereicht hat, prüft der nächste Schritt oben.
        if (step > 0.0) { slope = mix(slope, clamp((d - before) / step, -1.0, 1.0), RELAX_LEARN); }
        omega = clamp(2.0 / (1.0 - min(slope, 0.99)), 1.0, RELAX_MOST);
      }
      before = d;
      step = d * omega;
      t += step;
      if (t > frame.max_dist) { break; }
    }
    if (!hit && t < frame.max_dist && TAIL_STEPS > 0) {
      d = fractal_de(dir * t, frame.pixel_angle * t);
      if (step > 0.0) { slope = clamp((d - before) / step, -1.0, 1.0); }
      var jump = max(step, d);
      // Liegt die Oberfläche zwischen zwei Stellen, ist das ihr Abstand voneinander.
      var span = 0.0;
      for (var k = 0; k < TAIL_STEPS; k++) {
        if (d < 0.0 || span > 0.0) {
          // Ein Sprung ist in der Wand gelandet: zwischen der letzten freien Stelle und dort halbieren.
          if (span == 0.0) { span = abs(jump); }
          if (d >= 0.0 && d < limit * t) { hit = true; break; }
          if (span < limit * t) {
            if (d < 0.0) { t -= span; }
            hit = true;
            break;
          }
          span *= 0.5;
          t += select(span, -span, d < 0.0);
        } else {
          if (d < limit * t) {
            if (slope < 0.0) { t += LAND_SHARE * min(d / -slope, LAND_REACH * d); }
            hit = true;
            break;
          }
          // Gemessen wird im Bild: Ein Strahl, der einer Fläche durch das Auge folgt, behält
          // seinen Abstand in Pixeln, auch wenn der Abstand selbst mit der Strecke wächst.
          jump = d;
          if (slope < limit) {
            jump = d * clamp(TAIL_SHARE * (1.0 - limit * t / d) / (limit - slope), 1.0, TAIL_REACH);
          } else if (d < frame.pixel_angle * t * GRAZE) {
            jump = d * TAIL_REACH;
          }
          t += jump;
          if (t > frame.max_dist) { break; }
        }
        let next = fractal_de(dir * t, frame.pixel_angle * t);
        slope = clamp((next - d) / jump, -1.0, 1.0);
        d = next;
      }
    }
    // Schrittlimit erreicht: zählt nur dicht an der Oberfläche als Treffer.
    if (!hit && t < frame.max_dist && d < frame.pixel_angle * t * GRAZE) { hit = true; }
  }

  let bg = background(dir);
  var color = bg;
  if (hit) {
    color = shade(dir * t, dir, t);
    // Dunst nimmt mit der Strecke zu, lässt die Ferne aber durchscheinen. Erst ganz am Ende der
    // Sichtweite verschwindet alles im Hintergrund, sonst sähe man sie als Schnittkante.
    let fog = HAZE_MOST * (1.0 - exp(-HAZE_RATE * frame.fog * pow(t / frame.haze, HAZE_POWER)));
    color = mix(color, bg, max(fog, smoothstep(0.6, 0.98, t / frame.max_dist)));
  } else {
    t = frame.max_dist;
  }

  // Umkehrbar gestaucht, damit einzelne helle Punkte beim Mitteln nicht flackern.
  color = max(color, vec3f(0.0)) * frame.exposure;
  color = color / (1.0 + max(color.r, max(color.g, color.b)));
  var o: MarchOut;
  o.color = vec4f(color, 1.0);
  o.depth = vec4f(t, 0.0, 0.0, 0.0);
  return o;
}
`,f1=`@vertex
fn vs_full(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return vec4f(p * 2.0 - 1.0, 0.0, 1.0);
}
`,p1=`// Kegel-Vorlauf in zwei Stufen: Ein Texel steht für 16x16, danach für 4x4 Pixel. Gespeichert
// wird, wie weit alle Strahlen der Kachel gefahrlos springen dürfen.
override PRE_TILE: f32 = 16.0;
override PRE_STEPS: i32 = 96;
override PRE_FIRST: bool = true;

@group(0) @binding(1) var coarse_tex: texture_2d<f32>;

@fragment
fn fs_pre(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  if (!CONE_SAFE) { return vec4f(0.0); }
  let dir = ray_dir(pos.xy * PRE_TILE / frame.res);
  // Halbe Kacheldiagonale plus Reserve für den Versatz (Jitter)
  let cone = frame.pixel_angle * (PRE_TILE * 0.7072 + 1.0);
  var t = 0.0;
  if (!PRE_FIRST) { t = textureLoad(coarse_tex, vec2i(pos.xy * PRE_TILE / TILE_COARSE), 0).x; }
  if (t >= frame.max_dist) { return vec4f(t, 0.0, 0.0, 0.0); }
  for (var i = 0; i < PRE_STEPS; i++) {
    let r = cone * t;
    let d = fractal_de(dir * t, r);
    if (d < r * 1.5) { break; }
    t += (d - r) / (1.0 + cone);
    if (t > frame.max_dist) { t = frame.max_dist; break; }
  }
  return vec4f(t, 0.0, 0.0, 0.0);
}
`,m1=(...e)=>e.join(`
`),h1=e=>m1(u1,f1,e.wgsl,p1),g1=m1(u1,f1,`// Zeitliches Hochskalieren: Die niedrig aufgelösten, versetzten Bilder werden in ein
// Bild voller Auflösung eingerechnet. Die Vorgeschichte wird über die Tiefe nachgeführt.
@group(0) @binding(1) var color_tex: texture_2d<f32>;
@group(0) @binding(2) var depth_tex: texture_2d<f32>;
@group(0) @binding(3) var history_tex: texture_2d<f32>;
@group(0) @binding(4) var lin: sampler;

fn to_ycc(c: vec3f) -> vec3f {
  return vec3f(dot(c, vec3f(0.25, 0.5, 0.25)), dot(c, vec3f(0.5, 0.0, -0.5)), dot(c, vec3f(-0.25, 0.5, -0.25)));
}
fn from_ycc(c: vec3f) -> vec3f {
  return vec3f(c.x + c.y - c.z, c.x + c.z, c.x - c.y - c.z);
}

// Catmull-Rom mit fünf gefilterten Zugriffen, hält das Bild bei Bewegung scharf
fn sample_history(uv: vec2f) -> vec4f {
  let size = frame.out_res;
  let p = uv * size;
  let c = floor(p - 0.5) + 0.5;
  let f = p - c;
  let w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  let w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  let w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  let w3 = f * f * (-0.5 + 0.5 * f);
  let w12 = w1 + w2;
  let t0 = (c - 1.0) / size;
  let t3 = (c + 2.0) / size;
  let t12 = (c + w2 / w12) / size;
  var r = textureSampleLevel(history_tex, lin, vec2f(t12.x, t0.y), 0.0) * (w12.x * w0.y);
  r += textureSampleLevel(history_tex, lin, vec2f(t0.x, t12.y), 0.0) * (w0.x * w12.y);
  r += textureSampleLevel(history_tex, lin, t12, 0.0) * (w12.x * w12.y);
  r += textureSampleLevel(history_tex, lin, vec2f(t3.x, t12.y), 0.0) * (w3.x * w12.y);
  r += textureSampleLevel(history_tex, lin, vec2f(t12.x, t3.y), 0.0) * (w12.x * w3.y);
  let w = w12.x * w0.y + w0.x * w12.y + w12.x * w12.y + w3.x * w12.y + w12.x * w3.y;
  return r / w;
}

// Wo lag dieser Punkt im vorigen Bild? z ist die Tiefe dort, negativ heißt hinter der Kamera.
fn reproject(uv: vec2f, depth: f32) -> vec3f {
  let world = ray_dir(uv) * depth + frame.cam_delta;
  let vz = dot(world, frame.prev_fwd);
  let ndc = vec2f(dot(world, frame.prev_right) / frame.tan_x, dot(world, frame.prev_up) / frame.tan_y) / (max(vz, 1e-20) * frame.prev_tan_ratio);
  return vec3f(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5, vz);
}

@fragment
fn fs_temporal(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / frame.out_res;
  let q = uv * frame.res - frame.jitter; // Lage im versetzten Raster
  let base = floor(q);
  let hi = vec2i(frame.res) - 1;

  var sum = vec3f(0.0);
  var wsum = 0.0;
  var m1 = vec3f(0.0);
  var m2 = vec3f(0.0);
  var best = 0.0;
  var depth = 1e30;
  // Grobe Bewegung dieses Pixels, geschätzt mit der Tiefe in der Mitte
  let middle = textureLoad(depth_tex, clamp(vec2i(base), vec2i(0), hi), 0).x;
  let moving = clamp(length((reproject(uv, middle).xy - uv) * frame.out_res) * 0.25, 0.0, 1.0);
  let ratio = frame.out_res.x / frame.res.x;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let ip = clamp(vec2i(base) + vec2i(x, y), vec2i(0), hi);
      let c = to_ycc(textureLoad(color_tex, ip, 0).rgb);
      let o = base + vec2f(f32(x), f32(y)) + 0.5 - q;
      let w = exp(-mix(2.2, 1.15, moving) * dot(o, o));
      sum += c * w;
      wsum += w;
      m1 += c;
      m2 += c * c;
      // Wie nah liegt ein echter Messpunkt an diesem Ausgabepixel?
      best = max(best, exp(-1.2 * dot(o, o) * ratio * ratio));
      depth = min(depth, textureLoad(depth_tex, ip, 0).x);
    }
  }
  let current = sum / wsum;
  let mean = m1 / 9.0;
  let sigma = sqrt(max(m2 / 9.0 - mean * mean, vec3f(0.0)));

  let back = reproject(uv, depth);
  let prev_uv = back.xy;
  let inside = back.z > 0.0 && all(prev_uv > vec2f(0.0)) && all(prev_uv < vec2f(1.0));
  if (frame.history_valid < 0.5 || !inside) {
    return vec4f(from_ycc(current), 1.0);
  }

  let h = sample_history(prev_uv);
  let motion = length((prev_uv - uv) * frame.out_res);
  // In Ruhe großzügig, in Bewegung enger klammern, damit nichts nachzieht
  let gamma = mix(1.75, 1.0, clamp(motion * 0.25, 0.0, 1.0));
  let hist = clamp(to_ycc(max(h.rgb, vec3f(0.0))), mean - sigma * gamma, mean + sigma * gamma);

  let count = min(max(h.a, 1.0), mix(24.0, 10.0, clamp(motion * 0.25, 0.0, 1.0)));
  let alpha = clamp(max(best, 0.08) / (count + 1.0) * 1.6, 0.01, 1.0);
  let c = mix(hist, current, alpha);
  return vec4f(max(from_ycc(c), vec3f(0.0)), count + max(best, 0.08));
}
`),_1=m1(u1,f1,`// Ausgabe: leichtes Schärfen, Leuchten und Lichter dazu, Tonwertkurve, Rauschen gegen Farbstufen.
override USE_GLOW: bool = false;
override USE_LIGHTS: bool = false;
override USE_FOLD: bool = false;

@group(0) @binding(1) var image: texture_2d<f32>;
@group(0) @binding(2) var depth_tex: texture_2d<f32>;
@group(0) @binding(3) var glow_tex: texture_2d<f32>;
@group(0) @binding(4) var lin: sampler;
@group(0) @binding(6) var lights: texture_2d<f32>;

fn at(p: vec2i) -> vec3f {
  let hi = vec2i(frame.out_res) - 1;
  return textureLoad(image, clamp(p, vec2i(0), hi), 0).rgb;
}

fn tone(x: vec3f) -> vec3f {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), vec3f(0.0), vec3f(1.0));
}

fn encode_srgb(c: vec3f) -> vec3f {
  return select(1.055 * pow(c, vec3f(1.0 / 2.4)) - 0.055, c * 12.92, c <= vec3f(0.0031308));
}

fn noise(p: vec2f) -> f32 {
  return fract(52.9829189 * fract(dot(p, vec2f(0.06711056, 0.00583715))));
}

fn add_orb(scene: vec3f, uv: vec2f) -> vec3f {
  let dir = ray_dir(uv);
  let along = dot(frame.orb, dir);
  if (along <= 0.0) { return scene; }
  let off = length(frame.orb - dir * along) / frame.orb_radius;
  if (off > 14.0) { return scene; }
  let depth = textureLoad(depth_tex, vec2i(uv * frame.res), 0).x;
  // Weich verdeckt, sobald Gelände vor dem Orb liegt
  let seen = smoothstep(-1.0, 1.0, (depth - along) / frame.orb_radius);
  let px = along * frame.tan_y * 2.0 / frame.out_res.y / frame.orb_radius;
  let body = 1.0 - smoothstep(1.0 - px, 1.0 + px, off);
  let facing = sqrt(max(1.0 - off * off, 0.0));
  let rim = frame.orb_color * frame.orb_color * vec3f(1.0, 0.72, 0.5);
  let core = mix(rim * 0.85, vec3f(1.0, 0.93, 0.78) * 2.2, smoothstep(0.3, 1.0, facing));
  let fade = 1.0 - off / 14.0;
  let halo = frame.orb_color * (0.9 / (1.0 + off * off * 0.7) + 0.08 * exp(-off * 0.35)) * fade * fade;
  return mix(scene, core, body * seen) + halo * (1.0 - body) * seen;
}

// Kaleidoskop: Das ganze Bild entsteht aus einem gespiegelten Tortenstück.
fn fold(uv: vec2f) -> vec2f {
  let aspect = vec2f(frame.tan_x / frame.tan_y, 1.0);
  let q = (uv * 2.0 - 1.0) * aspect;
  let half_slice = 3.14159265 / frame.spare.w;
  let turn = atan2(q.y, q.x) + 1.5707963;
  let a = abs(turn - 2.0 * half_slice * round(turn / (2.0 * half_slice))) + frame.strength.w;
  let v = (length(q) * vec2f(cos(a), sin(a)) / aspect) * 0.5 + 0.5;
  // Über den Bildrand hinaus spiegeln
  return 1.0 - abs(1.0 - (v - 2.0 * floor(v * 0.5)));
}

fn sharpened(p: vec2i) -> vec3f {
  let c = at(p);
  let n = at(p + vec2i(0, -1));
  let s = at(p + vec2i(0, 1));
  let w = at(p + vec2i(-1, 0));
  let e = at(p + vec2i(1, 0));
  let lo = min(c, min(min(n, s), min(w, e)));
  let hi = max(c, max(max(n, s), max(w, e)));
  return clamp(c + (c * 4.0 - n - s - w - e) * 0.12, lo, hi);
}

@fragment
fn fs_present(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let screen = pos.xy / frame.out_res;
  var uv = screen;
  var base: vec3f;
  if (USE_FOLD) {
    uv = fold(screen);
    base = textureSampleLevel(image, lin, uv, 0.0).rgb;
  } else {
    base = sharpened(vec2i(pos.xy));
  }
  var hdr = base / max(1.0 - max(base.r, max(base.g, base.b)), 0.01);
  if (USE_LIGHTS) { hdr += textureSampleLevel(lights, lin, uv, 0.0).rgb; }
  if (USE_GLOW) { hdr += textureSampleLevel(glow_tex, lin, uv, 0.0).rgb * (frame.strength.x * 0.8); }
  // Der Orb kommt erst hier dazu: gestochen scharf und ohne Schlieren, weil er sich
  // anders bewegt als die Umgebung.
  // Auch im Kaleidoskop bleibt er an seinem Platz, sonst fliegt man blind.
  if (frame.orb_radius > 0.0) { hdr = add_orb(hdr, screen); }
  let vignette = 1.0 - dot(screen - 0.5, screen - 0.5) * 0.45;
  let col = encode_srgb(tone(hdr * vignette));
  let d = noise(pos.xy) + noise(pos.xy + 47.0) - 1.0;
  return vec4f(col + d / 255.0, 1.0);
}
`),e0=m1(u1,f1,`// Leuchten: Helle Stellen werden schrittweise verkleinert und dabei weichgezeichnet, danach
// wieder vergrößert und übereinandergelegt. Auf dem Rückweg addiert die Mischstufe.
override FIRST: bool = false;

@group(0) @binding(1) var source: texture_2d<f32>;
@group(0) @binding(4) var lin: sampler;
@group(0) @binding(6) var lights: texture_2d<f32>;

@fragment
fn fs_down(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let px = 1.0 / vec2f(textureDimensions(source));
  if (FIRST) {
    let uv = pos.xy * 4.0 * px;
    var c = vec3f(0.0);
    for (var i = 0; i < 4; i++) {
      c += textureSampleLevel(source, lin, uv + (vec2f(f32(i & 1), f32(i >> 1u)) * 2.0 - 1.0) * px, 0.0).rgb;
    }
    // Das Bild liegt gestaucht vor. Gemittelt wird davor, so flackern einzelne Punkte nicht.
    c *= 0.25;
    let m = max(c.r, max(c.g, c.b));
    let hdr = c / max(1.0 - m, 0.08);
    let light = m / max(1.0 - m, 0.08);
    let own = textureSampleLevel(lights, lin, uv, 0.0).rgb;
    return vec4f(hdr * smoothstep(0.75, 2.6, light) + own * 0.5, 1.0);
  }
  let uv = pos.xy * 2.0 * px;
  var c = textureSampleLevel(source, lin, uv, 0.0).rgb * 4.0;
  c += textureSampleLevel(source, lin, uv + vec2f(-px.x, -px.y), 0.0).rgb;
  c += textureSampleLevel(source, lin, uv + vec2f(px.x, -px.y), 0.0).rgb;
  c += textureSampleLevel(source, lin, uv + vec2f(-px.x, px.y), 0.0).rgb;
  c += textureSampleLevel(source, lin, uv + px, 0.0).rgb;
  return vec4f(c / 8.0, 1.0);
}

@fragment
fn fs_up(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let px = 1.0 / vec2f(textureDimensions(source));
  let uv = pos.xy * 0.5 * px;
  let h = px * 0.75;
  var c = textureSampleLevel(source, lin, uv + vec2f(-h.x * 2.0, 0.0), 0.0).rgb;
  c += textureSampleLevel(source, lin, uv + vec2f(h.x * 2.0, 0.0), 0.0).rgb;
  c += textureSampleLevel(source, lin, uv + vec2f(0.0, -h.y * 2.0), 0.0).rgb;
  c += textureSampleLevel(source, lin, uv + vec2f(0.0, h.y * 2.0), 0.0).rgb;
  c += textureSampleLevel(source, lin, uv + vec2f(-h.x, -h.y), 0.0).rgb * 2.0;
  c += textureSampleLevel(source, lin, uv + vec2f(h.x, -h.y), 0.0).rgb * 2.0;
  c += textureSampleLevel(source, lin, uv + vec2f(-h.x, h.y), 0.0).rgb * 2.0;
  c += textureSampleLevel(source, lin, uv + h, 0.0).rgb * 2.0;
  return vec4f(c / 12.0 * 0.85, 1.0);
}
`),t0=m1(u1,`// Partikel und Leuchtspur: weiche Lichtpunkte, die sich addieren. Lage und Größe kommen von
// der CPU, relativ zur Kamera und in Einheiten des Umgebungsmaßes.
@group(0) @binding(2) var depth_tex: texture_2d<f32>;

struct Light {
  @builtin(position) clip: vec4f,
  @location(0) at: vec2f,
  @location(1) color: vec3f,
  @location(2) along: f32,
  @location(3) radius: f32,
}

@vertex
fn vs_light(@builtin(vertex_index) i: u32, @location(0) body: vec4f, @location(1) color: vec4f) -> Light {
  let at = vec2f(f32(i & 1u), f32(i >> 1u)) * 2.0 - 1.0;
  let center = vec3f(dot(body.xyz, frame.right), dot(body.xyz, frame.up), dot(body.xyz, frame.fwd));
  let v = center.xy + at * body.w;
  var o: Light;
  o.clip = vec4f(v.x / frame.tan_x, v.y / frame.tan_y, center.z * 0.5, center.z);
  o.at = at;
  o.color = color.rgb * color.a;
  o.along = length(body.xyz);
  o.radius = body.w;
  return o;
}

@fragment
fn fs_light(v: Light) -> @location(0) vec4f {
  let r2 = dot(v.at, v.at);
  if (r2 >= 1.0) { return vec4f(0.0); }
  let uv = v.clip.xy / (frame.out_res * 0.5);
  let depth = textureLoad(depth_tex, vec2i(uv * frame.res), 0).x / frame.spare.x;
  let seen = clamp((depth - v.along) / v.radius + 0.5, 0.0, 1.0);
  let soft = (1.0 - r2) * (1.0 - r2);
  return vec4f(v.color * (soft * 0.35 + soft * soft * soft * soft) * seen, 1.0);
}
`),n0=m1(u1,f1,`// Tiefenunschärfe: Scharf ist, was so weit weg ist wie die Oberfläche beim Orb. Sonst mittelt eine Scheibe,
// deren Größe mit dem Abstand zur Schärfeebene wächst.
@group(0) @binding(1) var image: texture_2d<f32>;
@group(0) @binding(2) var depth_tex: texture_2d<f32>;
@group(0) @binding(4) var lin: sampler;

const TAPS: i32 = 40;

fn blur_at(uv: vec2f) -> vec2f {
  let p = clamp(vec2i(uv * frame.res), vec2i(0), vec2i(frame.res) - 1);
  let t = textureLoad(depth_tex, p, 0).x;
  let off = abs(t - frame.spare.y) / t;
  return vec2f(t, smoothstep(0.3, 1.0, off) * frame.spare.z);
}

@fragment
fn fs_blur(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / frame.out_res;
  let mine = blur_at(uv);
  var sum = textureSampleLevel(image, lin, uv, 0.0).rgb;
  var weight = 1.0;
  for (var i = 0; i < TAPS; i++) {
    let r = sqrt((f32(i) + 0.5) / f32(TAPS)) * frame.spare.z;
    let a = f32(i) * 2.3999632;
    let q = uv + vec2f(cos(a), sin(a)) * r / frame.out_res;
    let other = blur_at(q);
    // Der Hintergrund darf nicht über scharfe Kanten im Vordergrund laufen.
    let reach = select(other.y, min(other.y, mine.y), other.x > mine.x);
    let w = smoothstep(r - 1.5, r + 1.5, reach);
    sum += textureSampleLevel(image, lin, q, 0.0).rgb * w;
    weight += w;
  }
  return vec4f(sum / weight, 1.0);
}
`),r0=1.5,i0=10,a0=4,o0=class{set;resolve;free=[];constructor(e){this.set=e.createQuerySet({type:`timestamp`,count:i0}),this.resolve=e.createBuffer({size:80,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC});for(let t=0;t<a0;t++)this.free.push(e.createBuffer({size:80,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}))}writes(e){return{querySet:this.set,beginningOfPassWriteIndex:e*2,endOfPassWriteIndex:e*2+1}}finish(e){let t=this.free.pop();return t?(e.resolveQuerySet(this.set,0,i0,this.resolve,0),e.copyBufferToBuffer(this.resolve,0,t,0,80),e=>{t.mapAsync(GPUMapMode.READ).then(()=>{let n=new BigInt64Array(t.getMappedRange()),r=(e,t)=>Number(n[t]-n[e])/1e6,i={total:r(0,9),prepass:r(0,3),march:r(4,5),temporal:r(6,7),effects:r(7,8),present:r(8,9)};t.unmap(),this.free.push(t),i.total>0&&i.total<5e3&&e(i)},()=>{})}):null}},s0=[16,4],X=`rgba16float`,c0=6,l0=(e,t)=>({fractal:e,place:C(t.shape),look:t}),u0=(e,t)=>{let n=1,r=0;for(let i=e;i>0;i=Math.floor(i/t))n/=t,r+=i%t*n;return r},d0=768,f0=class e{gpu;tuning={fine:1,prepass:!0,steps:256,hit:1,relax:1.25,sight:s1,landing:!0,tail:24};device;context;format;uniforms;localBuffer;data=new Float32Array(88);localData=new Float32Array(S);timer;sampler;layouts;lightBuffer;black;emptyBind;temporal;active=null;cache=new Map;request=0;targets=null;post=null;previous=null;frameIndex=0;pending=0;constructor(e,t){this.gpu=e;let n=this.device=e.device,r=t.getContext(`webgpu`);if(!r)throw Error(`Der Browser liefert keine WebGPU-Zeichenfläche.`);this.context=r,this.format=navigator.gpu.getPreferredCanvasFormat(),r.configure({device:n,format:this.format,alphaMode:`opaque`}),this.uniforms=n.createBuffer({size:352,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.localBuffer=n.createBuffer({size:S*4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.lightBuffer=n.createBuffer({size:16320,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST}),this.timer=e.hasTimestamps?new o0(n):null,this.sampler=n.createSampler({magFilter:`linear`,minFilter:`linear`});let i={binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{}},a={...i,binding:5},o={binding:4,visibility:GPUShaderStage.FRAGMENT,sampler:{}},s=(e,t=!1)=>({binding:e,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:t?`float`:`unfilterable-float`}}),c=(...e)=>n.createBindGroupLayout({entries:e});this.layouts={march:c(i,s(1),a),temporal:c(i,s(1),s(2),s(3,!0),o),post:c(i,s(1,!0),s(2),s(3,!0),o,s(6,!0)),lights:c({...i,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT},s(2))},this.black=n.createTexture({size:[1,1],format:X,usage:GPUTextureUsage.TEXTURE_BINDING}).createView();let l=n.createTexture({size:[1,1],format:`r32float`,usage:GPUTextureUsage.TEXTURE_BINDING});this.emptyBind=n.createBindGroup({layout:this.layouts.march,entries:[{binding:0,resource:{buffer:this.uniforms}},{binding:1,resource:l.createView()},{binding:5,resource:{buffer:this.localBuffer}}]})}static async create(t,n){let r=new e(t,n);return r.temporal=await r.pipeline(`zeitlich`,g1,`fs_temporal`,r.layouts.temporal,[X]),r}pipeline(e,t,n,r,i,a={},o={}){let s=JSON.stringify([n,i,a,o])+t,c=this.cache.get(s);if(!c){let l=this.device.createShaderModule({label:e,code:t}),{blend:u}=o;c=this.device.createRenderPipelineAsync({label:e,layout:this.device.createPipelineLayout({bindGroupLayouts:[r]}),vertex:{module:l,entryPoint:`vs_full`,...o.vertex},fragment:{module:l,entryPoint:n,targets:i.map(e=>({format:e,...u?{blend:u}:{}})),constants:a},primitive:{topology:o.topology??`triangle-list`}}),this.cache.set(s,c)}return c}async compile({fractal:e,place:t,look:n}){let{id:r}=e,{effects:i}=n,a=e.constants(t.shape),o=e=>+!!e,s={glow:i.leuchten.on,lights:i.partikel.on||i.spur.on,blur:i.unschaerfe.on},{march:c,post:l,lights:u}=this.layouts,d={color:{srcFactor:`one`,dstFactor:`one`},alpha:{srcFactor:`one`,dstFactor:`one`}},[f,p,m,h,g,_,v]=await Promise.all([this.pipeline(`${r} vorlauf`,h1(e),`fs_pre`,c,[`r32float`],{...a,PRE_TILE:s0[0]}),this.pipeline(`${r} vorlauf`,h1(e),`fs_pre`,c,[`r32float`],{...a,PRE_TILE:s0[1],PRE_FIRST:0,PRE_STEPS:48}),this.pipeline(`${r} strahlen`,(e=>m1(u1,f1,e.wgsl,d1))(e),`fs_march`,c,[X,`r32float`],{...a,USE_AO:o(i.verdeckung.on),USE_SHADOW:o(i.schatten.on),USE_PREPASS:o(this.tuning.prepass),MAX_STEPS:Math.min(d0,(e.steps??this.tuning.steps)*this.tuning.fine),HIT_SIZE:this.tuning.hit*e.hit/this.tuning.fine,RELAX:e.relax??this.tuning.relax,LANDING:o(this.tuning.landing),TAIL_STEPS:this.tuning.tail}),this.pipeline(`ausgabe`,_1,`fs_present`,l,[this.format],{USE_GLOW:o(s.glow),USE_LIGHTS:o(s.lights),USE_FOLD:o(i.kaleidoskop.on)}),s.glow?Promise.all([this.pipeline(`leuchten`,e0,`fs_down`,l,[X],{FIRST:1}),this.pipeline(`leuchten`,e0,`fs_down`,l,[X],{FIRST:0}),this.pipeline(`leuchten hinauf`,e0,`fs_up`,l,[X],{},{blend:d})]).then(([e,t,n])=>({first:e,down:t,up:n})):null,s.lights?this.pipeline(`lichter`,t0,`fs_light`,u,[X],{},{blend:d,topology:`triangle-strip`,vertex:{entryPoint:`vs_light`,buffers:[{arrayStride:32,stepMode:`instance`,attributes:[{shaderLocation:0,offset:0,format:`float32x4`},{shaderLocation:1,offset:16,format:`float32x4`}]}]}}):null,s.blur?this.pipeline(`unschaerfe`,n0,`fs_blur`,l,[X]):null]);return{coarse:f,fine:p,march:m,present:h,extras:s,glow:g,lights:_,blur:v}}async prepare(e){let t=++this.request,n=await this.compile(e);return t===this.request&&(this.active=n,!0)}async warm(e){for(let t of e)await this.compile(t).catch(()=>{})}shift(e){this.previous&&={...this.previous,pos:T(this.previous.pos,e)}}resetHistory(){this.previous=null}get ready(){return this.pending<2&&this.active!==null}ensureTargets(e,t){if(this.targets?.width===e&&this.targets.height===t)return this.targets;this.targets?.textures.forEach(e=>e.destroy());let{device:n}=this,r=[],i=(e,t,i,a)=>{let o=n.createTexture({label:e,size:[t,i],format:a,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return r.push(o),o.createView()},[a,o]=s0.map(n=>i(`vorlauf ${n}`,Math.ceil(e/n),Math.ceil(t/n),`r32float`)),s=e=>n.createBindGroup({layout:this.layouts.march,entries:[{binding:0,resource:{buffer:this.uniforms}},{binding:1,resource:e},{binding:5,resource:{buffer:this.localBuffer}}]}),c=i(`farbe`,e,t,X),l=i(`tiefe`,e,t,`r32float`),u=[i(`verlauf 0`,e,t,X),i(`verlauf 1`,e,t,X)],d=(e,...t)=>n.createBindGroup({layout:e,entries:[{buffer:this.uniforms},...t].map((e,t)=>({binding:t,resource:e}))}),f=e=>d(this.layouts.temporal,c,l,e,this.sampler);return this.previous=null,this.targets={width:e,height:t,coarse:a,fine:o,color:c,depth:l,history:u,textures:r,fineBind:s(a),marchBind:s(o),temporalBind:[f(u[0]),f(u[1])]}}ensurePost(e,t){let n=JSON.stringify([e.width,e.height,t]);if(this.post?.key===n)return this.post;this.post?.textures.forEach(e=>e.destroy());let{device:r}=this,i=[],a=(e,t,n)=>{let a=r.createTexture({label:e,size:[t,n],format:X,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return i.push(a),a.createView()},o=t.lights?a(`lichter`,Math.ceil(e.width/2),Math.ceil(e.height/2)):null,s=t.blur?a(`unschaerfe`,e.width,e.height):null,c=Array.from({length:t.glow?c0:0},(t,n)=>{let r=[e.width,e.height].map(e=>Math.max(1,Math.ceil(e/(4<<n))));return{view:a(`leuchten ${n}`,...r),size:r}}),l=(t,n=!1,i=this.black)=>r.createBindGroup({layout:this.layouts.post,entries:[{binding:0,resource:{buffer:this.uniforms}},{binding:1,resource:t},{binding:2,resource:e.depth},{binding:3,resource:i},{binding:4,resource:this.sampler},{binding:6,resource:n&&o||this.black}]}),u=t=>[t(e.history[0]),t(e.history[1])];return this.post={key:n,lights:o,blurred:s,glow:c,textures:i,lightsBind:r.createBindGroup({layout:this.layouts.lights,entries:[{binding:0,resource:{buffer:this.uniforms}},{binding:2,resource:e.depth}]}),blurBind:u(e=>l(e)),glowFirst:u(e=>l(s??e,!0)),glowRead:c.map(e=>l(e.view)),presentBind:u(e=>l(s??e,!0,c[0]?.view))}}render(e,t,n,r){let i=this.active;if(!i)return;let{camera:a,orb:s,surroundings:c,lights:l}=t,u=this.context.canvas,d=this.ensureTargets(u.width,u.height),f=this.ensurePost(d,i.extras),p=Math.max(16,Math.round(d.width*n)),m=Math.max(16,Math.round(d.height*n)),h=Math.min(64,Math.max(8,Math.ceil(8/(n*n)))),g=this.frameIndex%h+1,{fractal:_,place:v}=e,{sight:y,haze:b}=l1(_,v,c,this.tuning.sight);(function(e,t){let{camera:n,look:r}=t,{palette:i,effects:a}=r,o=e=>e.on?e.amount:0,s=t.previous??n,c=Math.tan(n.fov/2),l=c*t.out[0]/t.out[1],u=0,d=(t,n)=>{e[u++]=t[0],e[u++]=t[1],e[u++]=t[2],e[u++]=n},f=(e,t,n,r)=>d([e,t,n],r),p=[Math.fround(n.pos[0]),Math.fround(n.pos[1]),Math.fround(n.pos[2])];d(p,t.time),d(F(n.pos,p),t.sight),d(n.right,l),d(n.up,c),d(n.fwd,+!!t.previous),d(s.right,2*c/t.res[1]),d(s.up,t.frameIndex),d(s.fwd,t.haze),d(F(n.pos,s.pos),r.brightness),f(t.res[0],t.res[1],1/t.target[0],1/t.target[1]),f(t.out[0],t.out[1],t.jitter[0],t.jitter[1]),f(t.surroundings,t.surroundings*r0*(t.focus??1),o(a.unschaerfe)*.022*t.out[1],a.kaleidoskop.amount),d(t.sunDir,t.sunPower),d(i.a,r.density),d(i.b,r.offset+t.drift),d(i.c,r.saturation),d(i.d,Math.tan(s.fov/2)/c),d(i.fog,o(a.nebel)),f(t.shape[0]??0,t.shape[1]??0,t.shape[2]??0,t.shape[3]??0),d(t.orb?.offset??[0,0,1],t.orb?.radius??0),d(t.orb?.color??[0,0,0],t.orb?.light??0),f(o(a.leuchten),o(a.verdeckung),o(a.schatten),t.foldAngle)})(this.data,{camera:a,orb:s,previous:this.previous,time:t.time,frameIndex:this.frameIndex,sight:y,haze:b,res:[p,m],target:[d.width,d.height],out:[d.width,d.height],jitter:[u0(g,2)-.5,u0(g,3)-.5],sunDir:o([.55,.72,.35]),sunPower:1.7,look:e.look,drift:t.drift,shape:v.shape,surroundings:Math.max(c,1e-30),foldAngle:t.foldAngle,focus:t.focus??1}),this.device.queue.writeBuffer(this.uniforms,0,this.data),_.local(a.pos,v,y,this.localData),this.device.queue.writeBuffer(this.localBuffer,0,this.localData),f.lights&&l.count>0&&this.device.queue.writeBuffer(this.lightBuffer,0,l.data,0,l.count*8);let x=this.device.createCommandEncoder(),S=(e,t,n,r,i,a={})=>{let o=x.beginRenderPass({colorAttachments:t.map(e=>({view:e,loadOp:a.keep?`load`:`clear`,storeOp:`store`,clearValue:[0,0,0,1]})),...this.timer&&e!==null?{timestampWrites:this.timer.writes(e)}:{}});o.setPipeline(n),o.setBindGroup(0,r),i&&o.setViewport(0,0,i[0],i[1],0,1),a.draw?a.draw(o):o.draw(3),o.end()},C=this.frameIndex&1,w=1-C,T=e=>[Math.ceil(p/e),Math.ceil(m/e)];if(S(0,[d.coarse],i.coarse,this.emptyBind,T(s0[0])),S(1,[d.fine],i.fine,d.fineBind,T(s0[1])),S(2,[d.color,d.depth],i.march,d.marchBind,[p,m]),S(3,[d.history[w]],this.temporal,d.temporalBind[C]),f.lights&&i.lights&&S(null,[f.lights],i.lights,f.lightsBind,void 0,{draw:e=>{e.setVertexBuffer(0,this.lightBuffer),l.count>0&&e.draw(4,l.count)}}),f.blurred&&i.blur&&S(null,[f.blurred],i.blur,f.blurBind[w]),i.glow){f.glow.forEach((e,t)=>{S(null,[e.view],t===0?i.glow.first:i.glow.down,t===0?f.glowFirst[w]:f.glowRead[t-1])});for(let e=4;e>=0;e--)S(null,[f.glow[e].view],i.glow.up,f.glowRead[e+1],void 0,{keep:!0})}S(4,[this.context.getCurrentTexture().createView()],i.present,f.presentBind[w]);let E=this.timer?.finish(x)??null,D=performance.now();this.device.queue.submit([x.finish()]),this.pending++,this.device.queue.onSubmittedWorkDone().then(()=>{this.pending--,!this.timer&&r&&r({total:performance.now()-D,prepass:0,march:0,temporal:0,effects:0,present:0},n)},()=>{}),E&&r&&E(e=>r(e,n)),this.previous=a,this.frameIndex++}};function p0(e,t=new Date){let n=e=>String(e).padStart(2,`0`),r=`${t.getFullYear()}${n(t.getMonth()+1)}${n(t.getDate())}`,i=`${n(t.getHours())}${n(t.getMinutes())}${n(t.getSeconds())}`;return`mandelnaut-${e.replace(/[^a-z0-9-]/gi,``)}-${r}-${i}.png`}function m0(e,t=256,n=144,r=.72){try{let i=document.createElement(`canvas`);i.width=t,i.height=n;let a=i.getContext(`2d`);if(!a)return``;let o=Math.max(t/e.width,n/e.height),[s,c]=[t/o,n/o];return a.imageSmoothingQuality=`high`,a.drawImage(e,(e.width-s)/2,(e.height-c)/2,s,c,0,0,t,n),i.toDataURL(`image/jpeg`,r)}catch{return``}}var h0=(e,t=1)=>K(e,{minimumFractionDigits:t,maximumFractionDigits:t}),g0=class{root=document.createElement(`section`);cells;button=document.createElement(`button`);result=document.createElement(`p`);frames=[];times=null;lastPaint=0;partsName;flightOnly;flat=!1;constructor(e,t,n){this.root.className=`leistung`,this.root.hidden=!0,this.root.setAttribute(`aria-label`,G(`Leistungsanzeige`));let r=document.createElement(`dl`),i=e=>{let t=document.createElement(`dt`);t.textContent=G(e);let n=document.createElement(`dd`);return n.textContent=`–`,r.append(t,n),n};if(this.cells={fps:i(`Bilder pro Sekunde`),gpu:i(`GPU-Zeit`),parts:i(`davon Strahlen`),res:i(`Interne Auflösung`),card:i(`Grafikkarte`)},this.cells.card.textContent=t.name,this.partsName=this.cells.parts.previousElementSibling,this.flightOnly=[this.cells.res.previousElementSibling,this.cells.res,this.button,this.result],this.root.append(r),t.integrated||t.software){let e=document.createElement(`p`);e.className=`warnung`,e.textContent=G(t.software?`Es rechnet der Prozessor statt einer Grafikkarte. Schalte die Grafikbeschleunigung im Browser ein.`:`Es läuft die Prozessorgrafik. Steckt eine schnellere Karte im PC: Windows-Einstellungen, System, Bildschirm, Grafik, den Browser auswählen, „Hohe Leistung“ einstellen, Browser neu starten.`),this.root.append(e)}this.button.textContent=G(`Teststrecke starten`),this.button.onclick=()=>{this.button.blur(),n()},this.result.className=`ergebnis`,this.result.setAttribute(`role`,`status`),this.root.append(this.button,this.result),e.append(this.root)}toggle(e){this.root.hidden=e===void 0?!this.root.hidden:!e}setFlat(e){if(e!==this.flat){this.flat=e,this.frames=[],this.times=null,this.lastPaint=0,this.partsName.textContent=G(e?`davon Rechnen`:`davon Strahlen`);for(let e of[this.cells.fps,this.cells.gpu,this.cells.parts])e.textContent=`–`;for(let t of this.flightOnly)t.hidden=e}}setBenchRunning(e){this.button.disabled=e,e&&(this.result.textContent=G(`Teststrecke läuft …`))}showResult(e){this.result.textContent=G(`Durchschnitt {n} Bilder pro Sekunde. `,{n:h0(1e3/e.frame.avg,0)})+G(`Bildzeit {avg} ms, langsamstes Prozent ab {p99} ms, schlechteste {max} ms. `,{avg:h0(e.frame.avg),p99:h0(e.frame.p99),max:h0(e.frame.max)})+(e.gpu.avg>0?G(`GPU {avg} ms, schlechteste {max} ms. `,{avg:h0(e.gpu.avg),max:h0(e.gpu.max)}):``)+G(`Interne Auflösung im Mittel {n}.`,{n:oh(e.scale)})}addTimes(e){let t=this.times;t?(t.total+=(e.total-t.total)*.1,t.march+=(e.march-t.march)*.1):this.times={total:e.total,march:e.march}}frame(e,t,n,r,i){if(this.frames.push(t),this.frames.length>240&&this.frames.shift(),this.root.hidden||e-this.lastPaint<250)return;this.lastPaint=e;let a=this.frames.reduce((e,t)=>e+t,0)/this.frames.length;this.cells.fps.textContent=h0(1e3/a,0),this.times&&(this.cells.gpu.textContent=`${h0(this.times.total,2)} ms`,this.cells.parts.textContent=`${h0(this.times.march,2)} ms`),this.cells.res.textContent=`${Math.round(n*i)} × ${Math.round(r*i)} (${oh(i)})`}},_0=[[`fester Punkt`,`fixed point`],[`Maßstab`,`scale`],[`kleinere`,`smaller ones`],[`Streckung`,`stretch`],[`Versatz`,`offset`],[`Faltung`,`fold`],[`Kern`,`core`],[`Spiegeln`,`mirror`],[`Drehung`,`rotation`],[`Neigung`,`tilt`],[`gedreht`,`rotated`],[`Abstand`,`distance`],[`Falten`,`fold`],[`Drehen`,`rotate`],[`Säulen`,`columns`],[`Stufen`,`steps`],[`Würfel`,`cube`],[`Kugel`,`sphere`],[`Tiefe`,`depth`],[`Kasten`,`box`],[`Höhe`,`height`],[`Loch`,`hole`],[`Ecke`,`corner`],[`Lage`,`offset`]],ev=3,tv=(e,t)=>{let n=G(t);e.textContent!==n&&(e.textContent=n),e.hidden=t===``},nv=class{card=q(`section`,`fuehrung`);world=q(`strong`);place=q(`h3`);placeText=q(`p`);depth=q(`p`,`leise`);label=q(`small`);dots=q(`span`,`punkte`);formula=q(`p`,`formel`);text=q(`p`);numbers=q(`section`,`zahlen`);numbersFormula=q(`p`,`formel`);list=q(`dl`);canvas=q(`canvas`);caption=q(`p`,`leise`);rows=[];pages=[];page=0;turnAt=0;nextUpdate=0;formulaOf=()=>``;calm=!1;constructor(e){let t=q(`header`);t.append(q(`small`,``,`Tourguide`),this.world);let n=q(`div`,`wo`);n.append(q(`small`,``,`Wo sind wir gerade?`),this.place,this.placeText,this.depth);let r=q(`div`,`seitenkopf`);r.append(this.label,this.dots);let i=q(`footer`,``,`J blättert weiter · G blendet aus`);this.card.append(t,n,r,this.formula,this.text,i),this.card.hidden=!0;let a=q(`header`);a.append(q(`small`,``,`Zahlen für Nerds`)),this.canvas.width=560,this.canvas.height=300,this.numbers.append(a,this.numbersFormula,this.list,this.canvas,this.caption,q(`footer`,``,`I blendet aus`)),this.numbers.hidden=!0,e.append(this.card,this.numbers)}get active(){return!this.card.hidden||!this.numbers.hidden}show(e,t){e&&this.card.hidden&&this.turn(this.page),this.card.hidden=!e,this.numbers.hidden=!t,this.nextUpdate=0}use(e,t,n){this.world.textContent=G(e),this.pages=[{label:`Was ist das?`,formula:!1,text:t.kurz},{label:`Die Formel`,formula:!0,text:t.rechnung},{label:`So entsteht es`,formula:!1,text:t.bau},{label:`Woher es kommt`,formula:!1,text:t.herkunft},...t.wissen.map(e=>({label:`Wusstest du?`,formula:!1,text:e}))],this.formulaOf=n,this.dots.replaceChildren(...this.pages.map(()=>q(`i`))),this.turn(0),this.nextUpdate=0}next(){this.pages.length&&this.turn((this.page+1)%this.pages.length)}turn(e){let t=this.pages[e];t&&(this.page=e,this.label.textContent=G(t.label),this.text.textContent=G(t.text),this.formula.hidden=!t.formula,[...this.dots.children].forEach((t,n)=>t.classList.toggle(`an`,n===e)),this.turnAt=performance.now()+(e=>6e3+e*60)(t.text.length),this.text.classList.remove(`neu`),this.text.offsetWidth,this.text.classList.add(`neu`))}update(e,t){if(!this.active||(!this.card.hidden&&!this.calm&&e>this.turnAt&&this.next(),e<this.nextUpdate))return;this.nextUpdate=e+1e3/ev;let n=t(),r=(e=>th===`en`?(e=>_0.reduce((e,[t,n])=>e.replaceAll(t,n),e).replace(/(\d),(\d)/g,`$1.$2`).replaceAll(` %`,`%`))(e):e)(this.formulaOf());this.card.hidden||(tv(this.place,n.ort.name),tv(this.placeText,n.ort.text),tv(this.depth,n.tiefe),tv(this.formula,r),this.formula.hidden=!this.pages[this.page]?.formula),this.numbers.hidden||(tv(this.numbersFormula,r),this.fill(n),function(e,t){let n=e.getContext(`2d`);if(!n)return;let{width:r,height:i}=e;n.clearRect(0,0,r,i),n.lineWidth=2,t.art===`bahn`?function(e,t,n,r){let{punkte:i,nullstellen:a,start:o}=r,s=i.length/2,c=.3;for(let e of i)c=Math.max(c,Math.abs(e));for(let e of a??[])c=Math.max(c,Math.hypot(...e));let l=(n/2-12)/(r.entkommen===null?Math.min(c*1.15,a?3:2.2):2.2),u=(e,r)=>[t/2+e*l,n/2-r*l];if(e.strokeStyle=iv,e.beginPath(),e.moveTo(0,n/2),e.lineTo(t,n/2),e.moveTo(t/2,0),e.lineTo(t/2,n),e.stroke(),a?a.forEach((t,n)=>{e.strokeStyle=n===r.gefunden?.nummer?av:iv,e.beginPath(),e.arc(...u(t[0],t[1]),13,0,2*Math.PI),e.stroke()}):(e.setLineDash([8,8]),e.beginPath(),e.arc(t/2,n/2,2*l,0,2*Math.PI),e.stroke(),e.setLineDash([])),s===0)return;e.strokeStyle=`rgb(255 206 122 / 0.4)`,e.lineWidth=1.5,e.beginPath(),e.moveTo(...o?u(i[0],i[1]):u(0,0));for(let t=0;t<s;t++)e.lineTo(...u(i[t*2],i[t*2+1]));e.stroke();for(let t=s-1;t>=0;t--)e.fillStyle=t===0?av:rv,e.globalAlpha=t===0?1:.35+.65*(1-t/s),e.beginPath(),e.arc(...u(i[t*2],i[t*2+1]),t===0?7:4,0,2*Math.PI),e.fill();e.globalAlpha=1,e.fillStyle=av,e.font=`22px "Segoe UI", system-ui, sans-serif`;let[d,f]=u(i[0],i[1]);e.fillText(o?`z`:`c`,Math.min(d+10,t-20),Math.max(f-10,22))}(n,r,i,t):function(e,t,n,r){let{schritte:i,treffer:a,weg:o}=r,s=Math.min((t-48)/Math.max(o,1e-300),(n/2-10)/Math.max(...i,1e-300)),c=n/2;e.strokeStyle=iv,e.beginPath(),e.moveTo(24,c),e.lineTo(24+o*s,c),e.stroke();let l=24;e.save(),e.beginPath(),e.rect(0,0,t,n),e.clip(),i.forEach((t,n)=>{let r=t*s;e.strokeStyle=rv,e.globalAlpha=.3+.7*(1-n/i.length),e.beginPath(),e.arc(l,c,Math.max(r,1),0,2*Math.PI),e.stroke(),l+=r}),e.restore(),e.globalAlpha=1,e.fillStyle=av,e.beginPath(),e.arc(24,c,6,0,2*Math.PI),e.fill(),a&&(e.strokeStyle=av,e.lineWidth=4,e.beginPath(),e.moveTo(24+o*s+3,c-46),e.lineTo(24+o*s+3,c+46),e.stroke())}(n,r,i,t)}(this.canvas,n.skizze),tv(this.caption,n.skizzeText))}fill(e){let{rows:t,list:n}=this;for(;t.length<e.zahlen.length;){let e=q(`div`),r=q(`dt`),i=q(`dd`);e.append(r,i),n.append(e),t.push({name:r,value:i})}t.forEach((t,n)=>{let r=e.zahlen[n];t.name.parentElement.hidden=!r,r&&(t.name.parentElement.classList.toggle(`breit`,r[1].includes(`
`)),tv(t.name,r[0]),tv(t.value,r[1]))})}},rv=`#ffce7a`,iv=`rgb(190 180 255 / 0.28)`,av=`#f3f0ff`,ov=oh;function sv(e){return`linear-gradient(90deg, ${Array.from({length:13},(t,n)=>`rgb(${_n(e,n/12).map(e=>Math.round(255*e**(1/2.2))).join(` `)})`).join(`, `)})`}function cv(e,t,n,r,i){let a=q(`div`,`regler`),o=q(`input`);o.type=`range`,o.min=String(n.min),o.max=String(n.max),o.step=String(n.step),o.setAttribute(`aria-label`,G(t));let s=q(`output`),c=e=>{s.textContent=r(e),o.style.setProperty(`--teil`,`${(e-n.min)/(n.max-n.min)*100}%`)};return o.oninput=()=>{c(o.valueAsNumber),i(o.valueAsNumber)},a.append(typeof e==`string`?q(`span`,``,e):e,o,s),{row:a,set:e=>{o.value=String(e),c(e)},enable:e=>a.classList.toggle(`aus`,!e)}}function lv(e,t){let n=q(`label`,`schalter`),r=q(`input`);return r.type=`checkbox`,r.setAttribute(`role`,`switch`),r.onchange=()=>t(r.checked),n.append(r,q(`span`,``,e)),{label:n,set:e=>r.checked=e}}var uv=class{root=q(`aside`,`spielwiese`);home;form=q(`div`,`gruppe form`);world=q(`div`,`gruppe welt`);worldName=q(`strong`);worldSeed=q(`input`);worldBack=q(`button`,``,`Vorige Welt`);syncs=[];formSyncs=[];fractal=null;look;on;constructor(e,t){this.on=t,this.home=e,this.root.hidden=!0,this.root.setAttribute(`aria-label`,G(`Spielwiese`));let n=q(`div`,`oben`),r=q(`button`,`gross`,`Überrasch mich`);r.onclick=t.surprise;let i=q(`button`,``,`Zurücksetzen`);i.onclick=t.reset,n.append(r,i);let a=q(`div`,`inhalt`);a.append(this.worlds(),this.colors(),this.effects(),this.form),this.root.append(n,a),e.append(this.root)}group(e,...t){let n=q(`div`,`gruppe`);return n.append(q(`h2`,``,e),...t),n}worlds(){let{world:e,worldSeed:t,worldBack:n,on:r}=this;t.type=`number`,t.min=`1`,t.max=String(rr),t.step=`1`,t.setAttribute(`aria-label`,G(`Nummer der Welt`)),t.onchange=()=>{let e=Math.round(t.valueAsNumber);e>=1&&e<=999999&&r.world(e)};let i=q(`button`,`gross`,`Neue Welt`);i.title=G(`Taste N`),i.onclick=()=>r.world(`neu`),n.onclick=()=>r.world(`zurueck`);let a=q(`label`,`nummer`);a.append(this.worldName,q(`span`,``,`Nr.`),t);let o=q(`div`,`knoepfe`);return o.append(i,n),e.append(q(`h2`,``,`Neuland`),a,o),e.hidden=!0,e}setWorld(e){this.world.hidden=e===null,e&&(this.worldName.textContent=e.name,this.worldSeed.value=String(e.seed),this.worldBack.disabled=!e.back)}colors(){let e=q(`div`,`paletten`);e.setAttribute(`role`,`group`),e.setAttribute(`aria-label`,G(`Palette`));let t=N.map(t=>{let n=q(`button`,`palette`),r=q(`span`,`streifen`);return r.style.background=sv(t),n.append(r,q(`span`,``,t.name)),n.onclick=()=>{this.look.palette=t,this.on.look(!1),this.sync()},e.append(n),[t.id,n]}),n=q(`button`,`palette zufall`),r=q(`span`,`streifen`);n.append(r,q(`span`,``,`Farben würfeln`)),n.onclick=this.on.randomColors,e.append(n),this.syncs.push(()=>{let{palette:e}=this.look;for(let[n,r]of t)r.setAttribute(`aria-pressed`,String(n===e.id));let i=e.id===`zufall`;n.setAttribute(`aria-pressed`,String(i)),r.hidden=!i,i&&(r.style.background=sv(e))});let i=(e,t,n=ov)=>{let[r,i]=pi[t],a=cv(e,e,{min:r,max:i,step:.01},n,e=>{this.look[t]=e,this.on.look(!1)});return this.syncs.push(()=>a.set(this.look[t])),a.row};return this.group(`Farben`,e,i(`Farbdichte`,`density`),i(`Helligkeit`,`brightness`),i(`Sättigung`,`saturation`),i(`Farbwandern`,`wander`,e=>e<.005?G(`aus`):`${K(e,{maximumFractionDigits:1,minimumFractionDigits:1})}/min`))}effects(){let e=fi.map(e=>{let t=()=>this.look.effects[e.id],n=lv(e.name,e=>{t().on=e,r.enable(e),this.on.look(!0)}),r=cv(n.label,G(`{name}, Stärke`,{name:G(e.name)}),e,e.step<1?ov:e=>String(e),e=>{let i=t();i.amount=e;let a=!i.on;i.on=!0,n.set(!0),r.enable(!0),this.on.look(a)});return this.syncs.push(()=>{n.set(t().on),r.set(t().amount),r.enable(t().on)}),r.row});return this.group(`Effekte`,...e)}use(e,t){if(this.look=t,e!==this.fractal){this.fractal=e,this.formSyncs=[];let t=e.params.map((e,t)=>{let n=cv(e.name,e.name,e,(e=>t=>e.unit===`%`?ov(t):K(t,{minimumFractionDigits:e.step<.1?2:0,maximumFractionDigits:e.step<.1?2:0})+e.unit)(e),e=>{this.look.shape[t]=e,this.on.look(!0)});return this.formSyncs.push(()=>n.set(this.look.shape[t])),n.row});this.form.replaceChildren(q(`h2`,``,`Form`),...t)}this.sync()}sync(){for(let e of[...this.syncs,...this.formSyncs])e()}get docked(){return this.root.parentElement!==this.home}dock(e,t=!1){this.root.classList.toggle(`nur-bild`,t),(e||this.docked)&&((e??this.home).append(this.root),this.root.classList.toggle(`angedockt`,e!==null),this.root.hidden=e===null,e&&this.sync())}toggle(e){this.root.hidden=!e,!e&&document.activeElement instanceof HTMLElement&&document.activeElement.blur()}},dv=class{root=q(`section`,`warnung`);quiet;never=q(`input`);go=q(`button`,`gross`,`Verstanden`);on;constructor(e,t){this.on=t;let{root:n}=this;n.hidden=!0,n.setAttribute(`role`,`alertdialog`),n.setAttribute(`aria-modal`,`true`),n.setAttribute(`aria-labelledby`,`warnung-titel`),n.setAttribute(`aria-describedby`,`warnung-text`);let r=q(`h1`,``,`Warnung: flackernde Bilder`);r.id=`warnung-titel`;let i=q(`div`);i.id=`warnung-text`,i.append(q(`p`,``,`Mandelnaut zeigt kräftige Farben, feine Muster und schnelle Bewegung. Dabei kann es flackern und blitzen wie bei einem Stroboskop.`),q(`p`,``,`Bei Menschen mit lichtempfindlicher Epilepsie kann das einen Anfall auslösen, auch wenn davor nie einer aufgetreten ist. Hör sofort auf, wenn dir schwindelig oder unwohl wird oder du Sehstörungen bemerkst.`)),this.quiet=lv(`Weniger Bewegung`,t.calm),this.quiet.label.title=G(`Farben wandern nicht mehr von selbst, und die Kamera schwingt nicht mit.`),this.never.type=`checkbox`;let a=q(`label`,`warnung-nie`);a.append(this.never,q(`span`,``,`Beim nächsten Start nicht mehr zeigen`)),this.go.onclick=()=>this.hide();let o=q(`div`,`warnung-blatt`);o.append(r,i,this.quiet.label,this.go,a),n.append(o),e.append(n)}get open(){return!this.root.hidden}show(e){this.quiet.set(e),this.root.hidden=!1,this.shade(!0),this.go.focus({preventScroll:!0})}shade(e){for(let t of this.root.parentElement.children)t!==this.root&&t.toggleAttribute(`inert`,e)}hide(){this.open&&(this.root.hidden=!0,this.shade(!1),this.on.close(!this.never.checked))}},fv=500,pv=700,mv=250,hv=class{since=null;shownAt=null;sharpAt=null;begin(e){this.since=e,this.sharpAt=null}cancel(){this.since=this.shownAt=this.sharpAt=null}update(e,t){return this.since!==null&&(t?this.sharpAt??=e:this.sharpAt=null,this.sharpAt!==null&&e-this.sharpAt>=mv&&(this.shownAt===null||e-this.shownAt>=pv)?(this.cancel(),!1):(this.shownAt===null&&this.sharpAt===null&&e-this.since>=fv&&(this.shownAt=e),this.shownAt!==null))}},gv=()=>({orb:!1,light:!1,focus:1,fine:2}),_v=[[1,`wie im Flug`],[2,`fein`],[4,`sehr fein`]],ey=class{slot=q(`div`,`foto-wiese`);root=q(`aside`,`foto`);focus;orb;light;details;shoot=q(`button`,`gross`,`Bild speichern`);photo=gv();constructor(e,t){let{root:n}=this;n.hidden=!0,n.setAttribute(`aria-label`,G(`Fotomodus`));let r=q(`header`);r.append(q(`h2`,``,`Fotomodus`),q(`p`,``,`Das Bild steht still. Was du hier änderst, gilt nur fürs Foto.`)),this.shoot.append(q(`kbd`,``,`B`)),this.shoot.onclick=t.take;let i=q(`button`,``,`Zurück`);i.append(q(`kbd`,``,`Esc`)),i.onclick=t.close;let a=q(`div`,`foto-knoepfe`);a.append(this.shoot,i),this.orb=lv(`Orb zeigen`,e=>{this.photo.orb=e,t.change(!1)}),this.light=lv(`Licht des Orbs`,e=>{this.photo.light=e,t.change(!1)});let o=q(`div`,`paar`);o.append(this.orb.label,this.light.label),this.focus=cv(`Schärfe liegt`,`Entfernung der Schärfe`,{min:Math.log(.2),max:Math.log(12),step:`any`},e=>G(e<Math.log(.6)?`vorn`:e<Math.log(2.2)?`Mitte`:`hinten`),e=>{this.photo.focus=Math.exp(e),t.focus()});let s=q(`div`,`stufen`);s.setAttribute(`role`,`group`),s.setAttribute(`aria-label`,G(`Details`)),this.details=_v.map(([e,n])=>{let r=q(`button`,``,n);return r.onclick=()=>{this.photo.fine=e,this.sync(),t.change(!0)},s.append(r),[e,r]});let c=q(`div`,`regler stufen-zeile`);c.append(q(`span`,``,`Details`),s);let l=q(`div`,`gruppe`);l.append(o,c,this.focus.row);let u=q(`div`,`foto-inhalt`);u.append(l,this.slot),n.append(r,a,u,q(`p`,`foto-fuss`,`H blendet diese Leiste aus und wieder ein.`)),e.append(n)}show(e){this.photo=e,this.sync(),this.root.hidden=!1,this.shoot.focus({preventScroll:!0})}hide(){this.root.hidden=!0}flip(){this.root.hidden=!this.root.hidden}sync(){this.orb.set(this.photo.orb),this.light.set(this.photo.light),this.focus.set(Math.log(this.photo.focus));for(let[e,t]of this.details)t.setAttribute(`aria-pressed`,String(e===this.photo.fine))}},ty=new URL(`julia-Kf2C0sFo.jpg`,import.meta.url).href,ny=new URL(`klein-Bn-yJ6Py.jpg`,import.meta.url).href,ry=new URL(`koralle-DT_ARb03.jpg`,import.meta.url).href,iy=new URL(`landschaft-DP7QLmBR.jpg`,import.meta.url).href,ay=new URL(`mandelbox-c3bB6SiC.jpg`,import.meta.url).href,oy=new URL(`mandelbulb-CCbVLRdh.jpg`,import.meta.url).href,sy=new URL(`menger-CRdGhrtR.jpg`,import.meta.url).href,cy=new URL(`neuland-uvXP3jP9.jpg`,import.meta.url).href,ly=new URL(`newton-BcRP7dFH.jpg`,import.meta.url).href,uy=new URL(`quaternion-CsN2Wnqo.jpg`,import.meta.url).href,dy=new URL(`schiff-kBZfVSv7.jpg`,import.meta.url).href,fy=new URL(`sierpinski-CLzEAtY4.jpg`,import.meta.url).href,py=new URL(`tiefenzoom-DxGsQ1AQ.jpg`,import.meta.url).href,my=new URL(`wolkenfels-5qSa9E_1.jpg`,import.meta.url).href,hy=new URL(`zoom-1-C-Yr-kKc.jpg`,import.meta.url).href,gy=new URL(`zoom-2-D8jZKwiu.jpg`,import.meta.url).href,_y=new URL(`zoom-3-DsThqqQu.jpg`,import.meta.url).href,e2=new URL(`zoom-4-YOKPqa2M.jpg`,import.meta.url).href,t2=new URL(`zoom-5-ChX50wKZ.jpg`,import.meta.url).href,n2=new URL(`zoom-6-NfGGFe2o.jpg`,import.meta.url).href,r2=new URL(`zoom-7-B_u3TRPM.jpg`,import.meta.url).href,i2=new URL(`zoom-8-DzJuf_RE.jpg`,import.meta.url).href,a2=new URL(`zoom-9-DJHiwAW_.jpg`,import.meta.url).href,o2=new URL(`zoom-julia-1-DlOIKasg.jpg`,import.meta.url).href,s2=new URL(`zoom-julia-2-BAZHPosJ.jpg`,import.meta.url).href,c2=new URL(`zoom-julia-3-CU1jhSki.jpg`,import.meta.url).href,l2=new URL(`zoom-julia-4-ueTS2yuW.jpg`,import.meta.url).href,u2=new URL(`zoom-julia-5-Dl-XsMgv.jpg`,import.meta.url).href,d2=new URL(`zoom-julia-6-CRViLiKW.jpg`,import.meta.url).href,f2=new URL(`zoom-julia-7-Lb4KRQTj.jpg`,import.meta.url).href,p2=new URL(`zoom-julia-8-Ciuu-FvW.jpg`,import.meta.url).href,m2=new URL(`zoom-julia-9-ZArZqH8C.jpg`,import.meta.url).href,h2=new URL(`zoom-newton-1-B3VbVijq.jpg`,import.meta.url).href,g2=new URL(`zoom-newton-2-CvIalBut.jpg`,import.meta.url).href,_2=new URL(`zoom-newton-3-BPsfIJ4H.jpg`,import.meta.url).href,e4=new URL(`zoom-newton-4-C-FlsfCU.jpg`,import.meta.url).href,t4=new URL(`zoom-newton-5--u1180Py.jpg`,import.meta.url).href,n4=new URL(`zoom-newton-6-CcN1ZSZr.jpg`,import.meta.url).href,r4=new URL(`zoom-newton-7-BUg_Gl0O.jpg`,import.meta.url).href,i4=new URL(`zoom-newton-8-CDtSPzMu.jpg`,import.meta.url).href,a4=new URL(`zoom-newton-9-Dbt8_AZY.jpg`,import.meta.url).href,o4=new URL(`zoom-schiff-1-DC18cpR2.jpg`,import.meta.url).href,s4=new URL(`zoom-schiff-2-CjCL6Wj4.jpg`,import.meta.url).href,c4=new URL(`zoom-schiff-3-Bn8Hiukl.jpg`,import.meta.url).href,l4=new URL(`zoom-schiff-4-DMEmLw3w.jpg`,import.meta.url).href,u4=new URL(`zoom-schiff-5-DQ88oK1o.jpg`,import.meta.url).href,d4=new URL(`zoom-schiff-6-DhtxgDrI.jpg`,import.meta.url).href,f4=new URL(`zoom-schiff-7-DPVOhLRp.jpg`,import.meta.url).href,p4=new URL(`zoom-schiff-8-B4ObflOb.jpg`,import.meta.url).href,m4=new URL(`zoom-schiff-9-Dw5UWGlr.jpg`,import.meta.url).href,h4=Object.assign({"./vorschau/julia.jpg":ty,"./vorschau/klein.jpg":ny,"./vorschau/koralle.jpg":ry,"./vorschau/landschaft.jpg":iy,"./vorschau/mandelbox.jpg":ay,"./vorschau/mandelbulb.jpg":oy,"./vorschau/menger.jpg":sy,"./vorschau/neuland.jpg":cy,"./vorschau/newton.jpg":ly,"./vorschau/quaternion.jpg":uy,"./vorschau/schiff.jpg":dy,"./vorschau/sierpinski.jpg":fy,"./vorschau/tiefenzoom.jpg":py,"./vorschau/wolkenfels.jpg":my,"./vorschau/zoom-1.jpg":hy,"./vorschau/zoom-2.jpg":gy,"./vorschau/zoom-3.jpg":_y,"./vorschau/zoom-4.jpg":e2,"./vorschau/zoom-5.jpg":t2,"./vorschau/zoom-6.jpg":n2,"./vorschau/zoom-7.jpg":r2,"./vorschau/zoom-8.jpg":i2,"./vorschau/zoom-9.jpg":a2,"./vorschau/zoom-julia-1.jpg":o2,"./vorschau/zoom-julia-2.jpg":s2,"./vorschau/zoom-julia-3.jpg":c2,"./vorschau/zoom-julia-4.jpg":l2,"./vorschau/zoom-julia-5.jpg":u2,"./vorschau/zoom-julia-6.jpg":d2,"./vorschau/zoom-julia-7.jpg":f2,"./vorschau/zoom-julia-8.jpg":p2,"./vorschau/zoom-julia-9.jpg":m2,"./vorschau/zoom-newton-1.jpg":h2,"./vorschau/zoom-newton-2.jpg":g2,"./vorschau/zoom-newton-3.jpg":_2,"./vorschau/zoom-newton-4.jpg":e4,"./vorschau/zoom-newton-5.jpg":t4,"./vorschau/zoom-newton-6.jpg":n4,"./vorschau/zoom-newton-7.jpg":r4,"./vorschau/zoom-newton-8.jpg":i4,"./vorschau/zoom-newton-9.jpg":a4,"./vorschau/zoom-schiff-1.jpg":o4,"./vorschau/zoom-schiff-2.jpg":s4,"./vorschau/zoom-schiff-3.jpg":c4,"./vorschau/zoom-schiff-4.jpg":l4,"./vorschau/zoom-schiff-5.jpg":u4,"./vorschau/zoom-schiff-6.jpg":d4,"./vorschau/zoom-schiff-7.jpg":f4,"./vorschau/zoom-schiff-8.jpg":p4,"./vorschau/zoom-schiff-9.jpg":m4}),g4=[[`Maus`,`umsehen`],[`W A S D`,`fliegen`],[`Leertaste, C`,`hoch, runter`],[`Q, E`,`rollen`],[`Shift`,`Boost`],[`Mausrad`,`Tempo`],[`T`,`treiben lassen`],[`Esc`,`Menü und alle Tasten`]],_4=class{root=q(`main`,`menue`);cards=[];neuland;worldName=q(`small`);resume=q(`button`,`weiter`,`Weiterfliegen`);spots=q(`button`,`weiter`,`Lieblingsorte`);sound=q(`button`,`weiter`);row=q(`div`,`karten`);dots=q(`nav`,`karten-punkte`);back=q(`button`,`blaettern`,`‹`);on=q(`button`,`blaettern`,`›`);constructor(e,t,n,r){let{row:i}=this;i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,G(`Fraktale`));let a=(e,t,...n)=>{let a=q(`button`,`karte`),o=h4[`./vorschau/${t}.jpg`],s=q(`img`);s.alt=``,o&&(s.src=o);let c=q(`span`);c.append(...n.map(e=>typeof e==`string`?G(e):e)),a.append(s,c);let l=typeof e==`string`?{fractal:null,art:e,button:a}:{fractal:e,button:a};return a.onclick=()=>l.fractal?r.enter(l.fractal):r.zoom(l.art),a.onfocus=()=>l.fractal&&r.show(l.fractal),a.onpointermove=e=>{e.pointerType===`mouse`&&(e.movementX||e.movementY)&&document.activeElement!==a&&a.focus({preventScroll:!0})},this.cards.push(l),i.append(a),l};for(let e of t)a(e,e.id,e.name);this.neuland=a(n.fractal,`neuland`,`Neuland`,this.worldName),this.setWorld(n.fractal,n.seed);for(let e of rl)a(e.id,e.id===`mandelbrot`?`tiefenzoom`:e.id,e.name,q(`small`,``,e.kurz));i.addEventListener(`keydown`,e=>{let t={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!t)return;e.preventDefault();let n=this.cards.map(e=>e.button),r=n[(n.indexOf(document.activeElement)+t+n.length)%n.length];r.focus({preventScroll:!0}),this.reveal(r)}),i.addEventListener(`wheel`,e=>{e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||(e.preventDefault(),this.page(Math.sign(e.deltaY),1))},{passive:!1}),i.addEventListener(`scroll`,()=>this.place(),{passive:!0}),new ResizeObserver(()=>this.place()).observe(i),this.back.setAttribute(`aria-label`,G(`Weitere Karten links`)),this.on.setAttribute(`aria-label`,G(`Weitere Karten rechts`)),this.back.onclick=()=>this.page(-1),this.on.onclick=()=>this.page(1),this.dots.setAttribute(`aria-label`,G(`Stelle in der Reihe`));for(let e of this.cards){let t=q(`button`);t.title=e.button.querySelector(`span`).firstChild.textContent??``,t.setAttribute(`aria-label`,G(t.title)),t.tabIndex=-1,t.onclick=()=>{e.button.focus({preventScroll:!0}),this.reveal(e.button)},this.dots.append(t)}this.resume.onclick=r.resume,this.spots.onclick=r.spots,this.sound.onclick=r.sound,this.sound.title=G(`Taste U`);let o=q(`div`,`knoepfe`),s=q(`button`,`weiter`,`Steuerung`);s.onclick=r.controls;let c=q(`div`,`sprachen`);c.setAttribute(`role`,`group`),c.setAttribute(`aria-label`,`Sprache / Language`);for(let[e,t]of _m){let n=q(`button`,``,t);n.lang=e,n.setAttribute(`aria-pressed`,String(e===th)),n.onclick=()=>nh(e),c.append(n)}o.append(c,this.sound,s,this.spots,this.resume);let l=q(`header`);l.append(q(`h1`,``,`Mandelnaut`),o);let u=q(`div`,`karten-reihe`);u.append(this.back,i,this.on);let d=q(`div`,`karten-regal`);d.append(u,this.dots),this.root.append(l,d),this.root.hidden=!0,e.append(this.root)}show(e,t){this.root.hidden=!1,this.resume.hidden=!t,this.busy(null),this.mark(e);let n=this.cards.find(t=>t.fractal===e)?.button;n?.focus({preventScroll:!0}),n&&this.reveal(n,`instant`),this.place()}reveal(e,t=`smooth`){let{row:n}=this,r=e.offsetWidth*.35,[i,a]=[e.offsetLeft-r,e.offsetLeft+e.offsetWidth+r];i<n.scrollLeft?n.scrollTo({left:i,behavior:t}):a>n.scrollLeft+n.clientWidth&&n.scrollTo({left:a-n.clientWidth,behavior:t})}page(e,t=0){let{row:n,cards:r}=this,i=r.length>1?r[1].button.offsetLeft-r[0].button.offsetLeft:n.clientWidth,a=t||Math.max(1,Math.floor(n.clientWidth/i)-1);n.scrollBy({left:e*a*i,behavior:`smooth`})}place(){let{row:e,cards:t,dots:n}=this,[r,i]=[e.scrollLeft,e.scrollLeft+e.clientWidth];t.forEach(({button:e},t)=>{let a=e.offsetLeft+e.offsetWidth/2;n.children[t].classList.toggle(`da`,a>=r&&a<=i)});let a=e.scrollWidth-e.clientWidth;n.hidden=a<2,this.back.hidden=this.on.hidden=a<2,this.back.disabled=r<2,this.on.disabled=r>a-2}mark(e){this.cards.forEach((t,n)=>{t.button.setAttribute(`aria-current`,String(t.fractal===e)),this.dots.children[n].classList.toggle(`an`,t.fractal===e)})}busy(e){for(let t of this.cards)t.button.toggleAttribute(`aria-busy`,e!==null&&t.fractal===e)}busyZoom(e){for(let t of this.cards)t.art&&t.button.toggleAttribute(`aria-busy`,t.art===e)}setWorld(e,t){this.neuland.fractal=e,this.worldName.textContent=G(`{name} · Welt {n} · N würfelt neu`,{name:e.name,n:K(t)})}setSound(e){this.sound.textContent=G(e?`Ton an`:`Ton aus`),this.sound.setAttribute(`aria-pressed`,String(e))}setSpots(e){this.spots.textContent=G(`Lieblingsorte`)+(e>0?` (${e})`:``)}hide(){this.root.hidden=!0}},e3=class{root=q(`div`,`einweisung weg`);timer=0;constructor(e){this.root.append(function(e){let t=q(`dl`,`steuerung`);for(let[n,r]of e){let e=q(`div`);e.append(q(`dt`,``,n),q(`dd`,``,r)),t.append(e)}return t}(g4)),e.append(this.root)}show(e=11e3){this.root.classList.remove(`weg`),clearTimeout(this.timer),this.timer=window.setTimeout(()=>this.hide(),e)}hide(){this.root.classList.add(`weg`)}},t3=1.4,n3=.08;function r3(e,t=!1){let n=Number.isFinite(e)?Math.max(0,e):0,r=Math.max(0,n/(n+t3)-n3)/.92,i=t?1.15:1;return{rauschen:Math.min(1,.45*r**1.5*i),hoehe:(150+420*r)*i}}function i3(e){let t=Math.min(1,Math.max(0,Number.isFinite(e)?e:0));return t*t}var a3=[[55,.34,.031],[55.19,.3,.047],[82.41,.2,.038],[82.63,.16,.061],[110.12,.13,.027],[164.7,.07,.053],[220.4,.035,.044]],o3=[440,554.37,659.25,739.99,880,987.77,1318.51],s3=.16,c3=.34,l3=.03;function u3(e,t,n){let r=Math.floor(e.sampleRate*t),i=Math.floor(e.sampleRate*.25),a=new Float32Array(r+i),o=0,s=1e-9;for(let e=0;e<a.length;e++){let t=Math.random()*2-1;o=n?(o+.02*t)*.998:t,a[e]=o,s=Math.max(s,Math.abs(o))}let c=e.createBuffer(1,r,e.sampleRate),l=c.getChannelData(0);for(let e=0;e<r;e++){let t=e-(r-i),n=t<0?a[e+i]:a[e+i]*(1-t/i)+a[t]*(t/i);l[e]=n/s*.9}return c}var d3=.55,f3=.5,p3=.2,m3=class{ctx;master;fx;amb;ui;white;brown;drone=null;wind=null;constructor(e){this.ctx=e,this.white=u3(e,4,!1),this.brown=u3(e,6,!0);let t=e.createDynamicsCompressor();t.threshold.value=-14,t.knee.value=8,t.ratio.value=12,t.attack.value=.004,t.release.value=.25,t.connect(e.destination),this.master=e.createGain(),this.master.connect(t),this.fx=e.createGain(),this.fx.connect(this.master),this.amb=e.createGain(),this.amb.connect(this.master),this.ui=e.createGain(),this.ui.connect(this.fx);let n=e.createConvolver();n.buffer=function(e,t){let n=Math.floor(e.sampleRate*t),r=e.createBuffer(2,n,e.sampleRate);for(let t=0;t<2;t++){let i=r.getChannelData(t),a=0;for(let t=0;t<n;t++){let r=t/n,o=(Math.random()*2-1)*(1-r)**2.2*Math.exp(-3.2*r),s=.85-.7*r;a+=(o-a)*s,i[t]=a*Math.min(1,t/(.004*e.sampleRate))}}return r}(e,3.4),n.connect(this.master);let r=e.createGain();r.gain.value=.42,this.ui.connect(r).connect(n);let i=e.createGain();i.gain.value=.6,this.amb.connect(i).connect(n)}loop(e,t){let n=this.ctx.createBufferSource();return n.buffer=e,n.loop=!0,n.start(t,Math.random()*e.duration),n}filter(e,t,n=.7){let r=this.ctx.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r}gain(e){let t=this.ctx.createGain();return t.gain.value=e,t}envelope(e,t,n,r,i){return e.setValueAtTime(0,t),e.linearRampToValueAtTime(r,t+n),e.setTargetAtTime(0,t+n,i/4),t+n+i*1.6+.05}tone(e,t,n,r,i,a,o,s){let c=this.ctx.createOscillator();c.type=t,c.frequency.setValueAtTime(n,i),r!==n&&c.frequency.exponentialRampToValueAtTime(r,i+a+s*.6);let l=this.gain(0),u=this.envelope(l.gain,i,a,o,s);c.connect(l).connect(e),c.start(i),c.stop(u)}swish(e,t,n,r,i,a,o,s){let c=this.ctx.createBufferSource();c.buffer=this.white,c.loop=!0;let l=this.filter(`bandpass`,t,r);l.frequency.setValueAtTime(t,i),l.frequency.exponentialRampToValueAtTime(n,i+a+s*.7);let u=this.gain(0),d=this.envelope(u.gain,i,a,o,s);c.connect(l).connect(u).connect(e),c.start(i,Math.random()*3),c.stop(d)}play(e,t=0){let n=this.ctx.currentTime+t,{ui:r,fx:i}=this;switch(e){case`klick`:this.tone(r,`sine`,540,810,n,.004,.36,.09),this.tone(r,`triangle`,1620,1620,n,.002,.08,.03);break;case`tick`:this.tone(r,`sine`,1250,1250,n,.003,.065,.03);break;case`an`:this.tone(r,`sine`,620,930,n,.004,.28,.12);break;case`aus`:this.tone(r,`sine`,820,540,n,.004,.28,.12);break;case`auf`:this.swish(r,420,2600,1.1,n,.09,.32,.22),this.tone(r,`sine`,196,294,n,.05,.11,.22);break;case`zu`:this.swish(r,2400,380,1.1,n,.05,.3,.22),this.tone(r,`sine`,294,196,n,.04,.1,.2);break;case`start`:this.swish(r,180,5200,.9,n,.55,.26,.8),this.tone(r,`sine`,55,110,n,.3,.15,.9);for(let[e,t]of[220,329.63,440,554.37].entries())this.tone(r,`sine`,t,t,n+.1+e*.07,.5,.06,1.8);break;case`heim`:this.swish(r,3200,240,.9,n,.12,.2,.6),this.tone(r,`sine`,329.63,220,n,.08,.08,.7);break;case`bild`:this.swish(r,3800,3e3,.6,n,.002,.55,.035),this.swish(r,2600,2e3,.6,n+.075,.002,.42,.05),this.tone(r,`sine`,190,120,n,.002,.24,.05);break;case`ort`:for(let[e,t]of[659.25,880].entries())this.tone(r,`sine`,t,t,n+e*.13,.006,.12,.9),this.tone(r,`sine`,t*2,t*2,n+e*.13,.006,.035,.5);break;case`blatt`:this.swish(r,2600,3600,.8,n,.012,.2,.06);break;case`welt`:this.swish(r,600,4200,1,n,.25,.13,.5);for(let[e,t]of[440,554.37,659.25,880,1108.73].entries())this.tone(r,`sine`,t,t,n+e*.075,.006,.09,.55);break;case`schub`:this.swish(i,160,900,.7,n,.35,.1,.9),this.tone(i,`sine`,62,96,n,.25,.06,.8)}}ping(e=o3[Math.floor(Math.random()*o3.length)]){if(!this.drone)return;let t=this.ctx.currentTime;this.tone(this.drone.bus,`sine`,e,e,t,1.1,.16,5.5),this.tone(this.drone.bus,`sine`,e*2.001,e*2.001,t,1.6,.03,4)}setDrone(e){let t=this.ctx.currentTime;if(e<=0){let{drone:e}=this;if(!e)return;this.drone=null,e.bus.gain.setTargetAtTime(0,t,.5);for(let n of e.sources)n.stop(t+3)}else this.drone||=this.buildDrone(t),this.drone.bus.gain.setTargetAtTime(e*s3,t,.9)}get droning(){return this.drone!==null}buildDrone(e){let{ctx:t}=this,n=this.gain(0);n.connect(this.amb);let r=[];for(let[i,a,o]of a3){let s=t.createOscillator();s.frequency.value=i;let c=this.gain(a*.6),l=t.createOscillator();l.frequency.value=o,l.connect(this.gain(a*.4)).connect(c.gain),s.connect(c).connect(n),s.start(e),l.start(e),r.push(s,l)}let i=this.loop(this.brown,e);i.connect(this.filter(`lowpass`,160)).connect(this.gain(c3)).connect(n);let a=this.loop(this.white,e),o=this.filter(`bandpass`,2300,.8),s=t.createOscillator();return s.frequency.value=.043,s.connect(this.gain(1100)).connect(o.frequency),s.start(e),a.connect(o).connect(this.gain(l3)).connect(n),r.push(i,a,s),{bus:n,sources:r}}setWind(e){let t=this.ctx.currentTime;if(!this.wind){if(e.rauschen<.001)return;this.wind=this.buildWind(t)}let{dark:n,hiss:r,rumble:i}=this.wind;for(let r of n)r.frequency.setTargetAtTime(e.hoehe,t,d3);r.gain.setTargetAtTime(e.rauschen*f3,t,d3),i.gain.setTargetAtTime(e.rauschen*p3,t,d3)}stopWind(){let{wind:e}=this;if(!e)return;this.wind=null;let t=this.ctx.currentTime;for(let n of[e.hiss,e.rumble])n.gain.setTargetAtTime(0,t,.25);for(let n of e.sources)n.stop(t+1.6)}get windy(){return this.wind!==null}buildWind(e){let t=this.loop(this.white,e),n=[this.filter(`lowpass`,150,.5),this.filter(`lowpass`,150,.5)],r=this.gain(0);t.connect(this.filter(`highpass`,70)).connect(n[0]).connect(n[1]).connect(r).connect(this.fx);let i=this.loop(this.brown,e),a=this.gain(0);return i.connect(this.filter(`lowpass`,140)).connect(a).connect(this.fx),{sources:[t,i],dark:n,hiss:r,rumble:a}}},h3=40,g3=2500,_3=3e3,e6=.3,t6=class{onWake=()=>{};ctx=null;werk=null;levels={on:!0,effects:.7,ambience:.6};presence=0;ducked=!1;boost=!1;lastMotion=0;lastMoving=0;lastSchub=0;lastClick=0;hover=null;pings=null;resting=null;constructor(e){let t=()=>this.wake();addEventListener(`pointerdown`,t,{capture:!0,signal:e}),addEventListener(`pointerup`,t,{capture:!0,signal:e}),addEventListener(`keydown`,t,{capture:!0,signal:e}),document.addEventListener(`visibilitychange`,()=>this.apply(),{signal:e}),e.addEventListener(`abort`,()=>{this.pings!==null&&clearTimeout(this.pings),this.resting!==null&&clearTimeout(this.resting),this.ctx?.close(),this.ctx=null,this.werk=null})}get awake(){return this.werk!==null&&this.levels.on&&!document.hidden}wake(){if(!this.ctx&&this.levels.on&&(!navigator.userActivation||navigator.userActivation.hasBeenActive)){try{this.ctx=new AudioContext({latencyHint:`interactive`}),this.werk=new m3(this.ctx)}catch{this.ctx=null,this.werk=null;return}this.apply(),this.onWake()}}configure(e){let t=this.levels.on;this.levels={...e},e.on&&!t&&this.wake(),this.apply()}apply(){let{ctx:e,werk:t,levels:n}=this;if(!e||!t)return;let r=n.on&&!document.hidden,i=e.currentTime;this.resting!==null&&clearTimeout(this.resting),this.resting=null,r?(e.state===`suspended`&&e.resume(),t.master.gain.setTargetAtTime(1,i,.05)):(t.master.gain.setTargetAtTime(0,i,.04),this.resting=setTimeout(()=>{(!this.levels.on||document.hidden)&&e.suspend()},250)),t.fx.gain.setTargetAtTime(i3(n.effects),i,.05),t.amb.gain.setTargetAtTime(i3(n.ambience),i,.1);let a=r&&n.ambience>0?this.presence*(this.ducked?e6:1):0;t.setDrone(a),a>0&&!this.ducked&&this.schedulePing(),r||t.stopWind()}schedulePing(){this.pings===null&&(this.pings=setTimeout(()=>{this.pings=null,this.awake&&this.werk?.droning&&!this.ducked&&(this.werk.ping(),this.schedulePing())},7e3+Math.random()*9e3))}ambience(e){e!==this.presence&&(this.presence=e,this.apply())}duck(e){e!==this.ducked&&(this.ducked=e,this.apply())}play(e,t=0){this.awake&&this.werk.play(e,t)}motion(e,t,n){let{werk:r}=this;if(!r||!this.awake||(t&&!this.boost&&e>.15&&n-this.lastSchub>_3&&(this.lastSchub=n,r.play(`schub`)),this.boost=t,n-this.lastMotion<h3))return;this.lastMotion=n;let i=r3(e,t);if(i.rauschen>.01)this.lastMoving=n;else if(r.windy&&n-this.lastMoving>g3)return r.stopWind();r.setWind(i)}bindUi(e,t){e.addEventListener(`click`,e=>{let t=e.target instanceof Element?e.target.closest(`button, summary, label.schalter, input[type="checkbox"]`):null;!t||t instanceof HTMLButtonElement&&t.disabled||e.timeStamp-this.lastClick<60||(this.lastClick=e.timeStamp,this.play(`klick`))},{capture:!0,signal:t}),e.addEventListener(`pointerover`,e=>{let t=e.target instanceof Element?e.target.closest(`button, summary`):null;t!==this.hover&&(this.hover=t,t&&!(t instanceof HTMLButtonElement&&t.disabled)&&this.play(`tick`))},{signal:t})}},n6={moods:[{id:`schweben`,name:`Schweben`,beschreibung:`Ruhige Flächen ohne Eile`},{id:`weltraum`,name:`Weltraum`,beschreibung:`Weit, leer und funkelnd`},{id:`tiefe`,name:`Tiefe`,beschreibung:`Unter Wasser und immer weiter hinein`},{id:`traum`,name:`Traum`,beschreibung:`Bunt, verspielt und etwas schräg`},{id:`geheimnis`,name:`Geheimnis`,beschreibung:`Dunkler und rätselhafter`},{id:`unterwegs`,name:`Unterwegs`,beschreibung:`Mit Beat, für schnelle Flüge`}],tracks:[{file:`schweben-harmony-in-the-mists.mp3`,title:`Harmony in the Mists`,artist:`Tsorthan Grove`,mood:`schweben`,duration:168,license:`CC0 1.0`,source:`https://opengameart.org/content/harmony-in-the-mists`},{file:`schweben-another-august.mp3`,title:`Another August`,artist:`The Cynic Project`,mood:`schweben`,duration:207,license:`CC0 1.0`,source:`https://opengameart.org/content/another-august`},{file:`schweben-somnium.mp3`,title:`Somnium`,artist:`Adiutorium`,mood:`schweben`,duration:217,license:`CC0 1.0`,source:`https://opengameart.org/content/somnium`},{file:`schweben-daydream.mp3`,title:`Daydream`,artist:`Adiutorium`,mood:`schweben`,duration:266,license:`CC0 1.0`,source:`https://opengameart.org/content/daydream`},{file:`schweben-riverflow.mp3`,title:`Riverflow`,artist:`iamoneabe`,mood:`schweben`,duration:316,license:`CC0 1.0`,source:`https://opengameart.org/content/riverflow`},{file:`schweben-dreams-of-utopian-clouds.mp3`,title:`Dreams of Utopian Clouds`,artist:`Tsorthan Grove`,mood:`schweben`,duration:147,license:`CC0 1.0`,source:`https://opengameart.org/content/dreams-of-utopian-clouds`},{file:`weltraum-cosmic-navigation.mp3`,title:`Cosmic Navigation`,artist:`Synth-thetic`,mood:`weltraum`,duration:169,license:`CC0 1.0`,source:`https://opengameart.org/content/cosmic-navigation`},{file:`weltraum-alone-with-the-stars.mp3`,title:`Alone with the Stars`,artist:`Tsorthan Grove`,mood:`weltraum`,duration:71,license:`CC0 1.0`,source:`https://opengameart.org/content/alone-with-the-stars`},{file:`weltraum-pondering-the-cosmos.mp3`,title:`Pondering the Cosmos`,artist:`Ruskerdax`,mood:`weltraum`,duration:308,license:`CC0 1.0`,source:`https://opengameart.org/content/pondering-the-cosmos`},{file:`weltraum-spacelife-no-14.mp3`,title:`Spacelife No. 14`,artist:`yd`,mood:`weltraum`,duration:110,license:`CC0 1.0`,source:`https://opengameart.org/content/spacelife-14`},{file:`weltraum-observing-the-star.mp3`,title:`Observing the Star`,artist:`yd`,mood:`weltraum`,duration:134,license:`CC0 1.0`,source:`https://opengameart.org/content/another-space-background-track`},{file:`weltraum-sparkling-cosmic-dust.mp3`,title:`Sparkling Cosmic Dust`,artist:`Zane Little Music`,mood:`weltraum`,duration:84,license:`CC0 1.0`,source:`https://opengameart.org/content/sparkling-cosmic-dust`},{file:`tiefe-deep-dive.mp3`,title:`Deep Dive`,artist:`iamoneabe`,mood:`tiefe`,duration:179,license:`CC0 1.0`,source:`https://opengameart.org/content/deep-dive-0`},{file:`tiefe-iridescent-deep.mp3`,title:`Iridescent Deep`,artist:`Tsorthan Grove`,mood:`tiefe`,duration:167,license:`CC0 1.0`,source:`https://opengameart.org/content/iridescent-deep`},{file:`tiefe-underwater-theme-ii.mp3`,title:`Underwater Theme II`,artist:`Cleyton Kauffman`,mood:`tiefe`,duration:105,license:`CC0 1.0`,source:`https://opengameart.org/content/underwater-theme-ii`},{file:`tiefe-frozen-ocean-trip.mp3`,title:`Frozen Ocean Trip`,artist:`tricksntraps`,mood:`tiefe`,duration:553,license:`CC0 1.0`,source:`https://opengameart.org/content/free-surrealdream-music-pack`},{file:`traum-endless-moons.mp3`,title:`Endless Moons`,artist:`tricksntraps`,mood:`traum`,duration:331,license:`CC0 1.0`,source:`https://opengameart.org/content/free-surrealdream-music-pack`},{file:`traum-dreaming-of-leaves.mp3`,title:`Dreaming of Leaves`,artist:`tricksntraps`,mood:`traum`,duration:167,license:`CC0 1.0`,source:`https://opengameart.org/content/free-surrealdream-music-pack`},{file:`traum-strange-reality-warp.mp3`,title:`Strange Reality Warp`,artist:`tricksntraps`,mood:`traum`,duration:168,license:`CC0 1.0`,source:`https://opengameart.org/content/free-surrealdream-music-pack`},{file:`traum-un-coin-loin-du-monde.mp3`,title:`Un coin loin du monde`,artist:`Komiku (Loyalty Freak Music)`,mood:`traum`,duration:208,license:`CC0 1.0`,source:`https://opengameart.org/content/un-coin-loin-du-monde`},{file:`geheimnis-moongate.mp3`,title:`Moongate`,artist:`Tsorthan Grove`,mood:`geheimnis`,duration:167,license:`CC0 1.0`,source:`https://opengameart.org/content/moongate`},{file:`geheimnis-doubts.mp3`,title:`Doubts`,artist:`Tsorthan Grove`,mood:`geheimnis`,duration:118,license:`CC0 1.0`,source:`https://opengameart.org/content/doubts`},{file:`geheimnis-global-resonance.mp3`,title:`Global Resonance`,artist:`Eponasoft`,mood:`geheimnis`,duration:157,license:`CC0 1.0`,source:`https://opengameart.org/content/global-resonance`},{file:`geheimnis-sirens-in-darkness.mp3`,title:`Sirens in Darkness`,artist:`The Cynic Project`,mood:`geheimnis`,duration:229,license:`CC0 1.0`,source:`https://opengameart.org/content/sirens-in-darkness`},{file:`geheimnis-mystical-fungi-cave.mp3`,title:`Mystical Fungi Cave`,artist:`tricksntraps`,mood:`geheimnis`,duration:156,license:`CC0 1.0`,source:`https://opengameart.org/content/free-surrealdream-music-pack`},{file:`geheimnis-conscious-swamp.mp3`,title:`Conscious Swamp`,artist:`tricksntraps`,mood:`geheimnis`,duration:389,license:`CC0 1.0`,source:`https://opengameart.org/content/free-surrealdream-music-pack`},{file:`unterwegs-liquid-flame.mp3`,title:`Liquid Flame`,artist:`Of Far Different Nature`,mood:`unterwegs`,duration:221,license:`CC0 1.0`,source:`https://opengameart.org/content/liquid-flame`},{file:`unterwegs-midnight-drive.mp3`,title:`Midnight Drive`,artist:`congusbongus`,mood:`unterwegs`,duration:204,license:`CC0 1.0`,source:`https://opengameart.org/content/midnight-drive`},{file:`unterwegs-ganymede.mp3`,title:`Ganymede`,artist:`congusbongus`,mood:`unterwegs`,duration:183,license:`CC0 1.0`,source:`https://opengameart.org/content/ganymede`},{file:`unterwegs-space-city.mp3`,title:`Space City`,artist:`MintoDog`,mood:`unterwegs`,duration:117,license:`CC0 1.0`,source:`https://opengameart.org/content/space-city`},{file:`unterwegs-vintage-menu.mp3`,title:`Vintage Menu`,artist:`iamoneabe`,mood:`unterwegs`,duration:320,license:`CC0 1.0`,source:`https://opengameart.org/content/vintage-menu`},{file:`unterwegs-november-snow.mp3`,title:`November Snow`,artist:`The Cynic Project`,mood:`unterwegs`,duration:349,license:`CC0 1.0`,source:`https://opengameart.org/content/november-snow`}]},r6=n6.moods,i6=n6.tracks.map(e=>({id:e.file.replace(/\.[a-z0-9]+$/,``),titel:e.title,von:e.artist,stimmung:e.mood,datei:e.file,dauer:e.duration})),a6=e=>`./musik/${encodeURIComponent(e.datei)}`,o6=e=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e}"/></svg>`,s6={play:o6(`M8 5v14l11-7z`),pause:o6(`M6 5h4v14H6zM14 5h4v14h-4z`),next:o6(`M6 6l8.5 6L6 18zM16 6h2v12h-2z`),previous:o6(`M18 6l-8.5 6L18 18zM6 6h2v12H6z`),repeat:o6(`M7 7h10v3l4-4-4-4v3H5v6h2zM17 17H7v-3l-4 4 4 4v-3h12v-6h-2z`),list:o6(`M4 6h16v2H4zM4 11h16v2H4zM4 16h16v2H4z`),volume:o6(`M4 9v6h4l5 5V4L8 9zM15.5 8.2a4.6 4.6 0 010 7.6z`)},c6={alle:`Wiederholen: alle Stücke`,eins:`Wiederholen: dieses Stück`,aus:`Wiederholen: aus`};function l6(e,t,n,r=``){let i=q(`button`,(`rund `+r).trim());return i.innerHTML=e,i.setAttribute(`aria-label`,G(t)),i.title=G(t),i.onclick=n,i}var u6=class{root=q(`section`,`musik`);audio=new Audio;list;moods;general;on;title=q(`strong`);sub=q(`small`);now=q(`span`,``,`0:00`);length=q(`span`,``,`0:00`);seek=q(`input`);volume=q(`input`);playButton;repeatButton;listButton;panel=q(`div`,`musik-liste`);chips=q(`div`,`musik-stimmungen`);rows=q(`ol`);loaded=null;seeking=!1;seen=!1;stumbled=!1;fading=0;constructor(e,t,n,r){this.general=n,this.on=r,this.moods=t.filter(t=>e.some(e=>e.stimmung===t.id)),this.list=new g(e,{track:n.track,mood:n.mood,repeat:n.repeat});let{root:i,audio:a,seek:o,volume:s}=this;i.setAttribute(`aria-label`,G(`Musik`)),a.preload=`none`,this.listButton=l6(s6.list,`Alle Stücke`,()=>this.toggleList()),this.listButton.setAttribute(`aria-expanded`,`false`);let c=q(`div`,`musik-titel`);c.append(this.title,this.sub);let l=q(`div`,`musik-kopf`);l.append(c,this.listButton),o.type=`range`,o.min=`0`,o.max=`1000`,o.step=`1`,o.value=`0`,o.setAttribute(`aria-label`,G(`Stelle im Stück`)),o.oninput=()=>{this.seeking=!0,this.paintTime(o.valueAsNumber/1e3*this.duration)},o.onchange=()=>{this.seeking=!1,this.jump(o.valueAsNumber/1e3*this.duration)};let u=q(`div`,`musik-zeit`);u.append(this.now,o,this.length),this.repeatButton=l6(s6.repeat,``,()=>this.cycleRepeat(),`klein`),this.playButton=l6(s6.play,`Abspielen`,()=>this.toggle(),`haupt`),s.type=`range`,s.min=`0`,s.max=`1`,s.step=`0.01`,s.setAttribute(`aria-label`,G(`Lautstärke der Musik`)),s.oninput=()=>{n.music=s.valueAsNumber,this.sync(),r.changed()};let d=q(`label`,`musik-laut`);d.innerHTML=s6.volume,d.append(s);let f=q(`div`,`musik-knoepfe`);if(f.append(this.repeatButton,l6(s6.previous,`Voriges Stück`,()=>this.previous()),this.playButton,l6(s6.next,`Nächstes Stück`,()=>this.next()),d),this.panel.hidden=!0,this.panel.append(this.chips,this.rows),i.append(this.panel,l,u,f),e.length===0){i.classList.add(`leer`);for(let e of i.querySelectorAll(`button, input`))e.disabled=!0}a.addEventListener(`play`,()=>this.state(!0)),a.addEventListener(`play`,()=>this.fade()),a.addEventListener(`seeked`,()=>this.fade()),a.addEventListener(`pause`,()=>this.state(!1)),a.addEventListener(`playing`,()=>this.stumbled=!1),a.addEventListener(`ended`,()=>this.ended()),a.addEventListener(`timeupdate`,()=>{this.fade(),this.seen&&!this.seeking&&this.paintTime(a.currentTime)}),a.addEventListener(`durationchange`,()=>this.paintTime(a.currentTime)),a.addEventListener(`error`,()=>this.failed());let p=navigator.mediaSession;p&&e.length>0&&(p.setActionHandler(`play`,()=>this.play()),p.setActionHandler(`pause`,()=>this.pause()),p.setActionHandler(`nexttrack`,()=>this.next()),p.setActionHandler(`previoustrack`,()=>this.previous())),this.buildList(),this.sync(),this.paint()}set visible(e){this.seen=e,e&&this.paint()}get playing(){return!this.audio.paused}get duration(){let e=this.audio.duration;return this.loaded&&Number.isFinite(e)&&e>0?e:this.list.current?.dauer??0}sync(){let{general:e,audio:t,volume:n}=this;t.volume=i3(e.music)*m(t.currentTime,t.duration),t.muted=!e.sound,n.value=String(e.music),n.style.setProperty(`--teil`,`${e.music*100}%`)}fade(){let{audio:e}=this,t=m(e.currentTime,e.duration);e.volume=i3(this.general.music)*t;let n=t<1&&!e.paused;n&&!this.fading?this.fading=window.setInterval(()=>this.fade(),40):!n&&this.fading&&(window.clearInterval(this.fading),this.fading=0)}wake(){this.general.playing&&!this.playing&&this.play()}toggle(){this.playing?this.pause():this.play()}play(e=this.list.current){if(!e)return;let{audio:t,general:n}=this;this.loaded!==e&&(this.loaded=e,t.src=a6(e),this.announce(e)),n.playing=!0,n.track=e.id,this.on.changed(),this.paint(),t.play().catch(()=>{})}pause(){this.audio.pause(),this.general.playing=!1,this.on.changed()}next(){this.go(this.list.next())}previous(){let e=this.loaded?this.audio.currentTime:0,t=this.list.current,n=this.list.previous(e);if(n&&n===t&&this.loaded===n)return this.jump(0);this.go(n)}go(e){if(e){if(this.general.playing||this.playing)return this.play(e);this.general.track=e.id,this.on.changed(),this.paint()}}jump(e){let t=this.list.current;if(!t)return;let{audio:n}=this;this.loaded===t?n.currentTime=e:(this.loaded=t,n.src=a6(t),n.addEventListener(`loadedmetadata`,()=>n.currentTime=e,{once:!0}),n.load()),this.paintTime(e)}ended(){let e=this.list.next(!0);if(!e)return this.general.playing=!1,this.on.changed(),this.paint();e===this.loaded?(this.audio.currentTime=0,this.audio.play().catch(()=>{})):this.play(e)}failed(){let e=this.loaded;if(!e||!this.audio.error)return;this.on.failed(G(`„{titel}“ ließ sich nicht abspielen.`,{titel:e.titel})),this.loaded=null;let t=!this.stumbled&&this.general.playing&&this.list.queue.length>1;if(this.stumbled=!0,t)return this.play(this.list.next());this.general.playing=!1,this.on.changed(),this.paint()}cycleRepeat(){let{list:e}=this;e.repeat=d[(d.indexOf(e.repeat)+1)%d.length],this.general.repeat=e.repeat,this.on.changed(),this.paint()}setMood(e){let t=this.list.setMood(e);this.general.mood=this.list.mood,this.buildList(),t?this.go(this.list.current):this.on.changed(),this.paint()}toggleList(){let e=this.panel.hidden;this.panel.hidden=!e,this.listButton.setAttribute(`aria-expanded`,String(e)),e&&(this.rows.querySelector(`[aria-current="true"]`)?.scrollIntoView({block:`nearest`}),(this.root.nextElementSibling??this.root).scrollIntoView({block:`end`}))}moodName(e){return G(this.moods.find(t=>t.id===e)?.name??``)}announce(e){let t=navigator.mediaSession;t&&typeof MediaMetadata==`function`&&(t.metadata=new MediaMetadata({title:e.titel,artist:e.von,album:`Mandelnaut`}))}state(e){this.on.playing(e),this.paint()}buildList(){let{list:e}=this,t=(t,n,r=``)=>{let i=q(`button`,`musik-stimmung`,n);return r&&(i.title=G(r)),i.setAttribute(`aria-pressed`,String(e.mood===t)),i.onclick=()=>this.setMood(t),i};this.chips.replaceChildren(t(``,`Alle`),...this.moods.map(e=>t(e.id,e.name,e.beschreibung))),this.chips.hidden=this.moods.length<2,this.rows.replaceChildren(...e.queue.map(t=>{let n=q(`li`),r=q(`button`,`musik-stueck`),i=q(`span`);return i.append(q(`strong`,``,t.titel),q(`small`,``,[t.von,e.mood?``:this.moodName(t.stimmung)].filter(Boolean).join(` · `))),r.append(i,q(`span`,`musik-dauer`,h(t.dauer))),r.dataset.id=t.id,r.onclick=()=>{let n=e.select(t.id);n&&this.play(n)},n.append(r),n}))}paintTime(e){let{duration:t}=this;this.now.textContent=h(e),this.length.textContent=h(t),this.seeking||(this.seek.value=String(t>0?Math.round(e/t*1e3):0)),this.seek.style.setProperty(`--teil`,`${t>0?Math.min(100,e/t*100):0}%`)}paint(){let{list:e}=this,t=e.current;this.title.textContent=t?t.titel:G(`Noch keine Musik`),this.sub.textContent=t?[this.moodName(t.stimmung),t.von].filter(Boolean).join(` · `):G(`In dieser Fassung sind keine Stücke hinterlegt.`);let n=this.playing;this.playButton.innerHTML=n?s6.pause:s6.play;let r=G(n?`Anhalten`:`Abspielen`);this.playButton.setAttribute(`aria-label`,G(r)),this.playButton.title=r;let{repeatButton:i}=this;i.dataset.art=e.repeat,i.setAttribute(`aria-label`,G(c6[e.repeat])),i.title=G(c6[e.repeat]);for(let e of this.rows.querySelectorAll(`.musik-stueck`))e.setAttribute(`aria-current`,String(e.dataset.id===t?.id));this.paintTime(this.loaded===t&&t?this.audio.currentTime:0)}},d6=class{root=q(`section`,`orte`);grid=q(`div`,`ortsliste`);empty=q(`p`,`leer`,`Noch keine Lieblingsorte. Im Flug und im Tiefenzoom merkt die Taste O den Ort, an dem du gerade bist.`);count=q(`p`,`anzahl`);back=q(`button`,`weiter`,`Zurück`);on;known=()=>!0;constructor(e,t){this.on=t,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-label`,G(`Lieblingsorte`)),this.back.onclick=t.close;let n=q(`header`);n.append(q(`h2`,``,`Lieblingsorte`),this.back),this.grid.setAttribute(`role`,`group`),this.grid.setAttribute(`aria-label`,G(`Gemerkte Orte`)),this.root.append(n,this.empty,this.grid,this.count),this.root.hidden=!0,this.root.addEventListener(`keydown`,e=>this.key(e)),e.append(this.root)}get open(){return!this.root.hidden}show(e,t){this.known=t,this.root.hidden=!1,this.busy(!1),this.fill(e),(this.cards()[0]??this.back).focus({preventScroll:!0})}update(e,t){this.fill(e);let n=this.cards();(n[Math.min(t,n.length-1)]??this.back).focus({preventScroll:!0})}hide(){this.root.hidden=!0}busy(e){this.root.toggleAttribute(`aria-busy`,e),this.root.inert=e}cards(){return[...this.grid.querySelectorAll(`.karte`)]}fill(e){this.empty.hidden=e.length>0,this.count.hidden=e.length===0,this.count.textContent=G(`{n} von {max} Plätzen belegt. Ist die Liste voll, macht der älteste nicht angeheftete Ort Platz.`,{n:e.length,max:48}),this.grid.replaceChildren(...e.map((e,t)=>this.card(e,t)))}card(e,t){let{on:n}=this,r=this.known(e.world),i=q(`article`,r?`ort`:`ort fehlt`),a=q(`button`,`karte`);if(e.thumb){let t=q(`img`);t.alt=``,t.src=e.thumb,a.append(t)}let o=q(`span`,``,e.name);o.append(q(`small`,``,r?function(e){let t=new Date(e.time).toLocaleDateString(ah,{day:`numeric`,month:`short`,year:`numeric`});return e.depth>=.17?`${fh(e.depth)} · ${t}`:t}(e):`Diese Welt gibt es nicht mehr`)),a.append(o),a.disabled=!r,a.onclick=()=>n.open(e);let s=q(`button`,``,e.pinned?`Angeheftet`:`Anheften`);s.setAttribute(`aria-pressed`,String(e.pinned)),s.title=G(`Angeheftete Orte fallen nie von selbst aus der Liste.`),s.onclick=()=>n.pin(e,!e.pinned);let c=q(`button`,`loeschen`,`Löschen`),l=0,u=()=>{clearTimeout(l),c.textContent=G(`Löschen`),c.classList.remove(`scharf`)};c.onclick=()=>{if(c.classList.contains(`scharf`))return n.remove(e);c.textContent=G(`Wirklich löschen?`),c.classList.add(`scharf`),l=window.setTimeout(u,4e3)},c.onblur=u;let d=q(`div`,`ortsknoepfe`);return d.append(s,c),i.append(a,d),i.dataset.index=String(t),i}key(e){if(e.key===`Escape`){e.preventDefault(),e.stopPropagation(),this.on.close();return}let t=this.cards(),n=t.indexOf(document.activeElement);if(n<0)return;if(e.key===`Delete`){e.preventDefault();let r=t[n].parentElement.querySelector(`.loeschen`);r.focus({preventScroll:!0}),r.click();return}let r=Math.max(1,t.filter(e=>e.offsetTop===t[0].offsetTop).length),i={ArrowRight:1,ArrowLeft:-1,ArrowDown:r,ArrowUp:-r}[e.key];if(!i)return;e.preventDefault();let a=n+i;a>=0&&a<t.length&&t[a].focus()}},f6={julia:{mitte:[-.6,0],halb:1.3},newton:{mitte:[.25,0],halb:2.1}},p6=2e3,m6=160,h6=[9,7,24],g6=[[255,196,110],[150,110,255],[70,200,200]];function _6(e,t,n){let r=0,i=0;for(let a=0;a<n;a++){let n=r*r,o=i*i;if(n+o>64){let e=Math.min(1,Math.log1p(Math.max(a-Math.log2(Math.log2(n+o)/2),0))/Math.log1p(60));return[38+217*e**1.5,26+170*e**2,84+40*Math.sin(e*Math.PI)]}i=2*r*i+t,r=n-o+e}return h6}function eb(e,t){let n=0,r=0,i=e-1;for(let a=0;a<60;a++){let o=n*n-r*r,s=2*n*r,c=o*n-s*r+i*n-t*r-e,l=o*r+s*n+i*r+t*n-t,u=3*o+i,d=3*s+t,f=u*u+d*d||1e-30,p=(c*u+l*d)/f,m=(l*u-c*d)/f;if(n-=p,r-=m,p*p+m*m<1e-12*(1+n*n+r*r)){let e=(n-1)**2+r*r<1e-6?0:r>0||r===0&&n>-.5?1:2,t=.25+.75/(1+a*.14);return g6[e].map(e=>e*t)}}return h6}function tb(e,t,n,r=f6[e]){let i=new Uint8ClampedArray(t*n*4),a=e===`newton`?eb:_6,o=m6+60*Math.log2(f6[e].halb/r.halb);for(let s=0;s<n;s++)for(let c=0;c<t;c++){let[l,u]=nb(e,(c+.5)/t,(s+.5)/n,t/n,r);i.set([...a(l,u,o),255],(s*t+c)*4)}return i}function nb(e,t,n,r,i=f6[e]){let{mitte:a,halb:o}=i;return[a[0]+(2*t-1)*o*r,a[1]+(1-2*n)*o]}function rb(e,[t,n],r,i=f6[e]){let{mitte:a,halb:o}=i;return[((t-a[0])/(o*r)+1)/2,(1-(n-a[1])/o)/2]}var ib=360,ab=250,ob=ib/ab,sb={julia:{titel:`Julia-Menge wählen`,text:`Diese Karte ist die Mandelbrot-Menge. Zu jedem Punkt auf ihr gehört eine eigene Julia-Menge. Zieh den Punkt: Am Rand sind sie am schönsten. Das Mausrad vergrößert die Karte.`,wert:`c`,wahl:tl},newton:{titel:`Gleichung wählen`,text:`Jeder Punkt dieser Karte ist eine andere Gleichung, die Farbe zeigt, welche Lösung die Suche von 0 aus findet. In den schwarzen Flecken findet sie keine. Spannend ist es am Rand, das Mausrad vergrößert die Karte.`,wert:`a`,wahl:nl}},cb=([e,t],n)=>{let r=e=>K(Math.abs(e),{minimumFractionDigits:n,maximumFractionDigits:n});return`${e<0?`−`:``}${r(e)} ${t<0?`−`:`+`} ${r(t)}i`},lb=class{root=q(`details`);head=q(`summary`);text=q(`p`,`seite-text`);field=q(`div`,`karte-wahl`);canvas=q(`canvas`);dot=q(`i`);value=q(`p`,`karte-wert`);chips=q(`div`,`seite-reihe`);art=null;view=f6.julia;drawn=null;drawing=!1;at=[0,0];change;constructor(e){this.change=e;let{root:t,field:n,canvas:r}=this;t.name=`seite`,r.width=ib,r.height=ab,n.append(r,this.dot),n.tabIndex=0,n.setAttribute(`role`,`application`),t.append(this.head,this.text,n,this.value,this.chips),t.addEventListener(`toggle`,()=>this.draw());let i=e=>{let t=n.getBoundingClientRect(),r=e=>Math.min(Math.max(e,0),1);return[r((e.clientX-t.left)/t.width),r((e.clientY-t.top)/t.height)]},a=e=>this.move(nb(this.art,...i(e),ob,this.view));n.addEventListener(`wheel`,e=>{if(e.ctrlKey||e.deltaY>0&&this.zoomed===1)return;e.preventDefault();let t=e.deltaMode===1?e.deltaY/3:e.deltaY/100;this.view=function(e,t,n,r,i,a){let o=f6[e],s=Math.min(Math.max(t.halb/n,o.halb/p6),o.halb);if(s===o.halb)return o;let[c,l]=nb(e,r,i,a,t),u=(e,t,n)=>Math.min(Math.max(e,t-n),t+n);return{mitte:[u(c-(2*r-1)*s*a,o.mitte[0],(o.halb-s)*a),u(l-(1-2*i)*s,o.mitte[1],o.halb-s)],halb:s}}(this.art,this.view,1.35**-Math.min(Math.max(t,-3),3),...i(e),ob),this.place(this.at),this.draw()},{passive:!1}),n.addEventListener(`pointerdown`,e=>{e.button===0&&(n.setPointerCapture(e.pointerId),a(e))}),n.addEventListener(`pointermove`,e=>n.hasPointerCapture(e.pointerId)&&a(e)),n.addEventListener(`keydown`,e=>{let t={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(!t)return;e.preventDefault();let n=(e.shiftKey?.001:.01)/this.zoomed;this.jump([this.at[0]+t[0]*n,this.at[1]+t[1]*n])})}use(e,t){let n=sb[e];this.root.hidden=!n,n&&(this.art!==e&&(this.art=e,this.view=f6[e],this.head.textContent=G(n.titel),this.text.textContent=G(n.text),this.field.setAttribute(`aria-label`,G(n.titel)),this.chips.replaceChildren(...n.wahl.map(({name:e,c:t})=>{let n=q(`button`,`taste`,e);return n.onclick=()=>this.jump(t),n})),this.draw()),this.show(t),this.place(t))}get zoomed(){return f6[this.art].halb/this.view.halb}show(e){this.zoomed===1||rb(this.art,e,ob,this.view).every(e=>e>=0&&e<=1)||(this.view=f6[this.art],this.draw())}jump(e){this.show(e),this.move(e)}move(e){this.place(e),this.change(e)}place(e){this.at=e;let[t,n]=rb(this.art,e,ob,this.view);this.dot.style.left=`${Math.min(Math.max(t,0),1)*100}%`,this.dot.style.top=`${Math.min(Math.max(n,0),1)*100}%`,this.value.textContent=`${sb[this.art].wert} = ${cb(e,3+Math.ceil(Math.log10(this.zoomed)))}`}draw(){this.drawing||(this.drawing=!0,requestAnimationFrame(()=>{this.drawing=!1,this.root.open&&this.art!==null&&this.drawn!==this.view&&(this.drawn=this.view,this.canvas.getContext(`2d`)?.putImageData(new ImageData(tb(this.art,ib,ab,this.view),ib,ab),0,0))}))}};function Z(e,t,n,r=``){let i=q(`button`,(`taste `+r).trim(),e);return t&&i.append(q(`kbd`,``,t)),i.onclick=n,i}function ub(e,t,n){let r=Z(e,t,n,`lampe`);return{button:r,set:e=>r.setAttribute(`aria-pressed`,String(e))}}var db=class{slot=q(`div`,`seite-wiese`);root=q(`aside`,`seite zu`);title=q(`h2`);go=Z(`Weiter`,`Esc`,()=>this.on.resume(),`gross`);spotsHead=q(`summary`);spotsGrid=q(`div`,`seite-raster`);spotsEmpty=q(`p`,`seite-text`,`Noch keine Lieblingsorte. „Ort merken“ legt den ersten an.`);worldCards=[];neulandName=q(`small`);look=q(`details`);zoomLook=q(`details`);places=q(`details`);placesGrid=q(`div`,`seite-raster orte-zoom`);placesOf=null;map;tempo;picture;photo;syncs=[];on;constructor(e,t,n,r,i){this.on=i;let{root:a}=this;a.setAttribute(`aria-label`,G(`Menü`)),a.inert=!0,this.map=new lb(e=>i.parameter(e));let o=q(`header`);o.append(q(`small`,``,`Mandelnaut`),this.title);let s=q(`div`,`seite-reihe`);this.picture=Z(`Bild speichern`,`B`,i.picture),this.photo=Z(`Fotomodus`,`P`,i.photo),this.photo.title=G(`Bild in Ruhe einstellen und speichern. B speichert es im Flug sofort.`),s.append(this.picture,this.photo,Z(`Ort merken`,`O`,i.remember));let l=e=>()=>{n[e]=!n[e],i.general()},u=ub(`Tourguide`,`G`,l(`guide`));u.button.title=G(`Erzählt im Bild, was das hier ist, welche Formel dahintersteckt und wer sie gefunden hat`);let d=ub(`Zahlen für Nerds`,`I`,l(`numbers`));d.button.title=G(`Zeigt im Bild, was gerade gerechnet wird`),s.append(u.button,d.button);let f=cv(`Tempo`,`Tempo`,{min:Math.log(_i),max:Math.log(ea),step:`any`},e=>ov(eo(Math.exp(e))/gi),e=>{n.speed=eo(Math.exp(e)),i.general()});f.row.addEventListener(`keydown`,e=>{let t=e.code===`ArrowRight`||e.code===`ArrowUp`?1:e.code===`ArrowLeft`||e.code===`ArrowDown`?-1:0;t!==0&&(e.preventDefault(),n.speed=((e,t)=>c(to(_a(e),ua,t),ha,ga)/100*gi)(n.speed,t),f.set(Math.log(n.speed)),i.general())}),this.tempo=f.row,this.tempo.classList.add(`seite-tempo`),this.tempo.title=G(`Im Flug auch mit dem Mausrad`),this.syncs.push(()=>{u.set(n.guide),d.set(n.numbers),f.set(Math.log(n.speed))});let p=q(`footer`);p.append(Z(`Vollbild`,`F`,i.fullscreen),Z(`Hauptmenü`,`M`,i.menu));let m=Z(`Steuerung`,``,i.controls,`seite-steuerung`);m.title=G(`Alle Tasten auf einer Tastatur`),a.append(o,this.go,s,this.tempo,this.spotsSection(),this.worldSection(t),this.placesSection(),this.map.root,this.lookSection(),this.zoomSection(),this.soundSection(n),this.optionSection(n),m,r,p),e.append(a)}section(e,...t){let n=q(`details`);return n.name=`seite`,n.append(typeof e==`string`?q(`summary`,``,e):e,...t),n}spotsSection(){let e=Z(`Anheften und löschen …`,``,()=>this.on.spots(),`seite-leise`);return this.section(this.spotsHead,this.spotsEmpty,this.spotsGrid,e)}card(e,...t){let n=q(`button`,`karte`);if(e){let t=q(`img`);t.alt=``,t.src=e,t.loading=`lazy`,n.append(t)}let r=q(`span`);return r.append(...t.map(e=>typeof e==`string`?G(e):e)),n.append(r),n}worldSection(e){let t=q(`div`,`seite-raster`),n=q(`div`,`seite-raster`),r=(e,t,n,r,...i)=>{let a=this.card(h4[`./vorschau/${n}.jpg`]??``,...i);a.onclick=()=>this.on.travel(r),this.worldCards.push({id:t,button:a}),e.append(a)};for(let n of e)r(t,n.id,n.id,n,n.name);r(t,`neuland`,`neuland`,`neuland`,`Neuland`,this.neulandName);for(let e of rl)r(n,al(e.id),e.id===`mandelbrot`?`tiefenzoom`:e.id,e.id,e.name);return this.section(`Welt wechseln`,q(`p`,`seite-text`,`Zum Durchfliegen, jede beginnt an ihrem Startpunkt:`),t,q(`p`,`seite-text`,`Flach, zum Hineinzoomen:`),n)}lookSection(){let{look:e}=this;return e.name=`seite`,e.append(q(`summary`,``,`Farben, Effekte und Form`),this.slot),e}zoomSection(){let{zoomLook:e}=this;e.name=`seite`;let t=q(`div`,`seite-reihe`);for(let[e,n,r]of[[`Palette wechseln`,`KeyP`,`P`],[`Licht`,`KeyH`,`H`],[`Fäden`,`KeyK`,`K`]])t.append(Z(e,r,()=>this.on.zoomKey(n)));return e.append(q(`summary`,``,`Farben`),t),e}fillPlaces(e){if(this.placesOf===e)return;this.placesOf=e;let t=il(e).orte.map((t,n)=>{let r=t.zustand.zoom*Math.LOG10E*Math.LN2,i=this.card(h4[`./vorschau/zoom-${e===`mandelbrot`?``:e+`-`}${n+1}.jpg`]??``,t.name,q(`small`,``,fh(r)));return i.append(q(`kbd`,``,String(n+1))),i.title=G(`{ort}, Taste {n}`,{ort:G(t.name),n:n+1}),i.onclick=()=>this.on.zoomPlace(n),i});this.placesGrid.replaceChildren(...t)}placesSection(){let{places:e}=this;return e.name=`seite`,e.append(q(`summary`,``,`Orte in der Tiefe`),q(`p`,`seite-text`,`Ein Klick springt hin. Von dort zoomst du mit dem Mausrad weiter. Im Bild tun es auch die Tasten 1 bis 9.`),this.placesGrid),e}optionSection(e){let t=()=>this.on.general(),n=cv(`Maus`,`Mausempfindlichkeit`,{min:.3,max:2.5,step:.01},ov,n=>{e.sensitivity=n,t()}),r=lv(`Vergrößerung unten anzeigen`,n=>{e.depth=n,t()}),i=lv(`Hinweis „Esc · Menü“ oben links`,n=>{e.corner=n,t()}),a=lv(`Weniger Bewegung`,n=>{e.calm=n,t()});return this.syncs.push(()=>{n.set(e.sensitivity),r.set(e.depth),i.set(e.corner),a.set(this.on.calm())}),this.section(`Optionen`,n.row,r.label,i.label,a.label)}soundSection(e){let t=lv(`Ton`,t=>{e.sound=t,this.on.general()});t.label.append(q(`kbd`,``,`U`));let n=(t,n)=>cv(t,G(`Lautstärke: {name}`,{name:G(t)}),{min:0,max:1,step:.01},ov,t=>{e[n]=t,this.on.general()}),r=n(`Töne und Fahrtwind`,`effects`),i=n(`Raumstimmung`,`ambience`);this.syncs.push(()=>{t.set(e.sound),r.set(e.effects),i.set(e.ambience),r.enable(e.sound),i.enable(e.sound)});let a=q(`p`,`seite-text`,`Alle Klänge erzeugt die App selbst. Wie laut die Musik ist, stellst du unten am Player ein. Komma und Punkt wechseln das Stück.`);return this.section(`Ton`,t.label,r.row,i.row,a)}setWorld(e,t){this.neulandName.textContent=G(`{name} · Welt {n}`,{name:e,n:K(t)})}setTitle(e){this.title.textContent=G(e)}setSpots(e,t){this.spotsHead.textContent=G(`Lieblingsorte`)+(e.length>0?` (${e.length})`:``),this.spotsEmpty.hidden=e.length>0,this.spotsGrid.replaceChildren(...e.map(e=>{let n=e.depth>=.17?fh(e.depth):G(`am Start`),r=this.card(e.thumb,e.name,q(`small`,``,n));return r.disabled=!t(e.world),r.onclick=()=>this.on.spot(e),r}))}get open(){return!this.root.classList.contains(`zu`)}show(e){let{root:t}=this;this.setTitle(e.title),this.setSpots(e.spots,e.known);for(let t of this.worldCards)t.button.setAttribute(`aria-current`,String(t.id===e.current));let n=e.zoom!==null;this.look.hidden=n,this.zoomLook.hidden=!n,this.places.hidden=!n,this.map.root.hidden=!0,e.zoom&&(this.fillPlaces(e.zoom.art),this.map.use(e.zoom.art,e.zoom.parameter)),n&&!this.open&&!this.root.querySelector(`details[open]:not([hidden])`)&&(this.places.open=!0),this.tempo.hidden=this.photo.hidden=n,this.picture.hidden=!n,this.sync(),this.busy(!1),this.open||(t.classList.remove(`zu`),t.inert=!1,t.parentElement?.classList.add(`mit-seite`),this.go.focus({preventScroll:!0}))}sync(){for(let e of this.syncs)e()}hide(){let{root:e}=this;this.open&&(e.classList.add(`zu`),e.inert=!0,e.parentElement?.classList.remove(`mit-seite`))}busy(e){this.root.toggleAttribute(`aria-busy`,e),this.go.disabled=e,this.go.firstChild.textContent=G(e?`Einen Moment …`:`Weiter`);for(let t of this.root.querySelectorAll(`.karte`))t.classList.toggle(`wartet`,e)}},fb={Escape:[`Menü`,`app`],KeyB:[`Bild speichern`,`app`],KeyO:[`Ort merken`,`app`],KeyG:[`Tourguide`,`app`],KeyJ:[`nächste Seite`,`app`],KeyI:[`Zahlen für Nerds`,`app`],KeyU:[`Ton an, aus`,`app`],KeyF:[`Vollbild`,`app`],KeyL:[`Leistung`,`app`],KeyM:[`Haupt­menü`,`app`],Comma:[`voriges Stück`,`app`],Period:[`nächstes Stück`,`app`]},pb={...fb,KeyW:[`vor`,`flug`],KeyA:[`links`,`flug`],KeyS:[`zurück`,`flug`],KeyD:[`rechts`,`flug`],Space:[`hoch`,`flug`],KeyC:[`runter`,`flug`],KeyQ:[`rollen`,`flug`],KeyE:[`rollen`,`flug`],ShiftLeft:[`Boost`,`flug`],KeyT:[`treiben lassen`,`welt`],KeyX:[`Überrasch mich`,`welt`],KeyV:[`Ich-Sicht`,`welt`],KeyR:[`zum Start`,`welt`],KeyP:[`Fotomodus`,`app`],KeyN:[`neue Welt, in Neuland`,`welt`]},mb={...fb,KeyW:[`hinein`,`flug`],KeyS:[`heraus`,`flug`],KeyA:[`links`,`flug`],KeyD:[`rechts`,`flug`],KeyQ:[`drehen`,`flug`],KeyE:[`drehen`,`flug`],Space:[`Dauerfahrt`,`flug`],ShiftLeft:[`schneller`,`flug`],...Object.fromEntries(Array.from({length:9},(e,t)=>[`Digit${t+1}`,[`Ort`,`welt`]])),KeyP:[`Palette`,`welt`],KeyH:[`Licht`,`welt`],KeyK:[`Fäden`,`welt`],KeyR:[`zum Anfang`,`welt`]},hb={flug:[[`Bewegen`,`umsehen`],[`Mausrad`,`Tempo`]],zoom:[[`Mausrad`,`zoomen`],[`Ziehen`,`verschieben`]]},gb=[[[`Escape`,`Esc`,1.2],...Array.from({length:10},(e,t)=>[`Digit${(t+1)%10}`,String((t+1)%10)]),[``,``,.8]],[[`Tab`,`Tab`,1.5],[`KeyQ`,`Q`],[`KeyW`,`W`],[`KeyE`,`E`],[`KeyR`,`R`],[`KeyT`,`T`],[`KeyY`,`Z`],[`KeyU`,`U`],[`KeyI`,`I`],[`KeyO`,`O`],[`KeyP`,`P`],[``,``,.5]],[[`CapsLock`,`⇪`,1.75],[`KeyA`,`A`],[`KeyS`,`S`],[`KeyD`,`D`],[`KeyF`,`F`],[`KeyG`,`G`],[`KeyH`,`H`],[`KeyJ`,`J`],[`KeyK`,`K`],[`KeyL`,`L`],[``,``,1.25]],[[`ShiftLeft`,`Shift`,2.25],[`KeyZ`,`Y`],[`KeyX`,`X`],[`KeyC`,`C`],[`KeyV`,`V`],[`KeyB`,`B`],[`KeyN`,`N`],[`KeyM`,`M`],[`Comma`,`,`],[`Period`,`.`],[``,``,.75]],[[`ControlLeft`,`Strg`,1.5],[``,``,1.5],[`Space`,`Leertaste`,6],[``,``,3]]],_b={KeyY:`Y`,KeyZ:`Z`},e8=class{root=q(`section`,`tastatur`);board=q(`div`,`tasten`);mouse=q(`div`,`maus`);title=q(`h2`);close=q(`button`,`weiter`,`Schließen`);before=null;constructor(e){let{root:t}=this;t.hidden=!0,t.setAttribute(`role`,`dialog`),t.setAttribute(`aria-modal`,`true`),t.setAttribute(`aria-label`,G(`Steuerung`));let n=q(`header`);this.close.append(q(`kbd`,``,`Esc`)),this.close.onclick=()=>this.hide(),n.append(this.title,this.close);let r=q(`p`,`tasten-gruppen`);for(let[e,t]of[[`flug`,`Bewegen`],[`welt`,`Welt`],[`app`,`Menü und Anzeigen`]]){let n=q(`span`,``,t);n.dataset.art=e,r.append(n)}let i=q(`div`,`tastatur-bild`);i.append(this.board,this.mouse);let a=q(`div`,`tastatur-blatt`);a.append(n,i,r),t.append(a),t.onclick=e=>e.target===t&&this.hide(),e.append(t)}get open(){return!this.root.hidden}show(e){let t=e?mb:pb;this.title.textContent=G(e?`Steuerung im Tiefenzoom`:`Steuerung im Flug`),this.board.replaceChildren(...gb.map(e=>{let n=q(`div`,`tasten-reihe`);for(let[r,i,a=1]of e){let e=t[r],o=q(`div`,e?`tastenkappe`:`tastenkappe frei`);o.style.flexGrow=String(a),o.append(q(`b`,``,th===`en`?_b[r]??i:i)),e?(o.dataset.art=e[1],o.append(q(`span`,``,e[0]))):o.setAttribute(`aria-hidden`,`true`),n.append(o)}return n}));let n=q(`dl`);for(let[t,r]of hb[e?`zoom`:`flug`])n.append(q(`dt`,``,t),q(`dd`,``,r));let r=q(`div`,`maus-form`);r.append(q(`i`)),this.mouse.replaceChildren(r,n),e&&this.mouse.append(q(`p`,``,`Die Pfeiltasten verschieben auch.`)),this.before=document.activeElement,this.root.hidden=!1,this.close.focus({preventScroll:!0})}hide(){this.open&&(this.root.hidden=!0,this.before instanceof HTMLElement&&this.before.focus({preventScroll:!0}))}},t8=()=>({x:-(3n<<126n),y:0n,bits:128,zoom:.45,angle:0}),n8=e=>Math.max(128,Math.ceil((e+96)/64)*64);function r8(e){let t=n8(e.zoom);(t>e.bits||e.bits>t+256)&&(e.x=V(e.x,e.bits,t),e.y=V(e.y,e.bits,t),e.bits=t)}var i8=(e,t)=>Math.log2(4/t)-e;function a8(e,t,n,r){let i=Math.floor(e),a=2**(e-i),o=Math.cos(t),s=Math.sin(t);return ic(a*(o*n+s*r),a*(s*n-o*r),i)}function o8(e,t,n,r,i,a){let o=Math.max(n,a);return cc(V(e,n,o)-V(r,a,o),V(t,n,o)-V(i,a,o),o)}function s8(e,t){e.x+=B(t.x,t.e,e.bits),e.y+=B(t.y,t.e,e.bits)}function c8(e,t,n,r,i){if(t===0)return;let a=i8(e.zoom,i);e.zoom+=t,r8(e);let o=-Math.expm1(-t*Math.LN2);s8(e,a8(a,e.angle,n*o,r*o))}function l8(e,t,n,r){(t!==0||n!==0)&&s8(e,a8(i8(e.zoom,r),e.angle,t,n))}function u8(e,t,n,r,i){if(t===0)return;let a=i8(e.zoom,i),o=a8(a,e.angle,n,r);e.angle=d8(e.angle+t);let s=a8(a,e.angle,n,r);s8(e,o),s8(e,{x:-s.x,y:-s.y,e:s.e})}var d8=e=>e-2*Math.PI*Math.round(e/(2*Math.PI)),f8={zoom:0,wheel:0,panX:0,panY:0,dragX:0,dragY:0,dragging:!1,turn:0,cursor:null,boost:!1,reset:!1},p8=1.1,m8=.42,h8=.55,g8=.9,_8=.16,ex=.13,tx=(e,t,n,r)=>t*r+(e-t)*n*-Math.expm1(-r/n),nx=class{vz=0;vx=0;vy=0;vr=0;tz=0;tx=0;ty=0;tr=0;dragging=!1;focus=[0,0];get moving(){return this.dragging||this.tz!==0||this.tx!==0||this.ty!==0||this.tr!==0||this.vz!==0||this.vx!==0||this.vy!==0||this.vr!==0}stop(){this.vz=this.vx=this.vy=this.vr=0,this.tz=this.tx=this.ty=this.tr=0,this.dragging=!1}step(e,t,n,r,i,a,o){let s=t.boost?3:1;if(t.cursor&&(this.focus=[t.cursor[0]-r/2,t.cursor[1]-i/2]),this.tz=t.zoom*p8*s,this.tx=t.panX*h8*s,this.ty=t.panY*h8*s,this.tr=t.turn*g8,this.vz+=t.wheel*m8*s/_8,n<=0)return;let c=-Math.expm1(-n/_8),l=-Math.expm1(-n/ex);if(this.vz+=(this.tz-this.vz)*c,this.vr+=(this.tr-this.vr)*l,this.vz=Math.max(Math.min(this.vz,a,(o-e.zoom)*3),(-2-e.zoom)*3),this.dragging=t.dragging,t.dragging){l8(e,-t.dragX,-t.dragY,i);let r=-Math.expm1(-n/.05);this.vx+=(-t.dragX/n/i-this.vx)*r,this.vy+=(-t.dragY/n/i-this.vy)*r}else this.vx+=(this.tx-this.vx)*l,this.vy+=(this.ty-this.vy)*l,l8(e,this.vx*n*i,this.vy*n*i,i);c8(e,this.vz*n,this.focus[0],this.focus[1],i),u8(e,this.vr*n,this.focus[0],this.focus[1],i),this.tz===0&&Math.abs(this.vz)<.004&&(this.vz=0),this.tr===0&&Math.abs(this.vr)<.002&&(this.vr=0),!t.dragging&&this.tx===0&&this.ty===0&&Math.hypot(this.vx,this.vy)<6e-4&&(this.vx=this.vy=0)}predict(e,t,n,r,i){let a=(e=>({...e}))(e);if(t<=0||!this.moving)return a;let o=tx(this.vz,this.tz,_8,t);o=Math.max(Math.min(o,r*t,i-e.zoom),-2-e.zoom);let s=this.dragging?.08:ex,c=this.dragging?this.vx*Math.min(t,s):tx(this.vx,this.tx,ex,t),l=this.dragging?this.vy*Math.min(t,s):tx(this.vy,this.ty,ex,t);return l8(a,c*n,l*n,n),c8(a,o,this.focus[0],this.focus[1],n),u8(a,tx(this.vr,this.tr,ex,t),this.focus[0],this.focus[1],n),a}},Q={density:[.2,3,1],offset:[0,1,0],brightness:[.4,2,1],saturation:[0,2,1.1],wander:[0,6,0],relief:[0,1,.35],edge:[0,4,1]},rx=(e=N[0].id)=>({palette:e,density:Q.density[2],offset:Q.offset[2],brightness:Q.brightness[2],saturation:Q.saturation[2],wander:Q.wander[2],relief:Q.relief[2],edge:Q.edge[2]}),ix=.035,ax=3,ox=1.5,sx=.7,cx=.9,lx=.3,ux=1.2,dx=class{nu0=0;spread=4;ready=!1;aim0=0;aimSpread=4;aim(e,t){this.aim0=e,this.aimSpread=Math.max(t-e,ox),this.ready||=(this.nu0=this.aim0,this.spread=this.aimSpread,!0)}reset(){this.ready=!1}step(e){if(!this.ready||e<=0)return;let t=Math.min(e,.1),n=Math.log(this.aimSpread/this.spread)*-Math.expm1(-t/ux);this.spread*=Math.exp(Math.max(-.7*t,Math.min(sx*t,n)));let r=this.aim0-this.nu0,i=r*-Math.expm1(-t/(r>0?cx:lx)),a=sx*this.spread*t;this.nu0+=Math.max(-a,Math.min(a,i))}},fx=[`KeyW`,`NumpadAdd`],px=[`KeyS`,`NumpadSubtract`],mx=[`ArrowLeft`,`KeyA`],hx=[`ArrowRight`,`KeyD`],gx=[`ArrowUp`],_x=[`ArrowDown`],e5=[`KeyQ`],t5=[`KeyE`],n5=[`KeyR`,`Home`],r5=[...fx,...px,...mx,...hx,...gx,..._x,...e5,...t5],i5=class{fahrt=!1;canvas;keys=new Set;stop=new AbortController;wheel=0;dragX=0;dragY=0;dragging=!1;pointer=-1;last=[0,0];cursor=null;reset=!1;shift=!1;constructor(e){this.canvas=e;let t={signal:this.stop.signal},n=e=>!e.ctrlKey&&!e.metaKey&&!e.altKey;addEventListener(`keydown`,e=>{this.shift=e.shiftKey,n(e)&&(r5.includes(e.code)||e.key===`+`||e.key===`-`?(this.keys.add(e.key===`+`?`NumpadAdd`:e.key===`-`?`NumpadSubtract`:e.code),e.preventDefault()):n5.includes(e.code)?(this.reset=!0,this.fahrt=!1):e.code===`Space`&&!e.repeat&&(this.fahrt=!this.fahrt,e.preventDefault()))},t),addEventListener(`keyup`,e=>{this.shift=e.shiftKey,this.keys.delete(e.code),e.key===`+`&&this.keys.delete(`NumpadAdd`),e.key===`-`&&this.keys.delete(`NumpadSubtract`)},t),addEventListener(`blur`,()=>this.release(),t),e.addEventListener(`wheel`,e=>{n(e)&&(e.preventDefault(),this.place(e),this.wheel+=Math.max(-4,Math.min(4,-e.deltaY/(e.deltaMode===1?3:100))))},{...t,passive:!1}),e.addEventListener(`pointerdown`,t=>{t.button!==0||this.dragging||(this.dragging=!0,this.pointer=t.pointerId,this.last=this.place(t),e.setPointerCapture(t.pointerId))},t),e.addEventListener(`pointermove`,e=>{let t=this.place(e);this.dragging&&e.pointerId===this.pointer&&(this.dragX+=t[0]-this.last[0],this.dragY+=t[1]-this.last[1],this.last=t)},t);let r=e=>{e.pointerId===this.pointer&&(this.dragging=!1)};e.addEventListener(`pointerup`,r,t),e.addEventListener(`pointercancel`,r,t),e.addEventListener(`pointerleave`,()=>!this.dragging&&(this.cursor=null),t)}place(e){let t=this.canvas.getBoundingClientRect(),n=[(e.clientX-t.left)*this.canvas.width/Math.max(t.width,1),(e.clientY-t.top)*this.canvas.height/Math.max(t.height,1)];return this.cursor=n,n}release(){this.keys.clear(),this.dragging=!1,this.shift=!1}held(e){return+!!e.some(e=>this.keys.has(e))}take(){let e={...f8,zoom:Math.max(-1,Math.min(1,this.held(fx)-this.held(px)+(this.fahrt?.6:0))),wheel:this.wheel,panX:this.held(hx)-this.held(mx),panY:this.held(_x)-this.held(gx),dragX:this.dragX,dragY:this.dragY,dragging:this.dragging,turn:this.held(t5)-this.held(e5),cursor:this.cursor,boost:this.shift,reset:this.reset};return this.wheel=this.dragX=this.dragY=0,this.reset=!1,e}dispose(){this.stop.abort()}},a5=`// Julia-Mengen: z → z² + c mit festem c, jeder Bildpunkt ist ein Startwert. Die Abschnitte ersetzen
// die gleichnamigen in rechnen.wgsl, siehe kern.ts.
//
// Die Abweichung steckt allein im Startwert, danach kommt nichts mehr hinzu: d' = (2Z + d)·d.
// In der Bahn stehen zwei Bahnen hintereinander: erst die des Bezugspunkts, dann ab u.zweite die von 0.
// Kommt ein Punkt der Null näher als der Bahn, geht es auf der zweiten weiter, denn die beginnt bei 0.

// <felder>
  zweite: u32,
// </felder>

// <beginn>
      s.d = c.v;
      s.de = c.e;
      s.q = vec2f(1.0, 0.0);
      s.qe = 0;
// </beginn>

// <schritt>
    var o = s.m * 5u;
    var zh = vec2f(bitcast<f32>(bahn[o]), bitcast<f32>(bahn[o + 1u]));
    var zl = vec2f(bitcast<f32>(bahn[o + 2u]), bitcast<f32>(bahn[o + 3u]));
    var ze = bitcast<i32>(bahn[o + 4u]);
    var e = max(ze, s.de);
    let sz = pow2(ze - e);
    var z0 = zh * sz + s.d * pow2(s.de - e);
    var z = z0 + zl * sz;

    if (e > -64) {
      let zr = z * pow2(min(e, 100));
      let r2 = dot(zr, zr);
      if (r2 > BAILOUT2) {
        let nu = f32(i32(s.n) - u.n_base) - log2(0.5 * log2(r2) / BAILOUT_LOG2);
        var dist = 31.9;
        var turn = 0.0;
        let qa = length(s.q);
        if (qa > 0.0) {
          let r = sqrt(r2);
          dist = log2(2.0 * r * log(r)) - log2(qa) - f32(clamp(s.qe + u.unit_e, -64, 64)) - u.unit_log;
          turn = fract((atan2(zr.y, zr.x) - atan2(s.q.y, s.q.x)) / 6.2831853);
        }
        let dq = u32(clamp((dist + 32.0) * 512.0, 0.0, 32767.0));
        let aq = u32(turn * 32768.0) & 32767u;
        store(p.xy, p.z, vec2u(bitcast<u32>(nu), 1u | (dq << 2u) | (aq << 17u)));
        atomicAdd(&kopf[7], 1u);
        s.state = 0u;
        continue;
      }
    }
    if (s.n >= u.maxiter) {
      store(p.xy, p.z, vec2u(0u, 2u));
      atomicAdd(&kopf[6], 1u);
      s.state = 0u;
      continue;
    }

    // Näher an der Null als an der Bahn, oder eine der Bahnen ist zu Ende: weiter auf der Bahn von 0
    let t = z * pow2(min(e - s.de, 40));
    if (s.m != u.zweite && (dot(t, t) < dot(s.d, s.d) || s.m + 1u == u.zweite || s.m >= u.ref_last)) {
      let nd = norm(z, e);
      s.d = nd.v;
      s.de = nd.e;
      s.m = u.zweite;
      zh = vec2f(0.0);
      zl = vec2f(0.0);
      ze = EMIN;
      e = s.de;
      z = s.d;
      z0 = s.d;
    }

    if ((u.flags & 1u) != 0u && s.m > 0u) {
      let idx = s.m - 1u;
      if ((idx & ((1u << BLA_MIN_LEVEL) - 1u)) == 0u) {
        var found = false;
        var jump: Sprung;
        var level = 0u;
        for (var l = 0u; l < 24u; l++) {
          if (l >= u.bla_levels) { break; }
          let shift = BLA_MIN_LEVEL + l;
          if ((idx & ((1u << shift) - 1u)) != 0u) { break; }
          let cand = spruenge[u.bla_offset[l / 4u][l % 4u] + (idx >> shift)];
          if (!within(s.d, s.de, cand.rm, cand.re)) { break; }
          found = true;
          jump = cand;
          level = l;
        }
        if (found) {
          // d' = A·d, dz/dz0' = A·dz/dz0
          let nd = norm(cmul(jump.a, s.d), jump.ae + s.de);
          s.d = nd.v;
          s.de = nd.e;
          let nq = norm(cmul(jump.a, s.q), jump.ae + s.qe);
          s.q = nq.v;
          s.qe = nq.e;
          let len = min(1u << (BLA_MIN_LEVEL + level), steps1 - idx);
          s.m += len;
          s.n += len;
          continue;
        }
      }
    }

    // Eine Runde: d' = (2Z + d)·d
    let ea = max(ze, e);
    let s1 = pow2(ze - ea);
    let a = zh * s1 + z0 * pow2(e - ea);
    let nd = norm(cmul(a, s.d) + cmul(zl * (s1 * 2.0), s.d), ea + s.de);
    let nq = norm(cmul(z, s.q), e + 1 + s.qe);
    s.q = nq.v;
    s.qe = nq.e;
    s.d = nd.v;
    s.de = nd.e;
    s.m += 1u;
    s.n += 1u;
// </schritt>
`,o5=`// Newton-Fraktal für p(z) = z³ + (a−1)·z − a, jeder Bildpunkt ist ein Startwert. Die Abschnitte ersetzen
// die gleichnamigen in rechnen.wgsl, siehe kern.ts. Herleitung und Sprungtabelle stehen in newton.ts.
//
// Wie bei den Julia-Mengen liegen zwei Bahnen hintereinander, die des Bezugspunkts und ab u.zweite die
// von 0. Je Eintrag steht neben Z auch q(Z) = 3Z² + a − 1, der Nenner des Newton-Verfahrens.

// <felder>
  zweite: u32,
// </felder>

// <werte>
  a: vec4f,                       // a, a − 1
  wurzeln: array<vec4f, 3>,       // Nullstelle r, |k|²: Nahe r ist N(r + e) = r + k·e²
// </werte>

// <platz>
// Ab |k·e| < 2^−8 gilt ein Punkt als angekommen.
const ZIEL: f32 = 8.0;
const ZIEL2: f32 = 0.0000152587890625;
// (2/3)^32 = WEIT · 2^−19
const WEIT: f32 = 1.2152052240080593;

fn fmul(a: Fz, b: Fz) -> Fz { return norm(cmul(a.v, b.v), a.e + b.e); }

fn fadd(a: Fz, b: Fz) -> Fz {
  let e = max(a.e, b.e);
  return norm(a.v * pow2(a.e - e) + b.v * pow2(b.e - e), e);
}

fn fdiv(a: Fz, b: Fz) -> Fz {
  let n = dot(b.v, b.v);
  // Durch null: weit draußen weiter, das Verfahren kommt von dort zurück.
  if (!(n > 0.0)) { return Fz(vec2f(1.0, 0.0), 60); }
  return norm(vec2f(dot(a.v, b.v), a.v.y * b.v.x - a.v.x * b.v.y) / n, a.e - b.e);
}

// |a| > |b|
fn larger(a: Fz, b: Fz) -> bool {
  let k = clamp(a.e - b.e, -40, 40);
  let t = a.v * pow2(k);
  return dot(t, t) > dot(b.v, b.v);
}

struct Platz {
  k: u32,
  gen: u32,
  state: u32,   // 0 frei, 1 rechnet
  n: u32,
  m: u32,
  de: i32,
  qe: i32,
  age: u32,     // Aufrufe am selben Punkt
  d: vec2f,
  q: vec2f,
}

struct Sprung {
  a: vec2f,
  b: vec2f,
  ae: i32,
  be: i32,
  rm: f32,
  re: i32,
}
// </platz>

// <beginn>
      s.d = c.v;
      s.de = c.e;
      s.q = vec2f(1.0, 0.0);
      s.qe = 0;
// </beginn>

// <schritt>
    let o = s.m * 10u;
    var zz = Fz(vec2f(bitcast<f32>(bahn[o]), bitcast<f32>(bahn[o + 1u])), bitcast<i32>(bahn[o + 4u]));
    let e = max(zz.e, s.de);
    let zl = vec2f(bitcast<f32>(bahn[o + 2u]), bitcast<f32>(bahn[o + 3u]));
    var z = norm(zz.v * pow2(zz.e - e) + s.d * pow2(s.de - e) + zl * pow2(zz.e - e), e);

    if (z.e < 3) {
      // Angekommen? Das Ergebnis ist die Nummer der Nullstelle und eine glatte Rundenzahl.
      let zr = z.v * pow2(z.e);
      var root = 3u;
      var best = ZIEL2;
      for (var k = 0u; k < 3u; k++) {
        let w = zr - u.wurzeln[k].xy;
        let r2 = dot(w, w) * u.wurzeln[k].z;
        if (r2 < best) {
          best = r2;
          root = k;
        }
      }
      if (root < 3u) {
        // |k·e| wird mit jeder Runde zum Quadrat: Daraus folgen glatte Rundenzahl und Abstand zum Rand.
        let way = zr - u.wurzeln[root].xy;
        let far = max(-0.5 * log2(max(best, 1e-36)), ZIEL);
        let nu = f32(i32(s.n) - u.n_base) - log2(far / ZIEL);
        var dist = 31.9;
        var turn = 0.0;
        let qa = length(s.q);
        let wa = length(way);
        if (qa > 0.0 && wa > 0.0) {
          dist = log2(2.0 * wa * far * 0.6931472) - log2(qa) - f32(clamp(s.qe + u.unit_e, -64, 64)) - u.unit_log;
          turn = fract((atan2(way.y, way.x) - atan2(s.q.y, s.q.x)) / 6.2831853 + 0.5);
        }
        let dq = u32(clamp((dist + 32.0) * 512.0, 0.0, 32767.0));
        // Zwei Bit für die Nullstelle, dafür zwei weniger für den Winkel
        let aq = u32(turn * 8192.0) & 8191u;
        store(p.xy, p.z, vec2u(bitcast<u32>(nu), 1u | (dq << 2u) | (root << 17u) | (aq << 19u)));
        atomicAdd(&kopf[7], 1u);
        s.state = 0u;
        continue;
      }
    }
    if (s.n >= u.maxiter) {
      store(p.xy, p.z, vec2u(0u, 2u));
      atomicAdd(&kopf[6], 1u);
      s.state = 0u;
      continue;
    }

    // Näher an der Null als an der Bahn, oder eine der Bahnen ist zu Ende: weiter auf der Bahn von 0
    var d = Fz(s.d, s.de);
    if (s.m != u.zweite && (larger(d, z) || s.m + 1u == u.zweite || s.m >= u.ref_last)) {
      d = z;
      s.m = u.zweite;
      zz = Fz(vec2f(0.0), EMIN);
    }

    if (s.m == u.zweite && z.e > 36) {
      // Weit draußen zählt vom Polynom nur z³, und jede Runde nimmt genau ein Drittel weg: 32 Runden auf einmal.
      // Erst darunter, bei |z| < 2^17, wäre der Rest in 32 Bit zu sehen.
      let nd = norm(z.v * WEIT, z.e - 19);
      s.d = nd.v;
      s.de = nd.e;
      let nq = norm(s.q * WEIT, s.qe - 19);
      s.q = nq.v;
      s.qe = nq.e;
      s.n += 32u;
      continue;
    }

    if ((u.flags & 1u) != 0u && s.m > 0u) {
      let idx = s.m - 1u;
      if ((idx & ((1u << BLA_MIN_LEVEL) - 1u)) == 0u) {
        var found = false;
        var jump: Sprung;
        var level = 0u;
        for (var l = 0u; l < 24u; l++) {
          if (l >= u.bla_levels) { break; }
          let shift = BLA_MIN_LEVEL + l;
          if ((idx & ((1u << shift) - 1u)) != 0u) { break; }
          let cand = spruenge[u.bla_offset[l / 4u][l % 4u] + (idx >> shift)];
          if (!within(d.v, d.e, cand.rm, cand.re)) { break; }
          found = true;
          jump = cand;
          level = l;
        }
        if (found) {
          let nd = norm(cmul(jump.a, d.v), jump.ae + d.e);
          s.d = nd.v;
          s.de = nd.e;
          let nq = norm(cmul(jump.a, s.q), jump.ae + s.qe);
          s.q = nq.v;
          s.qe = nq.e;
          let len = min(1u << (BLA_MIN_LEVEL + level), steps1 - idx);
          s.m += len;
          s.n += len;
          continue;
        }
      }
    }

    // q(z) = q(Z) + 3d(Z + z)
    let o2 = s.m * 10u;
    let qz = Fz(vec2f(bitcast<f32>(bahn[o2 + 5u]), bitcast<f32>(bahn[o2 + 6u])), bitcast<i32>(bahn[o2 + 9u]));
    let sum = fadd(zz, z);
    let change = fmul(norm(d.v * 3.0, d.e), sum);
    let q = fadd(qz, change);
    let z2 = fmul(z, z);
    var next: Fz;
    if (larger(change, qz) || s.m >= u.ref_last) {
      // Der Nenner hat mit dem der Bahn nichts mehr zu tun: den Punkt selbst weiterrechnen.
      next = fdiv(fadd(fmul(norm(z2.v * 2.0, z2.e), z), Fz(u.a.xy, 0)), q);
      s.d = next.v;
      s.de = next.e;
      s.m = u.zweite;
    } else {
      let zn = Fz(vec2f(bitcast<f32>(bahn[o2 + 10u]), bitcast<f32>(bahn[o2 + 11u])), bitcast<i32>(bahn[o2 + 14u]));
      let left = fadd(fmul(zz, sum), z2);
      let right = fmul(sum, zn);
      let nd = fdiv(fmul(d, fadd(norm(left.v * 2.0, left.e), norm(right.v * -3.0, right.e))), q);
      next = fadd(zn, nd);
      s.d = nd.v;
      s.de = nd.e;
      s.m += 1u;
    }
    // N'(z) = 6z(z − N(z)) / q(z)
    let nq = fmul(fdiv(fmul(norm(z.v * 6.0, z.e), fadd(z, Fz(-next.v, next.e))), q), Fz(s.q, s.qe));
    s.q = nq.v;
    s.qe = nq.e;
    s.n += 1u;
// </schritt>
`,s5=`// Tiefenzoom, Rechenteil. Je Bildpunkt wird nur die Abweichung d von einer Bezugsbahn Z iteriert,
// die die CPU mit beliebig vielen Stellen vorgerechnet hat: d' = (2Z + d)·d + c. Alle kleinen
// Größen sind Zahlen mit eigenem Exponenten (Mantisse · 2^e), deshalb gibt es keine Tiefengrenze.
// Dieselbe Rechnung steht in nachbau.ts, beide gemeinsam ändern.
//
// So, wie sie hier steht, rechnet die Datei die Mandelbrot-Menge. Für die anderen Arten tauscht kern.ts
// die Abschnitte zwischen den Marken <…> gegen die aus julia.wgsl, schiff.wgsl und newton.wgsl.
//
// Gerechnet wird in festen Plätzen: Jeder Platz arbeitet je Aufruf höchstens eine vorgegebene Zahl
// von Schritten an seinem Bildpunkt und holt sich danach den nächsten. So ist die Arbeit je Bild
// begrenzt, egal wie teuer einzelne Punkte sind.
//
// Die Punkte kommen in vier Stufen dran: erst jeder achte in beiden Richtungen, dann das 4er-, das
// 2er- und das volle Raster. Ein Punkt der feineren Stufen wartet auf die vier Ecken seiner Zelle
// im gröberen Raster: Liegen alle in der Menge, liegt er auch darin und wird nicht gerechnet.
// Wartende Punkte belegen keinen Platz, die Plätze gehen die Liste einfach mehrmals durch.

override USE_DISTANCE: bool = true;   // Ableitung für Abstandsschätzung und Relief mitführen
override USE_GUESS: bool = true;      // Inneres aus der gröberen Stufe übernehmen
override USE_REMAINDER: bool = true;  // zweite 32 Bit der Bahn mitrechnen

const EMIN: i32 = -67108864;
const BAILOUT2: f32 = 16777216.0;     // (2^12)^2
const BAILOUT_LOG2: f32 = 12.0;
const BLOCK: u32 = 16u;
const HARD_LIMIT: u32 = 65536u;
const BLA_MIN_LEVEL: u32 = 2u;
const PULL_COST: u32 = 2u;
// Zustand eines Bildpunkts in der Ebene: 0 leer, 1 entkommen, 2 in der Menge, 3 in Arbeit
const BUSY: u32 = 3u;
// Nach so vielen Aufrufen am selben Punkt gilt die höhere Schrittgrenze.
const OLD: u32 = 3u;

struct Auftrag {
  size: vec2u,
  blocks: vec2u,
  gen: u32,
  maxiter: u32,
  ref_last: u32,
  flags: u32,        // 1: Sprungtabelle benutzen, 2: vorige Ebene übernehmen
  n_base: i32,
  bla_levels: u32,
  k_big: u32,
  k_small: u32,
  scan: u32,         // so viele Punkte darf ein freier Platz je Aufruf vergeblich ansehen
  slots: u32,
  total: u32,
  unit_e: i32,
  level_end: vec4u,
  c0: vec2f,
  c0_e: i32,
  unit_log: f32,
  ex: vec2f,
  ey: vec2f,
  reuse: vec2i,
  coarse_width: u32,
// <felder>
  spare: u32,
// </felder>
  bla_offset: array<vec4u, 6>,
// <werte>
// </werte>
}

// <platz>
struct Platz {
  k: u32,
  gen: u32,
  state: u32,   // 0 frei, 1 rechnet
  n: u32,
  m: u32,
  de: i32,
  qe: i32,
  age: u32,     // Aufrufe am selben Punkt
  d: vec2f,
  q: vec2f,
}

struct Sprung {
  a: vec2f,
  b: vec2f,
  ae: i32,
  be: i32,
  rm: f32,
  re: i32,
}
// </platz>

@group(0) @binding(0) var<uniform> u: Auftrag;
// Zähler: 0 nächster Punkt, 1–4 fertige Punkte je Stufe, 5 Schritte, 6 innen, 7 entkommen, 8 geraten,
// 9 übernommen, 10 Plätze mit altem Punkt, 11 begonnene Punkte. Ab 16 die Reihenfolge der Blöcke.
@group(0) @binding(1) var<storage, read_write> kopf: array<atomic<u32>>;
@group(0) @binding(2) var<storage, read_write> plaetze: array<Platz>;
@group(0) @binding(3) var<storage, read> bahn: array<u32>;
@group(0) @binding(4) var<storage, read> spruenge: array<Sprung>;
@group(0) @binding(5) var<storage, read_write> ebene: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read_write> grob: array<vec2u>;
@group(0) @binding(7) var<storage, read> vorher: array<vec2u>;

struct Fz {
  v: vec2f,
  e: i32,
}

// 2^k, unterhalb des Zahlenbereichs die Null
fn pow2(k: i32) -> f32 {
  let c = clamp(k, -127, 127);
  return select(bitcast<f32>(u32(c + 127) << 23u), 0.0, k < -126);
}

fn expo(x: f32) -> i32 {
  return i32((bitcast<u32>(x) >> 23u) & 0xffu) - 127;
}

fn norm(v: vec2f, e: i32) -> Fz {
  let m = max(abs(v.x), abs(v.y));
  if (!(m > 0.0) || e < EMIN / 2) { return Fz(vec2f(0.0), EMIN); }
  let k = expo(m);
  return Fz(v * pow2(-k), e + k);
}

fn cmul(a: vec2f, b: vec2f) -> vec2f {
  return vec2f(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

fn level_of(k: u32) -> u32 {
  return u32(k >= u.level_end.x) + u32(k >= u.level_end.y) + u32(k >= u.level_end.z);
}

fn level_start(level: u32) -> u32 {
  if (level == 0u) { return 0u; }
  return u.level_end[level - 1u];
}

// Bildpunkt zur laufenden Nummer: x, y, Stufe. Stufe 0 ist das 8er-Raster, dann 4, 2, 1.
// Jede Stufe rechnet nur die Punkte, die das gröbere Raster noch nicht hat.
fn decode(k: u32) -> vec3u {
  let level = level_of(k);
  let r = k - level_start(level);
  let per = 4u * (1u << (2u * level)) - select(1u << (2u * level), 0u, level == 0u);
  let rank = r / per;
  let sub = r % per;
  let block = atomicLoad(&kopf[16u + rank]);
  var local: vec2u;
  if (level == 0u) {
    local = vec2u(sub & 1u, sub >> 1u) * 8u;
  } else {
    let s = 8u >> level;
    let cells = 8u / s;
    let cell = sub / 3u;
    let t = sub % 3u;
    local = vec2u(cell % cells, cell / cells) * (2u * s) + vec2u(select(s, 0u, t == 1u), select(s, 0u, t == 0u));
  }
  return vec3u(vec2u(block % u.blocks.x, block / u.blocks.x) * BLOCK + local, level);
}

// Abstand des Bildpunkts vom Bezugspunkt
fn delta_c(p: vec2u) -> Fz {
  let f = vec2f(p) + 0.5 - vec2f(u.size) * 0.5;
  let v = u.ex * f.x + u.ey * f.y;
  let e = max(u.unit_e, u.c0_e);
  return norm(v * pow2(u.unit_e - e) + u.c0 * pow2(u.c0_e - e), e);
}

fn store(p: vec2u, level: u32, value: vec2u) {
  let i = (p.y * u.size.x + p.x) * 2u;
  atomicStore(&ebene[i], value.x);
  atomicStore(&ebene[i + 1u], value.y);
  if (level == 0u) { grob[(p.y / 8u) * u.coarse_width + p.x / 8u] = value; }
  atomicAdd(&kopf[1u + level], 1u);
}

fn status(p: vec2u) -> u32 {
  return atomicLoad(&ebene[(p.y * u.size.x + p.x) * 2u + 1u]) & 3u;
}

// Nimmt den Punkt in Arbeit. false: Ein anderer Platz hat ihn schon.
fn claim(p: vec2u) -> bool {
  return atomicCompareExchangeWeak(&ebene[(p.y * u.size.x + p.x) * 2u + 1u], 0u, BUSY).exchanged;
}

@compute @workgroup_size(64)
fn rechnen(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= u.slots) { return; }
  var s = plaetze[id.x];
  if (s.gen != u.gen) {
    s.gen = u.gen;
    s.state = 0u;
  }
  var p = vec3u(0u);
  var c = Fz(vec2f(0.0), EMIN);
  var limit = u.k_small;
  if (s.state == 1u) {
    p = decode(s.k);
    c = delta_c(p.xy);
    s.age += 1u;
    // Wenige Punkte brauchen sehr viele Schritte. Sie bekommen mehr davon je Aufruf.
    if (s.age >= OLD) {
      limit = u.k_big;
      atomicAdd(&kopf[10], 1u);
    }
  }
  let steps1 = u.ref_last - 1u;
  let again = u.total - u.level_end.x;
  var used = 0u;
  var misses = 0u;
  for (var i = 0u; i < HARD_LIMIT; i++) {
    if (i >= limit) { break; }
    used = i + 1u;
    if (s.state == 0u) {
      if (misses >= u.scan) { break; }
      // Nach dem ersten Durchgang wieder von vorn durch die feineren Stufen: Was gewartet hat, kommt jetzt dran.
      var k = atomicAdd(&kopf[0], 1u);
      if (k >= u.total) { k = u.level_end.x + (k - u.total) % again; }
      p = decode(k);
      limit = min(limit, i + u.k_small);
      i += PULL_COST;
      if (p.x >= u.size.x || p.y >= u.size.y || status(p.xy) != 0u) {
        misses++;
        continue;
      }
      if ((u.flags & 2u) != 0u) {
        // Gleiches Raster wie die vorige Ebene, nur verschoben: fertige Punkte übernehmen.
        let q = vec2i(p.xy) + u.reuse;
        if (q.x >= 0 && q.y >= 0 && q.x < i32(u.size.x) && q.y < i32(u.size.y)) {
          let old = vorher[u32(q.y) * u.size.x + u32(q.x)];
          let st = old.y & 3u;
          if (st == 1u || st == 2u) {
            if (claim(p.xy)) {
              store(p.xy, p.z, old);
              atomicAdd(&kopf[9], 1u);
            }
            continue;
          }
        }
      }
      if (USE_GUESS && p.z > 0u) {
        let cell = 16u >> p.z;
        let o = p.xy - p.xy % cell;
        if (o.x + cell < u.size.x && o.y + cell < u.size.y) {
          let a = status(o);
          let b = status(o + vec2u(cell, 0u));
          let e = status(o + vec2u(0u, cell));
          let f = status(o + vec2u(cell, cell));
          // Solange eine Ecke fehlt, wartet der Punkt.
          if (a == 0u || b == 0u || e == 0u || f == 0u || a == BUSY || b == BUSY || e == BUSY || f == BUSY) {
            misses++;
            continue;
          }
          if (a == 2u && b == 2u && e == 2u && f == 2u) {
            if (claim(p.xy)) {
              store(p.xy, p.z, vec2u(0u, 2u));
              atomicAdd(&kopf[8], 1u);
            }
            continue;
          }
        }
      }
      if (!claim(p.xy)) {
        misses++;
        continue;
      }
      atomicAdd(&kopf[11], 1u);
      misses = 0u;
      c = delta_c(p.xy);
      s.k = k;
      s.state = 1u;
      s.age = 0u;
      s.n = 0u;
      s.m = 0u;
// <beginn>
      s.d = vec2f(0.0);
      s.de = EMIN;
      s.q = vec2f(0.0);
      s.qe = EMIN;
// </beginn>
    }

    // Ein Schritt am Bildpunkt
// <schritt>
    var o = s.m * 5u;
    var zh = vec2f(bitcast<f32>(bahn[o]), bitcast<f32>(bahn[o + 1u]));
    var zl = vec2f(0.0);
    if (USE_REMAINDER) { zl = vec2f(bitcast<f32>(bahn[o + 2u]), bitcast<f32>(bahn[o + 3u])); }
    var ze = bitcast<i32>(bahn[o + 4u]);

    // z = Z + d. Ohne den Rest der Bahn für das Produkt der nächsten Runde, mit ihm für alles andere.
    var e = max(ze, s.de);
    var sz = pow2(ze - e);
    var z0 = zh * sz + s.d * pow2(s.de - e);
    var z = z0 + zl * sz;

    if (e > -64) {
      let zr = z * pow2(min(e, 100));
      let r2 = dot(zr, zr);
      if (r2 > BAILOUT2) {
        // Entkommen: glatte Rundenzahl, Abstand zur Menge in Bildpunkten dieser Ebene, Richtung
        let nu = f32(i32(s.n) - u.n_base) - log2(0.5 * log2(r2) / BAILOUT_LOG2);
        var dist = 31.9;
        var turn = 0.0;
        if (USE_DISTANCE) {
          let qa = length(s.q);
          if (qa > 0.0) {
            let r = sqrt(r2);
            dist = log2(2.0 * r * log(r)) - log2(qa) - f32(clamp(s.qe + u.unit_e, -64, 64)) - u.unit_log;
            turn = fract((atan2(zr.y, zr.x) - atan2(s.q.y, s.q.x)) / 6.2831853);
          }
        }
        let dq = u32(clamp((dist + 32.0) * 512.0, 0.0, 32767.0));
        let aq = u32(turn * 32768.0) & 32767u;
        store(p.xy, p.z, vec2u(bitcast<u32>(nu), 1u | (dq << 2u) | (aq << 17u)));
        atomicAdd(&kopf[7], 1u);
        s.state = 0u;
        continue;
      }
    }
    if (s.n >= u.maxiter) {
      store(p.xy, p.z, vec2u(0u, 2u));
      atomicAdd(&kopf[6], 1u);
      s.state = 0u;
      continue;
    }

    // Näher an der Null als an der Bahn, oder die Bahn ist zu Ende: vom Bahnanfang aus weiter.
    // Ohne das entstehen an Ablegern, die nicht genau am Bezugspunkt liegen, falsche Flächen.
    let t = z * pow2(min(e - s.de, 40));
    if (s.m > 0u && (dot(t, t) < dot(s.d, s.d) || s.m >= u.ref_last)) {
      let nd = norm(z, e);
      s.d = nd.v;
      s.de = nd.e;
      s.m = 0u;
      zh = vec2f(0.0);
      zl = vec2f(0.0);
      ze = EMIN;
      e = s.de;
      z = s.d;
      z0 = s.d;
    }

    // Sprung über viele Runden, wenn die Tabelle an dieser Stelle einen hergibt
    if ((u.flags & 1u) != 0u && s.m > 0u) {
      let idx = s.m - 1u;
      if ((idx & ((1u << BLA_MIN_LEVEL) - 1u)) == 0u) {
        var found = false;
        var jump: Sprung;
        var level = 0u;
        for (var l = 0u; l < 24u; l++) {
          if (l >= u.bla_levels) { break; }
          let shift = BLA_MIN_LEVEL + l;
          if ((idx & ((1u << shift) - 1u)) != 0u) { break; }
          let cand = spruenge[u.bla_offset[l / 4u][l % 4u] + (idx >> shift)];
          // |d| < r ?
          let k = s.de - cand.re;
          var ok = false;
          if (k < -2) {
            ok = cand.rm > 0.0;
          } else if (k <= 2) {
            let w = s.d * pow2(k);
            ok = dot(w, w) < cand.rm * cand.rm;
          }
          if (!ok) { break; }
          found = true;
          jump = cand;
          level = l;
        }
        if (found) {
          // d' = A·d + B·c
          let pa = cmul(jump.a, s.d);
          let pe = jump.ae + s.de;
          let pb = cmul(jump.b, c.v);
          let ue = jump.be + c.e;
          let e2 = max(pe, ue);
          let nd = norm(pa * pow2(pe - e2) + pb * pow2(ue - e2), e2);
          s.d = nd.v;
          s.de = nd.e;
          if (USE_DISTANCE) {
            // dz/dc' = A·dz/dc + B
            let qa = cmul(jump.a, s.q);
            let qe = jump.ae + s.qe;
            let e3 = max(qe, jump.be);
            let nq = norm(qa * pow2(qe - e3) + jump.b * pow2(jump.be - e3), e3);
            s.q = nq.v;
            s.qe = nq.e;
          }
          let len = min(1u << (BLA_MIN_LEVEL + level), steps1 - idx);
          s.m += len;
          s.n += len;
          continue;
        }
      }
    }

    // Eine Runde: d' = (2Z + d)·d + c
    let ea = max(ze, e);
    let s1 = pow2(ze - ea);
    let a = zh * s1 + z0 * pow2(e - ea);
    var prod = cmul(a, s.d);
    if (USE_REMAINDER) { prod += cmul(zl * (s1 * 2.0), s.d); }
    let pe = ea + s.de;
    let e2 = max(pe, c.e);
    let nd = norm(prod * pow2(pe - e2) + c.v * pow2(c.e - e2), e2);
    if (USE_DISTANCE) {
      // dz/dc' = 2z·dz/dc + 1
      let w = cmul(z, s.q);
      let we = e + 1 + s.qe;
      let e3 = max(we, 0);
      let nq = norm(w * pow2(we - e3) + vec2f(pow2(-e3), 0.0), e3);
      s.q = nq.v;
      s.qe = nq.e;
    }
    s.d = nd.v;
    s.de = nd.e;
    s.m += 1u;
    s.n += 1u;
// </schritt>
  }
  plaetze[id.x] = s;
  atomicAdd(&kopf[5], used);
}
`,c5=()=>({m:new Float64Array(4),n:new Float64Array(4),me:z,ne:z,rm:0,re:z});function l5(e){let t=e[0]**2+e[1]**2+e[2]**2+e[3]**2,n=e[0]*e[3]-e[1]*e[2];return Math.sqrt((t+Math.sqrt(Math.max(t*t-4*n*n,0)))/2)}function u5(e,t){let n=Math.max(Math.abs(e[0]),Math.abs(e[1]),Math.abs(e[2]),Math.abs(e[3]));if(!(n>0)||!(n<1/0)||t<-33554432)return e.fill(0),z;let r=nc(n),i=2**-r;for(let t=0;t<4;t++)e[t]=e[t]*i;return t+r}function d5(e,t,n,r,i){if(i.rm=0,i.re=z,!(e>0)||r-t>60)return;let a=n>0&&r-t>-70?e-n*2**(r-t):e;if(!(a>0))return;let o=nc(a);i.rm=a*2**-o,i.re=t+o}function f5(e,t,n){n[0]=e[0]*t[0]+e[1]*t[2],n[1]=e[0]*t[1]+e[1]*t[3],n[2]=e[2]*t[0]+e[3]*t[2],n[3]=e[2]*t[1]+e[3]*t[3]}function p5(e,t,n,r,i){f5(t.m,e.m,i.m),i.me=u5(i.m,t.me+e.me),f5(t.m,e.n,i.n);let a=e.ne<=-33554432||t.me<=-33554432?z:t.me+e.ne,o=Math.max(a,t.ne),s=a-o<-70?0:2**(a-o),c=t.ne-o<-70?0:2**(t.ne-o);for(let e=0;e<4;e++)i.n[e]=i.n[e]*s+t.n[e]*c;i.ne=u5(i.n,o),i.rm=0,i.re=z;let l=l5(e.m);if(!(e.rm>0)||!(t.rm>0)||!(l>0)||(d5(t.rm,t.re,l5(e.n)*n,e.ne+r,i),!(i.rm>0)))return;let u=i.rm/l,d=nc(u);i.rm=u*2**-d,i.re+=d-e.me,(i.re>e.re||i.re===e.re&&i.rm>e.rm)&&(i.rm=e.rm,i.re=e.re)}function m5(e,t,n=hh){let r=Math.max(e.last-1,0),i=Math.floor(t),a=2**(t-i),o=og(r),s=[],c=0;for(let e of o)s.push(c),c+=e;let l=new Float64Array(c*8),u=new Float64Array(c),d=new Int32Array(c*3),f=(e,t)=>{l.set(t.m,e*8),l.set(t.n,e*8+4),u[e]=t.rm,d[e*3]=t.me,d[e*3+1]=t.ne,d[e*3+2]=t.re},p=(e,t)=>{for(let n=0;n<4;n++)t.m[n]=l[e*8+n],t.n[n]=l[e*8+4+n];t.rm=u[e],t.me=d[e*3],t.ne=d[e*3+1],t.re=d[e*3+2]},m=(t,r)=>{let o=e.mant[t*2],s=e.mant[t*2+1],c=e.expo[t],l=o*s<0?-1:1;r.m[0]=o,r.m[1]=-s,r.m[2]=-l*s,r.m[3]=-l*o,r.me=c<=-33554432?z:c+1,r.n[0]=r.n[3]=1,r.n[1]=r.n[2]=0,r.ne=0,r.rm=0,r.re=z;let u=Math.min(Math.abs(o),Math.abs(s));if(!(u>2**-40)||c<=-33554432)return;let d=Math.hypot(o,s);if(d5(n*d,c+1,a/d,i-c-1,r),r.rm*2**(r.re-c)>u){let e=nc(u);r.rm=u*2**-e,r.re=c+e}},h=c5(),g=c5(),_=c5();for(let e=0;e<(o[0]??0);e++){let t=1+e*4;m(t,g);for(let e=t+1;e<t+4&&e<=r;e++)m(e,h),p5(g,h,a,i,_),[g,_]=[_,g];f(e,g)}let v=c5(),y=c5();for(let e=1;e<o.length;e++){let t=s[e-1],n=s[e];for(let r=0;r<o[e];r++)p(t+r*2,v),r*2+1<o[e-1]?(p(t+r*2+1,y),p5(v,y,a,i,g),f(n+r,g)):f(n+r,v)}let b=new Uint32Array(Math.max(c,1)*12),x=new Float32Array(b.buffer),S=new Int32Array(b.buffer);for(let e=0;e<c;e++){let t=e*12;for(let n=0;n<8;n++)x[t+n]=l[e*8+n];S[t+8]=d[e*3],S[t+9]=d[e*3+1],x[t+10]=u[e]*(1-2**-22),S[t+11]=d[e*3+2]}return{data:b,levels:o.length,offsets:s,reach:t}}var h5=`// Burning Ship: z → (|x| + i|y|)² + c, mit nach oben zeigender Achse, damit das Schiff aufrecht steht:
// x' = x² − y² + cx, y' = −2|xy| + cy. Die Abschnitte ersetzen die gleichnamigen in rechnen.wgsl, siehe
// kern.ts. Dieselbe Rechnung für die Sprünge steht in schiff.ts.
//
// Der einzige Unterschied zur Mandelbrot-Menge ist der Betrag. Seine Abweichung |W + T| − |W| wird nach
// Fällen gerechnet, nie als Differenz zweier fast gleicher Zahlen. Wegen der Spiegelungen ist die
// Ableitung keine komplexe Zahl mehr, sondern eine reelle 2×2-Matrix, hier zeilenweise in einem vec4f.

// <platz>
struct Platz {
  k: u32,
  gen: u32,
  state: u32,   // 0 frei, 1 rechnet
  n: u32,
  m: u32,
  de: i32,
  qe: i32,
  age: u32,     // Aufrufe am selben Punkt
  d: vec2f,
  q0: vec2f,    // Ableitung: dx/dcx, dx/dcy
  q1: vec2f,    // dy/dcx, dy/dcy
}

struct Sprung {
  m0: vec2f,    // d' = M·d + N·c, je zwei Zeilen
  m1: vec2f,
  n0: vec2f,
  n1: vec2f,
  me: i32,
  ne: i32,
  rm: f32,
  re: i32,
}

// |W + T| − |W| mit W = w·2^we und T = t·2^te, in Einheiten von 2^te
fn diff_abs(w: f32, we: i32, t: f32, te: i32) -> f32 {
  let b = select(t, -t, w < 0.0);
  let a = abs(w) * pow2(min(we - te, 100));
  return select(-(2.0 * a + b), b, a + b >= 0.0);
}

// Produkt zweier Matrizen, zeilenweise
fn mmul(a: vec4f, b: vec4f) -> vec4f {
  return vec4f(a.x * b.xy + a.y * b.zw, a.z * b.xy + a.w * b.zw);
}

struct Mz {
  v: vec4f,
  e: i32,
}

fn mnorm(v: vec4f, e: i32) -> Mz {
  let a = abs(v);
  let m = max(max(a.x, a.y), max(a.z, a.w));
  if (!(m > 0.0) || e < EMIN / 2) { return Mz(vec4f(0.0), EMIN); }
  let k = expo(m);
  return Mz(v * pow2(-k), e + k);
}
// </platz>

// <beginn>
      s.d = vec2f(0.0);
      s.de = EMIN;
      s.q0 = vec2f(0.0);
      s.q1 = vec2f(0.0);
      s.qe = EMIN;
// </beginn>

// <schritt>
    var o = s.m * 5u;
    var zh = vec2f(bitcast<f32>(bahn[o]), bitcast<f32>(bahn[o + 1u]));
    var zl = vec2f(bitcast<f32>(bahn[o + 2u]), bitcast<f32>(bahn[o + 3u]));
    var ze = bitcast<i32>(bahn[o + 4u]);
    var e = max(ze, s.de);
    let sz = pow2(ze - e);
    var z0 = zh * sz + s.d * pow2(s.de - e);
    var z = z0 + zl * sz;

    if (e > -64) {
      let zr = z * pow2(min(e, 100));
      let r2 = dot(zr, zr);
      if (r2 > BAILOUT2) {
        let nu = f32(i32(s.n) - u.n_base) - log2(0.5 * log2(r2) / BAILOUT_LOG2);
        var dist = 31.9;
        var turn = 0.0;
        // Gefälle von |z| in der Ebene: transponierte Ableitung mal Richtung von z
        let r = sqrt(r2);
        let g = (s.q0 * zr.x + s.q1 * zr.y) / r;
        let ga = length(g);
        if (ga > 0.0) {
          dist = log2(2.0 * r * log(r)) - log2(ga) - f32(clamp(s.qe + u.unit_e, -64, 64)) - u.unit_log;
          turn = fract(atan2(g.y, g.x) / 6.2831853);
        }
        let dq = u32(clamp((dist + 32.0) * 512.0, 0.0, 32767.0));
        let aq = u32(turn * 32768.0) & 32767u;
        store(p.xy, p.z, vec2u(bitcast<u32>(nu), 1u | (dq << 2u) | (aq << 17u)));
        atomicAdd(&kopf[7], 1u);
        s.state = 0u;
        continue;
      }
    }
    if (s.n >= u.maxiter) {
      store(p.xy, p.z, vec2u(0u, 2u));
      atomicAdd(&kopf[6], 1u);
      s.state = 0u;
      continue;
    }

    // Näher an der Null als an der Bahn, oder die Bahn ist zu Ende: vom Bahnanfang aus weiter.
    let t = z * pow2(min(e - s.de, 40));
    if (s.m > 0u && (dot(t, t) < dot(s.d, s.d) || s.m >= u.ref_last)) {
      let nd = norm(z, e);
      s.d = nd.v;
      s.de = nd.e;
      s.m = 0u;
      zh = vec2f(0.0);
      zl = vec2f(0.0);
      ze = EMIN;
      e = s.de;
      z = s.d;
      z0 = s.d;
    }

    if ((u.flags & 1u) != 0u && s.m > 0u) {
      let idx = s.m - 1u;
      if ((idx & ((1u << BLA_MIN_LEVEL) - 1u)) == 0u) {
        var found = false;
        var jump: Sprung;
        var level = 0u;
        for (var l = 0u; l < 24u; l++) {
          if (l >= u.bla_levels) { break; }
          let shift = BLA_MIN_LEVEL + l;
          if ((idx & ((1u << shift) - 1u)) != 0u) { break; }
          let cand = spruenge[u.bla_offset[l / 4u][l % 4u] + (idx >> shift)];
          if (!within(s.d, s.de, cand.rm, cand.re)) { break; }
          found = true;
          jump = cand;
          level = l;
        }
        if (found) {
          let pe = jump.me + s.de;
          let ue = jump.ne + c.e;
          let e2 = max(pe, ue);
          let nd = norm(
            vec2f(dot(jump.m0, s.d), dot(jump.m1, s.d)) * pow2(pe - e2) + vec2f(dot(jump.n0, c.v), dot(jump.n1, c.v)) * pow2(ue - e2),
            e2,
          );
          s.d = nd.v;
          s.de = nd.e;
          let qe = jump.me + s.qe;
          let e3 = max(qe, jump.ne);
          let nq = mnorm(mmul(vec4f(jump.m0, jump.m1), vec4f(s.q0, s.q1)) * pow2(qe - e3) + vec4f(jump.n0, jump.n1) * pow2(jump.ne - e3), e3);
          s.q0 = nq.v.xy;
          s.q1 = nq.v.zw;
          s.qe = nq.e;
          let len = min(1u << (BLA_MIN_LEVEL + level), steps1 - idx);
          s.m += len;
          s.n += len;
          continue;
        }
      }
    }

    // Eine Runde. Ohne Betrag wäre die Abweichung (2Z + d)·d, ihr senkrechter Teil ist die von 2xy.
    let ea = max(ze, e);
    let s1 = pow2(ze - ea);
    let a = zh * s1 + z0 * pow2(e - ea);
    var prod = cmul(a, s.d) + cmul(zl * (s1 * 2.0), s.d);
    let pe = ea + s.de;
    prod.y = -diff_abs(2.0 * zh.x * zh.y, 2 * ze, prod.y, pe);
    let e2 = max(pe, c.e);
    let nd = norm(prod * pow2(pe - e2) + c.v * pow2(c.e - e2), e2);
    // J' = 2·[x, −y; −s·y, −s·x]·J + 1 mit s = Vorzeichen von xy
    let sg = select(1.0, -1.0, (z.x < 0.0) != (z.y < 0.0));
    let w = mmul(vec4f(z.x, -z.y, -sg * z.y, -sg * z.x), vec4f(s.q0, s.q1));
    let we = e + 1 + s.qe;
    let e3 = max(we, 0);
    let nq = mnorm(w * pow2(we - e3) + vec4f(1.0, 0.0, 0.0, 1.0) * pow2(-e3), e3);
    s.q0 = nq.v.xy;
    s.q1 = nq.v.zw;
    s.qe = nq.e;
    s.d = nd.v;
    s.de = nd.e;
    s.m += 1u;
    s.n += 1u;
// </schritt>
`,g5=`
// |v·2^e| < rm·2^re ?
fn within(v: vec2f, e: i32, rm: f32, re: i32) -> bool {
  let k = e - re;
  if (k < -2) { return rm > 0.0; }
  if (k > 2) { return false; }
  let w = v * pow2(k);
  return dot(w, w) < rm * rm;
}
`,_5=(e,t)=>RegExp(`// <${t}>\\r?\\n([\\s\\S]*?)// </${t}>`).exec(e)?.[1]??null;function e7(e){return s5.replace(/\/\/ <(\w+)>\r?\n[\s\S]*?\/\/ <\/\1>/g,(t,n)=>_5(e,n)??t)+g5}var t7=[8,4,2,1],n7=16,r7=224,i7=65536,a7=(e,t)=>[Math.ceil(e/16),Math.ceil(t/16)],o7=(e,t)=>[Math.ceil(e/8),Math.ceil(t/8)],s7=class e{slots;device;pipeline;uniforms;places;data;kern;dummy;timer;head=null;coarse=null;headSize=0;sets=[null,null];active=0;upload=null;standby=!1;bind=null;job=null;free=[];disposed=!1;oldSum=0;gen=0;calls=0;progress=null;ends=[0,0,0,0];counts=[0,0,0,0];maxiter=0;constructor(e,t,n,r,i){this.device=e,this.kern=n,this.data=new ArrayBuffer(r7+n.werte*4),this.pipeline=t,this.slots=r,this.uniforms=e.createBuffer({size:this.data.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.places=e.createBuffer({size:r*n.slotBytes,usage:GPUBufferUsage.STORAGE}),this.dummy=e.createBuffer({size:64,usage:GPUBufferUsage.STORAGE}),this.timer=i?{set:e.createQuerySet({type:`timestamp`,count:2}),resolve:e.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC})}:null;for(let t=0;t<6;t++)this.free.push(e.createBuffer({size:80,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}))}static async create(t,n={}){let r=function(e){let t={slotBytes:48,refBytes:20,blaBytes:32,werte:0};switch(e){case`mandelbrot`:return{...t,code:s5};case`julia`:return{...t,code:e7(a5)};case`schiff`:return{...t,code:e7(h5),slotBytes:56,blaBytes:48};case`newton`:return{...t,code:e7(o5),refBytes:40,werte:16}}}(n.art??`mandelbrot`),i=t.createShaderModule({label:`tiefenzoom rechnen`,code:r.code}),a=await t.createComputePipelineAsync({label:`tiefenzoom rechnen`,layout:`auto`,compute:{module:i,entryPoint:`rechnen`,constants:{USE_DISTANCE:n.distance===!1?0:1,USE_GUESS:n.guess===!1?0:1,USE_REMAINDER:n.remainder===!1?0:1}}});return new e(t,a,r,n.slots??65536,(n.timestamps??!1)&&t.features.has(`timestamp-query`))}get reference(){return this.sets[this.active]}get waiting(){return this.standby?this.sets[1-this.active]:null}get uploading(){return this.upload!==null}get timed(){return this.timer!==null}setReference(e,t,n,r,i,a={}){let o=1-this.active,s=this.upload?.set??this.sets[o],c=(e,t,n)=>n&&n.size>=e?n:(n?.destroy(),this.device.createBuffer({label:t,size:Math.max(256,2**Math.ceil(Math.log2(e))),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),l={ref:c(e.byteLength,`bahn`,s?.ref),bla:c(Math.max(r.data.byteLength,this.kern.blaBytes),`sprungtabelle`,s?.bla),last:a.runden??t,end:t,zusatz:a,escaped:n,levels:r.levels,offsets:r.offsets,tag:i};this.sets[o]=null,this.standby=!1,this.upload={set:l,ref:e,bla:r.data,at:0}}advanceUpload(e=4<<20){let t=this.upload;if(!t)return;let n=e,r=[[t.set.ref,t.ref],[t.set.bla,t.bla]],i=0;for(let[e,a]of r){let r=t.at-i;if(r<a.byteLength&&n>0){let i=Math.min(a.byteLength-r,n)&-4;this.device.queue.writeBuffer(e,r,a.buffer,a.byteOffset+r,i),t.at+=i,n-=i}i+=a.byteLength}t.at>=i&&(this.sets[1-this.active]=t.set,this.standby=!0,this.upload=null)}begin(e,t){this.standby&&=(this.active=1-this.active,!1);let n=this.sets[this.active];if(!n)throw Error(`Es ist noch keine Bahn geladen.`);let{device:r}=this,{width:i,height:a}=t,[o,s]=a7(i,a),[c,l]=o7(i,a),u=n7+o*s;this.head&&this.headSize===u||(this.head?.destroy(),this.coarse?.destroy(),this.head=r.createBuffer({label:`kopf`,size:u*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),this.coarse=r.createBuffer({label:`grob`,size:c*l*8,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),this.headSize=u);let d=new Uint32Array(u);d.set(function(e,t,n){let[r,i]=a7(e,t),a=Math.min(r-1,Math.max(0,Math.floor(n[0]/16))),o=Math.min(i-1,Math.max(0,Math.floor(n[1]/16))),s=Math.max(a,r-1-a,o,i-1-o)+1,c=new Uint32Array(s+1),l=e=>Math.max(Math.abs(e%r-a),Math.abs(Math.floor(e/r)-o));for(let e=0;e<r*i;e++)c[l(e)+1]++;for(let e=0;e<s;e++)c[e+1]+=c[e];let u=new Uint32Array(r*i);for(let e=0;e<r*i;e++)u[c[l(e)]++]=e;return u}(i,a,t.focus),n7),r.queue.writeBuffer(this.head,0,d),this.gen++,this.job=t,this.ends=function(e,t){let[n,r]=a7(e,t),i=n*r;return[4*i,16*i,64*i,256*i]}(i,a),this.counts=function(e,t){let n=n=>Math.ceil(e/n)*Math.ceil(t/n);return[n(8),n(4)-n(8),n(2)-n(4),n(1)-n(2)]}(i,a),this.progress=null,e.clearBuffer(t.layer,0,i*a*8),e.clearBuffer(this.coarse,0,c*l*8),this.maxiter=n.escaped?t.maxiter:Math.min(t.maxiter,n.last);let f=new Uint32Array(this.data),p=new Int32Array(this.data);f.fill(0),f[0]=i,f[1]=a,f[2]=o,f[3]=s,f[4]=this.gen,f[5]=this.maxiter,f[6]=n.end,f[7]=(t.useBla&&n.levels>0?1:0)|(t.previous?2:0),p[8]=t.nBase,f[9]=n.levels,f[13]=this.slots,f[14]=this.ends[3],f.set(this.ends,16),function(e,t){let n=new Float32Array(e),r=new Int32Array(e),i=Math.floor(t.unit),a=t.unit-i,o=2**a,s=Math.cos(t.angle),c=Math.sin(t.angle);r[15]=i,n[20]=t.offset.x,n[21]=t.offset.y,r[22]=t.offset.e<=-33554432?z:t.offset.e,n[23]=a,n[24]=o*s,n[25]=o*c,n[26]=o*c,n[27]=-o*s}(this.data,t.lage),p[28]=t.previous?.shift[0]??0,p[29]=t.previous?.shift[1]??0,f[30]=c,f[31]=n.zusatz.zweite??0,n.zusatz.werte&&new Float32Array(this.data).set(n.zusatz.werte,r7/4),n.offsets.forEach((e,t)=>f[32+t]=e),this.bind=r.createBindGroup({layout:this.pipeline.getBindGroupLayout(0),entries:[this.uniforms,this.head,this.places,n.ref,n.bla,t.layer,this.coarse,t.previous?.layer??this.dummy].map((e,t)=>({binding:t,resource:{buffer:e}}))})}step(e,t,n,r){if(!this.bind||!this.head)return null;let i=new Uint32Array(this.data),a=i[10]=Math.max(1,Math.min(i7,Math.round(t))),o=i[11]=Math.max(1,Math.min(i7,Math.round(n)));i[12]=r,this.device.queue.writeBuffer(this.uniforms,0,this.data);let s=this.timer,c=e.beginComputePass(s?{timestampWrites:{querySet:s.set,beginningOfPassWriteIndex:0,endOfPassWriteIndex:1}}:{});c.setPipeline(this.pipeline),c.setBindGroup(0,this.bind),c.dispatchWorkgroups(Math.ceil(this.slots/64)),c.end();let l=++this.calls,u=this.free.pop();if(!u)return null;let d=this.gen;return e.copyBufferToBuffer(this.head,0,u,0,64),s&&(e.resolveQuerySet(s.set,0,2,s.resolve,0),e.copyBufferToBuffer(s.resolve,0,u,64,16)),()=>{u.mapAsync(GPUMapMode.READ).then(()=>{let e=u.getMappedRange(),t=new Uint32Array(e.slice(0,64)),n=new BigInt64Array(e.slice(64));u.unmap(),this.disposed?u.destroy():this.free.push(u);let r=this.progress;if(d!==this.gen||r&&r.call>l)return;let i=s?Number(n[1]-n[0])/1e6:-1;i>0&&i<5e3||(i=-1),this.progress={gen:d,call:l,next:t[0],done:[t[1],t[2],t[3],t[4]],steps:t[5],inside:t[6],escaped:t[7],guessed:t[8],copied:t[9],claimed:t[11],ms:i,delta:r&&r.call===l-1?t[5]-r.steps>>>0:-1,old:r&&r.call===l-1?t[10]-this.oldSum>>>0:-1,kBig:a,kSmall:o},this.oldSum=t[10]},()=>{})}}readCoarse(e){if(!this.coarse||!this.job)return null;let[t,n]=o7(this.job.width,this.job.height),r=t*n*8,i=this.device.createBuffer({size:r,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});return e.copyBufferToBuffer(this.coarse,0,i,0,r),async()=>{await i.mapAsync(GPUMapMode.READ);let e=new Uint32Array(i.getMappedRange().slice(0));return i.destroy(),e}}get solid(){let e=this.progress,t=16;if(!e)return t;for(let n=0;n<4&&!(e.done[n]<this.counts[n]);n++)t=t7[n];return t}get missing(){let e=this.progress,t=0;for(let n=0;n<4;n++)t+=this.counts[n]-(e?e.done[n]:0);return t}get unclaimed(){let e=this.progress;return this.missing-(e?e.claimed-e.inside-e.escaped:0)}dispose(){this.disposed=!0;for(let e of[this.uniforms,this.places,this.dummy,this.head,this.coarse,this.timer?.resolve,...this.free])e?.destroy();this.timer?.set.destroy();for(let e of this.sets)e?.ref.destroy(),e?.bla.destroy();this.upload?.set.ref.destroy(),this.upload?.set.bla.destroy()}},c7=class{order;plan;ms=0;constructor(e){this.order=e,this.plan=function(e){let[t,n]=e.parameter??[0,0];switch(e.art??`mandelbrot`){case`mandelbrot`:{let t=new gh(e.x,e.y,e.bits,e.limit);return{bauer:[t],fertig:()=>({ref:tg(t),last:t.last,escaped:t.escaped,table:sg(t,e.reach)})}}case`schiff`:{let t=new gh(e.x,e.y,e.bits,e.limit,{falten:!0});return{bauer:[t],fertig:()=>({ref:tg(t),last:t.last,escaped:t.escaped,table:m5(t,e.reach)})}}case`julia`:{let r=B(t,0,e.bits),i=B(n,0,e.bits),a=new gh(r,i,e.bits,e.limit,{start:[e.x,e.y]}),o=new gh(r,i,e.bits,e.limit);return{bauer:[a,o],fertig:()=>{let t=eg(a,o),n=sg(t,z/2,void 0,a.last);return{ref:tg(t),last:t.last,zweite:a.last+1,runden:e.limit,escaped:a.escaped&&o.escaped,table:n,reach:1/0}}}}case`newton`:{let r=new mg(e.x,e.y,e.bits,e.limit,[t,n]),i=new mg(0n,0n,e.bits,e.limit,[t,n]);return{bauer:[r,i],fertig:()=>({...hg(r,i),runden:e.limit,escaped:r.escaped&&i.escaped,werte:pg([t,n]),reach:1/0})}}}}(e)}run(e){let t=performance.now();for(let n of this.plan.bauer){let r=e-(performance.now()-t);if(!n.run(Math.max(r,0)))return this.ms+=performance.now()-t,null}let n=this.plan.fertig();return this.ms+=performance.now()-t,{...this.order,...n,ms:this.ms}}},l7=class{site=null;done=null;get busy(){return this.site!==null}order(e){this.site=new c7(e)}take(){let e=this.done;return this.done=null,e}work(e){if(!this.site)return;let t=this.site.run(e);t&&(this.done=t,this.site=null)}dispose(){this.site=null}},u7=class{worker;wanted=-1;done=null;failed=!1;constructor(e){this.worker=e,e.onmessage=e=>{e.data.id===this.wanted&&(this.done=e.data,this.wanted=-1)},e.onerror=()=>{this.failed=!0,this.wanted=-1}}get busy(){return this.wanted>=0}order(e){this.wanted=e.id,this.worker.postMessage(e)}take(){let e=this.done;return this.done=null,e}work(){}dispose(){this.worker.terminate()}},d7=class{ms=-1;set;resolve;free=[];disposed=!1;constructor(e){this.set=e.createQuerySet({type:`timestamp`,count:2}),this.resolve=e.createBuffer({size:16,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC});for(let t=0;t<3;t++)this.free.push(e.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}))}get writes(){return{querySet:this.set,beginningOfPassWriteIndex:0,endOfPassWriteIndex:1}}finish(e){let t=this.free.pop();return t?(e.resolveQuerySet(this.set,0,2,this.resolve,0),e.copyBufferToBuffer(this.resolve,0,t,0,16),()=>{t.mapAsync(GPUMapMode.READ).then(()=>{if(this.disposed)return;let e=new BigInt64Array(t.getMappedRange()),n=Number(e[1]-e[0])/1e6;t.unmap(),this.free.push(t),n>=0&&n<5e3&&(this.ms=n)},()=>{})}):null}dispose(){this.disposed=!0,this.set.destroy(),this.resolve.destroy();for(let e of this.free)e.destroy()}},f7=`// Tiefenzoom, Anzeige. Die gerechneten Ebenen speichern je Bildpunkt die glatte Rundenzahl, den
// Abstand zur Menge und die Richtung dorthin, keine Farbe. Erst hier wird daraus ein Bild: Jede
// Ebene wird verschoben, gedreht und vergrößert an die heutige Ansicht gelegt, je Bildpunkt gewinnt
// die feinste. So folgt das Bild der Eingabe sofort, auch wenn das Rechnen länger dauert.

override USE_RELIEF: bool = true;   // Licht von der Seite aus der Richtung zur Menge
override USE_EDGE: bool = true;     // feine Fäden aus dem Abstand zur Menge
override NEWTON: bool = false;      // Farbe nach Nullstelle und Rundenzahl statt nur nach der Rundenzahl

override GLUT: bool = false;        // dichtes Geflecht glimmt, statt im Mittelwert der Palette zu stehen

const LAYERS: u32 = 3u;

struct Schicht {
  m: vec4f,        // Abbildung Bildschirm → Ebene (zwei Spalten)
  o: vec2f,        // Ebenenpunkt in der Bildmitte
  size: vec2f,
  nu_shift: f32,   // Grundzahl der Ebene minus Bezugswert der Farben
  mag: f32,        // Bildschirmpunkte je Ebenenpunkt
  solid: f32,      // Rasterweite, die überall fertig ist. 16: keine
  turn: f32,       // Drehung der Ansicht
  partial: f32,    // feinere Stufen sind teilweise vorhanden
  spare0: f32,
  spare1: f32,
  spare2: f32,
}

struct Bild {
  size: vec2f,
  count: u32,
  spread: f32,       // Rundenzahl, über die sich die Farben einmal entfalten
  pal_a: vec3f, density: f32,
  pal_b: vec3f, offset: f32,
  pal_c: vec3f, saturation: f32,
  pal_d: vec3f, brightness: f32,
  inside: vec3f, relief: f32,
  light: vec2f, edge: f32, empty: f32,
  order: vec4u,      // Ebenen von der neuesten zur ältesten
  schichten: array<Schicht, 3>,
}

@group(0) @binding(0) var<uniform> b: Bild;
@group(0) @binding(1) var<storage, read> e0: array<vec2u>;
@group(0) @binding(2) var<storage, read> e1: array<vec2u>;
@group(0) @binding(3) var<storage, read> e2: array<vec2u>;

@vertex
fn vs_full(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  let p = vec2f(f32((i << 1u) & 2u), f32(i & 2u));
  return vec4f(p * 2.0 - 1.0, 0.0, 1.0);
}

fn load(layer: u32, p: vec2i) -> vec2u {
  let s = b.schichten[layer];
  let q = clamp(p, vec2i(0), vec2i(s.size) - 1);
  let i = u32(q.y) * u32(s.size.x) + u32(q.x);
  if (layer == 0u) { return e0[i]; }
  if (layer == 1u) { return e1[i]; }
  return e2[i];
}

// Der Punkt ist fertig gerechnet: entkommen oder in der Menge.
fn ready(v: vec2u) -> bool {
  let status = v.y & 3u;
  return status == 1u || status == 2u;
}

fn palette(x: f32) -> vec3f {
  let c = b.pal_a + b.pal_b * cos(6.2831853 * (b.pal_c * x + b.pal_d));
  let l = dot(c, vec3f(0.21, 0.72, 0.07));
  return max(mix(vec3f(l), c, b.saturation), vec3f(0.0));
}

// Newton-Fraktal: Jede Nullstelle hat ihre eigene Stelle in der Palette, ein Drittel auseinander. Je mehr
// Runden ein Punkt braucht, desto weiter wandert der Ton und desto dunkler wird er, und jede Runde ist als
// feiner Ring zu sehen. An den Grenzen stoßen die Farben hart aneinander.
fn shade_newton(layer: u32, v: vec2u) -> vec3f {
  let s = b.schichten[layer];
  let nu = bitcast<f32>(v.x);
  let x = (nu + s.nu_shift) / b.spread;
  // Zur Nullstelle hin sinkt die Rundenzahl ohne Grenze, dort läuft der Wert weich gegen null.
  let way = log2(1.0 + 0.5 * (x + sqrt(x * x + 0.3)));
  let root = f32((v.y >> 17u) & 3u);
  let dist = exp2(f32((v.y >> 2u) & 32767u) / 512.0 - 32.0) * s.mag;
  var col = palette(root / 3.0 + b.offset + 0.13 * b.density * way);
  // Wird ein Ring schmaler als ein paar Bildpunkte, verschwindet er, statt zu flimmern.
  let ring = 0.17 * cos(6.2831853 * nu) * smoothstep(8.0, 40.0, dist);
  col *= b.brightness * (1.02 * exp2(-0.6 * way) + 0.26) * (1.0 + ring);
  if (USE_RELIEF) {
    let a = f32(v.y >> 19u) / 8192.0 * 6.2831853 - s.turn;
    let slope = cos(a) * b.light.x - sin(a) * b.light.y;
    col *= 1.0 + 1.4 * b.relief * slope * smoothstep(0.3, 3.0, dist);
  }
  if (USE_EDGE) {
    col = mix(b.inside, col, mix(0.18, 1.0, smoothstep(0.0, 1.0, dist / (1.6 * b.edge))));
  }
  return col;
}

// Farbe eines gespeicherten Punkts
fn shade(layer: u32, v: vec2u) -> vec3f {
  let status = v.y & 3u;
  if (status == 2u) { return b.inside; }
  if (NEWTON) { return shade_newton(layer, v); }
  let s = b.schichten[layer];
  let x = (bitcast<f32>(v.x) + s.nu_shift) / b.spread;
  // Logarithmisch: nahe am Grundwert breite Bänder, zur Menge hin immer dichtere, nie unendlich viele.
  var col = palette(sign(x) * log2(1.0 + abs(x)) * b.density + b.offset);
  let dist = exp2(f32((v.y >> 2u) & 32767u) / 512.0 - 32.0) * s.mag;
  // Dicht an der Menge wechseln die Farben schneller als von Bildpunkt zu Bildpunkt. Dort stünde
  // nur Flimmern, deshalb geht die Farbe in den Mittelwert der Palette über. Die Rundenzahl ändert
  // sich je Bildpunkt um 2 / (ln 2 · Abstand), daraus folgt die Zahl der Farbumläufe je Bildpunkt.
  let turns = 4.16 * b.density / (b.spread * (1.0 + abs(x)) * max(dist, 1e-6));
  var middle = b.pal_a;
  if (GLUT) {
    // Beim Burning Ship ist das Geflecht über dem Rumpf fast überall feiner als ein Bildpunkt. Der Mittelwert
    // wäre eine einzige stumpfe Fläche. So leuchtet es außen in den hellen Tönen der Palette und wird zum Rumpf hin dunkel.
    let hell = b.pal_a + 0.9 * b.pal_b;
    let satt = max(mix(vec3f(dot(hell, vec3f(0.21, 0.72, 0.07))), hell, 2.6), vec3f(0.0));
    middle = satt * (0.04 + 0.8 * exp2(-0.33 * max(log2(1.0 + abs(x)) - 0.8, 0.0)));
  }
  let mean = dot(middle, vec3f(0.21, 0.72, 0.07));
  col = mix(col, max(mix(vec3f(mean), middle, b.saturation), vec3f(0.0)), smoothstep(0.3, 1.1, turns)) * b.brightness;
  if (USE_RELIEF) {
    let a = f32(v.y >> 17u) / 32768.0 * 6.2831853 - s.turn;
    let slope = cos(a) * b.light.x - sin(a) * b.light.y;
    // Das Relief klingt zur Menge hin ab, wo die Richtung von Punkt zu Punkt springt.
    col *= 1.0 + b.relief * slope * smoothstep(0.3, 3.0, dist);
  }
  if (USE_EDGE) {
    // Näher als etwa ein Bildpunkt an der Menge: Der Punkt gehört zum Teil schon dazu.
    // Nicht ganz bis zur Farbe der Menge: So bleibt ein Ableger in dichtem Geflecht als Fläche erkennbar.
    col = mix(b.inside, col, mix(select(0.2, 0.3, GLUT), 1.0, smoothstep(0.0, 1.0, dist / b.edge)));
  }
  return col;
}

struct Fund {
  step: i32,     // Rasterweite, 0: nichts
  valid: bool,
}

// Feinstes Raster, das die Ebene an dieser Stelle hat
fn find(layer: u32, t: vec2f) -> i32 {
  let s = b.schichten[layer];
  let solid = i32(s.solid);
  if (solid <= 1) { return 1; }
  if (s.partial > 0.5) {
    for (var step = 1; step < min(solid, 16); step *= 2) {
      let n = vec2i(round((t - 0.5) / f32(step))) * step;
      if (all(n >= vec2i(0)) && all(n < vec2i(s.size)) && ready(load(layer, n))) { return step; }
    }
  }
  if (solid <= 8) { return solid; }
  return 0;
}

// Farbe der Ebene an der Stelle t, zwischen den vier nächsten Punkten des Rasters gemischt
fn sample(layer: u32, t: vec2f, step: i32) -> vec4f {
  let s = b.schichten[layer];
  let g = (t - 0.5) / f32(step);
  let base = vec2i(floor(g));
  let f = g - floor(g);
  var sum = vec4f(0.0);
  for (var k = 0; k < 4; k++) {
    let d = vec2i(k & 1, k >> 1);
    let w = mix(1.0 - f.x, f.x, f32(d.x)) * mix(1.0 - f.y, f.y, f32(d.y));
    if (w < 0.002) { continue; }
    let p = (base + d) * step;
    if (any(p < vec2i(0)) || any(p >= vec2i(s.size))) { continue; }
    let v = load(layer, p);
    if (!ready(v)) { continue; }
    sum += vec4f(shade(layer, v), 1.0) * w;
  }
  return sum;
}

// Stelle in der Ebene zu einem Bildschirmpunkt, gemessen ab der Bildmitte
fn place(layer: u32, p: vec2f) -> vec2f {
  let s = b.schichten[layer];
  return s.o + vec2f(s.m.x * p.x + s.m.z * p.y, s.m.y * p.x + s.m.w * p.y);
}

fn encode_srgb(c: vec3f) -> vec3f {
  return select(1.055 * pow(c, vec3f(1.0 / 2.4)) - 0.055, c * 12.92, c <= vec3f(0.0031308));
}

fn noise(p: vec2f) -> f32 {
  return fract(52.9829189 * fract(dot(p, vec2f(0.06711056, 0.00583715))));
}

@fragment
fn fs_zeigen(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let p = pos.xy - b.size * 0.5;
  var best = 0u;
  var best_step = 0;
  var best_res = 1e30;
  var best_t = vec2f(0.0);
  for (var k = 0u; k < LAYERS; k++) {
    if (k >= b.count) { break; }
    let l = b.order[k];
    let s = b.schichten[l];
    let t = place(l, p);
    if (any(t < vec2f(0.0)) || any(t >= s.size)) { continue; }
    let step = find(l, t);
    if (step == 0) { continue; }
    let res = f32(step) * s.mag;
    if (res < best_res) {
      best = l;
      best_step = step;
      best_res = res;
      best_t = t;
    }
    // Feiner als ein Bildschirmpunkt wird es nicht: Ältere Ebenen müssen nicht mehr gefragt werden.
    if (res <= 1.0) { break; }
  }
  if (best_step == 0) {
    // Keine Ebene reicht bis hierher, etwa am Rand bei schneller Fahrt: den Rand der jüngsten weiterziehen.
    for (var k = 0u; k < LAYERS; k++) {
      if (k >= b.count) { break; }
      let l = b.order[k];
      let t = clamp(place(l, p), vec2f(0.5), b.schichten[l].size - 0.5);
      let step = find(l, t);
      if (step > 0) {
        best = l;
        best_step = step;
        best_t = t;
        break;
      }
    }
  }
  // Wo noch nichts gerechnet ist, steht die Farbe der Menge: Was lange dauert, gehört meist dazu.
  var col = b.inside * b.empty;
  if (best_step > 0) {
    let c = sample(best, best_t, best_step);
    if (c.a > 0.0) { col = c.rgb / c.a; }
  }
  let d = noise(pos.xy) + noise(pos.xy + 47.0) - 1.0;
  return vec4f(encode_srgb(clamp(col, vec3f(0.0), vec3f(1.0))) + d / 255.0, 1.0);
}
`,p7=3322,m7=8294400,h7=1e3,g7=1<<21,_7=2**16,e9=3,t9=140,$=(e,t,n)=>Math.min(Math.max(e,t),n),n9=(e,t)=>e[0]===t[0]&&e[1]===t[1];function r9(e){if(!Array.isArray(e)||e.length!==2)return null;let[t,n]=e;return typeof t!=`number`||typeof n!=`number`||!Number.isFinite(t)||!Number.isFinite(n)?null:[$(t,-4,4),$(n,-4,4)]}var i9=e=>il(typeof e==`object`&&e?e.art:void 0).id,a9=class e{farben;budgetMs;gpuMs=-1;zeit;device;context;format;werk;werke=new Map;laden=new Map;artJetzt=`mandelbrot`;parameters=new Map;parameterBis=0;ordered=`mandelbrot`;rechner;module;pipelines=new Map;uniform;data=new Float32Array(80);bind=null;bindOf=null;layers=[];width=0;height=0;lw=0;lh=0;view=t8();motion=new nx;gang=new dx;maxiter=h7;nBase=0;lauf=null;laufStart=0;laufCall=0;laufReuse=!1;laufScale=1;serial=0;genTime=.15;stepsPerPixel=300;rate=6e6;seq=7e-4;frame=1/60;pending=0;wander=0;orders=0;lastOrder=-1e9;buildTime=0;restart=!1;hunts=0;stat=null;coarseReads=0;coarseEarly=!1;coarseBusy=!1;ungemessen=null;jumps=0;ceiling=1/0;braking=!1;dark=1/0;lastCall=0;disposed=!1;slots;constructor(e,t,n,r,i,a,o){this.device=e,this.context=t,this.format=n,this.slots=o.slots,this.artJetzt=r,this.werk=i,this.werke.set(r,{werk:i,tempo:this.tempo}),this.rechner=a,this.budgetMs=o.budgetMs??4,this.farben=rx(il(r).palette),this.module=e.createShaderModule({label:`tiefenzoom zeigen`,code:f7}),this.uniform=e.createBuffer({size:320,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.zeit=e.features.has(`timestamp-query`)?new d7(e):null}static async create(t,n,r,i,a={}){let o=i9(a.zustand),s=await s7.create(t,{art:o,slots:a.slots,timestamps:!0}),c=null;if(a.worker!==!1&&typeof Worker<`u`)try{c=new u7(new Worker(new URL(new URL(`arbeiter-CMopqaNl.js`,import.meta.url).href,``+import.meta.url),{type:`module`}))}catch{c=null}let l=new e(t,n,r,o,s,c??new l7,a),u=l.key;return l.pipelines.set(u,await t.createRenderPipelineAsync(l.describe(u))),l.resize(i[0],i[1]),a.zustand===void 0?l.reset():l.restore(a.zustand),l}get art(){return this.artJetzt}parameterVon(e){return this.parameters.get(e)??il(e).parameter}get parameter(){return this.parameterVon(this.artJetzt)}setParameter(e,t){let n=r9(t);n&&!n9(n,this.parameterVon(e))&&(this.parameters.set(e,n),e===this.artJetzt&&(this.parameterBis=performance.now()+t9,this.ceiling=this.dark=1/0))}bereit(e){return this.werke.has(e)}lade(e){if(this.bereit(e))return Promise.resolve();let t=this.laden.get(e);if(!t){let n=this.keyOf(e);t=Promise.all([s7.create(this.device,{art:e,slots:this.slots,timestamps:!0}),this.pipelines.has(n)?null:this.device.createRenderPipelineAsync(this.describe(n))]).then(([t,r])=>{if(this.laden.delete(e),this.disposed)return t.dispose();this.werke.set(e,{werk:t,tempo:{genTime:.15,stepsPerPixel:60,rate:2e6,seq:7e-4}}),r&&this.pipelines.set(n,r)},t=>{throw this.laden.delete(e),t}),this.laden.set(e,t)}return t}get tempo(){return{genTime:this.genTime,stepsPerPixel:this.stepsPerPixel,rate:this.rate,seq:this.seq}}wechsle(e){if(e===this.artJetzt)return;let t=this.werke.get(e);if(!t)throw Error(`Diese Art ist noch nicht geladen.`);this.werke.set(this.artJetzt,{werk:this.werk,tempo:this.tempo}),this.werk=t.werk,Object.assign(this,t.tempo),this.artJetzt=e,this.lastCall=0,this.parameterBis=0}resize(e,t){if(e=Math.max(16,Math.floor(e)),t=Math.max(16,Math.floor(t)),e===this.width&&t===this.height)return;this.width=e,this.height=t;let n=Math.min(1,Math.sqrt(m7/(e*t)));this.lw=Math.max(16,Math.floor(e*n)),this.lh=Math.max(16,Math.floor(t*n));let r=this.lw*this.lh*8;this.lauf=this.ungemessen=null;for(let e of this.layers)e.buffer.destroy();this.layers=Array.from({length:e9},(e,t)=>({index:t,buffer:this.device.createBuffer({label:`ebene ${t}`,size:r,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),x:0n,y:0n,bits:64,unit:0,angle:0,width:this.lw,height:this.lh,nBase:0,maxiter:0,solid:16,partial:!1,used:!1,complete:!1,serial:0,parameter:[0,0]})),this.bind=null}update(e,t){t.reset&&this.reset(),e>0&&(this.frame+=(Math.min(e,.1)-this.frame)*.1);let n=this.limitIn(),r=Math.min(n,(p7-this.view.zoom)*3);this.braking=r<.5&&(t.zoom>0||t.wheel>0||this.motion.vz>r+.05),this.motion.step(this.view,t,Math.min(e,.1),this.width,this.height,n,p7),this.gang.step(e),this.wander=(this.wander+e*this.farben.wander/60)%1,this.bewegt||this.settle()}render(){if(this.disposed||!this.layers.length)return;let e=performance.now();this.rechner.work(3),this.deliver(),this.werk.advanceUpload(),this.track(e),this.tend(e);let t=this.device.createCommandEncoder(),n=[];this.ungemessen?this.coarseBusy||(this.messen(t,n,this.ungemessen,!0),this.ungemessen=null):this.plan(t,e),this.lauf&&(this.pending<2?this.compute(t,n):this.werk.timed||(this.rate*=.9)),this.present(t);let r=this.zeit?.finish(t);r&&n.push(r),this.device.queue.submit([t.finish()]);for(let e of n)e();this.pending++,this.device.queue.onSubmittedWorkDone().then(()=>this.pending--,()=>this.pending--)}save(){let e=this.artJetzt;return{...(e=>({re:uc(e.x),im:uc(e.y),bits:e.bits,zoom:e.zoom,angle:e.angle}))(this.view),farben:{...this.farben},art:e,...e===`julia`||e===`newton`?{parameter:this.parameter}:{}}}restore(e){let t=i9(e);if(this.wechsle(t),this.view=function(e,t){if(typeof e!=`object`||!e)return null;let{re:n,im:r,bits:i,zoom:a,angle:o}=e;if(typeof n!=`string`||typeof r!=`string`||typeof i!=`number`||typeof a!=`number`||!Number.isInteger(i)||i<1||i>1<<20||!Number.isFinite(a))return null;try{let e={x:dc(n),y:dc(r),bits:i,zoom:Math.min(Math.max(a,-2),t),angle:typeof o==`number`&&Number.isFinite(o)?d8(o):0},s=4n<<BigInt(i);if(e.x>s||e.x<-s||e.y>s||e.y<-s)return null;let c=n8(e.zoom);return e.x=V(e.x,i,c),e.y=V(e.y,i,c),e.bits=c,e}catch{return null}}(e,3322)??this.anfang(),typeof e==`object`&&e){let n=r9(e.parameter);n&&this.parameters.set(t,n),`farben`in e&&(this.farben=function(e,t){let n=rx(t);if(typeof e!=`object`||!e)return n;typeof e.palette==`string`&&(n.palette=gn(e.palette).id);for(let t of Object.keys(Q)){let r=e[t];typeof r==`number`&&Number.isFinite(r)&&(n[t]=Math.min(Math.max(r,Q[t][0]),Q[t][1]))}return n}(e.farben,il(t).palette))}this.jump()}anfang(){if(this.artJetzt===`mandelbrot`)return t8();let{re:e,im:t,zoom:n}=il(this.artJetzt).start;return{x:lc(e,128),y:lc(t,128),bits:128,zoom:n,angle:0}}punkt(e=null){let{x:t,y:n,bits:r,zoom:i,angle:a}=this.view;if(!e)return{re:t,im:n,bits:r};let o=a8(i8(i,this.height),a,e[0]-this.width/2,e[1]-this.height/2);return{re:t+B(o.x,o.e,r),im:n+B(o.y,o.e,r),bits:r}}reset(){this.view=this.anfang(),this.jump()}get stand(){let e=this.werk.progress,t=this.lauf,n=t?t.width*t.height:1;return{depth:this.view.zoom*Math.LOG10E*Math.LN2,zoom:this.view.zoom,fertig:!t&&!this.bewegt&&!this.rechner.busy&&!this.werk.uploading&&!this.werk.waiting&&this.layers.some(e=>e.complete&&this.same(e,this.target(this.view,1))),ruht:!t&&!this.bewegt&&!this.rechner.busy&&!this.werk.uploading&&this.layers.some(e=>e.complete),fortschritt:t?e?1-this.werk.missing/n:0:1,maxiter:this.maxiter,bahn:this.werk.reference?.last??0,bremst:this.braking,ebeneMs:this.genTime*1e3,rate:this.rate/1e6,schritte:this.stepsPerPixel,skala:this.laufScale,rechenMs:this.gpuMs,zeigenMs:this.zeit?.ms??-1}}dispose(){this.disposed=!0;for(let e of this.layers)e.buffer.destroy();this.layers=[],this.uniform.destroy();for(let{werk:e}of this.werke.values())e.dispose();this.rechner.dispose(),this.zeit?.dispose()}get bewegt(){return this.motion.moving||this.gedreht}get gedreht(){return this.parameterBis>0&&performance.now()<this.parameterBis}jump(){r8(this.view),this.motion.stop(),this.gang.reset();for(let e of this.layers)e.used=e.complete=e.partial=!1;this.jumps++,this.ungemessen=null,this.lauf=null,this.stat=null,this.nBase=0,this.ceiling=1/0,this.dark=1/0,this.hunts=0,this.restart=!1,this.maxiter=$(2**Math.ceil(Math.log2(2e3+100*Math.max(this.view.zoom,0))),h7,g7)}target(e,t){let n=Math.max(16,Math.round(this.lw*t)),r=Math.max(16,Math.round(this.lh*t));return{x:e.x,y:e.y,bits:e.bits,unit:i8(e.zoom,r),angle:e.angle,width:n,height:r}}get unit(){return i8(this.view.zoom,this.height)}raster(e,t){return e.unit===t.unit&&e.angle===t.angle&&e.width===t.width&&e.height===t.height}same(e,t){if(!this.raster(e,t)||!n9(e.parameter,this.parameter))return!1;let n=Math.max(e.bits,t.bits);return V(e.x,e.bits,n)===V(t.x,t.bits,n)&&V(e.y,e.bits,n)===V(t.y,t.bits,n)}offset(e,t){return function(e,t,n){if(n.e<=-33554432)return[0,0];let r=n.e-e;if(r>60)return[1/0,1/0];let i=2**r,a=Math.cos(t),o=Math.sin(t);return[i*(a*n.x+o*n.y),i*(o*n.x-a*n.y)]}(t.unit,t.angle,o8(e.x,e.y,e.bits,t.x,t.y,t.bits))}usable(e,t){let n=o8(t.x,t.y,t.bits,e.x,e.y,e.bits),r=n.e+Math.log2(Math.hypot(n.x,n.y)||2**-1e3),i=t.unit+Math.log2(Math.hypot(t.width,t.height)/2);return e.bits+t.unit<24||r-t.unit>Math.log2(_7)?!1:Math.max(r,i)+1<=e.reach}room(e,t){let n=o8(t.x,t.y,t.bits,e.x,e.y,e.bits),r=n.e+Math.log2(Math.hypot(n.x,n.y)||2**-1e3)-t.unit,i=r<Math.log2(Math.hypot(t.width,t.height))?1/0:Math.log2(_7)-r;return Math.min(i,e.bits+t.unit-24)}limitIn(){let e=(Math.min(this.ceiling,this.dark)-this.view.zoom)*2,t=(this.werk.waiting??this.werk.reference)?.tag;return t&&(e=Math.min(e,this.room(t,this.target(this.view,1))*2.5)),Math.max(e,0)}settle(){if(this.lauf)return;let e=this.target(this.view,1),t=this.newest(e);if(!t||!t.complete)return;let[n,r]=this.offset(e,t),i=Math.round(n),a=Math.round(r);if(Math.max(Math.abs(n-i),Math.abs(r-a))<1e-4||Math.max(Math.abs(i),Math.abs(a))>1e6)return;let o=a8(t.unit,t.angle,i,a);this.view.x=V(t.x,t.bits,this.view.bits)+B(o.x,o.e,this.view.bits),this.view.y=V(t.y,t.bits,this.view.bits)+B(o.y,o.e,this.view.bits)}newest(e,t=this.parameter){let n=null;for(let r of this.layers)r.used&&r!==this.lauf&&n9(r.parameter,t)&&this.raster(r,e)&&(!n||r.serial>n.serial)&&(n=r);return n}deliver(){this.rechner instanceof u7&&this.rechner.failed&&(this.rechner.dispose(),this.rechner=new l7);let e=this.rechner.take();e&&(e.art??`mandelbrot`)===this.artJetzt&&(this.buildTime+=($((performance.now()-this.lastOrder)/1e3,0,10)-this.buildTime)*.5,this.werk.setReference(e.ref,e.last,e.escaped,e.table,{x:e.x,y:e.y,bits:e.bits,reach:e.reach,limit:e.limit,parameter:e.parameter??[0,0]},e))}track(e){let t=this.werk.progress;if(!t||t.call===this.lastCall)return;this.lastCall=t.call,t.ms>=0&&(this.gpuMs=t.ms),t.ms>0&&t.delta>0&&(t.delta>.5*this.werk.slots*t.kSmall?this.rate=$(this.rate+(t.delta/t.ms-this.rate)*.15,2e5,5e7):t.old>0&&t.kBig>2*t.kSmall&&t.ms>.3&&(this.seq=$(Math.max(t.ms/t.kBig,this.seq*.98),1e-4,.005)));let n=this.lauf;if(!n||t.gen!==this.werk.gen)return;n.solid=this.werk.solid;let r=this.werk.missing;if(!(r>0&&!(this.gedreht&&r<.015*n.width*n.height))){if(n.complete=!0,n.partial=r>0,r>0?n.maxiter=0:n.solid=1,!this.laufReuse){let r=(e-this.laufStart)/1e3-2*this.frame;this.genTime+=($(r,.02,2)-this.genTime)*.5,this.stepsPerPixel+=(t.steps/(n.width*n.height)-this.stepsPerPixel)*.5}this.coarseReads===0&&(this.ungemessen=n),this.lauf=null,this.hunts=0}}tend(e){if(this.rechner.busy&&this.ordered===this.artJetzt||this.werk.uploading)return;let t=this.motion.moving,n=$(.7+1.5*this.buildTime,.7,6),r=t?this.motion.predict(this.view,n,this.height,this.limitIn(),p7):this.view,i=this.target(this.view,1),a=this.target(r,1),o=this.werk.waiting,s=o??this.werk.reference,c=this.stat,l=c!==null&&c.s.best>=0&&this.werk.gen-c.gen<=1,u=0;if(!s||!n9(s.tag.parameter,this.parameter))u=1;else if(!this.usable(s.tag,a)||this.room(s.tag,a)<2)u=2;else if(!s.escaped&&s.last<this.maxiter)u=3;else if(!this.einerGenuegt&&!o&&s.escaped&&l&&e-this.lastOrder>400){let e=c.s;e.bestInside||e.bestNu+c.nBase>s.last*1.05?u=4:e.pending>0&&this.hunts<2&&(u=5)}if(!u)return;u===5&&this.hunts++;let d=0n,f=0n,p=!1;if(u===3&&s)({x:d,y:f}=s.tag),d=V(d,s.tag.bits,a.bits),f=V(f,s.tag.bits,a.bits),p=!0;else if(l){let[e]=o7(c.width,c.height),t=a8(c.unit,c.angle,c.s.best%e*8+.5-c.width/2,Math.floor(c.s.best/e)*8+.5-c.height/2);d=V(c.x,c.bits,a.bits)+B(t.x,t.e,a.bits),f=V(c.y,c.bits,a.bits)+B(t.y,t.e,a.bits);let[n,r]=this.offset({x:d,y:f,bits:a.bits},a);p=Math.abs(n)<a.width*.6&&Math.abs(r)<a.height*.6}if(!p){if(u>=4)return;let e=this.motion.focus,n=a8(this.unit,this.view.angle,t?e[0]:0,t?e[1]:0);d=V(this.view.x,this.view.bits,a.bits)+B(n.x,n.e,a.bits),f=V(this.view.y,this.view.bits,a.bits)+B(n.y,n.e,a.bits)}let m=Math.min(i.unit,a.unit),h=Math.max(i.unit,a.unit),g=Math.max(64,Math.ceil((-m+56)/32)*32),_=h+Math.log2(Math.hypot(i.width,i.height))+4;this.ordered=this.artJetzt,this.rechner.order({id:++this.orders,x:V(d,a.bits,g),y:V(f,a.bits,g),bits:g,limit:this.maxiter,reach:_,art:this.artJetzt,parameter:this.parameter}),this.lastOrder=e,this.restart=u>=4}get einerGenuegt(){return this.artJetzt===`julia`||this.artJetzt===`newton`}plan(e,t){let n=this.werk.waiting??this.werk.reference;if(!n)return;let r=this.gedreht,i=this.motion.moving||r,a=n.escaped?this.maxiter:Math.min(this.maxiter,n.last),o=this.limitIn(),s=this.lauf;if(s){let e=Math.max(this.genTime-(t-this.laufStart)/1e3,0),n=this.target(i?this.motion.predict(this.view,e,this.height,o,p7):this.view,this.laufScale);if((r||n9(s.parameter,this.parameter))&&!this.stale(s,n,i,a))return;this.lauf=null}if(!r&&!n9(n.tag.parameter,this.parameter))return;let c=i?this.motionScale(r):1,l=this.target(i?this.motion.predict(this.view,.85*this.genTime,this.height,o,p7):this.view,c);if(!this.usable(n.tag,l))return;Math.abs(this.gang.nu0-this.nBase)>3e4&&(this.nBase=Math.floor(this.gang.nu0));let u=null,d=this.newest(l,n.tag.parameter),f=null;if(d&&d.nBase===this.nBase&&d.maxiter>=a){let[e,t]=this.offset(l,d),n=Math.round(e),r=Math.round(t);if(Math.abs(n)<l.width&&Math.abs(r)<l.height){if(d.complete&&n===0&&r===0)return;if(d.maxiter===a){let e=a8(d.unit,d.angle,n,r);l.x=V(d.x,d.bits,l.bits)+B(e.x,e.e,l.bits),l.y=V(d.y,d.bits,l.bits)+B(e.y,e.e,l.bits),u={layer:d.buffer,shift:[n,r]},f=d}}}let p=null;for(let e of this.layers)e!==f&&(!p||!e.used&&p.used||e.used===p.used&&e.serial<p.serial)&&(p=e);if(!p)return;let m=n.tag,h=this.motion.focus,g=l.height/this.height;this.werk.begin(e,{layer:p.buffer,width:l.width,height:l.height,lage:{offset:o8(l.x,l.y,l.bits,m.x,m.y,m.bits),unit:l.unit,angle:l.angle},maxiter:this.maxiter,nBase:this.nBase,focus:[l.width/2+h[0]*g,l.height/2+h[1]*g],useBla:!0,previous:u}),Object.assign(p,l,{nBase:this.nBase,maxiter:this.werk.maxiter,solid:16,partial:!0,used:!0,complete:!1,serial:++this.serial,parameter:m.parameter}),this.lauf=p,this.laufStart=t,this.laufCall=this.werk.calls,this.laufReuse=u!==null,this.laufScale=c,this.coarseReads=0,this.coarseEarly=!1,this.restart=!1}stale(e,t,n,r){if(e.maxiter<r||this.restart&&this.werk.waiting)return!0;let[i,a]=this.offset(t,e);if(!n)return this.laufScale!==1||!this.raster(e,t)||Math.max(Math.abs(i),Math.abs(a))>.5001;let o=e.unit+Math.log2(e.height)-t.unit-Math.log2(t.height);return Math.abs(o)>.8||Math.abs(e.angle-t.angle)>.3||Math.max(Math.abs(i)/e.width,Math.abs(a)/e.height)>.45}motionScale(e){let t=this.rate*this.budgetMs/this.frame,n=this.stepsPerPixel*this.lw*this.lh/t;return e?$(Math.round(Math.sqrt(.02/n)*8)/8,.25,1):$(Math.round(Math.sqrt(.3/n)*8)/8,.5,1)}compute(e,t){let n=this.werk,r=n.progress,i=this.rate*this.budgetMs,a=this.budgetMs/this.seq,o=$(i/n.slots,16,Math.min(4096,a)),s=r?r.old:0,c=s>0?$(.5*i/s,o,a):o,l=!r||n.unclaimed>0?48:0,u=n.step(e,c,o,l);u&&t.push(u);let d=this.lauf;if(!r||!d||this.coarseBusy)return;let f=n.counts[0],p=n.calls-this.laufCall,m=r.done[0]>=f,h=!m&&p>=6&&(r.done[0]>=.97*f||p>=12);(this.coarseReads===0?m||h:m&&this.coarseEarly)&&this.messen(e,t,d,m)}messen(e,t,n,r){let{werk:i,jumps:a}=this,o=i.readCoarse(e);if(!o)return;this.coarseReads++,this.coarseEarly=!r,this.coarseBusy=!0;let s={x:n.x,y:n.y,bits:n.bits,unit:n.unit,angle:n.angle,width:n.width,height:n.height,nBase:n.nBase,maxiter:n.maxiter,gen:i.gen,early:!r};t.push(()=>{o().then(e=>{if(this.coarseBusy=!1,this.disposed||i!==this.werk||a!==this.jumps||s.gen!==i.gen&&!this.einerGenuegt)return;let[t,n]=o7(s.width,s.height);this.learn({...s,s:function(e,t,n){let r=new Float32Array(e.buffer,e.byteOffset,e.length),i=t*n,a=Math.max(1,Math.floor(i/6e3)),o=new Float32Array(Math.ceil(i/a)),s=0,c=0,l=0,u=-1,d=-1/0,f=!1,p=1/0,m=0,h=-1,g=1/0,_=-1,v=e=>(e%t-t/2)**2+(Math.floor(e/t)-n/2)**2;for(let t=0;t<i;t++){let n=e[t*2+1]&ax;if(n===0||n===3){m++;let e=v(t);e<g&&(g=e,h=t);continue}if(c++,n===2){l++;let e=v(t);e<p&&(p=e,u=t,f=!0);continue}let i=r[t*2];i>d&&(d=i,_=t),t%a===0&&(o[s++]=i)}if(f||(u=h>=0&&c>0?h:_),s===0)return{count:c,inside:c?l/c:0,low:0,mid:0,high:0,pending:m,best:u,bestInside:f,bestNu:d};let y=o.subarray(0,s).sort(),b=e=>y[Math.min(s-1,Math.floor(e*s))];return{count:c,inside:l/c,low:b(.01),mid:b(.5),high:b(.995),pending:m,best:u,bestInside:f,bestNu:d}}(e,t,n)})},()=>{this.coarseBusy=!1})})}learn(e){this.stat=e;let t=e.s,n=t.count-Math.round(t.inside*t.count);n>0?this.gang.aim(t.low+e.nBase,t.mid+e.nBase):!this.gang.ready&&t.count>0&&this.gang.aim(e.nBase,e.nBase+8);let r=t.high+e.nBase,i=this.maxiter;n>0&&r>.6*e.maxiter?i=Math.max(i,2**Math.ceil(Math.log2(r*2.5))):n===0&&t.count>0&&e.maxiter>=this.maxiter&&this.maxiter<(this.einerGenuegt?1e4:1e5)+500*Math.max(this.view.zoom,0)?i=this.maxiter*2:n>0&&r<.08*this.maxiter&&(i=this.maxiter/2),i=$(i,h7,g7),n>0&&r>1258291.2?this.ceiling=Math.min(this.ceiling,this.view.zoom+.5):this.view.zoom<this.ceiling-4&&(this.ceiling=1/0),n===0&&t.count>0&&!e.early&&t.pending===0?this.dark=Math.min(this.dark,this.view.zoom+.5):n>0&&(this.dark=1/0),this.maxiter=i}get key(){return this.keyOf(this.artJetzt)}keyOf(e){return+(this.farben.relief>0)|(this.farben.edge>0?2:0)|(e===`newton`?4:0)|(e===`schiff`?8:0)}describe(e){return{label:`tiefenzoom zeigen`,layout:`auto`,vertex:{module:this.module,entryPoint:`vs_full`},fragment:{module:this.module,entryPoint:`fs_zeigen`,targets:[{format:this.format}],constants:{USE_RELIEF:e&1,USE_EDGE:e>>1&1,NEWTON:e>>2&1,GLUT:e>>3&1}},primitive:{topology:`triangle-list`}}}zuSehen(){let e=this.layers.filter(e=>e.used).sort((e,t)=>t.serial-e.serial);if(!this.einerGenuegt)return e;let t=e.find(e=>e.complete)??e[0];return t?e.filter(e=>n9(e.parameter,t.parameter)):e}present(e){let t=this.key,n=this.pipelines.get(t);n||(n=this.device.createRenderPipeline(this.describe(t)),this.pipelines.set(t,n)),this.bind&&this.bindOf===n||(this.bind=this.device.createBindGroup({layout:n.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.uniform}},...this.layers.map((e,t)=>({binding:t+1,resource:{buffer:e.buffer}}))]}),this.bindOf=n);let r=this.farben,i=(e=>gn(e.palette))(r),a=this.data,o=new Uint32Array(a.buffer),s=this.unit;a.fill(0),a[0]=this.width,a[1]=this.height,a[3]=this.gang.spread,a.set(i.a,4),a[7]=r.density,a.set(i.b,8),a[11]=((r.offset+Math.max(this.view.zoom,0)*ix+this.wander)%1+1)%1,a.set(i.c,12),a[15]=r.saturation,a.set(i.d,16),a[19]=r.brightness,a.set([.004,.004,.008],20),a[23]=r.relief,a[24]=-.7071,a[25]=-.7071,a[26]=Math.max(r.edge,.01),a[27]=1;let c=0;if(this.gang.ready){let e=this.zuSehen();for(let t of e){let[e,n]=this.offset(this.view,t);if(!(Math.abs(e)<1e6&&Math.abs(n)<1e6))continue;let r=2**$(t.unit-s,-40,40),i=t.angle-this.view.angle,l=Math.cos(i)/r,u=Math.sin(i)/r;a.set([l,u,-u,l,t.width/2+e,t.height/2+n,t.width,t.height,t.nBase-this.gang.nu0,r,t.complete?1:t.solid,this.view.angle,+!!t.partial],32+t.index*16),o[28+c++]=t.index}}o[2]=c,this.device.queue.writeBuffer(this.uniform,0,a);let l=e.beginRenderPass({colorAttachments:[{view:this.context.getCurrentTexture().createView(),loadOp:`clear`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:1}}],timestampWrites:this.zeit?.writes});l.setPipeline(n),l.setBindGroup(0,this.bind),l.draw(3),l.end()}},o9=e=>e===`mandelbrot`?`mandelnaut.tiefenzoom.1`:`mandelnaut.tiefenzoom.${e}.1`,s9=`Mausrad zoomt · ziehen verschiebt · Leertaste: Dauerfahrt · 1 bis 9: Orte · P: Palette · O: Ort merken · Esc: Menü`;function c9(e){try{let t=JSON.parse(localStorage.getItem(o9(e))??`null`);if(typeof t==`object`&&t)return{...t,art:e}}catch{}return{art:e,farben:{}}}var l9=class e{zoom;canvas;control=null;size;share=1;cursor=null;ticket=0;wunschC=null;static async open(t,n,r,i,a=`mandelbrot`){let o=[i.width,i.height];return new e(await a9.create(t,n,r,o,{zustand:c9(a)}),i,o)}get art(){return this.zoom.art}async setArt(e){e===this.art?this.ticket++:(await this.springe(e,()=>c9(e)),this.wunschC&&this.art===`julia`&&(this.zoom.setParameter(`julia`,this.wunschC),this.wunschC=null))}get juliaC(){return this.wunschC??this.zoom.parameterVon(`julia`)}set juliaC(e){this.art===`julia`?this.zoom.setParameter(`julia`,e):this.wunschC=[e[0],e[1]]}get parameter(){return this.zoom.parameter}constructor(e,t,n){this.zoom=e,this.canvas=t,this.size=n}start(){this.control??=new i5(this.canvas),this.share=1,this.canvas.style.cursor=`crosshair`}stop(){this.control?.dispose(),this.control=null,this.canvas.style.cursor=``,this.store()}store(){try{localStorage.setItem(o9(this.art),JSON.stringify(this.zoom.save()))}catch{}}go(e){return this.springe(i9(e),()=>e)}async springe(e,t){let n=++this.ticket;this.zoom.bereit(e)||await this.zoom.lade(e),n===this.ticket&&(e!==this.art&&this.store(),this.zoom.restore(t()),this.control&&(this.control.fahrt=!1))}frame(e,t){let{zoom:n,canvas:r}=this;(r.width!==this.size[0]||r.height!==this.size[1])&&(this.size=[r.width,r.height],n.resize(r.width,r.height)),this.share=e>t*1.6?Math.max(.25,this.share*.85):Math.min(1,this.share+e*2e-5);let i=n.stand.zeigenMs>=0?n.stand.zeigenMs:t*.1;n.budgetMs=Math.max(.4,Math.min(12,(.7*t-i-.4)*this.share));let a=this.control?.take()??f8;return this.cursor=a.cursor,n.update(e/1e3,a),n.render(),n.stand}key(e){let{farben:t}=this.zoom,n=/^(?:Digit|Numpad)([1-9])$/.exec(e);if(n){let e=il(this.art).orte[Number(n[1])-1];return e?(this.go({...e.zustand,farben:t}),e.name):null}switch(e){case`KeyP`:{let e=N[(N.findIndex(e=>e.id===t.palette)+1)%N.length];return t.palette=e.id,G(`Palette: {name}`,{name:G(e.name)})}case`KeyH`:return t.relief=t.relief>0?0:Q.relief[2],t.relief>0?`Licht an`:`Licht aus`;case`KeyK`:return t.edge=t.edge>0?0:Q.edge[2],t.edge>0?`Fäden an`:`Fäden aus`;default:return null}}dispose(){this.stop(),this.zoom.dispose()}},u9=8294400,d9=.5,f9=[1,.86,.62],p9=.6,m9=1.6,h9=.012,g9=300,_9=class e{scene;renderer;flight;home;input;canvas;performance;store;panel;menu;side;corner;tour;sound;music;arrival=null;zoomBefore=0;sideAt=0;escape=!1;hint;keyboard;photoView;photo=null;wheel=new no;ui;lights=new ls;systemCalm=matchMedia(`(prefers-reduced-motion: reduce)`);toast;resolution;mode=`menue`;started=!1;busy=!1;nextWorld=mi();intro=null;menuTime=0;wander=0;foldAngle=0;track;bench=null;pinned=null;size=[1,1];last=0;running=!0;pacer=new ou;lastTick=0;depth;drift;driftHint;warning;arriving=new hv;arrivingHint;preparing=!1;rising={scale:0,at:0,still:!0};steer=0;driftPaused=!1;spots=new au;spotsView;wantPicture=!1;wantSpot=!1;zoom=null;cleanup=new AbortController;static async start(t,n,r){let i=await f0.create(t,n),a=new la,o=pm(new URLSearchParams(location.search).get(`fraktal`)??a.general.last)??lm[0],s=fm(o);s!==null&&hi(a.general,s);let c=l0(o,a.look(o));return await i.prepare(c),new e(i,c,a,n,r)}constructor(e,t,n,r,i){this.renderer=e,this.scene=t,this.store=n,this.canvas=r,this.ui=i,this.home=t.place,this.track=x(t.fractal,t.place),this.flight=new is(t.fractal,t.place),this.drift=this.newDrift(t.fractal),this.resolution=new u({budgetMs:1e3/60,min:.3,max:1,start:d9}),this.input=new io(r,this.cleanup.signal),this.input.onKey=e=>this.key(e),this.input.onKeyUp=e=>this.keyUp(e),this.input.onWheel=e=>this.setSpeed(e),this.input.onLockChange=e=>{!e&&this.mode===`flug`&&this.pause()},this.toast=new sh(i),this.sound=new t6(this.cleanup.signal),this.sound.bindUi(i,this.cleanup.signal),this.music=new u6(i6,r6,n.general,{changed:()=>n.save(),playing:e=>this.sound.duck(e),failed:e=>this.toast.show(e,4e3)}),this.sound.onWake=()=>this.music.wake(),this.corner=new uh(i),this.tour=new nv(i),this.depth=new dh(i),this.driftHint=new ch(i,`Treiben lassen · T oder Steuern beendet`),this.arrivingHint=new lh(i),this.hint=new e3(i),n.general.speed=eo(n.general.speed),this.panel=new uv(i,{look:e=>this.lookChanged(e),randomColors:()=>{this.scene.look.palette=nr(Math.random),this.lookChanged(!1),this.panel.sync()},surprise:()=>this.setLook(na(this.scene.fractal)),reset:()=>this.setLook(ta(this.scene.fractal)),world:e=>void this.goWorld(e)}),this.usePanel(),this.performance=new g0(i,e.gpu,()=>void this.runBench()),this.performance.toggle(new URLSearchParams(location.search).has(`leistung`));let a=n.general.world;this.menu=new _4(i,lm,{fractal:dm(a),seed:a},{enter:e=>void this.enter(e),show:e=>void this.choose(e),resume:()=>void this.resume(),spots:()=>this.showSpots(),zoom:e=>void this.enterZoom(e),sound:()=>this.toggleSound(),controls:()=>this.keyboard.show(!1)}),this.menu.setSpots(this.spots.spots.length),this.side=new db(i,lm,n.general,this.music.root,{resume:()=>void this.resume(),menu:()=>this.setMode(`menue`),picture:()=>this.wantPicture=!0,photo:()=>this.openPhoto(),remember:()=>this.wantSpot=!0,travel:e=>void this.travel(e),spot:e=>void this.openSpot(e),spots:()=>this.showSpots(),fullscreen:()=>void this.toggleFullscreen(),general:()=>this.generalChanged(),controls:()=>this.keyboard.show(this.inZoom),calm:()=>this.calm,zoomKey:e=>void this.zoomKey(e),parameter:e=>this.zoom?.zoom.setParameter(this.zoom.art,e),zoomPlace:e=>{this.zoomKey(`Digit${e+1}`)&&this.mode===`zoompause`&&this.setMode(`zoom`)}}),this.side.setWorld(dm(a).name,a),this.useTour(),this.spotsView=new d6(i,{open:e=>void this.openSpot(e),remove:e=>this.changeSpots(e,()=>this.spots.remove(e.id)),pin:(e,t)=>this.changeSpots(e,()=>this.spots.pin(e.id,t)),close:()=>this.setMode(this.mode)}),this.keyboard=new e8(i),this.photoView=new ey(i,{change:e=>{e&&this.photo&&(this.renderer.tuning.fine=this.photo.set.fine,this.applyStructure())},focus:()=>this.sharpen(),take:()=>this.wantPicture=!0,close:()=>this.pause()}),this.warning=new dv(i,{calm:e=>{n.general.calm=e,this.generalChanged()},close:e=>{n.general.warned=!e,n.save()}}),this.systemCalm.addEventListener(`change`,()=>this.generalChanged(),{signal:this.cleanup.signal}),addEventListener(`pagehide`,()=>{n.flush(),this.inZoom&&this.zoom?.store()},{signal:this.cleanup.signal}),this.generalChanged(),this.setMode(`menue`),n.general.warned||this.warning.show(this.calm),this.warm();let o=[0,0];r.addEventListener(`pointerdown`,e=>o=[e.clientX,e.clientY]),r.addEventListener(`click`,e=>{Math.hypot(e.clientX-o[0],e.clientY-o[1])>5||(this.side.open?this.resume():this.mode===`foto`&&this.focusAt(e.clientX/r.clientWidth,e.clientY/r.clientHeight))}),document.addEventListener(`visibilitychange`,()=>document.hidden&&this.mode===`flug`&&this.pause(),{signal:this.cleanup.signal});let s=new ResizeObserver(e=>{let t=e[0].devicePixelContentBoxSize?.[0],n=t?t.inlineSize:r.clientWidth*devicePixelRatio,i=t?t.blockSize:r.clientHeight*devicePixelRatio,a=Math.min(1,Math.sqrt(u9/Math.max(1,n*i)));this.size=[Math.max(16,Math.round(n*a)),Math.max(16,Math.round(i*a))]});s.observe(r),this.cleanup.signal.addEventListener(`abort`,()=>s.disconnect()),requestAnimationFrame(this.frame)}stop(){this.running=!1,this.cleanup.abort(),this.store.flush(),this.input.release(),this.zoom?.dispose(),this.zoom=null}get calm(){return this.store.general.calm??this.systemCalm.matches}get inZoom(){return this.mode===`zoom`||this.mode===`zoompause`}setMode(e){let t=this.mode,n=e===`pause`||e===`zoompause`;this.inZoom&&e!==`zoom`&&e!==`zoompause`&&(this.zoom?.stop(),this.last=0),t===`zoom`&&e===`zoompause`&&this.zoom?.stop(),t===`flug`&&(e===`pause`||e===`foto`)?this.driftPaused=this.drift.active:e!==`flug`&&e!==`pause`&&e!==`foto`&&(this.driftPaused=!1),e!==`foto`&&this.endPhoto(),n!==(t===`pause`||t===`zoompause`)&&(this.sideAt=performance.now()),this.escape=!1;let r=this.inZoom;this.mode=e,this.announce(t,e),r!==this.inZoom&&this.useTour(),this.performance.setFlat(this.inZoom),this.input.capture=e===`flug`,this.menu.hide(),this.spotsView.hide(),this.keyboard.hide(),this.panel.dock(null),n||this.side.hide(),this.music.visible=n,this.showDisplays(),e!==`flug`&&(this.stopDrift(),this.panel.toggle(!1),this.hint.hide(),this.input.clear(),this.input.release(),e===`zoom`?(this.zoom?.start(),this.canvas.focus({preventScroll:!0}),t!==`zoompause`&&this.toast.show(s9,9e3)):e!==`foto`&&(n?this.showSide():(this.lights.clear(),this.renderer.resetHistory(),this.menu.show(this.scene.fractal,this.started))))}announce(e,t){let{arrival:n}=this;if(this.arrival=null,this.sound.ambience(t===`menue`?1:.75),e===t)return;let r=e=>e===`pause`||e===`zoompause`;n?this.sound.play(n):r(t)?this.sound.play(`auf`):t===`menue`?this.sound.play(`heim`):e===`menue`?this.sound.play(`start`):r(e)&&this.sound.play(`zu`)}showSide(){let e=this.inZoom?this.zoom:null,{fractal:t}=this.scene;e||this.panel.dock(this.side.slot),this.side.show({title:e?il(e.art).name:t.name,zoom:e&&{art:e.art,parameter:e.parameter},current:e?al(e.art):fm(t)===null?t.id:`neuland`,spots:this.spots.spots,known:this.knownWorld})}knownWorld=e=>ol(e)!==null||ar(e)!==null||lm.some(t=>t.id===e);showDisplays(){let{general:e}=this.store,t=this.mode===`flug`||this.mode===`zoom`;this.corner.show(t&&e.corner);let n=this.mode!==`menue`&&this.mode!==`foto`;this.tour.calm=this.calm,this.tour.show(n&&e.guide,n&&e.numbers)}useTour(){if(this.inZoom&&this.zoom){let{zoom:e}=this,t=__[e.art];return this.tour.use(il(e.art).name,t,()=>t.formel(e.parameter))}let{fractal:e}=this.scene,t=m_[e.id]??h_;this.tour.use(e.name,t,()=>t.formel(this.scene.look.shape))}fly(){this.input.clear(),this.setMode(`flug`),this.started=!0,this.canvas.focus({preventScroll:!0});let{general:e}=this.store;e.introduced||(e.introduced=!0,this.store.save(),this.hint.show())}async lock(){await this.input.lock()||this.mode===`flug`&&this.toast.show(`Die Maus ließ sich nicht einfangen. Zum Umsehen ziehen.`,5e3)}async enter(e){if(this.busy||this.bench)return;let t=this.lock();if(!await this.choose(e)||this.mode!==`menue`)return;let n=this.menuCamera();this.flight.reset(),this.lights.clear(),this.renderer.resetHistory(),this.intro=this.calm?null:{from:n,age:0},this.fly(),await t}async enterZoom(e){if(this.busy||this.bench)return!1;if(this.zoom?.art!==e){this.busy=!0,this.menu.busyZoom(e);try{let{renderer:t}=this;this.zoom?await this.zoom.setArt(e):this.zoom=await l9.open(t.gpu.device,t.context,t.format,this.canvas,e)}catch{this.toast.show(`Der Tiefenzoom ließ sich nicht starten.`,5e3)}this.busy=!1,this.menu.busyZoom(null)}return this.zoom?.art!==e||this.mode===`flug`||this.bench?!1:(this.setMode(`zoom`),this.useTour(),this.arriving.begin(performance.now()),!0)}async resume(){if(this.busy||this.bench)return;if(this.mode===`zoompause`)return this.setMode(`zoom`);let e=this.driftPaused;this.busy=!0,this.side.busy(!0),await this.lock(),this.busy=!1,this.renderer.resetHistory(),this.fly(),e&&!this.drift.active&&this.toggleDrift()}async travel(e){if(this.busy||this.bench)return;if(typeof e==`string`&&e!==`neuland`){if(this.inZoom&&this.zoom?.art===e)return this.setMode(`zoom`);this.side.busy(!0),this.arrival=`start`,await this.enterZoom(e)||(this.side.busy(!1),this.arrival=null);return}let t=e===`neuland`?dm(this.store.general.world):e,n=this.lock();this.busy=!0,this.side.busy(!0);let r=await this.choose(t);this.busy=!1,this.side.busy(!1),r?(this.flight.reset(),this.intro=null,this.lights.clear(),this.renderer.resetHistory(),this.arrival=`start`,this.fly(),await n):n.then(()=>this.mode!==`flug`&&this.input.release())}async choose(e,t=!1){if(e===this.scene.fractal&&!t)return!0;if(this.bench)return!1;let n=l0(e,this.store.look(e));if(this.menu.busy(e),this.arriving.begin(performance.now()),this.preparing=!0,!await this.renderer.prepare(n).catch(e=>{throw this.preparing=!1,e}))return!1;this.preparing=!1,this.menu.busy(null),Object.assign(this.scene,n),this.home=n.place,this.track=x(e,n.place);let{speed:r,firstPerson:i,reducedMotion:a}=this.flight;return this.flight=Object.assign(new is(e,n.place),{speed:r,firstPerson:i,reducedMotion:a}),this.stopDrift(),this.drift=this.newDrift(e),this.started=!1,this.lights.clear(),this.renderer.resetHistory(),this.usePanel(),this.useTour(),this.menu.mark(e),this.mode===`pause`&&this.showSide(),this.store.general.last=e.id,this.store.save(),this.warm(),!0}usePanel(){let{fractal:e,look:t}=this.scene;this.panel.use(e,t);let n=fm(e);this.panel.setWorld(n===null?null:{seed:n,name:e.name,back:this.store.general.worlds.length>0})}async goWorld(e){if(this.bench||this.inZoom)return;let{general:t}=this.store;if(e===`zurueck`){if(function(e){let t=e.worlds.pop();return t===void 0?null:(e.world=t,t)}(t)===null)return}else{let n=e===`neu`?this.nextWorld:e;if(n===t.world&&fm(this.scene.fractal)===n)return;hi(t,n),e===`neu`&&(this.nextWorld=mi())}let n=t.world,r=dm(n);this.menu.setWorld(r,n),this.side.setWorld(r.name,n),this.store.has(r)||this.store.setLook(r,this.worldLook(r)),this.store.save();let i=this.mode===`flug`||this.mode===`pause`,a=this.drift.active;await this.choose(r)&&(i&&(this.mode===`flug`||this.mode===`pause`)&&(this.started=!0,this.intro=null,a&&this.mode===`flug`&&!this.drift.active&&this.toggleDrift()),this.toast.show(G(`{name} · Welt {n}`,{name:r.name,n:K(n)}),3500),this.sound.play(`welt`))}worldLook(e){return this.store.has(e)||fm(this.scene.fractal)===null?this.store.look(e):function(e,t){let{brightness:n,saturation:r,wander:i}=t;return{...ta(e),brightness:n,saturation:r,wander:i,effects:structuredClone(t.effects)}}(e,this.scene.look)}warm(){let{fractal:e,look:t}=this.scene,n=[t.shape,...e.params.map((e,n)=>t.shape.map((t,r)=>r===n?t===e.min?e.max:e.min:t))].map(e=>({...this.scene,place:C(e)})),r=Object.keys(t.effects).map(e=>{let n=structuredClone(t.effects),r=n[e];return r.on=!r.on,{...this.scene,look:{...t,effects:n}}}),i=[...n,...r],a=fm(e);if(a!==null){for(;this.nextWorld===a;)this.nextWorld=mi();let e=dm(this.nextWorld);i.unshift(l0(e,this.worldLook(e)))}this.renderer.warm(i)}setLook(e){this.scene.look=e,this.usePanel(),this.lookChanged(!0)}openPhoto(){if(this.busy||this.bench||this.mode!==`pause`&&this.mode!==`flug`)return;this.intro=null,this.setMode(`foto`);let e=gv();this.photo={set:e,look:this.scene.look};let t=structuredClone(this.scene.look);t.effects.spur.on=t.effects.partikel.on=!1,this.scene.look=t,this.resolution.fixed=1,this.renderer.tuning.fine=e.fine,this.usePanel(),this.panel.dock(this.photoView.slot,!0),this.photoView.show(e),this.applyStructure()}endPhoto(){let{photo:e}=this;this.photoView.hide(),e&&(this.photo=null,this.scene.look=e.look,this.resolution.fixed=null,this.renderer.tuning.fine=1,this.usePanel(),this.applyStructure())}sharpen(){let{unschaerfe:e}=this.scene.look.effects;e.on||(e.on=!0,this.panel.sync(),this.applyStructure())}focusAt(e,t){let{photo:n,flight:r}=this;if(!n)return;let{pos:a,right:o,up:s,fwd:l,fov:u}=r.camera(0),d=Math.tan(u/2),f=d*this.size[0]/this.size[1],p=P(P(l,I(o,(2*e-1)*f)),I(s,(1-2*t)*d)),m=I(p,1/i(p)),h=r.scale*r0,g=0,_=!1;for(let e=0;e<400&&g<h*40&&!_;e++){let e=this.scene.fractal.distance(P(a,I(m,g)),r.place);_=e<g*.001,g+=e}_&&(n.set.focus=c(g/h,.2,12),this.photoView.show(n.set),this.sharpen())}lookChanged(e){this.photo||this.store.setLook(this.scene.fractal,this.scene.look),e&&this.applyStructure()}async applyStructure(){let{scene:e}=this,t=C([...e.look.shape]);await this.renderer.prepare({...e,place:t})&&(this.photo||(this.home=t,this.flight.setShape(t.shape),this.warm()))}generalChanged(){let{general:e}=this.store;this.flight.speed=e.speed,this.flight.reducedMotion=this.calm,this.input.sensitivity=e.sensitivity,this.depth.enable(e.depth),this.sound.configure({on:e.sound,effects:e.effects,ambience:e.ambience}),this.music.sync(),this.menu.setSound(e.sound),this.showDisplays(),this.side.sync(),this.store.save()}toggleSound(){let{general:e}=this.store;e.sound=!e.sound,this.generalChanged(),this.toast.show(e.sound?`Ton an`:`Ton aus`,1600),this.sound.play(`an`)}skip(e){if(i6.length===0)return;e>0?this.music.next():this.music.previous();let t=i6.find(e=>e.id===this.store.general.track);t&&this.toast.show(G(`Musik: {titel}`,{titel:t.titel}),2200)}pause(){this.setMode(`pause`)}get settled(){return performance.now()-this.sideAt>g9}keyUp(e){e===`Escape`&&this.escape&&(this.escape=!1,this.mode===`pause`&&this.resume())}setSpeed(e){if(this.mode!==`flug`)return;let{general:t}=this.store,n=this.wheel.turn(t.speed,e,performance.now());n!==t.speed&&(t.speed=n,this.generalChanged(),this.sound.play(`tick`)),this.toast.show(G(`Tempo {n}`,{n:oh(_a(n)/100)}))}key(e){switch(e){case`KeyL`:return this.performance.toggle(),!0;case`KeyF`:return this.toggleFullscreen(),!0;case`KeyU`:return this.toggleSound(),!0;case`Comma`:return this.skip(-1),!0;case`Period`:return this.skip(1),!0}if(this.warning.open)return e===`Escape`&&(this.warning.hide(),!0);if(this.keyboard.open)return e===`Escape`&&(this.keyboard.hide(),!0);if(this.bench||this.spotsView.open)return!1;if(this.mode===`foto`)return this.photoKey(e);if(this.mode!==`menue`&&this.displayKey(e))return!0;if(this.inZoom)return this.zoomKey(e);if(e===`KeyB`)return this.wantPicture=!0,!0;if(e===`KeyO`&&this.mode!==`menue`)return this.wantSpot=!0,!0;if(e===`KeyM`&&this.mode!==`menue`)return this.setMode(`menue`),!0;if(e===`KeyN`&&fm(this.scene.fractal)!==null)return this.goWorld(`neu`),!0;if(this.mode===`pause`&&e===`Escape`)return this.escape=this.settled,!0;if(e===`KeyP`&&this.mode!==`menue`)return this.openPhoto(),!0;if(this.mode!==`flug`)return!1;switch(e){case`Escape`:return this.settled&&this.pause(),!0;case`KeyX`:return this.setLook(na(this.scene.fractal)),this.sound.play(`welt`),!0;case`KeyV`:return this.flight.firstPerson=!this.flight.firstPerson,this.sound.play(`klick`),!0;case`KeyT`:return this.toggleDrift(),!0;case`KeyR`:return this.flight.reset(),this.intro=null,this.lights.clear(),this.renderer.resetHistory(),this.drift.active&&this.drift.start(this.flight),this.sound.play(`heim`),!0;default:return!1}}photoKey(e){switch(e){case`Escape`:case`KeyP`:return this.settled&&this.pause(),!0;case`KeyB`:return this.wantPicture=!0,!0;case`KeyH`:return this.photoView.flip(),!0;case`KeyM`:return this.setMode(`menue`),!0;default:return!1}}displayKey(e){let{general:t}=this.store;switch(e){case`KeyG`:t.guide=!t.guide;break;case`KeyI`:t.numbers=!t.numbers;break;case`KeyJ`:return t.guide?(this.tour.next(),this.sound.play(`blatt`),!0):!1;default:return!1}return this.sound.play((e===`KeyG`?t.guide:t.numbers)?`an`:`aus`),this.generalChanged(),!0}zoomKey(e){switch(e){case`Escape`:return this.settled&&this.setMode(this.mode===`zoom`?`zoompause`:`zoom`),!0;case`KeyM`:return this.setMode(`menue`),!0;case`KeyB`:return this.wantPicture=!0,!0;case`KeyO`:return this.wantSpot=!0,!0}let t=this.zoom?.key(e)??null;return t!==null&&/^(Digit|Numpad)/.test(e)&&this.arriving.begin(performance.now()),t!==null&&(this.toast.show(t,2200),this.sound.play(`klick`)),t!==null}newDrift(e){return new gd(e,Math.random,()=>performance.now())}toggleDrift(){if(this.drift.active)return this.sound.play(`aus`),this.stopDrift();this.sound.play(`an`),this.steer=0,this.drift.start(this.flight),this.driftHint.show(!0),this.hint.hide()}stopDrift(){this.drift.stop(),this.driftHint.show(!1)}steering(e,t){let{drift:n}=this;if(!n.turning)return e;n.active&&(this.steer=this.steer*Math.exp(-t/.4)+Math.hypot(e.yaw,e.pitch),i(e.move)>0||e.roll!==0||this.steer>h9)&&this.stopDrift();let r=n.update(t,this.flight);return n.active?r:{...e,yaw:e.yaw+r.yaw,pitch:e.pitch+r.pitch,roll:c(e.roll+r.roll,-1,1)}}takePicture(){this.sound.play(`bild`),function(e,t){return new Promise(n=>{e.toBlob(e=>{if(!e)return n(!1);let r=URL.createObjectURL(e),i=document.createElement(`a`);i.href=r,i.download=t,i.hidden=!0,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),3e4),n(!0)},`image/png`)})}(this.canvas,p0(this.inZoom&&this.zoom?al(this.zoom.art):this.scene.fractal.id)).then(e=>{this.toast.show(e?`Bild gespeichert`:`Das Bild ließ sich nicht speichern.`,e?1800:4e3)})}rememberSpot(){let{fractal:e,look:t}=this.scene,{zoom:n}=this,r=this.inZoom&&n?hl(n.zoom.save(),n.zoom.stand.depth,m0(this.canvas),Date.now()):pl(e,this.flight,t,m0(this.canvas),Date.now(),[this.wander,this.foldAngle]),i=this.spots.add(r);this.menu.setSpots(this.spots.spots.length),this.side.setSpots(this.spots.spots,this.knownWorld),i.ok&&this.sound.play(`ort`),i.ok?this.toast.show(i.dropped.length?`Ort gemerkt. Der älteste ist dafür entfallen.`:`Ort gemerkt`,i.dropped.length?4e3:1800):this.toast.show(`Kein Platz mehr: erst einen Lieblingsort löschen oder lösen.`,5e3)}showSpots(){this.bench||this.mode===`flug`||this.mode===`zoom`||(this.menu.hide(),this.side.hide(),this.spotsView.show(this.spots.spots,this.knownWorld))}changeSpots(e,t){let n=this.spots.spots.findIndex(t=>t.id===e.id);t(),this.menu.setSpots(this.spots.spots.length),this.side.setSpots(this.spots.spots,this.knownWorld),this.spotsView.update(this.spots.spots,Math.max(0,n))}async openSpot(e){if(this.busy||this.bench)return;if(e.kind===`zoom`){this.spotsView.busy(!0),this.side.busy(!0);let t=await this.enterZoom(ol(e.world)??`mandelbrot`);this.spotsView.busy(!1),this.side.busy(!1),t&&(this.zoom?.go(e.view),this.arriving.begin(performance.now()));return}let t=pm(e.world),n=t&&function(e,t){if(e.world!==t.id)return null;let n=e.cell.map(fl);return n.some(e=>e===null)||t.dive.kind!==`endlos`&&(e.level!==0||n.some(e=>e!==0n))?null:{shape:t.params.map((t,n)=>c(e.shape[n]??t.value,t.min,t.max)),level:e.level,cell:n}}(e,t);if(!t||!n){this.toast.show(`Diesen Ort gibt es in dieser Fassung nicht mehr.`,4e3);return}let r=this.lock();this.busy=!0,this.spotsView.busy(!0),this.side.busy(!0);let i=fm(t);i!==null&&(hi(this.store.general,i),this.menu.setWorld(t,i),this.side.setWorld(t.name,i));let a=function(e,t,n){let r=ca(t,e.look);return r.shape=[...n.shape],r}(e,t,n);a.effects.spur={...this.store.look(t).effects.spur},this.store.setLook(t,a);let o=await this.choose(t,!0);if(this.busy=!1,this.spotsView.busy(!1),this.side.busy(!1),!o){r.then(()=>this.mode!==`flug`&&this.input.release());return}this.flight.firstPerson=e.firstPerson,this.flight.restore({place:n,pos:e.pos,fwd:e.fwd,up:e.up,scale:e.scale});let s=t.distance(e.pos,n)/e.scale;s>.005&&s<50||(this.flight.reset(),this.toast.show(`Dieser Ort sieht heute anders aus. Es geht am Start weiter.`,5e3)),[this.wander,this.foldAngle]=[(e.phase[0]%1+1)%1,e.phase[1]],this.intro=null,this.lights.clear(),this.renderer.resetHistory(),this.fly(),await r}runBench(e={}){return this.bench?Promise.reject(Error(`Die Teststrecke läuft schon.`)):this.inZoom?Promise.reject(Error(`Im Tiefenzoom gibt es keine Teststrecke.`)):(this.track=x(this.scene.fractal,this.home,e.near),this.performance.setBenchRunning(!0),this.ui.classList.add(`verdeckt`),this.resolution.fixed=e.scale??null,this.lights.clear(),this.renderer.resetHistory(),new Promise(t=>{this.bench={run:new ps(e.frames),done:e=>{this.resolution.fixed=null,this.performance.setBenchRunning(!1),this.performance.showResult(e),this.ui.classList.toggle(`verdeckt`,this.pinned!==null),this.lights.clear(),this.renderer.resetHistory(),t(e)}}}))}pin(e,t=null,n){this.track=x(this.scene.fractal,this.home,n),this.pinned=e,this.resolution.fixed=t,this.ui.classList.toggle(`verdeckt`,e!==null),this.lights.clear(),this.renderer.resetHistory()}async toggleFullscreen(){try{document.fullscreenElement?await document.exitFullscreen():(await document.documentElement.requestFullscreen(),await navigator.keyboard?.lock?.([`Escape`]))}catch{}}trackOrb(e){let t=c(this.scene.fractal.distance(e.pos,this.home),1e-13,1.3);return{offset:I(e.fwd,t*.42),radius:t*.016,color:f9,light:t*p9}}flightOrb(e){let t=this.flight;return{offset:F(t.pos,e.pos),radius:t.firstPerson?0:t.radius,color:f9,light:t.scale*p9}}menuCamera(){let{pos:e,target:t}=this.scene.fractal.start,n=I(F(e,t),1.12),r=Math.sin(this.menuTime*.09)*.85,[a,o]=[Math.cos(r),Math.sin(r)],s=i(n)*.12*Math.sin(this.menuTime*.13);return y(P(t,[n[0]*a+n[2]*o,n[1]+s,n[2]*a-n[0]*o]),P(t,[0,-.13*i(n),0]))}watchArrival(e,t){let{rising:n}=this;e-n.at>200&&(this.rising={scale:t,at:e,still:t<n.scale*1.05});let r=this.arriving.update(e,!this.preparing&&this.rising.still)&&!this.bench&&this.pinned===null&&(this.mode!==`menue`||this.busy);this.arrivingHint.show(r?G(this.preparing?`Die Welt wird geladen`:`Das Bild wird scharf`):null)}zoomFrame(e,t){let[n,r]=this.size;(this.canvas.width!==n||this.canvas.height!==r)&&(this.canvas.width=n,this.canvas.height=r);let i=e.frame(Math.min(t,250),this.pacer.refreshMs);i.rechenMs>=0&&i.zeigenMs>=0&&this.performance.addTimes({total:i.rechenMs+i.zeigenMs,march:i.rechenMs}),this.performance.frame(performance.now(),t,n,r,1),this.depth.set(i.depth,!0,i.bremst?G(` · tiefer geht es hier nicht`):``),this.sound.motion(this.mode===`zoom`?.35*function(e,t,n){return n>0?Math.min(8,Math.abs(t-e)/n):0}(this.zoomBefore,i.zoom,t/1e3):0,!1,performance.now());let a=Math.abs(i.zoom-this.zoomBefore);a>.001&&a<.5&&this.arriving.cancel();let o=this.arriving.update(performance.now(),i.ruht),s=Math.floor(i.fortschritt*100);this.arrivingHint.show(o?s>0&&s<100?G(`Das Bild wird scharf · {n}`,{n:oh(s/100)}):G(`Das Bild wird scharf`):null),this.zoomBefore=i.zoom,this.tour.update(performance.now(),()=>{let{cursor:t}=e;return function(e){let{mitte:t,punkt:n,art:r}=e,i=n.bits>2048?150:300,a=_g(n.re,n.im,n.bits,i,r,e.parameter),o=G(e.amZeiger?`unter dem Mauszeiger`:`in der Bildmitte`),s=r===`julia`||r===`newton`,c=[[`${s?`z`:`c`} ${o}`,`${r1(n.re,n.bits,e.depth)}
${n.im<0n?`−`:`+`} ${r1(n.im<0n?-n.im:n.im,n.bits,e.depth)} i`]],l=r===`julia`;s&&c.push([G(l?`c für das ganze Bild`:`a für das ganze Bild`),i1(e.parameter[0],e.parameter[1])]);let u=+!!s;for(let e=0;e<Math.min(s?2:3,a.punkte.length/2-u);e++)c.push([G(`z nach Runde {n}`,{n:e+1}),i1(a.punkte[(e+u)*2],a.punkte[(e+u)*2+1])]);let d=a.gefunden?a.nullstellen[a.gefunden.nummer]:null;return d&&c.push([`Gefundene Lösung`,i1(d[0],d[1])]),c.push([`Dieser Punkt`,a.gefunden?G(`ist nach {n} Runden am Ziel`,{n:a.gefunden.runden}):r===`newton`?G(`ist nach {n} Runden nicht am Ziel`,{n:i}):a.entkommen===null?G(`ist nach {n} Runden noch da`,{n:i}):G(`entkommt nach {n} Runden`,{n:a.entkommen})],[`Vergrößerung`,fh(Math.max(e.depth,0))],[`Gerechnet mit`,G(`{n} Nachkommastellen`,{n:t1(t.bits*Math.log10(2))})],[`Runden je Bildpunkt`,G(`bis zu {n}`,{n:t1(e.maxiter)})]),e.bahn>0&&c.push([`Genau gerechnete Bahn`,G(`{n} Runden`,{n:t1(e.bahn)})]),{ort:function(e){let t=4/2**Math.min(e.zoom,1e3);if(e.art===`julia`)return function(e){let t=tl.find(t=>t.c[0]===e[0]&&t.c[1]===e[1]);return{name:t?G(`Julia-Menge „{name}“`,{name:G(t.name)}):G(`Julia-Menge zu c = {c}`,{c:i1(e[0],e[1])}),text:((o1?.c[0]!==e[0]||o1.c[1]!==e[1])&&(o1={c:[e[0],e[1]],drin:_g(lc(e[0],64),lc(e[1],64),64,a1).entkommen===null}),o1.drin?`Dieses c liegt in der Mandelbrot-Menge oder haarscharf daneben. Liegt es drin, ist die Julia-Menge ein einziges Stück, in dem alles zusammenhängt.`:`Dieses c liegt außerhalb der Mandelbrot-Menge. Deshalb gibt es hier kein Inneres: Die Julia-Menge ist zu Staub aus unendlich vielen einzelnen Punkten zerfallen.`)}}(e.parameter);if(e.art===`newton`)return function(e,t){if(t>=1.6)return{name:`Drei Lösungen, drei Farben`,text:`In jeder der großen Flächen steckt eine Lösung der Gleichung. Die Ketten dazwischen sind die Grenze, an der sich alle drei Farben treffen.`};let{re:n,im:r,bits:i}=e.mitte,a=_g(n,r,i,i>2048?60:200,`newton`,e.parameter).gefunden;return a?{name:G(`{n} Runden bis zur Lösung`,{n:a.runden}),text:a.runden>12?`Hier an der Grenze springt die Rechnung erst lange umher, bevor sie sich für eine der drei Lösungen entscheidet.`:`So schnell ist von der Bildmitte aus eine Lösung gefunden. Je näher an der Grenze der Farben, desto länger dauert es.`}:{name:`Ohne Ziel`,text:`Von der Bildmitte aus findet die Rechnung so schnell keine Lösung. Entweder springt sie lange umher, oder sie läuft für immer im Kreis.`}}(e,t);let n=n1(e.mitte.re,e.mitte.bits),r=n1(e.mitte.im,e.mitte.bits);return e.art===`schiff`?function(e,t,n){if(n>=1.6)return{name:`Das große Schiff`,text:`Der Rumpf liegt unten, darüber stehen die Masten in Flammen. Die lange Antenne nach links trägt viele kleinere Schiffe.`};let r=e1.find(r=>r.radius>=n*.12&&Math.hypot(e-r.re,t-r.im)<=r.radius);return r?{name:r.name,text:r.text}:Math.hypot(e,t)>2?{name:`Weit draußen`,text:`Hier entkommt jeder Punkt schon nach ein, zwei Runden. Das Schiff liegt ganz innerhalb eines Kreises mit Radius 2 um den Nullpunkt.`}:{name:`In der Takelage`,text:`Gerade Kanten und Spitzen verraten die Falten in der Formel. Jede Vergrößerung zeigt neue Masten, Türme und Bögen.`}}(n,r,t):function(e,t,n,r){if(n>=2.2&&Math.hypot(e+.6,t)<2.5)return{name:`Die ganze Mandelbrot-Menge`,text:`Das Apfelmännchen in voller Größe: rechts der herzförmige Hauptkörper, links daran die große Kreisscheibe, ganz links die Antenne. Spannend wird es überall am Rand.`};let i=null;for(let a of r)a.radius<n*n_||(Math.hypot(e-a.re,t-a.im)<=a.radius||a.gespiegelt===!0&&Math.hypot(e-a.re,t+a.im)<=a.radius)&&(!i||a.radius<i.radius)&&(i=a);return i?{name:i.name,text:i.text}:Math.hypot(e,t)>2?{name:`Weit draußen`,text:`Hier entkommt jeder Punkt schon nach ein, zwei Runden. Die Menge liegt ganz innerhalb eines Kreises mit Radius 2 um den Nullpunkt.`}:function(e,t){let n=e-.25,r=n*n+t*t;return r*(r+n)<.25*t*t}(e,t)?{name:`Im Hauptkörper`,text:`In der Herzform ist alles schwarz: Jeder Punkt hier bleibt für immer gefangen und pendelt sich auf einen einzigen festen Wert ein. Muster gibt es nur am Rand.`}:t_(e,t)?{name:`In der großen Kreisscheibe`,text:`Ein exakter Kreis mit Radius ein Viertel um den Punkt −1. Jeder Punkt darin pendelt am Ende zwischen genau zwei Werten hin und her.`}:{name:`Am Rand der Menge`,text:`Am Rand entscheidet sich, ob ein Punkt entkommt oder bleibt. Nur hier gibt es Muster, und sie hören nie auf: Jede Vergrößerung zeigt neue.`}}(n,r,t,e.gegenden)}(e),tiefe:l_(e.depth,r===`schiff`?`das ganze Schiff`:r===`newton`?`das ganze Bild`:`die ganze Menge`),zahlen:c,skizze:{art:`bahn`,start:s,...a},skizzeText:e.art===`newton`?a.gefunden?G(`Der Weg des Punktes {wo}: Jeder Sprung ist ein neuer Tipp. Nach {n} Runden ist eine der drei Lösungen gefunden, sie sind als Ringe markiert.`,{wo:o,n:a.gefunden.runden}):G(`Der Weg des Punktes {wo}: Er springt umher und findet keine der drei Lösungen. Sie sind als Ringe markiert.`,{wo:o}):a.entkommen===null?G(`Die Bahn des Punktes {wo}: z springt Runde für Runde, bleibt aber in der Nähe. Entkommt es nie, gehört der Punkt zur Menge.`,{wo:o}):G(`Die Bahn des Punktes {wo}: Runde für Runde springt z weiter und verlässt nach {n} Runden den Kreis. Damit ist klar, dass es entkommt.`,{wo:o,n:a.entkommen})}}({art:e.art,parameter:e.parameter,mitte:e.zoom.punkt(),punkt:e.zoom.punkt(t),amZeiger:t!==null,zoom:i.zoom,depth:i.depth,maxiter:i.maxiter,bahn:i.bahn,gegenden:mm})}),this.wantPicture&&this.takePicture(),this.wantSpot&&this.rememberSpot(),this.wantPicture=this.wantSpot=!1}frame=e=>{if(!this.running)return;requestAnimationFrame(this.frame);let t=this.lastTick?e-this.lastTick:16;this.lastTick=e;let n=this.pacer.tick(t);if(this.inZoom&&this.zoom)return this.zoomFrame(this.zoom,t);if(!n||!this.renderer.ready)return;let r=this.last?e-this.last:16;this.last=e,this.resolution.budgetMs=this.pacer.budgetMs;let[a,o]=this.size;(this.canvas.width!==a||this.canvas.height!==o)&&(this.canvas.width=a,this.canvas.height=o);let{scene:s,bench:u}=this,{look:d}=s,f=this.resolution.current;this.watchArrival(e,f);let p=Math.min(r/1e3,.1);!this.calm&&!this.photo&&(this.menuTime+=p,this.wander=(this.wander+p*d.wander/60)%1,this.foldAngle+=p*.05);let m,h=null,g,_=0,b=null;if(u||typeof this.pinned==`number`){let e=Number(this.pinned);if(u){let{run:t}=u;e=t.u,t.measuring&&(b=n=>t.addGpu(e,n)),t.next(r,f)}m=this.track(e),h=this.trackOrb(m),s.place=this.home,g=h.light/p9,_=-Math.log2(g)}else if(this.pinned===`start`||this.mode===`menue`){let{pos:e,target:t}=s.fractal.start;m=this.pinned?y(I(e,1.06),t):this.menuCamera(),s.place=this.home,g=c(s.fractal.distance(m.pos,this.home),.001,1.3)}else{let t=this.input.take(),n=this.mode===`flug`?this.steering(t,p):null;n&&this.flight.update(r/1e3,n),this.sound.motion(n?i(this.flight.velocity):0,n!==null&&n.boost&&i(n.move)>0,e);let{intro:a}=this;for(let e of this.flight.takeShifts())this.renderer.shift(e),this.lights.shift(e),this.drift.shift(e),a&&(a.from={...a.from,pos:T(a.from.pos,e)});s.place=this.flight.place,m=this.flight.camera(p),h=this.flightOrb(m),g=this.flight.scale,_=this.flight.depth,a&&(a.age+=p/m9,a.age>=1?this.intro=null:(m=function(e,t,n){let r=(e,t)=>P(e,I(F(t,e),n));return v(r(e.pos,t.pos),r(e.fwd,t.fwd),r(e.up,t.up),e.fov+(t.fov-e.fov)*n)}(a.from,m,l(0,1,a.age)),h=this.flightOrb(m)))}let x=(Math.max(0,_)*.035+this.wander)%1;this.depth.set(_*Math.log10(2),this.mode===`flug`);let{partikel:S,spur:C}=d.effects,{photo:w}=this,E=h;w&&h&&(h={...h,radius:w.set.orb?h.radius:0,light:w.set.light?h.light:0}),this.lights.update((this.mode===`pause`||w)&&!u?0:p,{camera:m,surroundings:g,orb:E&&E.radius>0?{pos:P(m.pos,E.offset),radius:E.radius}:null,palette:d.palette,offset:d.offset+x,particles:S.on?S.amount:0,trail:C.on?C.amount:0,calm:this.calm});let D={camera:m,orb:h,surroundings:g,time:e/1e3,drift:x,foldAngle:this.foldAngle,focus:w?.set.focus,lights:this.lights};this.renderer.render(s,D,f,(e,t)=>{this.resolution.addSample(e.total,t),this.resolution.fixed===null&&this.pacer.addSample(e.total,t),this.performance.addTimes(e),b?.(e.total)}),this.performance.frame(e,r,a,o,f),this.mode!==`menue`&&!w&&!u&&this.pinned===null&&this.tour.update(e,()=>{let e=this.flight;return function(e){var t;let{fractal:n,place:r}=e,i=Math.max(e.depth,0)*Math.log10(2),a=i>=.17?G(`{x}-fach vergrößert`,{x:ph(i)}):G(`Am Start`),o=e_(n,r,e.pos,e.dir),s=[[`Vergrößerung`,i>=.17?fh(i):G(`keine`)]];if(n.dive.kind===`endlos`){let e=Math.max(...r.cell.map(e=>(e<0n?-e:e).toString().length));s.push([`Ebene`,G(`{n}, jede {x}-mal kleiner`,{n:r.level,x:K(n.dive.factor)})]),e>2&&s.push([`Adresse deiner Zelle`,G(`drei Zahlen mit bis zu {n} Stellen`,{n:t1(e)})])}return s.push([`Strahl in der Mitte`,G(o.treffer?`trifft nach {n} Schritten`:o.frei?`frei nach {n} Schritten`:`nach {n} Schritten unterwegs`,{n:o.schritte.length})],[`Strahlen je Bild`,(t=e.pixels)>=1e9?K(t/1e9,{maximumFractionDigits:1})+G(` Milliarden`):t>=1e6?K(t/1e6,{maximumFractionDigits:1})+G(` Millionen`):t1(t)],[`Schritte je Strahl`,G(`höchstens {n}`,{n:e.steps})]),{ort:{name:a,text:i>=.17?``:`Flieg dicht an die Oberfläche: Je näher du kommst, desto stärker die Vergrößerung und desto feiner die Formen.`},tiefe:l_(i),zahlen:s,skizze:{art:`strahl`,...o},skizzeText:`So entsteht jeder Bildpunkt: Ein Strahl tastet sich vor. Jeder Kreis ist ein Schritt, so weit wie der Abstand zur nächsten Oberfläche.`}}({fractal:s.fractal,place:e.place,pos:e.pos,dir:e.fwd,depth:e.depth,pixels:a*o*f*f,steps:s.fractal.steps??this.renderer.tuning.steps})}),this.wantPicture&&this.takePicture(),this.wantSpot&&this.mode!==`menue`&&!u&&this.pinned===null&&this.rememberSpot(),this.wantPicture=this.wantSpot=!1,u?.run.done&&(this.bench=null,setTimeout(()=>u.done(u.run.result(a,o)),200))}},eS=class extends Error{problem;constructor(e,t=``){super(t||e),this.problem=e}};async function tS(){if(!(`gpu`in navigator)||!navigator.gpu)throw new eS(`kein-webgpu`);let e=/windows/i.test(navigator.userAgent),t=await navigator.gpu.requestAdapter(e?{}:{powerPreference:`high-performance`});if(!t)throw new eS(`keine-karte`);let n=t.features.has(`timestamp-query`),r;try{r=await t.requestDevice({requiredFeatures:n?[`timestamp-query`]:[]})}catch(e){throw new eS(`kein-geraet`,String(e))}let i=t.info,a={nvidia:`NVIDIA`,amd:`AMD`,intel:`Intel`,apple:`Apple`}[i.vendor]??i.vendor,o=i.description||[a,i.architecture&&`(${i.architecture})`].filter(Boolean).join(` `),s=/swiftshader|basic render|llvmpipe|warp/i.test(`${i.description} ${i.architecture} ${i.device}`);return{device:r,hasTimestamps:n,name:o||`unbekannt`,integrated:/intel/i.test(i.vendor),software:s}}var nS={"kein-webgpu":{title:`Dieser Browser kann Mandelnaut nicht anzeigen`,lines:[`Mandelnaut braucht WebGPU, und das ist hier nicht verfügbar.`,`Öffne die Seite in einer aktuellen Version von Chrome oder Edge, auf dem Mac auch in Safari ab Version 26. Unter Linux muss WebGPU je nach Browser erst eingeschaltet werden.`,`Die Seite muss über localhost oder https geöffnet sein.`]},"keine-karte":{title:`Der Browser findet keine nutzbare Grafikkarte`,lines:[`Prüfe in den Browser-Einstellungen unter „System“, ob die Grafikbeschleunigung eingeschaltet ist, und starte den Browser danach neu.`,`Hilft das nicht, aktualisiere den Grafiktreiber.`]},"kein-geraet":{title:`Die Grafikkarte konnte nicht geöffnet werden`,lines:[`Schließe andere Programme, die die Grafikkarte stark nutzen, und lade die Seite neu.`]},absturz:{title:`Die Verbindung zur Grafikkarte ist mehrmals abgebrochen`,lines:[`Mandelnaut hat neu gestartet, aber das Problem kam wieder.`,`Schließe andere Programme, die die Grafikkarte nutzen, und lade die Seite neu. Ein aktueller Grafiktreiber hilft oft.`]},fehler:{title:`Mandelnaut konnte nicht starten`,lines:[`Lade die Seite neu. Die Einzelheiten stehen in der Browser-Konsole.`]}};function rS(e,t){let n=nS[t===`absturz`?`absturz`:t instanceof eS?t.problem:`fehler`],r=document.createElement(`div`);r.className=`meldung`,r.setAttribute(`role`,`alert`);let i=document.createElement(`div`),a=document.createElement(`h1`);a.textContent=G(n.title),i.append(a);for(let e of n.lines){let t=document.createElement(`p`);t.textContent=G(e),i.append(t)}let o=document.createElement(`button`);o.textContent=G(`Neu laden`),o.onclick=()=>location.reload(),i.append(o),r.append(i),e.replaceChildren(r)}document.documentElement.lang=th;var iS=document.getElementById(`ui`),aS=[];function oS(){let e=document.getElementById(`bild`),t=e.cloneNode();return e.replaceWith(t),t}async function sS(){iS.replaceChildren();try{let e=await tS();e.device.addEventListener(`uncapturederror`,e=>console.error(`WebGPU:`,e.error.message));let t=null;e.device.lost.then(e=>{console.warn(`Grafikgerät verloren:`,e.reason,e.message),t?.stop();let n=performance.now();aS.push(n),aS.filter(e=>n-e<6e4).length>3?rS(iS,`absturz`):setTimeout(()=>void sS(),500)}),t=await _9.start(e,oS(),iS),window.mandelnaut={app:t,gpu:e,fractals:lm,fractal:pm}}catch(e){console.error(e),rS(iS,e)}}sS();