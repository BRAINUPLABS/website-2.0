import React, { useEffect, useState } from 'react';
import { ArrowRight, Bot, BookOpen, CheckCheck, CheckCircle2, Code2, Cpu, FlaskConical, GraduationCap, Layers3, Lightbulb, Microscope, Radio, Rocket, School, Settings, Sparkles, Users, Workflow } from 'lucide-react';

interface ForSchoolsPageProps {
  initialTab?: string;
}

const setups = [
  {
    name: "Infinity Maker's Place", audience: 'CBSE, ICSE, All Boards Supported', grades: '1–12', icon: Sparkles,
    skills: ['Robotics', 'AI', 'IoT', 'Automation', 'SpaceTech', 'NeuroTech', 'Real World Skills'],
    deliverables: ['Books for each grade', 'NEP 2020 Aligned Curriculum', 'Industry Visits', 'Lab Design', 'Coding Platforms', 'DIY Kits'],
  },
  {
    name: "Little Maker's Space", audience: 'Pre-primary, Play Schools', grades: '1–3', icon: Rocket,
    skills: ['Hello World Kit', 'Logistic Explorer Kit', 'Crater Inventor Kit', 'Creator Kit', 'Master Kit'],
    deliverables: ['Trained Teachers', 'Books', 'NEP 2022 Aligned Curriculum', 'Lab Design', 'Coding Platforms', 'Kits'],
  },
  {
    name: 'Robocraft Lab', audience: 'Primary Schools', grades: '1–8', icon: Bot,
    skills: ['Plug and Play Kits', 'Automation', 'IoT', 'Robotics'],
    deliverables: ['Teachers', 'NEP Aligned Curriculum', 'Kits', 'Coding Platforms', 'Lab Design', 'Books for each grade'],
  },
  {
    name: 'Mechatron Lab', audience: 'Secondary Schools', grades: '1–10', icon: Cpu,
    skills: ['Plug and Play Kits', 'Automation', 'IoT', 'Robotics'],
    deliverables: ['Teachers', 'NEP Aligned Curriculum', 'Kits', 'Books for each grade', 'Industry Visits', 'Lab Design', 'Coding Platforms'],
  },
  {
    name: 'NGO Model Lab', audience: 'NGOs, Small Orphanages', grades: 'All', icon: School,
    skills: ['Plug and Play Kits', 'IoT House', 'Mars Rover', 'Humanoid Robot', 'Autonomous Robot', 'Spider Robot', 'AI & ML', 'Drone'],
    deliverables: ['Teacher Training Program', 'Books for each grade', 'Coding Platforms', 'Industry Visits', 'Lab Design', 'NEP Aligned Curriculum'],
  },
];

const learningStages = [
  { title: 'Primary · Grades 1–5', description: 'Students discover simple machines, block coding, sensors, and solar circuits through guided builds.', example: 'Example project: forces and pulley systems.' },
  { title: 'Middle · Grades 6–8', description: 'Students move into microcontrollers, coding, automation, and connected sensors.', example: 'Example project: a smart irrigation system.' },
  { title: 'Senior · Grades 9–12', description: 'Students explore computer vision, drone telemetry, and longer research projects.', example: 'Example project: an object-classification model.' },
];

const schoolSolutions = [
  { title: 'STEM & Robotics Lab Setup', description: 'End-to-end lab planning, equipment, and implementation for your school.', image: '/assets/aistudio/Image_6_f94c54b2.jpeg', alt: 'Students learning in a technology lab', icon: FlaskConical, target: 'lab-setup' },
  { title: 'Labs on Table™', description: 'Hands-on learning that works right on everyday classroom desks.', image: '/assets/aistudio/Image_1_360de192.jpeg', alt: 'Students building a robotics project at a classroom table', icon: Layers3, target: 'lab-setup' },
  { title: 'Curriculum & Learning Programs', description: 'Grade-wise projects that connect technology with practical learning.', image: '/assets/aistudio/Image_6_f94c54b2.jpeg', alt: 'A student exploring a coding project', icon: Code2, target: 'learning' },
  { title: 'Teacher Training', description: 'Practical educator onboarding and continued classroom support.', image: '/assets/aistudio/Image_1_360de192.jpeg', alt: 'Students and educators working together on robotics', icon: GraduationCap, target: 'support' },
];

