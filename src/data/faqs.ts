import type { Faq } from './types';

/**
 * Homepage FAQs — written for someone deciding whether to make an inquiry at
 * all. Deliberately distinct from the grouped set on /faqs/, which answers
 * questions that arise once a project is under way.
 */
export const homepageFaqs: Faq[] = [
  {
    q: 'What exactly does Peptides Boxes make?',
    a: [
      'Empty packaging. Folding cartons, rigid boxes, sleeves and trays, die-cut and foam inserts, formed trays, printed vial labels, and corrugated shipping packaging — all made to order around the vial you send us.',
      'We do not manufacture, sell, prescribe or distribute peptides, medications or vial contents of any kind.',
    ],
  },
  {
    q: 'How do I start if I do not know what I need?',
    a: [
      'Send us the vial and tell us two things: how many go in a box, and whether the box ships on its own or inside an outer case. Those three pieces of information are enough for us to propose a structure, an insert and a board specification.',
      'If you would rather read first, the [how to order](/how-to-order/) page sets out the whole sequence.',
    ],
  },
  {
    q: 'Do you have a minimum order quantity?',
    a: [
      'We quote low minimums so that pilot runs and new products are practical. The exact figure depends on the structure, material and finishing you choose, because setup costs differ considerably between a folding carton and a rigid box. It is confirmed with your quote rather than being a single site-wide number.',
    ],
  },
  {
    q: 'Can I get a sample before committing to a full run?',
    a: [
      'Yes, and on anything with a fitted insert we recommend it. A physical sample lets you seat your actual vial in the actual cavity, which is the only reliable way to confirm fit. Screen proofs cannot show you that, and they cannot show you soft-touch texture or foil either.',
    ],
  },
  {
    q: 'How much does custom packaging cost?',
    a: [
      'It depends far more on structure than on quantity. A printed folding carton and a wrapped rigid box holding the same vials can differ severalfold. Setup costs also mean the unit price falls sharply as quantity rises.',
      'We will quote the same job in two or three structures so the difference is visible rather than assumed.',
    ],
  },
  {
    q: 'Do I need to send you a physical vial?',
    a: [
      'It is by far the most reliable input. Calliper measurements work if they include body diameter, cap diameter and total height over the cap, but shoulder profile is difficult to describe and easy to get wrong. Postage costs less than a mis-cut insert.',
    ],
  },
  {
    q: 'Can you produce the box and the vial labels together?',
    a: [
      'Yes, and it is worth doing. Cartons and labels are different substrates and reproduce color differently, so producing them together with a shared spot color reference gets the two as close as the materials allow.',
    ],
  },
  {
    q: 'Will your packaging make my product compliant with regulations?',
    a: [
      'No. Packaging is a component; it does not create regulatory compliance. What must appear on your packaging and labeling, and whether your product may lawfully be supplied, are matters for you and your regulatory advisers.',
      'We print artwork you supply and approve, and we check it for production issues only.',
    ],
  },
  {
    q: 'Do you check artwork before printing?',
    a: [
      'We preflight every file for bleed, resolution, color space, fold clearance, registration risk and barcode sizing, and we will flag anything likely to cause a production problem. We do not review content for accuracy, claims or regulatory requirements.',
    ],
  },
  {
    q: 'Can you guarantee a temperature range for shipping packaging?',
    a: [
      'No, and we would treat any supplier who does without testing your configuration with caution. Thermal performance depends on your product mass, your coolant, your route, your duration and the season. We build the components and supply samples so you can validate the complete packed configuration yourself.',
    ],
  },
  {
    q: 'Where do you ship?',
    a: [
      'Anywhere in the United States, to business and residential addresses. Delivery timescales depend on the carrier and the destination, and are not something we guarantee.',
    ],
  },
  {
    q: 'What does peptide box packaging from you include?',
    a: [
      'As much of the pack as you need. We make the product box, the insert that holds each vial, matching vial labels and the corrugated outer it ships in. Most customers start with the box and insert, then add labels and an outer once the first sample fits. Everything arrives empty.',
    ],
  },
];

/**
 * The full FAQ page, grouped by the stage of a project. These questions are
 * about running a packaging job rather than about deciding to start one, so
 * they do not overlap with the homepage set.
 */
export interface FaqGroup {
  id: string;
  title: string;
  intro: string;
  faqs: Faq[];
}

