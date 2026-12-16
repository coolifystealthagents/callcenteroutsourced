import { ServiceDetail, type ServiceContent } from "../inner-pages";
import Image from 'next/image';
import Link from 'next/link';
import data from './confirmed-offerings.json';
import './confirmed-offerings.css';

type Offering = {
  title: string;
  group: string;
  workflow: string[];
  example: string;
  deliverable: string;
  owner: string;
  photo: string;
  alt: string;
  editorial?: {
    heading?: string;
    sections: { heading: string; paragraphs: string[] }[];
    questions: { question: string; answer: string }[];
  };
};

export const confirmedOfferings: Record<string, Offering> = data;
const groups = [
  [
    "inbound",
    "Intake and scheduling"
  ],
  [
    "shop",
    "Commerce and loyalty"
  ],
  [
    "ops",
    "Coverage and specialist queues"
  ],
  [
    "outbound",
    "Outbound programs"
  ]
];

export function ConfirmedDirectory() {
  return <section className="confirmed-directory cco-specialist" id="additional-services" aria-labelledby="additional-services-title">
    <header>
      <h2 id="additional-services-title">Browse by queue or campaign</h2>
      <nav aria-label="Specialist service categories">{groups.map(([id, title]) => <a key={id} href={`#specialist-${id}`}>{title}</a>)}</nav>
    </header>
    {groups.map(([id, title]) => <section className="confirmed-category" id={`specialist-${id}`} key={id} aria-labelledby={`specialist-${id}-title`}>
      <h3 id={`specialist-${id}-title`}>{title}</h3>
      <ul>{Object.entries(confirmedOfferings).filter(([, offering]) => offering.group === id).map(([slug, offering]) =>
        <li key={slug}><Link className="confirmed-card" href={`/services/${slug}`}>
          <span className="confirmed-card-photo"><Image src={offering.photo} alt="" fill sizes="(max-width: 700px) 90vw, 27vw" /></span>
          <span><strong>{offering.title}</strong><span>{offering.deliverable}</span></span>
        </Link></li>)}</ul>
    </section>)}
  </section>;
}

function OfferingNotes({ sections }: { sections: NonNullable<Offering["editorial"]>["sections"] }) {
  if (!sections.length) return null;

  return (
    <div className="ip-specialist-notes">
      {sections.map(({ heading, paragraphs }) => (
        <div key={heading}>
          <h3>{heading}</h3>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      ))}
    </div>
  );
}

export function ConfirmedOffering({ offering, slug }: { offering: Offering; slug: string }) {
  const editorial = offering.editorial;
  const heading = editorial?.heading ?? offering.title;
  const scope = editorial?.sections ?? [];
  const cards = Object.entries(confirmedOfferings)
    .filter(([otherSlug, other]) => otherSlug !== slug && other.group === offering.group)
    .slice(0, 3)
    .map(([otherSlug, other]) => ({
      slug: otherSlug,
      title: other.editorial?.heading ?? other.title,
      description: other.deliverable,
      image: other.photo,
      alt: other.alt,
    }));

  const content: ServiceContent = {
    slug,
    audience: [],
    problem: offering.deliverable,
    inputs: ["Bring a representative task, its approved source and the name of the reviewer.", "Use fictional or redacted records when scoping the work."],
    work: offering.workflow,
    outputs: [offering.deliverable],
    controls: ["Keep the approved source and review status visible in the handoff record."],
    boundaries: [offering.owner],
    scenarios: [offering.example],
    workflow: [],
    faqs: [
      { question: "What should be included in the first example?", answer: `${offering.deliverable} Use fictional or redacted records when scoping the work.` },
      { question: "Where do exceptions go?", answer: offering.owner },
      ...(editorial?.questions ?? []),
    ],
  };

  return (
    <ServiceDetail
      content={content}
      specialist={{
        hero: { slug, title: heading, description: offering.deliverable, image: offering.photo, alt: offering.alt },
        related: cards,
        handoff: offering.owner,
        scopeNotes: <OfferingNotes sections={scope.slice(0, 2)} />,
        exampleNotes: <OfferingNotes sections={scope.slice(2)} />,
        beforeFaq: <ScopeExample id={heading} />,
      }}
    />
  );
}

import ScopeExample from "./ScopeExample";
