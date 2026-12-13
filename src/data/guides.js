// ─────────────────────────────────────────────────────────────
// DITSC guide pages (added 2026-10-03)
//
// Short, answer-first pages for common buying questions. One entry here
// = one page. Both places that render a guide read from this file:
//   • src/pages/GuidePage.jsx  (what visitors see)
//   • scripts/prerender.mjs    (the static HTML crawlers see)
// so the two can never drift apart. Edit the text here only.
//
// Rules for these pages (from the brief): answer in the first paragraph,
// the title is the H1, no prices pulled from listings, no Amazon links.
//
// Paragraph and list text is an array of "parts". A part is either plain
// text or a link object:
//   { href: '/search', text: '...' }      internal link (site pages)
//   { newsletter: true, text: '...' }     newsletter signup link
// The newsletter link is built by newsletterUrl('guide') in React and by
// the same rule in prerender.mjs (utm_medium=guide).
//
// Block types (2026-12-13 rewrite added h2, table and faq):
//   { type: 'p', parts: [...] }
//   { type: 'ul', items: [[...parts], [...parts]] }
//   { type: 'h2', text: '...' }
//   { type: 'table', columns: ['...'], rows: [['...']], rowHeaders: true }
//       rowHeaders: true makes the first cell of each row a row heading.
//   { type: 'faq', items: [{ q: '...', a: [...parts] }] }
//       prerender.mjs builds FAQPage JSON-LD from these items, using the
//       plain text of each answer, so the markup matches the visible FAQ.
//
// updated: shown as "Updated <month year>" under the H1.
// datePublished / dateModified: ISO dates for the Article JSON-LD and the
// sitemap lastmod. Change dateModified and updated together.
//
// Plain ESM, no JSX: prerender.mjs imports this with Node.
// ─────────────────────────────────────────────────────────────

