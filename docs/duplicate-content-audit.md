# Duplicate content audit

Generated from the built output by `npm run audit:content`.

- Indexable pages compared: **88**
- Total authored content words: **76,552**
- Median page length: **762 words**
- Shortest page: `/sitemap/` (20 words)
- Longest page: `/2ml-peptide-vial-boxes/` (2007 words)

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
| `/` | 1438 |
| `/10-vial-kit-boxes/` | 1572 |
| `/10ml-peptide-vial-boxes/` | 1670 |
| `/2-vial-kit-boxes/` | 1503 |
| `/2ml-peptide-vial-boxes/` | 2007 |
| `/3ml-peptide-vial-boxes/` | 1680 |
| `/4-vial-kit-boxes/` | 1433 |
| `/5ml-peptide-vial-boxes/` | 1544 |
| `/6-vial-kit-boxes/` | 1347 |
| `/about/` | 575 |
| `/accessibility/` | 478 |
| `/artwork-guidelines/` | 1065 |
| `/bacteriostatic-water-packaging-boxes/` | 1320 |
| `/blog/` | 91 |
| `/blog/artwork-setup-guide-for-custom-vial-boxes/` | 835 |
| `/blog/common-mistakes-ordering-custom-vial-boxes/` | 758 |
| `/blog/eva-foam-vs-cardboard-inserts/` | 859 |
| `/blog/how-custom-inserts-reduce-vial-movement/` | 780 |
| `/blog/how-to-choose-boxes-for-vial-sizes/` | 863 |
| `/blog/how-to-design-a-multi-vial-kit-box/` | 885 |
| `/blog/how-to-measure-a-vial-for-custom-packaging/` | 762 |
| `/blog/packaging-for-temperature-sensitive-shipments/` | 725 |
| `/blog/paperboard-rigid-board-or-corrugated/` | 708 |
| `/blog/printing-and-finishing-options-for-peptide-boxes/` | 837 |
| `/blog/single-vial-boxes-vs-multi-vial-kit-boxes/` | 700 |
| `/blog/waterproof-label-options-for-small-vials/` | 883 |
| `/compound-specific-packaging/` | 562 |
| `/contact/` | 267 |
| `/custom-box-inserts/` | 979 |
| `/custom-peptide-packaging/` | 897 |
| `/custom-peptide-vial-labels/` | 1938 |
| `/faqs/` | 770 |
| `/flip-top-peptide-boxes/` | 1380 |
| `/glutathione-vial-boxes/` | 1265 |
| `/hcg-vial-boxes/` | 1273 |
| `/how-to-order/` | 945 |
| `/locations/` | 463 |
| `/locations/arizona/` | 422 |
| `/locations/california/` | 508 |
| `/locations/colorado/` | 434 |
| `/locations/florida/` | 435 |
| `/locations/georgia/` | 445 |
| `/locations/illinois/` | 447 |
| `/locations/indiana/` | 409 |
| `/locations/maryland/` | 444 |
| `/locations/massachusetts/` | 427 |
| `/locations/michigan/` | 436 |
| `/locations/minnesota/` | 448 |
| `/locations/new-jersey/` | 431 |
| `/locations/new-york/` | 460 |
| `/locations/north-carolina/` | 439 |
| `/locations/ohio/` | 446 |
| `/locations/pennsylvania/` | 454 |
| `/locations/tennessee/` | 438 |
| `/locations/texas/` | 499 |
| `/locations/virginia/` | 425 |
| `/locations/washington/` | 484 |
| `/luxury-peptide-packaging/` | 1379 |
| `/nad-vial-packaging-boxes/` | 1387 |
| `/packaging-disclaimer/` | 660 |
| `/packaging-materials/` | 955 |
| `/peptide-box-inserts/` | 538 |
| `/peptide-box-styles/` | 616 |
| `/peptide-boxes-blister-tray/` | 1346 |
| `/peptide-boxes-cardboard-insert/` | 1356 |
| `/peptide-boxes-eva-foam-insert/` | 1445 |
| `/peptide-display-boxes/` | 1378 |
| `/peptide-shipping-boxes/` | 1575 |
| `/peptide-vial-labels/` | 499 |
| `/printing-finishes/` | 1028 |
| `/privacy-policy/` | 557 |
| `/products/` | 168 |
| `/refund-revision-policy/` | 562 |
| `/request-a-quote/` | 172 |
| `/rigid-peptide-boxes/` | 1511 |
| `/semaglutide-vial-packaging-boxes/` | 1374 |
| `/shipping-policy/` | 497 |
| `/single-vial-packaging-boxes/` | 1563 |
| `/sitemap/` | 20 |
| `/sleeve-tray-peptide-boxes/` | 1344 |
| `/terms-and-conditions/` | 691 |
| `/thank-you/` | 118 |
| `/tirzepatide-packaging-boxes/` | 1417 |
| `/tuck-end-peptide-boxes/` | 1482 |
| `/two-piece-peptide-boxes/` | 1355 |
| `/vial-kit-boxes/` | 605 |
| `/vial-size-packaging/` | 590 |
| `/window-peptide-boxes/` | 1376 |

## Failures

None.

## Advisories

- Repeated sentence: "supply the file as print-ready pdf — 3 mm bleed, type outlined, images at 300 dpi.…" on 5 pages
- Repeated sentence: "what your product requires, and whether it may lawfully be supplied, are matters for you a…" on 4 pages
- Repeated sentence: "blind deboss — an impression with no ink or foil.…" on 3 pages
- Repeated sentence: "artwork arrives as print-ready pdf with 3 mm bleed, outlined type and 300 dpi links.…" on 3 pages
- /blog/ — only 91 content words
- /contact/ — only 267 content words
- /products/ — only 168 content words
- /request-a-quote/ — only 172 content words
- /sitemap/ — only 20 content words
- /thank-you/ — only 118 content words

