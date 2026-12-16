import serviceReviews from "./service-reviews.json";

type Review = {
  heading: string;
  example: string;
  question: string;
  answer: string;
};

const reviews: Readonly<Partial<Record<string, Review>>> = serviceReviews;

export function ServiceReviewExample({ slug }: { slug: string }) {
  const review = reviews[slug];
  if (!review) return null;

  return (
    <>
      <h3 data-service-review="">{review.heading}</h3>
      <p>{review.example}</p>
    </>
  );
}

export function ServiceReviewQuestion({ slug }: { slug: string }) {
  const review = reviews[slug];
  if (!review) return null;

  return (
    <details data-service-review-faq="">
      <summary>{review.question}</summary>
      <p>{review.answer}</p>
    </details>
  );
}