export const faqGroups: FaqGroup[] = [
  {
    id: 'specification',
    title: 'Specifying a job',
    intro: 'Questions that come up while the structure and materials are being decided.',
    faqs: [
      {
        q: 'How do I choose between a folding carton and a rigid box?',
        a: [
          'Ask how the box will be used rather than how it should look. A box opened once and discarded is well served by a folding carton. A box opened repeatedly over weeks, or kept by the customer afterwards, justifies rigid construction.',
          'The full comparison, including where each structure fails, is on the [peptide box styles](/peptide-box-styles/) hub.',
        ],
      },
      {
        q: 'What information do you need to quote?',
        a: [
          'Vial dimensions or a sample, the number of vials per box, an approximate quantity, and whether the box ships on its own or inside an outer case. Everything else we can propose.',
        ],
      },
      {
        q: 'Can one carton design serve two different vial sizes?',
        a: [
          'Only where the vials share a body diameter and differ in height, in which case a dual-depth insert can seat both. Where the diameters differ, a single cavity will always be too loose for one of them.',
        ],
      },
      {
        q: 'How do you decide what board caliper to use?',
        a: [
          'From the loaded weight, the panel span and how the pack travels. A tall narrow carton needs more caliper than a compact one of the same footprint, and a stacked case needs more than one that travels alone.',
        ],
      },
      {
        q: 'Do you design the artwork?',
        a: [
          'We provide the die line, advise on layout constraints, panel space and legibility, and preflight the file. The design itself comes from you or your designer. Free design support in that sense means structural and production guidance, not graphic design services.',
        ],
      },
    ],
  },
  {
    id: 'artwork',
    title: 'Artwork and proofing',
    intro: 'What we need from your files, and what happens once they arrive.',
    faqs: [
      {
        q: 'What file format should artwork be supplied in?',
        a: [
          'Print-ready PDF, built on our supplied die line at 100%, with fonts outlined, images at 300 dpi at final size, 3 mm bleed and any spot colors named explicitly rather than converted.',
          'Full requirements are on the [artwork guidelines for print files](/artwork-guidelines/) page.',
        ],
      },
      {
        q: 'What is a die line and why must I use yours?',
        a: [
          'A flat template showing every panel, fold, glue area and bleed edge for your specific box. Redrawing it or scaling it means panels will not line up with the cutting tool, which is the single most common cause of a job being rejected at preflight.',
        ],
      },
      {
        q: 'Why do my colors look different on the proof?',
        a: [
          'Screens emit light and print reflects it, so a perfect match is not possible. What matters is that solid brand colors are specified as spot colors, which removes most of the variability between runs and between substrates.',
        ],
      },
      {
        q: 'How many rounds of proofing are included?',
        a: [
          'We work through revisions until the file is production-ready. Where a change requires new tooling — a different die line, a new foil block — that is a separate cost and we will say so before proceeding.',
        ],
      },
      {
        q: 'Do you check my content for accuracy?',
        a: [
          'No. We check for production issues only. Content accuracy, claims, mandatory statements and regulatory requirements are your responsibility and should be reviewed by someone qualified for your market.',
        ],
      },
    ],
  },
  {
    id: 'production',
    title: 'Production and quality',
    intro: 'How jobs are made and checked before they ship.',
    faqs: [
      {
        q: 'What quality checks do you carry out?',
        a: [
          'Color against the approved proof or spot reference, cut and crease position against the die line, insert fit with a real vial, glue seam strength, and counts at packing. Structures that fold or lock are erected and function-tested from the run.',
        ],
      },
      {
        q: 'Do you keep a reference sample of my job?',
        a: [
          'Yes. A retained approved sample is the reference for future runs, which is a more reliable comparison than a proof because it is the actual material.',
        ],
      },
      {
        q: 'Can you do transit or temperature testing?',
        a: [
          'We carry out practical checks on loaded samples and will supply samples in whatever configuration you want to test. Documented certification requires an accredited laboratory testing your final packed configuration, which is outside what we provide.',
        ],
      },
      {
        q: 'What happens if a delivery is not right?',
        a: [
          'Tell us promptly and send photographs. Our approach to remakes and revisions is set out on the [refund and revision policy](/refund-revision-policy/) page.',
        ],
      },
    ],
  },
  {
    id: 'scope',
    title: 'Scope and responsibility',
    intro: 'What we supply, what we do not, and where responsibility sits.',
    faqs: [
      {
        q: 'Do you supply vials, closures or product?',
        a: [
          'No. Every order we ship contains empty packaging components — cartons, boxes, trays, inserts and labels. Nothing else.',
        ],
      },
      {
        q: 'Are you affiliated with any pharmaceutical manufacturer?',
        a: [
          'No. We have no affiliation, endorsement, license or supply relationship with any pharmaceutical manufacturer or brand owner. Compound names used on this site describe packaging applications only.',
        ],
      },
      {
        q: 'Can you tell me whether my product is legal to sell?',
        a: [
          'No, and we would not attempt to. We are a packaging manufacturer. Legal, regulatory, labeling, testing, storage and distribution obligations relating to your product are entirely yours.',
        ],
      },
      {
        q: 'Will you print anything I ask for?',
        a: [
          'We print artwork customers supply and approve, but we will decline work we consider misleading — for example packaging that implies a regulatory approval that has not been granted. Beyond that, content decisions and their consequences are yours.',
        ],
      },
      {
        q: 'Where is the full disclaimer?',
        a: [
          'On the [our packaging disclaimer](/packaging-disclaimer/) page, which sets out the scope of what we supply and where responsibility rests in full.',
        ],
      },
    ],
  },
];
