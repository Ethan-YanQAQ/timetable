(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={context:void 0,registry:void 0,effects:void 0,done:!1,getContextId(){return t(this.context.count)},getNextContextId(){return t(this.context.count++)}};function t(t){let n=String(t),r=n.length-1;return e.context.id+(r?String.fromCharCode(96+r):``)+n}var n=(e,t)=>e===t,r=Symbol(`solid-track`),i={equals:n},a=null,o=ne,s=1,c=2,l={owned:null,cleanups:null,context:null,owner:null},u=null,d=null,f=null,p=null,m=null,h=0;function g(e,t){let n=f,r=u,i=e.length===0,a=t===void 0?r:t,o=i?l:{owned:null,cleanups:null,context:a?a.context:null,owner:a},s=i?e:()=>e(()=>x(()=>N(o)));u=o,f=null;try{return j(s,!0)}finally{f=n,u=r}}function _(e,t){t=t?Object.assign({},i,t):i;let n={value:e,observers:null,observerSlots:null,comparator:t.equals||void 0};return[T.bind(n),e=>(typeof e==`function`&&(e=d&&d.running&&d.sources.has(n)?e(n.tValue):e(n.value)),E(n,e))]}function v(e,t,n){D(k(e,t,!1,s))}function y(e,t,n){o=re;let r=k(e,t,!1,s),i=w&&function(e){let t;return u&&u.context&&(t=u.context[e.id])!==void 0?t:e.defaultValue}(w);i&&(r.suspense=i),n&&n.render||(r.user=!0),m?m.push(r):D(r)}function b(e,t,n){n=n?Object.assign({},i,n):i;let r=k(e,t,!0,0);return r.observers=null,r.observerSlots=null,r.comparator=n.equals||void 0,D(r),T.bind(r)}function x(e){if(f===null)return e();let t=f;f=null;try{return e()}finally{f=t}}function S(e){y(()=>x(e))}var[ee,C]=_(!1),w;function T(){let e=d&&d.running;if(this.sources&&(e?this.tState:this.state)){if((e?this.tState:this.state)===s)D(this);else{let e=p;p=null,j(()=>M(this),!1),p=e}}if(f){let e=this.observers;if(!e||e[e.length-1]!==f){let t=e?e.length:0;f.sources?(f.sources.push(this),f.sourceSlots.push(t)):(f.sources=[this],f.sourceSlots=[t]),e?(e.push(f),this.observerSlots.push(f.sources.length-1)):(this.observers=[f],this.observerSlots=[f.sources.length-1])}}return e&&d.sources.has(this)?this.tValue:this.value}function E(e,t,n){let r=d&&d.running&&d.sources.has(e)?e.tValue:e.value;if(!e.comparator||!e.comparator(r,t)){if(d){let r=d.running;(r||!n&&d.sources.has(e))&&(d.sources.add(e),e.tValue=t),r||(e.value=t)}else e.value=t;e.observers&&e.observers.length&&j(()=>{for(let t=0;t<e.observers.length;t+=1){let n=e.observers[t],r=d&&d.running;r&&d.disposed.has(n)||((r?!n.tState:!n.state)&&(n.pure?p.push(n):m.push(n),n.observers&&ie(n)),r?n.tState=s:n.state=s)}if(p.length>1e6)throw p=[],Error()},!1)}return t}function D(e){if(!e.fn)return;N(e);let t=h;O(e,d&&d.running&&d.sources.has(e)?e.tValue:e.value,t),d&&!d.running&&d.sources.has(e)&&queueMicrotask(()=>{j(()=>{d&&(d.running=!0),f=u=e,O(e,e.tValue,t),f=u=null},!1)})}function O(e,t,n){let r,i=u,a=f;f=u=e;try{r=e.fn(t)}catch(t){return e.pure&&(d&&d.running?(e.tState=s,e.tOwned&&e.tOwned.forEach(N),e.tOwned=void 0):(e.state=s,e.owned&&e.owned.forEach(N),e.owned=null)),e.updatedAt=n+1,I(t)}finally{f=a,u=i}(!e.updatedAt||e.updatedAt<=n)&&(e.updatedAt!=null&&`observers`in e?E(e,r,!0):d&&d.running&&e.pure?(d.sources.has(e)||(e.value=r),d.sources.add(e),e.tValue=r):e.value=r,e.updatedAt=n)}function k(e,t,n,r=s,i){let a={fn:e,state:r,updatedAt:null,owned:null,sources:null,sourceSlots:null,cleanups:null,value:t,owner:u,context:u?u.context:null,pure:n};return d&&d.running&&(a.state=0,a.tState=r),u===null||u!==l&&(d&&d.running&&u.pure?u.tOwned?u.tOwned.push(a):u.tOwned=[a]:u.owned?u.owned.push(a):u.owned=[a]),a}function A(e){let t=d&&d.running;if((t?e.tState:e.state)===0)return;if((t?e.tState:e.state)===c)return M(e);if(e.suspense&&x(e.suspense.inFallback))return e.suspense.effects.push(e);let n=[e];for(;(e=e.owner)&&(!e.updatedAt||e.updatedAt<h);){if(t&&d.disposed.has(e))return;(t?e.tState:e.state)&&n.push(e)}for(let r=n.length-1;r>=0;r--){if(e=n[r],t){let t=e,i=n[r+1];for(;(t=t.owner)&&t!==i;)if(d.disposed.has(t))return}if((t?e.tState:e.state)===s)D(e);else if((t?e.tState:e.state)===c){let t=p;p=null,j(()=>M(e,n[0]),!1),p=t}}}function j(e,t){if(p)return e();let n=!1;t||(p=[]),m?n=!0:m=[],h++;try{let t=e();return te(n),t}catch(e){n||(m=null),p=null,I(e)}}function te(e){if(p&&=(ne(p),null),e)return;let t;if(d){if(!d.promises.size&&!d.queue.size){let e=d.sources,n=d.disposed;m.push.apply(m,d.effects),t=d.resolve;for(let e of m)`tState`in e&&(e.state=e.tState),delete e.tState;d=null,j(()=>{for(let e of n)N(e);for(let t of e){if(t.value=t.tValue,t.owned)for(let e=0,n=t.owned.length;e<n;e++)N(t.owned[e]);t.tOwned&&(t.owned=t.tOwned),delete t.tValue,delete t.tOwned,t.tState=0}C(!1)},!1)}else if(d.running){d.running=!1,d.effects.push.apply(d.effects,m),m=null,C(!0);return}}let n=m;m=null,n.length&&j(()=>o(n),!1),t&&t()}function ne(e){for(let t=0;t<e.length;t++)A(e[t])}function re(t){let n,r=0;for(n=0;n<t.length;n++){let e=t[n];e.user?t[r++]=e:A(e)}if(e.context){if(e.count){e.effects||=[],e.effects.push(...t.slice(0,r));return}(function(t){e.context=t})()}for(e.effects&&(e.done||!e.count)&&(t=[...e.effects,...t],r+=e.effects.length,delete e.effects),n=0;n<r;n++)A(t[n])}function M(e,t){let n=d&&d.running;n?e.tState=0:e.state=0;for(let r=0;r<e.sources.length;r+=1){let i=e.sources[r];if(i.sources){let e=n?i.tState:i.state;e===s?i!==t&&(!i.updatedAt||i.updatedAt<h)&&A(i):e===c&&M(i,t)}}}function ie(e){let t=d&&d.running;for(let n=0;n<e.observers.length;n+=1){let r=e.observers[n];(t?!r.tState:!r.state)&&(t?r.tState=c:r.state=c,r.pure?p.push(r):m.push(r),r.observers&&ie(r))}}function N(e){let t;if(e.sources)for(;e.sources.length;){let t=e.sources.pop(),n=e.sourceSlots.pop(),r=t.observers;if(r&&r.length){let e=r.pop(),i=t.observerSlots.pop();n<r.length&&(e.sourceSlots[i]=n,r[n]=e,t.observerSlots[n]=i)}}if(e.tOwned){for(t=e.tOwned.length-1;t>=0;t--)N(e.tOwned[t]);delete e.tOwned}if(d&&d.running&&e.pure)P(e,!0);else if(e.owned){for(t=e.owned.length-1;t>=0;t--)N(e.owned[t]);e.owned=null}if(e.cleanups){for(t=e.cleanups.length-1;t>=0;t--)e.cleanups[t]();e.cleanups=null}d&&d.running?e.tState=0:e.state=0}function P(e,t){if(t||(e.tState=0,d.disposed.add(e)),e.owned)for(let t=0;t<e.owned.length;t++)P(e.owned[t])}function F(e,t,n){try{for(let n of t)n(e)}catch(e){I(e,n&&n.owner||null)}}function I(e,t=u){let n=a&&t&&t.context&&t.context[a],r=e instanceof Error?e:Error(typeof e==`string`?e:`Unknown error`,{cause:e});if(!n)throw r;m?m.push({fn(){F(r,n,t)},state:s}):F(r,n,t)}var ae=Symbol(`fallback`);function L(e){for(let t=0;t<e.length;t++)e[t]()}function oe(e,t,n={}){let i=[],a=[],o=[],s=0,c=t.length>1?[]:null;return function(e){return u===null||(u.cleanups===null?u.cleanups=[e]:u.cleanups.push(e)),e}(()=>L(o)),()=>{let l=e()||[],u=l.length,d,f;return l[r],x(()=>{let e,t,r,m,h,_,v,y,b;if(u===0)s!==0&&(L(o),o=[],i=[],a=[],s=0,c&&=[]),n.fallback&&(i=[ae],a[0]=g(e=>(o[0]=e,n.fallback())),s=1);else if(s===0){for(a=Array(u),f=0;f<u;f++)i[f]=l[f],a[f]=g(p);s=u}else{for(r=Array(u),m=Array(u),c&&(h=Array(u)),_=0,v=Math.min(s,u);_<v&&i[_]===l[_];_++);for(v=s-1,y=u-1;v>=_&&y>=_&&i[v]===l[y];v--,y--)r[y]=a[v],m[y]=o[v],c&&(h[y]=c[v]);for(e=new Map,t=Array(y+1),f=y;f>=_;f--)b=l[f],d=e.get(b),t[f]=d===void 0?-1:d,e.set(b,f);for(d=_;d<=v;d++)b=i[d],(f=e.get(b))!==void 0&&f!==-1?(r[f]=a[d],m[f]=o[d],c&&(h[f]=c[d]),f=t[f],e.set(b,f)):o[d]();for(f=_;f<u;f++)f in r?(a[f]=r[f],o[f]=m[f],c&&(c[f]=h[f],c[f](f))):a[f]=g(p);a=a.slice(0,s=u),i=l.slice(0)}return a});function p(e){if(o[f]=e,c){let[e,n]=_(f);return c[f]=n,t(l[f],e)}return t(l[f])}}}function R(e,t){return x(()=>e(t||{}))}var se=e=>`Stale read from <${e}>.`;function z(e){let t=`fallback`in e&&{fallback:()=>e.fallback};return b(oe(()=>e.each,e.children,t||void 0))}function B(e){let t=e.keyed,n=b(()=>e.when,void 0,void 0),r=t?n:b(n,void 0,{equals:(e,t)=>!e==!t});return b(()=>{let i=r();if(i){let a=e.children;return typeof a==`function`&&a.length>0?x(()=>a(t?i:()=>{if(!x(r))throw se(`Show`);return n()})):a}return e.fallback},void 0,void 0)}var V=e=>b(()=>e());function ce(e,t,n){let r=n.length,i=t.length,a=r,o=0,s=0,c=t[i-1].nextSibling,l=null;for(;o<i||s<a;)if(t[o]===n[s])o++,s++;else{for(;t[i-1]===n[a-1];)i--,a--;if(i===o){let t=a<r?s?n[s-1].nextSibling:n[a-s]:c;for(;s<a;)e.insertBefore(n[s++],t)}else if(a===s)for(;o<i;)l&&l.has(t[o])||t[o].remove(),o++;else if(t[o]===n[a-1]&&n[s]===t[i-1]){let r=t[--i].nextSibling;e.insertBefore(n[s++],t[o++].nextSibling),e.insertBefore(n[--a],r),t[i]=n[a]}else{if(!l){l=new Map;let e=s;for(;e<a;)l.set(n[e],e++)}let r=l.get(t[o]);if(r!=null){if(s<r&&r<a){let c=o,u=1,d;for(;++c<i&&c<a&&(d=l.get(t[c]))!=null&&d===r+u;)u++;if(u>r-s){let i=t[o];for(;s<r;)e.insertBefore(n[s++],i)}else e.replaceChild(n[s++],t[o++])}else o++}else t[o++].remove()}}}var H=`_$DX_DELEGATE`;function le(e,t,n,r={}){let i;return g(r=>{i=r,t===document?e():q(t,e(),!n&&t.firstChild?null:void 0,n)},r.owner),()=>{i(),t.textContent=``}}function U(e,t,n,r){let i,a=()=>{let t=r?document.createElementNS(`http://www.w3.org/1998/Math/MathML`,`template`):document.createElement(`template`);return t.innerHTML=e,n?t.content.firstChild.firstChild:r?t.firstChild:t.content.firstChild},o=t?()=>x(()=>document.importNode(i||=a(),!0)):()=>(i||=a()).cloneNode(!0);return o.cloneNode=o,o}function W(e,t=window.document){let n=t[H]||(t[H]=new Set);for(let r=0,i=e.length;r<i;r++){let i=e[r];n.has(i)||(n.add(i),t.addEventListener(i,de))}}function ue(e,t,n){J(e)||(n==null?e.removeAttribute(t):e.setAttribute(t,n))}function G(e,t){J(e)||(t==null?e.removeAttribute(`class`):e.className=t)}function K(e,t,n,r){if(r)Array.isArray(n)?(e[`$$${t}`]=n[0],e[`$$${t}Data`]=n[1]):e[`$$${t}`]=n;else if(Array.isArray(n)){let r=n[0];e.addEventListener(t,n[0]=t=>r.call(e,n[1],t))}else e.addEventListener(t,n,typeof n!=`function`&&n)}function q(e,t,n,r){if(n!==void 0&&!r&&(r=[]),typeof t!=`function`)return Y(e,t,r,n);v(r=>Y(e,t(),r,n),r)}function J(t){return!!e.context&&!e.done&&(!t||t.isConnected)}function de(t){if(e.registry&&e.events&&e.events.find(([e,n])=>n===t))return;let n=t.target,r=`$$${t.type}`,i=t.target,a=t.currentTarget,o=e=>Object.defineProperty(t,"target",{configurable:!0,value:e}),s=()=>{let e=n[r];if(e&&!n.disabled){let i=n[`${r}Data`];if(i===void 0?e.call(n,t):e.call(n,i,t),t.cancelBubble)return}return n.host&&typeof n.host!=`string`&&!n.host._$host&&n.contains(t.target)&&o(n.host),!0},c=()=>{for(;s()&&(n=n._$host||n.parentNode||n.host););};Object.defineProperty(t,"currentTarget",{configurable:!0,get(){return n||document}}),e.registry&&!e.done&&(e.done=_$HY.done=!0);try{if(t.composedPath){let e=t.composedPath();o(e[0]);for(let t=0;t<e.length-2&&(n=e[t],s());t++){if(n._$host){n=n._$host,c();break}if(n.parentNode===a)break}}else c();o(i)}finally{t=n=null}}function Y(e,t,n,r,i){let a=J(e);if(a){!n&&(n=[...e.childNodes]);let t=[];for(let e=0;e<n.length;e++){let r=n[e];r.nodeType===8&&r.data.slice(0,2)===`!$`?r.remove():t.push(r)}n=t}for(;typeof n==`function`;)n=n();if(t===n)return n;let o=typeof t,s=r!==void 0;if(e=s&&n[0]&&n[0].parentNode||e,o===`string`||o===`number`){if(a||o===`number`&&(t=t.toString())===n)return n;if(s){let i=n[0];i&&i.nodeType===3?i.data!==t&&(i.data=t):i=document.createTextNode(t),n=Z(e,n,r,i)}else n=n!==``&&typeof n==`string`?e.firstChild.data=t:e.textContent=t}else if(t==null||o===`boolean`){if(a)return n;n=Z(e,n,r)}else if(o===`function`)return v(()=>{let i=t();for(;typeof i==`function`;)i=i();n=Y(e,i,n,r)}),()=>n;else if(Array.isArray(t)){let o=[],c=n&&Array.isArray(n);if(X(o,t,n,i))return v(()=>n=Y(e,o,n,r,!0)),()=>n;if(a){if(!o.length)return n;if(r===void 0)return n=[...e.childNodes];let t=o[0];if(t.parentNode!==e)return n;let i=[t];for(;(t=t.nextSibling)!==r;)i.push(t);return n=i}if(o.length===0){if(n=Z(e,n,r),s)return n}else c?n.length===0?et(e,o,r):ce(e,n,o):(n&&Z(e),et(e,o));n=o}else if(t.nodeType){if(a&&t.parentNode)return n=s?[t]:t;if(Array.isArray(n)){if(s)return n=Z(e,n,r,t);Z(e,n,null,t)}else n==null||n===``||!e.firstChild?e.appendChild(t):e.replaceChild(t,e.firstChild);n=t}return n}function X(e,t,n,r){let i=!1;for(let a=0,o=t.length;a<o;a++){let o=t[a],s=n&&n[e.length],c;if(o!=null&&o!==!0&&o!==!1){if((c=typeof o)==`object`&&o.nodeType)e.push(o);else if(Array.isArray(o))i=X(e,o,s)||i;else if(c===`function`){if(r){for(;typeof o==`function`;)o=o();i=X(e,Array.isArray(o)?o:[o],Array.isArray(s)?s:[s])||i}else e.push(o),i=!0}else{let t=String(o);s&&s.nodeType===3&&s.data===t?e.push(s):e.push(document.createTextNode(t))}}}return i}function et(e,t,n=null){for(let r=0,i=t.length;r<i;r++)e.insertBefore(t[r],n)}function Z(e,t,n,r){if(n===void 0)return e.textContent=``;let i=r||document.createTextNode(``);if(t.length){let r=!1;for(let a=t.length-1;a>=0;a--){let o=t[a];if(i!==o){let t=o.parentNode===e;!r&&!a?t?e.replaceChild(i,o):e.insertBefore(i,n):t&&o.remove()}else r=!0}}else e.insertBefore(i,n);return[i]}var tt=[{title:`What to do now?`,prompts:[{title:`Next Best Action`,template:`I need to decide what to work on right now. Analyze my tasks and recommend the SINGLE best thing to do next.

Consider:
1. Current time of day and my likely energy level
2. Dependencies - what's blocking other work?
3. Deadlines - what's truly urgent?
4. Impact - what moves the needle most?
5. Context - what can I realistically complete now?

Give me:
- ONE specific task to focus on
- Why this task (2-3 bullet points)
- First concrete action to start (under 2 minutes)
- Expected time to complete`},{title:`90-Minute Power Block`,template:`Help me structure the next 90 minutes for maximum productivity.

Review my tasks and create:

**The ONE Thing** (15 words max)
What single outcome would make this block a success?

**Action Steps** (3-5 specific tasks)
- [Exact action verb + specific deliverable]
- Include time estimates for each

**Success Metrics**
How will I know I've succeeded? Be specific.

**Potential Blockers**
What might stop me? How do I prevent/handle it?

Format as a flat markdown checklist I can follow without thinking.`},{title:`Quick Win Hunter`,template:`Find me 1-2 tasks I can complete in the next 30 minutes that will give me momentum.

Criteria:
- Can be FULLY completed (not just started)
- Requires no external input or waiting
- Has visible/tangible output
- Moves a project forward OR removes a mental burden

For each task, tell me:
1. The specific task
2. Time estimate (be realistic)
3. What I'll have when done
4. Why this creates momentum

Give as a markdown checklist.`}]},{title:`Plan my day`,prompts:[{title:`Daily Blueprint`,template:`Create my daily plan. Be specific and realistic.

**Non-Negotiables** (max 3)
What MUST happen today no matter what?
1. [Task] - [Time needed] - [When]
2. 
3. 

**Energy Matching**
Morning (high energy): [Which complex/creative task?]
Afternoon (medium): [Which routine work?]
Late day (low): [Which admin/cleanup task?]

**Time Blocks**
[Start-End]: [Specific task/outcome]
Include 15-min buffers between major tasks

**End-of-Day Win**
One small task to complete last that will feel satisfying

**Contingency**
If I only have 2 hours today, which ONE task gets done?

Output as a flat markdown checklist (- [ ] Task name) that I can paste into my task manager.`},{title:`Reality-Based Schedule`,template:`Build a schedule that actually works with my real life.

First, identify:
- Fixed commitments (meetings, appointments)
- Realistic work windows between them
- My actual (not ideal) energy patterns today

Now create:

**Protected Time** (1-2 blocks max)
[Time]: [Most important work] - phone off, door closed

**Batch Windows**
[Time]: Communications (email, messages, calls)
[Time]: Quick tasks under 15 min each
[Time]: Admin/planning/review

**Flex Buffer**
30-60 minutes unscheduled for the unexpected

Give me exact times and specific tasks, not categories.
Output as a flat markdown checklist (- [ ] Task name) I can paste into my task manager.`},{title:`Minimum Viable Day`,template:`I'm overwhelmed. Help me plan the absolute minimum for a successful day.

**The ONE Thing**
If only one task gets done today, which creates the most relief or progress?
Task: [Specific task]
Time needed: [Realistic estimate]
When: [Specific time block]

**Two Supporting Tasks**
What two smaller tasks would most support the main one?
1. [15-30 min task]
2. [15-30 min task]

**Maintenance Minimum**
What's the bare minimum to keep things from falling apart?
- [5-10 min critical check-in]
- [5-10 min critical response]

Total time commitment: [Should be under 4 focused hours]

Everything else can wait.
Output as a simple markdown checklist.`}]},{title:`Plan my week`,prompts:[{title:`Weekly Big Rocks`,template:`Define my week's priorities using the Big Rocks principle.

**Three Big Rocks** (major outcomes)
What three things, if completed, would make this a successful week?
1. [Specific, measurable outcome] - Due: [Day]
2. [Specific, measurable outcome] - Due: [Day]
3. [Specific, measurable outcome] - Due: [Day]

**Rock Schedule**
Monday: [Which rock gets focus? How many hours?]
Tuesday: [Which rock gets focus? How many hours?]
Wednesday: [Which rock gets focus? How many hours?]
Thursday: [Which rock gets focus? How many hours?]
Friday: [Wrap-up, review, or overflow?]

**Pebbles** (important but smaller)
5-7 tasks that support the big rocks or maintain momentum
- [Task]: [Which day, how long?]

**Sand** (nice if time)
Tasks to do ONLY after rocks and pebbles are handled

What gets cut if I lose a day this week?

Provide as a flat markdown checklist for my task manager.`},{title:`Realistic Week Planner`,template:`Plan a week that accounts for how weeks actually go.

**Reality Check**
- Actual available hours: [Subtract meetings, commute, breaks]
- Energy reality: [When am I actually productive?]
- Interruption buffer: [How much time gets eaten by unexpected?]

**Must-Win Battles**
Maximum 3 things that MUST be done this week:
1. [Task] - [Hours needed] - [Spread across which days?]
2. 
3. 

**Daily Minimums**
What's the ONE thing for each day that defines success?
Mon: [30-90 min task]
Tue: [30-90 min task]
Wed: [30-90 min task]
Thu: [30-90 min task]
Fri: [30-90 min task]

**Overflow Plan**
Where does unfinished work go?
What can be dropped without consequence?

Give me a flat markdown checklist for the week.`}]},{title:`Help, I'm procrastinating`,prompts:[{title:`Procrastination Buster`,template:`I'm stuck. Get me unstuck with ONE specific action.

Looking at my tasks, identify:

**The Real Blocker** (pick the most likely)
□ Fear: "What if I fail/succeed/get judged?"
□ Confusion: "I don't know where to start"
□ Overwhelm: "This is too big"
□ Perfectionism: "It won't be good enough"
□ Boredom: "This feels pointless"

**The Antidote**
Based on the blocker, give me:
1. The absolute smallest next step (under 2 minutes)
2. Exact words/action to take (not concepts)
3. What to do immediately after that step

**Permission Slip**
Write me a 1-sentence permission to do this imperfectly.

**Momentum Builder**
If this works, what's the next 10-minute task?

Output as a simple markdown checklist.`},{title:`2-Minute Momentum`,template:`Pick ONE task I'm avoiding. Break it down to start NOW.

**The Task:** [Identify the specific task I'm avoiding most]

**2-Minute Start** 
Not "work on X" but the EXACT first action:
- Open [specific file/app/website]
- Write [specific first sentence/line]
- Send [specific message to specific person]
- Move [specific thing to specific place]

**Remove Friction**
What do I need to close/hide/prepare right now?
- Close: [Specific tabs/apps]
- Prepare: [Specific materials/files]
- Set timer for: [Exactly 2 minutes]

**The Deal**
"Do ONLY this 2-minute task. Permission to stop after. No commitment beyond that."

**If Momentum Happens**
Next 2-minute task ready: [Specific action]

Give me ultra-specific 2-minute actions as a markdown checklist.`},{title:`Pattern Interrupt`,template:`I'm in a procrastination spiral. Break the pattern.

**Physical Reset** (pick one, do now)
□ Stand up and stretch for 30 seconds
□ Get a glass of water
□ Walk to a different room
□ Do 5 push-ups or jumping jacks

**Mental Reset**
Answer: "What would this look like if it were easy?"
[Your response]

**The Ridiculous Version**
What's the laughably small version of this task?
Example: Instead of "write report" → "write the title"
Your task: [Make it absurdly small]

**Time Boxing**
"I'll work on this for exactly 10 minutes, then I'm free."
Start time: [Now]
End time: [Now + 10 min]
Task: [The ridiculous version]

**Reward Ready**
What will you do immediately after those 10 minutes?
[Specific reward/break activity]`}]},{title:`Better Habits`,prompts:[{title:`Micro Habit Designer`,template:`Design a habit so small it's impossible to fail.

**The Habit I Want:** [End goal habit]

**The 2-Minute Version:** [Scale it down to 2 minutes max]

**The Stack Formula:**
"After I [existing habit], I will [new 2-min habit]"

**Make It Obvious**
□ Visual cue: [What will I see?]
□ Phone reminder at: [Specific time]
□ Physical prep: [What to set out tonight?]

**The First Week Plan**
Days 1-3: [Even tinier version - 30 seconds]
Days 4-7: [The 2-minute version]
Week 2: [Slightly expanded - 3-5 minutes]

**Track It Simply**
□ Check off on: [Calendar/app/paper - pick ONE]
□ Celebration: [5-second celebration after doing it]

**If I Miss a Day**
"Never miss twice. Do 30-second version to maintain chain."`},{title:`Keystone Habit Finder`,template:`Identify the ONE habit that will trigger positive chain reactions.

**Potential Keystone Habits**
Analyze which ONE of these would impact the most areas:
□ Morning movement (affects: energy, mood, discipline)
□ Evening planning (affects: next day, sleep, anxiety)
□ Meal prep (affects: health, time, decisions)
□ Daily reading (affects: learning, wind-down, screen time)
□ Time blocking (affects: productivity, boundaries, focus)

**Your Keystone Selection**
The ONE to focus on: [Choose from above or identify your own]

**Ripple Effects**
If I do this consistently, what else improves?
1. [Secondary benefit]
2. [Secondary benefit]
3. [Secondary benefit]

**30-Day Experiment**
Start date: [Specific date]
Minimum daily dose: [5-15 minutes max]
Success metric: [What changes am I tracking?]

Focus ONLY on this one habit for 30 days.`},{title:`Bad Habit Replacer`,template:`Replace a bad habit with a better one using the same trigger.

**The Habit to Change:** [Specific bad habit]

**The Trigger Audit**
When does this happen?
- Time: [When in the day?]
- Location: [Where am I?]
- Emotion: [What am I feeling?]
- Preceding action: [What happens right before?]

**The Need It Meets**
What am I really seeking?
□ Stress relief
□ Stimulation/excitement
□ Connection
□ Escape/numbing
□ Energy boost
□ Reward/pleasure

**The Replacement**
New behavior that meets the SAME need:
[Specific alternative action]

**Implementation**
When [trigger] happens,
Instead of [bad habit],
I will [replacement behavior],
Because it gives me [same reward].

**Friction Design**
Make bad habit harder: [Specific action]
Make good habit easier: [Specific action]`}]},{title:`Various`,prompts:[{title:`Quick Decision Maker`,template:`I need to make a decision. Help me choose in the next 5 minutes.

**The Decision:** [State it in one sentence]

**Real Options** (2-4 max)
A: [Option]
B: [Option]
C: [Option if applicable]

**10-10-10 Test**
How will I feel about each option:
- In 10 minutes?
- In 10 months?
- In 10 years?

**Gut Check**
If I had to decide in 10 seconds: [Which option?]
What's my hesitation about that choice?

**The Decider**
Which option:
- Aligns with my values? [A/B/C]
- I'd recommend to a friend? [A/B/C]
- I'll regret NOT trying? [A/B/C]
- Is reversible if wrong? [A/B/C]

**Decision:** [Choose now]
**First action:** [What do I do in next hour?]`},{title:`Problem Solver Express`,template:`Solve my problem in 5 steps or less.

**Problem in one sentence:** [What's wrong?]

**Why this matters:** [Impact if unsolved]

**Root Cause** (pick most likely)
□ Resource issue (time/money/tools)
□ Knowledge gap (don't know how)
□ System failure (process broken)
□ People issue (communication/alignment)
□ External blocker (waiting on others)

**Three Solutions** (brainstorm fast)
1. Quick fix: [Band-aid solution for now]
2. Proper fix: [Real solution, more effort]
3. Workaround: [Different approach entirely]

**The Choice**
Going with: [Pick one]
Because: [One reason]
First step: [Specific action today]
Success looks like: [Measurable outcome]`},{title:`Stuck → Unstuck`,template:`I'm stuck on something. Get me moving in any direction.

**Where I'm Stuck:** [Describe in 1-2 sentences]

**Pattern Breaker** (do one now)
□ Explain it to a rubber duck
□ Draw it instead of writing
□ Work backwards from the end
□ Do the opposite for 5 minutes
□ Ask "What would [expert] do?"
□ List 10 bad solutions quickly

**New Angle**
What if:
- This were easy? [What would I do?]
- I had unlimited resources? [What would I do?]
- I had only 1 hour? [What would I do?]
- Someone else had to do it? [What would I tell them?]

**Minimum Viable Progress**
Smallest step that's still progress: [Define it]
Time needed: [5-15 minutes max]
Do it when: [Specific time today]

**If Still Stuck**
Who can help: [Specific person]
What to ask: [Specific question]`},{title:`Weekly Review Template`,template:`Quick weekly review. Keep it under 15 minutes.

**Last Week's Wins** (3 max)
1. [What went well?]
2. [What went well?]
3. [What went well?]

**Lessons Learned** (2 max)
1. [What didn't work?] → [What to try instead]
2. [What surprised me?] → [How to adapt]

**Progress Check**
Main goal progress: [X%]
On track? [Yes/No]
If no, what ONE thing needs to change?

**Next Week's Focus**
THE priority: [One main outcome]
Supporting tasks: [2-3 that enable the priority]
What I'm saying NO to: [Specifically]

**System Tweaks**
One small process improvement: [What and how]

**Energy Management**
When was I most productive? [Day/time]
When was I least productive? [Day/time]
Schedule adjustment: [What to change]`}]}],nt=U(`<button>`),rt=U(`<div>`),Q=e=>{let t=()=>e.class||``;return R(B,{get when(){return e.onClick},get fallback(){return(()=>{var n=rt();return q(n,()=>e.children),v(()=>G(n,`card ${t()}`.trim())),n})()},get children(){var n=nt();return K(n,`click`,e.onClick,!0),q(n,()=>e.children),v(()=>G(n,`card card-clickable ${t()}`.trim())),n}})};W([`click`]);var it=U(`<div class="intro page-fade"><h2>AI Productivity Prompts</h2><p class=text-muted>Choose what you need help with:`),at=U(`<h3>My Custom Prompts`),ot=U(`<p class=text-muted>Create & manage your own prompts`),st=U(`<div class="grid page-fade">`),ct=U(`<h3>`),lt=U(`<p class=text-muted> prompts`),ut=e=>[it(),(()=>{var t=st();return q(t,R(z,{each:tt,children:t=>R(dt,{category:t,onClick:()=>e.onSelectCategory(t)})}),null),q(t,R(Q,{get onClick(){return e.onCustomPromptsClick},get children(){return[at(),ot()]}}),null),t})()],dt=e=>R(Q,{get onClick(){return e.onClick},get children(){return[(()=>{var t=ct();return q(t,()=>e.category.title),t})(),(()=>{var t=lt();return q(t,()=>e.category.prompts.length,t.firstChild),t})()]}}),en=U(`<div class="stack page-fade"><h2 class=intro></h2><h3>Available Prompts:</h3><div class=stack>`),tn=U(`<h4>`),nn=e=>(()=>{var t=en(),n=t.firstChild,r=n.nextSibling.nextSibling;return q(n,()=>e.category.title),q(r,R(z,{get each(){return e.category.prompts},children:t=>R(Q,{onClick:()=>e.onSelectPrompt(t),get children(){var e=tn();return q(e,()=>t.title),e}})})),t})(),rn=(e,t)=>t?`${e}

Current tasks:
${t}`:e,an=e=>e.map(e=>`- [ ] ${e.title}`).join(`
`),on=(e,t=80)=>{if(!e)return`No preview available`;let n=e.split(`
`)[0]?.trim()||``;return n.length>t?n.substring(0,t)+`...`:n},sn=async e=>{try{return await navigator.clipboard.writeText(e),!0}catch(e){return console.error(`Failed to copy to clipboard:`,e),!1}},cn=e=>{let t=e.replace(/\./g,` `).replace(/-/g,` `);return`https://chat.openai.com/?q=${encodeURI(t)}`},ln=(e,t)=>{if(!e.startsWith(`project-`))return!0;let n=e.replace(`project-`,``);return t.some(e=>e.id===n)},un=(e,t)=>{let[n,r]=_(function(){try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch(n){return console.error(`Error reading localStorage key "${e}":`,n),t}}());return[n,t=>{try{let i=t instanceof Function?t(n()):t;r(()=>i),localStorage.setItem(e,JSON.stringify(i))}catch(t){console.error(`Error setting localStorage key "${e}":`,t)}}]},dn=()=>{let e=window.PluginAPI;return{getTasks:()=>e?.getTasks?.(),getCurrentContextTasks:()=>e?.getCurrentContextTasks?.(),getAllProjects:()=>e?.getAllProjects?.()}},er=()=>{let[e,t]=_(!1),n=dn();return{isLoading:e,loadTaskCounts:async()=>{t(!0);let e={},r={},i=[];try{let[t,a,o]=await Promise.all([n.getTasks(),n.getCurrentContextTasks(),n.getAllProjects()]);if(t){let n=t.filter(e=>!e.isDone);e.all=n.length,r.all=n.map(e=>e.title);let a=new Date,s=`${a.getFullYear()}-${String(a.getMonth()+1).padStart(2,`0`)}-${String(a.getDate()).padStart(2,`0`)}`,c=n.filter(e=>e.timeSpentOnDay?.[s]>0||new Date(e.created).toDateString()===a.toDateString());if(e.today=c.length,r.today=c.map(e=>e.title),o){let t=o.filter(e=>!e.isArchived);i.push(...t.map(e=>({id:e.id,title:e.title}))),t.forEach(t=>{let i=n.filter(e=>e.projectId===t.id);e[`project-${t.id}`]=i.length,r[`project-${t.id}`]=i.map(e=>e.title)})}}if(a){let t=a.filter(e=>!e.isDone);e.context=t.length,r.context=t.map(e=>e.title)}}catch(e){console.error(`Error loading task data:`,e)}finally{t(!1)}return{counts:e,previews:r,projects:i}},getTasksForSelection:async e=>{let t=dn(),n=[];try{if(e===`today`){let e=await t.getTasks();if(e){let t=new Date,r=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`;n=e.filter(e=>e.isDone?!1:e.timeSpentOnDay?.[r]>0||new Date(e.created).toDateString()===t.toDateString())}}else if(e===`context`){let e=await t.getCurrentContextTasks();e&&(n=e.filter(e=>!e.isDone))}else if(e===`all`){let e=await t.getTasks();e&&(n=e.filter(e=>!e.isDone))}else if(e.startsWith(`project-`)){let r=e.replace(`project-`,``),i=await t.getTasks();i&&(n=i.filter(e=>!e.isDone&&e.projectId===r))}}catch(e){console.error(`Error fetching tasks for selection:`,e)}return n}}},tr=U(`<button>`),$=e=>{let t=()=>{let t=e.class||``;switch(e.variant){case`icon`:return`btn-icon ${t}`.trim();case`back`:case`secondary`:return`btn-outline ${t}`.trim();default:return`btn-primary ${t}`.trim()}};return(()=>{var n=tr();return K(n,`click`,e.onClick,!0),q(n,()=>e.children),v(r=>{var i=t(),a=e.disabled,o=e.title;return i!==r.e&&G(n,r.e=i),a!==r.t&&(n.disabled=r.t=a),o!==r.a&&ue(n,`title`,r.a=o),r},{e:void 0,t:void 0,a:void 0}),n})()};W([`click`]);var nr=U(`<div class=row><span class=spinner></span><span class=text-muted>`),rr=e=>(()=>{var t=nr();return q(t.firstChild.nextSibling,()=>e.message||`Loading...`),t})(),ir=U(`<span class="text-muted text-sm">No tasks will be included`),ar=U(`<div class="stack page-fade"><h2 class=intro></h2><div class=card><div class=stack><div class=field><label for=task-selection>Include tasks in prompt:</label><select id=task-selection><option value=none>No tasks</option><option value=today>Today's tasks (<!> tasks)</option><option value=context>Current project/context (<!> tasks)</option><optgroup label="Individual Projects"></optgroup><option value=all>All tasks (<!> tasks)</option></select></div><div></div></div></div><textarea readonly rows=15></textarea><div class=actions><button class=btn-outline>🤖 Open in ChatGPT`),or=U(`<option> (<!> tasks)`),sr=U(`<span class="text-muted text-sm">No tasks available for this selection`),cr=U(`<div class=text-primary> (<!>):`),lr=U(`<div class=text-muted>...and <!> more`),ur=U(`<div>`),dr=U(`<div class=text-sm>`),ei=U(`<div>• `),ti=`ai-productivity-task-selection`,ni=e=>{let[t,n]=un(ti,`none`),[r,i]=_({}),[a,o]=_({}),[s,c]=_([]),[l,u]=_(``),[d,f]=_(`📋 Copy to clipboard`),{isLoading:p,loadTaskCounts:m,getTasksForSelection:h}=er(),g=async()=>{let{counts:e,previews:t,projects:n}=await m();i(e),o(t),c(n)},y=()=>{ln(t(),s())||n(`none`)},b=async()=>{let n=e.selectedPrompt?.prompt;if(!n)return;let r=``,i=t();if(i!==`none`){let e=await h(i);e.length>0&&(r=an(e))}let a=rn(n.template,r);u(a),e.onUpdatePrompt(a)},x=async e=>{n(e),await b()},ee=async()=>{await sn(l())&&(f(`Copied!`),setTimeout(()=>f(`📋 Copy to clipboard`),1500))},C=()=>{let e=t();return e===`today`?`Today's tasks`:e===`context`?`Context tasks`:e===`all`?`All tasks`:e.startsWith(`project-`)?s().find(t=>`project-${t.id}`===e)?.title||`Project`:``};return S(async()=>{await g(),y(),await b()}),(()=>{var n=ar(),i=n.firstChild,o=i.nextSibling,c=o.firstChild.firstChild,u=c.firstChild.nextSibling,f=u.firstChild.nextSibling,m=f.firstChild.nextSibling;m.nextSibling;var h=f.nextSibling,g=h.firstChild.nextSibling;g.nextSibling;var _=h.nextSibling,y=_.nextSibling,b=y.firstChild.nextSibling;b.nextSibling;var S=c.nextSibling,w=o.nextSibling,T=w.nextSibling,E=T.firstChild;return q(i,()=>e.selectedPrompt.prompt.title),u.addEventListener(`change`,e=>x(e.target.value)),q(f,()=>r().today||0,m),q(h,()=>r().context||0,g),q(_,R(z,{get each(){return s()},children:e=>(()=>{var t=or(),n=t.firstChild,i=n.nextSibling;return i.nextSibling,q(t,()=>e.title,n),q(t,()=>r()[`project-${e.id}`]||0,i),v(()=>t.value=`project-${e.id}`),t})()})),q(y,()=>r().all||0,b),q(S,R(B,{get when(){return p()},get children(){return R(rr,{message:`Loading tasks...`})}}),null),q(S,R(B,{get when(){return!p()},get children(){return[R(B,{get when(){return t()===`none`},get children(){return ir()}}),R(B,{get when(){return t()!==`none`},get children(){return R(ri,{get selection(){return t()},get previews(){return a()},get counts(){return r()},get displayName(){return C()}})}})]}}),null),q(T,R($,{onClick:ee,get children(){return d()}}),E),E.$$click=()=>window.open(cn(l()),`_blank`,`noopener,noreferrer`),v(()=>u.value=t()),v(()=>w.value=l()),n})()},ri=e=>{let t=()=>e.previews[e.selection]||[],n=()=>t().length===0;return(()=>{var r=dr();return q(r,R(B,{get when(){return n()},get children(){return sr()}}),null),q(r,R(B,{get when(){return!n()},get children(){return[(()=>{var t=cr(),n=t.firstChild,r=n.nextSibling;return r.nextSibling,q(t,()=>e.displayName,n),q(t,()=>e.counts[e.selection]||0,r),t})(),(()=>{var e=ur();return q(e,R(z,{get each(){return t().slice(0,3)},children:e=>(()=>{var t=ei();return t.firstChild,q(t,e,null),t})()}),null),q(e,R(B,{get when(){return t().length>3},get children(){var e=lr(),n=e.firstChild.nextSibling;return n.nextSibling,q(e,()=>t().length-3,n),e}}),null),e})()]}}),null),r})()};W([`click`]);var ii=`ai-productivity-custom-prompts`,ai=1,oi=class e{constructor(){this.pluginAPI=window.PluginAPI}static getInstance(){return e.instance||=new e,e.instance}async loadPrompts(){try{if(!this.pluginAPI?.loadSyncedData)return console.warn(`loadSyncedData not available, using localStorage fallback`),this.loadFromLocalStorage();let e=await this.pluginAPI.loadSyncedData();return e?(JSON.parse(e).prompts||[]).filter(e=>e&&typeof e==`object`&&typeof e.title==`string`&&typeof e.template==`string`):[]}catch(e){return console.error(`Error loading custom prompts:`,e),this.loadFromLocalStorage()}}async savePrompts(e){let t={prompts:e,version:ai};try{if(!this.pluginAPI?.persistDataSynced){console.warn(`persistDataSynced not available, using localStorage fallback`),this.saveToLocalStorage(e);return}await this.pluginAPI.persistDataSynced(JSON.stringify(t))}catch(t){console.error(`Error saving custom prompts:`,t),this.saveToLocalStorage(e)}}async addPrompt(e,t){let n=await this.loadPrompts();n.push({title:e,template:t}),await this.savePrompts(n)}async updatePrompt(e,t,n){let r=await this.loadPrompts();if(e<0||e>=r.length)throw Error(`Prompt index out of range`);r[e]={title:t,template:n},await this.savePrompts(r)}async deletePrompt(e){let t=await this.loadPrompts();if(e<0||e>=t.length)throw Error(`Prompt index out of range`);t.splice(e,1),await this.savePrompts(t)}loadFromLocalStorage(){try{let e=localStorage.getItem(ii);return e?(JSON.parse(e).prompts||[]).filter(e=>e&&typeof e==`object`&&typeof e.title==`string`&&typeof e.template==`string`):[]}catch(e){return console.error(`Error loading from localStorage:`,e),[]}}saveToLocalStorage(e){try{let t={prompts:e,version:ai};localStorage.setItem(ii,JSON.stringify(t))}catch(e){console.error(`Error saving to localStorage:`,e)}}},si=U(`<div class=empty-state><p class=text-muted>`),ci=U(`<p class=text-muted>`),li=e=>(()=>{var t=si();return q(t.firstChild,()=>e.title),q(t,(()=>{var t=V(()=>!!e.message);return()=>t()&&(()=>{var t=ci();return q(t,()=>e.message),t})()})(),null),q(t,()=>e.action,null),t})(),ui=U(`<div class=page-fade><div class=page-header><h2>My Custom Prompts`),di=U(`<div class=stack>`),ea=U(`<span class=material-icons aria-hidden=true>edit`),ta=U(`<span class=material-icons aria-hidden=true>delete`),na=U(`<div class=card><div class=stack><div class=page-header><h3></h3><div class=row></div></div><p class=text-muted></p><div class=actions>`),ra=e=>{let[t,n]=_([]),[r,i]=_(!1),a=oi.getInstance(),o=async()=>{i(!0);try{let e=await a.loadPrompts();n(e)}catch(e){console.error(`Error loading custom prompts:`,e)}finally{i(!1)}},s=async e=>{let n=t()[e];if(confirm(`Delete prompt "${n.title}"? This cannot be undone.`))try{await a.deletePrompt(e),await o()}catch(e){console.error(`Error deleting prompt:`,e),alert(`Error deleting prompt. Please try again.`)}},c=()=>R($,{onClick:()=>e.onEditPrompt(null),children:`➕ Add Custom Prompt`});return S(o),(()=>{var n=ui(),i=n.firstChild;return i.firstChild,q(i,R(c,{}),null),q(n,(()=>{var n=V(()=>!!r());return()=>n()?R(rr,{message:`Loading custom prompts...`}):V(()=>t().length===0)()?R(li,{title:`No custom prompts yet.`,message:`Create your first custom prompt to get started!`,get action(){return R(c,{})}}):(()=>{var n=di();return q(n,R(z,{get each(){return t()},children:(t,n)=>R(ia,{prompt:t,get index(){return n()},onSelect:()=>e.onSelectPrompt(t,n()),onEdit:()=>e.onEditPrompt(t,n()),onDelete:()=>s(n())})})),n})()})(),null),n})()},ia=e=>(()=>{var t=na(),n=t.firstChild.firstChild,r=n.firstChild,i=r.nextSibling,a=n.nextSibling,o=a.nextSibling;return q(r,()=>e.prompt.title),q(i,R($,{variant:`icon`,get onClick(){return e.onEdit},title:`Edit prompt`,get children(){return ea()}}),null),q(i,R($,{variant:`icon`,get onClick(){return e.onDelete},title:`Delete prompt`,get children(){return ta()}}),null),q(a,()=>on(e.prompt.template)),q(o,R($,{get onClick(){return e.onSelect},children:`Use This Prompt`})),t})(),aa=U(`<div class=page-fade><h2></h2><div class=stack><div class=callout><div class=stack><p class=text-muted>Create a custom prompt template. Your current tasks will be automatically appended when you use this prompt.</p><p class=text-muted><strong>Tip:</strong> Press Ctrl+Enter (or Cmd+Enter) to save quickly.</p></div></div><div class=field><label for=prompt-title>Prompt Title:</label><input id=prompt-title type=text placeholder="e.g., Daily Priority Planner"autocomplete=off></div><div class=field><label for=prompt-textarea>Prompt Template:</label><textarea id=prompt-textarea placeholder="Enter your custom prompt here... \r
\r
Example:\r
Help me prioritize my tasks for maximum impact today. Consider:\r
- Urgency vs importance\r
- Dependencies between tasks  \r
- My current energy level\r
- Available time blocks\r
\r
Give me a specific action plan with time estimates."rows=12 autocomplete=off></textarea></div><div class=actions><button class=btn-outline>Cancel</button><button class=btn-primary>`),oa=e=>{let[t,n]=_(``),[r,i]=_(``),[a,o]=_(!1),s=oi.getInstance(),c=()=>e.prompt!==null;S(()=>{e.prompt&&(n(e.prompt.title),i(e.prompt.template))});let l=async()=>{let n=t().trim(),i=r().trim();if(!n)alert(`Please enter a title for your prompt.`);else if(!i)alert(`Please enter a prompt template.`);else{o(!0);try{c()&&e.index!==void 0?await s.updatePrompt(e.index,n,i):await s.addPrompt(n,i),e.onSave()}catch(e){console.error(`Error saving prompt:`,e),alert(`Error saving prompt. Please try again.`)}finally{o(!1)}}},u=e=>{(e.ctrlKey||e.metaKey)&&e.key===`Enter`&&(e.preventDefault(),l())};return(()=>{var o=aa(),s=o.firstChild,d=s.nextSibling.firstChild.nextSibling,f=d.firstChild.nextSibling,p=d.nextSibling,m=p.firstChild.nextSibling,h=p.nextSibling.firstChild,g=h.nextSibling;return q(s,()=>c()?`Edit Custom Prompt`:`Create Custom Prompt`),f.$$input=e=>n(e.currentTarget.value),m.$$keydown=u,m.$$input=e=>i(e.currentTarget.value),ue(m,`spellcheck`,!0),K(h,`click`,e.onCancel,!0),g.$$click=l,q(g,(()=>{var e=V(()=>!!a());return()=>e()?`Saving...`:c()?`Update Prompt`:`Save Prompt`})()),v(e=>{var n=a(),i=a()||!t().trim()||!r().trim();return n!==e.e&&(h.disabled=e.e=n),i!==e.t&&(g.disabled=e.t=i),e},{e:void 0,t:void 0}),v(()=>f.value=t()),v(()=>m.value=r()),o})()};W([`input`,`keydown`,`click`]);var sa=()=>{let[e,t]=_(`home`),[n,r]=_(null),[i,a]=_(null),[o,s]=_(null),[c,l]=_(null);return{currentView:e,selectedCategory:n,selectedPrompt:i,selectedCustomPrompt:o,editingPrompt:c,navigateToCategory:e=>{r(e),t(`category`)},navigateToPrompt:e=>{let r=n();r&&(a({category:r,prompt:e}),t(`prompt`))},navigateToCustomPrompts:()=>{t(`custom`)},navigateToCustomPrompt:(e,n)=>{s({prompt:e,index:n}),a({category:{title:`Custom Prompts`,prompts:[]},prompt:{title:e.title,template:e.template}}),t(`prompt`)},navigateToCustomPromptEditor:(e,n)=>{l({prompt:e,index:n}),t(`custom-editor`)},navigateBack:()=>{let n=e();n===`prompt`?o()?(t(`custom`),a(null),s(null)):(t(`category`),a(null)):n===`category`?(t(`home`),r(null)):n===`custom`?t(`home`):n===`custom-editor`&&(t(`custom`),l(null))},saveCustomPrompt:()=>{t(`custom`),l(null)},cancelCustomPromptEdit:()=>{t(`custom`),l(null)}}},ca=U(`<header class="page-header page-fade">`),la=U(`<div class=page><main>`),ua=()=>{let[e,t]=_(``),{currentView:n,selectedCategory:r,selectedPrompt:i,editingPrompt:a,navigateToCategory:o,navigateToPrompt:s,navigateToCustomPrompts:c,navigateToCustomPrompt:l,navigateToCustomPromptEditor:u,navigateBack:d,saveCustomPrompt:f,cancelCustomPromptEdit:p}=sa(),m=e=>{t(e)},h=()=>n()!==`home`;return(()=>{var e=la(),t=e.firstChild;return q(e,R(B,{get when(){return h()},get children(){var e=ca();return q(e,R($,{variant:`back`,onClick:d,children:`← Back`})),e}}),t),q(t,R(B,{get when(){return n()===`home`},get children(){return R(ut,{onSelectCategory:o,onCustomPromptsClick:c})}}),null),q(t,R(B,{get when(){return V(()=>n()===`category`)()&&r()},get children(){return R(nn,{get category(){return r()},onSelectPrompt:s})}}),null),q(t,R(B,{get when(){return V(()=>n()===`prompt`)()&&i()},get children(){return R(ni,{get selectedPrompt(){return i()},onUpdatePrompt:m})}}),null),q(t,R(B,{get when(){return n()===`custom`},get children(){return R(ra,{onSelectPrompt:l,onEditPrompt:u})}}),null),q(t,R(B,{get when(){return n()===`custom-editor`},get children(){return R(oa,{get prompt(){return a()?.prompt||null},get index(){return a()?.index},onSave:f,onCancel:p})}}),null),e})()},da=document.getElementById(`root`);function eo(){window.PluginAPI===void 0?setTimeout(eo,100):da&&le(()=>R(ua,{}),da)}eo();