/* ─────────────────────────────────────────────────────────────
   Vincent's Gates & Fencing — ALL site content lives here.
   Edit text, then push to GitHub: Vercel rebuilds every page.
   ───────────────────────────────────────────────────────────── */

export const site = {
  name: "Vincent’s Gates & Fencing",
  url: "https://vincent-xi-sand.vercel.app", // change to your .co.za domain when you connect one
  phone: "079 363 3994",
  phoneIntl: "+27793633994",
  whatsapp: "27793633994",
  email: "",
  owner: "Vincent",
  street: "31 Proses Street",
  town: "Vredenburg",
  postcode: "7380",
  region: "Western Cape",
  // Opening hours, e.g. ["Mo-Fr 07:30-17:00", "Sa 08:00-12:00"]. Shown on the site and given to Google.
  hours: [],
  facebook: "",
  instagram: "",
  slogan: "Built strong. Built local.",
};

/* Towns we serve. `blurb` is shown on the Areas page. */
export const towns = [
  { slug: "vredenburg", name: "Vredenburg", blurb: "Home of our workshop on Proses Street, so jobs in town are measured and fitted quickly." },
  { slug: "saldanha", name: "Saldanha", blurb: "Homes, complexes and businesses around the bay, where salt air makes the right finish matter most." },
  { slug: "langebaan", name: "Langebaan", blurb: "Gates, fencing, pool railings and balustrades for houses and estates along the lagoon." },
  { slug: "st-helena-bay", name: "St Helena Bay", blurb: "Sea-facing properties where galvanised steel earns its keep." },
  { slug: "paternoster", name: "Paternoster", blurb: "Gates and fencing that suit whitewashed West Coast houses and stand up to the wind." },
  { slug: "jacobsbaai", name: "Jacobsbaai", blurb: "Holiday and family homes that need secure gates and low-maintenance coastal finishes." },
  { slug: "hopefield", name: "Hopefield", blurb: "Homes, smallholdings and farm entrances inland from the coast." },
  { slug: "velddrif", name: "Velddrif and Laaiplek", blurb: "Riverside and waterfront homes, including railings along canals and decks." },
];

/* Photos in /assets/work/<file>.jpg (and <file>-sm.jpg thumbnails). */
export const work = [
  { f: "charcoal-slatted-gate", c: "Gates", t: "Charcoal slatted sliding gate with matching pedestrian gate", z: "big" },
  { f: "staircase-balustrade", c: "Balustrades & stairs", t: "Staircase balustrade with rectangular feature bars" },
  { f: "waterfront-railing", c: "Railings", t: "Railing along a waterfront pool deck" },
  { f: "landing-balustrade", c: "Balustrades & stairs", t: "Landing balustrade with square posts and caps", z: "tall" },
  { f: "modern-bar-sliding-gate", c: "Gates", t: "Vertical-bar sliding gate with matching fence panel" },
  { f: "decorative-sliding-gate", c: "Gates", t: "Sliding gate with decorative scrollwork and spear tops" },
  { f: "galvanised-palisade-wall", c: "Fencing", t: "Galvanised palisade panels on a boundary wall" },
  { f: "mesh-fencing-security-gates", c: "Fencing", t: "Mesh fencing with double security gates for ground-floor units", z: "big" },
  { f: "loft-balustrade", c: "Balustrades & stairs", t: "Loft balustrade with horizontal bars and a timber cap", z: "tall" },
  { f: "white-sliding-gate", c: "Gates", t: "White sliding gate with bar infill" },
  { f: "blue-slatted-fence", c: "Fencing", t: "Slatted fence panels between wall piers" },
  { f: "staircase-timber-handrail", c: "Balustrades & stairs", t: "Steel staircase with timber treads and handrail" },
  { f: "galvanised-sliding-gate", c: "Gates", t: "Galvanised sliding gate between brick piers" },
  { f: "timber-clad-gate-spikes", c: "Gates", t: "Galvanised sliding gate clad in timber, with spikes on top", z: "tall" },
  { f: "outdoor-stair-railing", c: "Railings", t: "Outdoor stair railing and terrace balustrade" },
  { f: "charcoal-wall-fencing", c: "Fencing", t: "Charcoal bar fencing along a boundary wall" },
  { f: "waterfront-railing-steps", c: "Railings", t: "Railing with a stair section down to the water", z: "wide" },
  { f: "mesh-fencing-gates-2", c: "Fencing", t: "Mesh fencing and security gates along a walkway" },
];

