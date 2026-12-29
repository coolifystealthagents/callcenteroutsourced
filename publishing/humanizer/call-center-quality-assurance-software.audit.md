# Humanizer audit - call center quality assurance software

Reviewed the complete saved pre-edit draft (`call-center-quality-assurance-software.before.md`, sha256 d0437f0190a05f2ed74bab6c2609a287ae5a2ce1d8434eca7679a2da242ce884), the prior committed final at `0fff61b02eacf5da161596b983ef9fe23b9d906e` (sha256 32d9cf6000d700f1113f55cc2510505549744e2ca4b86785a9abe3a42e6d4d9a), and the revised final Markdown (`call-center-quality-assurance-software.md`, sha256 7d76786c634a3baa47593e005f11b7f2948502b203a1fca1158359de78f612cf) from H1 through References. Passes: humanize, audit, final_fix. All 166 headings in the final article are listed in order in the JSON report, with no unreviewed sections.

## Revision scope

The prior review found the article short of the 9,650-14,500 word target and found no separate downloadable asset for the required "Overview of leading AI-powered QA software capabilities" overview. This revision expands the same article in place and adds the standalone CSV asset. The slug, title, metadata description, date, required internal link, four sources, CTA wording, and all earlier claims are unchanged.

## What changed in this revision

- Added `Overview of leading AI-powered QA software capabilities` after `Features and benefits of QA tools`. It gives a plain overview of AI capabilities, explains how buyers can use the overview in a demo, cites the existing AmplifAI source for its vendor review of 19 vendors, and links the downloadable CSV at `https://callcenteroutsourced.com/downloads/overview-leading-ai-qa-software-capabilities.csv`.
- Added `A scored call walkthrough (illustrative)` after `How to choose the best QA software for your call center`. It walks through sample selection, scoring an eight-item billing-call form, marking an item not applicable, writing one next step, and checking follow-through. The section states up front that names, calls, and scores are illustrative examples.
- Added `How to run a fair calibration session` after `Building a stronger QA habit`. It covers choosing three to five calls, scoring alone, comparing gaps by clip evidence, and recording rubric decisions. It adds no statistics or vendor claims.
- Added `A simple buyer demo script` after `An evaluation worksheet for vendors`. It covers sending sample calls, checking one real workflow from phone system to report, testing transfers, second languages, noise, disputes, and AI explanations, and closing with written next steps.
- Added `How to share QA results without losing trust` after `Common QA software problems and fixes`. It covers leading with purpose, short reports, showing evidence behind a number, and assigning an owner and date.
- Humanize pass wrote the new sections in short, plain sentences for a grade 3 reading level. It kept two to three sentences per body paragraph, used familiar words, and avoided dashes, forced contrasts, filler, and new unsourced claims.
- Audit pass checked every new statement against the saved source set (AmplifAI, Verint, Vonage, Call Center Outsource inbound handling) and the existing article. The only external fact repeated is AmplifAI's own statement that its team reviewed 19 vendors and named five tools, already attributed in the body and ledger. All new examples, question lists, and walkthrough numbers are clearly labeled illustrative or framed as buyer questions.
- Final fix pass confirmed all body paragraphs stay within three sentences, no em or en dashes appear, the required `https://callcenteroutsourced.com/services/inbound-call-handling` link remains, and the new CSV link resolves to the committed file `public/downloads/overview-leading-ai-qa-software-capabilities.csv`.

## Final metrics

`humanizer_gate.metrics` on the final Markdown returns 11,937 words, 1,292 sentences, average sentence length 9.24 words, estimated Flesch-Kincaid grade 3.78, and 0 sentences over 25 words. Paragraph-only body prose counts 11,457 words, which sits inside the sheet's 9,650-14,500 word range. With headings, lists, tables, and references, the body remains below 14,500 words. `humanizer_gate.review_errors` returns an empty list for this file.

## Earlier pass history

The original humanize, audit, and final_fix passes simplified the full 9,997-word draft, split dense paragraphs, fixed a broken line after the abbreviation "U.S." in the Vonage citation, and split two four-sentence paragraphs during the native build repair. Those facts, links, and claims remain intact in the revised article.
