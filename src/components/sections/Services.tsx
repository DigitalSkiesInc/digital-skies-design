import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const services = [
  {
    title: 'Mobile applications',
    description: 'Apps your customers use every day, or your team relies on in the field.',
    points: ['Customer-facing apps', 'Internal business apps', 'One codebase for Android and iOS where it makes sense'],
    stack: 'Native Android · Kotlin & Compose Multiplatform · React Native',
  },
  {
    title: 'Websites & web apps',
    description: 'A clear front door for your business, or a full product people can use in a browser.',
    points: ['Marketing and commerce websites', 'Customer portals and dashboards', 'Accessible, responsive interfaces'],
    stack: 'React · TypeScript · Vite · Modern browser APIs',
  },
  {
    title: 'Backends & integrations',
    description: 'Reliable foundations that connect your product, data, and existing tools.',
    points: ['APIs and data models', 'Connections between business systems', 'Secure access and dependable operations'],
    stack: 'PostgreSQL · REST APIs · Cloud services · Webhooks',
  },
  {
    title: 'Business automation',
    description: 'Make repetitive work move on its own, while people handle the exceptions.',
    points: ['Approval and hand-off workflows', 'Notifications and scheduled tasks', 'Clear visibility into what happened'],
    stack: 'Workflow tools · APIs · Event-driven integrations',
  },
  {
    title: 'Custom business systems',
    description: 'Purpose-built tools for the work that generic software never quite fits.',
    points: ['Operations and inventory tools', 'Role-based team workspaces', 'Reports shaped around your process'],
    stack: 'React · TypeScript · PostgreSQL · Cloud functions',
  },
  {
    title: 'Practical AI',
    description: 'Useful AI where it saves time or improves a decision — with people in control.',
    points: ['Support and knowledge assistants', 'Document and message workflows', 'Human review for important decisions'],
    stack: 'Language models · Retrieval · Workflow orchestration',
  },
];

const scenarios = [
  ['Your team spends hours a week on the same admin tasks.', 'Automate the repetitive steps so people only handle the exceptions.'],
  ['Your systems don’t talk to each other, so data gets copied by hand.', 'Integrations that move information between tools automatically.'],
  ['Customers ask the same questions all day.', 'An AI-assisted support flow that answers routine enquiries and hands over the rest.'],
  ['Your customers expect to do business with you online — and they can’t yet.', 'A website, customer portal or mobile app built around how they buy from you.'],
  ['You have an idea for a product, but nothing working yet.', 'A focused first version you can put in front of real users.'],
  ['Operations run on spreadsheets that have outgrown themselves.', 'An internal tool or management platform shaped around your process.'],
];

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex] ?? services[0];

  return (
    <>
      <section id="services" aria-labelledby="services-title" className="scroll-mt-16 border-y border-border bg-muted/50 py-16 sm:py-20 lg:py-24">
        <div className="container-wide">
          <div className="mb-10 grid gap-5 md:grid-cols-2 md:items-end md:gap-10">
            <h2 id="services-title" className="font-display text-4xl font-bold sm:text-5xl">What we build</h2>
            <p className="max-w-xl leading-7 text-muted-foreground md:justify-self-end">
              Six kinds of work, often combined in one project — a mobile app needs a backend, an automation needs integrations. Choose one to see what it covers.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
            <div className="border-t border-foreground">
              {services.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <Button
                    key={service.title}
                    type="button"
                    variant="ghost"
                    aria-pressed={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`h-auto min-h-12 w-full justify-between rounded-none border-b border-border px-0 py-3 text-left font-display text-lg font-semibold transition-colors sm:min-h-14 sm:text-xl ${isActive ? 'text-primary' : 'text-foreground hover:text-primary'}`}
                  >
                    <span>{service.title}</span>
                    <ArrowRight aria-hidden="true" className="ml-4 h-4 w-4 shrink-0" />
                  </Button>
                );
              })}
            </div>

            <div id="service-details" aria-live="polite" className="self-start border-t-2 border-primary bg-background px-5 py-5 sm:px-7 sm:py-6">
              <h3 className="max-w-lg font-semibold leading-6">{activeService.description}</h3>
              <ul className="mt-4 space-y-2 text-sm leading-5 text-muted-foreground">
                {activeService.points.map((point) => (
                  <li key={point} className="flex gap-3"><span aria-hidden="true" className="text-foreground">—</span><span>{point}</span></li>
                ))}
              </ul>
              <p className="micro-label mt-5 border-t border-border pt-4 text-muted-foreground">{activeService.stack}</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="needs-title" className="border-b border-border py-16 sm:py-20 lg:py-24">
        <div className="container-wide">
          <div className="mb-10 grid gap-5 md:grid-cols-2 md:items-end md:gap-10">
            <h2 id="needs-title" className="max-w-lg font-display text-4xl font-bold leading-[1.05] sm:text-5xl">Not sure what you need? Start with what’s in the way.</h2>
            <p className="max-w-xl leading-7 text-muted-foreground md:justify-self-end">
              Most projects begin as a problem, not a specification. If one of these sounds familiar, there’s probably software that can help.
            </p>
          </div>

          <div className="grid grid-cols-[1.15fr_.85fr] border-y border-foreground py-3 font-mono text-[10px] uppercase text-muted-foreground sm:text-xs">
            <span>If this sounds familiar</span>
            <span>What could help</span>
          </div>
          {scenarios.map(([problem, solution]) => (
            <div key={problem} className="grid gap-2 border-b border-border py-4 sm:gap-6 md:grid-cols-[1.15fr_.85fr] md:py-5">
              <h3 className="font-display text-base font-semibold leading-6 sm:text-lg">{problem}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{solution}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}