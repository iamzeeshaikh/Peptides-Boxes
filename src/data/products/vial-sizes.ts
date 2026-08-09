import type { Product } from '../types';

/**
 * Vial-size packaging — cartons and boxes specified around a single vial
 * footprint. Each page is written for a different structural problem:
 *
 *  2ml  → miniature format, tolerance control, legibility on tiny panels
 *  3ml  → the crossover size, dual-fit cavities, supplier drift
 *  5ml  → the volume workhorse, panel real estate, cost/protection balance
 * 10ml  → mass and height, cavity depth, board caliper, crush resistance
 */
export const vialSizeProducts: Product[] = [
  {
    slug: '2ml-peptide-vial-boxes',
    path: '/2ml-peptide-vial-boxes/',
    name: '2ml Peptide Vial Boxes',
    h1: 'Custom 2ml Peptide Vial Boxes',
    category: 'vial-size-packaging',
    summary:
      'Small-format cartons and rigid boxes built to hold 2ml vials snugly, with cavity tolerances tight enough that a short vial cannot tip.',
    intro: [
      'A 2ml vial is roughly the size of a thumb joint. That sounds like an easy packaging problem until you try to stop one from rattling: the vial is short, light and top-heavy because the crimp seal and flip cap carry most of its weight. Cartons that work perfectly at 10ml behave badly at this scale.',
      'We build 2ml boxes around the actual vial rather than a rounded-up figure. You send dimensions or a sample, we cut a cavity that grips the shoulder, and the finished pack holds the vial in one position from the filling line to the customer.',
    ],
    images: [
      {
        file: '2ml-peptide-vial-boxes-1.png',
        alt: 'Black rigid 2ml vial box with a clear moulded tray holding two small crimp-sealed vials',
        caption: 'Rigid base with a clear moulded tray sized for two 2ml vials.',
      },
      {
        file: '2ml-peptide-vial-boxes-2.png',
        alt: 'Printed carton for five 2ml peptide vials shown with two labelled vials in a window opening',
        caption: 'Five-count 2ml carton with a printed molecular pattern and cold-storage note.',
      },
      {
        file: '2ml-peptide-vial-boxes-3.png',
        alt: 'White 2ml vial carton with a sealed blister strip of two vials sliding out of the sleeve',
        caption: 'Sleeve-and-blister format that keeps each 2ml vial in its own sealed pocket.',
      },
    ],
    sections: [
      {
        heading: 'What a 2ml vial actually needs from its box',
        body: [
          'Typical 2ml serum vials sit close to 16 mm across the body and 35 mm to the top of the cap, though moulded and tubing vials from different suppliers vary by a millimetre or so. At that size, a cavity cut 2 mm too wide lets the vial rock; a cavity cut 1 mm too tight forces the packer to press the vial in, which risks the crimp seal.',
          'The practical target is a cavity that accepts the vial with light finger pressure and holds it when the box is inverted. We prototype that fit before tooling, because it is far cheaper to adjust a die line than to reprint a run of cartons that do not hold their contents.',
        ],
        list: [
          {
            term: 'Cavity clearance',
            text: 'Usually a few tenths of a millimetre around the body diameter, adjusted for the insert material — foam compresses, paperboard does not.',
          },
          {
            term: 'Cap clearance',
            text: 'The flip cap is the widest point on many 2ml vials, so headspace is set from cap height, not vial body height.',
          },
          {
            term: 'Vertical restraint',
            text: 'Short vials tip more easily than tall ones. A lid that lightly contacts the cap stops rotation without loading the seal.',
          },
        ],
      },
      {
        heading: 'Where 2ml packaging is normally used',
        body: [
          'This size is common where a small reconstituted volume is enough for the intended use, or where a supplier wants to break a larger batch into individually presented units.',
        ],
        list: [
          {
            term: 'Single-unit retail and sample packs',
            text: 'One vial per carton, often with a small folded leaflet tucked behind the insert.',
          },
          {
            term: 'Two- and five-count sets',
            text: 'Short vials line up efficiently in a row, so multi-count 2ml cartons stay compact and post cheaply.',
          },
          {
            term: 'Research and laboratory supply',
            text: 'Batch-coded cartons where the printed panel needs space for lot, reference and storage information.',
          },
          {
            term: 'Private-label wellness brands',
            text: 'Presentation-led boxes where the vial is visible on opening rather than buried in filler.',
          },
        ],
        outro: [
          'If you are still deciding between one vial per box and a set, the comparison in our guide to [single-vial boxes and multi-vial kit boxes](/blog/single-vial-boxes-vs-multi-vial-kit-boxes/) covers the cost and handling trade-offs in more detail.',
        ],
      },
      {
        heading: 'Dimensions and customisation',
        body: [
          'Everything is made to order, so there is no fixed size list. The dimensions below are the ones customers most often land on for 2ml formats, and they are a useful starting point rather than a catalogue.',
        ],
        list: [
          { term: 'Single 2ml vial carton', text: 'Commonly around 25 × 25 × 55 mm internal, depending on insert thickness.' },
          { term: 'Two-vial carton', text: 'Commonly around 45 × 25 × 55 mm internal with a centre divider or twin-cavity insert.' },
          { term: 'Five-vial carton', text: 'Commonly around 95 × 25 × 55 mm internal, or 55 × 50 × 55 mm for a two-row layout.' },
          { term: 'Rigid presentation box', text: 'Sized from the tray outward; the tray flange usually adds 6–10 mm on each axis.' },
        ],
        outro: [
          'Dimensions are always quoted as internal, because that is the figure your vial has to fit into. If you have never measured a vial for packaging before, the method in our guide to [measuring a vial for custom packaging](/blog/how-to-measure-a-vial-for-custom-packaging/) takes about five minutes and avoids the most common sizing mistake.',
        ],
      },
      {
        heading: 'Material options at this scale',
        body: [
          'Small cartons are stiffer than large ones at the same board weight, so 2ml boxes can often use a lighter caliper than you would expect without feeling flimsy.',
        ],
        list: [
          {
            term: 'SBS paperboard',
            text: 'The usual choice. A bright, clay-coated white surface that holds fine detail — important when type has to be small.',
          },
          {
            term: 'Kraft paperboard',
            text: 'Uncoated brown board for a natural look. Print contrast is lower, so reserve it for bolder, simpler artwork.',
          },
          {
            term: 'Rigid chipboard',
            text: 'Wrapped greyboard for presentation boxes. Adds noticeable weight and cost, and suits gift-style or premium units.',
          },
          {
            term: 'Recyclable paper-based stock',
            text: 'Paper substrates that go into standard kerbside paper streams once any non-paper insert is removed.',
          },
        ],
        outro: [
          'Corrugated board is generally too thick to be useful for a carton this small; it is better kept for the outer shipper. Our overview of [paperboard, rigid board and corrugated options](/packaging-materials/) explains where each substrate earns its place.',
        ],
      },
      {
        heading: 'Insert and protection options',
        body: [
          'The insert does the real work in a 2ml box. Three approaches cover almost every 2ml project.',
        ],
        list: [
          {
            term: 'Die-cut paperboard',
            text: 'A folded platform with a punched hole that grips the vial shoulder. Cheapest, fully recyclable, and adequate for retail handling.',
          },
          {
            term: 'EVA foam',
            text: 'A milled cavity that grips the whole vial body. Best when the pack will be posted on its own or when presentation matters.',
          },
          {
            term: 'Moulded or blister tray',
            text: 'A vacuum-formed pocket per vial. Chosen when vials need to be visible, individually seated, or held in a fixed orientation.',
          },
        ],
        outro: [
          'For a 2ml vial the difference between paperboard and foam is mostly about how much movement you can accept. Our comparison of [EVA foam and cardboard inserts](/blog/eva-foam-vs-cardboard-inserts/) sets out where each one is the sensible answer.',
        ],
      },
      {
        heading: 'Printing on small panels',
        body: [
          'A 2ml carton gives you very little surface area, and a lot of it is taken up by folds. Printing decisions matter more here than on any other size we produce.',
        ],
        list: [
          { term: 'CMYK process', text: 'Full-colour photographic and gradient artwork across all panels.' },
          { term: 'PMS spot colour', text: 'Recommended when a brand colour must stay consistent across repeat runs; small panels make shifts obvious.' },
          { term: 'One-colour printing', text: 'Cost-effective for clinical, text-led designs where the board colour is the background.' },
          { term: 'Inside printing', text: 'Possible, though on a carton this size the inside is barely seen; consider a printed insert instead.' },
        ],
        outro: [
          'Keep body text at a size that survives reduction and avoid reversing small type out of dark panels. The practical limits are covered in our [artwork preparation guidelines](/artwork-guidelines/).',
        ],
      },
      {
        heading: 'Finishing that suits a miniature carton',
        body: [
          'Heavy finishing effects can overwhelm a small box. The finishes below scale down well.',
        ],
        list: [
          { term: 'Matte lamination', text: 'Reduces glare and makes small text easier to read under retail lighting.' },
          { term: 'Gloss lamination', text: 'Lifts colour saturation; useful when the artwork is image-led.' },
          { term: 'Soft-touch coating', text: 'A velvety surface that reads as premium in the hand — noticeable even on a small pack.' },
          { term: 'Spot UV', text: 'Best confined to a logo or a single graphic element; fine detail can fill in at this scale.' },
          { term: 'Foil stamping', text: 'Effective on a logo or rule. Very small foil type can lose definition, so we advise on minimum stroke width.' },
          { term: 'Embossing and debossing', text: 'Possible, though a shallow deboss usually reads better than an emboss on a narrow panel.' },
        ],
      },
      {
        heading: 'Structural styles that work at 2ml',
        body: [
          'Not every structure is sensible at this size. These are the ones we build most often.',
        ],
        list: [
          {
            term: 'Straight tuck end',
            text: 'The default folding carton. Fast to assemble and cheap to ship flat. See [tuck end peptide boxes](/tuck-end-peptide-boxes/) for the full structure.',
          },
          { term: 'Reverse tuck end', text: 'Same economics, with flaps opening from opposite panels — slightly better for one-handed opening.' },
          { term: 'Sleeve and tray', text: 'A printed sleeve over a rigid tray, giving a slower, more deliberate opening action.' },
          { term: 'Rigid magnetic lid', text: 'Reserved for premium single-unit presentation, where the box is part of the product experience.' },
        ],
      },
      {
        heading: 'How ordering works',
        body: [
          'The path from enquiry to delivery is the same for every size, but for 2ml we usually insist on a physical fit check before production.',
        ],
        list: [
          { term: '1. Share your vial', text: 'Send measurements, a supplier drawing, or post us a sample vial. A sample is always the most reliable input.' },
          { term: '2. Structure and quote', text: 'We propose a structure, insert and material combination and quote against your quantity.' },
          { term: '3. Die line and proof', text: 'You receive a flat die line to lay artwork onto, followed by a digital proof for sign-off.' },
          { term: '4. Physical sample', text: 'A plain or printed sample is produced so you can seat a real vial in the real cavity.' },
          { term: '5. Production and dispatch', text: 'The run is printed, cut, glued and packed flat for shipment.' },
        ],
        outro: [
          'The full sequence, including what we need from you at each stage, is set out on the [how to order](/how-to-order/) page.',
        ],
      },
      {
        heading: 'Artwork guidance for 2ml boxes',
        list: [
          { text: 'Work on the die line we supply — panel sizes on a small carton are unforgiving.' },
          { text: 'Extend background colour at least 3 mm beyond the trim on every edge.' },
          { text: 'Keep essential text and barcodes 3–4 mm clear of folds and creases.' },
          { text: 'Supply artwork as print-ready PDF with fonts outlined and images at 300 dpi at final size.' },
          { text: 'Use CMYK for process colour and name any spot colours explicitly rather than converting them.' },
        ],
        outro: [
          'Barcodes on a 2ml panel need care: reducing a symbol below its recommended magnification causes scan failures that only appear at retail. We flag this at proofing.',
        ],
      },
      {
        heading: 'Quality control',
        body: [
          'Every 2ml order is checked against the approved proof and the approved physical sample, not just the artwork file.',
        ],
        list: [
          { text: 'Colour is checked against the signed proof or supplied PMS reference at intervals through the run.' },
          { text: 'Cut and crease positions are verified against the die line to keep panels square.' },
          { text: 'Insert cavities are fit-tested with a sample vial from the same batch of tooling.' },
          { text: 'Glue seams are pull-checked so cartons do not open in transit.' },
          { text: 'Counts are verified at packing so the delivered quantity matches the order.' },
        ],
      },
      {
        heading: 'Packing and shipping your cartons',
        body: [
          'Folding cartons ship flat and are assembled by you or your co-packer. Rigid boxes ship assembled and take more volume.',
        ],
        list: [
          { text: 'Flat cartons are bundled, banded and packed into corrugated outer cases.' },
          { text: 'Inserts are supplied flat or pre-assembled, depending on the structure you choose.' },
          { text: 'Rigid boxes are nested with protective layers between them.' },
          { text: 'Shipments go to a business or residential address anywhere in the United States.' },
        ],
        outro: [
          'If the finished 2ml packs will be posted individually or need temperature protection in transit, pair them with a purpose-built [outer shipping carton for temperature-sensitive packages](/peptide-shipping-boxes/) rather than a generic mailer.',
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Custom 2ml peptide vial boxes' },
      { label: 'Vial size', value: '2ml (typically ~16 mm diameter × ~35 mm height)' },
      { label: 'Common capacities', value: '1, 2, 3, 5 or 10 vials per box' },
      { label: 'Structures', value: 'Straight tuck end, reverse tuck end, sleeve and tray, two-piece, rigid magnetic' },
      { label: 'Materials', value: 'SBS paperboard, kraft paperboard, rigid chipboard, recyclable paper-based stock' },
      { label: 'Board caliper', value: 'Specified per structure and count after sample approval' },
      { label: 'Inserts', value: 'Die-cut paperboard, EVA foam, moulded/blister tray, paperboard partitions' },
      { label: 'Printing', value: 'CMYK process, PMS spot colour, one-colour, inside printing' },
      { label: 'Finishes', value: 'Matte or gloss lamination, soft-touch, spot UV, foil, emboss, deboss, aqueous coating' },
      { label: 'Artwork format', value: 'Print-ready PDF on our supplied die line' },
      { label: 'Sample', value: 'Physical fit sample recommended before production' },
      { label: 'Contents supplied', value: 'Empty packaging only — no vials, no vial contents' },
    ],
    faqs: [
      {
        q: 'Will a 2ml box hold the vial if the parcel is turned upside down?',
        a: [
          'That is the standard we design to. The cavity is cut so the vial is retained by friction at the body or shoulder, and the lid or top flap provides a light secondary stop. We confirm it on a physical sample with your actual vial before the run is printed.',
        ],
      },
      {
        q: 'Can one box design fit both 2ml and 3ml vials?',
        a: [
          'Sometimes, if the two vials share a body diameter and differ only in height. Where the diameters differ, a single cavity ends up too loose for one and too tight for the other. If you genuinely need both, we usually recommend a common outer carton with two different inserts.',
        ],
      },
      {
        q: 'What is the smallest carton you can produce for a single 2ml vial?',
        a: [
          'In practice the vial plus a workable insert sets the floor, which lands most single-vial 2ml cartons somewhere around 25 × 25 × 55 mm internally. Going much below that leaves no room for the insert to grip and makes the carton awkward to assemble by hand.',
        ],
      },
      {
        q: 'How small can text be printed on a 2ml carton?',
        a: [
          'Legibility depends on the typeface, the colour contrast and the coating, so we advise on your specific artwork rather than quoting a single number. Solid dark text on a light background survives reduction far better than light text reversed out of a dark panel.',
        ],
      },
      {
        q: 'Do you supply the vials as well?',
        a: [
          'No. Peptides Boxes supplies empty packaging, inserts and labels only. Vials, closures and anything that goes inside them are sourced by you.',
        ],
      },
      {
        q: 'Can I have a window so the vial is visible?',
        a: [
          'Yes, either as a die-cut opening with a clear film patch or as an open die-cut with the vial seated behind it. A film patch keeps dust out and is the more common choice; see [window peptide boxes](/window-peptide-boxes/) for how the patch is applied.',
        ],
      },
      {
        q: 'What happens if I change vial supplier later?',
        a: [
          'Send us a sample of the new vial. If the body diameter is unchanged, the existing outer carton usually still works and only the insert tooling needs adjusting, which is the cheaper half of the job.',
        ],
      },
      {
        q: 'Is a foam insert overkill for something this small?',
        a: [
          'Often, yes. For a boxed unit that travels inside a larger shipper, die-cut paperboard is usually sufficient. Foam earns its cost when the individual box is posted on its own or when the opening experience is part of the product.',
        ],
      },
      {
        q: 'Can you print storage or handling text on the carton?',
        a: [
          'We print whatever text you supply and approve. Deciding which statements, warnings and symbols are required for your product and market is your responsibility — we do not review artwork for regulatory compliance.',
        ],
      },
      {
        q: 'Do you offer low minimum orders?',
        a: [
          'Yes, we quote low minimums so that new brands and short pilot runs are practical. The exact figure depends on the structure, material and finishing you choose, so it is confirmed with your quote.',
        ],
      },
    ],
    related: [
      {
        path: '/single-vial-packaging-boxes/',
        title: 'Single Vial Packaging Boxes with Insert',
        why: 'The natural structure if each 2ml vial is presented and sold on its own.',
      },
      {
        path: '/custom-peptide-vial-labels/',
        title: 'Custom Peptide Vial Labels',
        why: 'A 2ml vial gives you a very narrow label panel — worth specifying alongside the carton.',
      },
      {
        path: '/peptide-boxes-cardboard-insert/',
        title: 'Peptide Boxes with Cardboard Insert',
        why: 'The lowest-cost way to immobilise a short vial, and fully recyclable with the carton.',
      },
      {
        path: '/3ml-peptide-vial-boxes/',
        title: '3ml Peptide Vial Boxes',
        why: 'Worth comparing if your fill volume might move up and you want one carton to cover both.',
      },
    ],
    cta: {
      heading: 'Send us your 2ml vial dimensions',
      body: 'Give us the body diameter, the height over the cap and the number of vials per box, and we will come back with a structure, an insert recommendation and a price.',
      button: 'Request a 2ml box quote',
    },
    seo: {
      title: 'Custom 2ml Peptide Vial Boxes | Peptides Boxes',
      description:
        'Custom 2ml peptide vial boxes made to your exact vial dimensions, with die-cut, foam or tray inserts that stop small vials moving. Request a quote.',
    },
    facets: {
      vialSizes: ['2ml'],
      capacity: '1–10 vials',
      boxStyle: 'Tuck end, sleeve and tray, rigid',
      materials: ['SBS paperboard', 'Kraft paperboard', 'Rigid chipboard', 'Recyclable paper-based'],
      inserts: ['Die-cut paperboard', 'EVA foam', 'Moulded/blister tray'],
      printing: ['CMYK', 'PMS', 'One-colour', 'Inside printing'],
      finishes: ['Matte lamination', 'Gloss lamination', 'Soft-touch', 'Spot UV', 'Foil', 'Emboss', 'Deboss'],
    },
  },

  {
    slug: '3ml-peptide-vial-boxes',
    path: '/3ml-peptide-vial-boxes/',
    name: '3ml Peptide Vial Boxes',
    h1: 'Custom 3ml Peptide Vial Boxes',
    category: 'vial-size-packaging',
    summary:
      'Cartons for the crossover vial size, including dual-fit cavities that tolerate the height difference between 2ml and 3ml formats.',
    intro: [
      '3ml is the size that catches people out. Many 3ml vials share a body diameter with 2ml vials and differ only in height, which tempts brands into reusing an existing carton. Sometimes that works. Often the vial ends up standing proud of the insert, and the lid closes onto the cap instead of the board.',
      'These boxes are specified with that overlap in mind. We can build a cavity that suits one vial precisely, or a dual-depth insert that seats both formats properly if you expect to run two fill volumes through the same carton.',
    ],
    images: [
      {
        file: '3ml-peptide-vial-boxes-1.png',
        alt: 'Black two-piece 3ml vial box shown open with a clear moulded tray holding two vials',
        caption: 'Two-piece box with a clear tray, shown lid-off with the tray seated in the base.',
      },
      {
        file: '3ml-peptide-vial-boxes-2.png',
        alt: 'Gold and cream rigid presentation box holding six 3ml vials with dropper caps in a fitted tray',
        caption: 'Six-count presentation box with a fitted tray and a printed inner lid panel.',
      },
      {
        file: '3ml-peptide-vial-boxes-3.png',
        alt: 'Plain cream tuck end carton standing beside a single clear 3ml vial with a silver crimp seal',
        caption: 'Unprinted structural sample next to the vial it was cut for.',
      },
    ],
    sections: [
      {
        heading: 'Why 3ml sits awkwardly between two sizes',
        body: [
          'A common 3ml vial runs close to 16 mm across the body with a height near 45 mm, against roughly 35 mm for a 2ml in the same family. Ten millimetres does not sound like much, but in a carton it is the difference between a vial sitting inside the insert and a vial sitting on top of it.',
          'The other complication is supplier drift. Two vials both sold as 3ml can differ in shoulder profile, neck length and cap diameter. Cavities cut to one supplier\'s shoulder can grip the next supplier\'s vial too high, which puts load on the crimp instead of the glass body.',
        ],
        list: [
          { term: 'Height, not width, is the variable', text: 'Plan headspace from the top of the cap and leave a small clearance so the lid never presses on the seal.' },
          { term: 'Shoulder profile matters', text: 'A gently sloped shoulder needs a slightly larger cavity opening than a square-shouldered vial of the same diameter.' },
          { term: 'Cap diameter drives the opening', text: 'On a die-cut paperboard insert, the vial has to pass cap-first through the hole, so the hole is sized to the cap.' },
        ],
      },
      {
        heading: 'Typical buyers and how they use this size',
        body: [
          '3ml tends to appear where a slightly larger reconstituted volume is wanted but the pack still has to feel compact.',
        ],
        list: [
          { term: 'Multi-dose research supply', text: 'Cartons printed with reference codes, batch fields and storage notes.' },
          { term: 'Aesthetic and wellness brands', text: 'Six- and ten-count presentation boxes where the row of vials is the visual.' },
          { term: 'Contract fillers', text: 'A single carton design run across several customers, differentiated only by the printed label.' },
          { term: 'Kit builders', text: 'A 3ml active paired with a diluent vial in the same box; see [two-vial kit boxes](/2-vial-kit-boxes/) for that layout.' },
        ],
      },
      {
        heading: 'Sizes and layout options',
        body: [
          'Because 3ml vials are taller than they are wide, the count you choose changes the carton proportion more than it does at 2ml. A row of six 3ml vials makes a long, shallow box; two rows of three makes a squarer one that ships better.',
        ],
        list: [
          { term: 'Single vial', text: 'Commonly around 25 × 25 × 62 mm internal for a tuck carton with a paperboard insert.' },
          { term: 'Two vials, side by side', text: 'Commonly around 45 × 25 × 62 mm internal.' },
          { term: 'Six vials, single row', text: 'Commonly around 115 × 25 × 62 mm internal — elegant, but a long box to post.' },
          { term: 'Six vials, two rows of three', text: 'Commonly around 60 × 50 × 62 mm internal, and noticeably cheaper to ship.' },
          { term: 'Dual-fit insert', text: 'One cavity diameter, two cavity depths, letting a 2ml and a 3ml vial both seat correctly.' },
        ],
      },
      {
        heading: 'Choosing a material for a mid-height carton',
        body: [
          'At 45 mm tall the vial column starts to act as a lever, so panel stiffness matters more than at 2ml — particularly for multi-count boxes where the long panels are unsupported.',
        ],
        list: [
          { term: 'SBS paperboard', text: 'Strong enough for counts up to about six vials, with a print surface that handles fine type and gradients.' },
          { term: 'Rigid chipboard', text: 'The right answer when the box is the presentation and you want the walls to stay perfectly square.' },
          { term: 'Kraft paperboard', text: 'Suits a stripped-back look; combine with one-colour printing rather than fighting the board tone.' },
          { term: 'Recyclable paper-based stock', text: 'Where the whole pack needs to go into a paper recycling stream, paired with a paperboard insert rather than foam.' },
        ],
        outro: [
          'Board choice, caliper and where each substrate stops making sense are covered in the [packaging materials guide](/packaging-materials/).',
        ],
      },
      {
        heading: 'Insert strategies for 3ml',
        body: [
          'The taller vial gives an insert more to hold on to, which opens up options that are marginal at 2ml.',
        ],
        list: [
          { term: 'Full-depth foam block', text: 'A milled cavity that surrounds most of the vial body. The most secure option and the best-looking when the box is opened.' },
          { term: 'Die-cut platform', text: 'A raised paperboard deck with a punched hole. Light, recyclable and fine for boxes travelling inside an outer case.' },
          { term: 'Twin-wall partitions', text: 'Folded paperboard cells for multi-count boxes; each vial sits in its own compartment with no shared walls.' },
          { term: 'Moulded tray', text: 'Ideal where vials must be visible through a window or presented at a consistent angle.' },
        ],
        outro: [
          'For six vials and up, partitions usually beat a single large foam block on cost without giving up much protection — the reasoning is set out in our note on [how custom inserts reduce vial movement](/blog/how-custom-inserts-reduce-vial-movement/).',
        ],
      },
      {
        heading: 'Print options',
        list: [
          { term: 'CMYK process', text: 'For photographic backgrounds, gradients and molecular graphics.' },
          { term: 'PMS spot colour', text: 'Holds a brand colour steady across reprints — worth it if the carton sits beside others in a range.' },
          { term: 'Two-colour', text: 'A spot brand colour plus black covers most clinical layouts at lower cost than full process.' },
          { term: 'Inside printing', text: 'Works well on a 3ml box because the inner lid is visible when the vials are lifted out.' },
        ],
      },
      {
        heading: 'Finishing options',
        list: [
          { term: 'Matte lamination', text: 'A calm, clinical surface that resists fingerprints.' },
          { term: 'Soft-touch coating', text: 'Adds perceived value on presentation boxes; pairs well with foil.' },
          { term: 'Spot UV', text: 'Use on a logo or a single graphic device over a matte base for contrast.' },
          { term: 'Foil stamping', text: 'Effective on the lid of a two-piece or rigid box in gold, silver or a coloured foil.' },
          { term: 'Embossing and debossing', text: 'Best on rigid board, where there is enough thickness to hold the impression cleanly.' },
          { term: 'Aqueous coating', text: 'A light protective seal where lamination is not wanted for recyclability reasons.' },
        ],
      },
      {
        heading: 'Structures we build for 3ml',
        list: [
          { term: 'Straight and reverse tuck end', text: 'Economical, ships flat, suits counts up to about six.' },
          { term: 'Two-piece lid and base', text: 'A separate lid and base that feels substantial; see [two-piece lid and base peptide boxes](/two-piece-peptide-boxes/).' },
          { term: 'Sleeve and tray', text: 'A drawer action that shows the vial row as the tray slides out.' },
          { term: 'Rigid magnetic', text: 'For premium sets where the box is kept after the vials are used.' },
        ],
      },
      {
        heading: 'Ordering a 3ml box',
        list: [
          { term: '1. Confirm the vial', text: 'Send a sample or a supplier drawing. If you run two fill volumes, send both vials.' },
          { term: '2. Fix the count and layout', text: 'We will show you the shipping cost difference between a single row and a two-row layout.' },
          { term: '3. Die line and proof', text: 'Artwork is laid onto our flat die line and returned as a digital proof.' },
          { term: '4. Fit sample', text: 'A physical sample is made and the real vial is seated in it.' },
          { term: '5. Production', text: 'The approved job is printed, die-cut, glued and packed flat.' },
        ],
      },
      {
        heading: 'Artwork notes specific to this size',
        list: [
          { text: 'Long single-row cartons have a very shallow front panel — check that your logo lock-up still works at that proportion.' },
          { text: 'If the box has a tray, remember the tray flange hides a few millimetres of the base panel.' },
          { text: 'Place batch and lot fields where they will not be obscured by a tuck flap.' },
          { text: 'Supply print-ready PDF, fonts outlined, 300 dpi images, 3 mm bleed.' },
        ],
        outro: [
          'Full file requirements, including how we handle spot colours and overprint, are on the [artwork guidelines for print files](/artwork-guidelines/) page.',
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Approved proof and approved physical sample are both used as references during the run.' },
          { text: 'Cavity depth is checked on multi-depth inserts so both vial heights seat correctly.' },
          { text: 'Partition cells are spot-checked for square assembly.' },
          { text: 'Colour is monitored against the signed proof or PMS reference.' },
          { text: 'Finished cartons are counted and inspected before packing.' },
        ],
      },
      {
        heading: 'How your boxes arrive',
        list: [
          { text: 'Folding cartons and partitions are supplied flat.' },
          { text: 'Foam inserts are supplied cut to size, loose or pre-fitted on request.' },
          { text: 'Rigid and two-piece boxes ship assembled with layer protection.' },
          { text: 'Everything is packed into corrugated outer cases and shipped anywhere in the United States.' },
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Custom 3ml peptide vial boxes' },
      { label: 'Vial size', value: '3ml (typically ~16 mm diameter × ~45 mm height)' },
      { label: 'Common capacities', value: '1, 2, 3, 6 or 10 vials per box' },
      { label: 'Layout options', value: 'Single row, two-row, dual-depth insert for mixed 2ml/3ml' },
      { label: 'Structures', value: 'Tuck end, two-piece lid and base, sleeve and tray, rigid magnetic' },
      { label: 'Materials', value: 'SBS paperboard, kraft paperboard, rigid chipboard, recyclable paper-based stock' },
      { label: 'Inserts', value: 'EVA foam, die-cut paperboard, partitions, moulded tray' },
      { label: 'Printing', value: 'CMYK, PMS spot, two-colour, inside printing' },
      { label: 'Finishes', value: 'Matte or gloss lamination, soft-touch, spot UV, foil, emboss, deboss, aqueous' },
      { label: 'Sample', value: 'Fit sample recommended, and required for dual-depth inserts' },
      { label: 'Contents supplied', value: 'Empty packaging only — no vials, no vial contents' },
    ],
    faqs: [
      {
        q: 'Can I use my existing 2ml carton for 3ml vials?',
        a: [
          'Only if the carton has enough internal height and the insert can be re-cut. The vial usually fits the footprint but stands taller than the insert was designed for, which stops the lid closing flat. Send us the existing carton and the new vial and we will tell you whether the outer can be kept.',
        ],
      },
      {
        q: 'What is a dual-depth insert?',
        a: [
          'One insert with cavities milled or cut to two different depths, so a shorter vial sits lower and a taller vial sits higher, and both finish level at the top. It is a practical answer when a brand runs two fill volumes through the same outer carton.',
        ],
      },
      {
        q: 'Six vials in a row or two rows of three?',
        a: [
          'Two rows of three is almost always cheaper to ship and less likely to be damaged, because the box is stiffer across its short axis. A single row looks better on opening. We quote both so the difference is visible before you commit.',
        ],
      },
      {
        q: 'Do 3ml vials need foam, or is paperboard enough?',
        a: [
          'Paperboard is enough for boxes that travel inside an outer shipping case. Foam becomes worthwhile when the box is posted on its own, when it contains several vials that could knock together, or when opening the box is part of the customer experience.',
        ],
      },
      {
        q: 'Can the box hold a vial and a syringe or diluent ampoule together?',
        a: [
          'Yes. The insert simply gains a second cavity profile. Mixed-component layouts are common and are covered in more depth on our [multi-vial kit boxes](/vial-kit-boxes/) pages.',
        ],
      },
      {
        q: 'Will you check my label copy is correct?',
        a: [
          'No. We reproduce the artwork you approve. Deciding what must appear on the pack — warnings, statements, symbols, identifiers — is your responsibility and should be reviewed by someone qualified for your market.',
        ],
      },
      {
        q: 'How accurate does my vial measurement need to be?',
        a: [
          'To a tenth of a millimetre on the body diameter and cap diameter if you are measuring with callipers. If you only have a ruler, send us a vial instead — the cost of postage is far lower than the cost of a mis-cut insert.',
        ],
      },
      {
        q: 'Can the inner lid be printed?',
        a: [
          'Yes, and on a 3ml presentation box it is one of the better places to spend budget, because the inner lid is the first thing the customer sees when the box opens.',
        ],
      },
      {
        q: 'Is a window a good idea at this size?',
        a: [
          'It works well on multi-count 3ml boxes, where a row of vials behind a film patch is genuinely attractive. On a single-vial carton the window tends to dominate the panel and leaves little room for copy.',
        ],
      },
      {
        q: 'Do you produce matching labels for the vials themselves?',
        a: [
          'Yes. Vial labels are produced alongside the cartons so the two match in colour and finish. See [custom peptide vial labels](/custom-peptide-vial-labels/) for materials and adhesive options.',
        ],
      },
    ],
    related: [
      {
        path: '/2-vial-kit-boxes/',
        title: '2-Vial Kit Boxes',
        why: 'The usual home for a 3ml active paired with a diluent vial in one pack.',
      },
      {
        path: '/two-piece-peptide-boxes/',
        title: 'Two-Piece Lid and Base Peptide Boxes',
        why: 'The structure most 3ml presentation sets end up using once the count passes four.',
      },
      {
        path: '/peptide-boxes-eva-foam-insert/',
        title: 'Peptide Boxes with EVA Foam Insert',
        why: 'Full-depth foam suits a 45 mm vial better than it suits a short one.',
      },
      {
        path: '/5ml-peptide-vial-boxes/',
        title: '5ml Peptide Vial Boxes',
        why: 'The next size up, and worth comparing if your fill volume is still under review.',
      },
    ],
    cta: {
      heading: 'Not sure whether one carton can cover both your vial sizes?',
      body: 'Send both vials or both sets of measurements. We will tell you honestly whether a dual-depth insert works or whether two separate cavities are the better answer.',
      button: 'Ask about 3ml packaging',
    },
    seo: {
      title: '3ml Peptide Vial Boxes — Custom Cartons & Inserts',
      description:
        'Custom 3ml peptide vial boxes with single-row, two-row and dual-depth insert options that also seat 2ml vials correctly. Get a specification and quote.',
    },
    facets: {
      vialSizes: ['3ml', '2ml (dual-fit)'],
      capacity: '1–10 vials',
      boxStyle: 'Tuck end, two-piece, sleeve and tray, rigid',
      materials: ['SBS paperboard', 'Kraft paperboard', 'Rigid chipboard', 'Recyclable paper-based'],
      inserts: ['EVA foam', 'Die-cut paperboard', 'Partitions', 'Moulded tray'],
      printing: ['CMYK', 'PMS', 'Two-colour', 'Inside printing'],
      finishes: ['Matte lamination', 'Soft-touch', 'Spot UV', 'Foil', 'Emboss', 'Deboss', 'Aqueous'],
    },
  },

  {
    slug: '5ml-peptide-vial-boxes',
    path: '/5ml-peptide-vial-boxes/',
    name: '5ml Peptide Vial Boxes',
    h1: 'Custom 5ml Peptide Vial Boxes',
    category: 'vial-size-packaging',
    summary:
      'Cartons for the most widely used vial format, balancing printed panel area, protection and per-unit cost across single and multi-count packs.',
    intro: [
      '5ml is the format most peptide suppliers standardise on, and it is the easiest size to package well. The vial is wide enough to sit stably, tall enough for an insert to grip properly, and the resulting carton has genuine panel area to print on.',
      'That makes the design conversation less about physics and more about economics: how much protection the pack really needs, how much of the budget belongs on the outside of the box, and how many vials should share one carton.',
    ],
    images: [
      {
        file: '5ml-peptide-vial-boxes-1.png',
        alt: 'Teal and white 5ml vial carton standing beside a labelled 5ml peptide vial',
        caption: 'Single-vial carton with the matching vial label produced in the same run.',
      },
      {
        file: '5ml-peptide-vial-boxes-2.png',
        alt: 'White 5ml peptide carton with barcode and batch panel shown next to a lyophilised 5ml vial',
        caption: 'Clinical layout with dedicated space for lot, expiry and barcode.',
      },
    ],
    sections: [
      {
        heading: 'Why 5ml is the easiest size to get right',
        body: [
          'A typical 5ml vial is somewhere around 22 mm across and 40 mm tall, which gives a base wide enough that the vial resists tipping even before the insert does its job. The extra diameter also means a die-cut paperboard hole grips a useful amount of the vial circumference, so the cheapest insert option performs well.',
          'The result is that 5ml packs rarely need over-engineering. Most projects are served by a folding carton, a die-cut insert and good printing — with foam or trays reserved for presentation-led products.',
        ],
        list: [
          { term: 'Stable footprint', text: 'The wider base reduces tipping load on the insert.' },
          { term: 'Useful panel area', text: 'Enough room for a product name, a barcode, batch fields and storage text without crowding.' },
          { term: 'Efficient nesting', text: 'Multi-count layouts tile neatly, which keeps outer case volume down.' },
        ],
      },
      {
        heading: 'Who buys 5ml packaging',
        list: [
          { term: 'Research suppliers', text: 'High-volume single-vial cartons where print cost per unit is the deciding factor.' },
          { term: 'Compounding and clinic supply', text: 'Cartons with clear space for pharmacy-applied labels.' },
          { term: 'Private-label brands', text: 'Ten-count retail boxes with a strong front panel and a window.' },
          { term: 'Distributors', text: 'Plain or lightly printed cartons that are labelled downstream.' },
        ],
        outro: [
          'If your product will be resold rather than shipped direct, the presentation options on the [peptide box styles](/peptide-box-styles/) hub are worth reviewing before you settle on a plain tuck carton.',
        ],
      },
      {
        heading: 'Sizes, counts and layouts',
        body: [
          'Because 5ml vials tile so well, count changes the carton footprint predictably. These are the layouts we quote most often.',
        ],
        list: [
          { term: 'Single vial', text: 'Commonly around 30 × 30 × 55 mm internal.' },
          { term: 'Two vials', text: 'Commonly around 55 × 30 × 55 mm internal.' },
          { term: 'Five vials, single row', text: 'Commonly around 125 × 30 × 55 mm internal.' },
          { term: 'Ten vials, two rows of five', text: 'Commonly around 125 × 60 × 55 mm internal.' },
          { term: 'Ten vials, 5 × 2 tray', text: 'A moulded or paperboard tray inside a two-piece box for retail display.' },
        ],
        outro: [
          'Ten-count 5ml boxes are the point at which the pack gets heavy enough to justify a stronger structure. Our [10-vial kit boxes](/10-vial-kit-boxes/) page covers that layout in detail.',
        ],
      },
      {
        heading: 'Material choices and where the money goes',
        body: [
          'At 5ml the honest advice is usually to spend on print quality rather than on substrate. SBS paperboard with a good lamination looks better on shelf than a heavier board with average printing.',
        ],
        list: [
          { term: 'SBS paperboard', text: 'The default. Clean white surface, sharp print, adequate stiffness up to ten vials.' },
          { term: 'Kraft paperboard', text: 'For brands that want an unbleached look. Best with one- or two-colour artwork.' },
          { term: 'Rigid chipboard', text: 'Where the box is a keepsake or a display item rather than a transit carton.' },
          { term: 'Corrugated board', text: 'Only for outer cases and multi-unit shippers, not for the primary carton.' },
          { term: 'Recyclable paper-based stock', text: 'Available across all of the above where the whole pack must stay in a paper stream.' },
        ],
      },
      {
        heading: 'Inserts: how much protection is actually needed',
        body: [
          'This is the decision that most affects unit cost on a 5ml project, and it is worth making deliberately rather than by default.',
        ],
        list: [
          { term: 'Die-cut paperboard platform', text: 'Sufficient for the large majority of 5ml packs that travel inside an outer case. Cheapest and fully recyclable.' },
          { term: 'Folded partitions', text: 'For multi-count boxes, giving each vial its own cell so glass never touches glass.' },
          { term: 'EVA foam', text: 'For packs posted individually, or where a premium unboxing is part of the proposition.' },
          { term: 'Moulded tray', text: 'For window boxes and display packs where the vials need to sit at a consistent height and angle.' },
        ],
        outro: [
          'For counts above four, partitions usually give better value than a single foam block — the [custom box inserts](/custom-box-inserts/) page sets out how the two compare on cost and on protection.',
        ],
      },
      {
        heading: 'Printing a 5ml carton',
        body: [
          'A 5ml panel is large enough to carry a real design, which is why this is the size where print specification pays off most visibly.',
        ],
        list: [
          { term: 'CMYK process', text: 'Full-colour artwork with photographic or gradient backgrounds.' },
          { term: 'PMS spot colour', text: 'Essential if the carton sits next to other products in the same brand family.' },
          { term: 'One- and two-colour', text: 'Keeps cost down on high-volume research and distributor cartons.' },
          { term: 'Inside printing', text: 'A printed inner panel adds perceived value at modest cost on retail packs.' },
        ],
      },
      {
        heading: 'Finishing options',
        list: [
          { term: 'Matte lamination', text: 'The most common choice; understated and fingerprint-resistant.' },
          { term: 'Gloss lamination', text: 'Higher colour saturation, better for image-led artwork.' },
          { term: 'Soft-touch coating', text: 'A tactile upgrade that customers notice immediately.' },
          { term: 'Spot UV', text: 'Gloss detail over a matte base; effective on logos and molecular graphics.' },
          { term: 'Foil stamping', text: 'Metallic or coloured foil on the logo or a rule.' },
          { term: 'Embossing and debossing', text: 'Adds a physical dimension to the front panel.' },
          { term: 'Aqueous coating', text: 'Light protection without a plastic laminate film.' },
        ],
        outro: [
          'Side-by-side descriptions of every finish, and which ones combine well, are on the [printing and finishes](/printing-finishes/) page.',
        ],
      },
      {
        heading: 'Structural options',
        list: [
          { term: 'Straight tuck end', text: 'The workhorse. Cheapest per unit and ships flat.' },
          { term: 'Reverse tuck end', text: 'Marginally easier to open one-handed.' },
          { term: 'Auto-lock bottom', text: 'Worth considering for ten-count boxes, where the loaded weight is higher.' },
          { term: 'Window carton', text: 'A die-cut opening with a film patch; see [window peptide boxes](/window-peptide-boxes/).' },
          { term: 'Two-piece and rigid', text: 'For presentation-led sets where the box is retained.' },
        ],
      },
      {
        heading: 'The ordering sequence',
        list: [
          { term: '1. Vial and count', text: 'Confirm the vial dimensions and how many go in each box.' },
          { term: '2. Specification and quote', text: 'We propose structure, insert, material and finishing, and quote against your quantity.' },
          { term: '3. Die line', text: 'A flat die line is issued for your designer to work onto.' },
          { term: '4. Digital proof and sample', text: 'Proof for colour and layout, physical sample for fit and feel.' },
          { term: '5. Production and delivery', text: 'Printed, cut, glued, counted and shipped flat.' },
        ],
      },
      {
        heading: 'Artwork guidance',
        list: [
          { text: 'Leave a clear, uncoated or matte area if a pharmacy or lab will apply its own label over the carton.' },
          { text: 'Keep barcodes on a flat panel, away from creases, at a magnification the symbology supports.' },
          { text: 'Allow 3 mm bleed and keep critical content 4 mm inside the trim.' },
          { text: 'Supply a print-ready PDF with linked images at 300 dpi and every font outlined.' },
        ],
      },
      {
        heading: 'Quality control',
        list: [
          { text: 'Colour is checked against the approved proof or PMS reference throughout the run.' },
          { text: 'Fit is verified using a sample vial before full production is released.' },
          { text: 'Registration between print and die-cut is monitored, which matters most on window cartons.' },
          { text: 'Glue seams are pull-tested.' },
          { text: 'Cartons are counted and visually inspected at packing.' },
        ],
      },
      {
        heading: 'Delivery and secondary packaging',
        list: [
          { text: 'Cartons and partitions arrive flat, banded and boxed.' },
          { text: 'Trays and foam arrive cut and ready to load.' },
          { text: 'Outer cases are sized to keep the load stable rather than to fill the box.' },
          { text: 'We ship to business and residential addresses across the United States.' },
        ],
        outro: [
          'If your finished 5ml packs will be sent to end customers with gel packs, plan the outer at the same time — the [peptide shipping boxes](/peptide-shipping-boxes/) page explains what the outer carton has to accommodate.',
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Custom 5ml peptide vial boxes' },
      { label: 'Vial size', value: '5ml (typically ~22 mm diameter × ~40 mm height)' },
      { label: 'Common capacities', value: '1, 2, 5 or 10 vials per box' },
      { label: 'Structures', value: 'Straight and reverse tuck end, auto-lock bottom, window carton, two-piece, rigid' },
      { label: 'Materials', value: 'SBS paperboard, kraft paperboard, rigid chipboard, recyclable paper-based stock' },
      { label: 'Inserts', value: 'Die-cut paperboard, partitions, EVA foam, moulded tray' },
      { label: 'Printing', value: 'CMYK, PMS spot, one- and two-colour, inside printing' },
      { label: 'Finishes', value: 'Matte or gloss lamination, soft-touch, spot UV, foil, emboss, deboss, aqueous' },
      { label: 'Window option', value: 'Die-cut opening with clear film patch' },
      { label: 'Matching labels', value: 'Vial labels can be produced to match the carton' },
      { label: 'Contents supplied', value: 'Empty packaging only — no vials, no vial contents' },
    ],
    faqs: [
      {
        q: 'Is a die-cut paperboard insert really enough for a 5ml vial?',
        a: [
          'For a pack that travels inside an outer shipping case, yes, in most situations. The wider 5ml base gives a paperboard hole plenty of grip. Foam becomes the better answer when the individual carton is posted on its own or when several loose vials share one cavity.',
        ],
      },
      {
        q: 'How many 5ml vials can go in a single carton before it needs a stronger structure?',
        a: [
          'Around ten is where we usually recommend moving from a plain tuck carton to an auto-lock bottom or a two-piece box, because the loaded weight starts to work on the glued seams.',
        ],
      },
      {
        q: 'Can you leave a plain panel for a label we apply later?',
        a: [
          'Yes, and it is worth specifying up front. A gloss laminate can reject some label adhesives, so if a label is going onto the carton we will suggest a matte or uncoated area in that position.',
        ],
      },
      {
        q: 'Do you print barcodes, or do we supply them?',
        a: [
          'You supply the symbol in your artwork and we print it. We will flag it at proofing if the size or contrast looks likely to cause scan problems, but verifying that the code is correct and registered to you is your responsibility.',
        ],
      },
      {
        q: 'Can the same carton design be used for 5ml and 10ml vials?',
        a: [
          'Rarely without change. A 10ml vial is both wider and taller, so both the footprint and the height need to grow. The artwork can usually be adapted, but the die line will be new.',
        ],
      },
      {
        q: 'What is the most cost-effective 5ml specification?',
        a: [
          'An SBS straight tuck end carton, one- or two-colour printing, matte lamination and a die-cut paperboard insert. That combination covers the majority of high-volume research and distributor work.',
        ],
      },
      {
        q: 'Do you offer window cartons at this size?',
        a: [
          'Yes. A 5ml carton has enough panel area that a window can sit alongside your copy rather than replacing it, which is why windows work better here than on smaller sizes.',
        ],
      },
      {
        q: 'Can I order a small trial run first?',
        a: [
          'Yes. Low minimum orders are available so you can test a design before committing to volume. The minimum depends on the structure and finishing you choose.',
        ],
      },
      {
        q: 'Will you tell me if my design has a production problem?',
        a: [
          'Yes. Preflight checks cover bleed, resolution, colour space, fold clearance and registration risk. What we do not do is assess whether your content meets any regulatory requirement.',
        ],
      },
      {
        q: 'Do you supply the peptide or the filled vial?',
        a: [
          'No. We produce empty cartons, inserts and labels. Nothing we ship contains a peptide, a medication or any vial contents.',
        ],
      },
    ],
    related: [
      {
        path: '/tuck-end-peptide-boxes/',
        title: 'Tuck End Peptide Boxes',
        why: 'The structure most 5ml cartons are built on, explained from the die line up.',
      },
      {
        path: '/window-peptide-boxes/',
        title: 'Window Peptide Boxes',
        why: 'A 5ml panel is large enough to carry both a window and your copy.',
      },
      {
        path: '/10-vial-kit-boxes/',
        title: '10-Vial Kit Boxes',
        why: 'Where 5ml packs usually end up once the count reaches ten.',
      },
      {
        path: '/peptide-boxes-cardboard-insert/',
        title: 'Peptide Boxes with Cardboard Insert',
        why: 'The insert type that suits the 5ml footprint best on cost.',
      },
    ],
    cta: {
      heading: 'Get a specification for your 5ml carton',
      body: 'Tell us the vial count and whether the box ships on its own or inside a case. We will recommend the insert that gives you the protection you need without paying for protection you do not.',
      button: 'Request a 5ml quote',
    },
    seo: {
      title: '5ml Peptide Vial Boxes | Custom Cartons & Inserts',
      description:
        'Custom 5ml peptide vial boxes in single and multi-count layouts, with die-cut, partition, foam or tray inserts. Practical specification advice and a fast quote.',
    },
    facets: {
      vialSizes: ['5ml'],
      capacity: '1–10 vials',
      boxStyle: 'Tuck end, auto-lock, window, two-piece, rigid',
      materials: ['SBS paperboard', 'Kraft paperboard', 'Rigid chipboard', 'Recyclable paper-based'],
      inserts: ['Die-cut paperboard', 'Partitions', 'EVA foam', 'Moulded tray'],
      printing: ['CMYK', 'PMS', 'One-colour', 'Two-colour', 'Inside printing'],
      finishes: ['Matte lamination', 'Gloss lamination', 'Soft-touch', 'Spot UV', 'Foil', 'Emboss', 'Deboss', 'Aqueous'],
    },
  },

  {
    slug: '10ml-peptide-vial-boxes',
    path: '/10ml-peptide-vial-boxes/',
    name: '10ml Peptide Vial Boxes',
    h1: 'Custom 10ml Peptide Vial Boxes',
    category: 'vial-size-packaging',
    summary:
      'Boxes engineered for the extra mass and height of 10ml vials, with deeper cavities, heavier board and structures that resist crushing under load.',
    intro: [
      'A 10ml vial is roughly four times the mass of a 2ml vial once filled. In a drop, that mass carries four times the energy into whatever is holding it, and a paperboard hole that comfortably restrains a small vial will tear under a 10ml one.',
      'Packaging at this size is therefore a structural problem rather than a cosmetic one. Cavity depth, board caliper, corner support and how the box behaves when stacked all matter more than they do at any smaller format.',
    ],
    images: [
      {
        file: '10ml-peptide-vial-boxes-1.png',
        alt: 'White and teal 10ml peptide carton standing beside a 10ml lyophilised vial with a silver seal',
        caption: 'Single 10ml carton with printed storage and batch fields on the side panel.',
      },
      {
        file: '10ml-peptide-vial-boxes-2.png',
        alt: 'Navy and gold 10ml vial carton photographed next to a matching labelled 10ml glass vial',
        caption: 'Taller carton proportions needed to clear a 10ml vial and its cap.',
      },
      {
        file: '10ml-peptide-vial-boxes-3.png',
        alt: 'Blue and white 10ml peptide carton with batch and expiry panel shown beside a 10ml vial',
        caption: 'Research-format carton with lot, expiry and storage information grouped on one panel.',
      },
    ],
    sections: [
      {
        heading: 'What changes when the vial gets bigger',
        body: [
          'Common 10ml vials sit near 24 mm across the body and around 45–50 mm tall, with a 20 mm crimp finish. The diameter increase over a 5ml vial is modest; the mass increase is not. Once filled, the vial becomes heavy enough that the packaging has to be designed for impact, not just for tidiness.',
          'Three things follow from that. The cavity needs to be deeper so the vial is supported over more of its height. The board needs more caliper so the walls do not deflect. And the corners — where crush damage always starts — need either a heavier structure or an outer that absorbs the load.',
        ],
        list: [
          { term: 'Deeper cavity walls', text: 'Support over at least half the vial height, rather than gripping only at the shoulder.' },
          { term: 'Higher board caliper', text: 'Specified per count; a ten-count 10ml box is a genuinely heavy pack.' },
          { term: 'Corner and edge support', text: 'Auto-lock bottoms, two-piece construction or a corrugated outer, depending on how the pack travels.' },
          { term: 'Headspace over the cap', text: 'Enough clearance that a lid impact is absorbed by board rather than by the crimp seal.' },
        ],
      },
      {
        heading: 'Where 10ml packaging is used',
        list: [
          { term: 'Multi-dose research vials', text: 'Single-vial cartons with substantial printed information panels.' },
          { term: 'Bulk and bacteriostatic diluent supply', text: 'Ten- and twelve-count cases; see [bacteriostatic water packaging boxes](/bacteriostatic-water-packaging-boxes/) for that specific format.' },
          { term: 'Clinic and compounding supply', text: 'Cartons designed to be opened repeatedly and stored on a shelf.' },
          { term: 'Distributor cases', text: 'Plain or lightly printed cartons intended to be over-labelled downstream.' },
        ],
      },
      {
        heading: 'Dimensions and structural sizing',
        body: [
          'Internal dimensions grow faster than the vial does, because the insert wall thickness increases along with the cavity depth.',
        ],
        list: [
          { term: 'Single 10ml vial', text: 'Commonly around 34 × 34 × 62 mm internal with a die-cut platform, more with foam.' },
          { term: 'Two vials', text: 'Commonly around 62 × 34 × 62 mm internal.' },
          { term: 'Five vials, single row', text: 'Commonly around 145 × 34 × 62 mm internal — long, and best avoided unless it ships inside a case.' },
          { term: 'Ten vials, two rows of five', text: 'Commonly around 145 × 68 × 62 mm internal, usually with partitions.' },
          { term: 'Twelve vials, 4 × 3 tray', text: 'A squarer, stronger footprint that stacks better on a shelf.' },
        ],
      },
      {
        heading: 'Materials that hold up at 10ml',
        body: [
          'This is the one vial size where we regularly recommend moving away from a plain folding carton.',
        ],
        list: [
          { term: 'Heavier SBS paperboard', text: 'Still the right primary carton for single and low-count packs, at a higher caliper than a 5ml equivalent.' },
          { term: 'Rigid chipboard', text: 'For presentation sets and for any box that will be handled repeatedly.' },
          { term: 'Corrugated board', text: 'The correct material once the pack is a case rather than a carton — E-flute for a printed retail case, B-flute for transit.' },
          { term: 'Kraft paperboard', text: 'Suits the look of research and lab supply, though print contrast is limited.' },
          { term: 'Recyclable paper-based stock', text: 'Available in all of the above; pair with paperboard partitions to keep the pack single-stream.' },
        ],
        outro: [
          'The point at which a carton should become a corrugated case is discussed in our guide to [choosing paperboard, rigid board or corrugated packaging](/blog/paperboard-rigid-board-or-corrugated/).',
        ],
      },
      {
        heading: 'Insert depth and vial restraint',
        body: [
          'At 10ml the insert stops being a locator and becomes a shock absorber. Cavity depth is the single most important number.',
        ],
        list: [
          { term: 'Full-depth EVA foam', text: 'A milled cavity supporting most of the vial body. The most protective option, and the one we recommend for individually posted packs.' },
          { term: 'Twin-wall partitions', text: 'For multi-count boxes. Each vial sits in its own cell, and the cell walls also stiffen the carton.' },
          { term: 'Deep-draw moulded tray', text: 'A formed pocket per vial, useful when the pack is displayed or when vials must stay upright during handling.' },
          { term: 'Die-cut paperboard', text: 'Workable for a single vial inside an outer case, but we generally advise a doubled or laminated platform rather than a single layer.' },
        ],
        outro: [
          'For heavy vials, foam density matters as much as cavity size — too soft and the vial sinks under its own weight in transit. The trade-offs are covered on the [peptide boxes with EVA foam insert](/peptide-boxes-eva-foam-insert/) page.',
        ],
      },
      {
        heading: 'Printing on a larger panel',
        body: [
          'A 10ml carton gives you the most printable area of any single-vial format, which changes what is worth doing.',
        ],
        list: [
          { term: 'CMYK process', text: 'Full-colour artwork with room for photographic or scientific imagery.' },
          { term: 'PMS spot colour', text: 'Keeps a brand colour consistent across a range of sizes.' },
          { term: 'One-colour printing', text: 'Common on research and distributor cartons where information matters more than styling.' },
          { term: 'Inside printing', text: 'Space for handling notes or reconstitution guidance that you author and approve.' },
        ],
      },
      {
        heading: 'Finishing on heavier packs',
        list: [
          { term: 'Matte lamination', text: 'Also adds a small amount of scuff resistance, which matters on a box that is handled repeatedly.' },
          { term: 'Gloss lamination', text: 'Maximum colour impact; shows handling marks more readily.' },
          { term: 'Soft-touch coating', text: 'A premium feel on rigid presentation boxes.' },
          { term: 'Spot UV', text: 'Detail highlight over a matte base.' },
          { term: 'Foil stamping', text: 'Works well on the larger panel area available at this size.' },
          { term: 'Embossing and debossing', text: 'Best on rigid board rather than on a folding carton at this weight.' },
          { term: 'Aqueous coating', text: 'A lighter alternative to laminate film where recyclability is the priority.' },
        ],
      },
      {
        heading: 'Structures suited to heavier contents',
        list: [
          { term: 'Auto-lock bottom carton', text: 'A locking base that carries loaded weight far better than a tuck-in bottom flap.' },
          { term: 'Two-piece lid and base', text: 'Rigid walls, no glued seam under load, and a strong opening feel.' },
          { term: 'Sleeve and tray', text: 'The tray takes the weight while the sleeve carries the graphics.' },
          { term: 'Rigid magnetic', text: 'For premium sets, though the added weight makes shipping costs worth checking.' },
          { term: 'Corrugated shipper', text: 'The right structure once you are moving ten or more filled 10ml vials at once.' },
        ],
      },
      {
        heading: 'How to order',
        list: [
          { term: '1. Vial sample', text: 'For 10ml we strongly prefer a physical sample, because cavity depth has to be right first time.' },
          { term: '2. Transit profile', text: 'Tell us whether the box ships alone or inside a case — this drives the whole specification.' },
          { term: '3. Structure, insert and quote', text: 'We propose a combination and price it against your quantity.' },
          { term: '4. Die line, proof and sample', text: 'Artwork on our die line, digital proof, then a physical sample loaded with a real vial.' },
          { term: '5. Production', text: 'Printed, cut, glued and packed, with heavier packs cased rather than banded.' },
        ],
      },
      {
        heading: 'Artwork guidance',
        list: [
          { text: 'Use the extra panel area for a clear information hierarchy rather than filling it.' },
          { text: 'Keep a clean, matte or uncoated zone if a label will be applied over the carton later.' },
          { text: 'Check that the artwork still reads when the carton is stacked and only the front panel is visible.' },
          { text: 'Files go out as print-ready PDF: 3 mm bleed, outlined fonts, 300 dpi imagery.' },
        ],
      },
      {
        heading: 'Quality control for heavier packs',
        list: [
          { text: 'Cavity depth is measured against the approved sample, not just cavity diameter.' },
          { text: 'Loaded cartons are checked for lid clearance so the cap is never compressed.' },
          { text: 'Auto-lock bottoms are function-tested by erecting and loading sample cartons.' },
          { text: 'Colour is checked against the signed proof or PMS reference through the run.' },
          { text: 'Partition assemblies are checked for square, since a racked cell lets the vial lean.' },
        ],
      },
      {
        heading: 'Shipping and secondary packaging',
        body: [
          'Ten-count 10ml packs are heavy enough that the outer case needs to be specified deliberately rather than chosen from stock.',
        ],
        list: [
          { text: 'Empty cartons ship flat; rigid and two-piece boxes ship assembled.' },
          { text: 'Outer cases are specified to the load, not to the nearest stock size.' },
          { text: 'Partitions and foam are supplied ready to load.' },
          { text: 'We ship nationwide to business and residential addresses.' },
        ],
        outro: [
          'Where the filled packs will travel with coolant, plan the outer at the same time as the carton — [insulated outer shipping boxes](/peptide-shipping-boxes/) need internal space for gel packs that a standard mailer does not allow for.',
        ],
      },
    ],
    specs: [
      { label: 'Product', value: 'Custom 10ml peptide vial boxes' },
      { label: 'Vial size', value: '10ml (typically ~24 mm diameter × ~45–50 mm height)' },
      { label: 'Common capacities', value: '1, 2, 5, 10 or 12 vials per box' },
      { label: 'Structures', value: 'Auto-lock bottom, tuck end, two-piece, sleeve and tray, rigid, corrugated case' },
      { label: 'Materials', value: 'Heavier SBS paperboard, rigid chipboard, corrugated board, kraft, recyclable paper-based' },
      { label: 'Inserts', value: 'Full-depth EVA foam, twin-wall partitions, deep-draw moulded tray, laminated die-cut platform' },
      { label: 'Cavity support', value: 'Specified to at least half the vial height for foam and tray inserts' },
      { label: 'Printing', value: 'CMYK, PMS spot, one-colour, inside printing' },
      { label: 'Finishes', value: 'Matte or gloss lamination, soft-touch, spot UV, foil, emboss, deboss, aqueous' },
      { label: 'Sample', value: 'Physical vial sample strongly recommended before tooling' },
      { label: 'Contents supplied', value: 'Empty packaging only — no vials, no vial contents' },
    ],
    faqs: [
      {
        q: 'Why does a 10ml box need a deeper insert than a 5ml box?',
        a: [
          'Because a filled 10ml vial carries considerably more momentum in a drop. A shallow cavity that grips only the shoulder concentrates that load on a small area of the insert, which is where tearing and vial escape start. Supporting the vial over more of its height spreads the load.',
        ],
      },
      {
        q: 'Should a ten-count 10ml box be a carton or a corrugated case?',
        a: [
          'If it is a retail or presentation unit, a heavy paperboard or rigid box with partitions. If its job is purely to move ten filled vials safely, a corrugated case with partitions will protect better for less money.',
        ],
      },
      {
        q: 'Can you match a 10ml carton to our existing 5ml design?',
        a: [
          'Yes. The die line will be new because the proportions change, but we can carry the same colours, typography and finishing across so the two sit together as a range.',
        ],
      },
      {
        q: 'What foam density do you use?',
        a: [
          'It depends on the vial weight and how the pack travels; a foam that is too soft lets a heavy vial settle over time, and one that is too firm makes the vial difficult to remove. We select it against your vial and confirm it on the physical sample.',
        ],
      },
      {
        q: 'Do 10ml boxes need an auto-lock bottom?',
        a: [
          'Not always, but it is the cheapest structural upgrade available and it is usually worth taking on any carton holding more than two filled 10ml vials.',
        ],
      },
      {
        q: 'Can vials be packed lying down instead of upright?',
        a: [
          'Structurally yes, and a horizontal layout can make a flatter, more postable pack. Whether your product should be stored or shipped on its side is a decision for you and your formulation team, not one we can advise on.',
        ],
      },
      {
        q: 'How much clearance is needed above the cap?',
        a: [
          'Enough that the lid or top flap never rests on the crimp seal, with a little more on packs that will be stacked. We set the exact figure against your vial and confirm it on the sample.',
        ],
      },
      {
        q: 'Will you do transit testing for us?',
        a: [
          'We produce samples so you can run your own transit testing, and we will adjust the specification based on what you find. We do not issue transit or temperature test certification.',
        ],
      },
      {
        q: 'Is a window practical on a 10ml carton?',
        a: [
          'Yes, and the larger panel makes it easier to balance a window against your printed content. Bear in mind that a window removes board, so on a heavy pack we may recommend repositioning it away from a load-bearing corner.',
        ],
      },
      {
        q: 'Do you supply 10ml vials?',
        a: [
          'No. We manufacture packaging only. Vials, closures, contents and any labelling decisions about them are yours.',
        ],
      },
    ],
    related: [
      {
        path: '/peptide-boxes-eva-foam-insert/',
        title: 'Peptide Boxes with EVA Foam Insert',
        why: 'The insert type that actually absorbs impact from a heavier vial.',
      },
      {
        path: '/peptide-shipping-boxes/',
        title: 'Peptide Shipping Boxes',
        why: 'Ten-count 10ml packs need an outer specified to the load, not a stock mailer.',
      },
      {
        path: '/two-piece-peptide-boxes/',
        title: 'Two-Piece Lid and Base Peptide Boxes',
        why: 'Rigid walls and no glued seam under load, which suits heavy contents.',
      },
      {
        path: '/artwork-guidelines/',
        title: 'Artwork Guidelines',
        why: 'The larger panel gives you more room, and more ways to get the file setup wrong.',
      },
    ],
    cta: {
      heading: 'Specify a 10ml box that survives the journey',
      body: 'Send us a vial and tell us how the finished pack travels. We will come back with a cavity depth, a board specification and an honest view on whether you need a carton or a case.',
      button: 'Request a 10ml quote',
    },
    seo: {
      title: '10ml Peptide Vial Boxes | Heavy-Duty Custom Cartons',
      description:
        'Custom 10ml peptide vial boxes with deeper foam or partition inserts, heavier board and auto-lock structures built for the extra weight. Request a quote.',
    },
    facets: {
      vialSizes: ['10ml'],
      capacity: '1–12 vials',
      boxStyle: 'Auto-lock, two-piece, sleeve and tray, rigid, corrugated case',
      materials: ['Heavier SBS paperboard', 'Rigid chipboard', 'Corrugated board', 'Kraft paperboard', 'Recyclable paper-based'],
      inserts: ['Full-depth EVA foam', 'Twin-wall partitions', 'Deep-draw tray', 'Laminated die-cut'],
      printing: ['CMYK', 'PMS', 'One-colour', 'Inside printing'],
      finishes: ['Matte lamination', 'Gloss lamination', 'Soft-touch', 'Spot UV', 'Foil', 'Emboss', 'Deboss', 'Aqueous'],
    },
  },
];
