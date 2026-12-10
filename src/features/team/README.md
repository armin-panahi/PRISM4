# B - Team and Resume

Owner: Armin Panahi, member 2 / package B and team lead.

Member list and shared resume template. Additional responsibilities: React Router, 404 handling, print resumes and coordinating data contracts with the whole team.

The directory uses canonical MemberCard components shared with Home and contributor views. Member detail pages resolve projects and articles through shared selectors, support localized resume presentation and link to the four generated PDFs under `public/resumes`. The PDFs are generated from production shared data; see [resume generation](../../../docs/RESUME-PDFS.md). Member Resume still uses its own project/article preview markup; shared card migration remains a follow-up.

## Collaboration availability

Issue #16 adds the required `Member.available` boolean to the canonical member dataset. The shared member cards show a localized availability badge in the existing portrait badge position only when the value is `true`. The resume page shows the same badge on its portrait and next to the PDF download. The project responsibility data is retained in the shared member record. The team directory filter is a separate contribution and must read the same boolean rather than maintain a second data source.