const learningDomains = [
  { label: 'Artificial Intelligence', icon: Cpu }, { label: 'Robotics & Automation', icon: Workflow },
  { label: 'Internet of Things', icon: Radio }, { label: 'Coding & Programming', icon: Code2 },
  { label: 'Electronics', icon: Settings }, { label: 'Neuroscience', icon: Microscope }, { label: 'Aerospace & Drones', icon: Rocket },
];

const gradePathway = [
  { grades: 'Grades 4–5', subject: 'STEM foundations and logical thinking', icon: Lightbulb },
  { grades: 'Grades 6–7', subject: 'Electronics, sensors and robotics', icon: Settings },
  { grades: 'Grades 8–9', subject: 'Programming, IoT and automation', icon: Code2 },
  { grades: 'Grades 10–12', subject: 'Advanced AI, engineering and innovation', icon: Rocket },
];

const implementationSteps = [
  { title: 'Understand', description: 'Your requirements, space and goals.', icon: Users },
  { title: 'Design', description: 'A customized solution and proposal.', icon: Layers3 },
  { title: 'Implement', description: 'Deliver and install the infrastructure.', icon: Settings },
  { title: 'Train', description: 'Orient and train your teachers.', icon: GraduationCap },
  { title: 'Support', description: 'Ongoing guidance and implementation support.', icon: CheckCheck },
];

const sectionForTab: Record<string, string> = {
  overview: 'introduction',
  'lab-tiers': 'lab-setup',
  tier2: 'lab-setup',
  curriculum: 'learning',
  'teacher-training': 'support',
  competitions: 'learning',
  'case-studies': 'support',
  'proposal-form': 'proposal-form',
};

const inputClass = 'w-full rounded-xl border border-surface-container bg-surface-container-lowest p-3 text-sm text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-secondary';

