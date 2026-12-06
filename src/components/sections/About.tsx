const principles = [
  ['Solve the actual problem', 'Technology is the means. We’ll suggest the simplest thing that works, even if it’s less to build.'],
  ['Built around how you work', 'Software should fit your processes and people, so we spend time understanding both.'],
  ['One team, many kinds of software', 'Apps, websites, backends and automation under one roof, so the pieces fit together.'],
  ['Well made, then looked after', 'Tested, documented and supported after launch — not handed over and forgotten.'],
];

export const About = () => (
  <section id="about" aria-labelledby="about-title" className="scroll-mt-16 border-b border-border py-16 sm:py-20 lg:py-24">
    <div className="container-wide grid gap-10 lg:grid-cols-2 lg:gap-20">
      <div>
        <p className="micro-label mb-4 text-primary">About DigitalSkies</p>
        <h2 id="about-title" className="max-w-xl font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
          We’re a software studio that starts with the business, not the technology.
        </h2>
        <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
          We work with startups, small and medium-sized businesses, established organisations and founders — on mobile, web, backend, automation and AI. Whatever we build, it has to be useful the day it goes live.
        </p>
      </div>

      <div className="border-t border-foreground">
        {principles.map(([title, description]) => (
          <article key={title} className="border-b border-border py-4 sm:py-5">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
