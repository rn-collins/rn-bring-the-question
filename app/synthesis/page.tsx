import { CopyIntro, INSTAGRAM, LINKEDIN } from "../copy-intro";

// Rework, Dec 10, 2026 (RN's pick: "Copy + links + match the brand"). Lime look of RN Selected Work; voice of its /contact
// page; contact route Instagram DMs first, then LinkedIn. No email address, no GitHub link.
export const metadata = { robots: { index: false, follow: false }, alternates: { canonical: "/" } };

const WORK = "https://rn-selected-work.vercel.app";
const CONTACT = `${WORK}/contact`;
const LINKS = `${WORK}/links`;

const audience = ["Something to build", "A business outgrowing its frame", "An idea without a name yet", "A decision with too many dimensions"];
const fields = ["qualitative research", "neuroscience", "law", "technology", "strategy", "systems", "writing", "design", "implementation"];
const route: [string, string][] = [["See the whole.", "Envision and research."], ["Find the possibility.", "Research and strategize."], ["Make the route.", "Strategize and design."], ["Build what’s next.", "Build and implement."]];
const outputs = ["Research and opportunity briefs", "Strategy and decision roadmaps", "Concepts, narratives and presentations", "Systems, workflows and operating plans", "Prototypes, tools and digital experiences", "Hands-on implementation and iteration"];
const proof: [string, string, string][] = [
  ["01 · Research into decision", "Evidence made legible.", "Research synthesis, opportunity analysis, regulatory thinking and decision briefs that make complexity usable."],
  ["02 · Institutions into motion", "Architecture for the next move.", "Institutional concepts, policy proposals, operating systems and implementation routes built around the real constraint."],
  ["03 · Ideas into working things", "Strategy that leaves the page.", "Knowledge platforms, prototypes, digital experiences, strategic narratives and tools that I design and build myself."],
];
const firstRead: [string, string][] = [
  ["We talk.", "A focused, nonconfidential first conversation about where you are, what you want and what might be getting lost."],
  ["I write it up.", "You get a short written First Read by email: what I heard, what I see, why it matters, possible directions and the strongest next move. I confirm when it will arrive before we finish talking."],
  ["You decide.", "Keep the First Read either way. If we both want to keep going, I propose a paid engagement with scope, deliverables, timing and fee."],
];
const tape = ["Bring me the question", "The first conversation is free", "DMs are open on Instagram", "LinkedIn for introductions", "Research · Strategy · Building"];

