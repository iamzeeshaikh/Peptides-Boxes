import type { Product } from '../types';

/**
 * Labels and extras. One product page, written around the practical
 * constraints of labelling small glass vials: panel geometry, adhesive
 * behaviour on cold glass, moisture and oil resistance, variable data,
 * and print legibility at very small sizes.
 */
export const labelProducts: Product[] = [
  {
    slug: 'custom-peptide-vial-labels',
    path: '/custom-peptide-vial-labels/',
    name: 'Custom Peptide Vial Labels',
    h1: 'Custom Peptide Vial Labels',
    category: 'peptide-vial-labels',
    summary:
      'Waterproof, oil-resistant labels sized to 2ml, 3ml, 5ml and 10ml vials, with variable data, batch fields and barcode-ready layouts.',
    intro: [
      'A vial label has less usable area than almost any other printed item in packaging, and more demands on it. It has to carry identification, batch and expiry information, often a barcode, and stay legible and attached through refrigeration, condensation and handling with gloved or damp hands.',
      'Most label problems on small vials come down to three things: a layout designed at the wrong scale, an adhesive chosen without regard to cold glass, and a barcode reduced past the point where it will scan. All three are avoidable at the specification stage.',
    ],
    images: [
      {
        file: 'custom-peptide-vial-labels-1.png',
        alt: 'Roll of black and blue peptide vial labels beside a small glass vial with the same label applied',
        caption: 'Roll format with the label applied to the vial it was sized for.',
      },
      {
        file: 'custom-peptide-vial-labels-2.png',
        alt: 'Sheet of twelve identical peptide vial labels printed with product name, lot and expiry fields',
        caption: 'Sheet format for hand application, with batch and expiry fields.',
      },
      {
        file: 'custom-peptide-vial-labels-3.png',
        alt: 'Gloved hand holding a labelled peptide vial with the printed label clearly legible',
        caption: 'Label legibility checked at the distance it is actually read from.',
      },
    ],
    sections: [
      {
        heading: 'Sizing a label to the vial',
        body: [
          'The usable label area is not the vial height. It is the height of the straight-sided section of the body, minus a small margin at the shoulder and the base — because a label that runs onto a curve will lift at the edges.',
          'The width is the circumference, less an allowance if you want a gap, or plus an overlap if you want a wrap-around. Wrap-around labels look cleaner and resist edge lifting; gap labels let you see the contents through the glass.',
        ],
        list: [
          { term: 'Labels for 2ml vials', text: 'Typically around 45–50 mm wide and 18–22 mm high on the straight body section.' },
          { term: 'Labels for 3ml vials', text: 'Typically around 48–52 mm wide and 25–30 mm high.' },
          { term: 'Labels for 5ml vials', text: 'Typically around 65–70 mm wide and 25–30 mm high.' },
          { term: 'Labels for 10ml vials', text: 'Typically around 74–80 mm wide and 30–35 mm high.' },
          { term: 'Always confirm on the vial', text: 'Shoulder radius varies between suppliers, so these are starting points, not specifications.' },
        ],
        outro: [
          'Sending a vial is far more reliable than sending dimensions, and the method for measuring one properly is described in our guide to [measuring a vial for custom packaging](/blog/how-to-measure-a-vial-for-custom-packaging/).',
        ],
      },
      {
        heading: 'Materials',
        body: [
          'The facestock — the printed material itself — determines how the label behaves in moisture, oil and handling.',
        ],
        list: [
          {
            term: 'BOPP (polypropylene) film',
            text: 'The usual choice for vials. Fully waterproof, tear-resistant, and unaffected by condensation. Available in white, clear and matte.',
          },
          {
            term: 'Polyester (PET) film',
            text: 'More rigid and more chemically resistant than BOPP. Chosen where solvents, alcohol wipes or oils will contact the label.',
          },
          {
            term: 'Vinyl',
            text: 'Highly conformable, so it handles tight vial curvature well. Softer surface, less scratch-resistant.',
          },
          {
            term: 'Coated paper',
            text: 'Lower cost and good print quality, but it will wrinkle and delaminate in damp conditions. Only appropriate for dry, short-life applications.',
          },
          {
            term: 'Synthetic paper',
            text: 'A paper-look material that is genuinely water-resistant — useful when a matte, uncoated appearance is wanted without the fragility of paper.',
          },
        ],
      },
      {
        heading: 'Moisture, oil and abrasion resistance',
        body: [
          'These are three separate requirements and they are met in different ways.',
        ],
        list: [
          { term: 'Moisture', text: 'Solved by the facestock. A film label is waterproof; a paper label is not, whatever is printed on it.' },
          { term: 'Oil and solvent', text: 'Solved by the facestock and the overlaminate. PET with a laminate resists alcohol wipes far better than uncoated BOPP.' },
          { term: 'Abrasion', text: 'Solved by an overlaminate or a UV varnish. Print alone rubs off under repeated handling.' },
          { term: 'Overlaminate', text: 'A clear film applied over the printed label. The most reliable protection, and it adds a small amount of thickness.' },
          { term: 'UV varnish', text: 'A cured coating. Thinner than a laminate and cheaper, with slightly less protection.' },
        ],
      },
      {
        heading: 'Adhesive selection',
        body: [
          'Adhesive is the choice most often made by default and most often responsible for labels failing.',
        ],
        list: [
          {
            term: 'Permanent adhesive',
            text: 'The standard. Bonds strongly to glass and is not intended to be removed cleanly.',
          },
          {
            term: 'Removable adhesive',
            text: 'Peels away without residue. Used for temporary identification, inventory marking or trial labelling.',
          },
          {
            term: 'Cold-temperature adhesive',
            text: 'Formulated to bond at low temperatures. Standard permanent adhesives can fail if applied to an already-cold vial.',
          },
          {
            term: 'Freezer-grade adhesive',
            text: 'For labels that must remain attached at sustained sub-zero temperatures.',
          },
          {
            term: 'Tamper-evident adhesive',
            text: 'A facestock and adhesive combination that fragments or leaves a void pattern if the label is lifted.',
          },
        ],
        outro: [
          'The single most important question is the temperature of the vial at the moment the label is applied — not the storage temperature afterwards. Tell us both, and we will specify accordingly.',
        ],
      },
      {
        heading: 'Roll and sheet formats',
        list: [
          {
            term: 'Roll labels',
            text: 'Wound on a core for applicator machines or hand dispensers. Required for any automated application, and more economical at volume.',
          },
          {
            term: 'Sheet labels',
            text: 'Laid out on flat sheets for hand application. Practical for short runs, small batches and laboratory use.',
          },
          { term: 'Core size and winding direction', text: 'Specified to match your applicator; getting this wrong stops a line.' },
          { term: 'Labels per roll', text: 'Set against your run length and how often you want to change rolls.' },
          { term: 'Gap and pitch', text: 'The spacing between labels, which the applicator sensor uses to index.' },
        ],
      },
      {
        heading: 'Variable data printing',
        body: [
          'Variable data means each label in a run can carry different content while sharing one design — the mechanism behind batch coding, sequential numbering and per-unit identifiers.',
        ],
        list: [
          { term: 'Batch and lot numbers', text: 'Printed per batch, or per label where each unit is individually tracked.' },
          { term: 'Expiry and manufacture dates', text: 'Printed as part of the label rather than overprinted later.' },
          { term: 'Sequential numbering', text: 'For course packs where each vial has a position, or for unit-level traceability.' },
          { term: 'Serialised codes', text: 'Unique codes per label, supplied by you as a data file.' },
          { term: 'Product name variation', text: 'One design across a set, with the product name changing per position.' },
        ],
        outro: [
          'Where each vial in a multi-vial course needs its own number, variable data on the label is far more practical than printing positions on the box — this is one of the main reasons [4-vial kit boxes](/4-vial-kit-boxes/) work well with sequenced labels.',
        ],
      },
      {
        heading: 'Batch, lot and expiry areas',
        list: [
          { term: 'Printed blank fields', text: 'Boxed areas left empty for handwriting or overprinting at your facility.' },
          { term: 'Thermal transfer zone', text: 'An area of facestock left free of laminate so an inline printer can mark it.' },
          { term: 'Pre-printed variable data', text: 'Values printed during label production, requiring no equipment at your end.' },
          { term: 'Field sizing', text: 'Large enough to write in legibly — a common oversight on small labels.' },
        ],
      },
      {
        heading: 'Barcodes and QR codes',
        body: [
          'A small vial label is exactly where barcodes fail, so this deserves specific attention.',
        ],
        list: [
          { term: 'Minimum magnification', text: 'Every symbology has one. Reducing below it causes scan failures that only appear later, at point of use.' },
          { term: 'Quiet zone', text: 'The clear margin either side of the code. Crowding it with other content is a common cause of failure.' },
          { term: 'Curvature', text: 'A linear barcode wrapped around a small-diameter vial distorts. Orienting the bars parallel to the vial axis helps considerably.' },
          { term: 'QR and 2D codes', text: 'Tolerate curvature better than linear barcodes and fit a small square area more efficiently.' },
          { term: 'Contrast', text: 'Dark bars on a light ground. Coloured or reversed codes scan unreliably.' },
        ],
        outro: [
          'We will flag a code that looks likely to fail at proofing. Verifying that the code is correct, registered to you and appropriate for your market is your responsibility.',
        ],
      },
      {
        heading: 'Legibility and print quality on a small label',
        list: [
          { text: 'Solid dark text on a light ground survives reduction better than light text reversed out of dark.' },
          { text: 'Avoid fine hairline rules and very light typeface weights, which can break up at small sizes.' },
          { text: 'Matte laminates reduce glare and are easier to read under strong lighting than gloss.' },
          { text: 'Leave more space around critical text than the layout appears to need — labels are read quickly, not studied.' },
          { text: 'Check the printed proof at arm\'s length, not at 400% on a screen.' },
        ],
      },
      {
        heading: 'Tamper-evident options',
        list: [
          { term: 'Destructible vinyl', text: 'Fragments into small pieces if removal is attempted.' },
          { term: 'Void-pattern facestock', text: 'Leaves a visible pattern on the glass and on the label when lifted.' },
          { term: 'Perforated seal labels', text: 'Applied across a closure so opening tears the label.' },
          { term: 'Security overlaminate', text: 'A laminate that cannot be removed without visible damage.' },
        ],
        outro: [
          'Whether tamper evidence is needed for your product, and what form satisfies that need, is a determination for you and your regulatory advisers.',
        ],
      },
      {
        heading: 'Artwork setup for vial labels',
        list: [
          { text: 'Work on the label die line we supply, at 100% scale.' },
          { text: 'Keep all critical content at least 2 mm inside the label edge, more on a wrap-around.' },
          { text: 'Extend background colour 2 mm beyond the die line on every edge.' },
          { text: 'Supply barcodes as vector artwork, not as placed images.' },
          { text: 'Outline all fonts and supply as print-ready PDF, with any spot colours named explicitly.' },
          { text: 'If a thermal transfer zone is needed, mark it clearly as a separate layer.' },
        ],
        outro: [
          'The complete file specification, including how we handle spot colours and separations, is on the [artwork guidelines for print files](/artwork-guidelines/) page.',
        ],
      },
      {
        heading: 'Regulatory responsibility',
        body: [
          'This needs stating plainly, because labels are where the misunderstanding is most costly.',
        ],
        list: [
          { text: 'Labels supplied by Peptides Boxes do not make any product compliant with any regulation.' },
          { text: 'We do not review label content for mandatory statements, warnings, symbols or identifiers.' },
          { text: 'We do not verify barcode registration, product identifiers or claims.' },
          { text: 'Reviewing and approving the final label content, and its suitability for your market, is your responsibility.' },
          { text: 'We check files for production issues only — resolution, bleed, colour, code sizing risk.' },
        ],
      },
      {
        heading: 'Ordering labels',
        list: [
          { term: '1. Send a vial', text: 'Label sizing comes from the straight body section, which has to be measured on the real thing.' },
          { term: '2. State the conditions', text: 'Application temperature, storage temperature, and anything the label will contact.' },
          { term: '3. Format', text: 'Roll or sheet, and if roll, the core size and winding direction your applicator needs.' },
          { term: '4. Proof and printed sample', text: 'A printed sample applied to a real vial, checked at reading distance.' },
          { term: '5. Production', text: 'Printed, laminated, die-cut, and supplied on rolls or sheets.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Sample labels are applied to a real vial and checked for edge lift at the shoulder.' },
          { text: 'Adhesion is checked at the stated application temperature, not at room temperature only.' },
          { text: 'Barcode print quality and contrast are inspected.' },
          { text: 'Variable data is verified against the supplied data file at intervals through the run.' },
          { text: 'Die-cut registration to print is monitored, since a shifted cut is immediately visible on a small label.' },
        ],
      },
      {
        heading: 'Delivery',
        list: [
          { text: 'Roll labels are supplied on the specified core, wound in the specified direction, in counted rolls.' },
          { text: 'Sheet labels are supplied flat in counted packs.' },
          { text: 'Labels are packed to avoid edge damage, which causes application faults.' },
          { text: 'Nationwide delivery across the United States.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Custom printed labels for peptide and diluent vials' },
      { label: 'Vial sizes covered', value: '2ml, 3ml, 5ml, 10ml and larger multi-dose formats' },
      { label: 'Facestock', value: 'BOPP film, PET film, vinyl, coated paper, synthetic paper' },
      { label: 'Protection', value: 'Clear overlaminate or UV varnish for oil, solvent and abrasion resistance' },
      { label: 'Adhesives', value: 'Permanent, removable, cold-temperature, freezer-grade, tamper-evident' },
      { label: 'Formats', value: 'Roll (core size and winding direction to your applicator) or sheet' },
      { label: 'Variable data', value: 'Batch, lot, expiry, sequential numbering, serialised codes, per-position naming' },
      { label: 'Code support', value: 'Linear barcodes and 2D/QR codes, supplied as vector artwork by the customer' },
      { label: 'Tamper evidence', value: 'Destructible vinyl, void-pattern facestock, perforated seal labels, security overlaminate' },
      { label: 'Regulatory position', value: 'Labels do not confer compliance; content review and approval is the customer\'s responsibility' },
    ],
    faqs: [
      {
        q: 'What size label fits a 2ml vial?',
        a: [
          'Commonly around 45–50 mm wide by 18–22 mm high, but this depends on where the shoulder radius begins on your specific vial. Send us one and we will size the label to the straight section rather than to a nominal figure.',
        ],
      },
      {
        q: 'Which material should I choose for a vial that will be refrigerated?',
        a: [
          'A film facestock — BOPP or PET — because condensation will destroy a paper label. The more important choice is the adhesive: if the vial is cold when the label is applied, a standard permanent adhesive may not bond and a cold-temperature grade is needed.',
        ],
      },
      {
        q: 'Will these labels make my product FDA compliant?',
        a: [
          'No. A label is a printed component. It does not make a product compliant with any regulation. Determining what your labelling must contain, and whether your product may lawfully be supplied, is your responsibility and should be reviewed by someone qualified for your market.',
        ],
      },
      {
        q: 'Do you check that my label content is correct?',
        a: [
          'No. We check files for production issues — resolution, bleed, colour space, barcode sizing risk. We do not review content for mandatory statements, warnings, symbols or claims.',
        ],
      },
      {
        q: 'Why does my barcode fail to scan on a small vial?',
        a: [
          'Usually one of three reasons: it has been reduced below the minimum magnification for its symbology, the quiet zone either side has been crowded, or it is wrapped around too tight a curve. Orienting the bars parallel to the vial axis and keeping the code at its correct size solves most cases.',
        ],
      },
      {
        q: 'Can each label carry a different number?',
        a: [
          'Yes, through variable data printing. Sequential numbers, batch codes, dates or serialised identifiers can all vary per label within a single run, from a data file you supply.',
        ],
      },
      {
        q: 'Should I choose roll or sheet labels?',
        a: [
          'Roll if you apply by machine, or if the volume is high enough that hand-peeling sheets becomes impractical. Sheet for short runs, small batches and laboratory use. If you choose roll, tell us your applicator core size and winding direction.',
        ],
      },
      {
        q: 'What is an overlaminate and do I need one?',
        a: [
          'A clear film applied over the printed label. It resists oils, alcohol wipes and abrasion far better than ink alone. If the label will be handled repeatedly or wiped, it is worth the small extra cost.',
        ],
      },
      {
        q: 'Can labels be removable?',
        a: [
          'Yes. A removable adhesive peels away from glass without residue, which suits temporary identification and inventory marking. It is not appropriate where the label must stay attached for the life of the product.',
        ],
      },
      {
        q: 'Can you match label colours to my carton?',
        a: [
          'Yes, and producing both together is the reliable way to do it. Different substrates reproduce colour differently, so a spot colour reference and a physical sample are both worth having.',
        ],
      },
      {
        q: 'Do you supply the vials the labels go on?',
        a: [
          'No. We produce printed labels, cartons and inserts. Vials, closures and contents are sourced by you.',
        ],
      },
    ],
    related: [
      {
        path: '/2ml-peptide-vial-boxes/',
        title: '2ml Peptide Vial Boxes',
        why: 'The smallest label panel we work with, and the format where layout matters most.',
      },
      {
        path: '/4-vial-kit-boxes/',
        title: '4-Vial Kit Boxes',
        why: 'Sequenced labels are what let four identical-looking vials be told apart.',
      },
      {
        path: '/artwork-guidelines/',
        title: 'Artwork Guidelines',
        why: 'Barcode setup and die line conventions are where most label files go wrong.',
      },
      {
        path: '/luxury-peptide-packaging/',
        title: 'Luxury Peptide Packaging',
        why: 'A premium box is undermined at the moment of opening by an ordinary vial label.',
      },
    ],
    cta: {
      heading: 'Send a vial, get a labelled sample back',
      body: 'Tell us the application temperature and what the label will contact. We will specify a facestock and adhesive, print a sample, apply it to your vial and send it back.',
      button: 'Request a label sample',
    },
    seo: {
      title: 'Custom Peptide Vial Labels | Waterproof & Variable Data',
      description:
        'Custom peptide vial labels for 2ml to 10ml vials in waterproof BOPP, PET and vinyl, with cold-temperature adhesives, variable data and barcode-ready layouts.',
    },
    facets: {
      vialSizes: ['2ml', '3ml', '5ml', '10ml', '30ml'],
      capacity: 'Roll or sheet',
      boxStyle: 'Label product',
      materials: ['BOPP film', 'PET film', 'Vinyl', 'Coated paper', 'Synthetic paper'],
      inserts: ['Permanent adhesive', 'Removable adhesive', 'Cold-temperature adhesive', 'Freezer-grade adhesive', 'Tamper-evident'],
      printing: ['CMYK', 'PMS', 'Variable data', 'Sequential numbering', 'Barcode and QR'],
      finishes: ['Gloss overlaminate', 'Matte overlaminate', 'UV varnish', 'Uncoated'],
    },
  },
];
