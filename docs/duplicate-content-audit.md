# Duplicate content audit

Generated from the built output by `npm run audit:content`.

- Indexable pages compared: **88**
- Total authored content words: **93,021**
- Median page length: **1103 words**
- Shortest page: `/sitemap/` (20 words)
- Longest page: `/2ml-peptide-vial-boxes/` (2029 words)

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
| `/10-vial-kit-boxes/` | 1595 |
| `/10ml-peptide-vial-boxes/` | 1695 |
| `/2-vial-kit-boxes/` | 1522 |
| `/2ml-peptide-vial-boxes/` | 2029 |
| `/3ml-peptide-vial-boxes/` | 1711 |
| `/4-vial-kit-boxes/` | 1455 |
| `/5ml-peptide-vial-boxes/` | 1567 |
| `/6-vial-kit-boxes/` | 1371 |
| `/about/` | 1067 |
| `/accessibility/` | 482 |
| `/artwork-guidelines/` | 1159 |
| `/bacteriostatic-water-packaging-boxes/` | 1341 |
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
| `/compound-specific-packaging/` | 764 |
| `/contact/` | 731 |
| `/custom-box-inserts/` | 1074 |
| `/custom-peptide-packaging/` | 1103 |
| `/custom-peptide-vial-labels/` | 1963 |
| `/faqs/` | 774 |
| `/flip-top-peptide-boxes/` | 1404 |
| `/glutathione-vial-boxes/` | 1283 |
| `/hcg-vial-boxes/` | 1299 |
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
| `/luxury-peptide-packaging/` | 1735 |
| `/nad-vial-packaging-boxes/` | 1407 |
| `/packaging-disclaimer/` | 662 |
| `/packaging-materials/` | 1053 |
| `/peptide-box-inserts/` | 734 |
| `/peptide-box-styles/` | 793 |
| `/peptide-boxes-blister-tray/` | 1369 |
| `/peptide-boxes-cardboard-insert/` | 1388 |
| `/peptide-boxes-eva-foam-insert/` | 1470 |
| `/peptide-display-boxes/` | 1400 |
| `/peptide-shipping-boxes/` | 1876 |
| `/peptide-vial-labels/` | 689 |
| `/printing-finishes/` | 1122 |
| `/privacy-policy/` | 561 |
| `/products/` | 691 |
| `/refund-revision-policy/` | 566 |
| `/request-a-quote/` | 634 |
| `/rigid-peptide-boxes/` | 1560 |
| `/semaglutide-vial-packaging-boxes/` | 1397 |
| `/shipping-policy/` | 499 |
| `/single-vial-packaging-boxes/` | 1583 |
| `/sitemap/` | 20 |
| `/sleeve-tray-peptide-boxes/` | 1392 |
| `/terms-and-conditions/` | 695 |
| `/thank-you/` | 121 |
| `/tirzepatide-packaging-boxes/` | 1438 |
| `/tuck-end-peptide-boxes/` | 1506 |
| `/two-piece-peptide-boxes/` | 1374 |
| `/vial-kit-boxes/` | 792 |
| `/vial-size-packaging/` | 774 |
| `/window-peptide-boxes/` | 1402 |

## Failures

None.

## Advisories

- Repeated sentence: "supply the file as print-ready pdf — 3 mm bleed, type outlined, images at 300 dpi.…" on 5 pages
- Repeated sentence: "what your product requires, and whether it may lawfully be supplied, are matters for you a…" on 4 pages
- Repeated sentence: "blind deboss — an impression with no ink or foil.…" on 3 pages
- Repeated sentence: "artwork arrives as print-ready pdf with 3 mm bleed, outlined type and 300 dpi links.…" on 3 pages
- /sitemap/ — only 20 content words
- /thank-you/ — only 121 content words