/* Service pages. Each becomes /<slug>.
   title = browser/Google title, h1 = main heading, kw = phrases people search for. */
export const services = [
  {
    slug: "sliding-gates", short: "Sliding and swing gates", cat: "Gates",
    img: "modern-bar-sliding-gate",
    photos: ["charcoal-slatted-gate", "modern-bar-sliding-gate", "decorative-sliding-gate", "white-sliding-gate", "galvanised-sliding-gate", "timber-clad-gate-spikes"],
    title: "Sliding & Swing Gates | Vredenburg, Saldanha, Langebaan",
    h1: "Sliding gates and swing gates, made to measure on the West Coast",
    desc: "Steel sliding gates and swing gates made in our Vredenburg workshop and installed across Saldanha Bay, Langebaan and the West Coast. Galvanised for sea air, ready for a gate motor.",
    card: "Sliding gates for driveways, and swing gates where there’s room to open. Plain bars, palisade, slats or decorative scrollwork.",
    intro: "A driveway gate is the part of your property people use every day, so it has to run smoothly, lock properly and survive the salt wind. Every gate we build is measured on site, made in our workshop in Vredenburg and installed by Vincent himself.",
    offer: [
      ["Sliding driveway gates", "Run along the inside of the wall on a ground track. No swing space needed and the wind can’t push them around."],
      ["Swing gates", "Single or double leaf, for driveways, farm entrances and spots without room for a sliding gate to run back."],
      ["Pedestrian gates", "Matching walk-through gates so you don’t have to open the driveway gate for visitors."],
      ["Infill to suit the house", "Vertical bars, palisade, horizontal slats, timber cladding or decorative scrollwork with spear tops."],
      ["Ready for a motor", "Built with the gear rack and mounting in mind, or supplied with the motor fitted and set up."],
    ],
    price: ["Width and height of the opening", "Type of infill (bars, palisade, slats, decorative)", "Finish: galvanised, painted, or both", "Whether a motor, track or new posts are needed", "Ground slope and the state of the driveway"],
    know: [
      "A sliding gate needs clear wall space beside the opening, roughly as long as the opening itself, for the gate to slide into.",
      "A sloping driveway usually suits a sliding gate better than a swing gate, which can scrape the ground as it opens.",
      "Near the sea, hot-dip galvanising under the paint is what stops rust starting at the welds.",
    ],
    faq: [
      ["How much does a sliding gate cost?", "It depends mainly on the width, the infill and the finish. Send a photo of the opening and a rough width on WhatsApp and Vincent will give you an idea, then come out to measure for an exact price."],
      ["Can you make a gate to match my existing fence?", "Yes. Send photos of the fence and Vincent will match the bar spacing, profile and colour as closely as possible."],
      ["Do you install gate motors as well?", "Yes. We can build the gate ready for a motor or supply and fit one, so the whole job is done by one person."],
    ],
    kw: ["sliding gates Vredenburg", "steel gates Saldanha", "driveway gates Langebaan", "swing gates West Coast", "galvanised gates"],
  },
  {
    slug: "palisade-fencing", short: "Palisade fencing", cat: "Fencing",
    img: "galvanised-palisade-wall",
    photos: ["galvanised-palisade-wall", "charcoal-wall-fencing", "modern-bar-sliding-gate"],
    title: "Palisade Fencing in Vredenburg, Saldanha & the West Coast",
    h1: "Palisade fencing for homes, yards and businesses",
    desc: "Galvanised and painted steel palisade fencing, freestanding or on top of boundary walls, with matching gates. Made in Vredenburg, installed across Saldanha Bay and the West Coast.",
    card: "Tough steel pales with spear tops. Secure, see-through, and the classic look for homes, yards and industrial sites.",
    intro: "Palisade is the strong, see-through steel fence South Africans know. It keeps people out without blocking the view or the breeze, and with the right finish it lasts for years on the coast.",
    offer: [
      ["Palisade on top of walls", "Panels fixed between piers or along the top of a boundary wall, a popular upgrade on West Coast homes."],
      ["Freestanding palisade", "Full-height fencing on posts for yards, plots, businesses and industrial sites."],
      ["Matching gates", "Sliding, swing and pedestrian gates in the same pale and colour."],
      ["Galvanised or painted", "Bare galvanised for maximum life, or galvanised and painted to match your house."],
    ],
    price: ["Total length of fence", "Height and pale profile", "On a wall or freestanding with posts", "Finish: galvanised, painted, or both", "Number and type of gates"],
    know: [
      "Measure the length of each wall section and the height you want: that’s enough for a first price.",
      "Palisade mounted on a wall gets you height and security without having to build the wall higher.",
    ],
    faq: [
      ["Palisade or ClearVu, which is better?", "Palisade is strong, cheaper and easy to see through. ClearVu-style mesh is harder to climb or cut and looks more modern, but usually costs more. Vincent can price both for your site."],
      ["Can palisade go on top of my existing wall?", "Usually, yes, as long as the wall is solid. Send a photo of the wall and the length of each section."],
      ["Does galvanised palisade rust?", "Hot-dip galvanised steel resists rust far better than painted steel, which is why we recommend it close to the sea."],
    ],
    kw: ["palisade fencing Vredenburg", "palisade fencing Saldanha", "palisade fence West Coast", "steel fencing Langebaan"],
  },
  {
    slug: "clearvu-fencing", short: "Mesh and ClearVu fencing", cat: "Fencing",
    img: "mesh-fencing-security-gates",
    photos: ["mesh-fencing-security-gates", "mesh-fencing-gates-2"],
    title: "ClearVu & Mesh Security Fencing | Saldanha Bay, West Coast",
    h1: "ClearVu and mesh security fencing with heavy-duty gates",
    desc: "High-security ClearVu and welded mesh fencing with heavy-duty security gates for homes, complexes, schools and businesses in Vredenburg, Saldanha, Langebaan and the West Coast.",
    card: "High-security mesh that’s hard to climb or cut, with heavy-duty gates for homes, complexes and businesses.",
    intro: "Mesh security fencing has openings too small for fingers or tools, so it’s hard to climb and hard to cut, while you can still see straight through it. It’s the choice for complexes, businesses and homes that want serious security without a prison look.",
    offer: [
      ["ClearVu and mesh panels", "Supplied and installed on posts, or between existing piers and walls."],
      ["Security gates", "Single and double heavy-duty gates with lock boxes, built in our workshop to suit the fence."],
      ["Complexes and businesses", "Ground-floor unit enclosures, walkways and perimeter fencing."],
    ],
    price: ["Length and height of the fence", "Number of gates and lock types", "Ground conditions and post fixing", "Finish and colour"],
    know: [
      "Mesh fencing works well where you want security but still need to see the street or let the light through.",
    ],
    faq: [
      ["Is ClearVu more expensive than palisade?", "Usually, yes, because the mesh and fittings cost more. In return it’s much harder to climb or cut through."],
      ["Can you add a gate to existing mesh fencing?", "Yes. Send a photo and the width you need and Vincent will build a matching security gate."],
    ],
    kw: ["ClearVu fencing West Coast", "mesh fencing Saldanha", "security fencing Vredenburg", "ClearVu Langebaan"],
  },
  {
    slug: "slatted-fencing", short: "Slatted gates and fencing", cat: "Fencing",
    img: "blue-slatted-fence",
    photos: ["charcoal-slatted-gate", "blue-slatted-fence", "timber-clad-gate-spikes"],
    title: "Slatted Gates & Privacy Fencing | Vredenburg & Saldanha",
    h1: "Slatted gates and privacy fencing in steel frames",
    desc: "Modern slatted gates and privacy fence panels: steel frames with timber or wood-look composite slats. Made to measure in Vredenburg for homes across Saldanha Bay and the West Coast.",
    card: "Steel frames with horizontal slats for privacy and a clean, modern look, in timber or wood-look composite.",
    intro: "Slatted gates and fence panels give you privacy and a clean, modern look. We weld a strong steel frame in our workshop and fit the slats to it, so the gate stays straight and secure for years.",
    offer: [
      ["Slatted sliding gates", "Driveway gates with horizontal slats, often with a matching pedestrian gate."],
      ["Privacy fence panels", "Between wall piers or on top of low walls, in the slat colour you choose."],
      ["Timber-clad gates", "Galvanised frames clad in timber, with optional spikes along the top."],
    ],
    price: ["Size of the gate or length of fence", "Slat material: timber or composite", "Frame finish and colour", "Gate motor and pedestrian gate"],
    know: [
      "Composite slats need less upkeep than timber in the sun and salt air; timber looks warmer but needs sealing from time to time.",
    ],
    faq: [
      ["Are slatted gates secure?", "Yes. The strength is in the welded steel frame. The slats are fixed to it, and spikes can be added along the top."],
      ["Can you match slats to my house colour?", "Composite slats come in a range of colours, and the steel frame can be painted to match."],
    ],
    kw: ["slatted gates Vredenburg", "privacy fencing Langebaan", "composite fencing West Coast", "modern gates Saldanha"],
  },
  {
    slug: "balustrades-staircases", short: "Staircases and balustrades", cat: "Balustrades & stairs",
    img: "staircase-timber-handrail",
    photos: ["staircase-balustrade", "landing-balustrade", "loft-balustrade", "staircase-timber-handrail"],
    title: "Steel Balustrades & Staircases | Vredenburg & Langebaan",
    h1: "Steel balustrades and staircases, made to measure",
    desc: "Custom steel balustrades, stair railings and steel staircases with steel or timber handrails, for new builds and renovations in Vredenburg, Langebaan, Saldanha and the West Coast.",
    card: "Steel stair frames and balustrades for inside the house, from simple bars to feature designs, with steel or timber handrails.",
    intro: "A staircase balustrade is safety equipment and a feature of the house at the same time. We design and weld balustrades, landing and loft railings and steel stair frames to fit your space exactly, in plain bars or feature patterns.",
    offer: [
      ["Staircase balustrades", "Vertical bars, horizontal bars or feature designs such as rectangular inserts."],
      ["Landing and loft railings", "Matching balustrades along landings, voids and mezzanine floors."],
      ["Steel stair frames", "Steel stringers with timber treads for a light, open staircase."],
      ["Steel or timber handrails", "Square steel caps, or timber handrails and caps for a warmer feel."],
    ],
    price: ["Length of balustrade and number of corners", "Design: plain bars or feature inserts", "Steel or timber handrail", "Whether it’s a balustrade only or a full stair frame"],
    know: [
      "Balustrades for homes need to be high enough and have gaps small enough that a child can’t slip through. Vincent builds to suit, and your architect or builder can confirm the rules for your plans.",
      "Builders and architects are welcome to send drawings for pricing.",
    ],
    faq: [
      ["Do you make staircases or only the balustrade?", "Both. We make balustrades for existing stairs and steel stair frames with timber treads."],
      ["Can you work from my architect’s drawings?", "Yes. Send the drawings and Vincent will price from them, then confirm measurements on site."],
      ["Do you do outdoor balustrades too?", "Yes, for terraces, balconies and outside steps, with a finish suited to the weather."],
    ],
    kw: ["steel balustrades Vredenburg", "balustrades Langebaan", "steel staircase West Coast", "stair railings Saldanha"],
  },
  {
    slug: "railings", short: "Pool, deck and balcony railings", cat: "Railings",
    img: "waterfront-railing",
    photos: ["waterfront-railing", "waterfront-railing-steps", "outdoor-stair-railing"],
    title: "Pool, Balcony & Deck Railings | Langebaan & Saldanha Bay",
    h1: "Pool, balcony, deck and step railings",
    desc: "Steel railings for pools, balconies, decks, waterfronts and outside steps, finished for sea air. Made in Vredenburg and installed in Langebaan, Saldanha, Velddrif and across the West Coast.",
    card: "Pool, deck, balcony and step railings that keep people safe without blocking the view.",
    intro: "Good railings keep children and guests safe around pools, decks and drops without spoiling the view. Ours are made to measure and finished for coastal weather, right down to the water’s edge.",
    offer: [
      ["Pool and deck railings", "Bar railings along pool decks, patios and waterfronts."],
      ["Balcony railings", "Railings for balconies and upstairs terraces."],
      ["Step and stair railings", "Raked railings and handrails for outside steps."],
      ["Gates in railings", "Matching gates for access to steps, jetties or the pool."],
    ],
    price: ["Length of railing and number of raked (stair) sections", "Height and bar spacing", "Fixing: into paving, walls or the side of a slab", "Finish for sea air"],
    know: [
      "Railings right on the water get the full force of the salt, so galvanising under the paint is worth it.",
    ],
    faq: [
      ["Do you make pool fencing?", "We make steel pool and deck railings with gates to match. Tell us the length and height you need."],
      ["Can railings be fixed to existing paving?", "Usually, yes. They can be bolted into paving, walls or the side of a slab, depending on the site."],
    ],
    kw: ["pool railings Langebaan", "balcony railings Saldanha", "deck railings West Coast", "steel railings Vredenburg"],
  },
  {
    slug: "gate-motors", short: "Gate motors", cat: "Gates",
    img: "charcoal-slatted-gate", icon: "motor",
    photos: ["charcoal-slatted-gate", "white-sliding-gate"],
    title: "Gate Motor Installation | Vredenburg, Saldanha & Langebaan",
    h1: "Gate motor installation for sliding and swing gates",
    desc: "Sliding and swing gate motors supplied and installed, with battery backup for power cuts and remotes set up. Motorising existing gates in Vredenburg, Saldanha, Langebaan and the West Coast.",
    card: "New motors with battery backup, or motorising your existing gate.",
    intro: "A gate motor only works as well as the gate it moves. Because we build gates too, we can check the track, wheels and rollers and fix what’s needed before the motor goes on, so it runs smoothly for longer.",
    offer: [
      ["Motors for new gates", "Supplied and fitted with the gate, so one person handles the whole job."],
      ["Motorising existing gates", "We check that your gate runs freely, fix the track or wheels if needed, then fit the motor."],
      ["Battery backup", "Gate motors run from a battery the mains keeps charged, so they keep working in power cuts."],
      ["Remotes and set-up", "Remotes coded and the motor set up and shown to you on the day."],
    ],
    price: ["Sliding or swing gate, and the gate’s weight", "State of the existing gate and track", "Number of remotes and extras such as an intercom", "Cabling distance to power"],
    know: [
      "If a gate is hard to push by hand, a motor will struggle too. It’s worth fixing the gate first.",
    ],
    faq: [
      ["Will my gate motor work during power cuts?", "Gate motors normally run off a battery that the mains keeps charged, so they keep going through a power cut until the battery runs low. Ask about battery size if you get long outages."],
      ["Can you put a motor on my existing gate?", "Often, yes, as long as the gate runs freely and is in good condition. Send a video of it opening and closing and Vincent will tell you what’s needed."],
    ],
    kw: ["gate motor installation Vredenburg", "gate motors Saldanha", "gate automation Langebaan", "sliding gate motor West Coast"],
  },
  {
    slug: "burglar-bars", short: "Burglar bars", cat: null,
    img: null, icon: "bars", photos: [],
    title: "Burglar Bars for Windows & Doors | Vredenburg & Saldanha",
    h1: "Burglar bars for windows and doors, made to measure",
    desc: "Steel burglar bars for windows and doors, made to measure in our Vredenburg workshop in plain or decorative designs. Installed in Vredenburg, Saldanha, Langebaan and the West Coast.",
    card: "Made to measure for windows and doors, plain or decorative.",
    intro: "Burglar bars are only as good as their fit. We measure every window and door on site, weld the bars in our workshop and fix them securely, in a pattern that suits the house.",
    offer: [
      ["Window burglar bars", "Fixed bars made to the exact size of each window."],
      ["Door bars", "Bars for doors and glass sliding doors."],
      ["Plain or decorative", "Simple straight bars or a design that matches your gates and balustrades."],
    ],
    price: ["Number and size of windows and doors", "Plain or decorative design", "Finish and colour"],
    know: ["Count the windows and doors and measure one or two: that’s enough for a first price."],
    faq: [
      ["Can burglar bars match my gate?", "Yes. We can use the same bar style and colour as your gate or balustrades."],
    ],
    kw: ["burglar bars Vredenburg", "burglar bars Saldanha", "window bars West Coast"],
  },
  {
    slug: "steel-fabrication", short: "Steel fabrication and welding", cat: null,
    img: "landing-balustrade",
    photos: ["landing-balustrade", "timber-clad-gate-spikes", "mesh-fencing-security-gates"],
    title: "Steel Fabrication & Welding in Vredenburg, West Coast",
    h1: "Steel fabrication and welding in Vredenburg",
    desc: "Owner-run steel fabrication and welding workshop in Vredenburg: custom gates, frames, railings and steelwork made to measure for homes, builders and businesses across the West Coast.",
    card: "Custom steelwork made to measure in our workshop, for homeowners, builders and businesses.",
    intro: "Behind every gate and balustrade is a working steel fabrication workshop on Proses Street, Vredenburg. If you need something made from steel to fit your space, send a photo, sketch or drawing and Vincent will tell you whether it’s something we can build.",
    offer: [
      ["Made-to-measure steelwork", "Frames, gates, panels and railings built to your measurements or drawings."],
      ["Work for builders and architects", "Balustrades, stair frames, gates and fencing priced from plans for new builds and renovations."],
      ["Welding repairs", "Repairs to existing gates, frames and railings. Send photos and we’ll say whether it’s worth repairing."],
    ],
    price: ["What it is and its size", "Steel profile and thickness", "Finish: galvanised, painted, or both", "Whether we install it on site"],
    know: ["A photo with a tape measure in it, or a simple sketch with sizes, is the fastest way to a price."],
    faq: [
      ["Do you only do gates and fencing?", "Gates, fencing, balustrades and railings are most of our work, but we make other steelwork too. Send a photo or drawing and ask."],
      ["Do you work for builders?", "Yes. Builders, developers and architects can send plans for pricing."],
    ],
    kw: ["steel fabrication Vredenburg", "welding Vredenburg", "steel fabrication West Coast", "welding Saldanha", "steel manufacturing West Coast"],
  },
];

