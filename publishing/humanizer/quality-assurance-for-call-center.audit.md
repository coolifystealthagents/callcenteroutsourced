# Humanizer audit — Quality Assurance for Call Center

Reviewed the complete pre-edit draft (`quality-assurance-for-call-center.before.md`) and the final Markdown (`quality-assurance-for-call-center.md`) from the H1 through References. Passes: humanize, audit, final_fix.

## What changed

- Humanize pass split dense paragraphs at natural idea boundaries so each body paragraph carries two or three short sentences and one point. Replaced stiff wording ("Call checks" became "Call monitoring", "Score checks" became "Calibration", "Fights over a score" became "A score dispute") and kept the casual, plain, third-grade voice.
- Audit pass read every section against the cited sources. Confirmed the five required H2 sections appear in the assigned order plus FAQ and References, that every body paragraph has 2-3 sentences, and that no em dashes, curly quotes, decorative bold labels, or filler remained.
- Final fix pass corrected the software section so the 12 tools match the cited ScorebuddyCX 2026 list [2]: ScorebuddyCX, Playvox by NICE, Convin.ai, Talkdesk, Balto, EvaluAgent, Rippit (formerly MaestroQA), Observe.AI, Level AI, Zendesk QA, Enthu.ai, and AmplifAI. The earlier draft named a different vendor set under citation [2]. Each tool description now comes from [2] and links to that vendor's verified official page [4]-[15]. Removed the old vendor references that were not on the cited list. Replaced the Net Promoter Score reference with the verified Qualtrics NPS article [18].

## Fact check

- The 12-tool list and the short description of each tool match the ScorebuddyCX article "Best Call Center QA Software 2026: 12 Tools" [2], checked 2026-12-18.
- All 19 reference URLs were checked and returned HTTP 200 (EvaluAgent returns 200 with a browser user agent).
- The NPS range of -100 to +100 matches Qualtrics [18]. The NIST AI Risk Management Framework [16] and Generative AI Profile [17] URLs resolve at the first-party NIST domains.
- QA definitions, scorecard basics, calibration, and survey descriptions match Qualtrics [1], LeadDesk [3], and the vendor pages cited.
- No price, offer, or measured result is claimed. Citation markers, the required inbound call handling link, and all FAQ answers are preserved.
