(() => {
  "use strict";
  const get = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const clock = get("#clock");
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kuala_Lumpur", hour: "2-digit", minute: "2-digit", second: "2-digit"
  });
  function updateClock() {
    const now = new Date();
    clock.textContent = formatter.format(now) + " MYT";
    clock.dateTime = now.toISOString();
  }
  updateClock();
  setInterval(updateClock, 1000);
  get("#year").textContent = new Date().getFullYear();
  const menu = get(".menu");
  const nav = get("#navigation");
  function toggle(open) {
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    get("main").inert = get("footer").inert = open;
    if (open) nav.querySelector("a").focus({preventScroll:true});
  }
  menu.onclick = () => toggle(menu.getAttribute("aria-expanded") !== "true");
  get(".header").addEventListener("click", e => {
    if (e.target.closest("a")) toggle(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      toggle(false); menu.focus();
    }
  });
  matchMedia("(max-width:700px)").addEventListener("change",()=>toggle(false));
  const motion=get("#motion"), reduced=matchMedia("(prefers-reduced-motion: reduce)");
  let paused=false;
  try{paused=localStorage.getItem("arif-motion")==="off"}catch{}
  function applyMotion(){
    document.body.classList.toggle("paused",paused);
    motion.hidden=reduced.matches;
    motion.textContent=paused?"Resume motion":"Pause motion";
    get("#emblem").disabled=paused||reduced.matches||get("#emblem").classList.contains("fallback");
    document.dispatchEvent(new Event("motionchange"));
  }
  applyMotion();
  reduced.addEventListener("change",applyMotion);
  motion.onclick=()=>{
    paused=!paused; applyMotion();
    try{localStorage.setItem("arif-motion",paused?"off":"on")}catch{}
  };
  if ("IntersectionObserver" in window) {
    const reveal=new IntersectionObserver(changes=>changes.forEach(c=>{
      if(!c.isIntersecting)return;
      c.target.classList.remove("waiting");
      reveal.unobserve(c.target);
    }), {rootMargin:"0px 0px -5% 0px"});
    all(".reveal").forEach(el=>{el.classList.add("waiting");reveal.observe(el)});
  }
  let timer;
  get("#copy").onclick=async()=>{
    const email=get(".email a");
    const status=get("#status");
    try{
      await navigator.clipboard.writeText(email.textContent);
      status.textContent="Email copied";
    }catch{
      const range=document.createRange();
      range.selectNodeContents(email);
      getSelection().removeAllRanges();getSelection().addRange(range);
      status.textContent="Address selected for copying";
    }
    clearTimeout(timer);
    timer=setTimeout(()=>status.textContent="",3200);
  };
  // Project details are linked by hash so a particular project can be shared.
  const details={
    duitsense:[
      "I contributed to the Gmail receipt importer in DuitSense, a personal finance app for Android. Users can review and edit amounts extracted from emails and PDF receipts before saving.",
      "I checked the amounts against the original receipts and verified on Android that scanning a saved receipt again didn’t create a second expense.",
      "Flutter, Gmail integration and Android functional testing"
    ],
    ppdk:[
      "I tested the learning platform’s API to verify that teachers could see results only for their own classes.",
      "I submitted the same work twice and checked the learner’s score in PostgreSQL to confirm that the second submission earned no extra points.",
      "API access control testing, PostgreSQL and data validation"
    ],
    queue:[
      "I built a Java Swing interface for customers to place food orders. Each order joins the back of a queue, and the kitchen gets the oldest order first.",
      "I implemented the first-in, first-out queue with an array. Try adding a new order, then serve the next customer to see which order leaves.",
      "Java, Swing and an array-based FIFO queue"
    ],
    database:[
      "I translated a tuition centre’s business rules into an entity–relationship diagram, then wrote the database schema in Oracle SQL.",
      "I normalised the tables to third normal form. This keeps details about each entity in one place, so a change to a single record doesn’t require edits across many rows.",
      "Oracle SQL, entity–relationship modelling and third normal form"
    ]
  };
  const dialog=get("#detail"), contents=get("#contents"), keys=Object.keys(details);
  let current, opener;
  function queueDemo(box){
    box.innerHTML='<h3>Queue example</h3><p>Sample orders, with the next customer on the left.</p><div class="queue-list" aria-live="polite"></div><div class="actions"><button>Add order</button><button>Serve next</button><button>Reset</button></div><div role="status"></div>';
    const [add,serve,reset]=box.querySelectorAll("button");
    let queue=[],next;
    function show(message){
      box.querySelector(".queue-list").innerHTML=queue.map(n=>"<span>#"+n+"</span>").join("")||"No orders waiting";
      box.querySelector('[role="status"]').textContent=message;
      add.disabled=queue.length===5;
      serve.disabled=!queue.length;
    }
    add.onclick=()=>{queue.push(next++);show(queue.length===5?"Queue full. Serve an order to make room.":"Added order #"+queue.at(-1))};
    serve.onclick=()=>show("Served order #"+queue.shift());
    reset.onclick=()=>{queue=[101,102,103];next=104;show("")};
    reset.onclick();
  }
  function showProject(key){
    const link=get('.work a[href="#'+key+'"]');
    const [intro,note,stack]=details[key];
    current=key;
    if(!dialog.open)opener=link;
    contents.innerHTML='<img alt="" src="assets/'+key+'.svg"><div><time class="micro">'+link.querySelector("time").textContent+'</time><h2 id="detail-title">'+link.querySelector("h3").textContent+'</h2><p>'+intro+'</p><p>'+note+'</p><p class="tools">'+stack+'</p></div>';
    if(key==="queue"){
      const demo=document.createElement("section");
      demo.className="demo";
      contents.lastElementChild.append(demo);
      queueDemo(demo);
    }
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    dialog.querySelector("form button").focus({preventScroll:true});
  }
  function followHash(){
    const key=location.hash.slice(1);
    if(keys.includes(key))showProject(key);
    else if(dialog.open)dialog.close();
  }
  window.addEventListener("hashchange",followHash);
  dialog.addEventListener("click",e=>{
    const r=dialog.getBoundingClientRect();
    if(e.target===dialog && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom))dialog.close();
  });
  dialog.addEventListener("close",()=>{
    if(keys.includes(location.hash.slice(1)))history.replaceState(null,"","#projects");
    if(opener){
      const bounds=opener.getBoundingClientRect();
      if(bounds.top<0||bounds.top>innerHeight)opener.scrollIntoView({block:"center",behavior:"instant"});
      opener.focus({preventScroll:true});
    }
  });
  get(".next").onclick=()=>{
    const key=keys[(keys.indexOf(current)+1)%keys.length];
    history.replaceState(null,"","#"+key);showProject(key);
  };
  followHash();
})();
