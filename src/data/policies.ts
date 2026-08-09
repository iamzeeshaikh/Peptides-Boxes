import type { Section } from './types';

export interface Policy {
  slug: string;
  path: string;
  title: string;
  h1: string;
  intro: string[];
  sections: Section[];
  seo: { title: string; description: string };
}

/**
 * Policy pages.
 *
 * These describe how Peptides Boxes operates. They deliberately avoid
 * inventing a governing jurisdiction, a registered entity, a physical
 * address or statutory references that have not been confirmed — the
 * placeholders that need completing before launch are called out in the
 * README rather than filled with plausible-looking fiction.
 */
export const policies: Policy[] = [
  {
    slug: 'privacy-policy',
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    h1: 'Privacy Policy',
    intro: [
      'This policy explains what information Peptides Boxes collects through this website, why we collect it, and what we do with it.',
      'The short version: we collect what you send us in an enquiry, we use it to answer that enquiry, and there is currently no analytics, advertising or tracking of any kind on this site.',
    ],
    sections: [
      {
        heading: 'What we collect',
        list: [
          {
            term: 'Enquiry details',
            text: 'What you type into the quote form or send us by email — name, business email, phone number if given, company name, and the packaging details you provide.',
          },
          {
            term: 'Artwork files',
            text: 'Any file you attach to an enquiry or send us subsequently.',
          },
          {
            term: 'Technical request data',
            text: 'Our hosting provider records standard server information such as IP address and user agent for security and rate limiting. We do not combine this with enquiry data.',
          },
        ],
        outro: [
          'We do not collect payment card details through this website, and we do not ask for personal information beyond what is needed to reply to you.',
        ],
      },
      {
        heading: 'What we do not do',
        list: [
          { text: 'We do not run analytics, advertising pixels or behavioural tracking on this site.' },
          { text: 'We do not set marketing or advertising cookies.' },
          { text: 'We do not sell, rent or trade personal information.' },
          { text: 'We do not add enquirers to a marketing list without an explicit request.' },
        ],
        outro: [
          'If analytics is added in future, this page will be updated first and any non-essential tracking will respect consent where that is legally required.',
        ],
      },
      {
        heading: 'Cookies',
        body: [
          'This site does not set cookies for analytics, advertising or profiling.',
        ],
        list: [
          { term: 'Essential only', text: 'Any storage used is limited to what the site needs to function, such as remembering a preference you have set.' },
          { term: 'No third-party trackers', text: 'No advertising networks, social pixels or session recording tools are loaded.' },
          { term: 'Third-party fonts', text: 'Fonts are self-hosted and served from this domain, so no request is made to a font provider when you visit.' },
        ],
      },
      {
        heading: 'Why we use your information',
        list: [
          { term: 'To answer your enquiry', text: 'Preparing a specification, a quote, a die line or a sample.' },
          { term: 'To fulfil an order', text: 'Producing and delivering packaging you have ordered.' },
          { term: 'To keep records', text: 'Retaining the approved artwork, specification and sample against a job so a reorder reproduces it.' },
          { term: 'To protect the site', text: 'Rate limiting and abuse prevention on the quote endpoint.' },
        ],
      },
      {
        heading: 'Who we share it with',
        body: [
          'We share personal information only where it is necessary to do the work you have asked for.',
        ],
        list: [
          { term: 'Hosting and infrastructure providers', text: 'Who operate the servers this site runs on.' },
          { term: 'Email delivery providers', text: 'Who transmit enquiry messages to us.' },
          { term: 'Carriers', text: 'Who need a delivery address to deliver an order.' },
          { term: 'Nobody else', text: 'We do not pass enquiry information to third parties for their own purposes.' },
        ],
      },
      {
        heading: 'How long we keep it',
        list: [
          { term: 'Enquiries that do not become orders', text: 'Kept while there is an active conversation and for a reasonable period afterwards, then deleted.' },
          { term: 'Order records', text: 'Kept for as long as needed to support reorders and to meet record-keeping obligations.' },
          { term: 'Artwork files', text: 'Retained against the job so a repeat run can reproduce it, unless you ask us to delete them.' },
        ],
      },
      {
        heading: 'Your choices',
        list: [
          { text: 'You can ask what information we hold about you.' },
          { text: 'You can ask us to correct anything that is wrong.' },
          { text: 'You can ask us to delete your enquiry data, subject to any records we are required to keep.' },
          { text: 'You can withdraw consent to be contacted at any time.' },
        ],
        outro: [
          'Requests should be sent through the [contact our packaging team](/contact/) and we will respond within a reasonable period. Depending on where you live, you may have additional statutory rights, and we will honour those where they apply.',
        ],
      },
      {
        heading: 'Security',
        list: [
          { text: 'The site is served over HTTPS with a strict content security policy.' },
          { text: 'The quote endpoint validates and sanitises all input server-side, restricts upload file types and sizes, and is rate limited.' },
          { text: 'Credentials for email delivery are held in environment variables and are never exposed in the browser.' },
          { text: 'No secrets, keys or internal paths are included in the published site.' },
        ],
      },
      {
        heading: 'Changes to this policy',
        body: [
          'If we change how we handle information — for example by adding analytics — we will update this page before the change takes effect, and the revision date below will change with it.',
        ],
      },
    ],
    seo: {
      title: 'Privacy Policy | Peptides Boxes',
      description:
        'What information Peptides Boxes collects through this website, how it is used, who it is shared with, and how long it is kept. No analytics or tracking.',
    },
  },

  {
    slug: 'terms-and-conditions',
    path: '/terms-and-conditions/',
    title: 'Terms and Conditions',
    h1: 'Terms and Conditions',
    intro: [
      'These terms cover use of this website and the general basis on which Peptides Boxes supplies custom packaging. Specific commercial terms — price, quantity, tooling charges, schedule and payment terms — are set out in the quote for each job and take precedence over anything general said here.',
    ],
    sections: [
      {
        heading: 'What we supply',
        body: [
          'Peptides Boxes manufactures custom packaging: folding cartons, rigid boxes, sleeves and trays, die-cut and foam inserts, formed trays, printed labels and corrugated shipping packaging.',
        ],
        list: [
          { text: 'Everything supplied is empty packaging. No peptide, medication, compound, vial, closure, diluent, coolant or vial content of any kind is included with any order.' },
          { text: 'We do not fill, seal, assemble or store product on behalf of customers.' },
          { text: 'We are not affiliated with, endorsed by or licensed by any pharmaceutical manufacturer or brand owner.' },
        ],
        outro: [
          'The full scope statement is on the [our packaging disclaimer](/packaging-disclaimer/) page and forms part of these terms.',
        ],
      },
      {
        heading: 'Quotes',
        list: [
          { term: 'Quotes are specification-based', text: 'They reflect the structure, materials, finishing, insert and quantity described, and change if any of those change.' },
          { term: 'Validity', text: 'Each quote states how long it is valid for. Material and freight costs move, so an expired quote may be re-issued at a different figure.' },
          { term: 'Tooling', text: 'Where a die, foil block or tray tool is required, that one-off cost is stated separately rather than absorbed into the unit price.' },
          { term: 'Quantity affects unit price', text: 'Setup costs are spread across the run, so changing quantity changes the per-unit figure.' },
        ],
      },
      {
        heading: 'Artwork and approval',
        list: [
          { term: 'You supply the artwork', text: 'We supply the die line, structural advice and preflight. We do not provide graphic design.' },
          { term: 'Preflight covers production only', text: 'Bleed, resolution, colour space, fold clearance, registration risk, barcode sizing and separations.' },
          { term: 'Content is your responsibility', text: 'We do not review artwork for accuracy, claims, mandatory statements, warnings, symbols or regulatory requirements.' },
          { term: 'Approval is binding', text: 'Once you approve a proof or a physical sample, that becomes the production reference. Changes after approval may incur cost.' },
          { term: 'You warrant your rights', text: 'By supplying artwork you confirm you have the right to use every element in it, including images, fonts and trade marks.' },
        ],
      },
      {
        heading: 'Production tolerances',
        body: [
          'Custom packaging is manufactured to tolerances rather than to absolutes, and these are normal across the industry.',
        ],
        list: [
          { term: 'Colour', text: 'Small variation between runs is inherent to process printing. Spot colours reduce it substantially but do not eliminate it.' },
          { term: 'Dimension', text: 'Cutting and creasing operate within a tolerance; panels will be within it, not identical to a drawing.' },
          { term: 'Quantity', text: 'Print runs can over- or under-deliver slightly against the ordered quantity. The tolerance is stated on the quote.' },
          { term: 'Materials', text: 'Board shade and texture vary marginally between mill batches.' },
        ],
      },
      {
        heading: 'Delivery',
        list: [
          { text: 'We ship to business and residential addresses across the United States.' },
          { text: 'Transit times depend on the carrier and are estimates, not guarantees. We do not offer guaranteed delivery dates.' },
          { text: 'Risk passes on delivery to the address you supply.' },
          { text: 'You are responsible for providing a correct and accessible delivery address.' },
        ],
        outro: [
          'Dispatch and delivery detail is on the [our shipping policy](/shipping-policy/) page.',
        ],
      },
      {
        heading: 'Your obligations',
        list: [
          { text: 'You are responsible for determining whether your product may lawfully be manufactured, supplied, marketed, stored and shipped.' },
          { text: 'You are responsible for all labelling content and for any regulatory approvals your product requires.' },
          { text: 'You are responsible for validating any packed configuration for thermal or transit performance.' },
          { text: 'You must not send us filled vials, medications, compounds or any regulated material. Such items will be refused.' },
        ],
      },
      {
        heading: 'Work we will decline',
        body: [
          'We reserve the right to decline or stop work where, in our reasonable judgement, artwork or a request would be misleading or unlawful — for example packaging that implies a regulatory approval that has not been granted, or that impersonates another company.',
        ],
      },
      {
        heading: 'Liability',
        list: [
          { text: 'Our liability in relation to any order is limited to the value of that order.' },
          { text: 'We are not liable for losses arising from artwork content, regulatory outcomes, or the suitability of packaging for a use we were not told about.' },
          { text: 'We are not liable for indirect or consequential loss, including lost profit or lost business.' },
          { text: 'Nothing in these terms excludes liability that cannot lawfully be excluded.' },
        ],
      },
      {
        heading: 'Website use',
        list: [
          { text: 'Content on this site is provided for general information about packaging and does not constitute medical, legal or regulatory advice.' },
          { text: 'Text, images and structural content on this site belong to Peptides Boxes unless stated otherwise.' },
          { text: 'You may not scrape, republish or reuse site content commercially without permission.' },
          { text: 'Product photography shows packaging formats; any brand names, codes or text visible on packaging or vials in those images are illustrative and do not indicate any affiliation or product supply.' },
        ],
      },
      {
        heading: 'Governing terms',
        body: [
          'The governing law and jurisdiction for a supply contract are stated on the quote and order documentation for that job. If you need that confirmed before ordering, ask and we will set it out in writing.',
        ],
      },
    ],
    seo: {
      title: 'Terms and Conditions | Peptides Boxes',
      description:
        'The basis on which Peptides Boxes supplies custom packaging — quotes, artwork approval, production tolerances, delivery, obligations and liability.',
    },
  },

  {
    slug: 'shipping-policy',
    path: '/shipping-policy/',
    title: 'Shipping Policy',
    h1: 'Shipping Policy',
    intro: [
      'How your packaging order is prepared, dispatched and delivered. This page is about the shipment of packaging from us to you — not about how you should ship your own product, which is covered on the [peptide shipping boxes](/peptide-shipping-boxes/) page.',
    ],
    sections: [
      {
        heading: 'Where we ship',
        list: [
          { text: 'Business and residential addresses across the United States.' },
          { text: 'There is no minimum order value for delivery, and no regional restriction.' },
          { text: 'For destinations outside the United States, ask before ordering — it may be possible, but freight and lead time are quoted case by case.' },
        ],
      },
      {
        heading: 'How components are packed',
        list: [
          { term: 'Folding cartons', text: 'Flat, banded in counted bundles, inside corrugated outer cases.' },
          { term: 'Paperboard inserts and partitions', text: 'Flat, in the same shipment as the cartons they belong to.' },
          { term: 'Foam inserts', text: 'Cut to size, interleaved to prevent compression marking, loose or pre-fitted as agreed.' },
          { term: 'Formed trays', text: 'Nested in counted stacks. These take significant volume, so plan storage before ordering.' },
          { term: 'Rigid and two-piece boxes', text: 'Assembled, nested, with protective layers between them so wraps do not scuff.' },
          { term: 'Labels', text: 'On the specified core and winding direction for roll formats, or flat in counted packs for sheets.' },
        ],
      },
      {
        heading: 'Lead times',
        body: [
          'Lead time is quoted per job rather than published as a single figure, because it varies with structure, tooling and finishing.',
        ],
        list: [
          { term: 'What extends it', text: 'New tooling, multiple finishing passes, rigid construction, formed tray production and sample rounds.' },
          { term: 'What shortens it', text: 'A repeat run against an existing die line with approved artwork and a retained reference sample.' },
          { term: 'What is outside our control', text: 'Carrier transit time, weather disruption and address access issues.' },
          { term: 'The clock starts at approval', text: 'Production scheduling begins when artwork and, where applicable, the physical sample are approved.' },
        ],
      },
      {
        heading: 'Delivery estimates, not guarantees',
        body: [
          'We give estimated dispatch and transit windows and we do not guarantee delivery dates. Transit is carried out by third-party carriers whose performance we do not control.',
        ],
        list: [
          { text: 'If you are working to a fixed deadline, tell us at the quote stage rather than after ordering.' },
          { text: 'Where a deadline is genuinely immovable, build slack in — a sample round is common and it takes time.' },
          { text: 'We will tell you honestly if a schedule looks unrealistic rather than accepting it and hoping.' },
        ],
      },
      {
        heading: 'Checking a delivery',
        list: [
          { text: 'Check the outer cases for damage before signing, and note any damage on the carrier paperwork.' },
          { text: 'Check the quantity against the delivery note. Print runs carry a stated over- or under-delivery tolerance.' },
          { text: 'Check a sample of the actual product against your approved reference, not just the outer packaging.' },
          { text: 'Report any problem promptly with photographs — it is far easier to resolve while the shipment is intact.' },
        ],
        outro: [
          'What happens if something is wrong is set out on the [refund and revision policy](/refund-revision-policy/) page.',
        ],
      },
      {
        heading: 'Storage after delivery',
        body: [
          'Packaging is a hygroscopic material and it behaves differently depending on where it is kept.',
        ],
        list: [
          { term: 'Humid storage', text: 'Board takes up moisture, loses stiffness and compression strength, and friction lids loosen.' },
          { term: 'Very dry storage', text: 'Board becomes brittle and creases crack more readily when erected.' },
          { term: 'Cold storage', text: 'Let stock reach room temperature before erecting it; cold board cracks at the fold.' },
          { term: 'Keep it flat and off the floor', text: 'Flat cartons stored on edge or unevenly will take a set.' },
        ],
      },
      {
        heading: 'What we will not ship',
        list: [
          { text: 'We do not ship peptides, medications, compounds, filled vials, diluent or coolant. We never have any of these in our possession.' },
          { text: 'We do not accept inbound shipments of filled vials or regulated materials. Send empty vials only.' },
        ],
      },
    ],
    seo: {
      title: 'Shipping Policy | Peptides Boxes',
      description:
        'How packaging orders are packed and dispatched, what lead times depend on, how to check a delivery, and how to store packaging after it arrives.',
    },
  },

  {
    slug: 'refund-revision-policy',
    path: '/refund-revision-policy/',
    title: 'Refund and Revision Policy',
    h1: 'Refund and Revision Policy',
    intro: [
      'Custom packaging is made to a specification you approve, so the position on changes and returns is different from stock goods. This page sets out what is covered, what is not, and how to raise a problem.',
    ],
    sections: [
      {
        heading: 'Revisions before production',
        body: [
          'Changes are inexpensive up to the point where production starts, and this is deliberately the stage where we encourage you to be fussy.',
        ],
        list: [
          { term: 'Artwork revisions', text: 'We work through revisions until the file is production-ready, at no additional charge.' },
          { term: 'Specification changes', text: 'Structure, material, insert and finishing can be changed before production. The quote is revised to match.' },
          { term: 'Changes that need new tooling', text: 'A different die line, a new foil block or a new tray tool is a separate cost, and we say so before proceeding rather than afterwards.' },
          { term: 'Sample rounds', text: 'If a sample is not right, we adjust and make another. That is what the stage is for.' },
        ],
      },
      {
        heading: 'After you approve',
        body: [
          'Approving a proof or a physical sample makes it the production reference. Once production has begun, the job is being manufactured to that reference and changes are no longer possible without starting again.',
        ],
        list: [
          { text: 'Approval means the artwork, colour, structure and fit have been accepted.' },
          { text: 'Cancellation after production has started is charged for work completed and materials committed.' },
          { text: 'Tooling already produced is chargeable regardless of whether the run proceeds.' },
        ],
      },
      {
        heading: 'What we will put right',
        body: [
          'If we have not delivered what was approved, we will remake it or credit it. That is the straightforward case and we do not argue about it.',
        ],
        list: [
          { term: 'Manufacturing defect', text: 'Cracked creases, failed glue seams, mis-registered print, incorrect cutting.' },
          { term: 'Wrong specification', text: 'Board, insert, finish or structure different from what was quoted and approved.' },
          { term: 'Colour outside tolerance', text: 'Measured against the approved proof or retained reference sample.' },
          { term: 'Insert fit failure', text: 'Where an insert does not hold the vial it was fit-tested against.' },
          { term: 'Short delivery', text: 'Beyond the stated quantity tolerance.' },
        ],
      },
      {
        heading: 'What is not covered',
        body: [
          'Being clear about this in advance avoids a difficult conversation later.',
        ],
        list: [
          { term: 'Approved artwork errors', text: 'Typographic errors, wrong codes or incorrect content in a file you approved. Preflight checks production issues, not content.' },
          { term: 'Normal tolerances', text: 'Small colour, dimensional and quantity variation within the stated tolerance is inherent to custom manufacture.' },
          { term: 'Change of mind', text: 'Custom packaging cannot be resold, so a completed order made to your approved specification is not returnable.' },
          { term: 'Vial changes after tooling', text: 'If the vial changes after the insert was cut, new tooling is chargeable.' },
          { term: 'Storage damage', text: 'Board damaged by moisture, heat or poor storage after delivery.' },
          { term: 'Regulatory outcomes', text: 'We do not review content for compliance and cannot be responsible for regulatory consequences of approved artwork.' },
        ],
      },
      {
        heading: 'How to raise a problem',
        list: [
          { term: '1. Tell us promptly', text: 'Ideally while the shipment is still intact and unopened cases remain.' },
          { term: '2. Send photographs', text: 'Of the defect, the batch, and the outer case if it is a transit issue.' },
          { term: '3. Keep the goods', text: 'Do not discard or return anything until we have agreed what happens. We may need samples back.' },
          { term: '4. Quote the job reference', text: 'It lets us compare against the retained approved sample immediately.' },
        ],
        outro: [
          'Raise it through the [contact our packaging team](/contact/) and it will be routed to the person who ran the job.',
        ],
      },
      {
        heading: 'How we resolve it',
        list: [
          { term: 'Remake', text: 'The usual outcome, and generally the fastest.' },
          { term: 'Partial credit', text: 'Where part of a delivery is affected and the rest is usable.' },
          { term: 'Full credit', text: 'Where the delivery cannot be used at all.' },
          { term: 'Specification change', text: 'Where the problem reveals a design issue, we change the specification for future runs at no charge.' },
        ],
      },
      {
        heading: 'The best protection against all of this',
        body: [
          'Approve from a physical sample rather than from a screen. A loaded sample tells you whether the vial stays put, whether the box closes properly, how the finish feels and whether the colour is right — none of which a digital proof can show. It is the cheapest insurance in the whole process.',
        ],
        outro: [
          'The stage-by-stage sequence, and where each kind of problem is cheapest to catch, is on the [how to order](/how-to-order/) page.',
        ],
      },
    ],
    seo: {
      title: 'Refund and Revision Policy | Peptides Boxes',
      description:
        'What can be changed and when, what we will remake or credit, what is not covered on custom-made packaging, and how to raise a problem with an order.',
    },
  },

  {
    slug: 'packaging-disclaimer',
    path: '/packaging-disclaimer/',
    title: 'Packaging Disclaimer',
    h1: 'Packaging Disclaimer',
    intro: [
      'This page states, without qualification, what Peptides Boxes is and what it is not. It applies to every page on this site, including product pages that reference compound names.',
    ],
    sections: [
      {
        heading: 'The core statement',
        body: [
          'Peptides Boxes supplies custom empty packaging, inserts, labels and related packaging components. We do not manufacture, sell, prescribe or distribute peptides, medications or vial contents. Customers are responsible for ensuring that their products, labeling, marketing, storage and distribution comply with all applicable laws, regulations and industry requirements.',
        ],
      },
      {
        heading: 'What is in an order from us',
        list: [
          { text: 'Folding cartons, rigid boxes, sleeves, trays and display units.' },
          { text: 'Die-cut paperboard inserts, partitions, EVA foam inserts, formed trays and moulded pulp.' },
          { text: 'Printed pressure-sensitive labels on rolls or sheets.' },
          { text: 'Corrugated shipping cases, insulated mailers, thermal liners and dividers.' },
        ],
        outro: [
          'That is the complete list. Every item is empty and inert.',
        ],
      },
      {
        heading: 'What is never in an order from us',
        list: [
          { text: 'Peptides, medications, compounds or active ingredients of any kind.' },
          { text: 'Filled vials, or vials of any kind — we supply packaging for vials, not vials themselves.' },
          { text: 'Closures, stoppers, seals or crimp caps.' },
          { text: 'Diluent, bacteriostatic water, solvents or any liquid.' },
          { text: 'Syringes, needles, ampoules or medical devices.' },
          { text: 'Gel packs, refrigerants or temperature monitors.' },
        ],
      },
      {
        heading: 'Why compound names appear on this site',
        body: [
          'Several product pages reference compound names — semaglutide, tirzepatide, NAD+, glutathione, HCG and bacteriostatic water among them. These identify packaging formats, not products we supply.',
        ],
        list: [
          { text: 'Customers search for packaging by the application it serves, and these pages exist to answer those searches accurately.' },
          { text: 'Each page describes vial geometry, kit structure, label area, insert layout and secondary packaging — nothing else.' },
          { text: 'None of these pages contains medical, dosing, administration, treatment, efficacy or safety information, and none ever will.' },
          { text: 'The use of a compound name does not indicate affiliation with, endorsement by, licensing from, or supply relationship with any manufacturer or brand owner.' },
        ],
      },
      {
        heading: 'What packaging does not do',
        list: [
          { term: 'It does not create compliance', text: 'No carton, insert or label makes a product compliant with any regulation in any jurisdiction.' },
          { term: 'It does not confer approval', text: 'We make no claim of FDA approval, clearance, registration or certification, and we will not print artwork implying one that has not been granted.' },
          { term: 'It does not substitute for review', text: 'Determining what must appear on your packaging and labelling is your responsibility, and should be carried out by someone qualified for your market.' },
          { term: 'It does not guarantee thermal performance', text: 'We do not state hold times or cold-chain durations. Validation of a packed configuration is the customer\'s responsibility.' },
        ],
      },
      {
        heading: 'Terms we do not use about our packaging',
        body: [
          'Some phrases are common in packaging marketing and mean very little without precise technical definitions and verified evidence. We avoid them.',
        ],
        list: [
          { text: '"FDA approved packaging" — packaging is not approved by the FDA in the way this phrase implies.' },
          { text: '"Fully compliant packaging" — compliance attaches to a product and its labelling in a jurisdiction, not to a carton.' },
          { text: '"Pharmaceutical grade" — a term without a fixed definition in packaging, used here only where a specific verified standard is being referenced.' },
          { text: '"Guaranteed 72-hour cold chain" or similar — not stated without testing of the actual packed configuration.' },
        ],
      },
      {
        heading: 'Product photography',
        body: [
          'The photographs on this site show packaging formats and construction. Some include vials, and some of those vials carry printed labels.',
        ],
        list: [
          { text: 'Those labels are illustrative and demonstrate label placement, print quality and how a pack presents.' },
          { text: 'Any brand names, product names, codes or descriptive text visible in an image are examples of packaging design, not products offered for sale.' },
          { text: 'The presence of a labelled vial in a photograph does not indicate that Peptides Boxes supplies that vial or its contents. We do not.' },
        ],
      },
      {
        heading: 'Your responsibilities',
        body: [
          'When you buy packaging from us, the following remain entirely yours.',
        ],
        list: [
          { text: 'Determining whether your product may lawfully be manufactured, supplied, marketed, stored and shipped.' },
          { text: 'All labelling content, including mandatory statements, warnings, symbols and identifiers.' },
          { text: 'Any regulatory approvals, registrations or notifications your product requires.' },
          { text: 'Validating any packed configuration for thermal, transit or protective performance.' },
          { text: 'Ensuring you hold the rights to any artwork, image, font or trade mark you supply to us.' },
        ],
      },
      {
        heading: 'Work we decline',
        body: [
          'We reserve the right to decline or stop work where, in our reasonable judgement, artwork or a request would be misleading or unlawful — including packaging implying a regulatory approval that has not been granted, packaging impersonating another company, and packaging carrying claims we consider clearly unsupportable.',
        ],
      },
      {
        heading: 'Nothing here is advice',
        body: [
          'Everything on this website, including the guides and technical notes, is general information about packaging. It is not medical, legal, pharmaceutical or regulatory advice, and it should not be relied on as such. If you need advice of that kind, take it from someone qualified to give it in your jurisdiction.',
        ],
      },
    ],
    seo: {
      title: 'Packaging Disclaimer | Peptides Boxes',
      description:
        'Peptides Boxes supplies empty custom packaging only. What is and is not included in an order, why compound names appear, and where responsibility sits.',
    },
  },

  {
    slug: 'accessibility',
    path: '/accessibility/',
    title: 'Accessibility Statement',
    h1: 'Accessibility Statement',
    intro: [
      'This site is built to meet WCAG 2.2 Level AA. This page describes what has been done, what has been tested, and how to tell us if something does not work for you.',
    ],
    sections: [
      {
        heading: 'What we have implemented',
        list: [
          { term: 'Semantic structure', text: 'Proper landmarks, one H1 per page, and a heading hierarchy that does not skip levels.' },
          { term: 'Skip link', text: 'A skip-to-content link is the first focusable element on every page.' },
          { term: 'Keyboard operation', text: 'Every interactive element — navigation panels, the mobile menu, accordions, forms — is reachable and operable by keyboard alone.' },
          { term: 'Visible focus', text: 'A high-contrast focus ring on every focusable element, never removed.' },
          { term: 'Colour contrast', text: 'Text and interface colours are chosen to meet or exceed AA contrast ratios.' },
          { term: 'Accessible forms', text: 'Every field has a persistent visible label, hints are linked with aria-describedby, and errors are announced and associated with their field.' },
          { term: 'Accordions', text: 'FAQ sections use native disclosure elements, so they work with assistive technology without custom scripting.' },
          { term: 'Reduced motion', text: 'Animation and smooth scrolling are disabled when the operating system requests reduced motion.' },
          { term: 'Descriptive links', text: 'Link text describes its destination. There are no "click here" or "read more" anchors.' },
          { term: 'Image alternatives', text: 'Alt text describes what each photograph actually shows. No important information is conveyed by image alone.' },
          { term: 'Tap targets', text: 'Interactive controls are sized for comfortable touch use.' },
          { term: 'Text resizing', text: 'Layouts use relative units and reflow without loss of content up to 200% zoom.' },
        ],
      },
      {
        heading: 'How it has been tested',
        list: [
          { text: 'Keyboard-only navigation through every page type and every interactive component.' },
          { text: 'Automated accessibility checks across representative pages of each type.' },
          { text: 'Heading hierarchy and landmark structure verified programmatically across the whole site.' },
          { text: 'Layout checked at desktop, tablet and mobile breakpoints for horizontal overflow.' },
          { text: 'Colour contrast checked against the palette used site-wide.' },
        ],
      },
      {
        heading: 'Known limitations',
        body: [
          'We would rather list these than claim a perfect record.',
        ],
        list: [
          { text: 'Product photography is decorative in card layouts, where the product name adjacent to the image carries the information.' },
          { text: 'The specification table on product pages scrolls horizontally on narrow screens. It is keyboard-scrollable and the content is also described in the page text.' },
          { text: 'We have not carried out testing with every combination of assistive technology and browser. If you use one that does not work well here, we would like to know.' },
        ],
      },
      {
        heading: 'What we deliberately avoid',
        list: [
          { text: 'Carousels that hide content or move without user action.' },
          { text: 'Modal popups on page load.' },
          { text: 'Countdown timers and artificial urgency.' },
          { text: 'Auto-playing video or audio.' },
          { text: 'Content that depends on hover alone to be reachable.' },
          { text: 'ARIA attributes where native HTML does the job correctly.' },
        ],
      },
      {
        heading: 'Telling us about a problem',
        body: [
          'If any part of this site is difficult or impossible for you to use, please tell us. Describe what you were trying to do, which page, and what assistive technology or browser you were using if you know it.',
        ],
        outro: [
          'Get in touch through the [contact our packaging team](/contact/). Accessibility problems are treated as defects and fixed, not logged as enhancements.',
        ],
      },
      {
        heading: 'Alternative formats',
        body: [
          'If you would prefer information from this site in another format, or would rather discuss a packaging requirement by phone or email than through a web form, contact us and we will accommodate that. The quote form is a convenience, not the only route.',
        ],
      },
    ],
    seo: {
      title: 'Accessibility Statement | Peptides Boxes',
      description:
        'How this site meets WCAG 2.2 AA — semantic structure, keyboard operation, focus visibility, accessible forms, reduced motion — and its known limitations.',
    },
  },
];

const policyBySlug = new Map(policies.map((policy) => [policy.slug, policy]));

export function getPolicy(slug: string): Policy {
  const policy = policyBySlug.get(slug);
  if (!policy) throw new Error(`Unknown policy slug: ${slug}`);
  return policy;
}
