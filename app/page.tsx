import Header from "@/component/header";
import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans max-w-7xl mx-auto">
      <Header />
      <main className="flex flex-col row-start-2 items-center sm:items-start px-4 sm:p-0">
        <section className="hero" aria-label="Hero">
          <div className="hero-left py-4 sm:py-10">
            <h1 className="headline">
              We build brands and our own creative culture.
            </h1>
            <p className="sub">
              newchaptermedia runs digital marketing campaigns for
              forward-thinking brands (clients include <strong>Dub</strong>)
              while publishing original content and digital products on Medium
              and our storefront.
            </p>

            <div className="cta">
              <a className="btn primary" href="mailto://info@newchapter.media">
                Work with us
              </a>
              <a className="btn" href="https://medium.com/the-new-chapter">
                Read our Medium
              </a>
            </div>
          </div>

          <aside className="hero-right sm:py-10" aria-hidden="true">
            <div className="card mb-6">
              <h3 className="font-semibold text-md">What we do</h3>
              <p className="muted">
                Digital marketing, content strategy, paid social, growth
                campaigns, and digital products for creators & entrepreneurs.
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-md">Trusted by</h3>
              <p className="muted">
                Worked with brands like <strong>Dub</strong> on audience growth,
                creative ads, and content funnels.
              </p>
            </div>
          </aside>
        </section>

        {/*  */}
        <section id="work" aria-labelledby="services-heading" className="py-10">
          <h2 id="services-heading" className="mt-8 font-bold text-3xl">
            Services & Products
          </h2>
          <p className="mt-6 muted">
            We sell both services (agency engagements) and digital products
            (templates, playbooks and courses)
          </p>

          <div className="grid">
            <div className="card">
              <h3 className="font-semibold text-md">Digital Marketing</h3>
              <p className="muted">
                Full-funnel campaigns, paid social ads, creative production, and
                analytics for brands and startups.
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-md">Content & Media</h3>
              <p className="muted">
                Original essays, case studies, and guides published on Medium
                and promoted across channels.
              </p>
            </div>

            <div className="card">
              <h3 className="font-semibold text-md">Digital Products</h3>
              <p className="muted">
                Toolkits, templates, and guides (digital downloads purchasable
                via our storefront).
              </p>
            </div>
          </div>
        </section>

        {/*  */}
        <section
          id="portfolio"
          aria-labelledby="portfolio-heading"
          className="w-full py-10"
        >
          <h2 id="portfolio-heading " className="my-2 font-bold text-2xl">
            <strong>Selected Work</strong>
          </h2>
          <p className="muted">
            Growth campaign & creative direction for
            <strong> Dub</strong>.
          </p>
          <div className="mt-6">
            <div>
              <strong>Dub — acquisition campaign</strong>
              <br />
              <span className="muted">  Currently, we are partnering with Dub to create engaging content that drives traffic to their platform, earning revenue through the partnership.</span>
            </div>
          </div>
        </section>
        {/*  */}
        <section
          id="medium"
          aria-labelledby="medium-heading"
          className="w-full py-10"
        >
          <h2 id="medium-heading" className="mt-8 font-bold text-2xl">
            We publish on Medium
          </h2>
          <p className="muted mb-10">
            We write long-form content on creativity, marketing, and hustle
            culture.
          </p>

          <div className="channels">
            <a
              className="chip"
              href="https://medium.com/the-new-chapter"
              target="_blank"
              rel="noopener"
            >
              Medium
            </a>
          </div>
        </section>
      </main>
      <footer className="text-center">
        <div>
          © <strong>newchaptermedia</strong> — creative brand & digital
          marketing
        </div>

        <div className="text-right mx-auto sm:mx-0">
          <a href="mailto://info@newchapter.media">
            <span className="muted">info@newchapter.media</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
