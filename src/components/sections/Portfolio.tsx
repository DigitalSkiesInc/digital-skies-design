import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Phone } from '@/components/ui/phone';
import druppImage from '@/assets/drupp.jpg.asset.json';
import easternBlendsImage from '@/assets/eastern-blends.jpg.asset.json';
import ispSupportImage from '@/assets/isp-support.jpg.asset.json';
import poTraderImage from '@/assets/po-expert-trader.jpg.asset.json';
import shophubImage from '@/assets/shophub.jpg.asset.json';

const supportRecording = '/videos/support-automation.mp4';

const CaseLink = () => (
  <a href="#contact" className="mt-8 inline-flex items-center gap-2 border-b border-current py-1 text-sm font-semibold transition-colors hover:text-primary">
    Discuss a similar project <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
  </a>
);

export const Portfolio = () => {
  const [supportVideoReady, setSupportVideoReady] = useState(false);

  return (
    <section id="work" aria-labelledby="work-title" className="scroll-mt-16 border-t border-border py-16 sm:py-20 lg:py-24">
      <div className="container-wide">
        <header className="mb-12 flex flex-col gap-4 border-b border-foreground pb-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="work-title" className="font-display text-4xl font-bold sm:text-5xl">Selected work</h2>
          <p className="micro-label text-muted-foreground">Mobile · Web · AI · Commerce</p>
        </header>

        <article className="grid gap-8 border-b border-border pb-12 lg:grid-cols-[.78fr_1.22fr] lg:items-stretch lg:gap-12 lg:pb-16">
          <div className="flex flex-col items-start pt-2">
            <p className="micro-label mb-3 text-primary">Commerce mini app · World App</p>
            <h3 className="font-display text-3xl font-bold sm:text-4xl">ShopHub</h3>
            <p className="mt-4 max-w-md leading-7 text-muted-foreground">
              A marketplace inside World App where sellers list products and customers browse and pay in cryptocurrency.
            </p>
            <div className="mt-5 grid w-full grid-cols-[auto_1fr] gap-x-6 border-y border-border py-3 text-sm">
              <span className="micro-label text-muted-foreground">Includes</span>
              <span>Sign-in, listings, categories, checkout in crypto</span>
            </div>
            <CaseLink />
          </div>
          <div className="flex min-h-[360px] items-end justify-center gap-2 bg-muted px-3 py-6 sm:min-h-[520px] sm:gap-5 sm:px-4">
            <Phone
              src="/assets/shophub-home.png"
              alt="ShopHub home interface"
              loading="lazy"
              className="w-[26%] max-w-[180px] shadow-md"
            />
            <Phone
              src="/assets/shophub-fashion.png"
              alt="ShopHub fashion category interface"
              loading="lazy"
              className="w-[31%] max-w-[210px] shadow-md"
            />
            <Phone
              src="/assets/shophub-categories.png"
              alt="ShopHub categories interface"
              loading="lazy"
              className="w-[26%] max-w-[180px] shadow-md"
            />
          </div>
        </article>
      </div>

      <article className="mt-0 bg-secondary text-secondary-foreground">
        <div className="container-wide grid gap-10 py-14 sm:py-16 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-16 lg:py-20">
          <div className="flex min-h-[640px] flex-col items-center justify-center bg-muted p-6">
            <div className="w-full max-w-[250px]">
              <Phone
                className="w-full shadow-md"
                src="/assets/automated-support.jpg"
                alt="Support automation chat interface for an internet service provider"
                loading="lazy"
              >
                <div className="relative aspect-[57/128] overflow-hidden rounded-[21px] bg-black">
                  <img
                    src="/assets/automated-support.jpg"
                    alt="Support automation chat interface for an internet service provider"
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${supportVideoReady ? 'opacity-0' : 'opacity-100'}`}
                  />
                  <video
                    aria-label="Support automation screen recording"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/assets/automated-support.jpg"
                    onCanPlay={() => setSupportVideoReady(true)}
                    onError={() => setSupportVideoReady(false)}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${supportVideoReady ? 'opacity-100' : 'opacity-0'}`}
                  >
                    <source src="/assets/customer-support.mp4" type="video/mp4" />
                  </video>
                </div>
              </Phone>
              {!supportVideoReady && (
                <p className="pt-2 text-center font-mono text-[10px] uppercase text-muted-foreground">
                  Project preview
                </p>
              )}
            </div>
          </div>
          <div className="max-w-2xl">
            <p className="micro-label mb-3 text-primary">AI workflow · Internet service providers</p>
            <h3 className="font-display text-3xl font-bold sm:text-5xl">Support automation for ISPs</h3>
            <p className="mt-5 max-w-xl leading-7 text-secondary-foreground/75">
              Routine customer enquiries — outages, billing, router resets — answered and routed automatically, with people stepping in only where needed.
            </p>
            <div className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 border-y border-secondary-foreground/20 py-3 text-sm">
              <span className="micro-label text-secondary-foreground/60">Includes</span>
              <span>AI integration, workflow orchestration, hand-over to agents</span>
            </div>
            <CaseLink />
          </div>
        </div>
      </article>

      <div className="container-wide pt-14 sm:pt-16 lg:pt-20">
        <article className="border-b border-border pb-12 sm:pb-16">
          <div className="overflow-hidden bg-muted">
            <img src="/assets/eastern-blends.jpg" alt="Eastern Blends Ugandan specialty coffee website and product range" loading="lazy" className="aspect-[16/9] w-full object-cover" />
          </div>
          <div className="grid gap-5 pt-5 sm:grid-cols-[.8fr_1.2fr] sm:items-start">
            <div>
              <p className="micro-label mb-2 text-primary">Business website</p>
              <h3 className="font-display text-3xl font-bold sm:text-4xl">Eastern Blends</h3>
            </div>
            <div>
              <p className="leading-7 text-muted-foreground">A website for an importer bringing coffee from Uganda to new markets.</p>
              <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 border-y border-border py-3 text-sm">
                <span className="micro-label text-muted-foreground">Includes</span>
                <span>Brand presentation, product range, enquiry flow</span>
              </div>
              <CaseLink />
            </div>
          </div>
        </article>

        <div className="grid gap-10 pt-10 md:grid-cols-2 md:gap-8 lg:gap-12">
          <article>
            <div className="flex min-h-[360px] items-end justify-center gap-3 overflow-hidden bg-muted p-5 sm:min-h-[440px] sm:gap-5 lg:min-h-[460px]">
              <Phone
                src="/assets/drupp-home.png"
                alt="Drupp ride-hailing app with live route and booking details"
                loading="lazy"
                cut
                className="w-[42%] max-w-[205px] shadow-md"
              />
              <Phone
                src="/assets/drupp-book-a-bus.png"
                alt=""
                loading="lazy"
                cut
                className="w-[36%] max-w-[175px] shadow-md"
              />
            </div>
            <div className="pt-5">
              <p className="micro-label mb-2 text-primary">Ride-hailing app · Nigeria</p>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">Drupp</h3>
              <p className="mt-3 max-w-lg leading-7 text-muted-foreground">A ride-hailing app built for Drupp Ltd, connecting riders with nearby drivers.</p>
              <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 border-y border-border py-3 text-sm">
                <span className="micro-label text-muted-foreground">Includes</span>
                <span>Nearby drivers, rider–driver chat, live tracking, payments</span>
              </div>
              <CaseLink />
            </div>
          </article>

          <article>
            <div className="flex min-h-[360px] items-end justify-center gap-3 overflow-hidden bg-muted p-5 sm:min-h-[440px] sm:gap-5 lg:min-h-[460px]">
              <Phone
                src="/assets/po-expert-trader.jpg"
                alt="PO Expert Trader mobile forex analysis and trading interface"
                loading="lazy"
                cut
                className="w-[42%] max-w-[205px] shadow-md"
              />
              <Phone
                src="/assets/po-expert-trader-stats.png"
                alt=""
                loading="lazy"
                cut
                className="w-[36%] max-w-[175px] shadow-md"
              />
            </div>
            <div className="pt-5">
              <p className="micro-label mb-2 text-primary">Mobile product · Forex</p>
              <h3 className="font-display text-2xl font-bold sm:text-3xl">PO Expert Trader</h3>
              <p className="mt-3 max-w-lg leading-7 text-muted-foreground">A trading assistant that brings learning material and analysis tools together in one app.</p>
              <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 border-y border-border py-3 text-sm">
                <span className="micro-label text-muted-foreground">Includes</span>
                <span>Lessons, strategy analysis, market scan</span>
              </div>
              <CaseLink />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
