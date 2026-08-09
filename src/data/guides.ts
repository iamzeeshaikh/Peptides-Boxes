import type { Faq, RelatedLink, Section } from './types';

export interface Guide {
  slug: string;
  path: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  sections: Section[];
  faqs: Faq[];
  related: RelatedLink[];
  cta: { heading: string; body: string; button: string };
  seo: { title: string; description: string };
}

/**
 * Supporting service and resource pages. Each one is a reference document
 * rather than a sales page, and each is written to answer a different
 * question that comes up during a real project.
 */
export const guides: Guide[] = [
  {
    slug: 'custom-peptide-packaging',
    path: '/custom-peptide-packaging/',
    eyebrow: 'Overview',
    h1: 'Custom Peptide Packaging',
    intro: [
      'This page is the map. It explains how a custom packaging project is put together, in the order the decisions actually have to be made, and links to the page that covers each one in depth.',
      'If you are starting from nothing, reading this once will save several rounds of email. If you already know what you want, the specific pages will be more useful.',
    ],
    sections: [
      {
        heading: 'What "custom" actually means here',
        body: [
          'Nothing we make is a stock item. There is no catalogue of box sizes to pick from, because a vial that is a millimetre wider than the one a stock box was designed for is a vial that rattles.',
          'Custom means the die line is drawn for your carton, the cavity is cut from your vial, and the board grade is chosen for what your pack weighs when it is loaded. It also means there is a specification stage before there is a price, which is why enquiries start with questions rather than with a quote.',
        ],
        list: [
          { term: 'Made to order', text: 'Every die line, cavity and tray is produced for the job it belongs to.' },
          { term: 'Specified, not selected', text: 'The structure follows from the contents and the journey, not from a size chart.' },
          { term: 'Fit-tested', text: 'A physical sample with your vial in it, before production is released.' },
          { term: 'Low minimums', text: 'So a first run or a pilot is practical rather than theoretical.' },
        ],
      },
      {
        heading: 'The decisions, in order',
        body: [
          'Packaging decisions interlock, and taking them out of order is the commonest way to lose a week. This is the sequence that works.',
        ],
        list: [
          {
            term: '1. The vial',
            text: 'Body diameter, cap diameter, total height, filled weight. Everything else derives from these — see [packaging by vial size](/vial-size-packaging/).',
          },
          {
            term: '2. The count',
            text: 'How many vials share one box, and whether anything else shares it. This is covered on the [vial kit boxes](/vial-kit-boxes/) hub.',
          },
          {
            term: '3. The journey',
            text: 'Does the box travel on its own or inside an outer case? This single question decides most of the insert specification.',
          },
          {
            term: '4. The structure',
            text: 'Folding, assembled or split. The [peptide box style options](/peptide-box-styles/) hub compares all eight constructions, including where each fails.',
          },
          {
            term: '5. The insert',
            text: 'Paperboard, foam or formed tray, weighed against cost, protection and recyclability on the [peptide box inserts](/peptide-box-inserts/) hub.',
          },
          {
            term: '6. Material and print',
            text: 'Substrate, coating, colour method and finishing — the layer where late savings are easiest to make.',
          },
        ],
      },
      {
        heading: 'What we supply as one job',
        body: [
          'It is usually cheaper and always more consistent to produce the components of a pack together rather than sourcing them separately.',
        ],
        list: [
          { term: 'Primary carton or box', text: 'The unit that holds the vials.' },
          { term: 'Insert', text: 'Die-cut paperboard, foam, partitions or a formed tray.' },
          { term: 'Vial labels', text: 'Produced alongside the carton so colour matches across substrates.' },
          { term: 'Outer case or shipper', text: 'Sized to the loaded pack rather than to a stock dimension.' },
          { term: 'Display units', text: 'Where the product is sold from a counter rather than stored.' },
        ],
        outro: [
          'Producing cartons and labels together matters more than people expect: they are different substrates and reproduce process colour differently, so a shared spot reference is the only way to get them close.',
        ],
      },
      {
        heading: 'What we do not do',
        body: [
          'Being specific about this saves everyone time.',
        ],
        list: [
          { text: 'We do not supply peptides, medications, compounds, vials, closures, diluent, coolant or vial contents of any kind.' },
          { text: 'We do not fill, seal, assemble or store product. Everything we ship is empty.' },
          { text: 'We do not review artwork content for mandatory statements, warnings, claims or regulatory requirements.' },
          { text: 'We do not certify thermal or transit performance, and we do not state cold-chain hold times.' },
          { text: 'We do not provide graphic design. Free design support means die lines, structural advice and preflight.' },
        ],
        outro: [
          'The full statement of scope sits on the [our packaging disclaimer](/packaging-disclaimer/) page.',
        ],
      },
      {
        heading: 'Typical project shapes',
        list: [
          {
            term: 'A first product',
            text: 'One vial size, a single-vial carton, a die-cut insert, matching labels. Low minimum, sample-led, usually four decisions in total.',
          },
          {
            term: 'A range',
            text: 'Two or three vial sizes sharing artwork, colour and finishing but with separate die lines. Worth planning together so a case footprint can be shared.',
          },
          {
            term: 'A kit',
            text: 'Several unlike components in one insert, with position marking and a printed inner lid. The format where getting every component up front matters most.',
          },
          {
            term: 'Trade supply',
            text: 'Plain or one-colour cartons with a reserved over-label zone, and partitioned corrugated cases. Cost per unit dominates.',
          },
          {
            term: 'Direct-to-customer',
            text: 'A printed corrugated mailer with a foam insert, doing the job of both product box and shipper.',
          },
        ],
      },
      {
        heading: 'Where the money goes',
        body: [
          'If the budget is finite, the order below is the one we would recommend, and it is not the order most briefs arrive in.',
        ],
        list: [
          { term: 'Structure', text: 'Weight and squareness register before anything is read. The largest single cost and the hardest to change.' },
          { term: 'Interior', text: 'A fitted cavity and a printed inner surface. Cheaper than most people assume and more noticed.' },
          { term: 'Surface', text: 'Soft-touch or a good uncoated paper does more than any decorative effect.' },
          { term: 'One decorative effect', text: 'Executed properly on one element. Three effects on one panel read as busy.' },
        ],
        outro: [
          'The costs and constraints of each process are set out on the [printing and finishes](/printing-finishes/) page.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where should I start if I have never ordered packaging before?',
        a: [
          'With the vial. Post us three or four from the batch you will actually run, tell us how many go in a box and whether that box ships on its own, and we can propose a full specification from that alone.',
        ],
      },
      {
        q: 'Do I need to know the box dimensions?',
        a: [
          'No, and we would rather you did not guess them. Internal dimensions are derived from the vial plus the insert, and an assumed figure usually turns out to be a few millimetres out in a way that matters.',
        ],
      },
      {
        q: 'Can you produce everything for a pack, or just the box?',
        a: [
          'Everything — carton, insert, labels, outer case and display unit if you need one. Producing them together is more consistent and usually cheaper than sourcing separately.',
        ],
      },
      {
        q: 'How long does a project take?',
        a: [
          'It depends on the structure, whether tooling is needed and how quickly artwork and samples are approved. We give a schedule with the quote rather than a site-wide figure, because a folding carton and a wrapped rigid box are not comparable.',
        ],
      },
      {
        q: 'What if I already have packaging and want it improved?',
        a: [
          'Send us the existing pack and a vial. We can usually tell you what is causing a problem — void space, insert type, board caliper, coating on a label area — and what the cheapest fix is.',
        ],
      },
      {
        q: 'Do you charge for die lines and samples?',
        a: [
          'Die lines and structural advice are part of the job. Sample charges depend on whether tooling has to be made first, and we say so explicitly in the quote rather than after.',
        ],
      },
    ],
    related: [
      { path: '/how-to-order/', title: 'How to Order', why: 'The five stages of a project, and what we need at each one.' },
      { path: '/products/', title: 'All Products', why: 'Every format we make, grouped by the decision it answers.' },
      { path: '/packaging-materials/', title: 'Packaging Materials', why: 'Substrate choice, which is usually settled before structure.' },
      { path: '/request-a-quote/', title: 'Request a Quote', why: 'The form asks the questions this page says matter most.' },
    ],
    cta: {
      heading: 'Start with three answers',
      body: 'The vial, the count, and whether the box ships on its own. Send those and we will come back with a structure, an insert and a price.',
      button: 'Request a specification',
    },
    seo: {
      title: 'Custom Peptide Packaging | How a Project Works',
      description:
        'How a custom peptide packaging project is put together — the decisions in order, what we supply as one job, and where the budget is best spent.',
    },
  },

  {
    slug: 'custom-box-inserts',
    path: '/custom-box-inserts/',
    eyebrow: 'Comparison',
    h1: 'Custom Box Inserts',
    intro: [
      'The insert is the component that actually protects the vial. The box protects the insert, and the shipper protects the box — but the thing holding the glass still is the insert, and it is where most packaging failures originate.',
      'This page compares the three technologies directly on the things that decide between them: what they cost, what they protect against, how fast they load, and what happens to them at end of life.',
    ],
    sections: [
      {
        heading: 'Three technologies at a glance',
        list: [
          {
            term: 'Die-cut paperboard',
            text: 'Holds by geometry — a punched hole with relief tabs, on a folded deck. Cheapest, ships flat, recycles with the carton, does not absorb impact.',
          },
          {
            term: 'EVA foam',
            text: 'Holds by interference — a cavity cut slightly smaller than the vial. Absorbs impact, tolerates repeated removal, costs several times paperboard, is not paper.',
          },
          {
            term: 'Formed tray',
            text: 'Holds by moulded pocket. Identical every time, machine-loadable, needs vial-specific tooling that is fixed cost regardless of quantity.',
          },
        ],
        outro: [
          'A fourth option exists and is often overlooked: moulded pulp, which forms like plastic and recycles like paper. It is opaque, so it cannot be used where the product must be visible through the tray.',
        ],
      },
      {
        heading: 'Cost, honestly',
        body: [
          'Rather than quote figures that would be misleading without a specification, here is how the three behave against each other.',
        ],
        list: [
          {
            term: 'At low volume',
            text: 'Paperboard is cheapest by a wide margin. Tray tooling dominates the unit price on a short run, sometimes overwhelmingly.',
          },
          {
            term: 'At high volume',
            text: 'Tray tooling amortises to almost nothing and trays can undercut foam. Paperboard stays cheapest on material.',
          },
          {
            term: 'Labour',
            text: 'A one-piece foam block or tray is one placement per box. A partition grid has to be assembled, and a twenty-five cell grid takes disproportionately longer than a ten cell one.',
          },
          {
            term: 'Freight',
            text: 'Paperboard ships flat. Foam and formed trays take real volume, which is a recurring cost worth modelling.',
          },
        ],
        outro: [
          'Tooling behaves very differently at low and high volume, and the crossover is worth modelling rather than assuming — the detail sits on the [formed tray and blister page](/peptide-boxes-blister-tray/).',
        ],
      },
      {
        heading: 'Protection compared',
        body: [
          'These are different kinds of protection and it is worth separating them.',
        ],
        list: [
          { term: 'Against vibration', text: 'All three work, provided the fit is right. Vibration damage is a fit problem, not a material problem.' },
          { term: 'Against impact', text: 'Foam by a clear margin. Paperboard locates but transmits; a tray sits between the two.' },
          { term: 'Against glass-on-glass contact', text: 'Any of them, so long as there is a physical wall between cavities rather than just distance.' },
          { term: 'Against repeated removal', text: 'Foam. Paperboard relief tabs widen with each cycle and eventually stop gripping.' },
          { term: 'Against inconsistent presentation', text: 'Formed tray. Every pocket is identical, which is what a window box needs.' },
        ],
      },
      {
        heading: 'Structures we cut in paperboard',
        list: [
          { term: 'Raised platform', text: 'A single blank folded into a deck with punched holes. The default single- and low-count insert.' },
          { term: 'Folded partitions', text: 'Interlocking strips forming a grid of cells, each vial walled on four sides.' },
          { term: 'Twin-wall partitions', text: 'Double-thickness cells for heavier vials, which also stiffen the carton itself.' },
          { term: 'Wrap-around cradle', text: 'A folded shape supporting a vial lying on its side, for flatter packs.' },
          { term: 'Laminated platform', text: 'Two bonded layers where a single sheet would flex.' },
        ],
        outro: [
          'Grain direction matters more on inserts than on cartons: a fold running across the grain cracks, and a fold running with it does not. It is one reason we cut inserts rather than adapting generic ones — the detail is on the [board and material options](/packaging-materials/) page.',
        ],
      },
      {
        heading: 'Cavity shapes we cut in foam',
        list: [
          { term: 'Straight round cavity', text: 'For standard crimp-sealed vials.' },
          { term: 'Stepped cavity', text: 'A wider mouth for the closure and a narrower body section below, giving grip without forcing the cap.' },
          { term: 'Syringe channel', text: 'A long slot with a widened section at the plunger flange.' },
          { term: 'Ampoule cradle', text: 'A curved trough for components with no flat base.' },
          { term: 'Finger relief', text: 'A scallop beside each cavity so vials lift out without tools.' },
          { term: 'Lid pad', text: 'A thin foam layer in the lid removing the last of the vertical movement.' },
        ],
        outro: [
          'Density, cavity depth and how the interference fit is set are covered in full on the [EVA foam insert page](/peptide-boxes-eva-foam-insert/).',
          'Finger relief is the detail most often omitted and most often complained about. An insert the end user cannot unload easily has failed, however well it protects.',
        ],
      },
      {
        heading: 'End of life',
        body: [
          'If recyclability is a requirement, this is the section that decides the specification.',
        ],
        list: [
          { term: 'Paperboard', text: 'Same stream as the carton, provided it is uncoated or aqueous-coated rather than laminated.' },
          { term: 'Moulded pulp', text: 'Also paper. Formed protection without plastic, at the cost of transparency.' },
          { term: 'PET and RPET trays', text: 'Widely accepted in plastic streams, but must be separated from the carton.' },
          { term: 'EVA foam', text: 'Not paper and not widely recycled. It must be removed before the carton goes in a paper stream.' },
        ],
        outro: [
          'We will tell you exactly what a given build means for recycling rather than describing a pack as recyclable in general terms.',
        ],
      },
      {
        heading: 'How to choose in under a minute',
        list: [
          { term: 'Box ships on its own?', text: 'Foam.' },
          { term: 'Vial 10ml or heavier?', text: 'Foam, or twin-wall paperboard if it travels inside a case.' },
          { term: 'Behind a window, or machine-loaded?', text: 'Formed tray.' },
          { term: 'Must recycle in one stream?', text: 'Paperboard or moulded pulp.' },
          { term: 'Opened repeatedly?', text: 'Foam.' },
          { term: 'None of the above?', text: 'Paperboard, and spend the saving on the printing.' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can one insert hold several different components?',
        a: [
          'Yes. A single foam block can carry a round vial cavity, a syringe channel and an ampoule cradle, each cut to its own item. Send us all of the components rather than the main one.',
        ],
      },
      {
        q: 'How do you decide foam density?',
        a: [
          'Against the vial weight and how often the pack is opened, then confirmed on a physical sample. A foam that suits a presentation box opened once would be frustrating on a pack opened weekly.',
        ],
      },
      {
        q: 'Do inserts arrive assembled?',
        a: [
          'Paperboard platforms and partitions arrive flat and are folded during packing. Foam arrives cut, loose or pre-fitted. Formed trays arrive nested.',
        ],
      },
      {
        q: 'Are partitions cheaper than a tray?',
        a: [
          'Cheaper to buy, more expensive to use. The crossover depends on your volume and labour cost, which is why we quote both against your actual quantity rather than recommending one in the abstract.',
        ],
      },
      {
        q: 'Why does my paperboard insert crack when folded?',
        a: [
          'Almost always grain direction. Board folds cleanly along the grain and cracks across it, and it is far worse in very dry conditions. We specify grain when cutting.',
        ],
      },
      {
        q: 'Can inserts be printed?',
        a: [
          'Paperboard inserts, yes — position numbering and short labels cost very little and are the clearest way to tell a user which cavity is which. Foam takes simple marking or a laminated top layer, not detailed artwork.',
        ],
      },
      {
        q: 'Do I need an insert at all?',
        a: [
          'For a glass vial, yes. Without one the vial slides and rotates, which chips glass, scuffs labels and can work a crimp seal loose. Void fill is not a substitute, because it moves too.',
        ],
      },
      {
        q: 'How do you test that an insert works?',
        a: [
          'Load a sample with your actual vials, close it, invert it, shake it, and check for movement marks inside the cavity. If it makes a noise the specification changes. For documented transit performance you would need an accredited laboratory testing your final packed configuration.',
        ],
      },
    ],
    related: [
      { path: '/peptide-boxes-eva-foam-insert/', title: 'Peptide Boxes with EVA Foam Insert', why: 'Interference fit, density and cavity depth in full.' },
      { path: '/peptide-boxes-cardboard-insert/', title: 'Peptide Boxes with Cardboard Insert', why: 'How folded geometry holds a vial without compressing.' },
      { path: '/peptide-boxes-blister-tray/', title: 'Peptide Boxes with Blister or Molded Tray', why: 'Tooling costs and where formed pockets are the only answer.' },
      { path: '/6-vial-kit-boxes/', title: '6-Vial Kit Boxes', why: 'The count where the cavity-versus-tray decision changes the price.' },
    ],
    cta: {
      heading: 'Send a vial, get a cut cavity back',
      body: 'Insert fit cannot be judged from a drawing. Post us a vial and tell us how the pack travels; we will cut a sample, seat it and send it back for you to shake.',
      button: 'Request a fit sample',
    },
    seo: {
      title: 'Custom Box Inserts | Foam, Cardboard & Tray Compared',
      description:
        'Custom box inserts for vial packaging — die-cut paperboard, EVA foam and formed trays compared on cost, protection, loading speed and recyclability.',
    },
  },

  {
    slug: 'printing-finishes',
    path: '/printing-finishes/',
    eyebrow: 'Reference',
    h1: 'Printing and Finishes',
    intro: [
      'Every printing and finishing process we offer, what it does, what it costs relative to the alternatives, and which combinations work together rather than against each other.',
      'The short version, if you only read one line: surface and structure register with people long before decorative effects do, and three effects on one panel read as busy rather than expensive.',
    ],
    sections: [
      {
        heading: 'Printing methods',
        list: [
          {
            term: 'CMYK process',
            text: 'Four inks building full colour. Right for photographic imagery and gradients. Varies between runs, and that variation is most visible on solid backgrounds.',
          },
          {
            term: 'PMS spot colour',
            text: 'A pre-mixed ink laid down solid. The same ink every time, which removes run-to-run variation. Essential for brand colours that appear as large solids or across a range.',
          },
          {
            term: 'One-colour',
            text: 'A single ink, usually on white or kraft board. The most economical option and entirely appropriate for information-led packaging.',
          },
          {
            term: 'Two-colour',
            text: 'A spot brand colour plus black. Covers most clinical and technical layouts at well below process cost.',
          },
          {
            term: 'Inside printing',
            text: 'A second pass on the reverse of the sheet, visible when flaps or lids open. On flip top and two-piece structures it faces the customer throughout use.',
          },
          {
            term: 'Variable data',
            text: 'On labels, each unit can carry its own batch, lot, date or serial number within a single run.',
          },
        ],
        outro: [
          'If you reorder regularly and a brand colour appears as a solid, specify it as a named PMS spot. That single decision prevents the most common complaint we hear about reprints.',
        ],
      },
      {
        heading: 'Coatings and laminates',
        list: [
          {
            term: 'Matte lamination',
            text: 'The sensible default. Reduces glare, resists fingerprints, makes small type easier to read, and provides contrast for spot UV.',
          },
          {
            term: 'Gloss lamination',
            text: 'Higher colour saturation and more impact at distance. Shows handling marks more readily, and can block — stick to whatever is pressed against it — in warm storage.',
          },
          {
            term: 'Soft-touch coating',
            text: 'A velvety surface with slight drag. The most noticeable finish upgrade available, and most effective on rigid board.',
          },
          {
            term: 'Aqueous coating',
            text: 'A light water-based seal. Less protective than laminate film, but it keeps the carton in a standard paper recycling stream.',
          },
          {
            term: 'Uncoated',
            text: 'No coating at all. The most reliable surface for applied labels, and the right choice for a reserved over-label zone.',
          },
        ],
      },
      {
        heading: 'Decorative processes',
        body: [
          'Each of these is a separate operation on separate equipment. Two effects cost more than twice one effect once setup is counted.',
        ],
        list: [
          {
            term: 'Hot foil stamping',
            text: 'A heated die transfers metallic or pigment foil. Strongest on a dark surface. Fine detail is the limitation — thin lines fill in or break up, so we advise on minimum stroke width.',
          },
          {
            term: 'Blind deboss',
            text: 'An impression with no ink or foil. Quiet, tactile and inexpensive relative to the effect. It rarely looks dated.',
          },
          {
            term: 'Combination foil and deboss',
            text: 'Foil struck into a recess in a single pass with one die. The most refined option, and better value than the two effects separately.',
          },
          {
            term: 'Emboss',
            text: 'A raised impression. Needs thickness, so it works on rigid board and disappoints on folding board.',
          },
          {
            term: 'Spot UV',
            text: 'Gloss varnish on selected areas. Best over a matte base and best confined to one element; fine detail fills in at small sizes.',
          },
        ],
        outro: [
          'How these stack against structure and interior finish, and the point at which additional decoration stops adding anything, is set out on the [premium build page](/luxury-peptide-packaging/).',
        ],
      },
      {
        heading: 'Combinations that work',
        list: [
          { term: 'Soft-touch plus blind deboss', text: 'Restrained and tactile, expensive-feeling without being loud.' },
          { term: 'Matte lamination plus spot UV on one element', text: 'Clean contrast that directs the eye precisely.' },
          { term: 'Dark wrap plus hot foil', text: 'Maximum contrast; the most immediately premium combination available.' },
          { term: 'Kraft board plus one-colour print', text: 'Materially honest, and it looks deliberate rather than cheap.' },
        ],
      },
      {
        heading: 'Combinations to avoid',
        list: [
          { term: 'Gloss lamination plus spot UV', text: 'There is no contrast between the two, so the effect is invisible and the cost is not.' },
          { term: 'Three effects on one panel', text: 'Each competes with the others. If everything is emphasised, nothing is.' },
          { term: 'Gloss laminate on a hinge line', text: 'Gloss film is less flexible and can craze into fine white cracks with repeated folding.' },
          { term: 'Deep emboss on folding board', text: 'There is not enough caliper to hold the impression cleanly.' },
          { term: 'Any laminate over an applied-label zone', text: 'Laminate rejects some adhesives. Keep that area matte or uncoated.' },
        ],
      },
      {
        heading: 'Substrate constraints',
        list: [
          { term: 'Rigid board', text: 'Takes every process well, and is the only substrate that holds a deep emboss or deboss properly.' },
          { term: 'SBS paperboard', text: 'Excellent print surface for fine type and gradients; shallow impressions only.' },
          { term: 'Kraft board', text: 'Lower print contrast, so bolder artwork and one- or two-colour work suit it best.' },
          { term: 'E-flute corrugated', text: 'Prints acceptably, but fine reversed type shows flute lines through it and foil sits unevenly.' },
          { term: 'Label films', text: 'Take CMYK, spot colour and variable data; protection comes from an overlaminate or UV varnish.' },
        ],
        outro: [
          'What a substrate can carry is often what settles the finishing decision, which is why material and print are chosen together rather than in sequence — see [board and material options](/packaging-materials/).',
        ],
      },
      {
        heading: 'How to brief a print specification',
        list: [
          { text: 'Name spot colours explicitly with their PMS reference; do not convert them to process.' },
          { text: 'Supply foil, emboss, deboss and spot UV as separate vector layers in 100% black, not as visual effects.' },
          { text: 'State which coating applies where, particularly if part of the panel must accept an applied label.' },
          { text: 'Say whether lid and base, or carton and label, must match — that changes how the job is scheduled.' },
          { text: 'Ask for a physical sample on anything with foil, soft-touch or deboss. They do not proof on screen.' },
        ],
        outro: [
          'File-level requirements, including how layers should be named, are set out on the [artwork guidelines for print files](/artwork-guidelines/) page.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why did my reprint not match the original run?',
        a: [
          'Most often because the colour was specified as a CMYK build rather than a spot. Four inks each varying within tolerance compound into a visible shift, and a solid background shows it clearly.',
        ],
      },
      {
        q: 'Is spot colour worth the extra cost?',
        a: [
          'If a brand colour appears as a large solid and you reorder, yes. If the artwork is photographic with no critical solid, process colour is usually fine and cheaper.',
        ],
      },
      {
        q: 'Which finish do customers notice most?',
        a: [
          'Soft-touch coating, consistently. People register the surface before they read anything, and they comment on it without being able to name it.',
        ],
      },
      {
        q: 'Can you match colour between a carton and a label?',
        a: [
          'Closely, not exactly. They are different substrates with different absorbency and surface. A named spot reference plus a physical comparison at proofing gets you as close as the materials allow.',
        ],
      },
      {
        q: 'Do foil and emboss need separate tooling?',
        a: [
          'Yes, a die for each, which is a one-off cost. A combination foil-and-deboss uses one die for both, which is why it is better value than the two effects done separately.',
        ],
      },
      {
        q: 'Can I have a laminated carton that is still recyclable?',
        a: [
          'A plastic laminate film has to be separated from board for clean paper recycling. An aqueous coating gives lighter protection while keeping the carton single-stream. We will tell you which a given specification is.',
        ],
      },
      {
        q: 'How small can printed text be?',
        a: [
          'It depends on typeface, colour contrast and coating rather than a single figure. Solid dark text on a light ground survives reduction far better than light text reversed out of dark, and we flag anything likely to be a problem at proofing.',
        ],
      },
      {
        q: 'Do you print inside the box?',
        a: [
          'Yes. On flip top and two-piece structures it is one of the better-value additions available, because the inner surface faces the customer whenever the box is open.',
        ],
      },
    ],
    related: [
      { path: '/luxury-peptide-packaging/', title: 'Luxury Peptide Packaging', why: 'How the surface, decoration and interior layers stack, and where to stop.' },
      { path: '/artwork-guidelines/', title: 'Artwork Guidelines', why: 'Separations and layer conventions that make these processes possible.' },
      { path: '/packaging-materials/', title: 'Packaging Materials', why: 'Substrate limits are what constrain the finishing choice.' },
      { path: '/rigid-peptide-boxes/', title: 'Rigid Peptide Boxes', why: 'The only substrate that holds a deep impression properly.' },
    ],
    cta: {
      heading: 'Judge finishes in your hand',
      body: 'Soft-touch, foil brightness and deboss depth do not translate to a screen. Tell us the look you are after and we will send swatches before quoting.',
      button: 'Request finish swatches',
    },
    seo: {
      title: 'Printing and Finishes for Packaging | Peptides Boxes',
      description:
        'Every printing method and finishing process we offer, what each costs relative to the alternatives, and which combinations work together rather than against.',
    },
  },

  {
    slug: 'packaging-materials',
    path: '/packaging-materials/',
    eyebrow: 'Reference',
    h1: 'Packaging Materials',
    intro: [
      'Substrate is one of the first decisions in a packaging project and one of the least discussed, largely because the families are usually presented as a price ladder. They are not — they are different materials good at different things.',
      'This page covers what each one does, where it stops working, and the two properties that cause the most avoidable problems: caliper and grain direction.',
    ],
    sections: [
      {
        heading: 'Folding paperboard',
        body: [
          'A single ply of board, printed flat, die-cut, creased and glued once. It is the substrate behind most cartons on any shelf.',
        ],
        list: [
          { term: 'SBS', text: 'Bleached, clay-coated white board. The best print surface we work with for fine type and gradients.' },
          { term: 'Kraft', text: 'Unbleached brown board. Folds well, but print contrast is limited, so it suits bolder or one-colour artwork.' },
          { term: 'Recycled grades', text: 'Higher recycled content with slightly less consistent folding behaviour and a greyer base.' },
          { term: 'Strengths', text: 'Print quality, cost, flat shipping, fine die-cut detail, fast hand assembly.' },
          { term: 'Limits', text: 'Carrying weight, surviving repeated opening, holding shape once empty, compression in a stack.' },
        ],
      },
      {
        heading: 'Rigid board',
        body: [
          'Greyboard — a thick, dense recycled chipboard — cut flat, cornered, then wrapped in a separately printed sheet. The greyboard gives structure; the wrap gives the surface.',
        ],
        list: [
          { term: 'Typical thickness', text: 'Between 1.5 mm and 3 mm, specified against lid size and content weight.' },
          { term: 'Wrap options', text: 'Printed art paper, uncoated fine paper, textured stock, kraft, or metallised board.' },
          { term: 'Strengths', text: 'Squareness, perceived value, holding shape when empty, deep emboss and deboss, surviving repeated opening.' },
          { term: 'Limits', text: 'Cost, storage and freight volume, edge moisture stability, and it cannot ship flat.' },
        ],
        outro: [
          'The volume cost is the one people underestimate. A pallet of assembled rigid boxes holds a small fraction of what the same pallet holds in flat cartons, and that recurs on every order.',
        ],
      },
      {
        heading: 'Corrugated board',
        body: [
          'A fluted medium between two liners. The flute size sets the character.',
        ],
        list: [
          { term: 'E-flute', text: 'Thin, prints reasonably, and used for retail-facing cases and display units.' },
          { term: 'B-flute', text: 'The general transit workhorse. Good crush resistance for its weight.' },
          { term: 'C-flute', text: 'Thicker flutes, better cushioning, slightly less stacking strength than B for the same weight.' },
          { term: 'BC double-wall', text: 'For heavy loads or cases stacked several high.' },
          { term: 'Limits', text: 'Fine print detail — the flute structure shows through small reversed type — and surface finish.' },
        ],
        outro: [
          'The point at which a printed carton should become a corrugated case is usually the loaded weight. Ten filled 10ml vials is roughly where we stop recommending folding board for a pack that ships on its own; the [peptide shipping boxes](/peptide-shipping-boxes/) page covers the outer specification.',
        ],
      },
      {
        heading: 'Caliper, and why it is not a detail',
        body: [
          'Caliper is board thickness, and it is the property that decides whether a carton feels solid or flimsy at a given size.',
        ],
        list: [
          { term: 'Panel span drives it', text: 'A tall narrow carton has longer unsupported panels than a compact one with the same footprint, so it needs more caliper.' },
          { term: 'Loaded weight drives it', text: 'A carton holding six filled 10ml vials needs more than one holding a single 2ml vial.' },
          { term: 'Stacking drives it', text: 'A case that survives alone can fail three high on a pallet.' },
          { term: 'Over-specifying costs', text: 'Across thousands of units, unnecessary caliper is a substantial and invisible waste.' },
        ],
      },
      {
        heading: 'Grain direction',
        body: [
          'Paperboard has a fibre direction, and it explains a complaint we hear often: cartons that crack at the creases.',
        ],
        list: [
          { term: 'With the grain', text: 'Folds cleanly and stays crisp.' },
          { term: 'Across the grain', text: 'Cracks, and cracks far more readily in dry conditions or cold storage.' },
          { term: 'It matters most on inserts', text: 'Which have more folds per unit area than a carton does.' },
          { term: 'It is set at cutting', text: 'You do not need to specify it — but it is one practical reason to have inserts made rather than adapted from stock.' },
        ],
      },
      {
        heading: 'Insert materials',
        list: [
          { term: 'Closed-cell EVA foam', text: 'Compresses and returns, so it grips by interference and absorbs impact. Not paper.' },
          { term: 'PET and RPET', text: 'Clear, rigid thermoformed trays. Widely recycled, but separately from the carton.' },
          { term: 'PP', text: 'More flexible and heat-tolerant than PET, and less optically clear.' },
          { term: 'Moulded pulp', text: 'Formed paper fibre. Opaque and matte, and it recycles with the box — the format is described on the [formed tray page](/peptide-boxes-blister-tray/).' },
          { term: 'Paperboard', text: 'Die-cut and folded platforms and partitions, in the same material family as the carton.' },
        ],
        outro: [
          'How these compare on cost, protection and loading speed is worked through on the [insert comparison page](/custom-box-inserts/).',
        ],
      },
      {
        heading: 'Environmental characteristics, stated accurately',
        body: [
          'We will describe what a specification contains and what that means. We will not describe a pack as recyclable in general terms when parts of it are not.',
        ],
        list: [
          { term: 'Keeps a pack single-stream', text: 'Aqueous coating instead of laminate; paperboard or moulded pulp insert; open die-cut instead of a film window; no magnets.' },
          { term: 'Breaks single-stream', text: 'Plastic laminate film, film window patches, foam inserts, plastic trays, magnetic closures, foil.' },
          { term: 'Recycled content', text: 'Available in kraft, recycled folding grades, greyboard and RPET.' },
          { term: 'The honest trade-off', text: 'Paper-based builds protect less against impact and moisture. If that matters for your pack, we will say so rather than let the specification through.' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Which board should I use for a single-vial carton?',
        a: [
          'SBS paperboard in almost every case. It folds crisply at small sizes, prints small type cleanly, and the vial weight is well within what it handles.',
        ],
      },
      {
        q: 'When does a carton need to become a corrugated case?',
        a: [
          'When it carries the load itself rather than travelling inside something else, and the weight is meaningful. Around ten filled 10ml vials is where we stop recommending folding board for a pack that ships alone.',
        ],
      },
      {
        q: 'Is rigid board worth the cost?',
        a: [
          'If the box is opened repeatedly, kept by the customer, or is part of what they are buying, yes. If it is opened once and discarded, it is money spent on a moment that lasts seconds.',
        ],
      },
      {
        q: 'Does board strength change in storage?',
        a: [
          'Yes. Paperboard is hygroscopic — it takes up moisture in humid conditions, loses stiffness and compression strength, and friction lids loosen. In very dry conditions it becomes brittle and creases crack more easily.',
        ],
      },
      {
        q: 'What is the most environmentally responsible specification you offer?',
        a: [
          'A kraft or recycled folding carton with an aqueous coating, a folded paperboard or moulded pulp insert, no film window and no foil. It is genuinely single-stream, and it is often cheaper than a laminated carton with foam.',
        ],
      },
      {
        q: 'Can you tell me the exact recycled content?',
        a: [
          'We can tell you the grade specified and what the mill states for it. We will not quote a figure we cannot support, and we will not print a recycled-content claim on packaging unless it reflects the actual specification.',
        ],
      },
      {
        q: 'Why do my cartons feel flimsier than the sample?',
        a: [
          'The usual causes are a caliper change between sample and production, or moisture uptake in storage. Both are worth checking, and both are avoidable if the specification is recorded against the job.',
        ],
      },
      {
        q: 'Do you supply material samples?',
        a: [
          'Yes, and on rigid work we recommend it before anything is quoted. Wrap texture and coating feel do not translate to a screen.',
        ],
      },
    ],
    related: [
      { path: '/peptide-box-styles/', title: 'Peptide Box Styles', why: 'Structure and substrate are chosen together, not one after the other.' },
      { path: '/custom-box-inserts/', title: 'Custom Box Inserts', why: 'Insert materials, including where grain direction decides success.' },
      { path: '/printing-finishes/', title: 'Printing and Finishes', why: 'What a given substrate can and cannot carry.' },
      { path: '/peptide-shipping-boxes/', title: 'Peptide Shipping Boxes', why: 'Flute grade specified against loaded weight and stacking height.' },
    ],
    cta: {
      heading: 'Ask for material samples',
      body: 'Board weight, wrap texture and coating feel are hand decisions. Tell us roughly what you are building and we will send swatches to choose from.',
      button: 'Request material samples',
    },
    seo: {
      title: 'Packaging Materials | Board Grades and Substrates',
      description:
        'Folding paperboard, rigid board and corrugated compared, plus insert materials, caliper, grain direction and accurate recyclability guidance.',
    },
  },

  {
    slug: 'how-to-order',
    path: '/how-to-order/',
    eyebrow: 'Process',
    h1: 'How to Order',
    intro: [
      'Five stages, from first enquiry to delivery. The one people skip is the fourth, and it is the stage that catches problems while they are still cheap to fix.',
      'Nothing here requires a visit. The only physical step is posting us a vial, and that single step removes several rounds of measurement questions.',
    ],
    sections: [
      {
        heading: 'Stage 1 — Tell us about the vial',
        body: [
          'This is where a project either starts cleanly or acquires a problem it will carry to the end.',
        ],
        list: [
          { term: 'What we need', text: 'Body diameter, cap diameter, total height over the cap, and filled weight — or, better, three or four physical vials.' },
          { term: 'Why several', text: 'Glass varies within a batch. A cavity tuned to one sample can be too tight for the next.' },
          { term: 'Anything else in the box', text: 'A syringe, ampoule, leaflet, card or desiccant sachet. Each needs its own cavity profile.' },
          { term: 'Empty vials only', text: 'We are not equipped or licensed to receive filled vials, medications or any regulated material.' },
        ],
        outro: [
          'If you have never measured a vial for packaging, the method in our guide to [measuring a vial](/blog/how-to-measure-a-vial-for-custom-packaging/) takes about five minutes and avoids the mistake almost everyone makes.',
        ],
      },
      {
        heading: 'Stage 2 — Specification and quote',
        body: [
          'We propose a build rather than asking you to choose from a list, because the right structure follows from the contents and the journey.',
        ],
        list: [
          { term: 'What you receive', text: 'A proposed structure, insert, material and finishing, priced against your quantity.' },
          { term: 'Usually two options', text: 'We quote alternatives — a folding carton against a two-piece build, or a grid layout against a single row — so the cost difference is visible.' },
          { term: 'Freight is included in the comparison', text: 'A long box costs more to ship than a square one holding the same vials, and that difference is often larger than the box cost difference.' },
          { term: 'Tooling stated separately', text: 'Where a formed tray, a foil die or an emboss die is needed, that one-off cost is shown rather than buried.' },
        ],
      },
      {
        heading: 'Stage 3 — Die line and artwork',
        body: [
          'A die line is a flat template showing every panel, fold, glue area and bleed edge for your specific box.',
        ],
        list: [
          { term: 'We issue the die line', text: 'Drawn for your carton, at 100%. Your designer works onto it.' },
          { term: 'Do not redraw or scale it', text: 'Panels will not align with the cutting tool, and that is the most common reason a file has to go back.' },
          { term: 'Preflight', text: 'We check bleed, resolution, colour space, fold clearance, registration risk, barcode sizing and separations.' },
          { term: 'Digital proof', text: 'For colour and layout sign-off before anything is made.' },
        ],
        outro: [
          'What we do not check is content. Accuracy, claims, mandatory statements and regulatory requirements are yours to review. The file requirements are on the [artwork guidelines for print files](/artwork-guidelines/) page.',
        ],
      },
      {
        heading: 'Stage 4 — Physical sample',
        body: [
          'This is the stage worth insisting on, and the one that gets skipped when a deadline is tight.',
        ],
        list: [
          { term: 'What it proves', text: 'That your actual vial seats in the actual cavity, and that the box closes without pressing on the closure.' },
          { term: 'What a screen cannot show', text: 'Soft-touch texture, foil brightness, deboss depth, board weight, lid friction, or whether a loaded box rattles.' },
          { term: 'How to test it', text: 'Load it, close it, invert it, shake it. If it makes a noise, tell us and the specification changes.' },
          { term: 'For kits', text: 'Load it, then remove three vials and look at it half-used. That is the state it will spend most of its life in.' },
        ],
      },
      {
        heading: 'Stage 5 — Production and delivery',
        list: [
          { term: 'Quality checks', text: 'Colour against the approved proof or spot reference, cut and crease against the die line, insert fit with a real vial, glue seam strength, and counts at packing.' },
          { term: 'How components arrive', text: 'Folding cartons, partitions and folded trays flat and banded. Foam cut, loose or pre-fitted. Formed trays nested. Rigid boxes assembled and interleaved.' },
          { term: 'A retained sample', text: 'We keep an approved reference against the job so a reorder reproduces it rather than approximating it.' },
          { term: 'Delivery', text: 'To business and residential addresses across the United States. Transit time depends on the carrier and is not something we guarantee.' },
        ],
      },
      {
        heading: 'Reordering',
        body: [
          'Repeat runs are considerably simpler, provided nothing has changed.',
        ],
        list: [
          { text: 'Quote the previous job reference and confirm the quantity.' },
          { text: 'Tell us immediately if the vial, the closure or any component has changed — even a supplier change with the same nominal size.' },
          { text: 'Colour is matched against the retained sample rather than against a fresh proof.' },
          { text: 'If artwork has changed, a new proof is issued; if only the quantity has changed, it usually goes straight to production.' },
        ],
      },
      {
        heading: 'What can go wrong, and when it is cheap to fix',
        body: [
          'Roughly speaking, the cost of fixing a packaging problem multiplies at each stage.',
        ],
        list: [
          { term: 'At specification', text: 'Almost free. Changing a layout, a structure or an insert type costs a conversation.' },
          { term: 'At die line', text: 'Cheap. A revised die line is quick, provided artwork has not been built on the old one.' },
          { term: 'At sample', text: 'Moderate. Tooling may need adjusting, but nothing has been printed.' },
          { term: 'At production', text: 'Expensive. Board, plates and press time have been committed.' },
          { term: 'After delivery', text: 'Most expensive of all, and it is the only stage where the problem is also your customer\'s problem.' },
        ],
        outro: [
          'That is the argument for spending an extra day at stage one. The mistakes we see most often are catalogued in our note on [common ordering mistakes](/blog/common-mistakes-ordering-custom-vial-boxes/).',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does the whole process take?',
        a: [
          'It depends on the structure, whether tooling is required, and how quickly artwork and samples are approved. We give a schedule with the quote rather than publishing a single figure, because a folding carton and a wrapped rigid box are not comparable.',
        ],
      },
      {
        q: 'Do I have to send a physical vial?',
        a: [
          'Not strictly — calliper measurements work if they include body diameter, cap diameter and total height over the cap. But a sample removes the ambiguity around shoulder profile and closure overhang, and it usually saves a revision.',
        ],
      },
      {
        q: 'Can I skip the sample stage?',
        a: [
          'You can, and we would rather you did not on anything with a fitted insert or a premium finish. It is the only stage that tells you whether the vial actually stays put.',
        ],
      },
      {
        q: 'What if the sample is not right?',
        a: [
          'We adjust the specification and make another. That is what the stage is for. Changes at sample stage are inexpensive; the same change after printing is not.',
        ],
      },
      {
        q: 'Do you need artwork before you can quote?',
        a: [
          'No. A quote is based on structure, materials, finishing and quantity. Artwork comes after the specification is agreed and the die line has been issued.',
        ],
      },
      {
        q: 'What are the payment terms?',
        a: [
          'Terms are set out on the quote, since they depend on the job and whether tooling is involved. Our [terms and conditions](/terms-and-conditions/) page covers the general basis.',
        ],
      },
      {
        q: 'Can I change the quantity after ordering?',
        a: [
          'Before production begins, usually — though it changes the unit price, because setup costs are spread over the run. Once printing has started, no.',
        ],
      },
      {
        q: 'Do you keep the die line for future orders?',
        a: [
          'Yes, along with the approved proof and a retained physical sample. Reorders reference those rather than starting again.',
        ],
      },
    ],
    related: [
      { path: '/request-a-quote/', title: 'Request a Quote', why: 'Stage one, in a form that asks the right questions.' },
      { path: '/artwork-guidelines/', title: 'Artwork Guidelines', why: 'Stage three in full, including file requirements.' },
      { path: '/custom-peptide-packaging/', title: 'Custom Peptide Packaging', why: 'The decisions behind the process, in the order they arise.' },
      { path: '/refund-revision-policy/', title: 'Refund and Revision Policy', why: 'What happens when a delivered order is not right.' },
    ],
    cta: {
      heading: 'Stage one takes five minutes',
      body: 'Vial dimensions, count per box, approximate quantity, and whether the pack ships on its own. Send those four things and the rest follows.',
      button: 'Start a quote',
    },
    seo: {
      title: 'How to Order Custom Packaging | Peptides Boxes',
      description:
        'The five stages of a custom packaging project — vial details, specification and quote, die line and artwork, physical sample, production and delivery.',
    },
  },

  {
    slug: 'artwork-guidelines',
    path: '/artwork-guidelines/',
    eyebrow: 'Reference',
    h1: 'Artwork Guidelines',
    intro: [
      'A packaging file is not a flat graphic. It is a plan for something that will be cut, creased, folded and glued, and the constraints that come with that are not obvious if you have only designed for screen or for flat print.',
      'Follow what is here and your file will pass preflight first time. Almost everything that goes back to a designer goes back for one of the reasons below.',
    ],
    sections: [
      {
        heading: 'Work on our die line',
        body: [
          'The die line shows every panel, fold, glue area and bleed edge for your specific structure. Three rules cover most of it.',
        ],
        list: [
          { term: 'Use the file we supply', text: 'Not a redrawn version, and not one from a previous job with similar dimensions.' },
          { term: 'Work at 100%', text: 'Never scale it, even proportionally. A scaled die line will not align with the cutting tool.' },
          { term: 'Keep it on its own layer', text: 'Clearly named and set to not print.' },
          { term: 'One component per file', text: 'A lid and a base are separate die lines. So are a carton and its insert.' },
        ],
      },
      {
        heading: 'Bleed, trim and safety',
        list: [
          { term: 'Bleed', text: 'Extend background colour and images at least 3 mm past every trim edge, including into flaps.' },
          { term: 'Safety margin', text: 'Keep critical content at least 4 mm inside the trim.' },
          { term: 'Fold clearance', text: 'Keep text and barcodes 3–4 mm clear of every crease. Ink crazes at a fold, and a logo straddling one will crack.' },
          { term: 'Glue seam', text: 'It overlaps the rear panel by a few millimetres and sits slightly proud. Artwork there is partly obscured.' },
        ],
      },
      {
        heading: 'Colour',
        list: [
          { term: 'Build in CMYK', text: 'Files supplied in RGB are converted automatically, and the conversion rarely matches what was on screen.' },
          { term: 'Name spot colours', text: 'Use the PMS reference and do not convert to process. A colour intended as a spot must be a spot in the file.' },
          { term: 'Rich black for large solids', text: 'Black with supporting cyan, magenta and yellow, for areas larger than a few square centimetres.' },
          { term: '100% K for small text', text: 'Rich black on small type causes registration fringing.' },
          { term: 'Matched components', text: 'If a lid and base, or a carton and label, must match, specify the colour as a spot — they are printed separately.' },
        ],
      },
      {
        heading: 'Separations for finishing',
        body: [
          'Foil, emboss, deboss and spot UV are separate operations that need their own tooling. A mock-up showing gold text is not something a foil die can be made from.',
        ],
        list: [
          { term: 'Supply as vector', text: 'Not raster, and not as a layer effect.' },
          { term: 'Draw in 100% black', text: 'The shape of the area to be treated, nothing else.' },
          { term: 'Name the layer for what it is', text: '"Foil", "Deboss", "SpotUV" — not "Layer 4".' },
          { term: 'Set to overprint', text: 'So the separation does not knock out the artwork beneath it.' },
          { term: 'Mind minimum stroke widths', text: 'Very fine foil lines fill in or break up. We will advise against your specific artwork.' },
        ],
        outro: [
          'What each of these separations is actually used to produce, and which pair well together, is covered on the [printing and finishing reference](/printing-finishes/).',
        ],
      },
      {
        heading: 'Windows',
        list: [
          { term: 'Mark as a die layer', text: 'Not as a white shape in the artwork.' },
          { term: 'Leave a printed border', text: 'At least 3 mm around the opening, so the film glue line is hidden and registration variation is absorbed.' },
          { term: 'Keep small type away from the cut', text: 'Registration tolerance makes tight spacing look uneven even when it is within specification.' },
          { term: 'Check what is behind it', text: 'The opposite inner panel will be visible through the opening.' },
        ],
        outro: [
          'Window placement also has structural consequences — the [window peptide boxes](/window-peptide-boxes/) page explains why openings should stay clear of corners.',
        ],
      },
      {
        heading: 'Labels',
        list: [
          { term: 'Work at 100% on the label die line', text: 'Label sizing is derived from the straight body section of the vial, not its total height.' },
          { term: 'Keep content 2 mm inside the edge', text: 'More on a wrap-around, where the overlap covers part of the design.' },
          { term: 'Bleed 2 mm on every edge', text: 'Die-cutting tolerance on a small label is immediately visible if you do not.' },
          { term: 'Supply barcodes as vector', text: 'Not as a placed image, and never below the minimum magnification for the symbology.' },
          { term: 'Mark any thermal transfer zone', text: 'As a separate layer, so it is left free of laminate for inline printing.' },
        ],
      },
      {
        heading: 'Small-format traps',
        body: [
          'A 2ml or 3ml carton gives you very little surface, and most general design advice stops working at that scale.',
        ],
        list: [
          { text: 'Avoid reversing small text out of dark panels — solid dark text on a light ground survives reduction far better.' },
          { text: 'Avoid hairline rules and very light typeface weights; both break up.' },
          { text: 'Check barcode magnification and keep the quiet zone either side clear.' },
          { text: 'Plan the applied-label zone if a pharmacy or distributor labels the pack downstream, and keep it matte or uncoated.' },
          { text: 'Remember that a long, narrow front panel needs a vertical lock-up rather than a horizontal one.' },
        ],
      },
      {
        heading: 'Supplying the file',
        list: [
          { term: 'Format', text: 'Print-ready PDF, one file per component, one die line per page.' },
          { term: 'Fonts', text: 'Outlined, or embedded with full licensing.' },
          { term: 'Images', text: 'Linked at 300 dpi at final size. Not scaled up from a lower resolution.' },
          { term: 'Layers', text: 'Die line present and non-printing; separations named for what they are.' },
          { term: 'Delivery', text: 'By email for anything under 10 MB, or through a file transfer link for larger sets.' },
        ],
        outro: [
          'Artwork is stage three of five; if you are not sure what has to happen before or after it, the [our ordering process](/how-to-order/) sets it out.',
        ],
      },
      {
        heading: 'What we check — and what we do not',
        body: [
          'This distinction matters, so it is stated plainly rather than buried.',
        ],
        list: [
          { term: 'We check', text: 'Bleed, resolution, colour space, fold clearance, print-to-die registration risk, barcode sizing, minimum stroke widths and whether separations are usable.' },
          { term: 'We do not check', text: 'Whether copy is accurate, whether claims are supportable, or whether mandatory statements, warnings, symbols or identifiers required for your product and market are present.' },
          { term: 'Where that leaves you', text: 'Content review is your responsibility and should be carried out by someone qualified for your market. Approving a proof confirms the artwork, not its compliance.' },
          { term: 'What we will decline', text: 'Work we consider misleading — for example packaging implying a regulatory approval that has not been granted.' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I start designing before the structure is finalised?',
        a: [
          'You can, but expect the layout to change. Carton proportions are set by the vial and the count, not by the design, and artwork built to a rectangle that turns out not to match has to be redrawn.',
        ],
      },
      {
        q: 'What happens if I redraw the die line?',
        a: [
          'Panels will not align with the cutting tool. The error frequently only becomes visible on a physical sample, which is the expensive place to discover it.',
        ],
      },
      {
        q: 'Do you provide graphic design?',
        a: [
          'No. We provide die lines, structural advice and preflight at no charge, which is what "free design support" means here. The visual design comes from you or your designer.',
        ],
      },
      {
        q: 'Why do my colours look different on the proof?',
        a: [
          'Screens emit light and print reflects it, so an exact match is not achievable. What matters is that brand-critical solids are specified as spot colours, which removes most variation between runs and substrates.',
        ],
      },
      {
        q: 'How many rounds of revision are included?',
        a: [
          'We work through revisions until the file is production-ready. Where a change requires new tooling — a different die line, a new foil block — that is a separate cost and we say so before proceeding.',
        ],
      },
      {
        q: 'Can you fix low-resolution images for me?',
        a: [
          'We can flag them, but we cannot add detail that is not in the file. An image scaled up from 150 dpi will print soft, and the only real fix is a higher-resolution original.',
        ],
      },
      {
        q: 'Do you check my barcode will scan?',
        a: [
          'We check the size, contrast and quiet zone against the symbology and flag anything likely to fail. Verifying that the code is correct, registered to you and appropriate for your market is your responsibility.',
        ],
      },
      {
        q: 'What file formats can you not accept?',
        a: [
          'Flattened images with no vector data, files with the die line drawn as artwork rather than a separate layer, and design files with foil or emboss shown as visual effects rather than supplied as separations.',
        ],
      },
    ],
    related: [
      { path: '/printing-finishes/', title: 'Printing and Finishes', why: 'What each separation is used to produce, and the constraints of each process.' },
      { path: '/custom-peptide-vial-labels/', title: 'Custom Peptide Vial Labels', why: 'Label files have their own die line and barcode constraints.' },
      { path: '/how-to-order/', title: 'How to Order', why: 'Where artwork sits in the sequence, and why the die line comes first.' },
      { path: '/window-peptide-boxes/', title: 'Window Peptide Boxes', why: 'Windows are where packaging files go wrong most often.' },
    ],
    cta: {
      heading: 'Get the die line before you brief a designer',
      body: 'It costs nothing, it takes the guesswork out of panel proportions, and it is the single most effective way to avoid a week of rework.',
      button: 'Request a die line',
    },
    seo: {
      title: 'Artwork Guidelines | Packaging File Requirements',
      description:
        'How to prepare a packaging file that passes preflight — die lines, bleed, colour, separations, windows, labels and small-format constraints.',
    },
  },
];

const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]));

export function getGuide(slug: string): Guide {
  const guide = guideBySlug.get(slug);
  if (!guide) throw new Error(`Unknown guide slug: ${slug}`);
  return guide;
}
