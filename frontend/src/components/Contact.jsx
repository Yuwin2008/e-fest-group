import { useState } from "react";
import { toast } from "sonner";
import { Check, Copy, Linkedin, Mail } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";

const EMAIL = "arunprap1@srmist.edu.in";
const LINKEDIN = "https://www.linkedin.com/in/arun-prakash-periasamy-10a32985/";

const TOPICS = ["Research Collaboration", "PhD / Postdoc Position", "Industry Partnership", "General Inquiry"];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success("Email address copied to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Couldn't copy — the address is shown below");
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const first = (f.get("firstName") || "").toString().trim();
    const last = (f.get("lastName") || "").toString().trim();
    const email = (f.get("email") || "").toString().trim();
    const topic = (f.get("topic") || "General Inquiry").toString();
    const msg = (f.get("message") || "").toString().trim();
    const subject = encodeURIComponent(`E-Fest Group Inquiry — ${topic} from ${`${first} ${last}`.trim()}`);
    const body = encodeURIComponent(`Name: ${first} ${last}\nEmail: ${email}\nInquiry: ${topic}\n\n${msg}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    toast.success("Opening your email client with the message pre-filled");
  };

  const inputCls =
    "w-full rounded-xl border border-white/10 bg-deep/70 px-4 py-3 text-sm text-slate-100 placeholder-slate-600 outline-none transition-colors duration-200 focus:border-electro-cyan/70 focus:ring-2 focus:ring-electro-cyan/20";

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Contact"
          title="Collaborate & connect."
          sub="Get in touch with Dr. Arun Prakash P for research collaborations, student inquiries, or publications."
        />

        <Reveal>
          <div className="glow-card grid gap-10 rounded-2xl border border-white/10 bg-gradient-to-b from-navy-card/80 to-navy-surface/60 p-6 sm:p-10 lg:grid-cols-2">
            <div className="flex flex-col gap-7">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electro-cyan">Email</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    data-testid="contact-email-link"
                    href={`mailto:${EMAIL}`}
                    className="font-medium text-white underline decoration-electro-cyan/40 decoration-2 underline-offset-4 transition hover:decoration-electro-cyan"
                  >
                    {EMAIL}
                  </a>
                  <button
                    data-testid="contact-copy-email-button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-slate-400 transition hover:border-electro-cyan/60 hover:text-electro-cyanL"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-electro-emerald" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electro-cyan">Social Media</p>
                <a
                  data-testid="contact-linkedin-button"
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-all duration-300 hover:border-electro-cyan/50 hover:bg-white/10"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn Profile
                </a>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electro-cyan">Affiliation</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  E-Fest Group · Dept. of Chemistry, SRM Institute of Science and Technology
                </p>
              </div>

              <p className="flex items-center gap-2.5 rounded-xl border border-electro-emerald/20 bg-electro-emerald/5 px-4 py-3 text-xs text-slate-400">
                <Mail className="h-4 w-4 shrink-0 text-electro-emerald" />
                The form opens your own email client with everything pre-filled — nothing is stored on this site.
              </p>
            </div>

            <form data-testid="contact-form" onSubmit={onSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-xs text-slate-400">
                  First Name
                  <input data-testid="contact-input-first-name" name="firstName" type="text" placeholder="Jane" className={inputCls} />
                </label>
                <label className="grid gap-2 text-xs text-slate-400">
                  Last Name
                  <input data-testid="contact-input-last-name" name="lastName" type="text" placeholder="Doe" className={inputCls} />
                </label>
              </div>
              <label className="grid gap-2 text-xs text-slate-400">
                Email *
                <input data-testid="contact-input-email" name="email" type="email" required placeholder="you@example.com" className={inputCls} />
              </label>
              <label className="grid gap-2 text-xs text-slate-400">
                Inquiry Type
                <select data-testid="contact-select-topic" name="topic" className={`${inputCls} appearance-none`} defaultValue={TOPICS[0]}>
                  {TOPICS.map((t) => (
                    <option key={t} value={t} className="bg-navy-surface">
                      {t}
                    </option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-xs text-slate-400">
                Message
                <textarea data-testid="contact-input-message" name="message" rows="4" placeholder="Write your message..." className={`${inputCls} resize-y`} />
              </label>
              <button
                data-testid="contact-submit-button"
                type="submit"
                className="group mt-1 inline-flex items-center justify-center gap-2 self-end rounded-full bg-gradient-to-r from-electro-cyan to-electro-emerald px-7 py-3 font-semibold text-deep shadow-[0_0_26px_rgba(6,182,212,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_44px_rgba(6,182,212,0.5)]"
              >
                Send Message
              </button>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
