/* ==========================================================================
   SPOOFED DATASET — ILLUSTRATIVE ONLY
   The directorate structure loosely follows LANL's *publicly posted*
   org chart (Director's Office, three Deputy Lab Directors, ALDs) and the
   public fact that Triad National Security, LLC manages the Lab for NNSA.
   EVERYTHING ELSE — board names, charters, membership, decision rights,
   thresholds, cycle times, and all person names — is invented.
   ========================================================================== */

window.DATA = (function () {

  /* ---------- Strategic imperatives (public framing from the Lab Agenda) --- */
  const imperatives = [
    { id: "ND", name: "Nuclear Deterrence",     color: "#e8833a" },
    { id: "TR", name: "Threat Reduction",       color: "#5fb3a1" },
    { id: "TL", name: "Technical Leadership",   color: "#7a9cf0" },
    { id: "TO", name: "Trustworthy Operations", color: "#d7b65d" }
  ];

  /* ---------- Decision categories --------------------------------------- */
  const categories = [
    { id: "strategy",  name: "Strategy & Planning",     color: "#7a9cf0" },
    { id: "budget",    name: "Budget & Investment",     color: "#d7b65d" },
    { id: "capital",   name: "Capital & Infrastructure",color: "#c98bdb" },
    { id: "weapons",   name: "Weapons Program",         color: "#e8833a" },
    { id: "safety",    name: "Nuclear & Worker Safety", color: "#e5655b" },
    { id: "security",  name: "Security & Cyber",        color: "#5fb3a1" },
    { id: "workforce", name: "Workforce & Talent",      color: "#9fc46a" },
    { id: "partner",   name: "Partnerships & Sponsors", color: "#6fc3df" }
  ];

  /* ---------- Leaders (role titles mirror public structure; names are FICTIONAL) */
  const leaders = [
    // Director's Office
    { id: "DIR",   name: "Dr. Elena Marsh",     title: "Laboratory Director", short: "Director", org: "Director's Office", reportsTo: null,
      bio: "Leads all research, programs and operations; also serves as President & CEO of the managing contractor (spoofed persona)." },
    { id: "SD",    name: "Karen Whitfield",     title: "Staff Director", short: "Staff Director", org: "Director's Office", reportsTo: "DIR",
      bio: "Runs the Director's Office, governance calendar and board liaison work. Acts as secretariat for the Leadership Team." },
    { id: "DDSTE", name: "Dr. Rohan Patel",     title: "Deputy Lab Director, Science, Technology & Engineering", short: "DDST&E", org: "Director's Office", reportsTo: "DIR",
      bio: "Owns the science and capability base, LDRD and the Lab's research directorates." },
    { id: "DDW",   name: "Dr. Thomas Ridley",   title: "Deputy Lab Director, Weapons", short: "DDW", org: "Director's Office", reportsTo: "DIR",
      bio: "Owns the weapons program: design, engineering, production and plutonium infrastructure." },
    { id: "DDOPS", name: "Marcus Delgado",      title: "Deputy Lab Director, Operations", short: "DDOPS", org: "Director's Office", reportsTo: "DIR",
      bio: "Owns mission operations: business, facilities, ESH&Q, security and capital projects." },
    { id: "GC",    name: "Priya Anand, J.D.",   title: "General Counsel", short: "General Counsel", org: "Director's Office", reportsTo: "DIR",
      bio: "Legal advisor to the Director and boards; reviews contract, liability and compliance decisions." },
    { id: "CSO",   name: "Dr. Alan Kessler",    title: "Director, Strategic Assessment Office", short: "Strategy Office", org: "Director's Office", reportsTo: "DIR",
      bio: "Runs independent strategic analysis for leadership; staffs the Lab Agenda process (spoofed role)." },

    // DDST&E
    { id: "ALDPS",   name: "Dr. Naomi Fujita",   title: "ALD, Physical Sciences", short: "ALDPS", org: "DDST&E", reportsTo: "DDSTE",
      bio: "Physics, materials and user facilities (e.g., accelerator science)." },
    { id: "ALDSCT",  name: "Dr. Graham Okafor",  title: "ALD, Simulation, Computing & Theory", short: "ALDSCT", org: "DDST&E", reportsTo: "DDSTE",
      bio: "HPC, AI, computational science and theory. Owns platform roadmaps." },
    { id: "ALDCELS", name: "Dr. Sofia Lindqvist",title: "ALD, Chemical, Earth & Life Sciences", short: "ALDCELS", org: "DDST&E", reportsTo: "DDSTE",
      bio: "Chemistry, bioscience, earth and environmental sciences." },
    { id: "ALDGS",   name: "Dr. James Whitaker", title: "ALD, Global Security", short: "ALDGS", org: "DDST&E", reportsTo: "DDSTE",
      bio: "Threat reduction, nonproliferation, intelligence and defense sponsor portfolios." },

    // DDW
    { id: "ALDX",  name: "Dr. Ruth Calloway",   title: "ALD, Weapons Physics", short: "ALDX", org: "DDW", reportsTo: "DDW",
      bio: "Design physics, certification and experimental campaigns." },
    { id: "ALDW",  name: "Daniel Ortega",       title: "ALD, Weapons Engineering", short: "ALDW", org: "DDW", reportsTo: "DDW",
      bio: "Systems engineering, surety and qualification." },
    { id: "ALDWP", name: "Lisa Brennan",        title: "ALD, Weapons Production", short: "ALDWP", org: "DDW", reportsTo: "DDW",
      bio: "Component manufacturing and production schedule delivery." },
    { id: "ALDPI", name: "Victor Sandoval",     title: "ALD, Plutonium Infrastructure", short: "ALDPI", org: "DDW", reportsTo: "DDW",
      bio: "Plutonium facility operations and pit-production capability." },

    // DDOPS
    { id: "ALDBM",   name: "Hannah Cho, CPA",   title: "ALD, Business Management (CFO)", short: "ALDBM / CFO", org: "DDOPS", reportsTo: "DDOPS",
      bio: "Budget, finance, procurement, overhead rates and the Lab's financial plan." },
    { id: "ALDFO",   name: "Robert Haines",     title: "ALD, Facilities & Operations", short: "ALDFO", org: "DDOPS", reportsTo: "DDOPS",
      bio: "Facility operations, maintenance and utilities." },
    { id: "ALDICP",  name: "Michelle Tran, P.E.",title: "ALD, Infrastructure & Capital Projects", short: "ALDICP", org: "DDOPS", reportsTo: "DDOPS",
      bio: "Line-item and general-plant projects; project management system owner." },
    { id: "ALDESHQ", name: "Samuel Greene",     title: "ALD, Environment, Safety, Health & Quality", short: "ALDESHQ", org: "DDOPS", reportsTo: "DDOPS",
      bio: "Nuclear safety basis, worker safety, environmental compliance and QA." },
    { id: "ALDDP",   name: "Carmen Vigil",      title: "ALD, Defense Protection (Security)", short: "ALDDP", org: "DDOPS", reportsTo: "DDOPS",
      bio: "Physical security, classification, counterintelligence liaison and insider threat." },
    { id: "CIO",     name: "Nathan Brooks",     title: "Chief Information Officer", short: "CIO", org: "DDOPS", reportsTo: "DDOPS",
      bio: "Enterprise IT and cyber security; authorizing official for unclassified systems (spoofed)." },
    { id: "CHRO",    name: "Angela Romero",     title: "Chief Human Resources Officer", short: "CHRO", org: "DDOPS", reportsTo: "DDOPS",
      bio: "Workforce planning, compensation, hiring and talent programs." },

    // External / governance
    { id: "TRIADCHAIR", name: "Hon. Peter Vance", title: "Chair, Managing-Contractor Board", short: "Board Chair", org: "Governance", reportsTo: null,
      bio: "Chairs the parent LLC board that oversees the contractor's management of the Lab (spoofed persona)." },
    { id: "FOM",   name: "Diane Whitcomb",      title: "NNSA Field Office Manager", short: "Field Office", org: "External (NNSA)", reportsTo: null,
      bio: "Federal counterpart on site. Approves safety basis, contract deliverables and certain project decisions (spoofed persona)." }
  ];

  /* ---------- Boards / governance bodies (ALL SPOOFED) ------------------- */
  // tier: 0 = Owner/Federal, 1 = Corporate governance, 2 = Executive, 3 = Councils, 4 = Review boards
  const boards = [
    { id: "NNSA", name: "NNSA Field Office", abbr: "NNSA-FO", tier: 0, type: "External",
      chair: "FOM", members: ["FOM"], cadence: "Continuous; monthly exec review",
      charter: "Federal oversight. Approves safety basis documents, Critical Decisions on capital projects, and contract deliverables. Receives notifications on reportable events.",
      authority: "Federal approval authority" },
    { id: "BOD", name: "Managing-Contractor Board of Directors", abbr: "BoD", tier: 1, type: "Governance",
      chair: "TRIADCHAIR", members: ["TRIADCHAIR", "DIR"], cadence: "Quarterly",
      charter: "Fiduciary oversight of the LLC. Approves the annual Lab Agenda, Director's goals and compensation, and enterprise risk appetite.",
      authority: "Corporate approval" },
    { id: "BMOC", name: "Board Mission & Operations Committee", abbr: "MOC", tier: 1, type: "Governance",
      chair: "TRIADCHAIR", members: ["TRIADCHAIR", "DIR", "DDOPS", "ALDESHQ"], cadence: "Quarterly (pre-BoD)",
      charter: "Committee of the Board. Takes a deep look at operational performance, safety, security and contractor assurance. Recommends items to the full Board.",
      authority: "Recommend to BoD" },

    { id: "LT", name: "Laboratory Leadership Team", abbr: "LT", tier: 2, type: "Executive",
      chair: "DIR", members: ["DIR","SD","DDSTE","DDW","DDOPS","GC","CSO","ALDPS","ALDSCT","ALDCELS","ALDGS","ALDX","ALDW","ALDWP","ALDPI","ALDBM","ALDFO","ALDICP","ALDESHQ","ALDDP"],
      cadence: "Weekly; quarterly offsite",
      charter: "The Director's Office plus all ALDs. Sets the Lab Agenda, institutional goals and cross-cutting priorities. Final internal forum for enterprise-level trade-offs.",
      authority: "Director decides with LT advice" },
    { id: "EOC", name: "Executive Operating Committee", abbr: "EOC", tier: 2, type: "Executive",
      chair: "DIR", members: ["DIR","SD","DDSTE","DDW","DDOPS","ALDBM","GC"], cadence: "Weekly",
      charter: "Small executive group of the Director and three Deputies. Clears time-sensitive decisions, resolves escalations and shapes the LT agenda.",
      authority: "Decide (delegated by Director)" },

    { id: "WPC", name: "Weapons Program Council", abbr: "WPC", tier: 3, type: "Council",
      chair: "DDW", members: ["DDW","ALDX","ALDW","ALDWP","ALDPI","ALDBM","ALDESHQ"], cadence: "Bi-weekly",
      charter: "Integrates design, engineering, production and plutonium priorities. Owns the integrated weapons schedule and campaign trade-offs.",
      authority: "Decide within weapons portfolio" },
    { id: "STIC", name: "Science & Technology Investment Council", abbr: "STIC", tier: 3, type: "Council",
      chair: "DDSTE", members: ["DDSTE","ALDPS","ALDSCT","ALDCELS","ALDGS","ALDX","CSO"], cadence: "Monthly",
      charter: "Steers the discretionary research portfolio (LDRD-style), capability investments and the science pipeline.",
      authority: "Decide LDRD portfolio" },
    { id: "MOPC", name: "Mission Operations Council", abbr: "MOPC", tier: 3, type: "Council",
      chair: "DDOPS", members: ["DDOPS","ALDBM","ALDFO","ALDICP","ALDESHQ","ALDDP","CIO","CHRO"], cadence: "Bi-weekly",
      charter: "Integrates operations functions. Balances maintenance, compliance and service delivery against mission demand.",
      authority: "Decide within operations portfolio" },
    { id: "IBRC", name: "Institutional Budget & Resource Council", abbr: "IBRC", tier: 3, type: "Council",
      chair: "ALDBM", members: ["ALDBM","DDSTE","DDW","DDOPS","CSO","SD"], cadence: "Monthly; weekly in Q4",
      charter: "Builds the institutional financial plan, sets overhead and indirect rates, and adjudicates reprogramming requests.",
      authority: "Recommend to EOC" },
    { id: "WTC", name: "Workforce & Talent Council", abbr: "WTC", tier: 3, type: "Council",
      chair: "CHRO", members: ["CHRO","DDSTE","DDW","DDOPS","ALDBM","GC"], cadence: "Monthly",
      charter: "Workforce planning, compensation strategy, critical-skills pipeline and senior appointments process.",
      authority: "Recommend to EOC" },
    { id: "SPC", name: "Sponsor & Partnerships Council", abbr: "SPC", tier: 3, type: "Council",
      chair: "ALDGS", members: ["ALDGS","DDSTE","GC","ALDBM","ALDDP","CSO"], cadence: "Monthly",
      charter: "Strategic review of non-NNSA sponsor work, university and industry partnerships, and mission-fit screening.",
      authority: "Decide below threshold" },

    { id: "CIRB", name: "Capital Investment Review Board", abbr: "CIRB", tier: 4, type: "Review",
      chair: "ALDICP", members: ["ALDICP","ALDFO","ALDBM","ALDESHQ","ALDPI","ALDDP"], cadence: "Monthly",
      charter: "Gates capital projects through Critical Decision-style stage reviews. Ranks the infrastructure investment portfolio.",
      authority: "Recommend; decide < $20M" },
    { id: "NSRB", name: "Nuclear Safety Review Board", abbr: "NSRB", tier: 4, type: "Review",
      chair: "ALDESHQ", members: ["ALDESHQ","ALDPI","ALDFO","ALDWP","ALDX"], cadence: "As needed; min. monthly",
      charter: "Reviews safety basis changes, unreviewed safety question determinations and restart readiness for nuclear facilities.",
      authority: "Recommend to Field Office" },
    { id: "SCGB", name: "Security & Cyber Governance Board", abbr: "SCGB", tier: 4, type: "Review",
      chair: "ALDDP", members: ["ALDDP","CIO","GC","DDOPS","ALDSCT"], cadence: "Monthly; ad hoc for incidents",
      charter: "Owns security risk posture, system authorizations, insider-threat program and incident escalation criteria.",
      authority: "Decide risk acceptance < High" },
    { id: "ERMC", name: "Enterprise Risk & Assurance Committee", abbr: "ERMC", tier: 4, type: "Review",
      chair: "SD", members: ["SD","GC","ALDESHQ","ALDDP","ALDBM","CSO"], cadence: "Quarterly",
      charter: "Maintains the enterprise risk register and contractor-assurance system; prepares the self-assessment.",
      authority: "Recommend to LT / MOC" }
  ];

  /* ---------- Decisions (ALL SPOOFED) -----------------------------------
     path: ordered steps. role: Initiate | Review | Recommend | Decide | Approve | Inform
     raci: leaderId -> R | A | C | I                                         */
  const decisions = [
    { id: "D01", name: "Annual Lab Agenda & institutional goals", category: "strategy", imperatives: ["ND","TR","TL","TO"],
      threshold: "Enterprise-wide; annual", cycleDays: 120, frequency: "Annual",
      summary: "Sets the strategic imperatives, institutional goals and signature commitments that steer investment and individual goals for the year.",
      path: [
        { board: "STIC", role: "Initiate", note: "S&T goal proposals" },
        { board: "WPC",  role: "Initiate", note: "Weapons goal proposals" },
        { board: "MOPC", role: "Initiate", note: "Operations goal proposals" },
        { board: "LT",   role: "Recommend", note: "Offsite synthesis & ranking" },
        { board: "BOD",  role: "Approve", note: "Board endorsement" },
        { board: "NNSA", role: "Inform", note: "Aligned to performance plan" } ],
      raci: { DIR:"A", CSO:"R", SD:"R", DDSTE:"C", DDW:"C", DDOPS:"C", TRIADCHAIR:"C", FOM:"I" } },

    { id: "D02", name: "Discretionary research (LDRD) portfolio selection", category: "budget", imperatives: ["TL","TR"],
      threshold: "~5–6% of operating budget", cycleDays: 150, frequency: "Annual",
      summary: "Chooses which internally funded research proposals advance. Balances exploratory work against strategic mission bets.",
      path: [
        { board: "STIC", role: "Initiate", note: "Calls for proposals, peer review" },
        { board: "IBRC", role: "Review", note: "Funding envelope check" },
        { board: "STIC", role: "Decide", note: "Final portfolio" },
        { board: "LT",   role: "Inform", note: "Portfolio briefing" },
        { board: "NNSA", role: "Inform", note: "Annual LDRD plan" } ],
      raci: { DDSTE:"A", ALDPS:"R", ALDSCT:"R", ALDCELS:"R", ALDGS:"R", ALDX:"C", ALDBM:"C", CSO:"C", DIR:"I" } },

    { id: "D03", name: "Institutional financial plan & overhead rates", category: "budget", imperatives: ["TO"],
      threshold: "All indirect pools", cycleDays: 90, frequency: "Annual + mid-year",
      summary: "Sets indirect cost pools and burden rates. These directly change what programs pay for every staff hour.",
      path: [
        { board: "IBRC", role: "Initiate", note: "Rate model & scenarios" },
        { board: "MOPC", role: "Review", note: "Service-level trade-offs" },
        { board: "EOC",  role: "Decide", note: "Rate decision" },
        { board: "BMOC", role: "Inform", note: "Financial health briefing" },
        { board: "NNSA", role: "Inform", note: "Disclosure statement update" } ],
      raci: { ALDBM:"R", DDOPS:"A", DIR:"C", DDSTE:"C", DDW:"C", FOM:"I" } },

    { id: "D04", name: "Mid-year reprogramming > $5M", category: "budget", imperatives: ["ND","TO"],
      threshold: "> $5M moved between programs", cycleDays: 21, frequency: "As needed",
      summary: "Moves funds between programs or directorates during the year to cover emergent needs or underruns.",
      path: [
        { board: "WPC",  role: "Initiate", note: "Or originating council" },
        { board: "IBRC", role: "Recommend", note: "Impact analysis" },
        { board: "EOC",  role: "Decide", note: "" },
        { board: "NNSA", role: "Approve", note: "If above federal threshold" } ],
      raci: { ALDBM:"R", DDOPS:"A", DDW:"C", DDSTE:"C", FOM:"C", DIR:"I" } },

    { id: "D05", name: "Major capital line-item project — CD-1 (alternative selection)", category: "capital", imperatives: ["ND","TO"],
      threshold: "> $100M total project cost", cycleDays: 240, frequency: "Per project",
      summary: "Selects the preferred alternative and cost range for a major facility project before it goes to the federal sponsor.",
      path: [
        { board: "MOPC", role: "Initiate", note: "Mission need from program" },
        { board: "CIRB", role: "Review", note: "Alternatives analysis" },
        { board: "IBRC", role: "Review", note: "Out-year affordability" },
        { board: "EOC",  role: "Recommend", note: "" },
        { board: "LT",   role: "Inform", note: "" },
        { board: "NNSA", role: "Approve", note: "Federal Critical Decision" } ],
      raci: { ALDICP:"R", DDOPS:"A", ALDFO:"C", ALDBM:"C", ALDPI:"C", DIR:"C", FOM:"A" } },

    { id: "D06", name: "General-plant project < $20M", category: "capital", imperatives: ["TO"],
      threshold: "< $20M", cycleDays: 45, frequency: "Monthly batches",
      summary: "Smaller infrastructure fixes and upgrades, ranked and funded from the institutional capital pool.",
      path: [
        { board: "MOPC", role: "Initiate", note: "Facility condition data" },
        { board: "CIRB", role: "Decide", note: "Ranked list" },
        { board: "IBRC", role: "Inform", note: "" } ],
      raci: { ALDICP:"A", ALDFO:"R", ALDBM:"C", ALDESHQ:"C", DDOPS:"I" } },

    { id: "D07", name: "Integrated weapons production schedule change", category: "weapons", imperatives: ["ND"],
      threshold: "Any milestone slip > 30 days", cycleDays: 30, frequency: "As needed",
      summary: "Re-baselines production deliverables when supply chain, facility or design issues affect committed dates.",
      path: [
        { board: "WPC",  role: "Initiate", note: "Schedule risk flag" },
        { board: "NSRB", role: "Review", note: "If facility ops affected" },
        { board: "WPC",  role: "Recommend", note: "Recovery options" },
        { board: "EOC",  role: "Decide", note: "" },
        { board: "NNSA", role: "Approve", note: "Baseline change" },
        { board: "BMOC", role: "Inform", note: "" } ],
      raci: { ALDWP:"R", DDW:"A", ALDPI:"C", ALDW:"C", ALDESHQ:"C", DIR:"I", FOM:"A" } },

    { id: "D08", name: "Experimental campaign prioritization", category: "weapons", imperatives: ["ND","TL"],
      threshold: "Annual campaign slate", cycleDays: 60, frequency: "Annual",
      summary: "Ranks large experiments and facility shot time across certification, design and science needs.",
      path: [
        { board: "WPC",  role: "Initiate", note: "Certification needs" },
        { board: "STIC", role: "Review", note: "Science equities" },
        { board: "WPC",  role: "Decide", note: "" },
        { board: "LT",   role: "Inform", note: "" } ],
      raci: { ALDX:"R", DDW:"A", ALDW:"C", ALDPS:"C", DDSTE:"C" } },

    { id: "D09", name: "Pit-production capacity ramp decision", category: "weapons", imperatives: ["ND","TO"],
      threshold: "Annual capacity target", cycleDays: 180, frequency: "Annual",
      summary: "Commits to an annual production capacity target and the staffing, equipment and safety investments behind it.",
      path: [
        { board: "WPC",  role: "Initiate", note: "" },
        { board: "NSRB", role: "Review", note: "Safety basis capacity" },
        { board: "WTC",  role: "Review", note: "Critical-skills staffing" },
        { board: "CIRB", role: "Review", note: "Equipment & facility" },
        { board: "EOC",  role: "Recommend", note: "" },
        { board: "BOD",  role: "Approve", note: "Enterprise commitment" },
        { board: "NNSA", role: "Approve", note: "" } ],
      raci: { ALDPI:"R", DDW:"A", ALDESHQ:"C", CHRO:"C", ALDICP:"C", DIR:"A", TRIADCHAIR:"C", FOM:"A" } },

    { id: "D10", name: "Nuclear facility safety basis change", category: "safety", imperatives: ["TO","ND"],
      threshold: "Any change to an approved safety basis", cycleDays: 75, frequency: "As needed",
      summary: "Changes to the documented safety analysis or technical safety requirements for a nuclear facility.",
      path: [
        { board: "MOPC", role: "Initiate", note: "Facility owner request" },
        { board: "NSRB", role: "Review", note: "Independent technical review" },
        { board: "NSRB", role: "Recommend", note: "" },
        { board: "NNSA", role: "Approve", note: "Federal approval" },
        { board: "BMOC", role: "Inform", note: "" } ],
      raci: { ALDESHQ:"A", ALDPI:"R", ALDFO:"R", DDOPS:"C", FOM:"A", DDW:"I" } },

    { id: "D11", name: "Restart after a stop-work event", category: "safety", imperatives: ["TO"],
      threshold: "Facility-level pause", cycleDays: 14, frequency: "As needed",
      summary: "Decides when operations can safely resume after a facility-level pause, and under what added controls.",
      path: [
        { board: "NSRB", role: "Initiate", note: "Causal analysis" },
        { board: "MOPC", role: "Review", note: "Readiness verification" },
        { board: "EOC",  role: "Decide", note: "" },
        { board: "NNSA", role: "Inform", note: "Or approve if reportable" } ],
      raci: { ALDESHQ:"R", DDOPS:"A", ALDFO:"C", ALDPI:"C", DIR:"I", FOM:"C" } },

    { id: "D12", name: "Classified information-system authorization", category: "security", imperatives: ["TO","ND"],
      threshold: "New or major change to a classified system", cycleDays: 60, frequency: "As needed",
      summary: "Grants authority to operate for a classified computing system, including accepted residual risk.",
      path: [
        { board: "SCGB", role: "Initiate", note: "System security plan" },
        { board: "SCGB", role: "Review", note: "Risk assessment" },
        { board: "SCGB", role: "Recommend", note: "" },
        { board: "NNSA", role: "Approve", note: "Federal authorizing official" } ],
      raci: { CIO:"R", ALDDP:"A", ALDSCT:"C", GC:"C", FOM:"A" } },

    { id: "D13", name: "Security incident escalation", category: "security", imperatives: ["TO"],
      threshold: "Incidents rated Significant or above", cycleDays: 2, frequency: "As needed",
      summary: "Decides when an incident is escalated to leadership, the board and federal partners, and what gets disclosed.",
      path: [
        { board: "SCGB", role: "Initiate", note: "Incident triage" },
        { board: "EOC",  role: "Decide", note: "Escalation level" },
        { board: "NNSA", role: "Inform", note: "Within reporting window" },
        { board: "BMOC", role: "Inform", note: "Significant+ only" } ],
      raci: { ALDDP:"R", DDOPS:"A", GC:"C", CIO:"C", DIR:"I", TRIADCHAIR:"I", FOM:"I" } },

    { id: "D14", name: "Enterprise IT platform change", category: "security", imperatives: ["TO","TL"],
      threshold: "> $10M or Lab-wide impact", cycleDays: 90, frequency: "As needed",
      summary: "Major unclassified IT changes such as ERP replacement, collaboration tools or identity platforms.",
      path: [
        { board: "MOPC", role: "Initiate", note: "" },
        { board: "SCGB", role: "Review", note: "Security architecture" },
        { board: "IBRC", role: "Review", note: "Funding" },
        { board: "EOC",  role: "Decide", note: "" } ],
      raci: { CIO:"R", DDOPS:"A", ALDDP:"C", ALDBM:"C", ALDSCT:"C" } },

    { id: "D15", name: "Next-generation HPC platform procurement", category: "budget", imperatives: ["ND","TL"],
      threshold: "> $250M lifecycle", cycleDays: 300, frequency: "~5-year cycle",
      summary: "Selects the architecture and vendor for the next flagship supercomputer.",
      path: [
        { board: "STIC", role: "Initiate", note: "Requirements & architecture study" },
        { board: "WPC",  role: "Review", note: "Weapons code requirements" },
        { board: "SCGB", role: "Review", note: "Classified network integration" },
        { board: "CIRB", role: "Review", note: "Facility power & cooling" },
        { board: "EOC",  role: "Recommend", note: "" },
        { board: "NNSA", role: "Approve", note: "" } ],
      raci: { ALDSCT:"R", DDSTE:"A", ALDX:"C", CIO:"C", ALDICP:"C", ALDBM:"C", FOM:"A", DIR:"I" } },

    { id: "D16", name: "Annual workforce plan & hiring targets", category: "workforce", imperatives: ["ND","TL","TO"],
      threshold: "Lab-wide headcount plan", cycleDays: 75, frequency: "Annual",
      summary: "Sets net hiring targets by directorate and critical skill, tied to the financial plan.",
      path: [
        { board: "WTC",  role: "Initiate", note: "Demand from directorates" },
        { board: "IBRC", role: "Review", note: "Affordability" },
        { board: "EOC",  role: "Decide", note: "" },
        { board: "LT",   role: "Inform", note: "" } ],
      raci: { CHRO:"R", DDOPS:"A", ALDBM:"C", DDSTE:"C", DDW:"C", DIR:"I" } },

    { id: "D17", name: "Senior manager appointment (Division Leader +)", category: "workforce", imperatives: ["TO"],
      threshold: "Division Leader and above", cycleDays: 60, frequency: "As needed",
      summary: "Selection and appointment of division leaders and above, including succession slates.",
      path: [
        { board: "WTC",  role: "Initiate", note: "Search & slate" },
        { board: "EOC",  role: "Decide", note: "" },
        { board: "LT",   role: "Inform", note: "" },
        { board: "BOD",  role: "Inform", note: "ALD-level and above only" } ],
      raci: { CHRO:"R", DIR:"A", DDSTE:"C", DDW:"C", DDOPS:"C", GC:"C" } },

    { id: "D18", name: "Compensation strategy & salary increase pool", category: "workforce", imperatives: ["TO"],
      threshold: "Lab-wide", cycleDays: 60, frequency: "Annual",
      summary: "Sets the merit pool, market adjustments and special pay programs for critical skills.",
      path: [
        { board: "WTC",  role: "Initiate", note: "Market study" },
        { board: "IBRC", role: "Review", note: "" },
        { board: "EOC",  role: "Recommend", note: "" },
        { board: "BOD",  role: "Approve", note: "" },
        { board: "NNSA", role: "Approve", note: "Contract allowability" } ],
      raci: { CHRO:"R", DIR:"A", ALDBM:"C", GC:"C", TRIADCHAIR:"C", FOM:"C" } },

    { id: "D19", name: "New non-NNSA sponsor agreement > $25M", category: "partner", imperatives: ["TR","TL"],
      threshold: "> $25M or sensitive sponsor", cycleDays: 45, frequency: "As needed",
      summary: "Accepting large work from other federal agencies or industry; screened for mission fit, capacity and risk.",
      path: [
        { board: "SPC",  role: "Initiate", note: "Mission-fit screen" },
        { board: "SCGB", role: "Review", note: "Security & export control" },
        { board: "SPC",  role: "Recommend", note: "" },
        { board: "EOC",  role: "Decide", note: "" },
        { board: "NNSA", role: "Approve", note: "Federal acceptance" } ],
      raci: { ALDGS:"R", DDSTE:"A", GC:"C", ALDDP:"C", ALDBM:"C", FOM:"A" } },

    { id: "D20", name: "Strategic university / industry partnership", category: "partner", imperatives: ["TL"],
      threshold: "Multi-year, institution-level", cycleDays: 90, frequency: "As needed",
      summary: "Institution-level alliances such as joint institutes, fellowship pipelines and research centers.",
      path: [
        { board: "SPC",  role: "Initiate", note: "" },
        { board: "STIC", role: "Review", note: "Science alignment" },
        { board: "WTC",  role: "Review", note: "Talent pipeline" },
        { board: "LT",   role: "Decide", note: "" },
        { board: "BOD",  role: "Inform", note: "" } ],
      raci: { ALDGS:"R", DDSTE:"A", CHRO:"C", GC:"C", DIR:"C" } },

    { id: "D21", name: "Enterprise risk register & risk appetite", category: "strategy", imperatives: ["TO"],
      threshold: "Top-tier enterprise risks", cycleDays: 60, frequency: "Quarterly",
      summary: "Refreshes the top enterprise risks, owners and mitigations, and sets risk appetite for the coming year.",
      path: [
        { board: "ERMC", role: "Initiate", note: "Risk refresh" },
        { board: "LT",   role: "Review", note: "" },
        { board: "BMOC", role: "Recommend", note: "" },
        { board: "BOD",  role: "Approve", note: "Risk appetite" } ],
      raci: { SD:"R", DIR:"A", GC:"C", ALDESHQ:"C", ALDDP:"C", TRIADCHAIR:"C" } },

    { id: "D22", name: "Annual contractor self-assessment", category: "strategy", imperatives: ["TO"],
      threshold: "Contract performance year", cycleDays: 45, frequency: "Annual",
      summary: "The Lab's own evaluation of its performance against the federal performance plan, submitted ahead of the sponsor's rating.",
      path: [
        { board: "ERMC", role: "Initiate", note: "Evidence assembly" },
        { board: "LT",   role: "Review", note: "" },
        { board: "BMOC", role: "Review", note: "" },
        { board: "BOD",  role: "Approve", note: "" },
        { board: "NNSA", role: "Inform", note: "Submission" } ],
      raci: { SD:"R", DIR:"A", DDOPS:"C", DDW:"C", DDSTE:"C", TRIADCHAIR:"C", FOM:"I" } }
  ];

  return { imperatives, categories, leaders, boards, decisions,
    meta: {
      lab: "Los Alamos National Laboratory (spoofed model)",
      author: "Dallin Christensen",
      version: "v0.1 — first build",
      sources: [
        { label: "LANL Leadership & Governance (public page)", url: "https://www.lanl.gov/about/leadership-governance" },
        { label: "LANL Lab Agenda (public page)", url: "https://lanl.gov/about/lab-agenda" },
        { label: "Triad National Security, LLC board announcement", url: "https://discover.lanl.gov/news/1214-jay-sures" }
      ]
    }
  };
})();
