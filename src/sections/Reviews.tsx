import { FaRegStar, FaStar } from "react-icons/fa6";
import Container from "../components/Container";
import SectionHeading from "../components/SectionHeading";
import { reviews, SHOW_REVIEWS } from "../content/en";

/** PRD 4.6: real, consented reviews only. Section is hidden while SHOW_REVIEWS is false. */
export default function Reviews() {
  if (!SHOW_REVIEWS) return null;

  return (
    <section id="reviews" className="scroll-mt-[72px]">
      <Container className="flex flex-col gap-8">
        <SectionHeading>{reviews.heading}</SectionHeading>
        <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {reviews.items.map((review) => (
            <li key={review.id} className="rounded-lg border border-line bg-surface p-6">
              <div className="flex items-center gap-4">
                {review.avatar && (
                  <img
                    src={review.avatar}
                    width={48}
                    height={48}
                    alt=""
                    loading="lazy"
                    className="size-12 rounded-full object-cover"
                  />
                )}
                <div className="flex flex-col gap-1">
                  <p className="text-[16px] leading-[1.3] text-text">{review.author}</p>
                  <p
                    className="flex gap-0.5 text-accent"
                    role="img"
                    aria-label={`Rated ${review.rating} out of 5`}
                  >
                    {[1, 2, 3, 4, 5].map((i) =>
                      i <= review.rating ? (
                        <FaStar key={i} aria-hidden="true" className="size-4" />
                      ) : (
                        <FaRegStar key={i} aria-hidden="true" className="size-4" />
                      ),
                    )}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-left text-[16px] leading-[1.55] text-text-muted">{review.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