export const ForSchoolsPage: React.FC<ForSchoolsPageProps> = ({ initialTab }) => {
  const [labPreference, setLabPreference] = useState('Help me choose');
  const [formMessage, setFormMessage] = useState('');

  useEffect(() => {
    const sectionId = initialTab && sectionForTab[initialTab];
    if (!sectionId) return;

    const timeout = window.setTimeout(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }), 0);
    return () => window.clearTimeout(timeout);
  }, [initialTab]);

  const chooseSetup = (name: string) => {
    setLabPreference(name);
    document.getElementById('proposal-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToProposal = () => document.getElementById('proposal-form')?.scrollIntoView({ behavior: 'smooth' });

  const requestProposal = (event: React.FormEvent) => {
    event.preventDefault();
    setFormMessage('This form cannot send yet because an enquiry service has not been connected. Please contact schools@brainuplabs.com to request a proposal.');
  };

  return (
    <div className="flex w-full flex-col">
      <section id="introduction" className="school-solutions school-hero relative overflow-hidden border-b border-surface-container py-12 sm:py-16 lg:py-20">
        <span aria-hidden="true" className="school-solution-dot-mesh absolute right-8 top-8 hidden size-20 lg:block" />
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
          <div className="relative z-10">
            <p className="school-accent-outline school-accent-text inline-flex items-center gap-2 rounded-full border bg-white/80 px-3 py-1.5 font-display text-xs font-bold"><School aria-hidden="true" className="size-4" /> For Schools</p>
            <h1 className="mt-5 max-w-2xl font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-on-surface sm:text-5xl lg:text-[3.55rem]">Transform your school into a hub of <span className="school-accent-text">innovation.</span></h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-on-surface-variant sm:text-lg">From complete STEM laboratories to classroom-based learning solutions, bring practical technology education into everyday learning.</p>
            <div className="mt-7 flex flex-wrap gap-3"><button onClick={scrollToProposal} className="school-accent-bg inline-flex items-center gap-2 rounded-xl px-5 py-3 font-display text-sm font-bold shadow-md transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">Request a School Proposal <ArrowRight aria-hidden="true" className="size-4" /></button><button onClick={() => document.getElementById('school-solutions')?.scrollIntoView({ behavior: 'smooth' })} className="inline-flex items-center rounded-xl border border-secondary/50 px-5 py-3 font-display text-sm font-bold text-on-surface transition-colors hover:bg-surface-container-low">Explore Solutions</button></div>
            <div className="mt-8 grid max-w-xl grid-cols-3 divide-x divide-outline-variant/70">
              {[{ icon: School, label: <>Complete<br />School Solutions</> }, { icon: Layers3, label: <>Practical<br />Learning</> }, { icon: Users, label: <>Teacher<br />Training</> }].map(({ icon: Icon, label }, index) => <div key={index} className="flex items-center gap-2 px-3 first:pl-0"><Icon aria-hidden="true" className="school-accent-text size-7 shrink-0" strokeWidth={1.7} /><span className="font-display text-xs font-bold leading-tight text-on-surface sm:text-sm">{label}</span></div>)}
            </div>
          </div>
          <div className="relative"><div aria-hidden="true" className="school-accent-bg absolute -inset-2 rotate-1 rounded-[2rem] opacity-15" /><img src="/assets/aistudio/Image_1_360de192.jpeg" alt="Students building a robot together in a school STEM lab" className="relative h-72 w-full rounded-[1.75rem] border-4 border-white object-cover shadow-xl sm:h-[25rem] lg:h-[21rem] xl:h-[22rem]" /></div>
        </div>
      </section>

      <section className="border-b border-surface-container bg-surface-container-low py-8 sm:py-10">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr]">
          <img src="/assets/aistudio/Image_6_f94c54b2.jpeg" alt="A student working on a technology project in a school lab" className="h-56 w-full rounded-3xl border border-white object-cover shadow-md sm:h-60" />
          <div><p className="school-accent-outline school-accent-text inline-flex rounded-full border bg-white/70 px-3 py-1 font-display text-xs font-bold">Our Approach</p><h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-on-surface sm:text-3xl">A complete technology learning ecosystem for your institution.</h2><p className="mt-3 max-w-2xl text-sm leading-relaxed text-on-surface-variant sm:text-base">Schools need more than equipment. We connect infrastructure, curriculum, educators and student innovation in one practical learning approach.</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-3">{[{ title: 'Infrastructure', detail: 'Modern labs and tools', icon: Settings }, { title: 'Learning', detail: 'Structured curriculum', icon: BookOpen }, { title: 'Innovation', detail: 'Real-world projects', icon: Rocket }].map(({ title, detail, icon: Icon }) => <div key={title} className="flex items-center gap-2 rounded-xl border border-surface-container bg-surface p-3 shadow-sm"><Icon aria-hidden="true" className="school-accent-text size-7 shrink-0" strokeWidth={1.8} /><span><strong className="block font-display text-xs font-bold text-on-surface">{title}</strong><small className="text-[11px] text-on-surface-variant">{detail}</small></span></div>)}</div>
          </div>
        </div>
      </section>

      <section id="school-solutions" className="school-solutions bg-surface py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6"><p className="school-accent-outline school-accent-text inline-flex rounded-full border px-3 py-1.5 font-display text-xs font-bold">Our School Solutions</p><h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-on-surface sm:text-3xl">Everything your school needs to build future innovators.</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{schoolSolutions.map(({ title, description, image, alt, icon: Icon, target }) => <article key={title} className="group overflow-hidden rounded-2xl border border-surface-container bg-surface-container-lowest shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"><div className="relative"><img src={image} alt={alt} className="h-32 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" /><span className="absolute -bottom-4 left-4 flex size-10 items-center justify-center rounded-full border-4 border-white bg-white shadow-sm"><Icon aria-hidden="true" className="school-accent-text size-5" /></span></div><div className="p-4 pt-6"><h3 className="font-display text-base font-extrabold leading-tight text-on-surface">{title}</h3><p className="mt-1.5 min-h-10 text-xs leading-relaxed text-on-surface-variant">{description}</p><button onClick={() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })} className="school-accent-text mt-2 inline-flex items-center gap-1 text-xs font-bold hover:underline">Explore Solution <ArrowRight aria-hidden="true" className="size-3.5" /></button></div></article>)}</div>
        </div>
      </section>

      <section id="lab-setup" className="school-solutions relative scroll-mt-20 overflow-hidden border-b border-surface-container bg-surface-container-low py-16 sm:py-20 lg:py-24">
        <span aria-hidden="true" className="school-solution-dot-mesh absolute right-6 top-8 hidden size-16 lg:block" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="relative mx-auto max-w-3xl text-center">
            <p className="school-accent-outline school-accent-text inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-display text-xs font-bold uppercase tracking-widest"><School aria-hidden="true" className="size-4" /> Find your fit</p>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-on-surface sm:text-4xl lg:text-5xl">Choose your <span className="school-accent-text">lab setup.</span></h2>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-on-surface-variant">Explore five lab setups designed for different learning stages and institutions. We can help you choose the right fit.</p>
          </div>
          <div className="relative mt-12 grid gap-5 lg:grid-cols-2 lg:gap-6">
            {setups.map((setup, index) => (
              <article key={setup.name} className="group flex flex-col overflow-hidden rounded-3xl border border-surface-container bg-surface-container-lowest shadow-sm transition-shadow duration-200 hover:shadow-md lg:last:col-span-2 lg:last:mx-auto lg:last:w-[calc(50%-0.75rem)]">
                <div className="flex items-start gap-4 border-b border-surface-container p-6 sm:p-8">
                  <span className="school-accent-text flex size-14 shrink-0 items-center justify-center rounded-2xl bg-surface-container-low"><setup.icon aria-hidden="true" className="size-7" strokeWidth={1.75} /></span>
                  <div className="min-w-0 flex-1"><p className="font-display text-xs font-bold uppercase tracking-widest text-on-surface-variant">Lab 0{index + 1}</p><h3 className="mt-1 font-display text-xl font-extrabold tracking-tight text-on-surface sm:text-2xl">{setup.name}</h3><div className="mt-3 flex flex-wrap gap-2"><span className="rounded-full bg-surface-container-low px-3 py-1 text-xs font-semibold text-on-surface-variant">{setup.audience}</span><span className="rounded-full bg-surface-container-low px-3 py-1 text-xs font-semibold text-secondary">Grades: {setup.grades}</span></div></div>
                </div>
                <div className="grid flex-1 gap-6 p-6 sm:grid-cols-2 sm:gap-8 sm:p-8">
                  <div><h4 className="font-display text-xs font-bold uppercase tracking-wider text-on-surface">Core skills</h4><ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-on-surface-variant">{setup.skills.map((skill) => <li key={skill} className="flex gap-2"><span aria-hidden="true" className="school-accent-text">•</span>{skill}</li>)}</ul></div>
                  <div><h4 className="font-display text-xs font-bold uppercase tracking-wider text-on-surface">Deliverables</h4><ul className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-on-surface-variant">{setup.deliverables.map((item) => <li key={item} className="flex items-start gap-2"><CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-secondary" />{item}</li>)}</ul></div>
                </div>
                <div className="border-t border-surface-container px-6 py-5 sm:px-8"><button onClick={() => chooseSetup(setup.name)} className="school-accent-bg inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 font-display text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">Enquire about {setup.name} <ArrowRight aria-hidden="true" className="size-4" /></button></div>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center gap-3 text-center"><p className="text-sm text-on-surface-variant">Not sure which lab is right for your school?</p><button onClick={() => { setLabPreference('Help me choose'); scrollToProposal(); }} className="inline-flex items-center gap-2 font-display text-sm font-bold text-secondary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">Help me choose <ArrowRight aria-hidden="true" className="size-4" /></button></div>
        </div>
      </section>

      <section className="school-solutions relative overflow-hidden bg-[#21143d] py-10 text-white sm:py-12">
        <span aria-hidden="true" className="absolute -right-10 top-0 h-full w-2/3 bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.36),transparent_65%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6"><p className="inline-flex rounded-full bg-white/15 px-3 py-1 font-display text-xs font-bold">Learning Domains</p><h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">Technologies shaping tomorrow.</h2><div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">{learningDomains.map(({ label, icon: Icon }) => <div key={label} className="flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-xl border border-white/50 bg-white/5 p-3 text-center"><Icon aria-hidden="true" className="size-6" /><span className="text-[11px] font-semibold leading-tight">{label}</span></div>)}</div></div>
      </section>

      <section id="learning" className="border-b border-surface-container bg-gradient-to-r from-surface-container-low to-surface py-10 sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="school-accent-outline school-accent-text inline-flex rounded-full border px-3 py-1 font-display text-xs font-bold">Grade-wise Learning Pathway</p><h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-on-surface sm:text-3xl">A progressive learning journey — Grades 4 to 12.</h2><p className="mt-2 text-sm leading-relaxed text-on-surface-variant">A structured, hands-on path that builds skills from foundational concepts to advanced innovation.</p></div><div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">{gradePathway.map(({ grades, subject, icon: Icon }, index) => <article key={grades} className="relative flex min-h-32 flex-col items-center justify-center rounded-2xl border border-surface-container bg-white/75 p-4 text-center shadow-sm"><Icon aria-hidden="true" className="school-accent-text size-7" /><h3 className="mt-2 font-display text-sm font-extrabold text-secondary">{grades}</h3><p className="mt-1 text-xs leading-snug text-on-surface-variant">{subject}</p>{index < gradePathway.length - 1 && <ArrowRight aria-hidden="true" className="school-accent-text absolute -right-3 top-1/2 z-10 hidden size-5 -translate-y-1/2 xl:block" />}</article>)}</div></div>
        <div className="mx-auto mt-7 max-w-7xl px-4 sm:px-6"><details className="rounded-xl border border-surface-container bg-surface p-4"><summary className="cursor-pointer font-display text-sm font-bold text-on-surface">Curriculum and policy alignment</summary><p className="mt-2 text-sm leading-relaxed text-on-surface-variant">Learning activities can be aligned with NEP 2020 experiential learning principles and relevant CBSE, ICSE and Atal Tinkering Lab goals. We confirm the requirements that apply to your school while planning.</p></details></div>
      </section>

      <section id="support" className="border-y border-surface-container bg-surface-container-low py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6"><div className="grid gap-2 sm:grid-cols-[0.7fr_1.3fr] sm:items-end"><div><p className="school-accent-outline school-accent-text inline-flex rounded-full border px-3 py-1 font-display text-xs font-bold">Our Process</p><h2 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-on-surface sm:text-3xl">From your vision to a fully functional learning environment.</h2></div><p className="text-sm leading-relaxed text-on-surface-variant">A guided path from understanding your needs to supporting teachers and students after setup.</p></div><div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{implementationSteps.map(({ title, description, icon: Icon }, index) => <article key={title} className="relative flex gap-3 rounded-xl border border-surface-container bg-surface p-4"><span className="school-accent-bg flex size-8 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold">{index + 1}</span><div><Icon aria-hidden="true" className="school-accent-text size-5" /><h3 className="mt-1 font-display text-sm font-extrabold text-on-surface">{title}</h3><p className="mt-1 text-xs leading-relaxed text-on-surface-variant">{description}</p></div></article>)}</div><div className="mt-5 rounded-xl border border-surface-container bg-surface p-4"><h3 className="font-display text-sm font-bold text-on-surface">What students learn</h3><div className="mt-3 grid gap-3 sm:grid-cols-3">{learningStages.map((stage) => <div key={stage.title}><p className="font-display text-xs font-bold text-secondary">{stage.title}</p><p className="mt-1 text-xs leading-relaxed text-on-surface-variant">{stage.description}</p></div>)}</div></div></div>
      </section>

      <section id="proposal-form" className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="rounded-3xl border border-surface-container bg-surface-container-low p-6 shadow-sm sm:p-10">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-on-surface">Request a Proposal</h2>
            <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">Tell us a little about your school and the setup you are considering.</p>
            <form onSubmit={requestProposal} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="school-name" label="School name"><input id="school-name" name="schoolName" required className={inputClass} placeholder="Your school" /></Field>
                <Field id="city" label="City"><input id="city" name="city" required className={inputClass} placeholder="City" /></Field>
                <Field id="contact-name" label="Contact name"><input id="contact-name" name="contactName" required className={inputClass} placeholder="Your name" /></Field>
                <Field id="contact" label="Email or phone"><input id="contact" name="contact" required className={inputClass} placeholder="name@school.edu.in or phone" /></Field>
              </div>
              <Field id="lab-preference" label="Lab preference"><select id="lab-preference" name="labPreference" value={labPreference} onChange={(event) => setLabPreference(event.target.value)} className={inputClass}><option>Help me choose</option>{setups.map((setup) => <option key={setup.name}>{setup.name}</option>)}</select></Field>
              <Field id="requirements" label="Requirements (optional)"><textarea id="requirements" name="requirements" rows={4} className={inputClass} placeholder="Tell us about your space or teaching goals." /></Field>
              <p className="text-sm text-on-surface-variant">We will discuss board, student strength, and detailed procurement needs during follow-up.</p>
              {formMessage && <p role="status" className="rounded-xl border border-warning bg-warning-container p-4 text-sm text-on-warning">{formMessage}</p>}
              <button type="submit" className="inline-flex rounded-xl bg-primary px-6 py-3.5 font-display text-sm font-bold text-on-primary shadow-md transition-colors hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">Request a Proposal</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return <div className="flex flex-col gap-1.5"><label htmlFor={id} className="font-display text-sm font-bold text-on-surface">{label}</label>{children}</div>;
}
