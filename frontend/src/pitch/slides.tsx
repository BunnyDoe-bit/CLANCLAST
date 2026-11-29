import type { ReactNode } from "react";
import { HeroMetalScales } from "../app/components/landing/HeroMetalScales";
import { brandPhotos as P } from "../app/components/landing/landingAssets";
import { Logo } from "../app/components/shared/Brand";
import { DemoPlayer } from "./DemoPlayer";

/**
 * The CLANCLAST pitch, built from the website's own sections (`.cc-site` styles).
 * Content follows Blueprint v5.0 (27 Nov 2026). Every figure is labelled as reported by a
 * third party, a CLANCLAST measurement, or a target (Canon Rule 5).
 */

export type Tone = "dark" | "light";
export type Slide = {
  id: string;
  nav?: string; // which nav link lights up
  title: string;
  seconds: number;
  tone: Tone;
  notes: string;
  backup?: boolean;
  body: ReactNode;
};

export const NAV = [
  ["problem", "Problem"],
  ["solution", "Solution"],
  ["demo", "Live demo"],
  ["why", "Why us"],
  ["market", "Market"],
  ["model", "Model"],
  ["impact", "Impact"],
  ["team", "Team"],
  ["ask", "Ask"],
] as const;

const Rv = ({ d = 0, children, className = "" }: { d?: number; children: ReactNode; className?: string }) => (
  <div className={`rv ${className}`} style={{ ["--d" as string]: `${d}ms` }}>{children}</div>
);