export default function BringTheQuestion() {
  const line = tape.join(" · ") + " · ";
  return (
    <div className="rb-page" id="top">
      <header className="glbar">
        <nav aria-label="Primary navigation">
          <a className="glbar-logo" href="#top">RN Collins</a>
          <div className="glbar-tix">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href={WORK} rel="noopener">Selected Work</a>
            <a className="h" href="#contact">Message me</a>
          </div>
        </nav>
        <p className="glbar-plaque">Private practice · Honolulu, Hawaiʻi</p>
      </header>

      <main>
        <section className="rb-hero" aria-labelledby="hero-title">
          <div className="rb-w">
            <div className="rb-frame">
              <span className="rb-rec" aria-hidden="true"><i />REC</span>
              <span className="rb-tc" aria-hidden="true">00:00:00:01</span>
              <div style={{ position: "relative" }}>
                <p className="rb-who">Bring me the question · RN Collins</p>
                <h1 id="hero-title">What if the real opportunity <span className="rb-hl">is bigger?</span></h1>
                <p className="rb-lede">Bring me the idea, the project or the problem. I’ll tell you how I’d make it.</p>
                <p className="rb-sub">You do not need to know what to hire me for before we talk.</p>
                <div className="rb-actions">
                  <a className="rb-btn" href={INSTAGRAM} rel="noopener">Message me on Instagram →</a>
                  <a className="rb-link lime" href={LINKEDIN} rel="noopener">Or message me on LinkedIn →</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="rb-tape">
          <span className="srOnly">{tape.join(", ")}</span>
          <div aria-hidden="true">{line.repeat(4)}{line.repeat(4)}</div>
        </div>

        <section className="rb-sec lime" aria-labelledby="promise">
          <div className="rb-w">
            <p className="rb-plaque">01 · <b>Research · Strategy · Building</b></p>
            <h2 id="promise">I help people see what their business could become <i>and build the path to get there.</i></h2>
            <p className="rb-lede">Your business, your work, the idea that isn’t fully an idea yet. We talk until the real question shows up. Then we decide what it wants to become.</p>
            <ul className="tickets" aria-label="Who this is for">{audience.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </section>

        <section className="rb-sec" id="work" aria-labelledby="vantage">
          <div className="rb-w">
            <p className="rb-plaque">02 · <b>The threshold</b></p>
            <h2 id="vantage">You need a better <i>vantage point.</i></h2>
            <div className="split">
              <div>
                <p className="rb-sub">Come with the business that feels smaller than its potential. The idea you can’t put into words. The friction everyone keeps working around. The decision with too many dimensions.</p>
                <p className="rb-sub">I connect disciplines, evidence, people and possibilities that usually stay apart.</p>
              </div>
              <ul className="rb-grid two">
                <li className="rb-card"><p className="mono">You might arrive with</p><h3>“Something is here. I just don’t know what yet.”</h3></li>
                <li className="rb-card lime"><p className="mono">You might leave with</p><h3>A direction. A decision. A strategy. A system. A story. A build.</h3></li>
              </ul>
            </div>
            <p className="rb-lede gap">Sometimes the result is a new direction. Sometimes it’s the exact next step. Often it’s both.</p>
            <div className="rb-actions"><a className="rb-btn" href="#contact">Bring me what you have →</a></div>
          </div>
        </section>

        <section className="rb-sec ink" aria-labelledby="fields">
          <div className="rb-w">
            <p className="rb-plaque lime">03 · <b>The work between fields</b></p>
            <h2 id="fields">The answer may not live in <i>the same field as the question.</i></h2>
            <p className="rb-sub">My work crosses qualitative research, neuroscience, law, technology, strategy, systems, writing, design and implementation. The answer often turns up where two of them meet.</p>
            <ol className="fieldList" aria-label="Fields in the practice">{fields.map((f, i) => <li key={f}><span>{String(i + 1).padStart(2, "0")}</span>{f}</li>)}</ol>
            <ul className="rb-grid three">
              <li className="rb-card"><p className="mono">Evidence</p><h3>What is actually happening?</h3></li>
              <li className="rb-card"><p className="mono">Imagination</p><h3>What else could be true?</h3></li>
              <li className="rb-card"><p className="mono">Execution</p><h3>What will make it real?</h3></li>
            </ul>
          </div>
        </section>

        <section className="rb-sec blue" aria-labelledby="route">
          <div className="rb-w">
            <p className="rb-plaque">04 · <b>How we move</b></p>
            <h2 id="route">From ambiguity to architecture, <i>then to action.</i></h2>
            <p className="rb-lede">Strategy, evidence, human behavior, systems, technology, language, design and implementation are all on the table when the question needs them.</p>
            <ol className="rb-steps">{route.map(([s, d]) => <li key={s}><span><b>{s}</b> {d}</span></li>)}</ol>
          </div>
        </section>

        <section className="rb-sec" aria-labelledby="outputs">
          <div className="rb-w">
            <p className="rb-plaque">05 · <b>What you leave with</b></p>
            <h2 id="outputs">What the work <i>might leave as.</i></h2>
            <p className="rb-lede">I help founders, creators, portfolio professionals and organizations find what their work could become, and I make the route visible.</p>
            <ol className="rb-grid three outputs">{outputs.map((o, i) => <li key={o} className="rb-card"><p className="mono">{String(i + 1).padStart(2, "0")}</p><h3>{o}</h3></li>)}</ol>
            <div className="rb-actions"><a className="rb-btn" href="#contact">See what your question could become →</a></div>
          </div>
        </section>

        <section className="rb-sec lime" aria-labelledby="proof">
          <div className="rb-w">
            <p className="rb-plaque">06 · <b>Selected evidence</b></p>
            <h2 id="proof">The questions become <i>things people can use.</i></h2>
            <p className="rb-lede">My practice draws on work across research, education, regulatory and program operations, evidence translation, strategy, law and digital building.</p>
            <ul className="rb-grid three">{proof.map(([k, h, p]) => <li key={k} className="rb-card"><p className="mono">{k}</p><h3>{h}</h3><p>{p}</p></li>)}</ul>
            <p className="rb-note"><b>Experience across</b> University of Pennsylvania · Yale Program for Psychedelic Science · Harvard Business School · Boston University Technology Transfer</p>
            <div className="rb-actions"><a className="rb-btn alt" href={WORK} rel="noopener">See RN Selected Work →</a></div>
          </div>
        </section>

        <section className="rb-sec" id="about" aria-labelledby="about-title">
          <div className="rb-w about">
            <img className="portrait" src="/rn-collins-portrait.png" alt="Portrait of RN Collins" width={1122} height={1402} />
            <div>
              <p className="rb-plaque">07 · <b>RN Collins · Storytelling strategist</b></p>
              <h2 id="about-title">Neuroscientist, builder <i>and knowledge content creator.</i></h2>
              <p className="rb-lede">Aloha, I’m RN. I work on questions too messy for one field.</p>
              <p className="rb-sub">I look for the hidden architecture: the human behavior, evidence, incentives, language, systems and conditions that shape what can happen next. I make the real question visible, widen what seems possible and help carry the right idea into execution.</p>
              <p className="rb-sub">My background spans psychology, developmental science, anatomy and neurobiology, medical education, psychedelic science, technology transfer, emerging technology and law. I hold degrees from the University of Pennsylvania, CUNY and Boston University, and I chair FlexJD Interests on the Student Bar Association at Northeastern University School of Law, Class of 2029. Clients hire me to connect all of it, see the whole system and move from inquiry to execution.</p>
              <div className="rb-actions"><a className="rb-link" href={WORK} rel="noopener">See RN Selected Work →</a></div>
            </div>
          </div>
        </section>

        <section className="rb-sec ink" aria-labelledby="first-read">
          <div className="rb-w">
            <p className="rb-plaque lime">08 · <b>The first step is free</b></p>
            <h2 id="first-read">Sit down with me. <i>I’ll send you my First Read.</i></h2>
            <p className="rb-sub">Bring a defined problem, an unfinished idea, a decision, a stuck point or a possibility you can’t name yet. The first conversation is free, and you’re under no obligation to continue.</p>
            <ol className="rb-steps dark">{firstRead.map(([s, d]) => <li key={s}><span><b>{s}</b> {d}</span></li>)}</ol>
            <p className="rb-note">The First Read may include a visual map, a concept sketch or a rough prototype when that’s the clearest way to show the opportunity. It points the direction. Building it is paid work, scoped before it starts.</p>
            <div className="rb-actions"><a className="rb-btn" href="#contact">Start with a first conversation →</a></div>
          </div>
        </section>

        <section className="rb-sec blue" aria-labelledby="intro">
          <div className="rb-w">
            <p className="rb-plaque">09 · <b>Not the right time?</b></p>
            <h2 id="intro">Stay in touch, <i>or make the introduction.</i></h2>
            <blockquote className="rb-card quote">“You should talk to RN Collins. She’s a neuroscientist, builder and knowledge content creator who helps people see what their business, idea or work could become, and then builds the path to get there. You don’t need to know what to hire her for before reaching out.”</blockquote>
            <div className="rb-actions">
              <CopyIntro />
              <a className="rb-link" href={INSTAGRAM} rel="noopener">Instagram →</a>
              <a className="rb-link" href={LINKEDIN} rel="noopener">LinkedIn →</a>
              <a className="rb-link" href={LINKS} rel="noopener">All my links →</a>
            </div>
          </div>
        </section>

        <section className="rb-sec ink" id="contact" aria-labelledby="contact-title">
          <div className="rb-w">
            <p className="rb-plaque lime">10 · <b>Begin</b></p>
            <h2 id="contact-title">What’s on <i>your mind?</i></h2>
            <p className="rb-lede">Bring the question, even if you can’t name it yet. You don’t need a brief or a budget. Tell me what it is, who it’s for and why now.</p>
            <ul className="rb-rows">
              <li><a href={INSTAGRAM} rel="noopener"><b>Message me on Instagram</b><span>@rn_collins · the quickest reply</span><i aria-hidden="true">→</i></a></li>
              <li><a href={LINKEDIN} rel="noopener"><b>Message me on LinkedIn</b><span>introductions and business</span><i aria-hidden="true">→</i></a></li>
              <li><a href={CONTACT} rel="noopener"><b>Start a conversation</b><span>what to send and what happens next</span><i aria-hidden="true">→</i></a></li>
              <li><a href={LINKS} rel="noopener"><b>See all my links</b><span>every account in one place</span><i aria-hidden="true">→</i></a></li>
            </ul>
            <p className="rb-note">Keep your first note nonconfidential. The first conversation is for understanding the question and finding a useful next move.</p>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="rb-w">
          <span className="glbar-logo">RN Collins</span>
          <span>© 2026 RN Collins</span>
          <a href={WORK} rel="noopener">Selected Work</a>
          <a href={LINKS} rel="noopener">Links</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
