const stages = [
  {
    title: 'Understand',
    description: 'We learn how your business works today, where it gets stuck and what you want to change.',
    outcome: 'A shared picture of the problem',
  },
  {
    title: 'Define',
    description: 'We propose the right solution — sometimes smaller than expected — and agree scope, timeline and cost.',
    outcome: 'A clear scope and plan',
  },
  {
    title: 'Build',
    description: 'We design, develop and test in short cycles, showing you working software as it takes shape.',
    outcome: 'Regular demos you can try',
  },
  {
    title: 'Deliver',
    description: 'We deploy, help your team adopt it and stay on hand for support and improvements.',
    outcome: 'Software in use, not just shipped',
  },
];

export function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-title" className="scroll-mt-16 border-b border-border bg-muted/50 py-16 sm:py-20 lg:py-24">
      <div className="container-wide">
        <div className="mb-10 grid gap-5 md:grid-cols-2 md:items-end md:gap-10">
          <h2 id="approach-title" className="font-display text-4xl font-bold sm:text-5xl">How we work</h2>
          <p className="max-w-xl leading-7 text-muted-foreground md:justify-self-end">
            The same four stages whether it’s a two-week integration or a new product. You’ll know what happens next at every point.
          </p>
        </div>

        <div className="grid gap-8 border-t border-dashed border-primary pt-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {stages.map((stage, index) => (
            <article key={stage.title} className="relative">
              <span aria-hidden="true" className="absolute -top-[26px] left-0 h-3 w-3 border-2 border-primary bg-background" />
              <p className="micro-label mb-3 text-primary">Stage {index + 1}</p>
              <h3 className="font-display text-xl font-bold sm:text-2xl">{stage.title}</h3>
              <p className="mt-3 min-h-[78px] text-sm leading-6 text-muted-foreground">{stage.description}</p>
              <p className="mt-3 border-t border-border pt-3 text-sm">You get: {stage.outcome}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