/* ------------------------------------------------------------------ 1. hero */
const Hero = (
  <section className="hero pg-hero">
    <div className="hero-bg" aria-hidden="true"><HeroMetalScales /><div className="hero-scrim" /></div>
    <div className="wrap hero-grid">
      <div className="hero-copy">
        <Rv><span className="eyebrow">The neutral switch for patient identity &amp; consent</span></Rv>
        <Rv d={120}><h1 className="hero-q">What if one of the barriers to healthcare isn’t the treatment itself, but the system’s <em>inability to recognise the patient in front of it?</em></h1></Rv>
        <Rv d={240}><p>CLANCLAST is the neutral switch that recognises the same patient across every system, and lets <b>her</b> decide who sees her history.</p></Rv>
        <Rv d={480}>
          <div className="trust-mini">
            <span><i className="check">✓</i> No clinical records stored</span>
            <span><i className="check">✓</i> The patient decides</span>
            <span><i className="check">✓</i> Works offline and on basic phones</span>
          </div>
        </Rv>
      </div>
      <div className="hero-visual">
        <div className="visual-orbit" />
        <div className="hero-photo"><img src={P.doctorElderSmile.src} alt={P.doctorElderSmile.alt} /></div>
        <div className="float-tag one"><b>3 → 1</b>Records reconciled</div>
        <div className="float-tag two"><b>Offline-ready</b>Trust can travel</div>
        <div className="hero-panel merge-panel">
          <div className="panel-top">
            <span className="panel-brand">CLANCLAST <span style={{ color: "#2c8176" }}>/ MATCH</span></span>
            <span className="live">● A PERSON DECIDES</span>
          </div>
          <div className="merge">
            {[
              ["Thandiwe Mokoena", "Outpatients · ID on file"],
              ["Thandi Mokoena", "Clinic referral · no ID"],
              ["T. Mokoena", "Casualty, after hours"],
            ].map(([n, w], i) => (
              <div className="merge-rec" key={n} style={{ ["--i" as string]: i }}><b>{n}</b><small>{w}</small></div>
            ))}
            <div className="merge-one">
              <span className="merge-tick">✓</span>
              <div><b>Thandiwe Mokoena</b><small>CC-4821-1990 · 3 records linked · confirmed by staff</small></div>
            </div>
            <div className="merge-links">{["Outpatients", "Clinic referral", "Casualty"].map((x) => <span key={x}>✓ {x}</span>)}</div>
          </div>
          <div className="offline-card">
            <div className="offline-icon">⌁</div>
            <div><strong>Her summary verifies offline</strong><span>Signed by the hospital · carried by her · checked anywhere</span></div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ 2. problem */
const Problem = (
  <section className="section problem pg-problem">
    <div className="wrap problem-grid">
      <div className="problem-copy">
        <Rv><span className="eyebrow">Where care breaks</span></Rv>
        <Rv d={100}><h2>One woman. Three files. <em>None complete.</em></h2></Rv>
        <Rv d={200}><p>A missing ID or a misspelled name, and each system registers her as someone new. Her history doesn’t follow her.</p></Rv>
        <div className="files">
          {[
            ["Lakeside Community Clinic", "Thandi Mokoena", "No ID · registered offline", "Allergy: penicillin"],
            ["Riverside General Hospital", "Thandiwe Mokoena", "ID on file · new folder", "History: unknown"],
            ["Casualty, 02:40", "T. Mokoena", "Birthday guessed: 1 Jan", "Allergy: not recorded"],
          ].map(([where, name, meta, note], i) => (
            <Rv d={320 + i * 140} key={where}>
              <div className={`file f${i}`}>
                <span className="file-tab">{where}</span>
                <b>{name}</b>
                <small>{meta}</small>
                <em>{note}</em>
              </div>
            </Rv>
          ))}
        </div>
        <Rv d={800}><p className="why-note">Not careless staff: good choices, like working offline, with nothing to reconcile the files afterwards.</p></Rv>
      </div>
      <div className="stat-stack">
        {[
          ["437,342", "patients under one ID number with different names", "National Department of Health, 2025"],
          ["1 in 10", "new registrations a probable duplicate (Western Cape)", "IJPDS, 2023"],
          ["28%", "of clinic HIV lab results couldn’t be linked to the patient", "PLOS Global Public Health, 2025"],
          ["R77bn", "in medico-legal claims; some settled because no record was found", "Auditor-General, 2023"],
        ].map(([n, t, s], i) => (
          <Rv d={300 + i * 120} key={n}>
            <div className="stat"><strong>{n}</strong><p><span className="tag">Reported</span><br />{t}<span className="source">{s}</span></p></div>
          </Rv>
        ))}
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ 3. solution */
const Solution = (
  <section className="section thesis pg-solution">
    <div className="wrap thesis-grid">
      <div>
        <Rv><span className="eyebrow">The solution</span></Rv>
        <Rv d={100}><h2>Healthcare has the banks. <em>We built the switch.</em></h2></Rv>
        <Rv d={200}><p>Like a bank switch for card payments: every organisation connects once, keeps its own records, and recognises the same person anywhere.</p></Rv>
        <div className="gap-list">
          {[
            ["HPRS · national register", "Public sector only"],
            ["NHIE · national exchange", "No patient consent service"],
            ["Hospital groups", "See only their own patients"],
            ["Medical schemes", "See only their own members"],
            ["CareConnect", "Closed 2024: owned by competitors"],
          ].map(([a, b], i) => (
            <Rv d={320 + i * 80} key={a}><div className="gap"><b>{a}</b><span>{b}</span></div></Rv>
          ))}
        </div>
      </div>
      <Rv d={250} className="switch-wrap">
        <svg className="switch" viewBox="0 0 860 720" role="img" aria-label="Every system connects once to the CLANCLAST switch; the patient decides">
          <defs>
            <linearGradient id="sw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2c8176" /><stop offset="1" stopColor="#1d5f56" /></linearGradient>
          </defs>
          {[[107, "Public clinics", "HPRS and the NHIE"], [322, "Hospitals", "public and private"], [538, "Medical schemes", "members and claims"], [753, "GPs, pharmacies, labs", "their own systems"]].map(([x, t, s], i) => (
            <g key={t as string} className="node" style={{ ["--i" as string]: i }}>
              <path className="flow" d={`M${x} 118 C ${x} 190, 430 170, 430 262`} />
              <rect x={(x as number) - 98} y="24" width="196" height="94" rx="18" />
              <text x={x as number} y="64" className="nt">{t}</text>
              <text x={x as number} y="90" className="ns">{s}</text>
            </g>
          ))}
          <rect className="hub" x="150" y="262" width="560" height="250" rx="30" fill="url(#sw)" />
          <text x="430" y="312" className="ht">CLANCLAST · the neutral switch</text>
          {["Is this the same patient?  (evidence shown)", "May I see her history?  (she decides)", "Is this record real?  (signed, checks offline)"].map((q, i) => (
            <g key={q}><circle cx="196" cy={358 + i * 44} r="6" className="hd" /><text x="214" y={364 + i * 44} className="hq">{q}</text></g>
          ))}
          <text x="430" y="494" className="hs">Holds links, consent and audit only · never clinical records</text>
          <path className="flow up" d="M430 512 L430 588" />
          <rect className="pt" x="200" y="588" width="460" height="96" rx="20" />
          <text x="430" y="628" className="nt">The patient decides</text>
          <text x="430" y="656" className="ns">smartphone · basic phone (USSD) · at the desk</text>
        </svg>
      </Rv>
    </div>
  </section>
);

/* ------------------------------------------------------------------ 4. demo */
const Demo = (
  <section className="liveprod pg-demo">
    <div className="live-glow" aria-hidden="true" />
    <DemoPlayer />
  </section>
);

/* ------------------------------------------------------------------ 5. why us */
const Why = (
  <section className="section pg-why">
    <div className="wrap why-grid">
      <div>
        <Rv><span className="eyebrow">What’s new</span></Rv>
        <Rv d={100}><h2>Suggest, never merge. <em>Built for South Africa.</em></h2></Rv>
        <Rv d={200}><p>Matching isn’t new. A neutral bridge across all of South Africa’s health systems, controlled by the patient, is.</p></Rv>
        <div className="new-grid">
          {[
            ["01", "Neutral by design", "No hospital group, scheme or vendor owns it, so competitors can all connect."],
            ["02", "Recognise, don’t store", "Records stay with their owners. We hold the link, consent and audit trail."],
            ["03", "Suggest, never merge", "Matches come with evidence. A person decides; it can be undone."],
            ["04", "Built for SA records", "Works without ID numbers, with offline capture and SA names."],
            ["05", "Consent on any channel", "Smartphone, basic phone (USSD) or at the desk."],
            ["06", "Proven parts", "The national exchange’s standards. Signed summaries verify offline."],
          ].map(([n, t, d], i) => (
            <Rv d={300 + i * 90} key={n}><div className="fallback"><div className="num">{n}</div><h3>{t}</h3><p>{d}</p></div></Rv>
          ))}
        </div>
      </div>
      <div className="why-side">
        <Rv d={250}>
          <div className="promise-card">
            <span className="eyebrow">Safety first: a wrong match can kill</span>
            <div className="never-list">
              {["Never auto-merge; every link is reversible", "The ID must fit her birth date and sex", "No group with two valid IDs", "Possible twins always go to a person", "Emergency access logged and reviewed", "No biometrics"].map((t) => (
                <div className="never" key={t}><span>✓</span>{t}</div>
              ))}
            </div>
          </div>
        </Rv>
        <Rv d={500}>
          <div className="moat">
            <b>Why it’s hard to copy</b>
            <div className="chips">{["Neutrality", "Network effect", "Local matching data", "Certification & trust"].map((c) => <span key={c}>{c}</span>)}</div>
          </div>
        </Rv>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ 6. market */
const Market = (
  <section className="section audience pg-market">
    <div className="wrap market-grid">
      <div>
        <Rv><span className="eyebrow">Market &amp; why now</span></Rv>
        <Rv d={100}><h2>The demand is proven. <em>The neutral switch is missing.</em></h2></Rv>
        <Rv d={220}>
          <div className="proof">
            <span className="tag">Proof of demand · reported</span>
            <div className="proof-n"><b>5 million+</b><span>patients on CareConnect, the private sector’s shared exchange</span></div>
            <div className="proof-n"><b>R100m+</b><span>invested, then closed in 2024: it was owned by competitors</span></div>
            <p>BusinessDay and Life Healthcare, July 2024</p>
          </div>
        </Rv>
        <Rv d={360}>
          <div className="now">
            <b>Why now</b>
            {[["3,200+", "public facilities on HPRS"], ["2026", "national exchange onboarding partners"], ["Mar 2026", "POPIA health rules in force"]].map(([a, b]) => (
              <div key={a}><strong>{a}</strong><span>{b}</span></div>
            ))}
          </div>
        </Rv>
      </div>
      <Rv d={200}>
        <div className="audience-panel who">
          <div className="who-head"><h3>Who connects</h3><span className="tag">Reported counts</span></div>
          {[
            ["Public clinics", "3,474", "Reconcile duplicates with HPRS"],
            ["Public hospitals", "329", "History across clinics"],
            ["Private hospitals", "200+", "Patients arrive with no history"],
            ["Medical schemes", "~70", "~9m members; duplicate claims"],
            ["GPs, pharmacies, labs", "Thousands", "Identity at the counter"],
            ["Rest of Africa", "SADC", "Each country’s national ID"],
          ].map(([a, n, w]) => (
            <div className="who-row" key={a}><b>{a}</b><strong>{n}</strong><span>{w}</span></div>
          ))}
          <p className="who-note">Reported counts. No rand market size claimed until pricing is tested.</p>
        </div>
      </Rv>
    </div>
  </section>
);

/* ------------------------------------------------------------------ 7. business model */
const Model = (
  <section className="section pg-model">
    <div className="wrap">
      <div className="model-head">
        <div>
          <Rv><span className="eyebrow">Business model</span></Rv>
          <Rv d={100}><h2>Earns like a bank switch. <em>Patients never pay.</em></h2></Rv>
        </div>
        <Rv d={200}><p>No central record store to pay for, so each new connection adds income at little extra cost.</p></Rv>
      </div>
      <div className="rev-grid">
        {[
          ["01", "Connection fee", "Annual, tiered by size: a hospital group pays more than a single pharmacy.", "Predictable, recurring"],
          ["02", "Transaction fees", "Whoever asks pays, per match, consent or verification request.", "Grows as participants join"],
          ["03", "Onboarding & integration", "Building connectors; cleaning duplicates before a system migration.", "One-off · early cash"],
          ["04", "Data-quality reports", "Each participant sees its own data quality. Beyond that, only aggregate, anonymised insights.", "Never patient data"],
        ].map(([n, t, w, when], i) => (
          <Rv d={260 + i * 100} key={n}>
            <div className={`rev ${i === 1 ? "hot" : ""}`}><span className="rev-n">{n}</span><h3>{t}</h3><p>{w}</p><small>{when}</small></div>
          </Rv>
        ))}
      </div>
      <div className="model-foot">
        <Rv d={700}><div className="mf public-mf"><b>05 · Public sector: the foundation</b><span>Government facilities connect at cost or through a provincial contract. HPRS is where most South Africans already are, so the money comes from private participants who want to reach those patients.</span></div></Rv>
        <Rv d={820}><div className="mf never-mf"><b>Never</b><span>Charging patients or selling their data. Prices are tested before any are quoted.</span></div></Rv>
      </div>
      <Rv d={940}>
        <div className="first-row">
          <b>Who pays first</b>
          <div><strong>A public facility</strong><span>reconciles its offline records with HPRS. No other participant needed.</span></div>
          <div><strong>A medical scheme</strong><span>matches its own members across the claims it already receives, and finds duplicates.</span></div>
          <div className="then"><span>That value pays for the first connections. <em>Each new participant makes the network worth more.</em></span></div>
        </div>
      </Rv>
    </div>
  </section>
);

/* ------------------------------------------------------------------ 9. impact */
const Impact = (
  <section className="section pg-impact">
    <div className="wrap impact-grid">
      <div>
        <Rv><span className="eyebrow">Impact · smart city &amp; ICT</span></Rv>
        <Rv d={100}><h2>One less family forced to prove <em>who their loved one is.</em></h2></Rv>
        <Rv d={220}>
          <div className="big-target"><strong>2 million</strong><span>patients with a linked, consented identity by 2031</span><small className="tag">Target, not a forecast</small></div>
        </Rv>
        <div className="sdgs">
          {[["SDG 3.8", "Universal health coverage", "Care follows the patient, public and private."], ["SDG 16.9", "Legal identity for all", "Recognised without a perfect ID."], ["SDG 9.c", "Access to ICT", "Works offline and on basic phones."]].map(([a, b, c], i) => (
            <Rv d={340 + i * 100} key={a}><div className="sdg"><b>{a}</b><h3>{b}</h3><p>{c}</p></div></Rv>
          ))}
        </div>
      </div>
      <Rv d={200} className="impact-side">
        <figure className="photo-card tall"><img src={P.womanLookingUp.src} alt={P.womanLookingUp.alt} /><figcaption>Illustrative photograph</figcaption></figure>
        <div className="benefit">
          {[["Patients", "Recognised anywhere"], ["Staff", "Fewer duplicates"], ["Clinicians", "The right history"], ["Health system", "Cleaner data for NHI"]].map(([a, b]) => (
            <div key={a}><b>{a}</b><span>{b}</span></div>
          ))}
        </div>
      </Rv>
    </div>
  </section>
);

/* ------------------------------------------------------------------ 10. team */
const Team = (
  <section className="section pg-team">
    <div className="wrap team-grid">
      <div>
        <Rv><span className="eyebrow">Team &amp; progress</span></Rv>
        <Rv d={100}><h2>Three builders. <em>Already working, with no funding.</em></h2></Rv>
        <div className="people">
          {[["MT", "Martin Tlabela", "Founder & CEO", "IT, specialising in cyber security"], ["TM", "Thendo Mulaudzi", "CTO", "Computer science"], ["NT", "Nathaniel Tsumbe", "Engineering", "Computer science"]].map(([i, n, r, b], k) => (
            <Rv d={220 + k * 100} key={n}><div className="person"><span className="av">{i}</span><div><h3>{n}</h3><b>{r}</b><p>{b}</p></div></div></Rv>
          ))}
        </div>
        <div className="built">
          {[["3", "working products", "Provider, patient and operations apps"], ["14,994", "record SA benchmark", "2,520 look-alike traps"], ["26 Nov", "NHIE request logged", "With the Department of Health"], ["80", "hospital staff surveyed", "~75% say duplicates are real"]].map(([n, t, d], k) => (
            <Rv d={560 + k * 90} key={t}><div className="b"><strong>{n}</strong><b>{t}</b><span>{d}</span></div></Rv>
          ))}
        </div>
        <Rv d={940}><p className="target"><b>Target before any accuracy claim: 99%+ precision on automatic links.</b></p></Rv>
      </div>
      <div className="team-side">
        <Rv d={300}>
          <div className="with">
            <span className="eyebrow">Working with</span>
            {[["An experienced doctor in the field", "Her challenge shaped our safety rules."], ["The Batsamayi founder", "In talks on technical leadership."], ["Propella Business Incubator", "Mentorship and investor readiness."]].map(([a, b]) => (
              <div key={a}><b>{a}</b><p>{b}</p></div>
            ))}
          </div>
        </Rv>
        <Rv d={460}>
          <div className="gaps"><b>Gaps, and how they close</b><p>A senior technical lead (Stage 1), a clinical safety lead and POPIA advice before any pilot.</p></div>
        </Rv>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ 11. ask */
const Ask = (
  <section className="section progress pg-ask">
    <div className="wrap">
      <div className="ask-head">
        <div>
          <Rv><span className="eyebrow">The ask</span></Rv>
          <Rv d={100}><h2><span className="ask-n">R900,000</span> over 16 months, <em>released on evidence.</em></h2></Rv>
        </div>
        <Rv d={200}><p>Each stage unlocks only when the last one delivers.</p></Rv>
      </div>
      <div className="stage-grid">
        {[
          ["Stage 1 · months 1–4", "Validate", "R250,000", ["National exchange conformance", "Engine tuned to 99%+ precision", "Senior technical lead"], "Gate: conformance and 99%+ precision"],
          ["Stage 2 · months 5–9", "Secure & comply", "R300,000", ["Independent security review", "POPIA legal opinion", "Ethics approval · facility agreement"], "Gate: security and ethics approved"],
          ["Stage 3 · months 10–16", "Prove", "R350,000", ["Pilot in one Nelson Mandela Bay facility", "Duplicates and time saved, measured", "Results published"], "Result: proven pilot, paying participants"],
        ].map(([when, t, amt, items, gate], i) => (
          <Rv d={300 + i * 140} key={t as string}>
            <div className={`stage ask-stage ${i === 0 ? "current" : ""}`}>
              <div className="status">{when as string}</div>
              <div className="ask-row"><h3>{t as string}</h3><strong>{amt as string}</strong></div>
              <ul>{(items as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="gate">{gate as string}</div>
            </div>
          </Rv>
        ))}
      </div>
      <div className="ask-foot">
        <Rv d={800}><p className="ask-line">Your money moves with evidence, not promises.</p></Rv>
        <Rv d={900}><div className="ask-cta"><Logo height={34} surface="dark" /><span>No patient should be a stranger to their own healthcare system.</span></div></Rv>
      </div>
      <Rv d={1000}><p className="ask-small">Proposed split. Compliance documents (CIPC, SARS, CSD, B-BBEE) completed before any funds are drawn.</p></Rv>
    </div>
  </section>
);

/* ------------------------------------------------------------------ backups */
const QA = (eyebrow: string, title: ReactNode, rows: [string, string][], note?: string) => (
  <section className="section pg-qa">
    <div className="wrap">
      <Rv><span className="eyebrow">Questions · {eyebrow}</span></Rv>
      <Rv d={100}><h2>{title}</h2></Rv>
      <div className="qa-list">
        {rows.map(([a, b], i) => <Rv d={200 + i * 70} key={a}><div className="qa"><b>{a}</b><span>{b}</span></div></Rv>)}
      </div>
      {note && <Rv d={700}><p className="qa-note">{note}</p></Rv>}
    </div>
  </section>
);

export const SLIDES: Slide[] = [
  { id: "home", title: "The question", seconds: 15, tone: "dark", body: Hero,
    notes: "What if one of the barriers to healthcare isn't the treatment itself, but the system's inability to recognise the patient in front of it? [Pause.] Meet Thandi. She has been to a clinic, a hospital and casualty, and the health system now thinks she is three different people." },
  { id: "problem", nav: "problem", title: "The problem", seconds: 23, tone: "light", body: Problem,
    notes: "When an ID is missing or a name is spelled differently, each system registers her as someone new: Thandi, Thandiwe, T. Mokoena. One person, three files, none complete. The Department of Health itself found over 437,000 patients under one ID with different names; in the Western Cape about one in ten new registrations was a probable duplicate. And it isn't careless staff. It's good choices, like working offline and treating everyone, with nothing to reconcile the records afterwards. [Confirm the exact wording of the 437,342 figure in the NDoH 2025 book.]" },
  { id: "solution", nav: "solution", title: "The solution", seconds: 20, tone: "dark", body: Solution,
    notes: "Every existing system covers part of the picture: HPRS is public only, the national exchange has no consent service, hospital groups and schemes see only their own people. The private sector's own exchange, CareConnect, closed because competitors owned it. CLANCLAST is the neutral switch. Every organisation connects once and keeps its own records. The switch answers three questions: is this the same patient, may I see her history, and is this record real. And the patient decides, on any phone." },
  { id: "demo", nav: "demo", title: "Live demo", seconds: 35, tone: "dark", body: Demo,
    notes: "This is the working product, not a mockup. Riverside's register has Thandi three times. The engine shows its evidence, and a person confirms: three files, one Thandi. The hospital asks for her history; the request lands on her phone and she allows it. Then the network goes down, and another desk still verifies her summary is genuine. [The chapters play one after another, about 34 seconds in all. Space pauses.]" },
  { id: "why", nav: "why", title: "What's new", seconds: 13, tone: "light", body: Why,
    notes: "Matching patients isn't new. A neutral, patient-controlled bridge across all of South Africa's systems is. We recognise, we don't store; we suggest, we never merge; and we're built for South African records, without ID numbers and with offline capture. Because a wrong match can kill someone, safety comes first: ID-to-birth-date checks, group conflict rules, a twin rule, and no biometrics. It's hard to copy because an incumbent can never be neutral." },
  { id: "market", nav: "market", title: "Market and why now", seconds: 13, tone: "light", body: Market,
    notes: "The demand has already been paid for: hospital groups and schemes put over 100 million rand into CareConnect and reached 5 million patients, before it closed because it was owned by competitors. Now HPRS is in over 3,200 facilities, the national exchange is onboarding partners, and POPIA's health regulations took effect this March. Who connects: 3,474 public clinics, 329 public hospitals, 200 private hospitals, about 70 schemes." },
  { id: "model", nav: "model", title: "Business model", seconds: 20, tone: "light", body: Model,
    notes: "We earn like a bank switch. Every participant pays an annual connection fee, tiered by size. Whoever asks pays a small fee per match, consent or verification, so income grows as the network grows. Onboarding and integration bring early cash, and each participant can buy reports on its own data quality. Government facilities connect at cost: HPRS is where most South Africans already are, and private participants pay to reach them. Patients never pay, and we never sell their data. A switch with one participant is useless, so who joins first? The first participants get value on their own. A public facility reconciles its offline records with HPRS, with no one else connected. A medical scheme matches its own members across the claims it already receives and finds duplicates. That value pays for the first connections, and each new participant makes the network worth more." },
  { id: "impact", nav: "impact", title: "Impact", seconds: 13, tone: "light", body: Impact,
    notes: "Every patient we connect is one less family forced to prove, again and again, who their loved one is. Our target is two million patients by 2031. It serves universal health coverage, legal identity for all, and works offline, through load-shedding, on a basic phone." },
  { id: "team", nav: "team", title: "Team and progress", seconds: 13, tone: "light", body: Team,
    notes: "With no funding we've built three working products, a 14,994-record South African benchmark full of look-alike traps, and we've lodged our connection request with the national exchange. We hold ourselves to a 99% precision target before we claim any accuracy result. We're three computing students: cyber security and computer science. We shipped before raising a cent, and we're adding what we lack: an experienced doctor challenged our plan, we're talking to the Batsamayi founder about technical leadership, and Propella is mentoring us. [Add one sentence, in your own words, on why this matters to you.] [Confirm surname for all materials: Tlabela or Mamoloto; and name order for Nathaniel Tsumbe.]" },
  { id: "ask", nav: "ask", title: "The ask", seconds: 15, tone: "dark", body: Ask,
    notes: "We're asking for R900,000 over 16 months, released in three stages, each unlocked only by evidence: validate, then secure and comply, then prove it in one Nelson Mandela Bay facility. Your money moves with evidence, not promises. No patient should be a stranger to their own healthcare system. Thank you." },
  { id: "q-accuracy", title: "Q: How accurate is it?", seconds: 0, tone: "light", backup: true,
    notes: "Be straight: the engine is being tuned. Give the best run, the fixes since, and the 99% target before any claim. Never quote an accuracy figure as a result.",
    body: QA("accuracy, honestly", <>We measure. <em>We don’t claim.</em></>, [
      ["Best run so far", "79.1% automatic precision and 88.4% recall on the labelled subset of our 14,994-record synthetic benchmark (platform’s own scoring). A simple fuzzy baseline: 95.5% precision, 66.5% recall."],
      ["Fixes since", "SA ID checked against the record’s birth date and sex; conflict rules applied to whole groups; a twin rule; the score display fixed. Re-scoring against the full answer key next."],
      ["Target before any claim", "At least 99% precision on automatic links. Everything uncertain goes to a person with the evidence."],
      ["Then real records", "Staff label a random, blinded sample of pairs; we report precision and recall with confidence ranges. Only after ethics approval and a data agreement."],
    ], "Measured on synthetic data. Real-world accuracy is measured with a pilot facility’s own staff.") },
  { id: "q-privacy", title: "Q: Privacy and POPIA", seconds: 0, tone: "light", backup: true,
    notes: "We store no clinical records: links, consent and audit only. The facility is the responsible party; we are its operator. Synthetic data until ethics approval. Two open legal questions go to a POPIA lawyer before any pilot.",
    body: QA("privacy & POPIA", <>We hold <em>what we choose not to hold.</em></>, [
      ["No clinical records", "Data is minimised to links, consent and audit. Health information is special personal information under POPIA, regulated since 6 March 2026."],
      ["Roles", "In pilots the facility is the responsible party and CLANCLAST its operator, under a signed data-processing agreement."],
      ["Synthetic first", "No real patient data before research ethics approval and a data agreement. Immigration status is never recorded or exposed."],
      ["Open legal questions", "Whether cross-organisation linkage needs the Information Regulator’s prior authorisation, and how clinical liability is split. Both go to a POPIA lawyer before any pilot."],
    ]) },
  { id: "q-risk", title: "Q: Risks", seconds: 0, tone: "light", backup: true,
    notes: "The biggest risk is the one that closed CareConnect: running out of money before enough participants connect. We start where a single participant gets value alone, and the money is staged.",
    body: QA("risks", <>The risk that closed CareConnect <em>is the one we plan for.</em></>, [
      ["Network doesn’t form in time", "Start where one participant gets value alone; staged funding; low running costs."],
      ["A wrong match harms a patient", "Never auto-merge; 99%+ target; ID, group and twin rules; human review; clinical safety lead and indemnity before pilots."],
      ["Seen as competing with HPRS or NHI", "Built on HPRS, links to the national patient number, uses national standards. NHI is upside, not the base case."],
      ["Incumbents build their own matching", "They can match inside their systems, not across competitors. We partner with them as a channel."],
      ["Government access is slow", "Stage 1 continues on synthetic data; Eastern Cape and CSIR as sponsors; private participants in parallel."],
    ]) },
];

export const MAIN = SLIDES.filter((s) => !s.backup);
export const TOTAL = MAIN.reduce((n, s) => n + s.seconds, 0);
