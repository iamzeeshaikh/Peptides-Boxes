# Duplicate content audit

Generated from the built output by `npm run audit:content`.

- Indexable pages compared: **87**
- Total authored content words: **80,797**
- Median page length: **798 words**
- Shortest page: `/sitemap/` (20 words)
- Longest page: `/2ml-peptide-vial-boxes/` (2090 words)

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
| `/` | 1479 |
| `/10-vial-kit-boxes/` | 1647 |
| `/10ml-peptide-vial-boxes/` | 1755 |
| `/2-vial-kit-boxes/` | 1584 |
| `/2ml-peptide-vial-boxes/` | 2090 |
| `/3ml-peptide-vial-boxes/` | 1771 |
| `/4-vial-kit-boxes/` | 1510 |
| `/5ml-peptide-vial-boxes/` | 1637 |
| `/6-vial-kit-boxes/` | 1430 |
| `/about/` | 604 |
| `/accessibility/` | 478 |
| `/artwork-guidelines/` | 1123 |
| `/bacteriostatic-water-packaging-boxes/` | 1393 |
| `/blog/` | 120 |
| `/blog/artwork-setup-guide-for-custom-vial-boxes/` | 870 |
| `/blog/common-mistakes-ordering-custom-vial-boxes/` | 790 |
| `/blog/eva-foam-vs-cardboard-inserts/` | 894 |
| `/blog/how-custom-inserts-reduce-vial-movement/` | 813 |
| `/blog/how-to-choose-boxes-for-vial-sizes/` | 899 |
| `/blog/how-to-design-a-multi-vial-kit-box/` | 918 |
| `/blog/how-to-measure-a-vial-for-custom-packaging/` | 800 |
| `/blog/packaging-for-temperature-sensitive-shipments/` | 759 |
| `/blog/paperboard-rigid-board-or-corrugated/` | 736 |
| `/blog/printing-and-finishing-options-for-peptide-boxes/` | 869 |
| `/blog/single-vial-boxes-vs-multi-vial-kit-boxes/` | 732 |
| `/blog/waterproof-label-options-for-small-vials/` | 917 |
| `/compound-specific-packaging/` | 597 |
| `/contact/` | 340 |
| `/custom-box-inserts/` | 1047 |
| `/custom-peptide-packaging/` | 955 |
| `/custom-peptide-vial-labels/` | 2017 |
| `/faqs/` | 798 |
| `/flip-top-peptide-boxes/` | 1465 |
| `/glutathione-vial-boxes/` | 1348 |
| `/hcg-vial-boxes/` | 1354 |
| `/how-to-order/` | 1005 |
| `/locations/` | 496 |
| `/locations/arizona/` | 453 |
| `/locations/california/` | 537 |
| `/locations/colorado/` | 459 |
| `/locations/florida/` | 461 |
| `/locations/georgia/` | 472 |
| `/locations/illinois/` | 479 |
| `/locations/indiana/` | 445 |
| `/locations/maryland/` | 477 |
| `/locations/massachusetts/` | 460 |
| `/locations/michigan/` | 466 |
| `/locations/minnesota/` | 479 |
| `/locations/new-jersey/` | 464 |
| `/locations/new-york/` | 491 |
| `/locations/north-carolina/` | 473 |
| `/locations/ohio/` | 478 |
| `/locations/pennsylvania/` | 484 |
| `/locations/tennessee/` | 467 |
| `/locations/texas/` | 531 |
| `/locations/virginia/` | 456 |
| `/locations/washington/` | 516 |
| `/luxury-peptide-packaging/` | 1450 |
| `/nad-vial-packaging-boxes/` | 1464 |
| `/packaging-disclaimer/` | 660 |
| `/packaging-materials/` | 1015 |
| `/peptide-box-inserts/` | 571 |
| `/peptide-box-styles/` | 650 |
| `/peptide-boxes-blister-tray/` | 1431 |
| `/peptide-boxes-cardboard-insert/` | 1425 |
| `/peptide-boxes-eva-foam-insert/` | 1522 |
| `/peptide-display-boxes/` | 1459 |
| `/peptide-shipping-boxes/` | 1662 |
| `/peptide-vial-labels/` | 532 |
| `/printing-finishes/` | 1088 |
| `/privacy-policy/` | 557 |
| `/products/` | 203 |
| `/refund-revision-policy/` | 562 |
| `/request-a-quote/` | 436 |
| `/rigid-peptide-boxes/` | 1598 |
| `/semaglutide-vial-packaging-boxes/` | 1455 |
| `/shipping-policy/` | 497 |
| `/single-vial-packaging-boxes/` | 1650 |
| `/sitemap/` | 20 |
| `/sleeve-tray-peptide-boxes/` | 1419 |
| `/terms-and-conditions/` | 691 |
| `/tirzepatide-packaging-boxes/` | 1494 |
| `/tuck-end-peptide-boxes/` | 1559 |
| `/two-piece-peptide-boxes/` | 1436 |
| `/vial-kit-boxes/` | 633 |
| `/vial-size-packaging/` | 617 |
| `/window-peptide-boxes/` | 1453 |

## Failures

None.

## Advisories

- Repeated sentence: "supply the file as print-ready pdf — 3 mm bleed, type outlined, images at 300 dpi.…" on 5 pages
- Repeated sentence: "what your product requires, and whether it may lawfully be supplied, are matters for you a…" on 4 pages
- Repeated sentence: "blind deboss — an impression with no ink or foil.…" on 3 pages
- Repeated sentence: "artwork arrives as print-ready pdf with 3 mm bleed, outlined type and 300 dpi links.…" on 3 pages
- /blog/ — only 120 content words
- /contact/ — only 340 content words
- /products/ — only 203 content words
- /sitemap/ — only 20 content words

