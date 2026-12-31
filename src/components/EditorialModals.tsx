import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
  Server,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  CURRENT_INTERNSHIP,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
} from '../data/portfolio';
import { BracketButton } from './EditorialPrimitives';
import { ambientAudio } from '../utils/ambientAudio';
import { trackEvent } from '../utils/analytics';

function useDialogSync(isOpen: boolean, onClose: () => void) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add('lenis-stopped');
    } else if (!isOpen && dialog.open) {
      dialog.close();
      document.documentElement.classList.remove('lenis-stopped');
    }
    return () => {
      document.documentElement.classList.remove('lenis-stopped');
    };
  }, [isOpen]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const handleCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onClose]);

  return ref;
}

/* ─── Case Study Dialog ─── */
export function CaseStudyDialog({
  project,
  onClose,
  onRequestWalkthrough,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestWalkthrough: (projectName: string) => void;
}) {
  const ref = useDialogSync(Boolean(project), onClose);

  return (
    <dialog
      ref={ref}
      className="editorial-dialog"
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {project && (
        <div
          className="editorial-dialog-card bg-[#111111] text-[#ECE8DC] border-2 border-[#E8EE26] max-h-[88vh] overflow-y-auto"
          data-lenis-prevent
        >
          <div className="sticky top-0 z-10 bg-[#111111] flex items-center justify-between px-6 py-4 border-b border-[#ECE8DC]/15">
            <span className="type-mono text-[#E8EE26] uppercase">
              Case Study {project.index} · {project.year}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex items-center gap-1.5 type-nav text-[#ECE8DC] hover:text-[#E8EE26] cursor-pointer"
            >
              CLOSE <X className="w-4 h-4" />
            </button>
          </div>

          <div className="relative h-56 sm:h-72 md:h-80 overflow-hidden bg-[#1B1D22]">
            <img
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/35 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6">
              <p className="type-accent text-xl md:text-2xl text-[#E8EE26] mb-1">
                {project.subtitle}
              </p>
              <h2 className="type-display text-[clamp(2.5rem,6.5vw,5rem)] text-[#ECE8DC] leading-[0.86]">
                {project.titleTop} {project.titleBottom}
              </h2>
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-8">
            <p className="type-body text-base md:text-lg text-[#ECE8DC]/90 max-w-[66ch]">
              {project.summary}
            </p>

            <div>
              <h3 className="type-accent text-2xl text-[#E8EE26] mb-4">
                System Architecture
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.architecture.map((layer) => (
                  <div
                    key={layer.label}
                    className="border border-[#ECE8DC]/20 p-4 bg-[#18181C]"
                  >
                    <p className="type-mono text-[0.7rem] text-[#E22B23] uppercase mb-1">
                      {layer.label}
                    </p>
                    <p className="type-body text-sm text-[#ECE8DC]/85">
                      {layer.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="type-accent text-2xl text-[#E8EE26] mb-4">
                Key Implementation Details
              </h3>
              <ul className="space-y-3">
                {project.highlights.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 type-body text-sm md:text-base text-[#ECE8DC]/85"
                  >
                    <span className="type-mono text-[#E8EE26] mt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="type-mono text-xs uppercase text-[#ECE8DC]/55 mb-3">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="type-mono text-[0.7rem] uppercase px-3 py-1 border border-[#E8EE26]/45 text-[#E8EE26]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#ECE8DC]/15 flex flex-wrap items-center gap-4">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() =>
                    trackEvent('project_live_demo_click', {
                      project_id: project.id,
                      project_name: project.fullTitle,
                    })
                  }
                  className="inline-flex items-center gap-2 bg-[#E8EE26] text-[#111111] px-5 py-2.5 type-nav font-bold hover:bg-[#ECE8DC] transition-colors"
                >
                  LIVE DEMO <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <BracketButton
                  className="text-[#E8EE26]"
                  onClick={() => {
                    onClose();
                    onRequestWalkthrough(`${project.titleTop} ${project.titleBottom}`);
                  }}
                >
                  REQUEST WALKTHROUGH
                </BracketButton>
              )}

              {project.backendUrl && (
                <a
                  href={project.backendUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#ECE8DC]/35 text-[#ECE8DC] px-4 py-2.5 type-nav hover:border-[#E8EE26] hover:text-[#E8EE26] transition-colors"
                >
                  <Server className="w-4 h-4" /> BACKEND API
                </a>
              )}

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent('project_github_click', {
                    project_id: project.id,
                    project_name: project.fullTitle,
                  })
                }
                className="inline-flex items-center gap-2 border border-[#ECE8DC]/35 text-[#ECE8DC] px-4 py-2.5 type-nav hover:border-[#E8EE26] hover:text-[#E8EE26] transition-colors"
              >
                <Github className="w-4 h-4" /> GITHUB REPO
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

/* ─── Contact / Inquiry Dialog (Honest Mailto Handoff) ─── */
export function ContactDialog({
  isOpen,
  initialTopic = '',
  onClose,
}: {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}) {
  const ref = useDialogSync(isOpen, onClose);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [openedMailClient, setOpenedMailClient] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen && initialTopic) {
      setSubject(`Inquiry — ${initialTopic}`);
      setMessage(
        `Hi Ajay, I'd love to discuss ${initialTopic} and potential software engineering opportunities.`
      );
    }
    if (!isOpen) setOpenedMailClient(false);
  }, [isOpen, initialTopic]);

  const handleCopy = async () => {
    ambientAudio.tick();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    ambientAudio.tick();
    trackEvent('contact_form_submit', { source: 'contact_modal' });
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setOpenedMailClient(true);
  };

  return (
    <dialog
      ref={ref}
      className="editorial-dialog !max-w-[700px]"
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div
        className="editorial-dialog-card bg-[#111111] text-[#ECE8DC] border-2 border-[#E22B23] max-h-[88vh] overflow-y-auto"
        data-lenis-prevent
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#ECE8DC]/15">
          <span className="type-mono text-[#E8EE26] uppercase">
            Direct Contact · Open to Full-Time Roles
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="inline-flex items-center gap-1.5 type-nav hover:text-[#E8EE26] cursor-pointer"
          >
            CLOSE <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div>
            <h2 className="type-display text-[clamp(2.8rem,6.5vw,4.6rem)] text-[#ECE8DC] leading-[0.86]">
              LET&apos;S BUILD <span className="text-[#E8EE26]">TOGETHER</span>
            </h2>
            <p className="mt-2 type-body text-sm md:text-base text-[#ECE8DC]/75">
              Submitting opens your default email client pre-filled with your message — no third-party form storage.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            <div className="border border-[#ECE8DC]/20 p-3.5 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <Mail className="w-4 h-4 text-[#E8EE26] shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="text-[#E8EE26] hover:text-[#ECE8DC] shrink-0 cursor-pointer"
                aria-label="Copy email address"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <a
              href={PROFILE.phoneHref}
              className="border border-[#ECE8DC]/20 p-3.5 flex items-center gap-2.5 hover:border-[#E8EE26] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#E8EE26] shrink-0" />
              <span>{PROFILE.phone}</span>
            </a>
          </div>
          <p className="flex items-center gap-2 type-mono text-[0.7rem] text-[#ECE8DC]/60">
            <MapPin className="w-3.5 h-3.5 text-[#E22B23]" />
            {PROFILE.location}
          </p>

          {openedMailClient && (
            <div className="border border-[#E8EE26] bg-[#E8EE26]/10 p-4 space-y-1">
              <p className="type-mono text-xs text-[#E8EE26] uppercase">
                Email client triggered (mailto)
              </p>
              <p className="type-body text-sm text-[#ECE8DC]/85">
                Please send the drafted email from your mail app, or copy{' '}
                <strong className="text-[#E8EE26]">{PROFILE.email}</strong> directly.
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="type-mono text-[0.68rem] uppercase text-[#ECE8DC]/60">
                  Name
                </span>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter / Hiring Manager"
                  className="w-full bg-[#18181C] border border-[#ECE8DC]/25 px-3.5 py-2.5 text-sm text-[#ECE8DC] focus:outline-none focus:border-[#E8EE26]"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="type-mono text-[0.68rem] uppercase text-[#ECE8DC]/60">
                  Email
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-[#18181C] border border-[#ECE8DC]/25 px-3.5 py-2.5 text-sm text-[#ECE8DC] focus:outline-none focus:border-[#E8EE26]"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="type-mono text-[0.68rem] uppercase text-[#ECE8DC]/60">
                Subject
              </span>
              <input
                required
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Software Engineering Role / Collaboration"
                className="w-full bg-[#18181C] border border-[#ECE8DC]/25 px-3.5 py-2.5 text-sm text-[#ECE8DC] focus:outline-none focus:border-[#E8EE26]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="type-mono text-[0.68rem] uppercase text-[#ECE8DC]/60">
                Message
              </span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the role, project, or timeline..."
                className="w-full bg-[#18181C] border border-[#ECE8DC]/25 px-3.5 py-2.5 text-sm text-[#ECE8DC] focus:outline-none focus:border-[#E8EE26] resize-none"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#E8EE26] text-[#111111] py-3 type-nav font-bold hover:bg-[#ECE8DC] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
              SEND MESSAGE (OPEN MAIL APP)
            </button>
          </form>
        </div>
      </div>
    </dialog>
  );
}

/* ─── Printable Structured Resume Dialog ─── */
export function ResumeDialog({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const ref = useDialogSync(isOpen, onClose);

  return (
    <dialog
      ref={ref}
      className="editorial-dialog !max-w-[860px]"
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      <div
        id="printable-resume"
        className="editorial-dialog-card bg-[#ECE8DC] text-[#111111] border-2 border-[#102E6A] max-h-[88vh] overflow-y-auto"
        data-lenis-prevent
      >
        <div className="sticky top-0 z-10 bg-[#ECE8DC]/95 backdrop-blur-sm flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[#102E6A]/20 print:hidden">
          <span className="type-mono text-[#102E6A] uppercase">
            Resume · {PROFILE.fullName}
          </span>
          <div className="flex items-center gap-4">
            {PROFILE.resumePdfUrl ? (
              <a
                href={PROFILE.resumePdfUrl}
                download
                className="inline-flex items-center gap-1.5 type-nav text-[#102E6A] hover:text-[#E22B23]"
              >
                <Download className="w-4 h-4" /> DOWNLOAD PDF
              </a>
            ) : (
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 type-nav text-[#102E6A] hover:text-[#E22B23] cursor-pointer"
              >
                <Printer className="w-4 h-4" /> SAVE / PRINT PDF
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="inline-flex items-center gap-1.5 type-nav text-[#111111] hover:text-[#E22B23] cursor-pointer"
            >
              CLOSE <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 md:p-10 space-y-6 text-sm leading-relaxed">
          <header className="text-center border-b-2 border-[#102E6A] pb-4">
            <h2 className="type-display text-5xl text-[#102E6A]">{PROFILE.fullName}</h2>
            <p className="font-semibold text-[#E22B23] mt-1">{PROFILE.role}</p>
            <p className="text-xs text-[#111111]/80 mt-1">
              {PROFILE.email} | {PROFILE.phone} | {PROFILE.location}
            </p>
            <p className="text-xs text-[#102E6A] mt-1">
              <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="underline">
                GitHub
              </a>{' '}
              |{' '}
              <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
                LinkedIn
              </a>{' '}
              |{' '}
              <a href={PROFILE.links.leetcode} target="_blank" rel="noopener noreferrer" className="underline">
                LeetCode
              </a>
            </p>
          </header>

          <section>
            <h3 className="type-nav text-[#102E6A] border-b border-[#102E6A]/25 pb-1 mb-2">
              Professional Summary
            </h3>
            <p>{PROFILE.summary}</p>
          </section>

          <section>
            <h3 className="type-nav text-[#102E6A] border-b border-[#102E6A]/25 pb-1 mb-2">
              Technical Skills
            </h3>
            <div className="space-y-1.5">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id}>
                  <strong>{group.label}:</strong>{' '}
                  {group.items
                    .map((item) => (item.learning ? `${item.name} (learning)` : item.name))
                    .join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h3 className="type-nav text-[#102E6A] border-b border-[#102E6A]/25 pb-1 mb-2">
              Professional Experience
            </h3>
            <div className="space-y-3">
              <div>
                <div className="flex flex-wrap justify-between font-bold">
                  <span>
                    {CURRENT_INTERNSHIP.company} — {CURRENT_INTERNSHIP.role}
                  </span>
                  <span className="text-xs text-[#0F7A43]">
                    {CURRENT_INTERNSHIP.startDate} – Present ({CURRENT_INTERNSHIP.status})
                  </span>
                </div>
                <p className="text-xs text-[#111111]/75">
                  {CURRENT_INTERNSHIP.location} · Duration: {CURRENT_INTERNSHIP.duration} · Stipend: {CURRENT_INTERNSHIP.stipend}
                </p>
                <p className="text-xs mt-1">{CURRENT_INTERNSHIP.description}</p>
              </div>
              <div>
                <div className="flex flex-wrap justify-between font-bold">
                  <span>
                    {EXPERIENCE.company} — {EXPERIENCE.role}
                  </span>
                  <span className="text-xs">{EXPERIENCE.period}</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 mt-1">
                  {EXPERIENCE.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h3 className="type-nav text-[#102E6A] border-b border-[#102E6A]/25 pb-1 mb-2">
              Featured Projects
            </h3>
            <div className="space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <p className="font-bold text-[#102E6A]">
                    {proj.fullTitle}
                    {proj.liveUrl && (
                      <>
                        {' '}
                        ·{' '}
                        <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="underline text-[#E22B23] font-normal text-xs">
                          Live
                        </a>
                      </>
                    )}
                    {' '}
                    ·{' '}
                    <a href={proj.repoUrl} target="_blank" rel="noreferrer" className="underline text-[#111111] font-normal text-xs">
                      GitHub
                    </a>
                  </p>
                  <p className="text-xs text-[#111111]/85">{proj.summary}</p>
                  <p className="text-xs italic text-[#111111]/65 mt-0.5">
                    Tech: {proj.technologies.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="type-nav text-[#102E6A] border-b border-[#102E6A]/25 pb-1 mb-2">
              Education
            </h3>
            <div className="space-y-2">
              {EDUCATION.map((ed) => (
                <div key={ed.degree} className="flex flex-wrap justify-between gap-1">
                  <div>
                    <p className="font-bold">{ed.degree}</p>
                    <p className="text-xs text-[#111111]/75">{ed.school}</p>
                  </div>
                  <div className="text-right text-xs">
                    <p className="font-semibold">{ed.period}</p>
                    <p>{ed.score}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="type-nav text-[#102E6A] border-b border-[#102E6A]/25 pb-1 mb-2">
              Certifications &amp; Achievements
            </h3>
            <ul className="list-disc pl-5 space-y-1">
              {CERTIFICATIONS.map((c) => (
                <li key={c.id}>
                  <strong>{c.issuer}:</strong> {c.title} ({c.issueDate}
                  {c.validity ? ` · ${c.validity}` : ''}
                  {c.credentialId ? ` · ID: ${c.credentialId}` : ''})
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </dialog>
  );
}
