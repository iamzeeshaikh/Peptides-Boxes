import type { Product } from '../types';

/**
 * Vial kit packaging — boxes defined by how many vials they organise and how
 * those vials relate to each other. Each page takes a different angle:
 *
 *  1 vial  → presentation, immobilisation, leaflet placement
 *  2 vials → paired components, orientation, glass-on-glass separation
 *  4 vials → sequenced sets and layout geometry
 *  6 vials → tray economics and the weight threshold
 * 10 vials → organisation at scale, box strength, load distribution
 */
export const kitProducts: Product[] = [
  {
    slug: 'single-vial-packaging-boxes',
    path: '/single-vial-packaging-boxes/',
    name: 'Single Vial Packaging Boxes with Insert',
    h1: 'Single Vial Packaging Boxes with Insert',
    category: 'vial-kit-boxes',
    summary:
      'One vial, one box, held in a fitted insert so it cannot move — the format for products that are sold, shipped and presented individually.',
    intro: [
      'A single-vial box has one job that a multi-count box does not: it has to make one small object feel like a complete product. There is no row of vials to create visual rhythm, no tray to fill the space. Everything rests on how the vial is presented when the lid comes off.',
      'The second job is more practical. A lone vial in an oversized box is the easiest way to break glass in transit, because there is nothing else in the pack to stop it moving. The insert is not decoration here — it is the whole protection system.',
    ],
    images: [
      {
        file: 'peptide-boxes-cardboard-insert-1.png',
        alt: 'Navy single vial box opened to show one labelled peptide vial seated in a white fitted insert',
        caption: 'One vial, centred and held by a fitted platform so it cannot shift.',
      },
      {
        file: 'tuck-end-peptide-boxes-2.png',
        alt: 'Open tuck end carton with a die-cut insert holding a single BPC-157 vial, shown beside the vial',
        caption: 'Folding carton with a punched platform — the low-cost single-vial format.',
      },
      {
        file: 'flip-top-peptide-boxes-3.png',
        alt: 'White magnetic flip top box open to reveal a single frosted vial and a printed information card',
        caption: 'Presentation build with space for a printed card alongside the vial.',
      },
    ],
    sections: [
      {
        heading: 'Immobilising a single vial',
        body: [
          'When a box contains one vial and nothing else, the vial will find every millimetre of free space you leave it. The fix is not more void fill; it is a cavity that holds the vial before the box is even closed.',
          'We size the cavity so the vial is retained by the insert alone, then use the lid as a light secondary stop. If you shake the closed box and hear anything, the specification is wrong and we change it.',
        ],
        list: [
          { term: 'Retained without the lid', text: 'The insert should hold the vial when the box is open and inverted.' },
          { term: 'Centred, not cornered', text: 'Placing the vial centrally keeps board between the glass and every edge of the box.' },
          { term: 'No shared void', text: 'Any leaflet or card sits in its own slot so it cannot slide under the vial and lift it out of the cavity.' },
        ],
      },
      {
        heading: 'Who uses single-vial boxes',
        list: [
          { term: 'Direct-to-customer suppliers', text: 'Where each order is one vial and the box is posted on its own.' },
          { term: 'Sample and evaluation units', text: 'A single vial presented properly does more for a first impression than a padded envelope.' },
          { term: 'High-value or low-volume products', text: 'Where the per-unit packaging cost is small relative to the product.' },
          { term: 'Clinic and pharmacy dispensing', text: 'One boxed unit per patient record, often over-labelled at the point of dispensing.' },
        ],
        outro: [
          'If you are weighing this against sending several vials in one box, the cost and handling comparison in our article on [single-vial boxes versus multi-vial kit boxes](/blog/single-vial-boxes-vs-multi-vial-kit-boxes/) is the fastest way to decide.',
        ],
      },
      {
        heading: 'Insert options for one vial',
        body: [
          'All four options below genuinely work for a single vial. The right one depends on how the box travels and how much the opening moment matters.',
        ],
        list: [
          { term: 'Die-cut paperboard platform', text: 'A folded deck with a punched hole. Recyclable with the carton, lowest cost, and the most common choice.' },
          { term: 'EVA foam block', text: 'A milled cavity that grips the vial body over its full height. The right answer when the box is posted alone.' },
          { term: 'Moulded pocket', text: 'A formed tray that holds the vial at a fixed angle — useful behind a window.' },
          { term: 'Folded paperboard cradle', text: 'A shaped fold that supports the vial on its side, for flatter packs that fit a letterbox.' },
        ],
        outro: [
          'The practical difference between the first two is set out in our comparison of [EVA foam and cardboard inserts](/blog/eva-foam-vs-cardboard-inserts/), including how each behaves after repeated opening.',
        ],
      },
      {
        heading: 'Fitting a leaflet, card or accessory',
        body: [
          'Most single-vial packs carry something besides the vial. Planning for it early keeps the box small.',
        ],
        list: [
          { term: 'Folded leaflet', text: 'Sits beneath the insert platform, so it does not interfere with the vial cavity.' },
          { term: 'Printed card', text: 'Held in a slot beside or behind the vial, visible immediately on opening.' },
          { term: 'Syringe or diluent ampoule', text: 'Given its own cavity profile; a round-bottom ampoule needs a different cradle to a flat-bottom vial.' },
          { term: 'Desiccant sachet', text: 'Placed in a recess so it cannot end up wedged against the vial.' },
        ],
      },
      {
        heading: 'Box sizes for a single vial',
        list: [
          { term: '2ml vial', text: 'Commonly around 25 × 25 × 55 mm internal.' },
          { term: '3ml vial', text: 'Commonly around 25 × 25 × 62 mm internal.' },
          { term: '5ml vial', text: 'Commonly around 30 × 30 × 55 mm internal.' },
          { term: '10ml vial', text: 'Commonly around 34 × 34 × 62 mm internal.' },
          { term: 'With a leaflet compartment', text: 'Add roughly 5–8 mm on the smallest axis, depending on fold count.' },
        ],
        outro: [
          'Exact internal dimensions depend on your vial and your insert. The vial-by-vial detail is on the [vial size packaging](/vial-size-packaging/) hub.',
        ],
      },
      {
        heading: 'Materials',
        list: [
          { term: 'SBS paperboard', text: 'The default for folding cartons — bright, prints well, folds cleanly at small sizes.' },
          { term: 'Rigid chipboard', text: 'For flip-top and magnetic builds where the box is part of the product.' },
          { term: 'Kraft paperboard', text: 'A natural, unbleached look suited to simple one-colour designs.' },
          { term: 'Recyclable paper-based stock', text: 'Pair with a paperboard insert so the whole pack stays in one recycling stream.' },
        ],
      },
      {
        heading: 'Printing and finishing on a small pack',
        body: [
          'With one vial inside, the box itself carries the entire brand impression, so finishing has more effect here per dollar than on a larger pack.',
        ],
        list: [
          { term: 'CMYK or PMS printing', text: 'Full-colour artwork, or spot colour where the brand shade has to stay exact.' },
          { term: 'Inside printing', text: 'Particularly effective on flip-top builds where the inner lid faces the customer.' },
          { term: 'Soft-touch coating', text: 'The single most noticeable upgrade on a small box.' },
          { term: 'Foil and spot UV', text: 'Best used on one element rather than several — a small panel crowds quickly.' },
          { term: 'Deboss', text: 'A shallow deboss on rigid board gives a quiet, expensive-feeling detail.' },
        ],
      },
      {
        heading: 'Structures we build for single vials',
        list: [
          { term: 'Straight tuck end', text: 'The economical baseline; ships flat and assembles in seconds.' },
          { term: 'Flip top with magnetic closure', text: 'A hinged lid that stays attached; see [flip top peptide boxes with insert](/flip-top-peptide-boxes/).' },
          { term: 'Two-piece lid and base', text: 'A separate lid lifted clear of the base, revealing the vial in one motion.' },
          { term: 'Sleeve and tray', text: 'A drawer action that reveals the vial gradually.' },
        ],
      },
      {
        heading: 'Ordering',
        list: [
          { term: '1. Send the vial', text: 'A physical sample removes all guesswork about shoulder profile and cap diameter.' },
          { term: '2. Confirm the extras', text: 'Tell us about any leaflet, card, syringe or desiccant that shares the box.' },
          { term: '3. Structure and quote', text: 'We propose a build and price it at your quantity.' },
          { term: '4. Die line, proof, sample', text: 'Artwork onto our die line, digital proof, then a physical fit sample.' },
          { term: '5. Production', text: 'Printed, cut, glued, inserted where required, and packed.' },
        ],
        outro: [
          'The complete stage-by-stage process, including what we need from you and when, is on the [how to order](/how-to-order/) page.',
        ],
      },
      {
        heading: 'Artwork guidance',
        list: [
          { text: 'Design the inside as well as the outside — on a single-vial pack the interior is seen properly.' },
          { text: 'If a leaflet is included, keep printed content off the panel it sits behind.' },
          { text: 'Leave a clear zone if a dispensing label will be applied over the box.' },
          { text: 'Supply the file as print-ready PDF — 3 mm bleed, type outlined, images at 300 dpi.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Every insert design is fit-tested with a real vial before production is released.' },
          { text: 'Assembled samples are inverted and shaken as a movement check.' },
          { text: 'Colour is checked against the approved proof throughout the run.' },
          { text: 'Magnetic and hinged builds are opened and closed repeatedly on sample units.' },
          { text: 'Counts and visual condition are checked at packing.' },
        ],
      },
      {
        heading: 'Shipping the finished packs',
        body: [
          'A single-vial box is often the outermost packaging your customer sees, which changes what it has to withstand.',
        ],
        list: [
          { text: 'If the box is posted on its own, specify foam rather than paperboard and expect a heavier board caliper.' },
          { text: 'If it travels inside a mailer or case, a paperboard insert is usually sufficient.' },
          { text: 'Flat-packed cartons are supplied banded and cased; rigid builds ship assembled.' },
          { text: 'Nationwide delivery to business and residential addresses.' },
        ],
        outro: [
          'For single packs that need coolant in transit, the outer has to hold a gel pack without pressing on the box — that geometry is covered on the [peptide shipping boxes](/peptide-shipping-boxes/) page.',
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Single vial packaging boxes with fitted insert' },
      { label: 'Capacity', value: 'One vial, optionally with leaflet, card, syringe or ampoule' },
      { label: 'Vial sizes', value: '2ml, 3ml, 5ml, 10ml and non-standard formats' },
      { label: 'Structures', value: 'Straight tuck end, flip top magnetic, two-piece lid and base, sleeve and tray' },
      { label: 'Materials', value: 'SBS paperboard, rigid chipboard, kraft paperboard, recyclable paper-based stock' },
      { label: 'Inserts', value: 'Die-cut paperboard platform, EVA foam block, moulded pocket, folded cradle' },
      { label: 'Printing', value: 'CMYK, PMS spot, one-colour, inside printing' },
      { label: 'Finishes', value: 'Matte or gloss lamination, soft-touch, spot UV, foil, emboss, deboss, aqueous' },
      { label: 'Movement check', value: 'Assembled samples are inverted and shaken before release' },
      { label: 'Contents supplied', value: 'Empty packaging only — no vials, no vial contents' },
    ],
    faqs: [
      {
        q: 'How do I stop one vial rattling in a box?',
        a: [
          'By sizing the cavity to the vial rather than adding filler around it. A correctly cut insert holds the vial with light friction, so the box can be inverted and shaken without the vial moving. Void fill is a symptom of a box that is too big.',
        ],
      },
      {
        q: 'Is foam necessary for a single vial?',
        a: [
          'It depends on how the box travels. Inside an outer case, a die-cut paperboard platform is normally enough. Posted on its own with no secondary packaging, foam is the safer specification because it absorbs impact rather than just locating the vial.',
        ],
      },
      {
        q: 'Can I include a leaflet without making the box bigger?',
        a: [
          'Usually, yes. Placing a folded leaflet beneath the insert platform uses space that is otherwise wasted. It only forces the box larger when the leaflet has many folds or is a heavier stock.',
        ],
      },
      {
        q: 'What is the difference between this and a 5ml vial box?',
        a: [
          'This page is about the format — one vial, presented on its own. The [5ml peptide vial boxes](/5ml-peptide-vial-boxes/) page is about the vial size and covers single and multi-count layouts. Most single-vial projects end up referencing both.',
        ],
      },
      {
        q: 'Can the box be sized to fit through a letterbox?',
        a: [
          'Often, with a cradle insert that lays the vial on its side rather than standing it upright. Whether your product is suitable for horizontal storage or transit is a decision for you, not one we can make.',
        ],
      },
      {
        q: 'Do you offer tamper-evident closures on single-vial boxes?',
        a: [
          'Yes — tamper-evident seal labels, perforated opening features or a security sticker across the closure. Which of these is appropriate for your market is your call.',
        ],
      },
      {
        q: 'Can we add a syringe or a diluent ampoule to the same box?',
        a: [
          'Yes. The insert simply gains a second cavity shaped for that component. Round-bottomed ampoules need a cradle rather than a straight hole, so send a sample of that item too.',
        ],
      },
      {
        q: 'Will the box work if we change to a slightly taller vial?',
        a: [
          'If the diameter is unchanged and the height increase is small, often the outer carton can stay and only the insert changes. Send us the new vial and we will confirm before you commit to anything.',
        ],
      },
      {
        q: 'Can I get a printed inner lid?',
        a: [
          'Yes, and on flip-top and two-piece builds it is one of the better places to invest, because the inner lid is directly in view when the customer opens the box.',
        ],
      },
      {
        q: 'Do you fill or assemble the boxes with product?',
        a: [
          'No. We supply empty packaging. Filling, sealing, labelling and any handling of vial contents happens at your facility or your contract packer.',
        ],
      },
    ],
    related: [
      {
        path: '/flip-top-peptide-boxes/',
        title: 'Flip Top Peptide Boxes with Insert',
        why: 'The build most single-vial products move to when presentation starts to matter.',
      },
      {
        path: '/peptide-boxes-cardboard-insert/',
        title: 'Peptide Boxes with Cardboard Insert',
        why: 'The lowest-cost way to hold one vial securely, and recyclable with the carton.',
      },
      {
        path: '/2-vial-kit-boxes/',
        title: '2-Vial Kit Boxes',
        why: 'The next step up if you start pairing the vial with a diluent.',
      },
      {
        path: '/custom-peptide-vial-labels/',
        title: 'Custom Peptide Vial Labels',
        why: 'On a single-vial pack the label is seen at the same moment as the box, so the two should match.',
      },
    ],
    cta: {
      heading: 'Get a single-vial box that holds its vial',
      body: 'Send us the vial and anything else that shares the box. We will come back with an insert design, a structure and a price — and a sample you can shake.',
      button: 'Request a single-vial quote',
    },
    seo: {
      title: 'Single Vial Packaging Boxes with Insert | Custom Made',
      description:
        'Custom single vial packaging boxes with fitted die-cut, foam or moulded inserts that stop one vial moving in transit. Leaflet and card options. Get a quote.',
    },
    facets: {
      vialSizes: ['2ml', '3ml', '5ml', '10ml'],
      capacity: '1 vial',
      boxStyle: 'Tuck end, flip top, two-piece, sleeve and tray',
      materials: ['SBS paperboard', 'Rigid chipboard', 'Kraft paperboard', 'Recyclable paper-based'],
      inserts: ['Die-cut paperboard', 'EVA foam', 'Moulded pocket', 'Folded cradle'],
      printing: ['CMYK', 'PMS', 'One-colour', 'Inside printing'],
      finishes: ['Matte lamination', 'Soft-touch', 'Spot UV', 'Foil', 'Deboss', 'Aqueous'],
    },
  },

  {
    slug: '2-vial-kit-boxes',
    path: '/2-vial-kit-boxes/',
    name: '2-Vial Kit Boxes',
    h1: 'Custom 2-Vial Kit Boxes',
    category: 'vial-kit-boxes',
    summary:
      'Two-cavity boxes for paired components — an active vial and its diluent, or two related products — with the glass kept apart.',
    intro: [
      'Two vials in one box is rarely two of the same thing. Most 2-vial kits pair a lyophilised vial with a diluent, or a product with its companion, which means the two cavities often need different diameters, different depths and a clear visual order.',
      'The structural issue is simpler but just as important: two pieces of glass in one pack must never be able to touch. Everything about the insert design follows from those two facts.',
    ],
    images: [
      {
        file: '2-vial-kit-boxes-1.png',
        alt: 'Lavender magnetic closure kit box open to show two vials seated in separate white cavities',
        caption: 'Two separated cavities with a solid wall between them.',
      },
      {
        file: '2-vial-kit-boxes-2.png',
        alt: 'Sealed blister holding a bacteriostatic water vial and a second vial beside a plain white kit carton',
        caption: 'Blister-and-carton format keeping each component in its own sealed pocket.',
      },
      {
        file: '2-vial-kit-boxes-3.png',
        alt: 'White two-vial kit box with a clear moulded tray holding two crimp-sealed vials',
        caption: 'Moulded tray sliding out of a printed outer, with the vials held upright.',
      },
    ],
    sections: [
      {
        heading: 'Two cavities, two different problems',
        body: [
          'When the pack contains an active vial and a diluent vial, the two are usually not the same size. A 2ml lyophilised vial next to a 10ml bacteriostatic water vial is a common pairing, and a single symmetrical insert will fit neither properly.',
          'We cut each cavity to its own component and set a wall between them thick enough that the two cannot make contact even if the box is dropped on a corner. Where the pack is symmetrical — two identical vials — the design problem shifts to preventing them from being confused with each other.',
        ],
        list: [
          { term: 'Independent cavity sizing', text: 'Each cavity is cut to its own component rather than to an average.' },
          { term: 'A real dividing wall', text: 'Foam or board between the two, not just a shared depression.' },
          { term: 'Depth staggering', text: 'Where the components differ in height, cavity depths are staggered so both finish level.' },
          { term: 'Position marking', text: 'Printed numbering or icons on the insert so the user knows which cavity is which.' },
        ],
      },
      {
        heading: 'Common 2-vial pairings',
        list: [
          { term: 'Lyophilised vial plus diluent', text: 'The most frequent kit. Cavities differ in both diameter and depth.' },
          { term: 'Two identical vials', text: 'A two-unit retail pack. Symmetrical cavities, with the differentiation coming from the vial labels.' },
          { term: 'Vial plus syringe or needle', text: 'A straight cavity for the vial and a long channel for the syringe barrel.' },
          { term: 'Vial plus ampoule', text: 'The ampoule needs a cradle rather than a hole, because it has no flat base.' },
        ],
        outro: [
          'If one component is bacteriostatic water, the diluent side of the pack has its own labelling and presentation conventions — those are covered on the [bacteriostatic water packaging boxes](/bacteriostatic-water-packaging-boxes/) page.',
        ],
      },
      {
        heading: 'Layout and box proportions',
        body: [
          'Two vials can sit side by side, front to back, or diagonally. The choice changes the shape of the box and how the kit reads when opened.',
        ],
        list: [
          { term: 'Side by side', text: 'The most common. Produces a wide, shallow box that opens like a small case.' },
          { term: 'Front to back', text: 'A narrower, deeper box that posts more cheaply but presents less well.' },
          { term: 'Staggered', text: 'Offsetting the two cavities lets a slimmer box hold two wider vials.' },
          { term: 'With a syringe channel', text: 'Adds roughly 15–20 mm to one axis, depending on barrel length.' },
        ],
        outro: [
          'Whichever arrangement you choose, the outer carton height is set by the taller of the two components — the [vial size reference](/vial-size-packaging/) gives the typical figures.',
        ],
      },
      {
        heading: 'Materials for a kit box',
        body: [
          'A two-vial kit is heavier than a single-vial box and is usually presented rather than just shipped, which pushes most projects toward a firmer build.',
        ],
        list: [
          { term: 'Rigid chipboard', text: 'The usual choice for magnetic and two-piece kit boxes. Square walls, no flex, premium feel.' },
          { term: 'SBS paperboard', text: 'Suits a folding-carton kit where cost matters more than presentation.' },
          { term: 'Kraft paperboard', text: 'A plainer look, often used for research and laboratory supply kits.' },
          { term: 'Recyclable paper-based stock', text: 'Combine with paperboard partitions rather than foam to keep the pack single-stream.' },
        ],
      },
      {
        heading: 'Insert types for two components',
        list: [
          { term: 'EVA foam with two cavities', text: 'The most secure, and the easiest way to handle two different component profiles in one piece.' },
          { term: 'Moulded or blister tray', text: 'Each component in its own formed pocket. Useful where the two must be visible or sealed separately.' },
          { term: 'Paperboard platform with two holes', text: 'Lowest cost, works well when both components are similar and the box travels inside a case.' },
          { term: 'Folded partition', text: 'A board wall creating two cells; simple, recyclable and effective at preventing contact.' },
        ],
        outro: [
          'Where each component needs to stay in its own sealed pocket, a formed tray is the right structure — see [peptide boxes with blister or moulded tray](/peptide-boxes-blister-tray/) for how those are tooled.',
        ],
      },
      {
        heading: 'Printing a kit box',
        list: [
          { term: 'CMYK process', text: 'For full-colour kit artwork, including printed instructions on the inner lid.' },
          { term: 'PMS spot colour', text: 'Keeps the kit consistent with the single-vial products in the same range.' },
          { term: 'Inside printing', text: 'Kits benefit more than most formats — the inner lid is where sequence and handling notes naturally go.' },
          { term: 'Insert printing', text: 'Numbering or icons printed directly onto the insert so the user knows which vial is which.' },
        ],
      },
      {
        heading: 'Finishing',
        list: [
          { term: 'Soft-touch coating', text: 'Very effective on a kit box, where the customer holds the pack while using it.' },
          { term: 'Matte lamination', text: 'The neutral default; keeps clinical designs calm.' },
          { term: 'Foil stamping', text: 'A logo or rule on the lid of a rigid kit box.' },
          { term: 'Spot UV', text: 'Highlights a single element without adding cost across the whole sheet.' },
          { term: 'Emboss and deboss', text: 'Suited to rigid board; a debossed logo on the lid reads well.' },
        ],
      },
      {
        heading: 'Structures for two-vial kits',
        list: [
          { term: 'Rigid magnetic lid', text: 'The most common kit build. Opens flat, presents both components at once.' },
          { term: 'Two-piece lid and base', text: 'A lift-off lid; slightly cheaper than magnetic and just as square.' },
          { term: 'Sleeve and tray', text: 'A drawer that reveals both cavities together; see [sleeve and tray peptide boxes](/sleeve-tray-peptide-boxes/).' },
          { term: 'Tuck end carton', text: 'Economical where the kit ships inside a case and presentation is secondary.' },
        ],
      },
      {
        heading: 'Ordering a 2-vial kit',
        list: [
          { term: '1. Send both components', text: 'Not just the vials — the syringe, ampoule or leaflet too, if they share the box.' },
          { term: '2. Agree the layout', text: 'We will show you side-by-side and front-to-back options with the cost difference.' },
          { term: '3. Structure and quote', text: 'Build, insert and material specified and priced.' },
          { term: '4. Die line, proof, sample', text: 'A physical sample loaded with your actual components.' },
          { term: '5. Production', text: 'Printed, cut, assembled where required, and packed.' },
        ],
      },
      {
        heading: 'Artwork guidance for kits',
        list: [
          { text: 'Decide early whether sequence information goes on the inner lid, the insert or a card — it changes the die line.' },
          { text: 'If the insert is printed, supply that artwork on the insert die line, not the box die line.' },
          { text: 'Keep any text near the dividing wall clear of the fold or the foam edge.' },
          { text: 'Supply the file as print-ready PDF — 3 mm bleed, type outlined, images at 300 dpi.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Both cavities are fit-tested with the actual components, not with a single representative vial.' },
          { text: 'Assembled samples are inverted to confirm neither component escapes its cavity.' },
          { text: 'Wall thickness between cavities is checked against the approved sample.' },
          { text: 'Magnetic closures are cycled on sample units.' },
          { text: 'Colour, count and finish are checked before packing.' },
        ],
      },
      {
        heading: 'Shipping considerations',
        list: [
          { text: 'A loaded 2-vial kit is heavier than it looks; specify the outer case to the loaded weight.' },
          { text: 'Rigid kit boxes ship assembled and take more volume than flat cartons.' },
          { text: 'Foam and trays are supplied ready to load.' },
          { text: 'Nationwide delivery across the United States.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Custom 2-vial kit boxes' },
      { label: 'Capacity', value: 'Two vials, or one vial plus syringe, ampoule or diluent' },
      { label: 'Cavity sizing', value: 'Each cavity cut independently to its own component' },
      { label: 'Layouts', value: 'Side by side, front to back, staggered, with optional syringe channel' },
      { label: 'Structures', value: 'Rigid magnetic, two-piece lid and base, sleeve and tray, tuck end' },
      { label: 'Materials', value: 'Rigid chipboard, SBS paperboard, kraft paperboard, recyclable paper-based stock' },
      { label: 'Inserts', value: 'Two-cavity EVA foam, moulded/blister tray, die-cut platform, folded partition' },
      { label: 'Printing', value: 'CMYK, PMS spot, inside printing, printed inserts' },
      { label: 'Finishes', value: 'Soft-touch, matte or gloss lamination, spot UV, foil, emboss, deboss' },
      { label: 'Contents supplied', value: 'Empty packaging only — no vials, no diluent, no vial contents' },
    ],
    faqs: [
      {
        q: 'Can one insert hold two different vial sizes?',
        a: [
          'Yes, and that is the normal case for a kit. Each cavity is cut to its own component, with a dividing wall between them. A single symmetrical cavity shape would leave one component loose.',
        ],
      },
      {
        q: 'How do you stop two vials knocking together?',
        a: [
          'With a physical wall between the cavities — foam, board or the moulded tray itself — rather than relying on the cavities being far apart. Distance alone does not help once the box is dropped.',
        ],
      },
      {
        q: 'Can we print numbers on the insert so users know the order?',
        a: [
          'Yes. Numbering, icons or short labels can be printed directly onto a paperboard insert, or onto a card that sits over the cavities. Deciding what those instructions say is your responsibility.',
        ],
      },
      {
        q: 'What if one component is an ampoule rather than a vial?',
        a: [
          'An ampoule usually has no flat base, so it needs a cradle profile rather than a straight hole. Send us the ampoule with the vial and the insert will be cut for both.',
        ],
      },
      {
        q: 'Is a magnetic closure worth the extra cost on a kit?',
        a: [
          'It depends on whether the customer keeps the box. If the pack is opened once and discarded, a two-piece lid does the same job for less. If the box is reopened over a period of use, the magnetic closure holds up much better.',
        ],
      },
      {
        q: 'Can the kit include a syringe?',
        a: [
          'Yes — a channel is cut alongside the vial cavities. Barrel length and plunger position affect the box footprint, so send the actual syringe rather than a specification sheet.',
        ],
      },
      {
        q: 'Do you supply the diluent or the vials?',
        a: [
          'No. Peptides Boxes supplies empty packaging, inserts and labels. Every component that goes into the kit is sourced and filled by you.',
        ],
      },
      {
        q: 'Can the kit box be tamper-evident?',
        a: [
          'Yes, through seal labels across the opening edge, a perforated tear strip, or a shrink band. Whether tamper evidence is required for your product and market is a decision for you.',
        ],
      },
      {
        q: 'How much bigger is a 2-vial kit than a single-vial box?',
        a: [
          'Roughly double on one axis, plus the dividing wall — so a little over double the footprint, and the same height. The height only changes if the two components differ significantly.',
        ],
      },
      {
        q: 'Can we scale the same design up to four vials later?',
        a: [
          'The artwork and finishing can carry over, but the die line will be new. Many customers plan the range at the outset so the [4-vial kit box](/4-vial-kit-boxes/) shares a visual language with the two-vial pack.',
        ],
      },
    ],
    related: [
      {
        path: '/peptide-boxes-blister-tray/',
        title: 'Peptide Boxes with Blister or Moulded Tray',
        why: 'The right structure when each kit component needs its own sealed pocket.',
      },
      {
        path: '/bacteriostatic-water-packaging-boxes/',
        title: 'Bacteriostatic Water Packaging Boxes',
        why: 'Covers the diluent half of a paired kit, including its distinct labelling area.',
      },
      {
        path: '/4-vial-kit-boxes/',
        title: '4-Vial Kit Boxes',
        why: 'The next size in the range, if the kit grows from a pair to a sequence.',
      },
      {
        path: '/rigid-peptide-boxes/',
        title: 'Rigid Peptide Boxes with Magnetic Closure',
        why: 'The construction most 2-vial kits are built on once presentation matters.',
      },
    ],
    cta: {
      heading: 'Send us both components',
      body: 'Kits go wrong when the insert is designed around one vial and the other is squeezed in afterwards. Send us everything that shares the box and we will cut cavities for each of them.',
      button: 'Quote my 2-vial kit',
    },
    seo: {
      title: '2-Vial Kit Boxes | Custom Paired Vial Packaging',
      description:
        'Custom 2-vial kit boxes with independently sized cavities for an active vial and its diluent, syringe or ampoule. Foam, tray and partition inserts. Get a quote.',
    },
    facets: {
      vialSizes: ['2ml', '3ml', '5ml', '10ml'],
      capacity: '2 vials (or vial plus component)',
      boxStyle: 'Rigid magnetic, two-piece, sleeve and tray, tuck end',
      materials: ['Rigid chipboard', 'SBS paperboard', 'Kraft paperboard', 'Recyclable paper-based'],
      inserts: ['Two-cavity EVA foam', 'Moulded/blister tray', 'Die-cut platform', 'Folded partition'],
      printing: ['CMYK', 'PMS', 'Inside printing', 'Printed inserts'],
      finishes: ['Soft-touch', 'Matte lamination', 'Gloss lamination', 'Spot UV', 'Foil', 'Emboss', 'Deboss'],
    },
  },

  {
    slug: '4-vial-kit-boxes',
    path: '/4-vial-kit-boxes/',
    name: '4-Vial Kit Boxes',
    h1: 'Custom 4-Vial Kit Boxes',
    category: 'vial-kit-boxes',
    summary:
      'Four-cavity boxes where layout geometry does the work — square, linear or sequenced arrangements that tell the user what order things go in.',
    intro: [
      'Four vials is the first count where layout becomes a design decision rather than an arithmetic one. Two rows of two reads as a set. A single row of four reads as a sequence. The same four vials, arranged differently, communicate different things.',
      'It is also the point where the pack becomes heavy enough to need a proper structure, and where a printed insert starts to earn its cost — because with four cavities, the user needs to know which one to reach for.',
    ],
    images: [
      {
        file: '4-vial-kit-boxes-1.png',
        alt: 'Four-vial therapy kit box open to show four amber vials in a row with a printed instruction lid',
        caption: 'Single-row layout with the printed inner lid carrying the sequence.',
      },
      {
        file: '4-vial-kit-boxes-2.png',
        alt: 'Cream and teal rigid kit box holding four amber vials in a two-by-two fitted tray',
        caption: 'Two-by-two arrangement inside a rigid lid-and-base build.',
      },
      {
        file: '4-vial-kit-boxes-3.png',
        alt: 'Dark green four-vial immunity kit box opened to reveal four labelled vials in a white insert',
        caption: 'Square footprint that ships more efficiently than a long single row.',
      },
    ],
    sections: [
      {
        heading: 'Layout is the design decision',
        body: [
          'A 2 × 2 layout gives a compact, near-square box that stacks and ships well. A 1 × 4 layout gives a long, shallow box that opens like a display and naturally implies an order of use. Neither is better; they answer different questions.',
          'The practical constraint is shipping. A single row of four 5ml vials makes a box roughly 125 mm long, which pushes it out of the smallest carrier bands. A 2 × 2 of the same vials is around 60 mm square, and the cost difference over a production run is real.',
        ],
        list: [
          { term: '2 × 2 square', text: 'Most efficient to ship and to stack. Reads as a set of equals.' },
          { term: '1 × 4 row', text: 'Reads as a sequence. Better for protocols with an order, worse for shipping cost.' },
          { term: '4 in a diamond', text: 'An offset arrangement that can shave width when vials are wide relative to the box.' },
          { term: 'Mixed component layout', text: 'Three vials plus a syringe channel, or two vials plus two ampoules.' },
        ],
      },
      {
        heading: 'Who buys 4-vial kits',
        list: [
          { term: 'Protocol and course sets', text: 'Where four vials are used in a defined order over a period.' },
          { term: 'Multi-product wellness kits', text: 'Four different formulations presented together as a range.' },
          { term: 'Sampler and starter packs', text: 'A trial-size set introducing a customer to a product line.' },
          { term: 'Clinic dispensing sets', text: 'Four units issued together, often over-labelled at dispensing.' },
        ],
        outro: [
          'Where the four vials are different products rather than four of the same, matching vial labels do more for clarity than anything printed on the box — see [custom peptide vial labels](/custom-peptide-vial-labels/) for variable-data options that let each vial differ.',
        ],
      },
      {
        heading: 'Marking sequence and position',
        body: [
          'With four cavities, the user has to know which is which. This is where a kit box either works or quietly confuses people.',
        ],
        list: [
          { term: 'Printed insert', text: 'Numbers or names printed directly beside each cavity — the clearest method, and the cheapest.' },
          { term: 'Printed inner lid', text: 'A diagram or list on the lid that maps to the cavity positions below.' },
          { term: 'Colour-coded cavities', text: 'Different insert colours or printed rings, keyed to the vial labels.' },
          { term: 'Debossed numbering', text: 'On foam inserts, numbers can be cut into the foam surface itself.' },
        ],
      },
      {
        heading: 'Box sizes for four vials',
        list: [
          { term: 'Four 2ml vials, 2 × 2', text: 'Commonly around 50 × 50 × 55 mm internal.' },
          { term: 'Four 3ml vials, 2 × 2', text: 'Commonly around 50 × 50 × 62 mm internal.' },
          { term: 'Four 5ml vials, 2 × 2', text: 'Commonly around 62 × 62 × 55 mm internal.' },
          { term: 'Four 5ml vials, 1 × 4', text: 'Commonly around 125 × 32 × 55 mm internal.' },
          { term: 'Four 10ml vials, 2 × 2', text: 'Commonly around 70 × 70 × 62 mm internal, with partitions.' },
        ],
        outro: [
          'Those internal figures assume a standard vial for each size; if yours differ, the method in our note on [taking vial measurements](/blog/how-to-measure-a-vial-for-custom-packaging/) will give you the right starting numbers.',
        ],
      },
      {
        heading: 'Materials at this weight',
        body: [
          'Four filled vials is enough weight that a plain tuck carton starts to feel inadequate, particularly at 5ml and above.',
        ],
        list: [
          { term: 'Rigid chipboard', text: 'The usual choice. Walls stay square under load and the box survives repeated opening.' },
          { term: 'Heavier SBS paperboard', text: 'Works for 2ml and 3ml kits, ideally with an auto-lock bottom.' },
          { term: 'Kraft paperboard', text: 'For a plainer, more utilitarian kit look.' },
          { term: 'Corrugated board', text: 'Only if the kit is a shipping unit rather than a presentation unit.' },
          { term: 'Recyclable paper-based stock', text: 'Available throughout, best paired with paperboard partitions.' },
        ],
      },
      {
        heading: 'Insert options for four cavities',
        list: [
          { term: 'Single foam block, four cavities', text: 'One piece, no assembly, and the cleanest look when the box opens.' },
          { term: 'Folded partitions', text: 'A four-cell grid. Cheaper than foam at this count and fully recyclable.' },
          { term: 'Moulded tray', text: 'Four formed pockets; the best option if the kit sits behind a window.' },
          { term: 'Die-cut platform', text: 'A four-hole deck. Adequate for light vials inside an outer case.' },
        ],
        outro: [
          'At four cavities the cost gap between foam and partitions narrows considerably. The [custom box inserts](/custom-box-inserts/) page compares them properly, including how each handles a box that is opened repeatedly.',
        ],
      },
      {
        heading: 'Printing',
        list: [
          { term: 'CMYK process', text: 'Full-colour kit artwork including any diagram on the inner lid.' },
          { term: 'PMS spot colour', text: 'Ties the kit to the rest of your range.' },
          { term: 'Inside printing', text: 'The inner lid is prime space on a four-vial kit — it faces the user throughout.' },
          { term: 'Printed inserts', text: 'Cavity numbering and short position labels.' },
        ],
      },
      {
        heading: 'Finishing',
        list: [
          { term: 'Soft-touch coating', text: 'The pack is handled repeatedly over a course of use, so surface feel matters.' },
          { term: 'Matte lamination', text: 'Clean, clinical and resistant to fingerprints.' },
          { term: 'Foil stamping', text: 'On the lid, usually restricted to the logo.' },
          { term: 'Spot UV', text: 'Effective over matte for a single graphic element.' },
          { term: 'Emboss and deboss', text: 'Rigid board holds an impression better than folding board at this size.' },
        ],
      },
      {
        heading: 'Structures',
        list: [
          { term: 'Two-piece lid and base', text: 'Square, strong, and simple to load on a packing line.' },
          { term: 'Rigid magnetic lid', text: 'Best where the box is reopened over a period of use.' },
          { term: 'Book-style hinged box', text: 'Opens flat, showing all four cavities and the printed lid at once.' },
          { term: 'Sleeve and tray', text: 'A four-cavity tray sliding out of a printed sleeve.' },
          { term: 'Auto-lock carton', text: 'The economical option where the kit ships inside a case.' },
        ],
      },
      {
        heading: 'Ordering a 4-vial kit',
        list: [
          { term: '1. Components and order of use', text: 'Send the vials and tell us whether the sequence matters.' },
          { term: '2. Layout decision', text: 'We quote both 2 × 2 and 1 × 4 so the shipping cost difference is visible.' },
          { term: '3. Insert and structure', text: 'Specified against the vial weight and how the kit is used.' },
          { term: '4. Die line, proof, sample', text: 'Including a printed insert proof if the cavities are numbered.' },
          { term: '5. Production', text: 'Printed, cut, assembled and packed.' },
        ],
      },
      {
        heading: 'Artwork guidance',
        list: [
          { text: 'If the inner lid carries a diagram, make sure it matches the physical cavity order — including which way the box opens.' },
          { text: 'Cavity numbering on the insert must be laid out on the insert die line, not the box die line.' },
          { text: 'Allow for the insert flange, which hides a few millimetres around the inside edge.' },
          { text: 'Supply the file as print-ready PDF — 3 mm bleed, type outlined, images at 300 dpi.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'All four cavities are fit-tested, not just one.' },
          { text: 'Printed insert numbering is checked against the approved cavity map.' },
          { text: 'Partition grids are checked for square assembly.' },
          { text: 'Loaded samples are inverted as a movement check.' },
          { text: 'Colour and count are verified before packing.' },
        ],
      },
      {
        heading: 'Shipping',
        list: [
          { text: 'A 2 × 2 kit ships materially cheaper than a 1 × 4 kit of the same vials — we will show you the figures.' },
          { text: 'Rigid kits ship assembled; cartons and partitions ship flat.' },
          { text: 'Outer cases are specified to the loaded weight of the kit.' },
          { text: 'Nationwide delivery across the United States.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Custom 4-vial kit boxes' },
      { label: 'Capacity', value: 'Four vials, or three vials plus a syringe or ampoule' },
      { label: 'Layouts', value: '2 × 2 square, 1 × 4 row, offset diamond, mixed component' },
      { label: 'Sequence marking', value: 'Printed insert, printed inner lid, colour coding, debossed numbering' },
      { label: 'Structures', value: 'Two-piece, rigid magnetic, book-style hinged, sleeve and tray, auto-lock carton' },
      { label: 'Materials', value: 'Rigid chipboard, heavier SBS paperboard, kraft, corrugated, recyclable paper-based' },
      { label: 'Inserts', value: 'Four-cavity EVA foam, folded partitions, moulded tray, die-cut platform' },
      { label: 'Printing', value: 'CMYK, PMS spot, inside printing, printed inserts' },
      { label: 'Finishes', value: 'Soft-touch, matte or gloss lamination, spot UV, foil, emboss, deboss' },
      { label: 'Contents supplied', value: 'Empty packaging only — no vials, no vial contents' },
    ],
    faqs: [
      {
        q: 'Should four vials sit in a square or a row?',
        a: [
          'A square is cheaper to ship and stacks better. A row communicates an order of use and displays better when opened. If the sequence genuinely matters to the user, a row is worth the extra shipping cost; if not, the square usually wins.',
        ],
      },
      {
        q: 'Can the cavities be numbered?',
        a: [
          'Yes. Numbers can be printed onto a paperboard insert, cut into a foam surface, or shown on a diagram printed on the inner lid. Printing on the insert is the clearest and the cheapest of the three.',
        ],
      },
      {
        q: 'Are four cavities better in foam or partitions?',
        a: [
          'Partitions are usually cheaper at this count and are fully recyclable with the carton. Foam looks better on opening and holds vials more firmly, which matters if the kit is posted on its own.',
        ],
      },
      {
        q: 'Can I mix vial sizes in a four-cavity kit?',
        a: [
          'Yes. Each cavity is cut independently, so a kit can hold two 5ml vials and two 2ml vials without either being loose. Send all the components so every cavity is cut correctly.',
        ],
      },
      {
        q: 'How heavy does a four-vial kit get?',
        a: [
          'Enough that we would not recommend a plain tuck-bottom carton at 5ml and above. An auto-lock bottom or a rigid two-piece build handles the load far better.',
        ],
      },
      {
        q: 'Can the box open flat like a book?',
        a: [
          'Yes — a hinged rigid build opens flat and shows all four cavities plus the printed lid at once. It is the most presentation-focused of the four-vial structures.',
        ],
      },
      {
        q: 'Does the kit need to include instructions?',
        a: [
          'That is entirely your decision and depends on your product and market. We can print whatever content you supply on the lid, on the insert or on a separate card. We do not draft or review that content.',
        ],
      },
      {
        q: 'Can a window show the four vials?',
        a: [
          'Yes, and a moulded tray is the best insert to pair it with, because it holds all four vials at the same height and angle behind the film.',
        ],
      },
      {
        q: 'Will you supply matching labels for four different products?',
        a: [
          'Yes. Variable data printing lets each label in the run carry a different name, code or number while keeping the design consistent across the set.',
        ],
      },
      {
        q: 'Do you provide the vials or the formulations?',
        a: [
          'No. We supply the box, the insert and the labels. Everything that goes inside is yours.',
        ],
      },
    ],
    related: [
      {
        path: '/sleeve-tray-peptide-boxes/',
        title: 'Sleeve and Tray Peptide Boxes',
        why: 'A four-cavity tray in a printed sleeve is one of the cleanest ways to present a set.',
      },
      {
        path: '/custom-box-inserts/',
        title: 'Custom Box Inserts',
        why: 'Four cavities is where the foam-versus-partition decision actually changes the price.',
      },
      {
        path: '/6-vial-kit-boxes/',
        title: '6-Vial Kit Boxes',
        why: 'The next step if the protocol runs longer than four units.',
      },
      {
        path: '/custom-peptide-vial-labels/',
        title: 'Custom Peptide Vial Labels',
        why: 'Variable data lets four different vials share one label design.',
      },
    ],
    cta: {
      heading: 'Square or row? We will price both.',
      body: 'Tell us the vials and whether the order of use matters. You will get two layouts, two prices and a clear view of what each costs to ship.',
      button: 'Quote my 4-vial kit',
    },
    seo: {
      title: '4-Vial Kit Boxes | Custom Layouts & Numbered Inserts',
      description:
        'Custom 4-vial kit boxes in 2×2 or single-row layouts with numbered foam, partition or tray inserts. Mixed vial sizes supported. Request a specification and quote.',
    },
    facets: {
      vialSizes: ['2ml', '3ml', '5ml', '10ml', 'Mixed'],
      capacity: '4 vials',
      boxStyle: 'Two-piece, rigid magnetic, book-style, sleeve and tray, auto-lock',
      materials: ['Rigid chipboard', 'SBS paperboard', 'Kraft paperboard', 'Corrugated board', 'Recyclable paper-based'],
      inserts: ['Four-cavity EVA foam', 'Folded partitions', 'Moulded tray', 'Die-cut platform'],
      printing: ['CMYK', 'PMS', 'Inside printing', 'Printed inserts'],
      finishes: ['Soft-touch', 'Matte lamination', 'Gloss lamination', 'Spot UV', 'Foil', 'Emboss', 'Deboss'],
    },
  },

  {
    slug: '6-vial-kit-boxes',
    path: '/6-vial-kit-boxes/',
    name: '6-Vial Kit Boxes',
    h1: 'Custom 6-Vial Kit Boxes',
    category: 'vial-kit-boxes',
    summary:
      'Six-cavity boxes where a fitted tray usually beats individual cavities on both cost and appearance, and where pack weight starts to drive the structure.',
    intro: [
      'Six is the count at which most projects switch from cutting individual cavities to specifying a tray. A six-cavity foam block is a lot of foam; a formed or folded tray does the same job across the whole footprint and often costs less.',
      'It is also the point where the loaded weight of the pack becomes a genuine engineering input. Six filled 5ml vials is not heavy in absolute terms, but concentrated in a small box it is enough to deform a light carton and to break a glued seam on impact.',
    ],
    images: [
      {
        file: '6-vial-kit-boxes-1.png',
        alt: 'Orange and white magnetic kit box open flat showing six vials in a single row of black foam cavities',
        caption: 'Single-row six-vial layout in a book-style magnetic box.',
      },
      {
        file: '6-vial-kit-boxes-2.png',
        alt: 'Navy and orange six-vial kit box shown open with six amber vials in a two-row fitted insert',
        caption: 'Two rows of three — the layout that ships and stacks best.',
      },
      {
        file: '6-vial-kit-boxes-3.png',
        alt: 'Orange tray insert holding six sealed vials inside a slim lidded box, viewed from above',
        caption: 'Full-footprint tray rather than six separate cavities.',
      },
    ],
    sections: [
      {
        heading: 'Why a tray usually wins at six',
        body: [
          'Cutting six separate cavities into a foam block means removing a lot of material, and what is left between the cavities is thin. A tray — moulded, folded or die-cut as one piece — supports across the whole footprint instead, so it holds shape better and uses less material.',
          'The other advantage is loading. Six individual cavities have to be filled one at a time; a tray can be presented to a packing line as a single component. For anyone assembling packs at volume, that difference is worth more than the material saving.',
        ],
        list: [
          { term: 'Better material efficiency', text: 'A tray removes less material than six cavities cut into a block.' },
          { term: 'Faster loading', text: 'One component to place, six pockets to fill.' },
          { term: 'More consistent depth', text: 'A formed tray holds every vial at the same height, which matters behind a window.' },
          { term: 'Cleaner appearance', text: 'No thin foam webs between cavities to tear or compress.' },
        ],
      },
      {
        heading: 'Layouts for six vials',
        list: [
          { term: '2 × 3 grid', text: 'The default. Compact, stacks well, and the strongest footprint per unit of board.' },
          { term: '1 × 6 row', text: 'A long, slim box that opens like a case. Striking, but the most expensive to ship.' },
          { term: '3 × 2 with a centre channel', text: 'Leaves a strip down the middle for a syringe, leaflet or diluent.' },
          { term: 'Stepped tray', text: 'Vials set at slightly different heights so all six labels are visible at once when the lid opens.' },
        ],
      },
      {
        heading: 'Typical uses',
        list: [
          { term: 'Course and protocol packs', text: 'Six units representing a defined period of use.' },
          { term: 'Retail multi-packs', text: 'Six of the same product sold as one unit.' },
          { term: 'Practitioner supply', text: 'Six vials issued to a clinic, often over-labelled on receipt.' },
          { term: 'Sample sets', text: 'Six different formulations presented as a range.' },
        ],
        outro: [
          'Where the six vials will be displayed rather than stored, the presentation formats on the [peptide box styles](/peptide-box-styles/) hub are worth reviewing alongside this page.',
        ],
      },
      {
        heading: 'Weight and structure',
        body: [
          'Six filled vials concentrated in a small box behaves differently from six vials spread across a case. The structure has to carry the load at the base and resist deflection in the side walls.',
        ],
        list: [
          { term: 'Two-piece lid and base', text: 'No glued seam carrying the load. The most reliable structure at this count.' },
          { term: 'Rigid magnetic', text: 'Same strength, plus a closure that survives repeated opening.' },
          { term: 'Auto-lock bottom carton', text: 'The folding-carton option that can actually take the weight.' },
          { term: 'Sleeve and tray', text: 'The tray carries the vials and the sleeve carries the graphics; a genuinely efficient combination at six.' },
          { term: 'Book-style hinged', text: 'Opens flat to show all six at once — best for presentation-led packs.' },
        ],
      },
      {
        heading: 'Materials',
        list: [
          { term: 'Rigid chipboard', text: 'The usual specification for six-vial kits, wrapped in printed paper.' },
          { term: 'Heavier SBS paperboard', text: 'Viable for 2ml and 3ml vials with an auto-lock bottom.' },
          { term: 'Corrugated board', text: 'For six-vial shipping cases rather than presentation kits — E-flute takes print reasonably well.' },
          { term: 'Kraft paperboard', text: 'A plain, utilitarian look for laboratory and research supply.' },
          { term: 'Recyclable paper-based stock', text: 'Pair with a folded paperboard tray to keep the whole pack in one stream.' },
        ],
        outro: [
          'Six filled vials is around the point where board caliper stops being a detail — the [caliper and flute guidance](/packaging-materials/) explains how it is specified.',
        ],
      },
      {
        heading: 'Tray and insert options',
        list: [
          { term: 'Moulded tray', text: 'Six formed pockets in one piece, holding every vial at a consistent height.' },
          { term: 'Folded paperboard tray', text: 'A single die-cut sheet folded into six cells. Recyclable and surprisingly rigid.' },
          { term: 'Foam block with six cavities', text: 'Still the most protective, and the right choice if the pack is posted on its own.' },
          { term: 'Partition grid', text: 'Interlocking board strips forming six cells; the cheapest option at this count.' },
        ],
        outro: [
          'How much movement each of these actually permits, and why that matters more than it sounds, is covered in our note on [reducing vial movement with custom inserts](/blog/how-custom-inserts-reduce-vial-movement/).',
        ],
      },
      {
        heading: 'Printing',
        list: [
          { term: 'CMYK process', text: 'Full-colour artwork across the sleeve, lid and inner panels.' },
          { term: 'PMS spot colour', text: 'Consistency across a range where a six-pack sits beside smaller counts.' },
          { term: 'Inside printing', text: 'A printed inner lid facing six vials is a strong presentation moment.' },
          { term: 'Printed tray', text: 'Position labels or numbering printed onto a paperboard tray.' },
        ],
      },
      {
        heading: 'Finishing',
        list: [
          { term: 'Matte lamination', text: 'Keeps a six-vial box looking calm rather than busy.' },
          { term: 'Soft-touch coating', text: 'A tactile upgrade on a box the customer holds while using it.' },
          { term: 'Spot UV', text: 'A gloss highlight over a matte base on the lid.' },
          { term: 'Foil stamping', text: 'Logo or rule on the lid; the larger lid area at six gives foil more room to work.' },
          { term: 'Emboss and deboss', text: 'Rigid board holds a crisp impression on a lid this size.' },
        ],
      },
      {
        heading: 'How to order',
        list: [
          { term: '1. Vials and layout', text: 'Send a vial and tell us whether all six are identical.' },
          { term: '2. Tray or cavities', text: 'We will price both so the difference is visible rather than assumed.' },
          { term: '3. Structure', text: 'Specified against the loaded weight and how the pack is used.' },
          { term: '4. Die line, proof, sample', text: 'A loaded physical sample is important at this count.' },
          { term: '5. Production', text: 'Printed, cut, assembled and packed.' },
        ],
      },
      {
        heading: 'Artwork guidance',
        list: [
          { text: 'A 2 × 3 layout and a 1 × 6 layout need completely different lid artwork — settle the layout before design starts.' },
          { text: 'If the tray is printed, remember pocket walls will obscure artwork near the cavity edges.' },
          { text: 'On a book-style box, the lid artwork is seen upside down when opened; check the orientation.' },
          { text: 'Supply the file as print-ready PDF — 3 mm bleed, type outlined, images at 300 dpi.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Tray pocket depth is checked across all six positions, not sampled from one.' },
          { text: 'Loaded samples are inverted and shaken.' },
          { text: 'Base strength is checked on loaded samples for auto-lock structures.' },
          { text: 'Magnetic closures are cycled repeatedly on sample units.' },
          { text: 'Colour, registration and count are verified before packing.' },
        ],
      },
      {
        heading: 'Shipping',
        list: [
          { text: 'A 2 × 3 kit costs meaningfully less to ship than a 1 × 6 kit of the same vials.' },
          { text: 'Trays are supplied nested and ready to load.' },
          { text: 'Rigid boxes ship assembled with layer protection between them.' },
          { text: 'Nationwide delivery across the United States.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Custom 6-vial kit boxes' },
      { label: 'Capacity', value: 'Six vials, or five vials plus a syringe or leaflet channel' },
      { label: 'Layouts', value: '2 × 3 grid, 1 × 6 row, 3 × 2 with centre channel, stepped tray' },
      { label: 'Structures', value: 'Two-piece, rigid magnetic, auto-lock carton, sleeve and tray, book-style hinged' },
      { label: 'Materials', value: 'Rigid chipboard, heavier SBS, corrugated board, kraft, recyclable paper-based' },
      { label: 'Inserts', value: 'Moulded tray, folded paperboard tray, six-cavity EVA foam, partition grid' },
      { label: 'Printing', value: 'CMYK, PMS spot, inside printing, printed trays' },
      { label: 'Finishes', value: 'Matte or gloss lamination, soft-touch, spot UV, foil, emboss, deboss' },
      { label: 'Contents supplied', value: 'Empty packaging only — no vials, no vial contents' },
    ],
    faqs: [
      {
        q: 'Why does a tray cost less than six foam cavities?',
        a: [
          'Because cutting six cavities removes a large volume of foam that you still pay for, and leaves thin webs between the pockets. A tray forms or folds the material instead of removing it, so it uses less and holds shape better.',
        ],
      },
      {
        q: 'Is a single row of six worth the extra shipping cost?',
        a: [
          'Only if the pack is a display or presentation piece. A 1 × 6 box is roughly twice as long as a 2 × 3 box, which pushes it into higher dimensional weight bands. We quote both so the decision is informed.',
        ],
      },
      {
        q: 'Can six vials share one box if they are different products?',
        a: [
          'Yes, and it is common. The tray can be printed with position names, and variable-data vial labels let each vial carry its own identity while sharing a design.',
        ],
      },
      {
        q: 'Does a six-vial box need a rigid structure?',
        a: [
          'At 5ml and above we recommend it. A plain tuck-bottom carton holding six filled vials puts all the load on a glued flap, which is the first thing to fail in a drop.',
        ],
      },
      {
        q: 'Can the vials be shown at different heights?',
        a: [
          'Yes, with a stepped tray. It lets all six labels be read at once when the lid opens, which is useful when the vials differ from each other.',
        ],
      },
      {
        q: 'Is a folded paperboard tray strong enough?',
        a: [
          'For most six-vial packs, yes — a correctly designed folded tray is considerably more rigid than it looks, because the folds act as beams. For heavier 10ml vials we would usually specify a moulded tray or foam instead.',
        ],
      },
      {
        q: 'Can we add a syringe or leaflet to a six-vial box?',
        a: [
          'Yes, usually by moving to a 3 × 2 layout with a channel down the centre. That is more efficient than making the box longer.',
        ],
      },
      {
        q: 'Do you print the position numbers, or do we?',
        a: [
          'We print them onto the tray or insert from artwork you supply and approve. The content of any instruction or sequence information is your responsibility.',
        ],
      },
      {
        q: 'How do six-vial boxes ship to us?',
        a: [
          'Rigid boxes arrive assembled with protection between layers. Trays arrive nested. Folding cartons and partitions arrive flat and banded.',
        ],
      },
      {
        q: 'Do you supply the vials?',
        a: [
          'No. We produce empty boxes, trays, inserts and labels only.',
        ],
      },
    ],
    related: [
      {
        path: '/peptide-boxes-blister-tray/',
        title: 'Peptide Boxes with Blister or Moulded Tray',
        why: 'Six is the count where a formed tray becomes the sensible default.',
      },
      {
        path: '/two-piece-peptide-boxes/',
        title: 'Two-Piece Lid and Base Peptide Boxes',
        why: 'A structure with no glued seam under load, which suits six filled vials.',
      },
      {
        path: '/10-vial-kit-boxes/',
        title: '10-Vial Kit Boxes',
        why: 'Where the same tray thinking scales to a larger, heavier pack.',
      },
      {
        path: '/printing-finishes/',
        title: 'Printing and Finishes',
        why: 'A six-vial lid gives foil and spot UV enough room to actually work.',
      },
    ],
    cta: {
      heading: 'Tray or cavities? Let us price both.',
      body: 'Send us your vial and your count. We will quote a formed tray, a folded tray and a foam block against the same box so you can see what each actually costs.',
      button: 'Quote my 6-vial kit',
    },
    seo: {
      title: '6-Vial Kit Boxes | Custom Trays & Rigid Structures',
      description:
        'Custom 6-vial kit boxes with moulded, folded or foam trays in 2×3 and single-row layouts. Rigid and auto-lock structures built for loaded weight. Get a quote.',
    },
    facets: {
      vialSizes: ['2ml', '3ml', '5ml', '10ml'],
      capacity: '6 vials',
      boxStyle: 'Two-piece, rigid magnetic, auto-lock, sleeve and tray, book-style',
      materials: ['Rigid chipboard', 'SBS paperboard', 'Corrugated board', 'Kraft paperboard', 'Recyclable paper-based'],
      inserts: ['Moulded tray', 'Folded paperboard tray', 'Six-cavity EVA foam', 'Partition grid'],
      printing: ['CMYK', 'PMS', 'Inside printing', 'Printed trays'],
      finishes: ['Matte lamination', 'Gloss lamination', 'Soft-touch', 'Spot UV', 'Foil', 'Emboss', 'Deboss'],
    },
  },

  {
    slug: '10-vial-kit-boxes',
    path: '/10-vial-kit-boxes/',
    name: '10-Vial Kit Boxes',
    h1: 'Custom 10-Vial Kit Boxes',
    category: 'vial-kit-boxes',
    summary:
      'Ten-cavity packs where load distribution, base strength and organised layout matter more than presentation flourishes.',
    intro: [
      'Ten vials is where a kit box stops being a presentation object and starts being a structure. The loaded weight is concentrated over a small base area, the box will be picked up by its edges, and every one of those ten vials is a piece of glass that needs to stay where it was placed.',
      'Good ten-vial packaging solves three things at once: it distributes the load into the walls rather than the base, it keeps every vial isolated, and it stays organised after it has been opened and partly used.',
    ],
    images: [
      {
        file: '10-vial-kit-boxes-1.png',
        alt: 'Kraft drawer box sliding open to reveal ten amber vials arranged in two rows inside a fitted tray',
        caption: 'Drawer action with the tray taking the load rather than a glued base.',
      },
      {
        file: '10-vial-kit-boxes-2.png',
        alt: 'Cream sleeve and tray box partly open showing ten vials seated in individual cavities',
        caption: 'Ten individually seated cavities that stay organised as the pack is used.',
      },
      {
        file: '10-vial-kit-boxes-3.png',
        alt: 'Dark green magnetic box opened flat with twelve small vials in a row-and-column foam layout',
        caption: 'Book-style opening giving access to every position at once.',
      },
    ],
    sections: [
      {
        heading: 'Load distribution at ten vials',
        body: [
          'Ten filled 5ml vials is a meaningful weight in a box roughly 125 mm long. If that weight rests on a tuck-in bottom flap, the flap is the failure point. If it rests on a tray whose flange is supported by the box walls, the load goes into the walls instead — which is what they are good at.',
          'This is why almost every ten-vial pack we build is either a two-piece box, a drawer, or a carton with an auto-lock bottom. It is not about the box feeling premium; it is about where the weight ends up.',
        ],
        list: [
          { term: 'Load into the walls', text: 'A flanged tray transfers weight to the side walls rather than the base panel.' },
          { term: 'No single glued seam under load', text: 'Two-piece and drawer builds remove the weakest link entirely.' },
          { term: 'Edge and corner support', text: 'Corners take the impact in a drop, so they need board, not a window or a die-cut.' },
          { term: 'Stack behaviour', text: 'If cases will be stacked, the box has to carry the box above it as well as its own contents.' },
        ],
      },
      {
        heading: 'Keeping ten vials organised',
        body: [
          'A ten-vial pack is used over time, not all at once. Halfway through, half the cavities are empty — and a pack that was tidy when full often becomes chaotic when half-used.',
        ],
        list: [
          { term: 'Individual cavities', text: 'Each vial in its own pocket so removing one does not free the others.' },
          { term: 'Position marking', text: 'Printed numbering so a partially used pack still makes sense.' },
          { term: 'Grid geometry', text: 'A 5 × 2 or 4 × 3 grid makes it obvious at a glance how many remain.' },
          { term: 'Retention depth', text: 'Cavities deep enough that a remaining vial cannot fall over into an empty neighbour.' },
        ],
      },
      {
        heading: 'Layouts for ten vials',
        list: [
          { term: '5 × 2 grid', text: 'The standard. Efficient, easy to read, and a sensible box proportion.' },
          { term: '4 × 3 with two blanks', text: 'A squarer, stronger footprint; the two spare positions can hold a syringe or leaflet.' },
          { term: 'Two stacked layers of five', text: 'Halves the footprint at the cost of a second tray and a taller box.' },
          { term: '1 × 10 row', text: 'Only used for display purposes; too long to ship economically.' },
        ],
      },
      {
        heading: 'Who buys ten-vial packs',
        list: [
          { term: 'Distributors and wholesalers', text: 'Ten-count cases as the standard trade unit.' },
          { term: 'Clinics and compounding facilities', text: 'Bulk supply drawn down over a period.' },
          { term: 'Research suppliers', text: 'Batch-coded packs where all ten vials share a lot number.' },
          { term: 'Retail multi-packs', text: 'Ten-count consumer boxes, usually with a window or a display element.' },
        ],
        outro: [
          'Where a ten-count pack will be sold from a counter rather than stored, a display-format outer is often the better answer — see [peptide display boxes](/peptide-display-boxes/) for that format.',
        ],
      },
      {
        heading: 'Materials',
        body: [
          'This is the count at which corrugated board genuinely competes with rigid board, because protection matters more than surface feel.',
        ],
        list: [
          { term: 'Rigid chipboard', text: 'For retail and presentation ten-packs. Square, strong, and takes a wrapped printed finish.' },
          { term: 'Corrugated board', text: 'For trade and transit ten-packs. E-flute prints acceptably; B-flute protects better.' },
          { term: 'Heavier SBS paperboard', text: 'Workable with an auto-lock bottom for lighter 2ml and 3ml vials.' },
          { term: 'Kraft paperboard', text: 'A plain drawer or sleeve build for laboratory supply.' },
          { term: 'Recyclable paper-based stock', text: 'Pair with a folded paperboard tray so the whole pack stays in a paper stream.' },
        ],
        outro: [
          'Where the line falls between a printed carton and a corrugated case is set out in our guide to [choosing paperboard, rigid board or corrugated packaging](/blog/paperboard-rigid-board-or-corrugated/).',
        ],
      },
      {
        heading: 'Insert options at ten cavities',
        list: [
          { term: 'Moulded tray', text: 'Ten formed pockets in one piece. Fast to load and consistent in depth.' },
          { term: 'Partition grid', text: 'Interlocking board strips forming ten cells. The most cost-effective, and fully recyclable.' },
          { term: 'Folded paperboard tray', text: 'One die-cut sheet folded into a supported deck with ten holes.' },
          { term: 'EVA foam block', text: 'The most protective, and the right choice where the pack ships on its own without an outer case.' },
        ],
        outro: [
          'For heavier 10ml vials at this count, foam density and cavity depth become the deciding factors rather than cavity diameter — the detail is on the [peptide boxes with EVA foam insert](/peptide-boxes-eva-foam-insert/) page.',
        ],
      },
      {
        heading: 'Printing',
        list: [
          { term: 'CMYK process', text: 'Full-colour retail artwork across the sleeve or lid.' },
          { term: 'PMS spot colour', text: 'Brand consistency where the ten-pack sits alongside smaller counts.' },
          { term: 'One-colour printing', text: 'The usual specification for trade and transit cases, where cost per unit dominates.' },
          { term: 'Printed tray or partitions', text: 'Position numbering so a part-used pack stays legible.' },
        ],
      },
      {
        heading: 'Finishing',
        list: [
          { term: 'Matte lamination', text: 'Adds scuff resistance to a box that will be handled repeatedly.' },
          { term: 'Gloss lamination', text: 'For retail ten-packs where colour impact matters on shelf.' },
          { term: 'Soft-touch coating', text: 'A premium option, though less commonly specified at this count.' },
          { term: 'Foil and spot UV', text: 'Effective on the lid or sleeve of a retail ten-pack.' },
          { term: 'Aqueous coating', text: 'A lighter option for trade cases where a laminate film is unnecessary.' },
        ],
      },
      {
        heading: 'Structures',
        list: [
          { term: 'Sleeve and tray (drawer)', text: 'The tray carries the load and slides out cleanly, keeping the remaining vials organised.' },
          { term: 'Two-piece lid and base', text: 'Simple, strong, and easy to load at volume.' },
          { term: 'Auto-lock bottom carton', text: 'The economical folding option that can actually take ten vials.' },
          { term: 'Book-style rigid', text: 'Opens flat for full access; best for presentation packs.' },
          { term: 'Corrugated case with partitions', text: 'The right answer for a pure transit unit.' },
        ],
      },
      {
        heading: 'How to order',
        list: [
          { term: '1. Vial and count', text: 'Send a vial; ten identical cavities have to be right ten times over.' },
          { term: '2. How the pack travels', text: 'On its own, inside a case, or on a pallet — this decides the structure.' },
          { term: '3. Layout and insert', text: 'We quote grid options and insert types side by side.' },
          { term: '4. Die line, proof, loaded sample', text: 'A sample loaded with ten real vials, so you can feel the weight and check the base.' },
          { term: '5. Production', text: 'Printed, cut, assembled and cased for shipment.' },
        ],
      },
      {
        heading: 'Artwork guidance',
        list: [
          { text: 'Keep windows and die-cuts away from corners, which carry the load in a drop.' },
          { text: 'If the tray is numbered, check the numbering direction matches how the drawer opens.' },
          { text: 'Trade cases usually need the product identifier readable from the short end when stacked.' },
          { text: 'Supply the file as print-ready PDF — 3 mm bleed, type outlined, images at 300 dpi.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Loaded samples are lifted, inverted and dropped from a low height as a structural check.' },
          { text: 'All ten cavity depths are verified, not sampled.' },
          { text: 'Auto-lock bottoms are erected and loaded on sample cartons.' },
          { text: 'Tray flange fit is checked so the load transfers to the walls as designed.' },
          { text: 'Colour, registration, count and finish are checked before packing.' },
        ],
      },
      {
        heading: 'Shipping ten-vial packs',
        list: [
          { text: 'The outer case is specified to the loaded weight of the pack, not to the empty box size.' },
          { text: 'Rigid and two-piece builds ship assembled; cartons, trays and partitions ship flat or nested.' },
          { text: 'Where several ten-packs travel together, we specify the master case to keep the load stable.' },
          { text: 'Nationwide delivery across the United States.' },
        ],
        outro: [
          'If the filled ten-packs will be shipped to end customers with coolant, the outer needs space for gel packs and a liner without pressing on the pack — see [peptide shipping boxes](/peptide-shipping-boxes/).',
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Custom 10-vial kit boxes' },
      { label: 'Capacity', value: 'Ten vials, or eight vials plus accessory positions' },
      { label: 'Layouts', value: '5 × 2 grid, 4 × 3 with blanks, two stacked layers of five, 1 × 10 display row' },
      { label: 'Load handling', value: 'Flanged tray transferring weight into the side walls' },
      { label: 'Structures', value: 'Sleeve and tray drawer, two-piece, auto-lock carton, book-style rigid, corrugated case' },
      { label: 'Materials', value: 'Rigid chipboard, corrugated board, heavier SBS, kraft, recyclable paper-based' },
      { label: 'Inserts', value: 'Moulded tray, partition grid, folded paperboard tray, EVA foam block' },
      { label: 'Printing', value: 'CMYK, PMS spot, one-colour, printed trays and partitions' },
      { label: 'Finishes', value: 'Matte or gloss lamination, soft-touch, spot UV, foil, aqueous' },
      { label: 'Contents supplied', value: 'Empty packaging only — no vials, no vial contents' },
    ],
    faqs: [
      {
        q: 'Why does a ten-vial box need a tray rather than a plain insert?',
        a: [
          'Because a flanged tray rests on the box walls and transfers the load into them. A loose insert sitting on the base panel puts the whole weight onto whatever is holding that panel up, which on a folding carton is a glued flap.',
        ],
      },
      {
        q: '5 × 2 or 4 × 3?',
        a: [
          'A 5 × 2 grid gives a conventional, easy-to-read box. A 4 × 3 grid with two positions left blank gives a squarer, stronger footprint and somewhere to put a syringe or a leaflet. If the pack will be stacked, the squarer footprint is usually better.',
        ],
      },
      {
        q: 'Can ten vials go in two layers of five?',
        a: [
          'Yes, with a second tray and an interleaf. It halves the footprint but adds height and a component, and the lower layer is harder to reach. It is worth it when shelf space is genuinely constrained.',
        ],
      },
      {
        q: 'Is corrugated board acceptable for a retail ten-pack?',
        a: [
          'E-flute corrugated takes print well enough for many retail applications and protects better than a folding carton. If the surface finish has to be flawless, rigid board wrapped in printed paper is the better choice.',
        ],
      },
      {
        q: 'How do you stop a half-used pack becoming untidy?',
        a: [
          'Individual cavities deep enough that a remaining vial cannot topple into an empty position, plus printed numbering so the sequence is still readable when the pack is partly empty.',
        ],
      },
      {
        q: 'Do you drop-test the boxes?',
        a: [
          'We carry out practical checks on loaded samples — lifting, inverting and low drops — so obvious weaknesses are found before production. We do not issue formal transit test certification; that requires an accredited laboratory and your final packed configuration.',
        ],
      },
      {
        q: 'Can a ten-vial box have a window?',
        a: [
          'Yes, but we will usually reposition it away from the corners, because a die-cut corner is where crush damage begins on a heavy pack.',
        ],
      },
      {
        q: 'Are partitions strong enough for ten 10ml vials?',
        a: [
          'Twin-wall partitions handle that load well and have the advantage of stiffening the box itself. For packs that ship without an outer case, we would still recommend foam.',
        ],
      },
      {
        q: 'Can the same design work for eight or twelve vials later?',
        a: [
          'The artwork and materials carry over, but the die line and the tray tooling are count-specific. If you expect the count to change, tell us early and we will design the range around a common footprint where possible.',
        ],
      },
      {
        q: 'Do you supply the vials or fill the packs?',
        a: [
          'No. We manufacture empty boxes, trays, partitions, inserts and labels. Filling and assembly happen at your facility or your contract packer.',
        ],
      },
    ],
    related: [
      {
        path: '/sleeve-tray-peptide-boxes/',
        title: 'Sleeve and Tray Peptide Boxes',
        why: 'The drawer structure that handles ten-vial weight best while staying easy to open.',
      },
      {
        path: '/peptide-shipping-boxes/',
        title: 'Peptide Shipping Boxes',
        why: 'A loaded ten-pack needs an outer specified to its weight, not a stock mailer.',
      },
      {
        path: '/packaging-materials/',
        title: 'Packaging Materials',
        why: 'Ten vials is where the rigid-versus-corrugated decision changes the whole specification.',
      },
      {
        path: '/peptide-display-boxes/',
        title: 'Peptide Display Boxes',
        why: 'If the ten-pack is sold from a counter rather than stored, a display outer works harder.',
      },
    ],
    cta: {
      heading: 'Tell us how the pack travels',
      body: 'Ten-vial packaging is decided by weight and journey, not by looks. Tell us whether it ships alone, inside a case or on a pallet, and we will specify a structure that holds.',
      button: 'Quote my 10-vial pack',
    },
    seo: {
      title: '10-Vial Kit Boxes | Custom Trays, Partitions & Cases',
      description:
        'Custom 10-vial kit boxes with load-bearing trays, partition grids and foam inserts. Drawer, two-piece and corrugated structures built for weight. Get a quote.',
    },
    facets: {
      vialSizes: ['2ml', '3ml', '5ml', '10ml'],
      capacity: '10 vials',
      boxStyle: 'Sleeve and tray, two-piece, auto-lock, book-style, corrugated case',
      materials: ['Rigid chipboard', 'Corrugated board', 'SBS paperboard', 'Kraft paperboard', 'Recyclable paper-based'],
      inserts: ['Moulded tray', 'Partition grid', 'Folded paperboard tray', 'EVA foam block'],
      printing: ['CMYK', 'PMS', 'One-colour', 'Printed trays'],
      finishes: ['Matte lamination', 'Gloss lamination', 'Soft-touch', 'Spot UV', 'Foil', 'Aqueous'],
    },
  },
];
