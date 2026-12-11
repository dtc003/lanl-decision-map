/* Shared helpers: header, disclaimer, lookups, drawer */
(function(){
  const D = window.DATA;
  const idx = (arr)=>Object.fromEntries(arr.map(x=>[x.id,x]));
  const B = idx(D.boards), L = idx(D.leaders), DEC = idx(D.decisions), CAT = idx(D.categories), IMP = idx(D.imperatives);

  const page = document.body.dataset.page;
  const nav = [
    ["index.html","Home","home"],["boards.html","By Board","boards"],
    ["decisions.html","By Decision","decisions"],["leaders.html","By Leader","leaders"]
  ];
  document.body.insertAdjacentHTML("afterbegin", `
    <div class="disclaimer">Portfolio representation of work by <b>Dallin Christensen</b>. All data, boards, people and decision rights here are <b>illustrative assumptions</b>. They do not reflect Los Alamos National Laboratory's actual governance.</div>
    <header class="topbar"><div class="topbar-inner">
      <a class="brand" href="index.html"><div class="brand-mark">DA</div>
        <div class="brand-text">Decision Architecture <span>· LANL (spoofed model)</span></div></a>
      <nav class="nav">${nav.map(([h,t,p])=>`<a href="${h}" class="${p===page?'active':''}">${t}</a>`).join("")}</nav>
    </div></header>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer><div>Built by Dallin Christensen · ${D.meta.version}. Synthetic dataset modeled on publicly posted org structure only.</div>
    <div>Static site · no real or confidential data</div></footer>
    <div class="drawer-scrim" id="scrim"></div>
    <aside class="drawer" id="drawer"><button class="close" id="drawerClose" aria-label="Close">✕</button><div id="drawerBody"></div></aside>`);

  const drawer = document.getElementById("drawer"), scrim = document.getElementById("scrim");
  function openDrawer(html){ document.getElementById("drawerBody").innerHTML = html; drawer.classList.add("open"); scrim.classList.add("open"); drawer.scrollTop=0; }
  function closeDrawer(){ drawer.classList.remove("open"); scrim.classList.remove("open"); if(window.onDrawerClose) window.onDrawerClose(); }
  scrim.onclick = closeDrawer; document.getElementById("drawerClose").onclick = closeDrawer;
  document.addEventListener("keydown", e=>{ if(e.key==="Escape") closeDrawer(); });

  const initials = (n)=>n.replace(/^(Dr\.|Hon\.)\s*/,"").split(/[\s,]+/).filter(w=>/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join("");

  // derived relationships
  const boardsOfLeader = (lid)=>D.boards.filter(b=>b.members.includes(lid));
  const decisionsOfBoard = (bid)=>D.decisions.filter(d=>d.path.some(s=>s.board===bid));
  const boardsOfDecision = (did)=>[...new Set(DEC[did].path.map(s=>s.board))];
  const leadersOfDecision = (did)=>Object.keys(DEC[did].raci);
  const decisionsOfLeader = (lid)=>{
    const myBoards = new Set(boardsOfLeader(lid).map(b=>b.id));
    return D.decisions.map(d=>{
      const raci = d.raci[lid] || null;
      const via = [...new Set(d.path.map(s=>s.board).filter(b=>myBoards.has(b)))];
      return (raci || via.length) ? {d, raci, via} : null;
    }).filter(Boolean);
  };

  const personCard = (lid, extra="")=>{ const p=L[lid]; if(!p) return ""; return `<a class="person" href="leaders.html#${lid}">
     <div class="avatar">${initials(p.name)}</div><div style="flex:1;min-width:0"><div class="n">${p.name}</div><div class="t">${p.title}</div></div>${extra}</a>`; };

  const hash = ()=>decodeURIComponent(location.hash.replace(/^#/,""));

  window.APP = { D, B, L, DEC, CAT, IMP, openDrawer, closeDrawer, initials, boardsOfLeader, decisionsOfBoard,
    boardsOfDecision, leadersOfDecision, decisionsOfLeader, personCard, hash,
    ROLE_ORDER:["Initiate","Review","Recommend","Decide","Approve","Inform"],
    RACI_LABEL:{R:"Responsible",A:"Accountable",C:"Consulted",I:"Informed"} };
})();
