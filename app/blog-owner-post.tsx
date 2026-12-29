import type {ReactNode} from 'react';
import type {BlogList,BlogPost,BlogTable} from './data';
import {site} from './data';
import './owner-blog.css';

type Banner = { label: string; title: string; body: string; href: string; cta: string };
type TocItem = { id: string; label: string; level: 2 | 3 };

function displayDate(value: string | undefined) {
  if (!value) return '';
  return new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${value}T00:00:00Z`));
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /\*\*([^*]+)\*\*|\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    if (match[1] !== undefined) {
      nodes.push(<strong key={`${match.index}-bold`}>{match[1]}</strong>);
    } else {
      nodes.push(<a href={match[3]} key={`${match.index}-${match[3]}`}>{match[2]}</a>);
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function ListBlock({ list }: { list: BlogList }) {
  const items = list.items.map((item, index) => <li key={`${index}-${item}`}>{renderInline(item)}</li>);
  return list.ordered ? <ol className="owner-list">{items}</ol> : <ul className="owner-list">{items}</ul>;
}

function TableBlock({ table, label }: { table: BlogTable; label: string }) {
  return <div className="owner-table-wrap" role="region" aria-label={`${label} table`} tabIndex={0}>
    <table>
      <thead><tr>{table.headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr></thead>
      <tbody>{table.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => cellIndex === 0 ? <th scope="row" key={cellIndex}>{cell}</th> : <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}

function Banner({ banner, position }: { banner: Banner; position: 'top' | 'middle' | 'bottom' }) {
  return <aside className={`owner-cta-banner owner-cta-${position}`} data-owner-banner={position}>
    <div>
      <p className="owner-cta-eyebrow">{banner.label}</p>
      <p className="owner-cta-title">{banner.title}</p>
      <p className="owner-cta-copy">{banner.body}</p>
    </div>
    <a className="owner-sheet-banner-button article-cta-button" data-banner-cta={position} href={banner.href}>{banner.cta}</a>
  </aside>;
}

function middleSectionIndex(sections: BlogPost['sections']) {
  if (sections.length <= 3) return -1;
  const weights = sections.map(section => JSON.stringify(section).length);
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  if (total <= 0) return Math.floor(sections.length / 2) - 1;
  let running = 0;
  let bestIndex = 0;
  let bestDistance = Infinity;
  for (let index = 0; index < sections.length - 1; index += 1) {
    running += weights[index];
    const distance = Math.abs(running / total - 0.5);
    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  }
  return bestIndex;
}

export function OwnerBlogPost({ post }: { post: BlogPost }) {
  const opening = post.opening?.length ? post.opening : [post.intro];
  const banners = post.banners ?? [];
  const faqs = post.faqs ?? [];
  const sources = post.sources ?? [];
  const sections = post.sections;
  const middleBannerIndex = middleSectionIndex(sections);
  const toc: TocItem[] = [
    ...sections.flatMap((section, index) => {
      const id = `article-section-${index + 1}`;
      return [
        { id, label: section.title, level: 2 as const },
        ...(section.subsections ?? []).map((subsection, subIndex) => ({ id: `${id}-${subIndex + 1}`, label: subsection.title, level: 3 as const })),
      ];
    }),
    ...(faqs.length ? [{ id: 'article-faq', label: 'Frequently Asked Questions', level: 2 as const }] : []),
  ];
  const topBanner = banners[0];
  const middleBanner = banners[1];
  const bottomBanner = banners[2];
  return <>
    <section className="owner-split-hero" aria-labelledby="owner-article-title">
      <div className="owner-split-hero-inner">
        <div className="owner-hero-copy">
          <p className="owner-hero-eyebrow">{site.brand} blog</p>
          <h1 id="owner-article-title">{post.title}</h1>
          <p className="owner-hero-lead">{post.excerpt}</p>
          <div className="article-meta">
            <span>Published <time dateTime={post.published}>{displayDate(post.published)}</time></span>
            <span>{post.minutes} minute read</span>
          </div>
        </div>
        {post.heroImage && <img className="owner-hero-image" src={post.heroImage} alt={`${post.title} article thumbnail`} width="1200" height="630" />}
      </div>
    </section>
    <article className="owner-article-page" data-article-marker={post.slug}>
      <div className="owner-article-layout">
        <details className="owner-mobile-toc">
          <summary>On this page</summary>
          <nav aria-label="Mobile table of contents">
            <ol>{toc.map(item => <li key={item.id}><a className={item.level === 3 ? 'toc-level-3' : undefined} href={`#${item.id}`}>{item.label}</a></li>)}</ol>
          </nav>
        </details>
        <div className="owner-article-main">
          {opening.map((paragraph, index) => <p key={`${index}-${paragraph}`} className={index === 0 ? 'owner-intro' : undefined}>{renderInline(paragraph)}</p>)}
          {topBanner && <Banner banner={topBanner} position="top" />}
          {sections.map((section, index) => {
            const id = `article-section-${index + 1}`;
            return <section key={id} aria-labelledby={id}>
              <h2 id={id}>{section.title}</h2>
              {section.paragraphs?.map((paragraph, pIndex) => <p key={`${id}-p-${pIndex}`}>{renderInline(paragraph)}</p>)}
              {section.table && <TableBlock table={section.table} label={section.title} />}
              {section.items?.map((item, itemIndex) => <p key={`${id}-item-${itemIndex}`}>{renderInline(item)}</p>)}
              {section.lists?.map((list, listIndex) => <ListBlock list={list} key={`${id}-list-${listIndex}`} />)}
              {(section.subsections ?? []).map((subsection, subIndex) => {
                const subId = `${id}-${subIndex + 1}`;
                return <div className="owner-subsection" key={subId}>
                  <h3 id={subId}>{subsection.title}</h3>
                  {subsection.paragraphs?.map((paragraph, pIndex) => <p key={`${subId}-p-${pIndex}`}>{renderInline(paragraph)}</p>)}
                  {subsection.table && <TableBlock table={subsection.table} label={subsection.title} />}
                  {subsection.lists?.map((list, listIndex) => <ListBlock list={list} key={`${subId}-list-${listIndex}`} />)}
                </div>;
              })}
              {index === middleBannerIndex && middleBanner && <Banner banner={middleBanner} position="middle" />}
            </section>;
          })}
          {sections.length <= 3 && middleBanner && <Banner banner={middleBanner} position="middle" />}
          {faqs.length > 0 && <section className="owner-faq" aria-labelledby="article-faq">
            <h2 id="article-faq">Frequently Asked Questions</h2>
            {faqs.map((faq, index) => <div className="owner-faq-item" key={faq.question}>
              <h3 id={`faq-${index + 1}`}>{faq.question}</h3>
              <p>{renderInline(faq.answer)}</p>
            </div>)}
          </section>}
          {bottomBanner && <Banner banner={bottomBanner} position="bottom" />}
          {sources.length > 0 && <section className="owner-references" aria-labelledby="article-references">
            <h2 id="article-references">References</h2>
            <ol>{sources.map(source => <li key={source.url}>
              <a href={source.url} rel="noopener noreferrer">{source.name}</a> ({source.organization}).
            </li>)}</ol>
          </section>}
        </div>
        <aside className="owner-sidebar" aria-label="Article navigation and consultation">
          <div className="owner-sidebar-card owner-toc">
            <nav aria-labelledby="owner-toc-heading">
              <h2 id="owner-toc-heading">On this page</h2>
              <ol>{toc.map(item => <li key={item.id}><a className={item.level === 3 ? 'toc-level-3' : undefined} href={`#${item.id}`}>{item.label}</a></li>)}</ol>
            </nav>
          </div>
          <div className="owner-sidebar-card owner-consult-card">
            <h2>Need help with one queue?</h2>
            <p>Start with a small test and a clear list of call types.</p>
            <a className="owner-sidebar-cta" href="/contact-us">Discuss your coverage plan</a>
          </div>
        </aside>
      </div>
    </article>
  </>;
}
