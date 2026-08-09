import type { Category } from './types';

/**
 * Category hubs. Each one is written as a selection guide for its own
 * decision — vial size, kit capacity, construction, protection, compound
 * application, labelling — rather than as an archive of product cards.
 */
export const categories: Category[] = [
  {
    slug: 'vial-size-packaging',
    path: '/vial-size-packaging/',
    name: 'Vial Size Packaging',
    navLabel: 'By vial size',
    h1: 'Packaging by Vial Size',
    summary: 'Cartons and boxes specified around a single vial footprint, from 2ml through to 10ml.',
    intro: [
      'The vial is the fixed point in any packaging project. Everything else — the carton dimensions, the insert, the board caliper, even the artwork proportions — is derived from its diameter, its height and its weight when filled.',
      'These four pages cover the sizes we are asked for most often, and each one is written around the structural problem that size actually creates rather than around a generic template.',
    ],
    sections: [
      {
        heading: 'How vial size changes the specification',
        body: [
          'Between 2ml and 10ml the vial roughly triples in filled mass and gains about 15 mm in height. Those two changes drive almost every difference between the four pages below.',
        ],
        list: [
          { term: 'Smaller vials are a tolerance problem', text: 'At 2ml, a cavity a millimetre too wide lets the vial rock. Precision matters more than strength.' },
          { term: 'Mid sizes are a layout problem', text: 'At 3ml and 5ml the decisions are about count, row arrangement and how the box ships.' },
          { term: 'Larger vials are a structural problem', text: 'At 10ml, cavity depth, board caliper and base strength start to determine whether the pack survives.' },
          { term: 'Cap diameter sets the insert opening', text: 'On any size, the vial passes cap-first through a die-cut hole, so the cap governs.' },
        ],
      },
      {
        heading: 'Choosing between adjacent sizes',
        body: [
          'A surprising number of enquiries arrive before the fill volume is finally settled. If that is where you are, two points are worth knowing.',
        ],
        list: [
          { term: '2ml and 3ml often share a diameter', text: 'Which means one carton can sometimes serve both, using a dual-depth insert.' },
          { term: '5ml and 10ml rarely share anything', text: 'Both diameter and height change, so the die line has to be new even if the artwork carries over.' },
          { term: 'Decide before tooling a tray', text: 'Formed tray tooling is vial-specific and not cheap to redo.' },
          { term: 'Artwork can usually carry across', text: 'Colours, typography and finishing translate between sizes; the die line does not.' },
        ],
        outro: [
          'If the volume is still moving, the practical sequence in our guide to [choosing boxes for common vial sizes](/blog/how-to-choose-boxes-for-vial-sizes/) sets out what to lock down first.',
        ],
      },
      {
        heading: 'What we need to specify any size',
        list: [
          { term: 'Body diameter', text: 'Measured across the straight section, not across the cap.' },
          { term: 'Cap diameter', text: 'Usually the widest point, and it sets the insert opening.' },
          { term: 'Total height over the cap', text: 'Which determines internal box height and lid clearance.' },
          { term: 'Filled weight', text: 'The input that decides board caliper and insert type.' },
          { term: 'A physical sample', text: 'Always more reliable than a drawing, and usually faster.' },
        ],
        outro: [
          'If you are taking these yourself, our note on [how to measure a vial correctly](/blog/how-to-measure-a-vial-for-custom-packaging/) covers the method in five minutes.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can one carton design cover more than one vial size?',
        a: [
          'Sometimes, when the vials share a body diameter and differ only in height — a dual-depth insert can then seat both correctly. Where the diameters differ, a single cavity is always too loose for one of them.',
        ],
      },
      {
        q: 'Which vial size is cheapest to package?',
        a: [
          '5ml, generally. The vial is stable enough that a low-cost die-cut insert performs well, and the carton has enough panel area to print on without needing a larger box.',
        ],
      },
      {
        q: 'Do I need to send a vial, or are measurements enough?',
        a: [
          'Measurements work if they are taken with callipers and include shoulder profile. In practice a physical sample removes every ambiguity and usually saves a round of revisions.',
        ],
      },
      {
        q: 'What happens if I change vial supplier after tooling?',
        a: [
          'Send us the new vial. If the body diameter is unchanged, the outer carton usually survives and only the insert needs adjusting. If the diameter changed, expect new insert tooling.',
        ],
      },
      {
        q: 'How many vials should go in one box?',
        a: [
          'That is a separate decision from vial size, and it is covered on the [vial kit boxes](/vial-kit-boxes/) hub, which is organised by capacity rather than by vial dimension.',
        ],
      },
      {
        q: 'Do larger vials always need foam?',
        a: [
          'Not always, but a filled 10ml vial carries enough momentum that a single-layer paperboard hole will tear in a drop. Either a twin-wall paperboard structure or foam is appropriate at that weight.',
        ],
      },
    ],
    products: [
      '2ml-peptide-vial-boxes',
      '3ml-peptide-vial-boxes',
      '5ml-peptide-vial-boxes',
      '10ml-peptide-vial-boxes',
    ],
    related: [
      {
        path: '/vial-kit-boxes/',
        title: 'Vial Kit Boxes',
        why: 'Once the vial size is settled, capacity is the next decision.',
      },
      {
        path: '/peptide-box-inserts/',
        title: 'Peptide Box Inserts',
        why: 'The insert is what actually holds the vial, whatever size it is.',
      },
      {
        path: '/peptide-vial-labels/',
        title: 'Peptide Vial Labels',
        why: 'Label panel height is set by the same straight body section that sizes the cavity.',
      },
    ],
    cta: {
      heading: 'Start with the vial',
      body: 'Send us a sample or a set of calliper measurements and we will work outward from there — cavity, insert, carton, artwork proportions.',
      button: 'Send us your vial dimensions',
    },
    seo: {
      title: 'Vial Size Packaging | 2ml to 10ml Peptide Boxes',
      description:
        'Custom peptide vial packaging specified by vial size — 2ml, 3ml, 5ml and 10ml — with the cavity, insert and board guidance each size actually needs.',
    },
  },

  {
    slug: 'vial-kit-boxes',
    path: '/vial-kit-boxes/',
    name: 'Vial Kit Boxes',
    navLabel: 'By capacity',
    h1: 'Vial Kit Boxes by Capacity',
    summary: 'Boxes organised by how many vials they hold and how those vials relate to one another.',
    intro: [
      'Capacity changes packaging more than most people expect. One vial is a presentation problem. Two is usually a pairing problem. Four introduces layout and sequence. Six shifts the economics toward trays. Ten becomes a question of load distribution and organisation.',
      'These five pages follow that progression, and each is written around the specific thing that count makes difficult.',
    ],
    sections: [
      {
        heading: 'The thresholds that matter',
        body: [
          'There are three points at which a kit box specification genuinely has to change, and knowing where they fall saves a lot of revision.',
        ],
        list: [
          {
            term: 'Around four vials — structure',
            text: 'A plain tuck-in bottom flap stops being adequate. An auto-lock bottom or a two-piece build takes over.',
          },
          {
            term: 'Around six vials — insert economics',
            text: 'Cutting individual cavities becomes more expensive than forming or folding a tray across the whole footprint.',
          },
          {
            term: 'Around ten vials — load path',
            text: 'The weight needs to transfer into the box walls through a flanged tray, rather than resting on the base panel.',
          },
        ],
        outro: [
          'That last threshold is the one that changes the structure rather than just the insert, and it is worked through on the [ten-vial kit boxes](/10-vial-kit-boxes/).',
        ],
      },
      {
        heading: 'Layout geometry',
        body: [
          'For any count above two there is more than one arrangement, and the choice affects shipping cost as much as appearance.',
        ],
        list: [
          { term: 'Square and grid layouts', text: 'Cheapest to ship, best to stack, and they read as a set of equals.' },
          { term: 'Single-row layouts', text: 'Communicate an order of use and display better, at a real freight cost.' },
          { term: 'Layouts with a channel', text: 'Leaving a strip for a syringe, leaflet or diluent is usually cheaper than making the box longer.' },
          { term: 'Stacked layers', text: 'Halve the footprint at the cost of an extra tray and harder access to the lower layer.' },
        ],
        outro: [
          'We quote alternative layouts side by side as a matter of course, because the shipping difference between a row and a grid is often larger than the difference in box cost. Our note on [designing a multi-vial kit box](/blog/how-to-design-a-multi-vial-kit-box/) works through a full example.',
        ],
      },
      {
        heading: 'Kits with unlike components',
        body: [
          'Many kits are not several of the same thing. Where components differ, the insert has to as well.',
        ],
        list: [
          { term: 'Each cavity cut independently', text: 'Never to an average of the two components.' },
          { term: 'A physical wall between them', text: 'Distance alone does not stop glass meeting glass in a drop.' },
          { term: 'Depth staggering', text: 'So components of different heights finish level at the top.' },
          { term: 'Position marking', text: 'Printed numbering or names so the user knows which is which.' },
        ],
        outro: [
          'Cutting several unlike profiles into one component is normally a foam or formed-tray job — the [custom box insert options](/custom-box-inserts/) covers which suits which count.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the difference between a kit box and a multi-vial box?',
        a: [
          'In practice, whether the contents differ. A multi-vial box holds several of the same thing; a kit holds components that relate to each other, which usually means different cavity profiles and some form of position marking.',
        ],
      },
      {
        q: 'At what count do I need a rigid box?',
        a: [
          'Rigid construction is about presentation and repeated opening rather than count. What changes with count is whether a folding carton can carry the load — and past about four filled 5ml vials, an auto-lock bottom or a two-piece build is the sensible minimum.',
        ],
      },
      {
        q: 'Is a tray always better than individual cavities?',
        a: [
          'Above about six positions, usually. A tray uses less material, loads faster and holds its shape better than a block with many cavities cut out of it. Below that, individual cavities are often cheaper.',
        ],
      },
      {
        q: 'Can a kit box include a syringe or an ampoule?',
        a: [
          'Yes. A syringe needs a channel with relief at the plunger flange; an ampoule needs a cradle rather than a hole because it has no flat base. Send the actual components and each gets its own profile.',
        ],
      },
      {
        q: 'How do I stop a half-used kit becoming untidy?',
        a: [
          'Individual cavities deep enough that a remaining vial cannot topple into an empty neighbour, plus printed position numbering so the sequence is still readable when the pack is partly empty.',
        ],
      },
      {
        q: 'Can I scale a design up from four vials to ten later?',
        a: [
          'The artwork, materials and finishing carry over. The die line and any tray tooling are count-specific. If you expect the count to change, tell us early so the range can share a common footprint where possible.',
        ],
      },
    ],
    products: [
      'single-vial-packaging-boxes',
      '2-vial-kit-boxes',
      '4-vial-kit-boxes',
      '6-vial-kit-boxes',
      '10-vial-kit-boxes',
    ],
    related: [
      {
        path: '/peptide-box-inserts/',
        title: 'Peptide Box Inserts',
        why: 'Capacity and insert type are the same decision viewed from two directions.',
      },
      {
        path: '/peptide-box-styles/',
        title: 'Peptide Box Styles',
        why: 'Higher counts push you toward specific constructions for load reasons.',
      },
      {
        path: '/vial-size-packaging/',
        title: 'Vial Size Packaging',
        why: 'Vial dimensions set the cavity before capacity sets the layout.',
      },
    ],
    cta: {
      heading: 'Tell us the count and the components',
      body: 'We will show you two layouts, price both, and be honest about which one costs more to ship.',
      button: 'Get a kit box quote',
    },
    seo: {
      title: 'Vial Kit Boxes | 1, 2, 4, 6 & 10-Vial Packaging',
      description:
        'Custom vial kit boxes organised by capacity, from single-vial presentation packs to ten-vial trays, with layout and insert guidance for each count.',
    },
  },

  {
    slug: 'peptide-box-styles',
    path: '/peptide-box-styles/',
    name: 'Peptide Box Styles',
    navLabel: 'Box styles',
    h1: 'Peptide Box Styles',
    summary: 'Constructions compared honestly — how each is made, what it costs, and where it fails.',
    intro: [
      'Structure is the largest single cost in any packaging project and the hardest thing to change once artwork is finished. It is worth choosing deliberately rather than defaulting to whatever the last supplier quoted.',
      'These eight pages describe each construction from the die line or the greyboard up, including the failure modes. A tuck carton is not a cheap rigid box; it is a different thing that is good at different jobs.',
    ],
    sections: [
      {
        heading: 'The three construction families',
        body: [
          'Almost every box we make belongs to one of three families, and the differences between families matter far more than the differences within them.',
        ],
        list: [
          {
            term: 'Folded — one board, one seam',
            text: 'Tuck end and auto-lock cartons. Printed flat, die-cut, glued once, shipped collapsed. Cheapest by a wide margin.',
          },
          {
            term: 'Assembled — cut, cornered, wrapped',
            text: 'Rigid magnetic, two-piece and flip top boxes. Square walls, substantial feel, shipped assembled, several times the cost.',
          },
          {
            term: 'Split — separate load and graphics',
            text: 'Sleeve and tray. The tray carries the weight, the sleeve carries the print. A useful middle ground on cost.',
          },
        ],
        outro: [
          'Which family a job belongs to is usually settled by the substrate before aesthetics get a say, so it is worth reading the [board and flute reference](/packaging-materials/) alongside these pages.',
        ],
      },
      {
        heading: 'Choosing by how the box will be used',
        body: [
          'The most useful question is not what the box should look like, but what it has to survive.',
        ],
        list: [
          { term: 'Opened once, then discarded', text: 'A folding carton. Anything more is spending on a moment that lasts seconds.' },
          { term: 'Opened repeatedly over weeks', text: 'A hinged or magnetic build; a tuck flap softens and a friction lid loosens.' },
          { term: 'Kept and reused', text: 'Rigid construction, which holds its shape when empty.' },
          { term: 'Posted on its own', text: 'A corrugated mailer or a rigid box inside an outer — plus a foam insert.' },
          { term: 'Displayed on a counter', text: 'A display unit with a header, which is a different product entirely.' },
        ],
        outro: [
          'That last case really is a separate product rather than a variant — [counter display units](/peptide-display-boxes/) are designed around a header and tiering rather than around a vial cavity.',
        ],
      },
      {
        heading: 'Where each structure fails',
        body: [
          'We would rather set this out plainly than have a customer discover it after a print run.',
        ],
        list: [
          { term: 'Tuck cartons', text: 'Bottom flaps give way under load; flaps soften with repeated opening; the box collapses once empty.' },
          { term: 'Two-piece boxes', text: 'Lid fit loosens on folding board, and lid and base can show slight colour variation.' },
          { term: 'Rigid magnetic boxes', text: 'Wrap corners scuff easily and the box takes real volume in storage.' },
          { term: 'Sleeve and tray', text: 'A belly band or loose sleeve lets the tray slide out unless a stop is designed in.' },
          { term: 'Window cartons', text: 'The window panel is the weakest face; place it badly and the box crushes there.' },
          { term: 'Display units', text: 'A tall header on a light base tips; a flat tray looks poor once half emptied.' },
        ],
        outro: [
          'None of these failure modes are reasons to avoid a structure — they are reasons to specify it correctly, which is what the [five-stage ordering process](/how-to-order/) is built around.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which box style is cheapest?',
        a: [
          'A straight tuck end carton in SBS board with one-colour printing and no lamination. Nothing else comes close on unit cost, and for many vial packs it is entirely adequate.',
        ],
      },
      {
        q: 'What actually makes a box feel expensive?',
        a: [
          'Weight, squareness and surface texture — in that order. A heavy, perfectly square box with a soft-touch wrap reads as premium before any decorative effect is added.',
        ],
      },
      {
        q: 'Do rigid boxes ship flat?',
        a: [
          'No. They arrive assembled, so they take considerably more storage and freight volume than folding cartons. That is a genuine cost to factor in, not just an inconvenience.',
        ],
      },
      {
        q: 'When should I choose a sleeve and tray?',
        a: [
          'When you want presentation quality without paying for a fully wrapped rigid box, or when the load is heavy enough that you want the tray walls carrying it rather than a glued base flap.',
        ],
      },
      {
        q: 'Can I add a window to any structure?',
        a: [
          'Technically to most of them, but placement matters more than structure. A window removes board from a panel, so it has to stay clear of corners and load-bearing faces.',
        ],
      },
      {
        q: 'How do I compare structures fairly?',
        a: [
          'Ask for the same contents quoted in two or three structures at your actual quantity. The unit price gap is often smaller than expected at volume and larger than expected at low volume, because setup costs dominate short runs.',
        ],
      },
    ],
    products: [
      'rigid-peptide-boxes',
      'tuck-end-peptide-boxes',
      'two-piece-peptide-boxes',
      'sleeve-tray-peptide-boxes',
      'flip-top-peptide-boxes',
      'peptide-display-boxes',
      'luxury-peptide-packaging',
      'window-peptide-boxes',
    ],
    related: [
      {
        path: '/packaging-materials/',
        title: 'Packaging Materials',
        why: 'Construction and substrate are chosen together, not one after the other.',
      },
      {
        path: '/printing-finishes/',
        title: 'Printing and Finishes',
        why: 'Some finishes only work on rigid board, which constrains the structure choice.',
      },
      {
        path: '/vial-kit-boxes/',
        title: 'Vial Kit Boxes',
        why: 'Capacity often decides the structure before aesthetics get a say.',
      },
    ],
    cta: {
      heading: 'Get the same job quoted three ways',
      body: 'Send us the contents and the quantity. We will price a folding carton, a two-piece build and a rigid box so the real cost difference is visible.',
      button: 'Compare box structures',
    },
    seo: {
      title: 'Peptide Box Styles | Rigid, Tuck End, Sleeve & Window',
      description:
        'Compare peptide box constructions — rigid magnetic, tuck end, two-piece, sleeve and tray, flip top, display, luxury and window boxes — including where each fails.',
    },
  },

  {
    slug: 'peptide-box-inserts',
    path: '/peptide-box-inserts/',
    name: 'Peptide Box Inserts',
    navLabel: 'Inserts & protection',
    h1: 'Peptide Box Inserts and Protection',
    summary: 'The components that actually hold the vial — foam, paperboard, formed trays — and the outer packaging around them.',
    intro: [
      'The box does not protect the vial. The insert does. A perfectly built carton with a loose vial inside it will deliver chipped glass and scuffed labels, while a plain carton with a correctly cut insert will not.',
      'These four pages cover the three insert technologies and the outer shipping packaging that surrounds them, with an honest account of when each one is worth its cost.',
    ],
    sections: [
      {
        heading: 'Three technologies, three cost points',
        list: [
          {
            term: 'Die-cut paperboard',
            text: 'Holds by geometry. Cheapest, recyclable with the carton, ships flat. Locates the vial but does not absorb impact.',
          },
          {
            term: 'EVA foam',
            text: 'Holds by interference fit. Absorbs energy in a drop, tolerates repeated removal, costs several times paperboard.',
          },
          {
            term: 'Formed tray',
            text: 'Holds by moulded pocket. Identical every time, machine-loadable, but carries vial-specific tooling costs.',
          },
        ],
        outro: [
          'There is no universally correct answer. The comparison in our article on [EVA foam versus cardboard inserts](/blog/eva-foam-vs-cardboard-inserts/) works through the cases where each one genuinely wins.',
        ],
      },
      {
        heading: 'The question that decides it',
        body: [
          'Almost every insert decision comes down to one thing: does this box travel on its own, or inside something else?',
        ],
        list: [
          { term: 'Inside an outer case', text: 'The case absorbs impact. The insert only has to locate the vial, so paperboard is usually sufficient.' },
          { term: 'Posted on its own', text: 'The insert is the only impact protection there is. Foam becomes the sensible specification.' },
          { term: 'Displayed or shown through a window', text: 'Consistency matters more than cushioning, so a formed tray wins.' },
          { term: 'Opened and reclosed repeatedly', text: 'Paperboard holes widen with use. Foam does not.' },
        ],
      },
      {
        heading: 'What good insert design looks like',
        list: [
          { term: 'Retained without the lid', text: 'The vial should stay put when the open box is inverted.' },
          { term: 'Removable without tools', text: 'A finger relief beside the cavity, so users are not prying vials out.' },
          { term: 'No glass-on-glass contact', text: 'A physical wall between adjacent vials, not just spacing.' },
          { term: 'Cavity depth matched to weight', text: 'Heavier vials need support over more of their height.' },
          { term: 'Confirmed on a real vial', text: 'Every design is fit-tested before production, not approved from a drawing.' },
        ],
        outro: [
          'Getting a fit sample made is stage four of a project and the cheapest place to catch a problem — the [full sequence is set out here](/how-to-order/).',
          'Where every vial must sit at an identical height rather than merely be held, a [blister tray peptide boxes](/peptide-boxes-blister-tray/) is the only insert that guarantees it.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I really need an insert?',
        a: [
          'For a glass vial, yes. Without one the vial slides and rotates inside the box, which chips glass, scuffs labels and can loosen crimp seals. Void fill is a poor substitute because it moves too.',
        ],
      },
      {
        q: 'Is foam always the safest choice?',
        a: [
          'It is the most protective, but it is frequently unnecessary. A light vial travelling inside an outer shipping case is well served by a die-cut paperboard platform at a fraction of the cost.',
        ],
      },
      {
        q: 'Can an insert be fully recyclable?',
        a: [
          'A paperboard insert goes into the same stream as the carton, provided it is uncoated or aqueous-coated. Foam and plastic trays do not, and need separating. Moulded pulp is a formed tray that does recycle with paper.',
        ],
      },
      {
        q: 'What is the cheapest insert that actually works?',
        a: [
          'A folded paperboard platform with a punched hole and relief tabs, for a light vial in a cased pack. It ships flat with the carton and recycles with it.',
        ],
      },
      {
        q: 'Why do formed trays cost more on a first order?',
        a: [
          'Because the tooling cost is fixed regardless of quantity. Across a large run it becomes negligible; on a short first run it can dominate the unit price.',
        ],
      },
      {
        q: 'Can one insert hold different components?',
        a: [
          'Yes. A single foam block can carry a round vial cavity, a syringe channel and an ampoule cradle, each cut to its own component. Send us all of them.',
        ],
      },
    ],
    products: [
      'peptide-boxes-eva-foam-insert',
      'peptide-boxes-cardboard-insert',
      'peptide-boxes-blister-tray',
      'peptide-shipping-boxes',
    ],
    related: [
      {
        path: '/custom-box-inserts/',
        title: 'Custom Box Inserts',
        why: 'A side-by-side comparison of the three technologies on cost and protection.',
      },
      {
        path: '/vial-kit-boxes/',
        title: 'Vial Kit Boxes',
        why: 'Capacity determines whether cavities or a tray is the sensible approach.',
      },
      {
        path: '/packaging-materials/',
        title: 'Packaging Materials',
        why: 'Grain direction and caliper decide whether a folded insert holds or cracks.',
      },
    ],
    cta: {
      heading: 'Send a vial and we will cut a cavity',
      body: 'Insert fit cannot be judged from a drawing. Post us a vial, tell us how the pack travels, and we will send back a sample you can shake.',
      button: 'Request a fit sample',
    },
    seo: {
      title: 'Peptide Box Inserts | Foam, Cardboard & Tray Options',
      description:
        'Custom peptide box inserts — EVA foam, die-cut cardboard and formed trays — plus shipping packaging, with honest guidance on when each is worth the cost.',
    },
  },

  {
    slug: 'compound-specific-packaging',
    path: '/compound-specific-packaging/',
    name: 'Compound-Specific Packaging',
    navLabel: 'By application',
    h1: 'Compound-Specific Packaging Applications',
    summary: 'Empty packaging built for particular vial and kit formats. We supply packaging only — never the compounds themselves.',
    intro: [
      'Customers search for packaging by the application it serves, and these pages exist to answer those searches accurately. Each one describes a packaging format — a vial size, a kit structure, a label requirement — that is commonly associated with a particular product category.',
      'Peptides Boxes is a packaging manufacturer. We supply empty cartons, inserts, trays and labels. We do not manufacture, distribute, prescribe or sell peptides, medications or vial contents of any kind, and we are not affiliated with any pharmaceutical manufacturer or brand owner.',
    ],
    sections: [
      {
        heading: 'What these pages are, and what they are not',
        body: [
          'It is worth stating this before anything else, because the distinction is important and easily blurred.',
        ],
        list: [
          { term: 'They describe packaging formats', text: 'Vial geometry, kit layout, label area, storage communication, secondary packaging.' },
          { term: 'They do not describe products', text: 'There is no dosing, administration, treatment or efficacy content anywhere on this site.' },
          { term: 'Compound names identify applications', text: 'They tell you which packaging format a page covers. They do not indicate any affiliation or supply relationship.' },
          { term: 'They do not confer compliance', text: 'Packaging cannot make a product compliant with any regulation. That determination is yours.' },
        ],
        outro: [
          'The full statement of scope and responsibility is set out on the [our packaging disclaimer](/packaging-disclaimer/) page.',
        ],
      },
      {
        heading: 'The packaging problems these formats share',
        body: [
          'Although the six pages cover different applications, a handful of packaging issues recur across all of them.',
        ],
        list: [
          { term: 'Label real estate', text: 'Small cartons have to carry printed content and still leave room for a dispensing label applied downstream.' },
          { term: 'Unlike components in one pack', text: 'Vials, ampoules, syringes and diluents each need their own cavity profile.' },
          { term: 'Storage communication', text: 'Where storage information appears on the pack, and how legibly.' },
          { term: 'Tamper evidence', text: 'Which option is appropriate, and who decides that it is required.' },
          { term: 'Over-labelling', text: 'Reserving a matte, flat area so applied labels adhere reliably.' },
        ],
        outro: [
          'Every one of these is a layout decision made before artwork starts, which is why the [file preparation requirements](/artwork-guidelines/) matter as much on these formats as the structure does.',
        ],
      },
      {
        heading: 'Where responsibility sits',
        body: [
          'This matters more on these pages than anywhere else on the site.',
        ],
        list: [
          { text: 'You determine what must appear on your packaging and labelling.' },
          { text: 'You are responsible for legal, labelling, testing, storage, shipping and regulatory requirements.' },
          { text: 'We reproduce approved artwork and check it for production issues only.' },
          { text: 'We do not review content for mandatory statements, warnings, symbols or claims.' },
          { text: 'Nothing we supply contains a compound, medication or vial content.' },
        ],
        outro: [
          'On packs in these categories the label usually carries more required information than the carton does, which makes [material and adhesive selection for vial labels](/custom-peptide-vial-labels/) part of the same decision.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you sell any of the compounds these pages name?',
        a: [
          'No. Peptides Boxes manufactures packaging. Every order we ship contains empty cartons, inserts, trays or labels and nothing else. We have never supplied a compound, medication or vial content of any kind.',
        ],
      },
      {
        q: 'Why use compound names on a packaging website at all?',
        a: [
          'Because that is how customers describe the packaging they need. The name identifies a vial format and a kit structure. It does not indicate affiliation with, or endorsement by, any manufacturer or brand owner.',
        ],
      },
      {
        q: 'Will your packaging make my product legally compliant?',
        a: [
          'No. Packaging is a component; it does not create regulatory compliance. Whether your product may lawfully be supplied, and what its labelling must contain, are questions for you and your regulatory advisers.',
        ],
      },
      {
        q: 'Can you advise on what to print on the pack?',
        a: [
          'We can advise on legibility, layout, panel space and production feasibility. We cannot and do not advise on required statements, warnings, symbols or identifiers.',
        ],
      },
      {
        q: 'Are you affiliated with any pharmaceutical company?',
        a: [
          'No. We have no affiliation, endorsement, licence or supply relationship with any pharmaceutical manufacturer or brand owner.',
        ],
      },
      {
        q: 'Can you supply plain, unbranded cartons?',
        a: [
          'Yes. Plain or single-colour cartons with a reserved matte area for an applied label are common in these categories, particularly for distributor and practitioner supply.',
        ],
      },
    ],
    products: [
      'semaglutide-vial-packaging-boxes',
      'tirzepatide-packaging-boxes',
      'nad-vial-packaging-boxes',
      'glutathione-vial-boxes',
      'hcg-vial-boxes',
      'bacteriostatic-water-packaging-boxes',
    ],
    related: [
      {
        path: '/packaging-disclaimer/',
        title: 'Packaging Disclaimer',
        why: 'The full statement of what we supply and where responsibility rests.',
      },
      {
        path: '/peptide-vial-labels/',
        title: 'Peptide Vial Labels',
        why: 'Most of the information on these packs is carried by the label, not the box.',
      },
      {
        path: '/vial-kit-boxes/',
        title: 'Vial Kit Boxes',
        why: 'Multi-component packs in these categories are kit boxes underneath.',
      },
    ],
    cta: {
      heading: 'Tell us the format, not the product',
      body: 'Send the vial, the ampoule, the pen — whatever goes in the box. We will build packaging around the components and leave everything inside them to you.',
      button: 'Request a packaging quote',
    },
    seo: {
      title: 'Compound-Specific Packaging | Empty Vial Cartons',
      description:
        'Empty custom packaging for common vial and kit formats. Peptides Boxes supplies cartons, inserts and labels only — never peptides, medications or contents.',
    },
  },

  {
    slug: 'peptide-vial-labels',
    path: '/peptide-vial-labels/',
    name: 'Peptide Vial Labels',
    navLabel: 'Labels',
    h1: 'Peptide Vial Labels',
    summary: 'Printed labels for small glass vials — materials, adhesives, formats and the constraints that make small labels difficult.',
    intro: [
      'A vial label carries more information per square centimetre than anything else in a packaging project, and it has to survive conditions that would destroy most printed items: condensation, refrigeration, alcohol wipes and repeated handling.',
      'Getting one right is mostly a matter of three decisions — facestock, adhesive and layout scale — made before the design work starts rather than after.',
    ],
    sections: [
      {
        heading: 'The three decisions that matter',
        list: [
          {
            term: 'Facestock',
            text: 'Determines moisture behaviour. A film label is waterproof; a paper one is not, regardless of what is printed on it.',
          },
          {
            term: 'Adhesive',
            text: 'Determines whether the label stays attached. The critical variable is the vial temperature at the moment of application, not the storage temperature afterwards.',
          },
          {
            term: 'Layout scale',
            text: 'Determines legibility. A design that works on screen at 400% frequently fails at 22 mm tall.',
          },
        ],
        outro: [
          'The detail behind each of these, including specific material options, is on the [custom peptide vial labels](/custom-peptide-vial-labels/) page.',
        ],
      },
      {
        heading: 'Where small labels usually go wrong',
        list: [
          { term: 'Label wraps onto the shoulder', text: 'The curve lifts the edges. The usable height is the straight body section only.' },
          { term: 'Barcode reduced too far', text: 'Below its minimum magnification the code fails to scan, and the problem only appears at point of use.' },
          { term: 'Adhesive applied to a cold vial', text: 'A standard permanent adhesive may never bond properly. A cold-temperature grade is needed.' },
          { term: 'Batch field too small to write in', text: 'A common oversight when the field is designed on screen rather than tested with a pen.' },
          { term: 'No overlaminate on a handled vial', text: 'Ink alone rubs off. A laminate or varnish is what makes print survive.' },
        ],
        outro: [
          'Barcode sizing is the fifth, and it is a file-setup problem rather than a material one — the constraints are on the [artwork requirements for printing](/artwork-guidelines/) page.',
        ],
      },
      {
        heading: 'Roll or sheet',
        list: [
          { term: 'Roll', text: 'Required for automated application, and more economical at volume. Core size and winding direction must match your applicator.' },
          { term: 'Sheet', text: 'Practical for short runs, small batches and hand application in a laboratory setting.' },
          { term: 'Mixed supply', text: 'Some customers take rolls for production and sheets for sampling and internal use.' },
        ],
        outro: [
          'Roll format has to match your applicator, and it is worth confirming core size and winding direction at the [request a packaging quote](/request-a-quote/) rather than after production.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What material should a vial label be?',
        a: [
          'A film — BOPP or PET — for anything that will be refrigerated or handled with damp hands. Paper labels wrinkle and delaminate in moisture, and no amount of printing changes that.',
        ],
      },
      {
        q: 'Do labels need an overlaminate?',
        a: [
          'If the vial will be handled repeatedly, wiped with alcohol or exposed to oils, yes. Ink on its own abrades. A clear laminate or UV varnish is inexpensive relative to the failure it prevents.',
        ],
      },
      {
        q: 'Can labels carry batch and expiry information?',
        a: [
          'Yes, either as blank printed fields for you to complete or as variable data printed during label production. Variable data avoids a second operation at your facility.',
        ],
      },
      {
        q: 'Do labels make a product compliant?',
        a: [
          'No. A label is a printed component. What your labelling must contain, and whether your product may lawfully be supplied, are matters for you and your regulatory advisers. We do not review label content.',
        ],
      },
      {
        q: 'Can labels be removed cleanly?',
        a: [
          'With a removable adhesive, yes — it peels from glass without residue. It is intended for temporary identification, not for labels that must stay attached for the life of the product.',
        ],
      },
      {
        q: 'Can you match labels to our cartons?',
        a: [
          'Yes, and producing both together is the reliable way to do it. Different substrates reproduce colour differently, so a spot colour reference and a physical sample are both worth having.',
        ],
      },
    ],
    products: ['custom-peptide-vial-labels'],
    related: [
      {
        path: '/artwork-guidelines/',
        title: 'Artwork Guidelines',
        why: 'Barcode and die line setup is where most label files go wrong.',
      },
      {
        path: '/vial-size-packaging/',
        title: 'Vial Size Packaging',
        why: 'The same straight body section sizes both the label and the insert cavity.',
      },
      {
        path: '/compound-specific-packaging/',
        title: 'Compound-Specific Packaging',
        why: 'On small packs the label carries most of the information, not the carton.',
      },
    ],
    cta: {
      heading: 'Send a vial, get a labelled sample',
      body: 'Tell us the application temperature and what the label will contact. We will print a sample, apply it to your vial and send it back for you to test.',
      button: 'Request a label sample',
    },
    seo: {
      title: 'Peptide Vial Labels | Custom Waterproof Vial Labels',
      description:
        'Custom peptide vial labels in waterproof film with cold-temperature adhesives, variable data and barcode-ready layouts for 2ml to 30ml vials.',
    },
  },
];

const categoryBySlug = new Map<string, Category>(categories.map((c) => [c.slug, c]));

export function getCategory(slug: string): Category {
  const category = categoryBySlug.get(slug);
  if (!category) throw new Error(`Unknown category slug: ${slug}`);
  return category;
}
