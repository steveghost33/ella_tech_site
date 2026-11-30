import Button from "../../components/Button.jsx";
import PageSEO from "../../components/PageSEO.jsx";
import PageShell from "../../components/PageShell.jsx";
import { useScrollToHash } from "../../hooks/useScrollToHash.js";
import { SITE_URL } from "../../data/site.js";

const schema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website Design and Local SEO for Small Businesses",
  serviceType: "Website Design and Local SEO",
  description:
    "Ella Tech Solutions builds fast, mobile-friendly websites for small businesses and local service businesses, set up so customers nearby can find them on Google and call. Nonprofits get the same build, with donation and program sign-up flows. Offered on three flat-fee plans: Get Found, Get Called, and Own the Area.",
  provider: {
    "@type": "LocalBusiness",
    name: "Ella Tech Solutions",
    url: SITE_URL,
  },
  areaServed: ["Detroit, MI", "Michigan", "United States"],
  url: `${SITE_URL}/services/website-design`,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does a small business website cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Each plan has one flat build price and one flat monthly care plan, quoted in writing on a free 30-minute consultation. No hourly billing. Verified 501(c)(3) nonprofits can ask about mission-driven pricing.",
      },
    },
    {
      "@type": "Question",
      name: "Do you use website templates or build custom sites?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ella Tech Solutions does not use generic templates. Every site is built to fit the organization's specific audience, content structure, and workflow. Custom builds take longer than templates but perform significantly better for donor acquisition and lead generation.",
      },
    },
    {
      "@type": "Question",
      name: "Can we update the website ourselves after launch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every website project includes staff training so the client can update content, add pages, and manage the site without calling a developer. Sites are built on platforms the client can manage independently.",
      },
    },
    {
      "@type": "Question",
      name: "Does the website project include SEO?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Every plan includes on-page SEO: page titles, meta descriptions, heading structure, image alt text, and page speed optimization. Get Called and Own the Area add expanded local SEO and AEO so AI tools can recommend you.",
      },
    },
    {
      "@type": "Question",
      name: "What information do we need before starting a website project?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Before kickoff, clients should have a clear sense of their primary audience, the 3-5 main actions they want visitors to take, existing branding (logo, colors), and any must-have pages. Ella Tech Solutions provides a pre-project intake form to gather this information.",
      },
    },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
    { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/tech-solutions` },
    { "@type": "ListItem", position: 3, name: "Website Design and Local SEO", item: `${SITE_URL}/services/website-design` },
  ],
};

function WebsiteDesign() {
  useScrollToHash({ defaultToTop: true });

  return (
    <>
      <PageSEO
        title="Website Design &amp; Local SEO for Small Businesses | Ella Tech"
        description="Websites built to get local service businesses found on Google and called. Flat-fee plans, live within 2 weeks of content. Nonprofit sites too."
        canonical={`${SITE_URL}/services/website-design`}
        schema={[schema, faqSchema, breadcrumbSchema]}
      />

      <PageShell mainClassName="overflow-hidden pt-[148px] sm:pt-[200px] min-h-screen bg-s1">
        <section className="relative pt-16 pb-24 max-lg:pt-12 max-lg:pb-20 max-md:pt-10 max-md:pb-16 bg-s1 font-poppins text-p5">

          {/* Page Header */}
          <div className="container mb-16 max-w-3xl mx-auto">
            <h1 className="h2 text-p4 mb-6">Website Design and Local SEO for Small Businesses</h1>
            <p className="body-1 text-p5 mb-8">
              Ella Tech Solutions builds fast, mobile-friendly websites for small businesses and local service businesses, set up so customers nearby can find you on Google and call. Nonprofits get the same build, with donation and program sign-up flows.
            </p>
            <Button to="/#services" containerClassName="inline-block">
              See the three plans
            </Button>
          </div>

          {/* Who This Is For */}
          <div className="container mb-16 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-s3/40 bg-s2/50 p-8">
              <h2 className="h3 text-p4 mb-4">Who this is for</h2>
              <ul className="list-disc pl-5 space-y-3 body-1 text-p5">
                <li>Small businesses with DIY or outdated websites that do not bring in calls or leads.</li>
                <li>Local service businesses that do not show up when people nearby search for what they do.</li>
                <li>Businesses whose website is hard to update without calling a developer.</li>
                <li>Nonprofits whose site no longer matches their programs, or whose donation flow is broken or hard to use on a phone.</li>
              </ul>
            </div>
          </div>

          {/* What Is Included */}
          <div className="container mb-16 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-s3/40 bg-s2/50 p-8">
              <h2 className="h3 text-p4 mb-4">What is included</h2>
              <ul className="list-disc pl-5 space-y-3 body-1 text-p5">
                <li>Google Business Profile setup and a local SEO foundation on the Get Found, Get Called, and Own the Area plans.</li>
                <li>Discovery session to document audience, goals, content structure, and required functionality before any design work begins.</li>
                <li>Responsive design built to perform on mobile, tablet, and desktop without separate mobile builds.</li>
                <li>Donation form, lead capture, or program sign-up integration matched to the organization's existing payment processor or CRM tools.</li>
                <li>On-page SEO setup including page titles, meta descriptions, heading structure, and image alt text for every page.</li>
                <li>Staff training so the client can update content, add pages, and manage the site independently after launch.</li>
                <li>30 days of post-launch support to resolve issues, answer questions, and make minor adjustments.</li>
              </ul>
            </div>
          </div>

          {/* Engagement Length */}
          <div className="container mb-16 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-s3/40 bg-s2/50 p-8">
              <h2 className="h3 text-p4 mb-4">Typical engagement length</h2>
              <p className="body-1 text-p5">
                On a Get Found, Get Called, or Own the Area plan, your site and Google Business Profile go live within 2 weeks of you providing content, or you get a free month of monitoring. Larger custom builds, such as nonprofit sites with donation and program integrations, usually run 4 to 8 weeks.
              </p>
            </div>
          </div>

          {/* FAQ */}
          <div className="container mb-16 max-w-3xl mx-auto">
            <div className="rounded-2xl border border-s3/40 bg-s2/50 p-8">
              <h2 className="h3 text-p4 mb-6">Frequently asked questions</h2>
              <dl className="space-y-6">
                <div>
                  <dt className="h5 text-p4 mb-2">How much does a small business website cost?</dt>
                  <dd className="body-1 text-p5">Each plan has one flat build price and one flat monthly care plan, quoted in writing on a free 30-minute consultation. No hourly billing. Verified 501(c)(3) nonprofits can ask about mission-driven pricing.</dd>
                </div>
                <div>
                  <dt className="h5 text-p4 mb-2">Do you use website templates or build custom sites?</dt>
                  <dd className="body-1 text-p5">Ella Tech Solutions does not use generic templates. Every site is built to fit the organization's specific audience, content structure, and workflow. Custom builds take longer than templates but perform significantly better for donor acquisition and lead generation.</dd>
                </div>
                <div>
                  <dt className="h5 text-p4 mb-2">Can we update the website ourselves after launch?</dt>
                  <dd className="body-1 text-p5">Yes. Every website project includes staff training so the client can update content, add pages, and manage the site without calling a developer. Sites are built on platforms the client can manage independently.</dd>
                </div>
                <div>
                  <dt className="h5 text-p4 mb-2">Does the website project include SEO?</dt>
                  <dd className="body-1 text-p5">Every plan includes on-page SEO: page titles, meta descriptions, heading structure, image alt text, and page speed optimization. Get Called and Own the Area add expanded local SEO and AEO so AI tools can recommend you.</dd>
                </div>
                <div>
                  <dt className="h5 text-p4 mb-2">What information do we need before starting a website project?</dt>
                  <dd className="body-1 text-p5">Before kickoff, clients should have a clear sense of their primary audience, the 3 to 5 main actions they want visitors to take, existing branding (logo, colors), and any must-have pages. Ella Tech Solutions provides a pre-project intake form to gather this information.</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* CTA */}
          <div className="container text-center mb-32 max-w-3xl mx-auto">
            <Button href="https://cal.com/ella-tech-7ze7wk" containerClassName="inline-block mx-auto">
              Book a free consultation
            </Button>
          </div>

        </section>
      </PageShell>
    </>
  );
}

export default WebsiteDesign;
