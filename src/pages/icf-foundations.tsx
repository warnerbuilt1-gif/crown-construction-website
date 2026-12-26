import Head from 'next/head'
import Link from 'next/link'
import Image from 'next/image'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Seo from '../components/Seo'

const whyIcf = [
  {
    title: 'Insulated walls in one pour',
    text: 'The foam forms stay in place. The crew pours the concrete once, and the insulation stays on the wall.',
  },
  {
    title: 'Freeze-thaw winters',
    text: 'A solid concrete core holds up in Montana freeze-thaw cycles.',
  },
  {
    title: 'Lower heating costs',
    text: 'The wall is insulated, so less heat moves through it than through an uninsulated wall.',
  },
  {
    title: 'Sound dampening',
    text: 'Concrete and foam together reduce sound passing through the wall.',
  },
  {
    title: 'Fast install',
    text: 'The forms stack and stay, so the crew is not building and stripping wood forms for every wall.',
  },
]

const processSteps = [
  {
    title: 'Consultation',
    text: 'Neal looks at the plans, the site, and what the foundation has to do.',
  },
  {
    title: 'Plans and quote',
    text: 'You get a quote from the plans and the ground before the crew is scheduled.',
  },
  {
    title: 'Excavation and footings',
    text: 'The crew excavates the site and pours the footings for the walls.',
  },
  {
    title: 'ICF walls and pour',
    text: 'The crew stacks the insulated forms, ties the steel, and pours the concrete.',
  },
  {
    title: 'Inspection and backfill',
    text: 'The inspector checks the wall, then the crew backfills the excavation.',
  },
]

const photos = [
  {
    src: '/portfolio/foundation-layout-aerial.webp',
    alt: 'Aerial view of a formed foundation layout on a graded lot',
    caption: 'Formed foundation layout on a graded lot.',
  },
  {
    src: '/portfolio/foundation-wall-overview.webp',
    alt: 'Foundation wall overview on a mountain property',
    caption: 'Foundation wall progress on a mountain build.',
  },
  {
    src: '/portfolio/footing-layout.webp',
    alt: 'Long footing run with rebar and forms',
    caption: 'Long footing runs with rebar and forms.',
  },
  {
    src: '/portfolio/waterproofing-detail.webp',
    alt: 'Waterproofing detail against a foundation wall',
    caption: 'Waterproofing and drainage at the foundation wall.',
  },
]

const icfSpecs = ''

const faqs = [
  {
    question: 'What is ICF?',
    answer:
      'ICF means insulated concrete form. The forms are foam blocks or panels that lock together and stay in the wall. The crew puts rebar in the cavity, then pours the concrete once. The foam is both the form and the insulation.',
  },
  {
    question: 'How does ICF cost compare to poured walls?',
    answer:
      'ICF is poured concrete with insulation left in the wall. Conventional poured walls need insulation added later. The price difference depends on wall height, footprint, steel, and access. Neal quotes both from your plans and a site walk.',
  },
  {
    question: 'How long does an ICF foundation take?',
    answer:
      'After excavation, the crew stacks the forms, ties the steel, and pours the wall in one placement. Inspection and backfill depend on weather and the inspector\'s schedule. Neal includes a timeline in the quote.',
  },
  {
    question: 'Do you work with my builder?',
    answer:
      'Yes. Crown Construction builds ICF foundations for builders, and for commercial and public projects in Anaconda, Butte, and Southwest Montana. Send the plans through the quote page and Neal will price the foundation.',
  },
]

function faqText(item: { answer: string; note?: string }) {
  return item.note ? `${item.answer} ${item.note}` : item.answer
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faqText(item),
    },
  })),
}

export default function IcfFoundations() {
  return (
    <>
      <Seo
        title="ICF foundations in Montana | Crown Construction"
        description="Crown Construction builds ICF foundations for builders, commercial jobs, and public jobs in Anaconda, Butte, and Southwest Montana."
        path="/icf-foundations/"
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <p className="services-eyebrow">Crown Construction</p>
        <h1 className="text-4xl font-semibold uppercase tracking-[0.04em]">ICF foundations in Montana</h1>
        <p className="mt-4 max-w-3xl text-lg">
          Crown Construction builds ICF foundations for builders, commercial jobs, and public jobs in Anaconda, Butte, and Southwest Montana. ICF means insulated concrete form.
        </p>

        <section className="mt-12" aria-labelledby="why-icf-heading">
          <h2 id="why-icf-heading" className="text-3xl font-semibold uppercase tracking-[0.06em]">Why ICF</h2>
          <div className="step-row mt-6">
            {whyIcf.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="what-we-build-heading">
          <h2 id="what-we-build-heading" className="text-3xl font-semibold uppercase tracking-[0.06em]">What we build</h2>
          <p className="mt-4 max-w-3xl">
            Basements, frost walls, stem walls, retaining walls, and large commercial foundations.
          </p>
          <p className="mt-3 max-w-3xl">Other projects are by request.</p>
          {icfSpecs ? <p className="mt-3 max-w-3xl">{icfSpecs}</p> : null}
        </section>

        <section className="mt-12" aria-labelledby="process-heading">
          <h2 id="process-heading" className="text-3xl font-semibold uppercase tracking-[0.06em]">Our process</h2>
          <div className="step-row mt-6">
            {processSteps.map((step, index) => (
              <article key={step.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="portfolio-grid-wrap mt-12" aria-labelledby="photos-heading">
          <h2 id="photos-heading" className="text-3xl font-semibold uppercase tracking-[0.06em]">From the portfolio</h2>
          <p className="mt-4 max-w-3xl">Foundation photos from Crown Construction jobs.</p>
          <div className="portfolio-grid mt-6">
            {photos.map((photo) => (
              <figure key={photo.src} className="portfolio-grid-card">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={1600}
                  height={1200}
                  sizes="(max-width: 900px) 100vw, 25vw"
                  loading="lazy"
                  className="portfolio-grid-image"
                />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-3xl font-semibold uppercase tracking-[0.06em]">Questions</h2>
          <div className="mt-6 grid gap-4">
            {faqs.map((item) => (
              <article key={item.question} className="rounded-[1.1rem] border border-white/[0.06] bg-[#18181b] px-5 py-5">
                <h3 className="text-2xl">{item.question}</h3>
                <p className="mt-2 text-stone-300">{faqText(item)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <Link href="/contact/#quote-form" className="inline-flex min-h-12 items-center rounded-full bg-wood px-6 py-3 font-semibold text-[#120f0d]">
            Get a Quote
          </Link>
        </section>
      </main>
      <Footer />
    </>
  )
}
