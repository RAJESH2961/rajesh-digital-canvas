import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, CheckCircle2, Copy, Download, Mail, MessageCircle, Send } from "lucide-react";
import { getGmailComposeUrl, site, socials } from "@/data/portfolio";
import { useToast } from "@/hooks/use-toast";
import { MagneticWrapper, Reveal, Section } from "./primitives";

const PROJECT_TYPES = [
  "AI / RAG Application",
  "Full-Stack SaaS",
  "Python Backend & API",
  "Custom Web App / Redesign",
  "Automation & Internal Tools",
  "Full-Time Engineering Role",
];

const BUDGET_RANGES = [
  "Prefer not to say / Full-time role",
  "Under $1,000 (MVP / Feature)",
  "$1,000 – $3,000",
  "$3,000 – $7,500",
  "$7,500+",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Contact = ({ selectedProjectType }: { selectedProjectType?: string }) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const lastSubmitAt = useRef<number>(0);

  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: selectedProjectType || PROJECT_TYPES[0],
    budget: BUDGET_RANGES[0],
    message: "",
    website: "", // Honeypot spam trap
  });

  useEffect(() => {
    if (selectedProjectType) {
      setForm((prev) => ({ ...prev, projectType: selectedProjectType }));
    }
  }, [selectedProjectType]);

  const copyEmail = () => {
    navigator.clipboard?.writeText(socials.email);
    setCopied(true);
    toast({ title: "Email copied", description: socials.email });
    setTimeout(() => setCopied(false), 1800);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (form.website.trim()) return;

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();
    const cleanMessage = form.message.trim();

    if (cleanName.length < 2) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!EMAIL_RE.test(cleanEmail)) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (cleanMessage.length < 10) {
      setErrorMsg("Please share a brief overview (at least 10 characters).");
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt.current < 15000) {
      setErrorMsg("Please wait a few seconds before sending another inquiry.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("https://formspree.io/f/xpwrwdpp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          _replyto: cleanEmail,
          _subject: `Portfolio Inquiry: ${form.projectType} from ${cleanName}`,
          projectType: form.projectType,
          budget: form.budget,
          message: cleanMessage,
        }),
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const msg =
          data?.errors?.[0]?.message ||
          data?.error ||
          "Form submission failed.";
        throw new Error(msg);
      }

      lastSubmitAt.current = Date.now();
      setSubmitted(true);
      setForm({
        name: "",
        email: "",
        projectType: PROJECT_TYPES[0],
        budget: BUDGET_RANGES[0],
        message: "",
        website: "",
      });
      toast({
        title: "Inquiry sent",
        description: "Thank you for reaching out — I will respond shortly.",
      });
    } catch (err) {
      const reason = err instanceof Error ? err.message : "Unable to send";
      setErrorMsg(`${reason} Please email me directly at ${socials.email}.`);
      toast({
        title: "Unable to send",
        description: `Please email ${socials.email} directly.`,
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact & Inquiries"
      title="Have an idea? Let's turn it into something real."
      subtitle="Available for full-time engineering roles and freelance AI / full-stack product engagements."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Direct Channels */}
        <Reveal className="liquid-glass flex flex-col justify-between p-6 sm:p-8 lg:col-span-2">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-primary">
              Direct Channels
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-foreground">Start a conversation</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              Available for full-time engineering roles and freelance builds across AI &amp; RAG apps, full-stack SaaS, Python backends, and web redesigns.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-black/[0.08] bg-black/[0.03] px-4 py-3 dark:border-white/[0.1] dark:bg-white/[0.04]">
                <a
                  href={getGmailComposeUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-foreground hover:text-primary"
                >
                  <Mail className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate">{socials.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="shrink-0 rounded-lg border border-black/10 px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground dark:border-white/15"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>

              <a
                href={socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-black/[0.08] bg-black/[0.03] px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-emerald-500/40 dark:border-white/[0.1] dark:bg-white/[0.04]"
              >
                <span className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 text-emerald-500" />
                  WhatsApp · {socials.phone}
                </span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { label: "LinkedIn", href: socials.linkedin },
                { label: "GitHub", href: socials.github },
                { label: "LeetCode", href: socials.leetcode },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-pill inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-foreground hover:text-primary"
                >
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-black/[0.07] pt-5 dark:border-white/[0.09]">
            <a
              href={site.resumeUrl}
              download={site.resumeFileName}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 py-3 text-xs font-semibold text-background transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Download Résumé (PDF)
            </a>
          </div>
        </Reveal>

        {/* Inquiry Form (Formspree) */}
        <Reveal delay={0.08} className="liquid-glass p-6 sm:p-8 lg:col-span-3">
          {submitted ? (
            <div className="flex h-full min-h-[360px] flex-col items-center justify-center text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                <CheckCircle2 className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-2xl font-semibold text-foreground">Message received</h3>
              <p className="mt-2 max-w-md text-sm text-muted-foreground">
                Thanks for reaching out. Your inquiry has been delivered and I will get back to you soon.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="liquid-pill mt-6 px-5 py-2.5 text-xs font-semibold text-foreground"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {/* Honeypot field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-foreground">
                    Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="h-11 w-full rounded-xl border border-black/10 bg-white/60 px-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none dark:border-white/15 dark:bg-white/[0.04]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-foreground">
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    maxLength={140}
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="h-11 w-full rounded-xl border border-black/10 bg-white/60 px-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none dark:border-white/15 dark:bg-white/[0.04]"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-type" className="mb-1.5 block text-xs font-medium text-foreground">
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    value={form.projectType}
                    onChange={(e) => setForm((f) => ({ ...f, projectType: e.target.value }))}
                    className="h-11 w-full rounded-xl border border-black/10 bg-white/75 px-3 text-sm text-foreground focus:border-primary focus:outline-none dark:border-white/15 dark:bg-[#10131a]"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-budget" className="mb-1.5 block text-xs font-medium text-foreground">
                    Budget Range <span className="text-muted-foreground">(Optional)</span>
                  </label>
                  <select
                    id="contact-budget"
                    value={form.budget}
                    onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
                    className="h-11 w-full rounded-xl border border-black/10 bg-white/75 px-3 text-sm text-foreground focus:border-primary focus:outline-none dark:border-white/15 dark:bg-[#10131a]"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-foreground">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  maxLength={2000}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about the product, technical requirements, timeline, or role..."
                  className="w-full resize-none rounded-xl border border-black/10 bg-white/60 p-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none dark:border-white/15 dark:bg-white/[0.04]"
                />
              </div>

              {errorMsg && (
                <p role="alert" className="text-xs font-medium text-destructive">
                  {errorMsg}
                </p>
              )}

              <div className="flex flex-col items-start justify-between gap-3 pt-1 sm:flex-row sm:items-center">
                <p className="text-xs text-muted-foreground">
                  Protected by client validation · Delivered directly to {socials.email}
                </p>
                <MagneticWrapper className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 text-xs font-semibold text-background shadow-md transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {submitting ? "Sending..." : "Send Inquiry"}
                  </button>
                </MagneticWrapper>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </Section>
  );
};

export default Contact;
