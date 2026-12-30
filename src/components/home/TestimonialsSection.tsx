import Image from "next/image";
import { ArrowUpRight, MessageSquareQuote, Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { googleReviewsSummary, testimonials } from "@/data/testimonials";

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const fraction = rating - full;

  return (
    <div
      className="testi-stars"
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className="star-wrap">
          <Star aria-hidden="true" className="ico" style={{ color: "#ded7c8" }} />
          {star <= full ? (
            <Star aria-hidden="true" className="ico absolute inset-0" />
          ) : star === full + 1 && fraction >= 0.25 ? (
            <span
              className="absolute top-0 left-0 h-full overflow-hidden"
              style={{ width: `${Math.round(fraction * 100)}%` }}
            >
              <Star aria-hidden="true" className="ico" />
            </span>
          ) : null}
        </span>
      ))}
      <span className="rating-num">{rating.toFixed(1)}</span>
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <figure className="testi-card">
      <Stars rating={testimonial.rating} />
      <blockquote className="testi-quote">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="testi-person">
        <span className="testi-av testi-av-photo">
          <Image
            src={testimonial.avatar}
            alt={`${testimonial.name} profile photo`}
            width={42}
            height={42}
            sizes="42px"
            loading="eager"
            unoptimized
          />
        </span>
        <div>
          <strong>{testimonial.name}</strong>
          <span>{testimonial.detail}</span>
        </div>
      </figcaption>
    </figure>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section-lean tone-paper">
      <div className="container-site">
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="eyebrow">
            <MessageSquareQuote className="ico" />
            Google reviews
          </p>
          <SectionHeading
            reveal={false}
            align="center"
            className="mt-0"
            title="Trusted by families across Delhi NCR"
            description="Real Google reviews from parents, students and tutors who have worked with RBM."
          />
          <a
            className="testi-proof"
            href={googleReviewsSummary.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Rated ${googleReviewsSummary.rating} out of 5 from ${googleReviewsSummary.countLabel} Google reviews. Read RBM Home Tuition & Tutors reviews on Google (opens in new tab)`}
          >
            <Stars rating={googleReviewsSummary.rating} />
            <span className="testi-proof-count">
              {googleReviewsSummary.countLabel} Google reviews
            </span>
            <ArrowUpRight className="ico testi-proof-arrow" aria-hidden="true" />
          </a>
        </div>

        <div className="testi-marquee mt-10" data-reveal="fade">
          <div className="testi-track">
            {[false, true].map((duplicate) => (
              <div
                key={duplicate ? "clone" : "original"}
                className="testi-group"
                aria-hidden={duplicate ? "true" : undefined}
              >
                {testimonials.map((testimonial) => (
                  <TestimonialCard
                    key={testimonial.name}
                    testimonial={testimonial}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
