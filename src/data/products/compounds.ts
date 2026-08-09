import type { Product } from '../types';

/**
 * Compound-specific packaging pages.
 *
 * These are packaging pages only. Each one is written around a distinct
 * packaging problem (vial format, kit structure, label real estate, storage
 * communication, secondary packaging) and contains no medical, dosing,
 * administration or efficacy content. Every page states that Peptides Boxes
 * supplies empty packaging, that compound names describe compatible
 * applications, and that regulatory responsibility sits with the customer.
 */
export const compoundProducts: Product[] = [
  {
    slug: 'semaglutide-vial-packaging-boxes',
    path: '/semaglutide-vial-packaging-boxes/',
    name: 'Semaglutide Vial Packaging Boxes',
    h1: 'Semaglutide Vial Packaging Boxes',
    category: 'compound-specific-packaging',
    summary:
      'Small-format cartons for single-dose and multi-dose vials, with the panel space and clear label areas that pharmacy and prescriber labelling demands.',
    intro: [
      'Packaging for a semaglutide vial is a small-carton problem with a large information requirement. The vial itself is usually modest — often a 1ml to 3ml format — but the carton frequently has to carry printed content, a barcode, batch and expiry fields, and still leave room for a dispensing label applied downstream.',
      'These are empty cartons, inserts and labels. Peptides Boxes does not manufacture, supply or sell semaglutide or any other compound, and the name is used here only to describe the packaging format customers are asking us to build.',
    ],
    images: [
      {
        file: 'semaglutide-vial-packaging-boxes-1.png',
        alt: 'White and blue single-vial carton standing beside a small labelled injection vial with a teal cap',
        caption: 'Single-vial carton with a printed side panel for batch and reference fields.',
      },
      {
        file: 'semaglutide-vial-packaging-boxes-2.png',
        alt: 'Window carton showing one amber-labelled vial behind a clear film opening',
        caption: 'Window format allowing the vial and its label to be checked without opening.',
      },
      {
        file: 'semaglutide-vial-packaging-boxes-3.png',
        alt: 'Tall carton with a die-cut window revealing a vial and a syringe held side by side',
        caption: 'Two-component carton with a vial and syringe held in separate positions.',
      },
    ],
    sections: [
      {
        heading: 'The label real-estate problem',
        body: [
          'On a small carton, the content competes for space. Brand elements, product identification, batch and expiry fields, a barcode and storage text all want the same front and side panels — and then a pharmacy or clinic often needs to apply a further label on top.',
          'The practical answer is to plan the dispensing label position into the layout from the start, rather than discovering afterwards that it covers the barcode. We treat that clear area as a design element with defined dimensions.',
        ],
        list: [
          { term: 'Reserved label zone', text: 'A defined area sized to the dispensing label your customers actually use.' },
          { term: 'Matte or uncoated finish in that zone', text: 'Gloss laminate can reject some label adhesives; a matte area holds them reliably.' },
          { term: 'Barcode placement', text: 'Positioned where an applied label will not cover it, and on a flat panel away from creases.' },
          { term: 'Batch and expiry fields', text: 'Printed as blank fields for overprinting, or left for a variable-data label.' },
        ],
      },
      {
        heading: 'Formats we build for this application',
        list: [
          { term: 'Single-vial carton', text: 'The most common. A tuck end carton with a die-cut platform holding one vial upright.' },
          { term: 'Vial plus syringe carton', text: 'A deeper carton with a channel alongside the vial cavity.' },
          { term: 'Window carton', text: 'Allowing the vial label to be read without breaking the carton seal.' },
          { term: 'Multi-vial trade case', text: 'Five- or ten-count cartons for distribution rather than dispensing.' },
        ],
        outro: [
          'For the underlying structural detail on the small vial sizes typically used here, the [2ml peptide vial boxes](/2ml-peptide-vial-boxes/) page covers cavity tolerance and cap clearance in depth.',
        ],
      },
      {
        heading: 'Communicating storage on the pack',
        body: [
          'Products in this category are frequently temperature-sensitive, and the carton is often where storage information is communicated. We print what you specify; we do not determine what your product requires.',
        ],
        list: [
          { term: 'Printed storage text', text: 'Content you author and approve, positioned where it will be read before the pack is opened.' },
          { term: 'Symbol space', text: 'Layout allowance for any symbols you determine are required.' },
          { term: 'Contrast for legibility', text: 'Storage text set in solid colour on a light ground rather than reversed out of an image.' },
          { term: 'Outer carton markings', text: 'Handling and orientation markings on the transit shipper rather than the retail carton.' },
        ],
      },
      {
        heading: 'Tamper-evident options',
        list: [
          { term: 'Seal labels', text: 'Applied across the carton opening; destroyed when the flap is lifted.' },
          { term: 'Perforated tear strip', text: 'A die-cut opening line that cannot be reclosed invisibly.' },
          { term: 'Shrink band', text: 'A full-pack sleeve applied at your facility.' },
          { term: 'Glued end flap', text: 'A carton sealed shut in production, opened by tearing.' },
        ],
        outro: [
          'Whether tamper evidence is required for your product and market, and which form satisfies that requirement, is a determination for you and your regulatory advisers.',
        ],
      },
      {
        heading: 'Materials and structure',
        list: [
          { term: 'SBS paperboard', text: 'The standard for this format. Bright white, prints small type cleanly, folds crisply.' },
          { term: 'Straight tuck end', text: 'Keeps the front panel free of creases, which matters when panel space is tight.' },
          { term: 'Auto-lock bottom', text: 'For multi-vial trade cases where loaded weight is higher.' },
          { term: 'Die-cut paperboard insert', text: 'Holds the vial upright; recyclable with the carton.' },
          { term: 'Recyclable paper-based stock', text: 'Available with aqueous coating instead of plastic lamination.' },
        ],
      },
      {
        heading: 'Printing and finishing',
        list: [
          { term: 'CMYK process', text: 'Full-colour artwork where the pack is brand-facing.' },
          { term: 'PMS spot colour', text: 'For consistent brand colour across repeat production.' },
          { term: 'Two-colour', text: 'A common, economical specification for clinical layouts.' },
          { term: 'Matte lamination', text: 'Reduces glare on small type and accepts applied labels reliably.' },
          { term: 'Spot UV', text: 'Used sparingly on a logo where the pack is retail-facing.' },
        ],
      },
      {
        heading: 'Matching vial labels',
        body: [
          'A carton this size is usually specified alongside the vial label, because the two are seen together and the label carries most of the identifying information.',
        ],
        list: [
          { term: 'Small-format label sizing', text: 'A short vial gives a narrow label band; the layout has to be planned rather than scaled down.' },
          { term: 'Variable data', text: 'Batch, lot and expiry printed per unit within one run.' },
          { term: 'Moisture-resistant materials', text: 'For vials that may be refrigerated and handled with damp hands.' },
          { term: 'Adhesive selection', text: 'Chosen against glass and against the storage temperature the label will experience.' },
        ],
        outro: [
          'Material and adhesive options for small glass vials are set out on the [custom peptide vial labels](/custom-peptide-vial-labels/) page.',
        ],
      },
      {
        heading: 'Ordering',
        list: [
          { term: '1. Send the vial', text: 'And the syringe or any other component that shares the carton.' },
          { term: '2. Define the label zone', text: 'Tell us the dimensions of any dispensing label applied downstream.' },
          { term: '3. Structure and quote', text: 'Carton, insert and finishing specified and priced.' },
          { term: '4. Die line, proof, sample', text: 'A physical carton you can load and label.' },
          { term: '5. Production', text: 'Printed, cut, glued and packed flat.' },
        ],
      },
      {
        heading: 'Artwork responsibility',
        body: [
          'This is worth being explicit about, because it is the most common misunderstanding on compound-related packaging.',
        ],
        list: [
          { text: 'We reproduce the artwork you supply and approve. We do not draft it.' },
          { text: 'We do not review artwork for regulatory compliance, required statements, warnings or identifiers.' },
          { text: 'We check files for production issues only: bleed, resolution, colour space, fold clearance, registration risk.' },
          { text: 'Determining what must appear on your packaging is your responsibility, and should be reviewed by someone qualified for your market.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Colour is checked against the approved proof or PMS reference through the run.' },
          { text: 'The reserved label zone is checked for coating and position.' },
          { text: 'Barcode area is inspected for print quality and contrast.' },
          { text: 'Insert fit is confirmed with a real vial.' },
          { text: 'Cartons are counted and inspected before packing.' },
        ],
      },
      {
        heading: 'Packaging supply scope',
        body: [
          'To state the position without ambiguity: Peptides Boxes is a packaging manufacturer. We produce empty cartons, inserts, trays and labels.',
        ],
        list: [
          { text: 'No medication, peptide, compound or vial content is supplied with any order.' },
          { text: 'We have no affiliation with any pharmaceutical manufacturer or brand owner.' },
          { text: 'Compound names on this site describe compatible packaging applications only.' },
          { text: 'Customers are responsible for legal, labelling, testing, storage, shipping and regulatory requirements applying to their products.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Empty cartons, inserts and labels for semaglutide vial packaging applications' },
      { label: 'Typical vial formats', value: '1ml to 3ml single-dose and multi-dose vials' },
      { label: 'Structures', value: 'Straight tuck end, window carton, vial-plus-syringe carton, auto-lock trade case' },
      { label: 'Reserved label zone', value: 'Defined matte or uncoated area sized to your dispensing label' },
      { label: 'Materials', value: 'SBS paperboard, recyclable paper-based stock' },
      { label: 'Inserts', value: 'Die-cut paperboard platform, foam cavity, syringe channel' },
      { label: 'Tamper evidence', value: 'Seal labels, perforated tear strip, shrink band, glued end flap' },
      { label: 'Printing', value: 'CMYK, PMS spot, two-colour' },
      { label: 'Finishes', value: 'Matte lamination, aqueous coating, spot UV' },
      { label: 'Contents supplied', value: 'Empty packaging only — no semaglutide, no medication, no vial contents' },
    ],
    faqs: [
      {
        q: 'Do you sell semaglutide?',
        a: [
          'No. Peptides Boxes manufactures packaging. We produce empty cartons, inserts, trays and labels, and we have never handled, supplied or sold semaglutide or any other compound.',
        ],
      },
      {
        q: 'Why does this page reference a compound name at all?',
        a: [
          'Because customers search for packaging by the application it serves. The name describes the format of vial the packaging is built to fit, nothing more. We are not affiliated with any manufacturer or brand owner.',
        ],
      },
      {
        q: 'Will your packaging make my product compliant?',
        a: [
          'No. Packaging does not confer regulatory compliance. What must appear on your labelling and packaging, and whether your product may lawfully be supplied at all, are questions for you and your regulatory advisers.',
        ],
      },
      {
        q: 'Can you tell me what needs to be printed on the carton?',
        a: [
          'No. We print what you supply and approve. We do not advise on required statements, warnings, symbols or identifiers, and we do not review artwork for regulatory purposes.',
        ],
      },
      {
        q: 'How much space should I leave for a pharmacy label?',
        a: [
          'Measure the label your customers actually apply and give us those dimensions plus a small margin. We will reserve that area and specify a matte or uncoated finish there so the adhesive holds.',
        ],
      },
      {
        q: 'Can the carton have a window?',
        a: [
          'Yes. A window lets the vial label be read without breaking the carton seal, which some distributors find useful. It does remove board from the panel, so we position it away from corners.',
        ],
      },
      {
        q: 'Can you print storage instructions?',
        a: [
          'We print whatever storage text you author and approve. Determining what your product requires is your responsibility.',
        ],
      },
      {
        q: 'Do you supply cartons for pen or auto-injector formats?',
        a: [
          'Yes, though those are a different geometry — longer components need a deeper carton and a different insert. The [tirzepatide packaging boxes](/tirzepatide-packaging-boxes/) page covers pen-format cartons in more detail.',
        ],
      },
      {
        q: 'Can I get matching labels and cartons?',
        a: [
          'Yes. Producing both together means colour and finish match, and it avoids a mismatch between a printed carton and a separately sourced label.',
        ],
      },
      {
        q: 'What is your minimum order?',
        a: [
          'We quote low minimums so pilot runs are practical. The exact figure depends on structure, material and finishing, and is confirmed with your quote.',
        ],
      },
    ],
    related: [
      {
        path: '/2ml-peptide-vial-boxes/',
        title: '2ml Peptide Vial Boxes',
        why: 'The structural detail behind small single-dose vial cartons.',
      },
      {
        path: '/custom-peptide-vial-labels/',
        title: 'Custom Peptide Vial Labels',
        why: 'A small vial gives a narrow label band that has to be planned, not scaled down.',
      },
      {
        path: '/window-peptide-boxes/',
        title: 'Window Peptide Boxes',
        why: 'Lets the vial label be verified without breaking the carton seal.',
      },
      {
        path: '/packaging-disclaimer/',
        title: 'Packaging Disclaimer',
        why: 'Sets out precisely what we supply and where responsibility sits.',
      },
    ],
    cta: {
      heading: 'Send the vial and the label dimensions',
      body: 'Small cartons succeed or fail on layout. Give us the vial and the size of any label applied downstream, and we will lay the panel out around both.',
      button: 'Request a carton specification',
    },
    seo: {
      title: 'Semaglutide Vial Packaging Boxes | Empty Cartons',
      description:
        'Custom empty cartons, inserts and labels for semaglutide vial packaging applications, with reserved dispensing-label zones. Packaging supplier only.',
    },
    facets: {
      vialSizes: ['1ml', '2ml', '3ml'],
      capacity: '1–10 vials',
      boxStyle: 'Tuck end, window carton, auto-lock trade case',
      materials: ['SBS paperboard', 'Recyclable paper-based'],
      inserts: ['Die-cut paperboard', 'Foam cavity', 'Syringe channel'],
      printing: ['CMYK', 'PMS', 'Two-colour'],
      finishes: ['Matte lamination', 'Aqueous coating', 'Spot UV'],
    },
  },

  {
    slug: 'tirzepatide-packaging-boxes',
    path: '/tirzepatide-packaging-boxes/',
    name: 'Tirzepatide Packaging Boxes',
    h1: 'Tirzepatide Packaging Boxes',
    category: 'compound-specific-packaging',
    summary:
      'Cartons for mixed-format packs — vials, pens and prefilled syringes — where component length rather than vial diameter drives the whole structure.',
    intro: [
      'The packaging question here is usually not about vials at all. Products in this category frequently ship as pens, auto-injectors or prefilled syringes, and those components are long, thin and awkward in a way a vial is not. A 120 mm pen needs a completely different carton from a 40 mm vial.',
      'Peptides Boxes builds the empty cartons, inserts and labels for those formats. We do not manufacture, distribute or sell tirzepatide or any other compound; the name identifies the packaging application, not our product.',
    ],
    images: [
      {
        file: 'tirzepatide-packaging-boxes-1.png',
        alt: 'Tall narrow carton standing beside a single prefilled auto-injector pen with an orange label',
        caption: 'Narrow, tall carton proportion required by a single pen.',
      },
      {
        file: 'tirzepatide-packaging-boxes-2.png',
        alt: 'Window carton showing four prefilled pens held side by side in a formed tray behind clear film',
        caption: 'Four-pen tray with the components visible through a window.',
      },
      {
        file: 'tirzepatide-packaging-boxes-3.png',
        alt: 'Blue and white carton with a window revealing a prefilled syringe held in a moulded channel',
        caption: 'Prefilled syringe held in a formed channel with the plunger supported.',
      },
    ],
    sections: [
      {
        heading: 'Long components change the whole carton',
        body: [
          'A pen or a prefilled syringe is typically three to four times longer than it is wide. That single fact drives everything: the carton becomes long and narrow, the panels become slender, and the component needs supporting along its length rather than gripped at one point.',
          'It also changes how the pack behaves in a drop. A long component pivots about whatever is holding it, so a single central cavity concentrates all the force at one point. Support at two positions along the length spreads it.',
        ],
        list: [
          { term: 'Two-point support', text: 'Cradles at both ends rather than one cavity in the middle.' },
          { term: 'Plunger and flange clearance', text: 'A syringe flange is wider than the barrel and needs its own relief.' },
          { term: 'Needle shield allowance', text: 'The cap or shield is often the widest point and sets the channel width.' },
          { term: 'Panel proportion', text: 'A long narrow front panel needs a different artwork lock-up from a square one.' },
        ],
      },
      {
        heading: 'Multi-component and mixed-format packs',
        body: [
          'Many packs in this category hold more than one thing, and the components are not alike.',
        ],
        list: [
          { term: 'Multiple pens', text: 'Two, four or six pens side by side in a formed or folded tray.' },
          { term: 'Pen plus needle tips', text: 'A separate compartment for a strip or box of tips.' },
          { term: 'Vial plus syringe', text: 'A round cavity and a long channel in the same insert.' },
          { term: 'Pen plus leaflet', text: 'A leaflet compartment beneath the tray rather than beside it.' },
          { term: 'Alcohol swabs or wipes', text: 'A shallow recess so they do not sit under the pen and lift it.' },
        ],
        outro: [
          'The insert logic for packs holding several different components is set out in more detail on the [2-vial kit boxes](/2-vial-kit-boxes/) page, which covers independently sized cavities.',
        ],
      },
      {
        heading: 'Insert options for long components',
        list: [
          { term: 'Formed tray with channels', text: 'The most consistent option. Every pen sits at the same height and angle.' },
          { term: 'Foam block with milled channels', text: 'Best where the pack is posted on its own; the foam absorbs impact along the length.' },
          { term: 'Folded paperboard cradle', text: 'Two folded supports holding the component at each end. Recyclable and low cost.' },
          { term: 'Corrugated channel insert', text: 'For multi-pen trade packs where cost matters more than appearance.' },
        ],
        outro: [
          'For pens presented behind a window, a formed tray is effectively the only option that keeps them level — see [peptide boxes with blister or moulded tray](/peptide-boxes-blister-tray/).',
        ],
      },
      {
        heading: 'Carton structures',
        list: [
          { term: 'Straight tuck end', text: 'For single-component cartons; keeps the long front panel uninterrupted.' },
          { term: 'Auto-lock bottom', text: 'For multi-pen cartons, where the loaded weight is concentrated.' },
          { term: 'Two-piece lid and base', text: 'A presentation format for multi-pen packs; loads easily on a line.' },
          { term: 'Window carton', text: 'Lets the component and its label be checked without opening.' },
          { term: 'Sleeve and tray', text: 'A drawer holding a pen tray, which reveals the components progressively.' },
        ],
      },
      {
        heading: 'Sizes',
        list: [
          { term: 'Single pen', text: 'Commonly around 30 × 30 × 165 mm internal, set by the pen length plus cradle clearance.' },
          { term: 'Two pens side by side', text: 'Commonly around 55 × 30 × 165 mm internal.' },
          { term: 'Four pens in a tray', text: 'Commonly around 105 × 40 × 165 mm internal.' },
          { term: 'Vial plus syringe', text: 'Commonly around 40 × 30 × 120 mm internal.' },
          { term: 'With a leaflet compartment', text: 'Add roughly 5–10 mm on the shallow axis.' },
        ],
      },
      {
        heading: 'Materials',
        list: [
          { term: 'SBS paperboard', text: 'The standard, at a caliper chosen for the long panel span.' },
          { term: 'Heavier caliper for long panels', text: 'A tall narrow carton flexes more than a compact one; caliper compensates.' },
          { term: 'Rigid chipboard', text: 'For multi-pen presentation packs.' },
          { term: 'E-flute corrugated', text: 'For multi-pen trade cases.' },
          { term: 'Recyclable paper-based stock', text: 'Available throughout when paired with a paperboard cradle.' },
        ],
      },
      {
        heading: 'Printing and label areas',
        list: [
          { term: 'CMYK and PMS', text: 'Full-colour or spot-colour artwork; spot is advisable on solid brand backgrounds.' },
          { term: 'Long-panel layout', text: 'A tall narrow panel usually needs a vertical lock-up rather than a horizontal one.' },
          { term: 'Reserved label area', text: 'Kept matte or uncoated where a dispensing label will be applied.' },
          { term: 'Barcode placement', text: 'On a flat panel away from creases and away from any applied label.' },
          { term: 'Inside printing', text: 'Available; useful on two-piece and sleeve structures.' },
        ],
      },
      {
        heading: 'Tamper-evident options',
        list: [
          { term: 'Seal labels across both ends', text: 'A long carton has two openings, so both usually need sealing.' },
          { term: 'Perforated tear strip', text: 'A single opening line running across one end.' },
          { term: 'Glued end flap', text: 'Sealed in production and opened by tearing.' },
          { term: 'Shrink band', text: 'Applied at your facility over the assembled carton.' },
        ],
        outro: [
          'Whether any of these are required for your product is a determination for you and your regulatory advisers, not a recommendation we make.',
        ],
      },
      {
        heading: 'Ordering',
        list: [
          { term: '1. Send the actual component', text: 'Pen and syringe geometry varies more than vial geometry. A specification sheet is not enough.' },
          { term: '2. Confirm what else shares the pack', text: 'Tips, swabs, leaflets — all of them affect the carton size.' },
          { term: '3. Structure and insert', text: 'Specified against component length, count and how the pack travels.' },
          { term: '4. Die line, proof, loaded sample', text: 'Loaded with your actual components, so the cradle positions can be verified.' },
          { term: '5. Production', text: 'Printed, cut, glued, with trays or cradles supplied to match.' },
        ],
      },
      {
        heading: 'Artwork responsibility',
        list: [
          { text: 'We print artwork you supply and approve; we do not author it.' },
          { text: 'We do not review packaging content for regulatory compliance or required statements.' },
          { text: 'Our preflight covers production issues only — bleed, resolution, colour, fold clearance, registration.' },
          { text: 'Responsibility for what appears on the pack rests entirely with you.' },
        ],
        outro: [
          'File preparation requirements, including how to supply die lines and separations, are on the [artwork guidelines for print files](/artwork-guidelines/) page.',
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Cradle and channel positions are verified with the actual component seated.' },
          { text: 'Long cartons are erected and checked for panel bow.' },
          { text: 'Loaded samples are inverted to confirm the component does not slide lengthwise.' },
          { text: 'Print-to-die registration is checked, particularly on window cartons.' },
          { text: 'Counts and finish are inspected before packing.' },
        ],
      },
      {
        heading: 'Packaging supply scope',
        body: [
          'Stated plainly, because it matters: this is a packaging business and nothing else.',
        ],
        list: [
          { text: 'We supply empty cartons, trays, inserts and labels. Nothing we ship contains a compound.' },
          { text: 'We are not affiliated with, endorsed by or connected to any pharmaceutical manufacturer or brand owner.' },
          { text: 'Compound names are used to describe packaging applications only.' },
          { text: 'Legal, labelling, testing, storage, shipping and regulatory obligations for your product are yours.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Empty cartons, trays, inserts and labels for tirzepatide packaging applications' },
      { label: 'Component formats', value: 'Vials, pens, auto-injectors, prefilled syringes, mixed-component packs' },
      { label: 'Support method', value: 'Two-point cradles or full-length channels rather than a single central cavity' },
      { label: 'Structures', value: 'Straight tuck end, auto-lock bottom, two-piece, window carton, sleeve and tray' },
      { label: 'Materials', value: 'SBS paperboard at increased caliper, rigid chipboard, E-flute corrugated, recyclable paper-based' },
      { label: 'Inserts', value: 'Formed tray with channels, milled foam block, folded paperboard cradle, corrugated channel insert' },
      { label: 'Tamper evidence', value: 'Seal labels at both ends, perforated tear strip, glued end flap, shrink band' },
      { label: 'Printing', value: 'CMYK, PMS spot, inside printing, reserved matte label area' },
      { label: 'Finishes', value: 'Matte lamination, aqueous coating, spot UV, foil' },
      { label: 'Contents supplied', value: 'Empty packaging only — no tirzepatide, no medication, no device, no contents' },
    ],
    faqs: [
      {
        q: 'Do you sell tirzepatide or supply the pens?',
        a: [
          'No. We make packaging. Every order we ship contains empty cartons, trays, inserts or labels and nothing else. Pens, syringes, vials and their contents are sourced entirely by you.',
        ],
      },
      {
        q: 'Why does a pen need a different carton from a vial?',
        a: [
          'Because it is long and thin rather than short and round. A long component pivots about a single support point, so it needs cradling at two positions along its length. The carton proportion changes completely as a result.',
        ],
      },
      {
        q: 'Can one carton hold both a pen and a vial format?',
        a: [
          'Rarely well. The lengths are too different, so a carton sized for the pen leaves the vial floating. Two cartons sharing a design language is usually the better answer.',
        ],
      },
      {
        q: 'Why do you need the actual pen rather than a drawing?',
        a: [
          'Because pen and syringe geometry varies considerably between manufacturers — cap diameter, flange width, plunger protrusion. Those details set the channel dimensions and are frequently missing or wrong on specification sheets.',
        ],
      },
      {
        q: 'Are you affiliated with any pharmaceutical manufacturer?',
        a: [
          'No. We have no affiliation, endorsement or relationship with any manufacturer or brand owner. Compound names on this site describe packaging applications only.',
        ],
      },
      {
        q: 'Will this packaging make my product compliant?',
        a: [
          'No. Packaging does not create regulatory compliance. What your product requires, and whether it may lawfully be supplied, are matters for you and your regulatory advisers.',
        ],
      },
      {
        q: 'Can you include a compartment for needle tips and swabs?',
        a: [
          'Yes. A shallow recess beside or beneath the pen channel is straightforward — the important thing is that accessories cannot slide under the pen and lift it out of its cradle.',
        ],
      },
      {
        q: 'Do long cartons need heavier board?',
        a: [
          'Usually, yes. A tall narrow panel bows more than a compact one, so caliper is increased to compensate. We specify it against the actual carton proportions.',
        ],
      },
      {
        q: 'Can the pack have a window?',
        a: [
          'Yes, and it works well on pen packs because a formed tray holds every component level behind the film. We keep the window away from the corners, which take the load.',
        ],
      },
      {
        q: 'Do you produce matching labels?',
        a: [
          'Yes — carton and label produced together so colour, finish and design stay consistent across the pack.',
        ],
      },
    ],
    related: [
      {
        path: '/peptide-boxes-blister-tray/',
        title: 'Peptide Boxes with Blister or Molded Tray',
        why: 'Formed channels are the only reliable way to hold pens level behind a window.',
      },
      {
        path: '/2-vial-kit-boxes/',
        title: '2-Vial Kit Boxes',
        why: 'Covers independently sized cavities for packs holding unlike components.',
      },
      {
        path: '/artwork-guidelines/',
        title: 'Artwork Guidelines',
        why: 'A long narrow panel needs a different artwork lock-up, and the die line dictates it.',
      },
      {
        path: '/packaging-disclaimer/',
        title: 'Packaging Disclaimer',
        why: 'The full statement of what we supply and where responsibility rests.',
      },
    ],
    cta: {
      heading: 'Post us the pen',
      body: 'Pen and syringe geometry varies too much to work from a drawing. Send the actual component and we will cradle it at both ends and build the carton around it.',
      button: 'Request a pen carton quote',
    },
    seo: {
      title: 'Tirzepatide Packaging Boxes | Pen & Vial Cartons',
      description:
        'Custom empty cartons and trays for tirzepatide packaging applications, including pen, auto-injector and prefilled syringe formats. Packaging supplier only.',
    },
    facets: {
      vialSizes: ['Vial', 'Pen', 'Auto-injector', 'Prefilled syringe'],
      capacity: '1–6 components',
      boxStyle: 'Tuck end, auto-lock, two-piece, window carton, sleeve and tray',
      materials: ['SBS paperboard', 'Rigid chipboard', 'E-flute corrugated', 'Recyclable paper-based'],
      inserts: ['Formed tray with channels', 'Milled foam block', 'Folded cradle', 'Corrugated channel'],
      printing: ['CMYK', 'PMS', 'Inside printing'],
      finishes: ['Matte lamination', 'Aqueous coating', 'Spot UV', 'Foil'],
    },
  },

  {
    slug: 'nad-vial-packaging-boxes',
    path: '/nad-vial-packaging-boxes/',
    name: 'NAD+ Vial Packaging Boxes',
    h1: 'NAD+ Vial Packaging Boxes',
    category: 'compound-specific-packaging',
    summary:
      'Multi-vial course and subscription packs where the box has to stay organised across weeks of use and look right on a wellness retail shelf.',
    intro: [
      'Packaging in this category is usually bought by wellness and private-label brands rather than by distributors, and that changes the brief. The pack is often a course — several vials used in sequence over a period — and it is frequently sold direct to a customer who will keep the box on a shelf at home.',
      'That makes organisation and appearance the two dominant requirements, ahead of pure transit protection. Peptides Boxes supplies the empty boxes, trays, inserts and labels for these packs; we do not manufacture, supply or sell NAD+ or any other compound.',
    ],
    images: [
      {
        file: 'nad-vial-packaging-boxes-1.png',
        alt: 'White and pink multi-vial carton shown beside two small labelled vials with coloured caps',
        caption: 'Course pack carton with the individual vials it is designed to hold.',
      },
      {
        file: 'nad-vial-packaging-boxes-2.png',
        alt: 'Navy and blue retail carton with a printed molecular graphic, standing upright on a teal surface',
        caption: 'Retail-facing carton where the front panel does the selling.',
      },
      {
        file: 'nad-vial-packaging-boxes-3.png',
        alt: 'Dark blue carton with gold detailing shown beside a small labelled vial of the same design',
        caption: 'Coordinated carton and vial label produced as one specification.',
      },
    ],
    sections: [
      {
        heading: 'Designing a pack that survives being half used',
        body: [
          'A course pack looks good in a photograph when it is full. The real test is how it looks after three of the eight vials have been taken out, because that is the state the customer sees it in for most of its life.',
          'Packs that fail this test tend to use a shared tray with no individual retention, so the remaining vials tip into the empty spaces. Packs that pass it use individual cavities deep enough to hold a vial upright with nothing beside it.',
        ],
        list: [
          { term: 'Individual cavities', text: 'Each vial retained independently, so removing one does not free the others.' },
          { term: 'Sequence numbering', text: 'Printed positions so a partly used pack is still readable at a glance.' },
          { term: 'Grid layouts', text: 'A regular grid makes remaining quantity obvious without counting.' },
          { term: 'Cavity depth', text: 'Deep enough that a lone vial cannot topple into an adjacent empty position.' },
        ],
      },
      {
        heading: 'Formats we build for course packs',
        list: [
          { term: 'Four- and six-vial sets', text: 'A short course, usually in a two-piece or rigid box with printed positions.' },
          { term: 'Eight- and ten-vial sets', text: 'A longer course; a drawer structure keeps the remaining vials organised.' },
          { term: 'Subscription refill packs', text: 'A lower-cost carton designed to refill an original presentation box.' },
          { term: 'Starter pack plus refill', text: 'A premium first box and a plain refill carton sharing the same tray footprint.' },
        ],
        outro: [
          'The starter-plus-refill model is worth considering early, because it lets you spend on the first box without paying for that spend on every repeat order. The tray footprint has to be common to both, which is a decision made at design time.',
        ],
      },
      {
        heading: 'Retail presentation',
        body: [
          'Where the pack is sold direct to consumers, it competes visually with wellness products rather than clinical ones. That usually means a different design vocabulary from a research carton.',
        ],
        list: [
          { term: 'Front panel hierarchy', text: 'One dominant element rather than a dense information block.' },
          { term: 'Considered interior', text: 'The customer opens the box repeatedly; the inside is seen more than the outside.' },
          { term: 'Finish over decoration', text: 'A soft-touch or uncoated surface reads as premium more reliably than added effects.' },
          { term: 'Window option', text: 'Showing the vials builds confidence in what is inside before purchase.' },
        ],
      },
      {
        heading: 'Structures',
        list: [
          { term: 'Sleeve and tray', text: 'The best structure for a course pack; the drawer keeps remaining vials in place.' },
          { term: 'Rigid magnetic box', text: 'For premium starter packs that customers keep.' },
          { term: 'Two-piece lid and base', text: 'Simple, strong and cheaper than magnetic.' },
          { term: 'Auto-lock carton', text: 'For refill packs where cost per unit dominates.' },
          { term: 'Flip top', text: 'Where the lid should never be separated from the box during a course.' },
        ],
        outro: [
          'For an eight- or ten-vial course in particular, the drawer action and load path covered on the [10-vial kit boxes](/10-vial-kit-boxes/) page apply directly.',
        ],
      },
      {
        heading: 'Materials',
        list: [
          { term: 'Rigid chipboard', text: 'For starter and presentation packs.' },
          { term: 'SBS paperboard', text: 'For refill cartons and lighter counts.' },
          { term: 'Kraft and recycled boards', text: 'Increasingly common in wellness packaging, where a natural material reads as a positive.' },
          { term: 'Recyclable paper-based construction', text: 'Achievable throughout when paired with a folded paperboard tray.' },
          { term: 'Uncoated fine paper wrap', text: 'A tactile alternative to laminated art paper on rigid builds.' },
        ],
      },
      {
        heading: 'Inserts',
        list: [
          { term: 'Folded paperboard tray', text: 'Recyclable with the box and surprisingly rigid; the default for wellness packs.' },
          { term: 'EVA foam block', text: 'A more protective and more premium-feeling option for starter boxes.' },
          { term: 'Formed tray', text: 'Where every vial must sit identically behind a window.' },
          { term: 'Printed insert', text: 'Position numbers printed directly beside each cavity.' },
        ],
        outro: [
          'Printed position numbering costs very little and is the single most useful addition to a course pack — the options are on the [custom box inserts](/custom-box-inserts/) page.',
        ],
      },
      {
        heading: 'Printing and finishing',
        list: [
          { term: 'CMYK process', text: 'For the graphic-led artwork common in this category.' },
          { term: 'PMS spot colour', text: 'For a consistent brand colour across starter and refill packs.' },
          { term: 'Inside printing', text: 'Worth the cost on a box opened many times.' },
          { term: 'Soft-touch coating', text: 'The finish customers notice most on a box they handle repeatedly.' },
          { term: 'Foil and deboss', text: 'Used sparingly on the lid of a starter pack.' },
        ],
      },
      {
        heading: 'Vial labels for course packs',
        body: [
          'Where each vial in a course carries a different position or date, the label does that work rather than the box.',
        ],
        list: [
          { term: 'Variable data printing', text: 'Sequential numbering, dates or codes printed per label within one run.' },
          { term: 'Consistent design, varying content', text: 'One design across the set, with the changing element clearly placed.' },
          { term: 'Moisture-resistant materials', text: 'For vials that may be refrigerated and handled with damp hands.' },
          { term: 'Small-format legibility', text: 'Sequence numbers set large enough to read at a glance.' },
        ],
        outro: [
          'Variable data options and label material choices are covered on the [custom peptide vial labels](/custom-peptide-vial-labels/) page.',
        ],
      },
      {
        heading: 'Ordering',
        list: [
          { term: '1. Course length', text: 'How many vials in a pack, and whether refills share the footprint.' },
          { term: '2. Send the vial', text: 'Cavity fit is measured from the actual vial.' },
          { term: '3. Structure and interior', text: 'Decided together; the interior is what the customer lives with.' },
          { term: '4. Sample', text: 'Load it, remove three vials, and look at it half-used.' },
          { term: '5. Production', text: 'Boxes, trays, inserts and labels produced together.' },
        ],
      },
      {
        heading: 'Artwork responsibility',
        list: [
          { text: 'We reproduce artwork you supply and approve; we do not write it.' },
          { text: 'We do not review packaging or label content for regulatory compliance.' },
          { text: 'Preflight checks cover production issues only.' },
          { text: 'What must appear on your packaging is your responsibility to determine.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Cavity retention is checked with a single vial in an otherwise empty tray.' },
          { text: 'Printed position numbering is verified against the approved cavity map.' },
          { text: 'Starter and refill packs are checked against each other for tray interchangeability.' },
          { text: 'Colour is compared across box, insert and label as a set.' },
          { text: 'Loaded samples are inverted and shaken.' },
        ],
      },
      {
        heading: 'Packaging supply scope',
        list: [
          { text: 'Peptides Boxes supplies empty packaging: boxes, trays, inserts and labels.' },
          { text: 'No compound, supplement, medication or vial content is included with any order.' },
          { text: 'We make no health, wellness, efficacy or safety claims about anything a customer packs.' },
          { text: 'Customers are responsible for all legal, labelling, testing, storage, shipping and regulatory obligations relating to their products.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Empty boxes, trays, inserts and labels for NAD+ vial packaging applications' },
      { label: 'Typical formats', value: '4, 6, 8 and 10-vial course packs, plus refill cartons' },
      { label: 'Design priority', value: 'Organisation when partly used, and interior presentation' },
      { label: 'Structures', value: 'Sleeve and tray, rigid magnetic, two-piece, auto-lock carton, flip top' },
      { label: 'Materials', value: 'Rigid chipboard, SBS paperboard, kraft and recycled boards, uncoated fine paper wrap' },
      { label: 'Inserts', value: 'Folded paperboard tray, EVA foam block, formed tray, printed insert with position numbering' },
      { label: 'Labels', value: 'Variable data numbering, moisture-resistant materials, small-format layouts' },
      { label: 'Printing', value: 'CMYK, PMS spot, inside printing' },
      { label: 'Finishes', value: 'Soft-touch, matte lamination, foil, deboss' },
      { label: 'Contents supplied', value: 'Empty packaging only — no NAD+, no supplement, no vial contents' },
    ],
    faqs: [
      {
        q: 'Do you sell NAD+ or any supplement?',
        a: [
          'No. We manufacture packaging. Orders contain empty boxes, trays, inserts and labels. We have never supplied a compound, supplement or medication and do not intend to.',
        ],
      },
      {
        q: 'What makes a good course pack?',
        a: [
          'Individual cavities that hold each vial independently, printed position numbering, and an interior worth looking at. The test is not how it looks full — it is how it looks with three vials missing.',
        ],
      },
      {
        q: 'Should the refill pack use the same box?',
        a: [
          'Usually not. A common approach is a premium starter box the customer keeps and a plain refill carton at a fraction of the cost. Both need to share a tray footprint, which is a decision to make at design time rather than later.',
        ],
      },
      {
        q: 'Can each vial have a different number on its label?',
        a: [
          'Yes, through variable data printing. Every label in the run can carry its own sequence number, date or code while sharing one design.',
        ],
      },
      {
        q: 'Do you make health claims about products packed in your boxes?',
        a: [
          'No, and we will not print claims we consider misleading. Beyond that, the content of your packaging is yours to determine and yours to be responsible for.',
        ],
      },
      {
        q: 'Is a window a good idea on a wellness pack?',
        a: [
          'Often, yes — seeing the product before purchase builds confidence. It needs a tray that holds every vial level, otherwise it works against you.',
        ],
      },
      {
        q: 'Which finish reads as most premium?',
        a: [
          'A soft-touch coating or a good uncoated paper, in our experience, more than any decorative effect. Customers register surface feel immediately and decoration only afterwards.',
        ],
      },
      {
        q: 'Can the box be fully recyclable?',
        a: [
          'A paperboard box with a folded paperboard tray and an aqueous coating rather than plastic lamination will go into standard paper recycling. We will tell you exactly what a given specification means rather than making a general claim.',
        ],
      },
      {
        q: 'How many vials before the box needs a stronger structure?',
        a: [
          'Around six to eight, depending on vial size. Past that, a drawer or two-piece structure handles the load far better than a folding carton.',
        ],
      },
      {
        q: 'Can you produce the boxes and the labels together?',
        a: [
          'Yes, and it is worth doing. Colour and finish match, and there is no mismatch between separately sourced components.',
        ],
      },
    ],
    related: [
      {
        path: '/10-vial-kit-boxes/',
        title: '10-Vial Kit Boxes',
        why: 'The load path and drawer logic that a longer course pack depends on.',
      },
      {
        path: '/sleeve-tray-peptide-boxes/',
        title: 'Sleeve and Tray Peptide Boxes',
        why: 'The structure that keeps a partly used course pack organised.',
      },
      {
        path: '/custom-box-inserts/',
        title: 'Custom Box Inserts',
        why: 'Printed position numbering is the cheapest useful addition to a course pack.',
      },
      {
        path: '/custom-peptide-vial-labels/',
        title: 'Custom Peptide Vial Labels',
        why: 'Variable data is how each vial in a sequence gets its own identity.',
      },
    ],
    cta: {
      heading: 'Look at it half empty',
      body: 'Send us the vial and the course length. We will make a loaded sample — then take three vials out and see whether the pack still holds together.',
      button: 'Request a course pack sample',
    },
    seo: {
      title: 'NAD+ Vial Packaging Boxes | Custom Course Packs',
      description:
        'Custom empty boxes, trays and labels for NAD+ vial packaging applications — course packs, refill cartons and numbered inserts. Packaging supplier only.',
    },
    facets: {
      vialSizes: ['2ml', '3ml', '5ml', '10ml'],
      capacity: '4–10 vials',
      boxStyle: 'Sleeve and tray, rigid magnetic, two-piece, auto-lock, flip top',
      materials: ['Rigid chipboard', 'SBS paperboard', 'Kraft and recycled boards', 'Uncoated fine paper wrap'],
      inserts: ['Folded paperboard tray', 'EVA foam block', 'Formed tray', 'Printed insert'],
      printing: ['CMYK', 'PMS', 'Inside printing', 'Variable data labels'],
      finishes: ['Soft-touch', 'Matte lamination', 'Foil', 'Deboss'],
    },
  },

  {
    slug: 'glutathione-vial-boxes',
    path: '/glutathione-vial-boxes/',
    name: 'Glutathione Vial Boxes',
    h1: 'Glutathione Vial Boxes',
    category: 'compound-specific-packaging',
    summary:
      'Two-component packs pairing a powder vial with a solvent vial, in opaque cartons where light exclusion is a packaging requirement rather than a claim.',
    intro: [
      'Two packaging characteristics come up repeatedly in this category. The pack is often a pair — a lyophilised powder vial with a separate solvent or diluent vial — and the carton is frequently required to be opaque, because the customer\'s specification calls for the contents to be shielded from light.',
      'Both are packaging problems we can solve concretely: independently sized cavities for unlike components, and board and coating choices that block light. Peptides Boxes supplies these as empty packaging components; we do not manufacture, supply or sell glutathione or any other compound.',
    ],
    images: [
      {
        file: 'glutathione-vial-boxes-1.png',
        alt: 'Teal and white two-part carton shown beside a small amber-capped vial with a printed label',
        caption: 'Opaque carton with the vial it is specified around.',
      },
      {
        file: 'glutathione-vial-boxes-2.png',
        alt: 'White and teal carton for a single-dose lyophilised vial, printed with product and dose panels',
        caption: 'Single-dose carton with clearly separated information panels.',
      },
      {
        file: 'glutathione-vial-boxes-3.png',
        alt: 'Pink multi-vial carton shown with three red-capped vials standing in front of it',
        caption: 'Three-count carton where the vials are supplied as a matched set.',
      },
    ],
    sections: [
      {
        heading: 'Packaging for light exclusion',
        body: [
          'When a customer specifies that a product must be protected from light, the packaging can contribute in specific, measurable ways — and it is worth being precise about what those are rather than making a general claim.',
        ],
        list: [
          { term: 'Opaque board', text: 'A carton with no window and sufficient caliper blocks visible light when closed.' },
          { term: 'Avoiding windows entirely', text: 'The most common decision; a window defeats the purpose of an opaque carton.' },
          { term: 'Dark inside surface', text: 'An inside-printed dark panel reduces internal reflection.' },
          { term: 'Full closure', text: 'A carton with tucked or glued flaps rather than an open tray.' },
          { term: 'Secondary carton', text: 'An outer carton adds a second barrier for transit and storage.' },
        ],
        outro: [
          'What we will not do is state that a carton provides a specific level of light protection for your product. That depends on the vial itself, the storage conditions and your own testing.',
        ],
      },
      {
        heading: 'Two-component packs',
        body: [
          'A powder vial and a solvent vial are rarely the same size, which makes a symmetrical insert the wrong answer.',
        ],
        list: [
          { term: 'Independent cavity sizing', text: 'Each vial cut to its own diameter and height rather than to a compromise.' },
          { term: 'Dividing wall', text: 'Board or foam between the two so the glass cannot make contact.' },
          { term: 'Depth staggering', text: 'Cavities set at different depths so both vials finish level at the top.' },
          { term: 'Position marking', text: 'Printed labels or numbers so the two are not confused.' },
          { term: 'Optional syringe channel', text: 'Where the pack also carries a transfer or reconstitution device.' },
        ],
        outro: [
          'The full logic for cavities holding unlike components is set out on the [2-vial kit boxes](/2-vial-kit-boxes/) page.',
        ],
      },
      {
        heading: 'Formats we build',
        list: [
          { term: 'Single-vial carton', text: 'One powder vial, die-cut insert, opaque board.' },
          { term: 'Powder plus solvent pair', text: 'Two cavities, dividing wall, printed positions.' },
          { term: 'Three- and five-count sets', text: 'Matched vials supplied together, in a partitioned carton.' },
          { term: 'Clinic multi-packs', text: 'Ten-count cartons for practitioner supply, usually plain and over-labelled.' },
        ],
        outro: [
          'Most of these sit on a 5ml or 10ml footprint, so the cavity and carton guidance on the [5ml vial box page](/5ml-peptide-vial-boxes/) applies directly.',
        ],
      },
      {
        heading: 'Materials',
        list: [
          { term: 'SBS paperboard', text: 'The standard; at a sufficient caliper it is fully opaque.' },
          { term: 'Kraft paperboard', text: 'Naturally opaque and lower cost, with limited print contrast.' },
          { term: 'Rigid chipboard', text: 'For presentation packs; the greyboard core is entirely opaque.' },
          { term: 'Metallised or foil-lined board', text: 'Where an additional barrier is specified by your own requirements.' },
          { term: 'Recyclable paper-based stock', text: 'Available where no metallised layer is used.' },
        ],
        outro: [
          'Opacity is a function of caliper and coating rather than colour, and a light-coloured board can be entirely opaque — see the [board grade reference](/packaging-materials/).',
        ],
      },
      {
        heading: 'Inserts',
        list: [
          { term: 'Two-cavity die-cut platform', text: 'The economical option for a paired pack.' },
          { term: 'Two-cavity foam block', text: 'More protective, and easier when the two vials differ significantly.' },
          { term: 'Folded partition', text: 'A simple board wall creating two isolated cells.' },
          { term: 'Formed tray', text: 'Where the two components must sit at controlled heights.' },
        ],
      },
      {
        heading: 'Printing and finishing',
        list: [
          { term: 'CMYK process', text: 'For full-colour clinical or aesthetic-market artwork.' },
          { term: 'PMS spot colour', text: 'For consistent brand colour, particularly on solid backgrounds.' },
          { term: 'Inside printing', text: 'A dark inner panel reduces internal reflection and can carry position labels.' },
          { term: 'Matte lamination', text: 'Reduces glare; also accepts applied labels reliably.' },
          { term: 'Spot UV and foil', text: 'Used sparingly, usually confined to a logo.' },
        ],
      },
      {
        heading: 'Vial labels for paired packs',
        list: [
          { term: 'Visually distinct labels', text: 'The powder and solvent labels should be immediately distinguishable at a glance.' },
          { term: 'Consistent brand, different colour block', text: 'The usual solution — same design, clearly different accent.' },
          { term: 'Variable data', text: 'Batch and lot fields printed per unit.' },
          { term: 'Moisture resistance', text: 'For vials that may be refrigerated and handled with damp hands.' },
        ],
      },
      {
        heading: 'Ordering',
        list: [
          { term: '1. Send both vials', text: 'The powder vial and the solvent vial, plus any device that shares the pack.' },
          { term: '2. State any light requirement', text: 'Tell us if opacity is a specification, and we will keep windows out of the design.' },
          { term: '3. Structure and insert', text: 'Specified against the two components and the count.' },
          { term: '4. Die line, proof, sample', text: 'A loaded sample with both vials seated.' },
          { term: '5. Production', text: 'Printed, cut, glued and packed flat, with inserts supplied to match.' },
        ],
      },
      {
        heading: 'Artwork responsibility',
        list: [
          { text: 'We print what you supply and approve; we do not author packaging content.' },
          { text: 'We do not review artwork for regulatory compliance or required statements.' },
          { text: 'Our checks cover production issues only.' },
          { text: 'Determining what your packaging must show is your responsibility.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Both cavities are fit-tested with their actual vials, not with one representative sample.' },
          { text: 'Wall thickness between cavities is verified.' },
          { text: 'Cartons are checked for full closure with no light gaps at the flaps where opacity is specified.' },
          { text: 'Colour is checked against the approved proof.' },
          { text: 'Loaded samples are inverted and shaken.' },
        ],
      },
      {
        heading: 'Packaging supply scope',
        list: [
          { text: 'Peptides Boxes manufactures empty cartons, inserts, trays and labels only.' },
          { text: 'No glutathione, solvent, diluent, medication or vial content is supplied with any order.' },
          { text: 'We make no claims about the stability, safety or efficacy of anything a customer packs.' },
          { text: 'Legal, labelling, testing, storage, shipping and regulatory responsibility rests with the customer.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Empty cartons, inserts and labels for glutathione vial packaging applications' },
      { label: 'Typical formats', value: 'Single vial, powder plus solvent pair, 3, 5 and 10-count sets' },
      { label: 'Light exclusion', value: 'Opaque board, no window, optional dark inside printing, optional metallised or foil-lined board' },
      { label: 'Cavity design', value: 'Independently sized cavities with a dividing wall and optional depth staggering' },
      { label: 'Materials', value: 'SBS paperboard, kraft paperboard, rigid chipboard, metallised board, recyclable paper-based' },
      { label: 'Inserts', value: 'Two-cavity die-cut platform, two-cavity foam block, folded partition, formed tray' },
      { label: 'Printing', value: 'CMYK, PMS spot, inside printing' },
      { label: 'Finishes', value: 'Matte lamination, spot UV, foil' },
      { label: 'Labels', value: 'Visually distinct powder and solvent labels, variable data, moisture-resistant materials' },
      { label: 'Contents supplied', value: 'Empty packaging only — no glutathione, no solvent, no vial contents' },
    ],
    faqs: [
      {
        q: 'Do you sell glutathione?',
        a: [
          'No. We are a packaging manufacturer. Every order contains empty cartons, inserts, trays or labels and nothing else.',
        ],
      },
      {
        q: 'Does an opaque carton protect the contents from light?',
        a: [
          'A closed carton in an opaque board with no window blocks visible light reaching the vial while it is inside. Whether that is sufficient for your product depends on the vial itself, the storage conditions and your own testing — which is why we describe what the packaging does rather than what it achieves for your formulation.',
        ],
      },
      {
        q: 'Why do the powder and solvent cavities need to be different?',
        a: [
          'Because the two vials are usually different sizes. A single cavity dimension that suits one will leave the other loose, and a loose vial in a paired pack is the one that gets damaged.',
        ],
      },
      {
        q: 'Can I have a window on an opaque carton?',
        a: [
          'You can have one, but it defeats the purpose. If light exclusion is a specification, we will advise against a window and design the pack without one.',
        ],
      },
      {
        q: 'What is metallised or foil-lined board?',
        a: [
          'Board with a metallised layer that adds a barrier beyond what paper alone provides. It is specified where a customer\'s own requirements call for it. It also complicates recycling, so we will tell you what the trade-off is.',
        ],
      },
      {
        q: 'How do you stop the two vials being confused?',
        a: [
          'Printed position labels on the insert or inner panel, plus visually distinct vial labels. Relying on the vials looking different is not enough — they usually do not.',
        ],
      },
      {
        q: 'Can you supply a syringe position in the same pack?',
        a: [
          'Yes. A channel alongside the two cavities is straightforward. Send the actual device so the channel is cut to it.',
        ],
      },
      {
        q: 'Will your packaging make my product compliant?',
        a: [
          'No. Packaging does not create compliance. What your product requires, and whether it may lawfully be supplied, are matters for you and your regulatory advisers.',
        ],
      },
      {
        q: 'Can these cartons be recycled?',
        a: [
          'A paperboard carton with a paperboard insert and an aqueous coating goes into a standard paper stream. Adding a metallised layer or a plastic lamination changes that, and we will say so explicitly rather than describing the pack as recyclable regardless.',
        ],
      },
      {
        q: 'Do you produce cartons and labels together?',
        a: [
          'Yes, and for paired packs it is particularly worthwhile — the two labels need to be clearly distinguishable while still reading as one product.',
        ],
      },
    ],
    related: [
      {
        path: '/2-vial-kit-boxes/',
        title: '2-Vial Kit Boxes',
        why: 'The structural logic behind cavities holding two unlike vials.',
      },
      {
        path: '/bacteriostatic-water-packaging-boxes/',
        title: 'Bacteriostatic Water Packaging Boxes',
        why: 'Covers the diluent side of a paired pack and its distinct labelling area.',
      },
      {
        path: '/packaging-materials/',
        title: 'Packaging Materials',
        why: 'Board caliper and coating are what make a carton genuinely opaque.',
      },
      {
        path: '/packaging-disclaimer/',
        title: 'Packaging Disclaimer',
        why: 'The full statement of scope, responsibility and what is not supplied.',
      },
    ],
    cta: {
      heading: 'Send both vials, not one',
      body: 'Paired packs go wrong when the insert is designed around the larger vial and the smaller one is left rattling. Send us both and we will cut both cavities properly.',
      button: 'Request a paired pack quote',
    },
    seo: {
      title: 'Glutathione Vial Boxes | Opaque Two-Component Cartons',
      description:
        'Custom empty cartons and inserts for glutathione vial packaging applications, including powder-plus-solvent pairs in opaque board. Packaging supplier only.',
    },
    facets: {
      vialSizes: ['2ml', '3ml', '5ml', '10ml'],
      capacity: '1–10 vials',
      boxStyle: 'Tuck end, two-piece, partitioned carton',
      materials: ['SBS paperboard', 'Kraft paperboard', 'Rigid chipboard', 'Metallised board', 'Recyclable paper-based'],
      inserts: ['Two-cavity die-cut platform', 'Two-cavity foam block', 'Folded partition', 'Formed tray'],
      printing: ['CMYK', 'PMS', 'Inside printing'],
      finishes: ['Matte lamination', 'Spot UV', 'Foil'],
    },
  },

  {
    slug: 'hcg-vial-boxes',
    path: '/hcg-vial-boxes/',
    name: 'HCG Vial Boxes',
    h1: 'HCG Vial Boxes',
    category: 'compound-specific-packaging',
    summary:
      'Multi-component kit cartons holding a vial, a diluent ampoule and often a syringe — three different shapes that each need a different cavity profile.',
    intro: [
      'The defining packaging characteristic in this category is component variety. A pack frequently contains a lyophilised vial, a diluent ampoule and sometimes a syringe — three objects with three completely different geometries, all of which have to be held securely in one insert.',
      'An ampoule in particular is the awkward one: it has no flat base, so it cannot sit in a punched hole the way a vial can. Peptides Boxes builds the empty cartons and inserts for these kits, and supplies no compound, diluent or device of any kind.',
    ],
    images: [
      {
        file: 'hcg-vial-boxes-1.png',
        alt: 'White and purple kit carton shown beside a small vial with a purple flip cap',
        caption: 'Kit carton printed with a panel listing the components it is built to hold.',
      },
      {
        file: 'hcg-vial-boxes-2.png',
        alt: 'Flat white carton lying beside a small labelled vial with a dark cap',
        caption: 'Low-profile carton proportion suited to a vial packed alongside an ampoule.',
      },
      {
        file: 'hcg-vial-boxes-3.png',
        alt: 'White and teal kit carton standing next to a labelled 5ml vial with a teal cap',
        caption: 'Two-component kit carton with the vial that sets the cavity size.',
      },
    ],
    sections: [
      {
        heading: 'Three components, three cavity profiles',
        body: [
          'Each component in these kits needs a different approach, and using the same profile for all three is the most common reason a kit insert fails.',
        ],
        list: [
          {
            term: 'The vial',
            text: 'A flat base and a cylindrical body. A punched hole or a milled cavity both work; the base rests on the box floor.',
          },
          {
            term: 'The ampoule',
            text: 'No flat base and a tapered neck. It needs a cradle — a curved trough supporting it along its length rather than a hole to stand in.',
          },
          {
            term: 'The syringe',
            text: 'Long and thin with a wide plunger flange. It needs a channel with a relief at the flange end.',
          },
          {
            term: 'Separation between them',
            text: 'Glass ampoules are thinner than vials and break more easily. A wall between components is not optional here.',
          },
        ],
      },
      {
        heading: 'Kit layouts',
        list: [
          { term: 'Vial and ampoule side by side', text: 'The most common. A wide shallow carton with two profiles in one insert.' },
          { term: 'Vial, ampoule and syringe', text: 'A three-position insert, usually with the syringe channel along one edge.' },
          { term: 'Multiple vials with shared diluent', text: 'Several vial cavities and one larger diluent position.' },
          { term: 'Stacked layout', text: 'Components on two levels with an interleaf, where footprint matters more than access.' },
        ],
        outro: [
          'For kits where a diluent vial replaces the ampoule, the layout logic is the same but the cavity is simpler — that case is covered on the [2-vial kit boxes](/2-vial-kit-boxes/) page.',
        ],
      },
      {
        heading: 'Protecting a glass ampoule',
        body: [
          'Ampoules deserve particular attention because they are the weakest item in most kits.',
        ],
        list: [
          { term: 'Full-length cradle', text: 'Supporting the ampoule along its body rather than at one point.' },
          { term: 'Foam rather than board', text: 'A foam cradle absorbs impact; a folded board cradle only locates.' },
          { term: 'Neck clearance', text: 'The scored neck should not bear on the insert.' },
          { term: 'No contact with the vial', text: 'A wall between the two, always.' },
          { term: 'Lid pad', text: 'A thin foam layer in the lid removing vertical movement.' },
        ],
      },
      {
        heading: 'Carton structures',
        list: [
          { term: 'Straight tuck end', text: 'For simple two-component kits.' },
          { term: 'Two-piece lid and base', text: 'Loads easily and presents all components at once.' },
          { term: 'Flip top', text: 'Keeps the lid attached, which suits a kit assembled at the point of use.' },
          { term: 'Sleeve and tray', text: 'A drawer holding a multi-position tray.' },
          { term: 'Auto-lock carton', text: 'For multi-vial kits where loaded weight is higher.' },
        ],
        outro: [
          'For kits assembled at the point of use, a structure whose lid cannot be mislaid is worth the small premium — see [hinged flip top boxes](/flip-top-peptide-boxes/).',
        ],
      },
      {
        heading: 'Materials',
        list: [
          { term: 'SBS paperboard', text: 'The standard for kit cartons; prints component listings cleanly.' },
          { term: 'Rigid chipboard', text: 'For presentation kits and practitioner-facing packs.' },
          { term: 'Kraft paperboard', text: 'A plain, functional look for laboratory and research supply.' },
          { term: 'E-flute corrugated', text: 'For multi-kit trade cases.' },
          { term: 'Recyclable paper-based stock', text: 'Available when paired with paperboard cradles rather than foam.' },
        ],
        outro: [
          'Kit cartons carry more weight than their size suggests once every position is filled, which is why board is specified against the loaded pack — see the [board caliper and material guidance](/packaging-materials/).',
        ],
      },
      {
        heading: 'Printing and component identification',
        body: [
          'A kit with three unlike components needs the user to know which is which, and the packaging is where that happens.',
        ],
        list: [
          { term: 'Printed position labels', text: 'Component names printed beside each cavity on the insert.' },
          { term: 'Inner lid diagram', text: 'A map of the cavity layout, printed where it faces the user.' },
          { term: 'Component list panel', text: 'A printed panel on the carton listing contents.' },
          { term: 'Distinct vial and ampoule labels', text: 'So the two are not confused at the point of use.' },
          { term: 'CMYK or PMS', text: 'Whichever suits your brand consistency requirements.' },
        ],
        outro: [
          'What those labels and lists say is your content and your responsibility. We reproduce it; we do not draft or review it.',
        ],
      },
      {
        heading: 'Finishing',
        list: [
          { term: 'Matte lamination', text: 'The usual specification; also accepts applied labels reliably.' },
          { term: 'Aqueous coating', text: 'Where the carton should stay in a paper recycling stream.' },
          { term: 'Spot UV', text: 'On a logo, where the pack is brand-facing.' },
          { term: 'Soft-touch', text: 'For presentation kits sold to practitioners or direct to consumers.' },
        ],
      },
      {
        heading: 'Ordering a kit carton',
        list: [
          { term: '1. Send every component', text: 'Vial, ampoule, syringe, swabs — all of them. Missing one changes the whole insert.' },
          { term: '2. Confirm the layout', text: 'Side by side, three-position or stacked, depending on footprint and access.' },
          { term: '3. Insert material', text: 'Foam for the ampoule cradle unless cost rules it out.' },
          { term: '4. Loaded sample', text: 'Every component seated, then inverted and shaken.' },
          { term: '5. Production', text: 'Cartons printed and cut, inserts produced, components supplied to match.' },
        ],
      },
      {
        heading: 'Artwork responsibility',
        list: [
          { text: 'We reproduce artwork you supply and approve; we do not author it.' },
          { text: 'We do not review packaging or label content for regulatory compliance.' },
          { text: 'Our preflight checks cover production issues only.' },
          { text: 'What must appear on your kit packaging is your responsibility to determine.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Every cavity profile is tested with its actual component.' },
          { text: 'Ampoule cradles are checked for neck clearance.' },
          { text: 'Dividing walls are verified for thickness.' },
          { text: 'Printed position labels are checked against the approved cavity map.' },
          { text: 'Loaded kits are inverted and shaken before release.' },
        ],
      },
      {
        heading: 'Packaging supply scope',
        list: [
          { text: 'Peptides Boxes supplies empty cartons, inserts, trays and labels.' },
          { text: 'No HCG, diluent, ampoule, syringe, medication or vial content is supplied with any order.' },
          { text: 'We are not affiliated with any pharmaceutical manufacturer or brand owner.' },
          { text: 'Customers are responsible for all legal, labelling, testing, storage, shipping and regulatory obligations.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Empty kit cartons, inserts and labels for HCG vial packaging applications' },
      { label: 'Typical components', value: 'Lyophilised vial, diluent ampoule, optional syringe and accessories' },
      { label: 'Cavity profiles', value: 'Punched hole or milled cavity for vials, curved cradle for ampoules, channel with flange relief for syringes' },
      { label: 'Layouts', value: 'Side by side, three-position, multi-vial with shared diluent, stacked' },
      { label: 'Structures', value: 'Straight tuck end, two-piece, flip top, sleeve and tray, auto-lock carton' },
      { label: 'Materials', value: 'SBS paperboard, rigid chipboard, kraft paperboard, E-flute corrugated, recyclable paper-based' },
      { label: 'Inserts', value: 'Foam block with mixed profiles, folded cradle, formed tray, partitions' },
      { label: 'Identification', value: 'Printed position labels, inner lid diagram, component list panel' },
      { label: 'Finishes', value: 'Matte lamination, aqueous coating, spot UV, soft-touch' },
      { label: 'Contents supplied', value: 'Empty packaging only — no HCG, no diluent, no ampoule, no syringe, no contents' },
    ],
    faqs: [
      {
        q: 'Do you sell HCG or supply the diluent?',
        a: [
          'No. We manufacture packaging. Orders contain empty cartons, inserts, trays or labels only. Vials, ampoules, syringes and their contents are sourced entirely by you.',
        ],
      },
      {
        q: 'Why can an ampoule not sit in a punched hole?',
        a: [
          'Because it has no flat base to rest on. Standing it in a hole leaves it supported only at one point on a tapered body, which is unstable and puts stress on the glass. A cradle supporting it along its length is the correct approach.',
        ],
      },
      {
        q: 'Should the ampoule cradle be foam or board?',
        a: [
          'Foam, where the budget allows. A board cradle locates the ampoule but does not absorb impact, and an ampoule is the most fragile item in the kit.',
        ],
      },
      {
        q: 'Can the kit include a syringe?',
        a: [
          'Yes — a channel with a relief at the plunger flange. Send the actual syringe, because barrel length and flange width vary between suppliers.',
        ],
      },
      {
        q: 'How do users know which component is which?',
        a: [
          'Printed position labels on the insert and, where useful, a diagram on the inner lid. Distinct vial and ampoule labels matter too. The content of those labels is yours to determine.',
        ],
      },
      {
        q: 'What happens if I add a component later?',
        a: [
          'The insert has to be redesigned, and often the carton too. It is far cheaper to tell us about every component at the start, even ones you are unsure about including.',
        ],
      },
      {
        q: 'Can the kit be tamper-evident?',
        a: [
          'Yes, through seal labels, a perforated tear strip or a shrink band. Whether that is required for your product and market is your decision.',
        ],
      },
      {
        q: 'Will your packaging make my kit compliant?',
        a: [
          'No. Packaging does not create regulatory compliance. What your product requires, and whether it may lawfully be supplied, are matters for you and your regulatory advisers.',
        ],
      },
      {
        q: 'Can I have a plain carton to over-label later?',
        a: [
          'Yes. Plain or single-colour cartons with a defined matte area for an applied label are common in this category, particularly for practitioner supply.',
        ],
      },
      {
        q: 'Do you produce trade cases for multiple kits?',
        a: [
          'Yes. A corrugated case with partitions, sized to the loaded kit rather than to a stock dimension.',
        ],
      },
    ],
    related: [
      {
        path: '/2-vial-kit-boxes/',
        title: '2-Vial Kit Boxes',
        why: 'The same layout thinking where a diluent vial replaces the ampoule.',
      },
      {
        path: '/peptide-boxes-eva-foam-insert/',
        title: 'Peptide Boxes with EVA Foam Insert',
        why: 'Foam is what makes a safe ampoule cradle rather than just a locating one.',
      },
      {
        path: '/bacteriostatic-water-packaging-boxes/',
        title: 'Bacteriostatic Water Packaging Boxes',
        why: 'Where the diluent is a vial rather than an ampoule and is packed in quantity.',
      },
      {
        path: '/how-to-order/',
        title: 'How to Order',
        why: 'Multi-component kits need every component in hand before design starts.',
      },
    ],
    cta: {
      heading: 'Send every component, including the awkward ones',
      body: 'Ampoules, syringes and swabs all change the insert. Send the complete set of what goes in the box and we will cut a profile for each.',
      button: 'Request a kit carton quote',
    },
    seo: {
      title: 'HCG Vial Boxes | Custom Multi-Component Kit Cartons',
      description:
        'Custom empty kit cartons and inserts for HCG vial packaging applications, with vial cavities, ampoule cradles and syringe channels. Packaging supplier only.',
    },
    facets: {
      vialSizes: ['2ml', '3ml', '5ml', '10ml', 'Ampoule'],
      capacity: '2–4 components',
      boxStyle: 'Tuck end, two-piece, flip top, sleeve and tray, auto-lock',
      materials: ['SBS paperboard', 'Rigid chipboard', 'Kraft paperboard', 'E-flute corrugated', 'Recyclable paper-based'],
      inserts: ['Mixed-profile foam block', 'Folded cradle', 'Formed tray', 'Partitions'],
      printing: ['CMYK', 'PMS', 'Position labels', 'Inner lid diagram'],
      finishes: ['Matte lamination', 'Aqueous coating', 'Spot UV', 'Soft-touch'],
    },
  },

  {
    slug: 'bacteriostatic-water-packaging-boxes',
    path: '/bacteriostatic-water-packaging-boxes/',
    name: 'Bacteriostatic Water Packaging Boxes',
    h1: 'Bacteriostatic Water Packaging Boxes',
    category: 'compound-specific-packaging',
    summary:
      'High-count, cost-driven cartons for larger multi-dose diluent vials, usually plain or lightly printed and designed to be over-labelled downstream.',
    intro: [
      'Diluent packaging is a volume business, and the economics work differently from branded product cartons. Vials are larger — commonly 10ml to 30ml — counts per case are higher, printing is often minimal, and the carton is frequently over-labelled by whoever distributes it.',
      'That makes cost per unit and case efficiency the dominant considerations. Peptides Boxes produces these cartons, partitions and labels as empty packaging components; we do not manufacture, supply or sell bacteriostatic water or any other liquid.',
    ],
    images: [
      {
        file: 'bacteriostatic-water-packaging-boxes-1.png',
        alt: 'Open white case showing ten large multi-dose vials with pink caps arranged in two rows',
        caption: 'Ten-count case with vials arranged in two rows of five.',
      },
      {
        file: 'bacteriostatic-water-packaging-boxes-2.png',
        alt: 'Tall printed carton standing beside a 30ml multi-dose vial with a blue cap',
        caption: 'Single-vial carton proportioned for a 30ml multi-dose vial.',
      },
      {
        file: 'bacteriostatic-water-packaging-boxes-3.png',
        alt: 'Blue and white multi-count carton printed with product and volume information panels',
        caption: 'Multi-count carton with information panels on the front and side.',
      },
    ],
    sections: [
      {
        heading: 'Larger vials change the arithmetic',
        body: [
          'A 30ml multi-dose vial is a substantially bigger and heavier object than a 5ml peptide vial. Filled, ten of them in one case is a real load, and the packaging has to be specified accordingly rather than scaled up from a smaller design.',
        ],
        list: [
          { term: 'Higher loaded weight', text: 'A tucked bottom flap is not appropriate; auto-lock or a two-piece structure is.' },
          { term: 'Deeper cavities', text: 'A taller vial needs support over more of its height to stay upright.' },
          { term: 'Partitions over platforms', text: 'At this weight, cells with walls on four sides beat a punched deck.' },
          { term: 'Case-level thinking', text: 'The pack is often the shipping unit, not something inside another box.' },
        ],
      },
      {
        heading: 'Designing for over-labelling',
        body: [
          'These cartons are frequently labelled downstream, and designing for that from the start avoids a common and expensive problem.',
        ],
        list: [
          { term: 'Defined clear zone', text: 'An area sized to the applied label, kept free of printed content.' },
          { term: 'Matte or uncoated finish there', text: 'Gloss laminate can reject label adhesive; a matte area holds it.' },
          { term: 'Flat panel only', text: 'A label applied across a crease will lift at the fold.' },
          { term: 'Barcode kept clear', text: 'Positioned where an applied label will not cover it.' },
          { term: 'Plain carton option', text: 'Some customers order entirely unprinted cartons and apply all content by label.' },
        ],
      },
      {
        heading: 'Formats we build',
        list: [
          { term: 'Single-vial carton', text: 'For 10ml to 30ml vials sold individually.' },
          { term: 'Ten-count case, 5 × 2', text: 'The most common trade unit; partitioned corrugated or heavy board.' },
          { term: 'Twenty-five count case', text: 'A 5 × 5 grid for higher-volume distribution.' },
          { term: 'Paired with an active vial', text: 'A two-position kit carton where the diluent accompanies another vial.' },
        ],
        outro: [
          'Where the diluent ships as half of a paired kit rather than in bulk, the cavity logic on the [2-vial kit boxes](/2-vial-kit-boxes/) page applies instead.',
        ],
      },
      {
        heading: 'Materials, chosen for cost and strength',
        body: [
          'This is a category where corrugated board frequently makes more sense than a printed folding carton, and it is worth saying so directly.',
        ],
        list: [
          { term: 'B-flute corrugated', text: 'The workhorse for ten- and twenty-five count cases. Strong, cheap, prints adequately.' },
          { term: 'E-flute corrugated', text: 'Where the case is retail-facing and print quality matters more.' },
          { term: 'Heavier SBS paperboard', text: 'For single-vial cartons and smaller counts.' },
          { term: 'Kraft board', text: 'Plain, functional and the lowest-cost option for a carton that will be over-labelled anyway.' },
          { term: 'Recyclable paper-based stock', text: 'Straightforward here, since these packs rarely need lamination or foam.' },
        ],
      },
      {
        heading: 'Inserts and partitions',
        list: [
          { term: 'Twin-wall corrugated partitions', text: 'The standard for multi-count cases; cells stiffen the case as well as separating vials.' },
          { term: 'Single-wall partitions', text: 'Adequate for lighter counts and smaller vials.' },
          { term: 'Die-cut deck', text: 'For single-vial cartons where the vial base rests on the box floor.' },
          { term: 'Moulded pulp tray', text: 'Where a formed tray is wanted without plastic.' },
        ],
        outro: [
          'Partition assembly is worth planning: a twenty-five cell grid takes noticeably longer to erect than a ten cell one, and that time is a real cost at volume. The [custom box inserts](/custom-box-inserts/) page covers the options.',
        ],
      },
      {
        heading: 'Printing that suits a low-cost carton',
        list: [
          { term: 'One-colour printing', text: 'The most common specification. Product identification and handling text in a single ink.' },
          { term: 'Two-colour', text: 'A brand colour plus black, where some differentiation is wanted.' },
          { term: 'CMYK process', text: 'Where the case is retail-facing rather than trade.' },
          { term: 'Plain unprinted', text: 'A genuine option, and the cheapest; all content applied by label.' },
        ],
      },
      {
        heading: 'Finishing',
        list: [
          { term: 'No coating', text: 'Common and appropriate; uncoated board takes labels best.' },
          { term: 'Aqueous coating', text: 'Light scuff protection while staying in a paper recycling stream.' },
          { term: 'Matte lamination', text: 'Only where the carton is retail-facing, and never over the label zone.' },
        ],
      },
      {
        heading: 'Vial labels for larger formats',
        body: [
          'A 30ml vial gives a much larger label panel than a peptide vial, which changes what is practical.',
        ],
        list: [
          { term: 'Larger panel area', text: 'Room for full product information without reducing type size.' },
          { term: 'Wrap-around labels', text: 'A single label covering most of the vial circumference.' },
          { term: 'Moisture-resistant materials', text: 'For vials stored in a refrigerator or handled with damp hands.' },
          { term: 'Variable data', text: 'Batch, lot and expiry printed per unit.' },
        ],
        outro: [
          'Material and adhesive choices for glass vials of all sizes are set out on the [custom peptide vial labels](/custom-peptide-vial-labels/) page.',
        ],
      },
      {
        heading: 'Ordering',
        list: [
          { term: '1. Vial size and count', text: 'These two numbers set almost the whole specification.' },
          { term: '2. Over-label dimensions', text: 'If a label will be applied, give us its size so we reserve the area.' },
          { term: '3. Case or carton', text: 'We will quote corrugated and folding board so the cost difference is visible.' },
          { term: '4. Loaded sample', text: 'Filled to the actual weight, so the base and partitions can be checked.' },
          { term: '5. Production', text: 'Printed if required, cut, glued, with partitions supplied flat.' },
        ],
      },
      {
        heading: 'Artwork responsibility',
        list: [
          { text: 'We print what you supply and approve; we do not author packaging content.' },
          { text: 'We do not review artwork for regulatory compliance or required statements.' },
          { text: 'Preflight checks cover production issues only.' },
          { text: 'Determining what your packaging and labels must show is your responsibility.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Cases are loaded to the stated weight and checked for base integrity.' },
          { text: 'Partition grids are checked for square and for cell fit against the actual vial.' },
          { text: 'The reserved label zone is checked for coating and position.' },
          { text: 'Board grade is verified against the specification.' },
          { text: 'Counts are checked at packing.' },
        ],
      },
      {
        heading: 'Packaging supply scope',
        list: [
          { text: 'Peptides Boxes supplies empty cartons, cases, partitions and labels only.' },
          { text: 'No bacteriostatic water, diluent, solvent or liquid of any kind is supplied with any order.' },
          { text: 'We make no claims about the sterility, suitability or safety of anything a customer packs.' },
          { text: 'Customers are responsible for all legal, labelling, testing, storage, shipping and regulatory obligations.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Empty cartons, cases, partitions and labels for bacteriostatic water packaging applications' },
      { label: 'Typical vial sizes', value: '10ml, 20ml and 30ml multi-dose vials' },
      { label: 'Common counts', value: '1, 10 (5 × 2) and 25 (5 × 5) per case' },
      { label: 'Structures', value: 'Auto-lock carton, two-piece, partitioned corrugated case' },
      { label: 'Materials', value: 'B-flute and E-flute corrugated, heavier SBS paperboard, kraft board, recyclable paper-based' },
      { label: 'Inserts', value: 'Twin-wall partitions, single-wall partitions, die-cut deck, moulded pulp tray' },
      { label: 'Over-labelling', value: 'Defined matte or uncoated clear zone on a flat panel, sized to your label' },
      { label: 'Printing', value: 'One-colour, two-colour, CMYK, or entirely plain' },
      { label: 'Finishes', value: 'Uncoated, aqueous coating, matte lamination (outside the label zone)' },
      { label: 'Contents supplied', value: 'Empty packaging only — no bacteriostatic water, no diluent, no liquid' },
    ],
    faqs: [
      {
        q: 'Do you sell bacteriostatic water?',
        a: [
          'No. We manufacture packaging. Orders contain empty cartons, cases, partitions or labels and nothing else. We have never supplied a liquid, diluent or compound of any kind.',
        ],
      },
      {
        q: 'Why is corrugated often better than a printed carton here?',
        a: [
          'Because the load is heavier and the print requirement is usually lower. A partitioned B-flute case protects ten large vials far better than a folding carton and costs less. If the case is retail-facing, E-flute gives a better print surface.',
        ],
      },
      {
        q: 'How much space should I leave for an applied label?',
        a: [
          'Measure the label your distributor actually uses and give us those dimensions plus a small margin. We reserve that area, keep it off any crease, and specify a matte or uncoated finish so the adhesive holds.',
        ],
      },
      {
        q: 'Can I order completely plain cartons?',
        a: [
          'Yes, and it is a common choice in this category. An unprinted kraft or white carton with all content applied by label is the lowest-cost route.',
        ],
      },
      {
        q: 'Do twenty-five cell partitions take long to assemble?',
        a: [
          'Longer than ten, noticeably. At volume that assembly time is a real cost, so it is worth comparing a 5 × 5 partition grid against two 5 × 2 cases before deciding.',
        ],
      },
      {
        q: 'What holds a 30ml vial best?',
        a: [
          'Twin-wall partitions. A punched deck locates the vial but a heavy multi-dose vial needs walls on four sides, particularly when the case is the shipping unit.',
        ],
      },
      {
        q: 'Can these cases double as shipping boxes?',
        a: [
          'Often, yes — that is one reason corrugated is the usual material here. If they will be shipped, tell us so the board grade accounts for stacking as well as content weight.',
        ],
      },
      {
        q: 'Will your packaging make my product compliant?',
        a: [
          'No. Packaging does not create compliance. What your product requires, and whether it may lawfully be supplied, are matters for you and your regulatory advisers.',
        ],
      },
      {
        q: 'Do you supply matching labels for the vials?',
        a: [
          'Yes. A larger vial gives a generous label panel, and wrap-around labels are straightforward at these diameters.',
        ],
      },
      {
        q: 'What is the cheapest workable specification?',
        a: [
          'Unprinted kraft B-flute case, single-wall partitions, all content applied by label. That is the floor, and for high-volume diluent supply it is frequently the right answer.',
        ],
      },
    ],
    related: [
      {
        path: '/10ml-peptide-vial-boxes/',
        title: '10ml Peptide Vial Boxes',
        why: 'The structural detail for larger, heavier vials in a single carton.',
      },
      {
        path: '/hcg-vial-boxes/',
        title: 'HCG Vial Boxes',
        why: 'Where the diluent is packed as part of a kit rather than in bulk.',
      },
      {
        path: '/custom-box-inserts/',
        title: 'Custom Box Inserts',
        why: 'Partition assembly time is a real cost at twenty-five cells per case.',
      },
      {
        path: '/peptide-shipping-boxes/',
        title: 'Peptide Shipping Boxes',
        why: 'These cases are often the shipping unit, so board grade has to cover stacking too.',
      },
    ],
    cta: {
      heading: 'Two numbers get you a price',
      body: 'Tell us the vial size and how many per case, and whether a label goes on afterwards. That is usually enough for a specification and a quote.',
      button: 'Request a case quote',
    },
    seo: {
      title: 'Bacteriostatic Water Packaging Boxes | Custom Cases',
      description:
        'Custom empty cartons, partitioned cases and labels for bacteriostatic water packaging applications in 10ml to 30ml formats. Packaging supplier only.',
    },
    facets: {
      vialSizes: ['10ml', '20ml', '30ml'],
      capacity: '1–25 vials',
      boxStyle: 'Auto-lock carton, two-piece, partitioned corrugated case',
      materials: ['B-flute corrugated', 'E-flute corrugated', 'SBS paperboard', 'Kraft board', 'Recyclable paper-based'],
      inserts: ['Twin-wall partitions', 'Single-wall partitions', 'Die-cut deck', 'Moulded pulp tray'],
      printing: ['One-colour', 'Two-colour', 'CMYK', 'Plain unprinted'],
      finishes: ['Uncoated', 'Aqueous coating', 'Matte lamination'],
    },
  },
];
