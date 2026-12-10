import { Link } from 'react-router-dom';
import { Breadcrumb, CtaBand, H2, PageShell } from './PageShell';
import { PORTRAIT, services, urls } from '@/content';
import { site } from '@/data/site';

const profiles = [
  ['LinkedIn', site.linkedin],
  ['GitHub', site.github],
  ['X (Twitter)', site.x],
  ['Instagram', site.instagram],
  ['Facebook', site.facebook],
  ['TikTok', site.tiktok],
];

const AboutPage = () => (
  <PageShell>
    <div className="wrap max-w-5xl pb-20">
      <Breadcrumb items={[{ name: 'Home', href: '/' }, { name: 'About Nishchal KC' }]} />

      <div className="grid gap-10 lg:grid-cols-5 lg:gap-14">
        <figure className="lg:col-span-2">
          <img
            src={PORTRAIT}
            alt="Nishchal KC"
            width={1100}
            height={1467}
            className="w-full rounded-2xl border border-foreground/10"
          />
          <figcaption className="mt-3 text-sm text-muted-foreground">
            Nishchal KC, blockchain engineer and full-stack developer from Nepal, in his graduation gown.
          </figcaption>
        </figure>

        <div className="lg:col-span-3">
          <p className="eyebrow text-accent">About me</p>
          <h1 className="mt-4 text-4xl leading-[1.05] md:text-6xl">Nishchal KC</h1>
          <p className="mt-6 text-lg leading-relaxed md:text-xl">
            Nishchal KC is a blockchain engineer and full-stack developer from Nepal who also designs.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            I studied computer science at Sharda University in India, where blockchain and cybersecurity became my main
            focus. I have finished my degree and now work as a freelancer with clients in any country.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            I've built voting and examination systems on Ethereum, a phishing-detection tool, a campus marketplace, a print
            service for Nepal and websites for real businesses. Sometimes I'm the developer, sometimes the designer, often
            both, so one person owns the whole thing.
          </p>

          <H2>What I do</H2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={urls.service(s.slug)} className="font-semibold text-accent hover:underline">{s.name}</Link>
                <span className="block text-sm text-muted-foreground">{s.short}</span>
              </li>
            ))}
          </ul>

          <H2>Find me online</H2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {profiles.map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="me noopener noreferrer" className="inline-block rounded-full border border-foreground/15 px-5 py-2.5 text-sm hover:border-accent hover:text-accent">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CtaBand />
    </div>
  </PageShell>
);

export default AboutPage;
