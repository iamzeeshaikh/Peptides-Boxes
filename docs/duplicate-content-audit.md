# Duplicate content audit

Generated from the built output by `npm run audit:content`.

- Indexable pages compared: **90**
- Total authored content words: **100,263**
- Median page length: **1074 words**
- Shortest page: `/sitemap/` (20 words)
- Longest page: `/2ml-peptide-vial-boxes/` (2273 words)

Header, footer, announcement bar and the site-wide disclaimer are stripped
before scoring, so the figures reflect authored page copy only.

## Method

| Check | Threshold |
| --- | --- |
| Duplicate title / meta description / H1 | any repeat fails |
| Body similarity (5-gram Jaccard) | ≥ 40% fails, ≥ 28.000000000000004% advisory |
| Same sentence across pages | ≥ 8 pages fails, ≥ 3 advisory |
| Content length | < 350 words advisory |

## Most similar page pairs

No page pair exceeded 28.000000000000004% shingle overlap.

## Page lengths

| Page | Content words |
| --- | ---: |
| `/` | 1686 |
| `/10-vial-kit-boxes/` | 1839 |
| `/10ml-peptide-vial-boxes/` | 1939 |
| `/2-vial-kit-boxes/` | 1766 |
| `/2ml-peptide-vial-boxes/` | 2273 |
| `/3ml-peptide-vial-boxes/` | 1955 |
| `/4-vial-kit-boxes/` | 1699 |
| `/5ml-peptide-vial-boxes/` | 1811 |
| `/6-vial-kit-boxes/` | 1615 |
| `/about/` | 1067 |
| `/accessibility/` | 482 |
| `/artwork-guidelines/` | 1159 |
| `/bacteriostatic-water-packaging-boxes/` | 1585 |
| `/blog/` | 571 |
| `/blog/artwork-setup-guide-for-custom-vial-boxes/` | 1304 |
| `/blog/common-mistakes-ordering-custom-vial-boxes/` | 1241 |
| `/blog/eva-foam-vs-cardboard-inserts/` | 1373 |
| `/blog/how-custom-inserts-reduce-vial-movement/` | 1253 |
| `/blog/how-to-choose-boxes-for-vial-sizes/` | 1351 |
| `/blog/how-to-design-a-multi-vial-kit-box/` | 1371 |
| `/blog/how-to-measure-a-vial-for-custom-packaging/` | 1234 |
| `/blog/packaging-for-temperature-sensitive-shipments/` | 1213 |
| `/blog/paperboard-rigid-board-or-corrugated/` | 1160 |
| `/blog/printing-and-finishing-options-for-peptide-boxes/` | 1320 |
| `/blog/single-vial-boxes-vs-multi-vial-kit-boxes/` | 1198 |
| `/blog/waterproof-label-options-for-small-vials/` | 1351 |
| `/checkout/` | 274 |
| `/compound-specific-packaging/` | 764 |
| `/contact/` | 731 |
| `/custom-box-inserts/` | 1074 |
| `/custom-peptide-packaging/` | 1103 |
| `/custom-peptide-vial-labels/` | 2207 |
| `/faqs/` | 774 |
| `/flip-top-peptide-boxes/` | 1648 |
| `/glutathione-vial-boxes/` | 1527 |
| `/hcg-vial-boxes/` | 1543 |
| `/how-to-order/` | 1042 |
| `/locations/` | 712 |
| `/locations/arizona/` | 674 |
| `/locations/california/` | 743 |
| `/locations/colorado/` | 669 |
| `/locations/florida/` | 662 |
| `/locations/georgia/` | 660 |
| `/locations/illinois/` | 673 |
| `/locations/indiana/` | 652 |
| `/locations/maryland/` | 680 |
| `/locations/massachusetts/` | 649 |
| `/locations/michigan/` | 667 |
| `/locations/minnesota/` | 670 |
| `/locations/new-jersey/` | 666 |
| `/locations/new-york/` | 695 |
| `/locations/north-carolina/` | 669 |
| `/locations/ohio/` | 679 |
| `/locations/pennsylvania/` | 694 |
| `/locations/tennessee/` | 660 |
| `/locations/texas/` | 730 |
| `/locations/virginia/` | 651 |
| `/locations/washington/` | 706 |
| `/luxury-peptide-packaging/` | 1979 |
| `/nad-vial-packaging-boxes/` | 1651 |
| `/order-confirmed/` | 136 |
| `/packaging-disclaimer/` | 662 |
| `/packaging-materials/` | 1053 |
| `/peptide-box-inserts/` | 734 |
| `/peptide-box-styles/` | 793 |
| `/peptide-boxes-blister-tray/` | 1613 |
| `/peptide-boxes-cardboard-insert/` | 1632 |
| `/peptide-boxes-eva-foam-insert/` | 1714 |
| `/peptide-display-boxes/` | 1644 |
| `/peptide-shipping-boxes/` | 2120 |
| `/peptide-vial-labels/` | 689 |
| `/printing-finishes/` | 1122 |
| `/privacy-policy/` | 561 |
| `/products/` | 691 |
| `/refund-revision-policy/` | 566 |
| `/request-a-quote/` | 634 |
| `/rigid-peptide-boxes/` | 1804 |
| `/semaglutide-vial-packaging-boxes/` | 1641 |
| `/shipping-policy/` | 499 |
| `/single-vial-packaging-boxes/` | 1827 |
| `/sitemap/` | 20 |
| `/sleeve-tray-peptide-boxes/` | 1636 |
| `/terms-and-conditions/` | 695 |
| `/thank-you/` | 121 |
| `/tirzepatide-packaging-boxes/` | 1682 |
| `/tuck-end-peptide-boxes/` | 1750 |
| `/two-piece-peptide-boxes/` | 1618 |
| `/vial-kit-boxes/` | 792 |
| `/vial-size-packaging/` | 774 |
| `/window-peptide-boxes/` | 1646 |

## Failures

- Repeated sentence: "delivered to business and residential addresses across the united states.…" on 28 pages
- Repeated sentence: "quantity 100 units 200 units 300 units 400 units 500 units 600 units 700 units 800 units 9…" on 28 pages
- Repeated sentence: "ssl secure checkout free design support digital proof before print we accept paypal pay by…" on 28 pages
- Repeated sentence: "we check your artwork and email a digital proof for color and layout sign-off.…" on 28 pages
- Repeated sentence: "pay by paypal invoice or bank transfer after you approve your digital proof, or choose cas…" on 28 pages
- Repeated sentence: "lead time is quoted per job and confirmed with your proof; delivery is by carrier to your …" on 28 pages
- Repeated sentence: "our shipping policy and refund and revision policy cover delivery and what happens if an o…" on 28 pages

## Advisories

- Repeated sentence: "supply the file as print-ready pdf — 3 mm bleed, type outlined, images at 300 dpi.…" on 5 pages
- Repeated sentence: "what your product requires, and whether it may lawfully be supplied, are matters for you a…" on 4 pages
- Repeated sentence: "blind deboss — an impression with no ink or foil.…" on 3 pages
- Repeated sentence: "artwork arrives as print-ready pdf with 3 mm bleed, outlined type and 300 dpi links.…" on 3 pages
- /checkout/ — only 274 content words
- /order-confirmed/ — only 136 content words
- /sitemap/ — only 20 content words
- /thank-you/ — only 121 content words