export const why = [
  ["You deal with Vincent", "No call centre, no salesman. The owner quotes, builds and fits your job himself."],
  ["Built in our own workshop", "Every gate and panel is cut and welded at 31 Proses Street, Vredenburg, to your measurements."],
  ["Measured properly", "A site visit before the price, so the gate fits your opening, slope and wall the first time."],
  ["Local for the long run", "We’re down the road, not a long drive away. Easy to reach if something needs looking at later."],
];

export const finishes = [
  ["Hot-dip galvanised", "Zinc-coated inside and out. The toughest choice right on the coast.", "Best near the sea"],
  ["Galvanised and painted", "Galvanising underneath, paint in your colour on top. Long life and the look you want.", "Longest life + colour"],
  ["Primer and paint", "Lower upfront cost. Works further inland, but needs repainting more often near the sea.", "Budget option"],
];

export const steps = [
  ["Send a message", "WhatsApp or call with a photo of the spot and rough measurements."],
  ["Site visit and price", "Vincent comes out, measures properly, talks finish and options, then gives you the price."],
  ["Built in Vredenburg", "Your gate or fence is cut, welded and finished in our workshop."],
  ["Fitted and tested", "Installed, checked and, with a motor, set up with your remotes and shown to you."],
];

export const faqs = [
  ["What should I send to get a price?", "A couple of photos of the opening or fence line, rough measurements (width of the driveway, length of fence), and which town you’re in. That’s enough for Vincent to give you an idea and book a visit to measure properly."],
  ["Palisade or ClearVu: which one?", "Palisade is the strong, classic spear-top fence that’s easy to see through. ClearVu is a tight mesh that’s much harder to climb or cut, with a cleaner modern look. ClearVu usually costs more. Vincent can show you both and price each for your site."],
  ["Sliding gate or swing gate?", "A sliding gate needs space along the inside of the wall but no room to swing, and it isn’t pushed around by the wind. A swing gate needs clear space to open into, and suits shorter walls or pedestrian entrances. A slope in the driveway can decide it, which is one reason we measure on site."],
  ["Can you put a motor on my existing gate?", "Often, yes, as long as the gate runs freely and is in good condition. Send a photo or video of it opening and closing and Vincent will tell you whether it can be motorised as it is or needs some work first."],
  ["Will my gate motor work when the power is off?", "Gate motors normally run off a battery that the mains keeps charged, so they keep opening and closing through a power cut until the battery runs low. Ask about battery size if you get long outages."],
  ["Why does the finish matter so much here?", "Salt in the air on the West Coast rusts unprotected steel quickly. Galvanising protects the steel itself, so a galvanised gate lasts much longer near the sea than one that’s only painted."],
  ["Do you do work inside the house too?", "Yes. Staircases, balustrades, loft and landing railings are a big part of what we build, in plain steel or with timber handrails and treads. Send a photo of the space and the height of the drop."],
  ["How long does a job take?", "It depends on the size of the job and the finish (galvanising adds time because the steel goes away to be dipped). Vincent will give you a timeline along with the price."],
];
