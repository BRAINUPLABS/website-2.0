import React, { useEffect, useState } from 'react';
import { ArrowRight, Bot, CheckCircle2, Cpu, Rocket, School, Sparkles } from 'lucide-react';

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
      <section id="introduction" className="border-b border-surface-container bg-surface py-12 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-on-surface sm:text-5xl">Bring hands-on STEM learning to your school.</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-on-surface-variant">We help you set up your lab, introduce project-based learning, and train your teachers.</p>
            <button onClick={scrollToProposal} className="mt-7 inline-flex rounded-xl bg-primary px-6 py-3.5 font-display text-sm font-bold text-on-primary shadow-md transition-colors hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">Request a Proposal</button>
          </div>
          <img src="/assets/aistudio/Image_1_360de192.jpeg" alt="Students building a robot in a school STEM lab" className="h-72 w-full rounded-2xl object-cover shadow-lg sm:h-96" />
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

      <section id="learning" className="bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl"><h2 className="font-display text-3xl font-extrabold tracking-tight text-on-surface sm:text-4xl">What students learn</h2><p className="mt-3 text-base text-on-surface-variant">A progression from first builds to advanced projects.</p></div>
          <div className="mt-8 divide-y divide-surface-container rounded-2xl border border-surface-container bg-surface-container-lowest">
            {learningStages.map((stage) => <article key={stage.title} className="grid gap-3 p-5 sm:grid-cols-[13rem_1fr] sm:items-start"><h3 className="font-display text-base font-bold text-on-surface">{stage.title}</h3><div><p className="text-sm leading-relaxed text-on-surface-variant">{stage.description}</p><p className="mt-2 text-sm font-semibold text-secondary">{stage.example}</p></div></article>)}
          </div>
          <details className="mt-6 rounded-2xl border border-surface-container bg-surface-container-low p-5">
            <summary className="cursor-pointer font-display text-base font-bold text-on-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary">Curriculum and policy alignment</summary>
            <p className="mt-3 text-sm leading-relaxed text-on-surface-variant">Current materials reference NEP 2020 experiential learning, CBSE AI curriculum guidance, ICSE robotics standards, and Atal Tinkering Lab project goals. Confirm the requirements that apply to your school before finalising a plan.</p>
          </details>
        </div>
      </section>

      <section id="support" className="border-y border-surface-container bg-surface-container-low py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl"><h2 className="font-display text-3xl font-extrabold tracking-tight text-on-surface sm:text-4xl">Setup and ongoing support</h2><p className="mt-3 text-base text-on-surface-variant">A straightforward path from planning to regular classes.</p></div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-surface-container bg-surface-container-lowest p-6"><span className="font-display text-sm font-bold text-secondary">01</span><h3 className="mt-3 font-display text-lg font-bold text-on-surface">Plan your lab</h3><p className="mt-2 text-sm leading-relaxed text-on-surface-variant">Review your space, grade levels, and learning goals. Choose a setup or ask for help comparing options.</p></article>
            <article className="rounded-2xl border border-surface-container bg-surface-container-lowest p-6"><span className="font-display text-sm font-bold text-secondary">02</span><h3 className="mt-3 font-display text-lg font-bold text-on-surface">Install and train</h3><p className="mt-2 text-sm leading-relaxed text-on-surface-variant">Set up equipment and give teachers practical guidance for classroom sessions and hardware troubleshooting.</p></article>
            <article className="rounded-2xl border border-surface-container bg-surface-container-lowest p-6"><span className="font-display text-sm font-bold text-secondary">03</span><h3 className="mt-3 font-display text-lg font-bold text-on-surface">Run classes with support</h3><p className="mt-2 text-sm leading-relaxed text-on-surface-variant">Use lesson resources and ask about the optional resident STEM trainer for schools that need on-campus delivery support.</p></article>
          </div>
        </div>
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