export const GUIDES = [
  {
    slug: 'where-to-buy-cheap-hip-hop-vinyl',
    path: '/where-to-buy-cheap-hip-hop-vinyl',
    title: 'Where to buy cheap hip-hop vinyl',
    seoTitle: 'Where to Buy Cheap Hip-Hop Vinyl in 2026 | Digging in the Sales Crates',
    description:
      'The best places to find cheap hip-hop vinyl: Discogs, eBay, CDandLP, record stores, and reissues. What to search, what to skip, and how to keep the total cost down.',
    updated: 'December 2026',
    datePublished: '2026-10-03',
    dateModified: '2026-12-13',
    blocks: [
      {
        type: 'p',
        parts: [
          'The cheap copies are usually used, and they are usually on Discogs and eBay, not in a new-release shop. Local record stores and well-priced reissues fill in the rest. Digging in the Sales Crates ',
          { href: '/search', text: 'checks Discogs, eBay, CDandLP, and Turntable Lab at once' },
          ', so you can compare sellers without opening four tabs.',
        ],
      },
      { type: 'h2', text: 'Where to look' },
      {
        type: 'table',
        columns: ['Where', 'Good for', 'Watch out for'],
        rowHeaders: true,
        rows: [
          ['Discogs', 'Specific pressings, 12" singles, deep catalog', 'Prices close to market, shipping per seller'],
          ['eBay', 'Common titles, lots, sellers who do not price off Discogs', 'Vague grades, wrong pressings in titles'],
          ['CDandLP', 'European sellers, imports, soul and funk', 'Overseas shipping to the U.S.'],
          ['Local record stores', 'Dollar bins, used crates, no shipping', 'Hit or miss, hip-hop goes fast'],
          ['Turntable Lab', 'New pressings and reissues, store sales', 'New records cost more than used'],
          ['Reissues and represses', 'Classic albums you just want to play', 'Check the mastering source on big releases'],
        ],
      },
      { type: 'h2', text: 'Start with the record, not the sale' },
      {
        type: 'p',
        parts: [
          'Search the artist and the album you actually want. Random sales are how crates fill up with records you never play. On Digging in the Sales Crates, eBay, CDandLP, and Turntable Lab results come sorted by price, and Discogs results open the release page, where you can see every copy for sale.',
        ],
      },
      {
        type: 'p',
        parts: ['Then check three things: the seller, the sleeve grade, and the shipping.'],
      },
      { type: 'h2', text: 'Habits that keep the cost down' },
      {
        type: 'ul',
        items: [
          ['Buy the common pressing first. First presses and colored vinyl cost more, and a clean reissue plays fine.'],
          ['Check more than one seller. The same album can be priced very differently on Discogs and eBay on the same day.'],
          ['Skip sealed if you only want to play it. A used VG+ copy is often around half the price.'],
          ['Bundle from one seller to spread the shipping.'],
          ['Look at 12" singles. A lot of the best hip-hop records were singles first, and the singles often cost less than the album.'],
          ['Dig the dollar bins at local shops. The records hip-hop producers sampled still turn up there.'],
        ],
      },
      { type: 'h2', text: 'Reissues are not a compromise' },
      {
        type: 'p',
        parts: [
          'I buy records to play them. A $30 to $50 reissue you actually spin beats a $300 original that sits in a protective sleeve. Labels keep repressing golden-era albums from artists like ',
          { href: '/artists/a-tribe-called-quest', text: 'A Tribe Called Quest' },
          ', ',
          { href: '/artists/gang-starr', text: 'Gang Starr' },
          ', and ',
          { href: '/artists/eric-b-and-rakim', text: 'Eric B. & Rakim' },
          '. If the original is out of reach, check whether a repress is in print before paying collector prices.',
        ],
      },
      { type: 'h2', text: 'What sells cheap and what does not' },
      {
        type: 'p',
        parts: [
          'Records that pressed in big numbers, like popular late-80s and 90s albums and major-label singles, show up used all the time and stay affordable. Small-label 12"s, promo-only pressings, and anything with a cult following, like early ',
          { href: '/artists/mf-doom', text: 'MF DOOM' },
          ' or ',
          { href: '/artists/cannibal-ox', text: 'Cannibal Ox' },
          ', cost more because there are fewer copies.',
        ],
      },
      {
        type: 'p',
        parts: [
          'Chase the records people still play, the ones with a real sample or a real single. Those are the easiest to find used at a fair price.',
        ],
      },
      { type: 'h2', text: 'Dig the samples, too' },
      {
        type: 'p',
        parts: [
          'Some of the cheapest records in any store are the ones hip-hop was built on: soul, funk, and jazz LPs that producers flipped. ',
          { href: '/artists/isaac-hayes', text: 'Isaac Hayes' },
          ', ',
          { href: '/artists/bob-james', text: 'Bob James' },
          ', and the ',
          { href: '/artists/fatback-band', text: 'Fatback Band' },
          ' records are good places to start. The Breaks Bible lists the records behind the beats, and the ',
          { href: '/bundle', text: 'free sampler' },
          ' is a good first look.',
        ],
      },
      { type: 'h2', text: 'Stay on top of sales' },
      {
        type: 'p',
        parts: [
          'Store sales from shops that ship to the U.S. go in the weekly newsletter, ',
          { newsletter: true, text: 'From the Sales Crates' },
          ', every Saturday. It is free.',
        ],
      },
      { type: 'h2', text: 'FAQ' },
      {
        type: 'faq',
        items: [
          {
            q: 'What is the cheapest way to buy hip-hop vinyl?',
            a: ['Buy used playing copies (VG+) of common pressings, compare Discogs and eBay with shipping included, and bundle records from one seller when you can.'],
          },
          {
            q: 'Is Discogs or eBay better for hip-hop records?',
            a: [
              'Use Discogs when you need a specific pressing and eBay when you want a playing copy at the lowest price. The ',
              { href: '/discogs-vs-ebay-for-records', text: 'Discogs vs eBay guide' },
              ' breaks it down.',
            ],
          },
          {
            q: 'Are hip-hop reissues worth buying?',
            a: ['Yes if you want to play the record. A clean reissue costs a fraction of an original and sounds fine on most systems.'],
          },
          {
            q: 'Why are some hip-hop records so expensive?',
            a: ['Small pressings, promo-only releases, and cult artists have fewer copies around, so demand pushes prices up. Big-selling albums stay cheaper because so many copies exist.'],
          },
          {
            q: 'Can I compare hip-hop vinyl prices across sites?',
            a: [
              'Yes. ',
              { href: '/search', text: 'Search any artist or album on Digging in the Sales Crates' },
              ' to see Discogs, eBay, CDandLP, and Turntable Lab results on one page.',
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'discogs-vs-ebay-for-records',
    path: '/discogs-vs-ebay-for-records',
    title: 'Discogs vs eBay for records',
    seoTitle: 'Discogs vs eBay for Records: Which Is Better? | Digging in the Sales Crates',
    description:
      'Discogs or eBay for buying vinyl? When each one wins, how to read listings, grading, shipping, and buyer protection, from a collector with 30 years in the crates.',
    updated: 'December 2026',
    datePublished: '2026-10-03',
    dateModified: '2026-12-13',
    blocks: [
      {
        type: 'p',
        parts: [
          'Use both. Discogs is better when you need an exact pressing and want to know what it usually sells for. eBay is better when you just want a clean copy to play at the lowest total price, and you are willing to read the listing. Most of the deals I find come from checking both before I buy.',
        ],
      },
      { type: 'h2', text: 'The short answer' },
      {
        type: 'table',
        columns: ['', 'Discogs', 'eBay'],
        rowHeaders: true,
        rows: [
          ['Best for', 'Exact pressings, rare titles, matrix numbers', 'Common titles, lots, playing copies'],
          ['Listings', 'One page per release, every copy listed together', 'Free-form, titles and photos vary'],
          ['Grading', 'Standard media and sleeve grades on every listing', 'Whatever the seller writes'],
          ['Price history', 'Shows recent sale prices for the release', 'Sold listings filter, but harder to compare'],
          ['Photos', 'Often none, the release page stands in', 'Usually real photos of the copy'],
          ['Prices on common records', 'Tend to sit near the market', 'Can run lower, sellers often do not check Discogs'],
          ['Biggest risk', 'Over-graded copies from sellers with thin feedback', 'Wrong pressing or vague condition'],
        ],
      },
      { type: 'h2', text: 'When Discogs wins' },
      {
        type: 'p',
        parts: [
          'Discogs is a catalog first and a store second. Every pressing has its own release page with the label, catalog number, country, year, and matrix details. Sellers attach their copies to that page, so you know exactly which version you are looking at before you add it to the cart.',
        ],
      },
      {
        type: 'p',
        parts: [
          'That matters for hip-hop and soul, where one album can have a dozen pressings. If you want the original Wu-Tang Clan 36 Chambers on Loud, or a specific ',
          { href: '/artists/pete-rock', text: 'Pete Rock' },
          ' & CL Smooth 12", Discogs is where you confirm it. The release page also shows what people recently paid, so you can tell a fair price from a wishful one.',
        ],
      },
      {
        type: 'p',
        parts: [
          'The tradeoff: sellers know the catalog, so prices sit closer to market value. You will rarely steal a record on Discogs. You will rarely get the wrong one either.',
        ],
      },
      { type: 'h2', text: 'When eBay wins' },
      {
        type: 'p',
        parts: [
          'eBay is a pile, and that is the point. A lot of eBay sellers clear out estate collections, store overstock, and basements without checking Discogs first. Common titles, the records people actually play, often show up cheaper there.',
        ],
      },
      {
        type: 'p',
        parts: [
          'eBay also usually has real photos of the actual copy, which Discogs often does not. You can zoom in on the label, the sleeve, and sometimes the vinyl itself.',
        ],
      },
      {
        type: 'p',
        parts: [
          'The tradeoff: listings are messy. Titles say "rare" and "original" when they are neither, years are wrong, and grades are guesses. You have to read every description and look at every photo.',
        ],
      },
      { type: 'h2', text: 'How to read a listing on either site' },
      {
        type: 'ul',
        items: [
          ['Check the label photo against the release you want. The label tells you more than the title does.'],
          ['Look at both grades. On Discogs, the media grade and sleeve grade are separate. A Near Mint record in a Good sleeve is a playing copy, not a shelf copy.'],
          ['Read seller feedback, and read the negative ones. Look for complaints about grading and packing.'],
          ['Ask if you are not sure. Good sellers answer questions about warps, skips, and seam splits.'],
          ['Pass on blurry photos and vague grades. There is always another copy.'],
        ],
      },
      { type: 'h2', text: 'Shipping changes the math' },
      {
        type: 'p',
        parts: [
          'The item price is not the price. A cheap record with expensive shipping is not a deal. On Discogs, buying several records from one seller usually cuts shipping per record, so build a cart from one shop when you can. On eBay, watch for sellers who combine shipping on multiple items. If you are in the U.S., check where the seller ships from before you get attached to a copy overseas.',
        ],
      },
      { type: 'h2', text: 'Buyer protection' },
      {
        type: 'p',
        parts: [
          "Both sites give you a way to open a problem with an order if a record arrives damaged or not as described. eBay's Money Back Guarantee covers most purchases. On Discogs, you work it out with the seller first and can escalate through the site's order tools and your payment method. Either way, pay through the site, keep the listing, and take photos when the package arrives.",
        ],
      },
      { type: 'h2', text: 'My split' },
      {
        type: 'ul',
        items: [
          ['Exact pressing, matrix number, or a rare title: start on Discogs.'],
          ['A record I just want to play, and I know the cover: check eBay too.'],
          ['A run of common records from one artist: look for a Discogs seller with several of them, or an eBay lot.'],
          ['Always: add shipping before deciding.'],
        ],
      },
      {
        type: 'p',
        parts: [
          'Digging in the Sales Crates runs ',
          { href: '/search', text: 'one search' },
          ' across Discogs, eBay, CDandLP, and Turntable Lab, so you can compare sellers without opening four tabs. You still pick the seller. Try it on an artist you collect, like ',
          { href: '/artists/wu-tang-clan', text: 'Wu-Tang Clan' },
          ', ',
          { href: '/artists/mf-doom', text: 'MF DOOM' },
          ', or ',
          { href: '/artists/gang-starr', text: 'Gang Starr' },
          '.',
        ],
      },
      {
        type: 'p',
        parts: [
          'If you dig for samples, the Breaks Bible lists the records behind the beats, with a ',
          { href: '/bundle', text: 'free sampler' },
          ' to start.',
        ],
      },
      { type: 'h2', text: 'FAQ' },
      {
        type: 'faq',
        items: [
          {
            q: 'Is Discogs or eBay cheaper for vinyl?',
            a: ['eBay is often cheaper on common titles because many sellers do not price off Discogs. Discogs is usually fairer on rare pressings because the price history is right there. Compare the total with shipping on both.'],
          },
          {
            q: 'Is it safe to buy records on Discogs?',
            a: ['Yes, if you check seller feedback and pay through the site. Read negative feedback for grading complaints, and ask questions before you buy an expensive copy.'],
          },
          {
            q: 'Is it safe to buy records on eBay?',
            a: ["Yes for most purchases, since eBay's Money Back Guarantee covers items that arrive not as described. Look for real photos of the copy and a seller who describes condition clearly."],
          },
          {
            q: 'What do the vinyl grades mean?',
            a: ['Mint is unplayed and perfect. Near Mint is close to it. Very Good Plus (VG+) has light signs of play but plays clean. Very Good (VG) has surface noise you will hear in quiet parts. Anything below that is a filler copy.'],
          },
          {
            q: 'Can I check prices on both sites at once?',
            a: [
              'Yes. ',
              { href: '/search', text: 'Search an artist or album on Digging in the Sales Crates' },
              ' and it pulls results from Discogs, eBay, CDandLP, and Turntable Lab on one page.',
            ],
          },
        ],
      },
    ],
  },
];