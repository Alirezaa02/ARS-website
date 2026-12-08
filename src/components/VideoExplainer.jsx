import { Reveal } from "../lib/motion";
import { useJsonLd } from "../lib/seo";

const SITE = "https://www.arswebservices.com";

export default function VideoExplainer() {
  useJsonLd("home-video-schema", {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "ARS – AI call answering for Australian small businesses",
    description:
      "A 90-second look at how ARS answers your calls 24/7, qualifies each enquiry and books the job in for you.",
    thumbnailUrl: `${SITE}/videos/ars-explainer-poster.jpg`,
    contentUrl: `${SITE}/videos/ars-explainer.mp4`,
    uploadDate: "2026-12-09",
    duration: "PT1M25S",
  });

  return (
    <section id="how-it-works" className="section">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">See it in action</span>
        <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
          See how ARS works
        </h2>
        <p className="mt-4 text-slate-400">
          A 90-second look at how ARS answers your calls 24/7, qualifies each enquiry and books
          the job in for you.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mx-auto mt-12 max-w-[960px]">
        <div className="glass aspect-video overflow-hidden rounded-2xl shadow-card">
          <video
            controls
            playsInline
            preload="metadata"
            poster="/videos/ars-explainer-poster.jpg"
            aria-label="ARS explainer video: how ARS answers calls, qualifies enquiries, and books jobs automatically"
            className="h-full w-full rounded-2xl"
          >
            <source src="/videos/ars-explainer.mp4" type="video/mp4" />
          </video>
        </div>
      </Reveal>
    </section>
  );
}
