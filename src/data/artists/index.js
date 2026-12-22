// ─────────────────────────────────────────────────────────────
//  DITSC Artist & Genre Data
//  Add a new entry here to publish a page. No App.jsx change is needed:
//  /artists/:slug and /genres/:slug are dynamic routes.
//  searchTerms drive the Discogs / eBay / CDandLP buttons.
//
//  amazonEligible: true turns on an Amazon Associates search button for
//  this artist, on both the artist page and any blog post that lists them
//  in shopArtists. Only set it when Amazon's vinyl catalog clearly carries
//  the artist — reissues through a major label or a real reissue house
//  (Get On Down, Craft Recordings, UMe, Rhino, and similar). Amazon's
//  catalog skews new pressings and reissues, so a search link on a small
//  or deep-crates label is more likely to land on nothing, or on unrelated
//  merch, than to convert. amazonSearchTerm overrides the default
//  "<name> vinyl" query, same idea as ebayUrlOverride above it.
// ─────────────────────────────────────────────────────────────

export const ARTISTS = {
  'big-brother-and-the-holding-company': {
    slug: 'big-brother-and-the-holding-company',
    name: 'Big Brother and the Holding Company',
    tagline: 'The San Francisco band behind Janis Joplin\'s Cheap Thrills, and the first sound you hear on Eminem\'s "Rock Bottom."',
    genres: ['Rock', 'Psychedelic Rock', 'Blues Rock'],
    searchTerms: {
      discogs: 'Big Brother Holding Company',
      ebay: 'Big Brother Holding Company Cheap Thrills vinyl',
      cdandlp: 'Big Brother Holding Company',
    },
    // True for Cheap Thrills: Columbia keeps it in print through reissues
    // (11 reissues and repressings are on the blog post's table).
    amazonEligible: true,
    amazonSearchTerm: 'cheap thrills big brother vinyl',
    bio: [
      'Big Brother and the Holding Company were a San Francisco band with Janis Joplin out front, and Cheap Thrills (Columbia, August 12, 1968) was their last album with her. Producer John Simon added crowd noise to make it sound live, R. Crumb drew the cover, and the record reached number one on the Billboard Top LPs chart for eight nonconsecutive weeks in 1968. It went into the Grammy Hall of Fame in 2007.',
      'Hip-hop knows them for "[Summertime](/blog/eminem-rock-bottom-janis-joplin-summertime-sample/)." The tune is George Gershwin and DuBose Heyward from 1934, and Sam Andrew arranged this version. Eminem\'s "Rock Bottom" (The Slim Shady LP, 1999), produced by Jeff and Mark Bass, uses it at the start of the song. Our [Sample DNA reel](https://www.facebook.com/reel/1094707699750110/) covers the Big Brother side of that flip, and the [Eminem post](/blog/eminem-rock-bottom-janis-joplin-summertime-sample/) has the full which-copy-to-buy breakdown.',
      'For collectors the useful fact is supply. Cheap Thrills is easy to find, with the US stereo KCS 9700 listed in the low single digits on Discogs, while the mono KCL 2900 is a much harder hunt. Our which-copy-to-buy table covers 11 pressings, from the 1968 originals to the Mobile Fidelity 2x45.',
    ],
    essentialRecords: [
      { title: 'Cheap Thrills (US stereo, KCS 9700)', year: 1968, label: 'Columbia' },
      { title: 'Cheap Thrills (US mono, KCL 2900)', year: 1968, label: 'Columbia' },
      { title: 'Cheap Thrills (UK, CBS 63392)', year: 1968, label: 'CBS' },
    ],
    producerCredits: [
      'John Simon, producer, Cheap Thrills (1968)',
      'Sam Andrew, arrangement credit on "Summertime" per Discogs',
    ],
    seo: {
      title: 'Big Brother and the Holding Company Vinyl | Digging in the Sales Crates',
      description: 'Find Big Brother and the Holding Company vinyl across Discogs, eBay, CDandLP and Turntable Lab. Cheap Thrills pressings, plus the Janis Joplin "Summertime" Eminem sampled.',
    },
  },


  'old-dirty-bastard': {
    slug: 'old-dirty-bastard',
    name: 'Ol\' Dirty Bastard',
    tagline: 'Dirty. Raw. Irreplaceable. Wu-Tang\'s wildest one.',
    genres: ['Hip-Hop', 'Wu-Tang'],
    searchTerms: {
      discogs: 'Ol\' Dirty Bastard',
      ebay: 'Old Dirty Bastard vinyl',
      cdandlp: 'Ol Dirty Bastard',
    },
    ebayUrlOverride: 'https://www.ebay.com/sch/i.html?_nkw=Old+Dirty+Bastard+vinyl&_sacat=0&_from=R40&_trksid=m570.l1313&mkevt=1&mkcid=1&mkrid=711-53200-19255-0&campid=5339145834&toolid=10001&customid=ditsc',
    // Reissues of Return to the 36 Chambers circulate widely (Get On Down's
    // Wu-Tang reissue series covers exactly this era). The apostrophe in
    // "Ol'" caused enough trouble for eBay to need a plain-text override
    // above, so Amazon gets the same plain-text term rather than testing it.
    amazonEligible: true,
    amazonSearchTerm: 'Old Dirty Bastard vinyl',
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Ol\' Dirty Bastard — born Russell Tyrone Jones — was the most unpredictable member of the Wu-Tang Clan, and that\'s saying something. His 1995 debut, Return to the 36 Chambers: The Dirty Version, hit like nothing else in rap: no rules, no filters, pure Brooklyn chaos over RZA\'s grimy Staten Island production.',
      'His second album, Nigga Please (1999), showed a different side — smoother in places, still unmistakably ODB. He died in 2004 at 35. His records are collected hard because nobody sounded like him, and nobody ever will.',
      'Wu-Tang vinyl commands serious collector premiums. ODB\'s solo pressings, especially originals on Elektra, are increasingly difficult to find in solid condition.',
    ],
    essentialRecords: [
      { title: 'Return to the 36 Chambers: The Dirty Version', year: 1995, label: 'Elektra' },
      { title: 'Nigga Please', year: 1999, label: 'Elektra' },
      { title: 'The Trials and Tribulations of Russell Jones', year: 2002, label: 'Damon Dash Music' },
      { title: 'Wu-Tang Clan — Enter the Wu-Tang (36 Chambers)', year: 1993, label: 'Loud' },
      { title: 'Wu-Tang Clan — Wu-Tang Forever', year: 1997, label: 'Loud' },
      { title: 'Osirus', year: 2005, label: 'D3 Entertainment' },
    ],
    producerCredits: ['RZA', 'Wu-Tang Clan production family'],
    seo: {
      title: 'Ol\' Dirty Bastard Vinyl Records | Digging in the Sales Crates',
      description: 'Find Ol\' Dirty Bastard vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Return to the 36 Chambers, Nigga Please, and rare Wu-Tang pressings.',
    },
  },

  'j-dilla': {
    slug: 'j-dilla',
    name: 'J Dilla',
    tagline: 'The architect of modern hip-hop\'s heartbeat.',
    genres: ['Hip-Hop', 'Soul', 'Instrumental'],
    searchTerms: {
      discogs: 'J Dilla',
      ebay: 'J Dilla vinyl',
      cdandlp: 'J Dilla',
    },
    // Donuts has stayed in active vinyl print through Stones Throw for
    // years. One of the safest bets on this whole list.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'James Dewitt Yancey — J Dilla — redefined what a drum machine could feel like. Working out of Detroit through the 1990s and early 2000s, he produced for A Tribe Called Quest, Common, Erykah Badu, and D\'Angelo before most fans knew his name.',
      'His solo output, especially Donuts (2006), finished hours before his death, stands as one of the most influential records in hip-hop history. A 31-track collage built entirely from samples, released on Stones Throw Records.',
      'Dilla records are actively collected. Original pressings of Donuts and his Slum Village work fetch serious prices. First pressings and colored variants appear regularly on Discogs.',
    ],
    essentialRecords: [
      { title: 'Donuts', year: 2006, label: 'Stones Throw' },
      { title: 'Ruff Draft', year: 2003, label: 'Groove Attack' },
      { title: 'Welcome 2 Detroit', year: 2001, label: 'BBE' },
      { title: 'Slum Village — Fantastic Vol. 2', year: 2000, label: 'Barak' },
      { title: 'The Shining', year: 2006, label: 'BBE' },
      { title: 'Jay Deelicious: The Delicious Vinyl Sides', year: 2007, label: 'Stones Throw' },
    ],
    producerCredits: [
      'A Tribe Called Quest — Beats, Rhymes and Life (1996)',
      'Common — Like Water for Chocolate (2000)',
      'Erykah Badu — Mama\'s Gun (2000)',
      'D\'Angelo — Voodoo (2000)',
    ],
    seo: {
      title: 'J Dilla Vinyl Records | Digging in the Sales Crates',
      description: 'Find J Dilla vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Donuts, Ruff Draft, Slum Village, and rare Stones Throw pressings.',
    },
  },

  'cannibal-ox': {
    slug: 'cannibal-ox',
    name: 'Cannibal Ox',
    tagline: 'El-P\'s coldest production. Vast Aire\'s sharpest pen.',
    genres: ['Hip-Hop', 'Underground'],
    searchTerms: {
      discogs: 'Cannibal Ox',
      ebay: 'Cannibal Ox vinyl',
      cdandlp: 'Cannibal Ox',
    },
    // Not eligible. The Cold Vein's original Definitive Jux pressing is
    // deep-crates territory, and most of the catalog hasn't been reissued.
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Cannibal Ox is Vast Aire and Vordul Mega — a Harlem rap duo whose 2001 debut The Cold Vein, produced entirely by El-P, is considered one of the most important underground hip-hop albums ever made. Dark, cinematic, and claustrophobic in the best way.',
      'Original pressings of The Cold Vein on Definitive Jux are the grail. Reissues exist, but collectors want the original. The duo released Blade of the Ronin in 2015 and a handful of follow-ups, but The Cold Vein is what the market chases.',
      'This is deep-crates territory. The person searching Cannibal Ox knows exactly what they\'re looking for.',
    ],
    essentialRecords: [
      { title: 'The Cold Vein', year: 2001, label: 'Definitive Jux' },
      { title: 'Blade of the Ronin', year: 2015, label: 'Brick' },
      { title: 'Iron Galaxy', year: 2012, label: 'Block Recordz' },
      { title: 'Vast Aire — Look Mom... No Hands', year: 2004, label: 'Def Jux' },
    ],
    producerCredits: ['El-P'],
    seo: {
      title: 'Cannibal Ox Vinyl Records | Digging in the Sales Crates',
      description: 'Find Cannibal Ox vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop The Cold Vein, Blade of the Ronin, and rare Definitive Jux pressings.',
    },
  },

  'fatback-band': {
    slug: 'fatback-band',
    name: 'Fatback Band',
    tagline: 'The Brooklyn funk machine that ran from \'70 to forever.',
    genres: ['Funk', 'Soul'],
    searchTerms: {
      discogs: 'Fatback Band',
      ebay: 'Fatback Band vinyl',
      cdandlp: 'Fatback Band',
    },
    // Not eligible. Spring Records catalog, no evidence of a real Amazon-
    // scale reissue presence, same bar as Cannibal Ox and The Moments.
    bio: [
      'The Fatback Band formed in Brooklyn in 1970 and spent the next 15 years cranking out some of the most sample-rich funk and soul in the canon. Bill Curtis kept the drum grooves tight; the horns did the rest.',
      'Their catalog is a goldmine for diggers. "I Found Lovin\'," "King Tim III" (one of the earliest hip-hop recordings on wax), and their Spring/Perception label records are all in demand. Easy to find, easy to spend an afternoon getting lost in.',
      'A band where quantity doesn\'t kill quality — they put out a lot of records, and a lot of them are excellent.',
    ],
    essentialRecords: [
      { title: 'Yum Yum (Gimme Some)', year: 1975, label: 'Spring' },
      { title: 'Night Fever', year: 1976, label: 'Spring' },
      { title: 'NYCNYUSA', year: 1977, label: 'Spring' },
      { title: 'Fatback', year: 1980, label: 'Spring' },
      { title: '14 Karat Soul', year: 1982, label: 'Spring' },
      { title: 'Is This the Future?', year: 1983, label: 'Spring' },
    ],
    producerCredits: ['Bill Curtis'],
    seo: {
      title: 'Fatback Band Vinyl Records | Digging in the Sales Crates',
      description: 'Find Fatback Band vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop rare funk and soul 45s and LPs from the Spring Records catalog.',
    },
  },

  'michael-jackson': {
    slug: 'michael-jackson',
    name: 'Michael Jackson',
    tagline: 'The most collected pop catalog on wax.',
    genres: ['Pop', 'R&B', 'Soul'],
    searchTerms: {
      discogs: 'Michael Jackson',
      ebay: 'Michael Jackson vinyl',
      cdandlp: 'Michael Jackson',
    },
    // Epic/Legacy keeps this catalog in heavy vinyl print. As safe a bet
    // as this list has.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Michael Jackson\'s Thriller (1982) is the best-selling album of all time and one of the most collected records on the planet. Original pressings on Epic, Japanese pressings, picture discs, and promo copies all command serious prices — and they move fast.',
      'His catalog from Off the Wall (1979) through Dangerous (1991) covers the peak of his creative run, and each album has its own collector submarket. Japanese and German pressings are particularly sought after for audio quality.',
      'For vinyl collectors, MJ is a blue-chip pick: easy to find entry-level copies, hard to find the grails.',
    ],
    essentialRecords: [
      { title: 'Thriller', year: 1982, label: 'Epic' },
      { title: 'Off the Wall', year: 1979, label: 'Epic' },
      { title: 'Bad', year: 1987, label: 'Epic' },
      { title: 'Dangerous', year: 1991, label: 'Epic' },
      { title: 'The Jacksons — Destiny', year: 1978, label: 'Epic' },
      { title: 'Got to Be There', year: 1972, label: 'Motown' },
    ],
    producerCredits: ['Quincy Jones', 'Rod Temperton', 'Bill Bottrell'],
    seo: {
      title: 'Michael Jackson Vinyl Records | Digging in the Sales Crates',
      description: 'Find Michael Jackson vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Thriller, Off the Wall, Bad, and rare Japanese pressings.',
    },
  },

  'mf-doom': {
    slug: 'mf-doom',
    name: 'MF DOOM',
    tagline: 'All caps when you spell the man\'s name.',
    genres: ['Hip-Hop', 'Underground'],
    searchTerms: {
      discogs: 'MF DOOM',
      ebay: 'MF DOOM vinyl',
      cdandlp: 'MF DOOM',
    },
    // Madvillainy, MM..FOOD, and Operation: Doomsday have all had official
    // reissue runs, and demand since 2020 has kept them in circulation.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Daniel Dumile — MF DOOM, Viktor Vaughn, King Geedorah, Metal Fingers — was the most meticulous wordsmith in underground hip-hop. Born in London and raised on Long Island, he returned to music in 1999 with a metal mask and Operation: Doomsday, one of the most original debut albums in rap history.',
      'His 2004 collaboration with Madlib, Madvillainy on Stones Throw, is widely considered the greatest underground hip-hop record ever made. MM..FOOD followed the same year. His catalog under multiple aliases is dense, rewarding, and endlessly re-listenable.',
      'DOOM passed away on October 31, 2020. Original pressings of Operation: Doomsday on Fondle \'Em are among the most sought-after records in hip-hop collecting — rare, expensive, and worth every penny. Stones Throw pressings of Madvillainy are nearly as fierce. Note: original Fondle \'Em copies are among the most counterfeited records in hip-hop — always verify matrix etchings before buying.',
    ],
    essentialRecords: [
      { title: 'Madvillain — Madvillainy', year: 2004, label: 'Stones Throw' },
      { title: 'Operation: Doomsday', year: 1999, label: 'Fondle \'Em' },
      { title: 'MM..FOOD', year: 2004, label: 'Metal Face' },
      { title: 'Viktor Vaughn — Vaudeville Villain', year: 2003, label: 'Sound-Ink' },
      { title: 'King Geedorah — Take Me to Your Leader', year: 2003, label: 'Big Dada' },
      { title: 'Danger Doom — The Mouse and the Mask', year: 2005, label: 'Epitaph' },
      { title: 'Born Like This', year: 2009, label: 'Lex' },
    ],
    producerCredits: [
      'Madlib — Madvillainy (2004)',
      'Danger Mouse — The Mouse and the Mask (2005)',
      'Self-produced — Operation: Doomsday, MM..FOOD',
    ],
    seo: {
      title: 'MF DOOM Vinyl Records | Digging in the Sales Crates',
      description: 'Find MF DOOM vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Madvillainy, Operation: Doomsday, MM..FOOD, and rare Fondle \'Em pressings.',
    },
  },

  'the-beatles': {
    slug: 'the-beatles',
    name: 'The Beatles',
    tagline: 'The most collected catalog in the history of recorded music.',
    genres: ['Rock', 'Pop', 'Psychedelic'],
    searchTerms: {
      discogs: 'The Beatles',
      ebay: 'Beatles vinyl pressing',
      cdandlp: 'The Beatles',
    },
    // UMe's reissue program keeps this catalog permanently in print.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'No catalog attracts more collector attention than The Beatles. UK Parlophone originals from 1963–1966 are the grail — first pressings identified by specific matrix etchings, label variations, and sleeve conditions that collectors have documented obsessively for decades.',
      'The mono vs. stereo debate is central to Beatles collecting. Early albums were mixed in mono first, and many collectors argue the mono versions are the definitive ones. Original UK mono pressings of Rubber Soul, Revolver, and Sgt. Pepper\'s command serious premiums over their stereo counterparts.',
      'The Apple Records era (1968 onward) has its own collector market — early UK pressings of the White Album, Abbey Road, and Let It Be with original inserts and posters intact are increasingly hard to find in strong condition. Japanese and German pressings are also sought after for audio quality.',
    ],
    essentialRecords: [
      { title: 'Please Please Me', year: 1963, label: 'Parlophone (UK)' },
      { title: 'Rubber Soul', year: 1965, label: 'Parlophone (UK)' },
      { title: 'Revolver', year: 1966, label: 'Parlophone (UK)' },
      { title: 'Sgt. Pepper\'s Lonely Hearts Club Band', year: 1967, label: 'Parlophone (UK)' },
      { title: 'The Beatles (White Album)', year: 1968, label: 'Apple' },
      { title: 'Abbey Road', year: 1969, label: 'Apple' },
      { title: 'Let It Be', year: 1970, label: 'Apple' },
    ],
    producerCredits: [
      'George Martin (all studio albums)',
      'Phil Spector — Let It Be (1970)',
    ],
    seo: {
      title: 'The Beatles Vinyl Records | Digging in the Sales Crates',
      description: 'Find Beatles vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop UK Parlophone originals, mono pressings, Apple Records, and rare first pressings.',
    },
  },

  'the-moments': {
    slug: 'the-moments',
    name: 'The Moments',
    tagline: 'Hackensack soul. Proper and timeless.',
    genres: ['Soul', 'R&B'],
    searchTerms: {
      discogs: 'The Moments',
      ebay: 'The Moments vinyl soul',
      cdandlp: 'The Moments',
    },
    // Not eligible. All Platinum/Stang is a small soul singles label with
    // no real Amazon-scale reissue presence, same bar as Fatback Band.
    bio: [
      'The Moments were a New Jersey soul vocal group who recorded for Sylvia Robinson\'s All Platinum / Stang label through the 1970s. Smooth, unhurried harmonies over classic soul arrangements — this is Sunday afternoon music.',
      '"Love on a Two-Way Street" (1970) is their signature and a deeply sampled track. "Sexy Mama" and "Dolly My Love" rounded out their run of charting singles. Stang 45s are the format of choice for collectors — affordable entry point, huge catalog to explore.',
      'Later, the group evolved into Ray, Goodman & Brown and kept recording into the 1980s.',
    ],
    essentialRecords: [
      { title: 'Love on a Two-Way Street', year: 1970, label: 'Stang' },
      { title: 'Sexy Mama', year: 1973, label: 'Stang' },
      { title: 'My Thing', year: 1973, label: 'Stang' },
      { title: 'Look at Me (I\'m in Love)', year: 1975, label: 'All Platinum' },
      { title: 'Dolly My Love', year: 1975, label: 'All Platinum' },
    ],
    producerCredits: ['Sylvia Robinson'],
    seo: {
      title: 'The Moments Vinyl Records | Digging in the Sales Crates',
      description: 'Find The Moments vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Love on a Two-Way Street, Stang 45s, and classic All Platinum soul.',
    },
  },

  'tupac': {
    slug: 'tupac',
    name: 'Tupac Shakur',
    tagline: 'The most urgent voice in hip-hop history. Still moving vinyl.',
    genres: ['Hip-Hop', 'West Coast'],
    searchTerms: {
      discogs: '2Pac',
      ebay: '2Pac vinyl',
      cdandlp: '2Pac',
    },
    ebayUrlOverride: 'https://www.ebay.com/sch/i.html?_nkw=2Pac+Tupac+vinyl&_sacat=0&_from=R40&_trksid=m570.l1313&mkevt=1&mkcid=1&mkrid=711-53200-19255-0&campid=5339145834&toolid=10001&customid=ditsc',
    // Interscope/Death Row catalog reissues are widely available. Search
    // term matches the "2Pac" phrasing already used everywhere else on
    // this entry rather than the page's display name.
    amazonEligible: true,
    amazonSearchTerm: '2Pac vinyl',
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Tupac Shakur released five studio albums before his death at 25 in September 1996, and the posthumous catalog has kept coming ever since. His 1995 album Me Against the World — recorded while he was incarcerated — debuted at number one on the Billboard 200 and remains one of the most emotionally direct rap records ever made.',
      'All Eyez on Me (1996), his Death Row debut, was a double album that moved in two directions at once: raw West Coast party rap on disc one, dense introspective writing on disc two. The Don Killuminati: The 7 Day Theory — released under the Makaveli alias just two months after his death — hits differently knowing the timeline.',
      'Death Row Records vinyl is where collectors focus. Original pressings of All Eyez on Me and The Don Killuminati are increasingly hard to find unscratched. Interscope pressings of his early Jive-era work surface less often. The market is active and prices have climbed steadily.',
    ],
    essentialRecords: [
      { title: '2Pacalypse Now', year: 1991, label: 'Interscope' },
      { title: 'Strictly 4 My N.I.G.G.A.Z.', year: 1993, label: 'Interscope' },
      { title: 'Me Against the World', year: 1995, label: 'Interscope' },
      { title: 'All Eyez on Me', year: 1996, label: 'Death Row' },
      { title: 'The Don Killuminati: The 7 Day Theory', year: 1996, label: 'Death Row' },
      { title: 'R U Still Down? (Remember Me)', year: 1997, label: 'Amaru / Jive' },
    ],
    producerCredits: [
      'Dr. Dre — California Love, All Eyez on Me',
      'DJ Quik — several Death Row-era tracks',
      'Johnny "J" — Me Against the World, All Eyez on Me',
      'Shock G — 2Pacalypse Now',
      'RZA — "Can U Get Away" (Me Against the World)',
    ],
    seo: {
      title: 'Tupac Shakur Vinyl Records | Digging in the Sales Crates',
      description: 'Find Tupac Shakur vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop 2Pac\'s Death Row pressings, Me Against the World, All Eyez on Me, and Makaveli.',
    },
  },

  'naughty-by-nature': {
    slug: 'naughty-by-nature',
    name: 'Naughty by Nature',
    tagline: 'East Orange, NJ. They didn\'t want rap — they needed it.',
    genres: ['Hip-Hop', 'East Coast'],
    searchTerms: {
      discogs: 'Naughty by Nature',
      ebay: 'Naughty by Nature vinyl',
      cdandlp: 'Naughty by Nature',
    },
    // Confirmed on Amazon and flipped 2026-09-17. Tommy Boy catalog
    // reissues are carried.
    amazonEligible: true,
    bio: [
      'Naughty by Nature — Treach, Vin Rock, and DJ Kay Gee — came out of East Orange, New Jersey in 1991 with one of the most immediate debut singles in hip-hop history. "O.P.P." flipped the Jackson 5\'s "ABC" into a street anthem that spent 18 weeks on the Billboard Hot 100. The self-titled debut on Tommy Boy is a stone classic.',
      '19 Naughty III (1993) pushed harder: "Hip Hop Hooray" became the crossover moment, but the deep cuts — "The Hood Comes First," "Daddy Was a Street Corner" — showed the range. Poverty\'s Paradise (1995) won the Grammy for Best Rap Album and remains underrated relative to what came before it.',
      'Tommy Boy Records 12" singles are what crate diggers chase. "O.P.P." original pressings show up on Discogs regularly. The albums are accessible and affordable — strong entry point for East Coast collectors who want catalog depth without the premium prices of the elite tier.',
    ],
    essentialRecords: [
      { title: 'Naughty by Nature', year: 1991, label: 'Tommy Boy' },
      { title: '19 Naughty III', year: 1993, label: 'Tommy Boy' },
      { title: 'Poverty\'s Paradise', year: 1995, label: 'Tommy Boy' },
      { title: 'O.P.P. (12" single)', year: 1991, label: 'Tommy Boy' },
      { title: 'Hip Hop Hooray (12" single)', year: 1993, label: 'Tommy Boy' },
      { title: 'Feel Me Flow (12" single)', year: 1995, label: 'Tommy Boy' },
    ],
    producerCredits: [
      'DJ Kay Gee — self-titled debut, 19 Naughty III',
      'Kay Gee and L.E.S. — Poverty\'s Paradise',
      'Queen Latifah — executive produced debut (Flavor Unit connection)',
    ],
    seo: {
      title: 'Naughty by Nature Vinyl Records | Digging in the Sales Crates',
      description: 'Find Naughty by Nature vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop O.P.P., Hip Hop Hooray, and Tommy Boy pressings from one of NJ\'s finest.',
    },
  },

  'wu-tang-clan': {
    slug: 'wu-tang-clan',
    name: 'Wu-Tang Clan',
    tagline: 'Staten Island. Nine MCs. One of the most important groups in rap history.',
    genres: ['Hip-Hop', 'East Coast'],
    searchTerms: {
      discogs: 'Wu-Tang Clan',
      ebay: 'Wu-Tang Clan vinyl',
      cdandlp: 'Wu-Tang Clan',
    },
    // 36 Chambers and the group's landmark solo albums have a well-
    // documented, active reissue history. Confident yes.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'The Wu-Tang Clan released Enter the Wu-Tang (36 Chambers) on Loud Records in 1993 and changed hip-hop permanently. Nine MCs from Staten Island, production from RZA built on chopped soul samples and martial arts movie audio — raw, cinematic, and unlike anything else in the game. Original Loud pressings are among the most sought-after records in hip-hop collecting.',
      'Wu-Tang Forever (1997) arrived as a double album and debuted at number one. The production had evolved: bigger, more layered, still unmistakably RZA. The W (2000) and Iron Flag (2001) followed. Each member\'s solo output added another layer to one of the most interconnected catalogs in rap — GZA\'s Liquid Swords, Raekwon\'s Only Built 4 Cuban Linx, Ghostface\'s Ironman, Method Man\'s Tical.',
      'Wu-Tang vinyl collecting is its own subculture. The clan\'s deal with Loud allowed members to sign solo deals with other labels, which means the catalog is spread across Loud, Def Jam, Epic, Elektra, and more. Original pressings of 36 Chambers, Liquid Swords, and Only Built 4 Cuban Linx are all serious grails. See also the Ol\' Dirty Bastard page for ODB solo collecting.',
    ],
    essentialRecords: [
      { title: 'Enter the Wu-Tang (36 Chambers)', year: 1993, label: 'Loud' },
      { title: 'Wu-Tang Forever', year: 1997, label: 'Loud / RCA' },
      { title: 'The W', year: 2000, label: 'Loud' },
      { title: 'GZA — Liquid Swords', year: 1995, label: 'Geffen' },
      { title: 'Raekwon — Only Built 4 Cuban Linx...', year: 1995, label: 'Loud' },
      { title: 'Ghostface Killah — Ironman', year: 1996, label: 'Epic' },
      { title: 'Method Man — Tical', year: 1994, label: 'Def Jam' },
      { title: 'Inspectah Deck — Uncontrolled Substance', year: 1999, label: 'Loud' },
    ],
    producerCredits: [
      'RZA — Enter the Wu-Tang, Wu-Tang Forever, The W, all solo albums',
      'True Master — contributed to Wu-Tang Forever onward',
      'Mathematics — The W, Iron Flag',
    ],
    seo: {
      title: 'Wu-Tang Clan Vinyl Records | Digging in the Sales Crates',
      description: 'Find Wu-Tang Clan vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop 36 Chambers, Wu-Tang Forever, and rare Loud Records pressings.',
    },
  },

  'madonna': {
    slug: 'madonna',
    name: 'Madonna',
    tagline: 'The most sampled woman in hip-hop. The most collectable pop catalog outside the Beatles.',
    genres: ['Pop', 'Dance', 'R&B'],
    searchTerms: {
      discogs: 'Madonna',
      ebay: 'Madonna vinyl',
      cdandlp: 'Madonna',
    },
    // Sire/Rhino has kept this catalog in active reissue. Confident yes.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Madonna\'s Sire Records catalog — from her 1983 debut through Like a Prayer (1989) — is one of the most actively traded pop catalogs in the vinyl market. Original Sire pressings, especially UK and German editions, command premiums over domestic US copies. Her 12" single catalog is enormous and widely collected: "Holiday," "Lucky Star," "Material Girl," "Like a Virgin," and dozens more.',
      'Like a Prayer (1989) is the critical and commercial peak for collectors. The original Sire pressing with the prayer book insert intact is the one to find. The album\'s production — Patrick Leonard and Prince each contributed — holds up as one of the best-sounding pop records of the decade.',
      'The hip-hop connection runs deep. Her vocal samples have appeared in tracks by Jay-Z, Missy Elliott, and others, and "Justify My Love" drew from industrial and hip-hop production techniques. For crate diggers, her 12" singles in VG+ or better condition are steady flips — buy at estate sales, sell on Discogs.',
    ],
    essentialRecords: [
      { title: 'Madonna', year: 1983, label: 'Sire' },
      { title: 'Like a Virgin', year: 1984, label: 'Sire' },
      { title: 'True Blue', year: 1986, label: 'Sire' },
      { title: 'Like a Prayer', year: 1989, label: 'Sire' },
      { title: 'The Immaculate Collection', year: 1990, label: 'Sire' },
      { title: 'Erotica', year: 1992, label: 'Maverick / Sire' },
      { title: 'Ray of Light', year: 1998, label: 'Maverick / Warner' },
    ],
    producerCredits: [
      'Nile Rodgers — Like a Virgin (1984)',
      'Patrick Leonard — True Blue, Like a Prayer',
      'Prince — "Love Song" on Like a Prayer',
      'William Orbit — Ray of Light (1998)',
    ],
    seo: {
      title: 'Madonna Vinyl Records | Digging in the Sales Crates',
      description: 'Find Madonna vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Like a Prayer, Like a Virgin, rare Sire pressings, and her massive 12" single catalog.',
    },
  },

  'john-coltrane': {
    slug: 'john-coltrane',
    name: 'John Coltrane',
    tagline: 'The sound of searching. Jazz\'s most collected saxophonist.',
    genres: ['Jazz', 'Spiritual Jazz', 'Hard Bop'],
    searchTerms: {
      discogs: 'John Coltrane',
      ebay: 'John Coltrane vinyl',
      cdandlp: 'John Coltrane',
    },
    // Blue Note, Atlantic, and Impulse! all run active reissue programs
    // (Craft Recordings among them) covering this exact catalog.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'John Coltrane recorded for three labels that define jazz collecting: Blue Note, Atlantic, and Impulse!. Each era sounds different, and each era\'s original pressings are chased hard. Blue Train (1958) is the Blue Note grail; originals with the deep groove and 47 West 63rd Street address routinely outperform reissues by 300 to 500 percent.',
      'The Atlantic years gave us Giant Steps and My Favorite Things; look for bullseye labels on the earliest pressings. The Impulse! era (A Love Supreme through the late spiritual work) is the most affordable entry point, with orange-and-black spine originals still surfacing at fair prices. RVG stamps in the dead wax mean Rudy Van Gelder cut the master.',
      'Coltrane\'s catalog is deep enough to collect for a lifetime, and liquid enough that prices are transparent. Know your pressing variants before paying collector money; the same title spans two figures to four depending on label address and dead wax.',
    ],
    essentialRecords: [
      { title: 'Blue Train', year: 1958, label: 'Blue Note' },
      { title: 'Giant Steps', year: 1960, label: 'Atlantic' },
      { title: 'My Favorite Things', year: 1961, label: 'Atlantic' },
      { title: 'A Love Supreme', year: 1965, label: 'Impulse!' },
      { title: 'Ballads', year: 1963, label: 'Impulse!' },
      { title: 'Crescent', year: 1964, label: 'Impulse!' },
    ],
    producerCredits: ['Alfred Lion (Blue Note)', 'Nesuhi Ertegun (Atlantic)', 'Bob Thiele (Impulse!)', 'Rudy Van Gelder (engineer)'],
    seo: {
      title: 'John Coltrane Vinyl Records | Digging in the Sales Crates',
      description: 'Find John Coltrane vinyl across Discogs, eBay, CDandLP, and Turntable Lab. Shop Blue Train, Giant Steps, A Love Supreme, and original Blue Note, Atlantic, and Impulse! pressings.',
    },
  },

  'eric-b-and-rakim': {
    slug: 'eric-b-and-rakim',
    name: 'Eric B. & Rakim',
    tagline: 'The blueprint. Every MC after 1987 is downstream.',
    genres: ['Hip-Hop', 'Golden Era'],
    searchTerms: {
      discogs: 'Eric B. & Rakim',
      ebay: 'Eric B Rakim vinyl',
      cdandlp: 'Eric B Rakim',
    },
    // Confirmed on Amazon and flipped 2026-09-17. Paid in Full and the
    // surrounding catalog are carried through major-label reissues.
    amazonEligible: true,
    bio: [
      'Rakim rewrote the rules of MCing: internal rhyme schemes, laid-back delivery, complexity that made everything before it sound simple. Over Eric B.\'s James Brown-heavy production, the duo cut four albums between 1987 and 1992 that anchor any Golden Era collection.',
      'Paid in Full (1987) is the essential document. Original Fourth & Broadway pressings are getting scarce in clean condition, and the earlier Zakia 12" of "Eric B. Is President" b/w "My Melody" (1986) is the real grail; original Zakia copies command serious money. The Coldcut "Seven Minutes of Madness" remix 12" of "Paid in Full" is its own collecting lane.',
      'The albums stayed in print through various reissues, so check labels and dead wax before paying original-pressing prices. The 12" singles catalog (I Know You Got Soul, Follow the Leader, Microphone Fiend) is an affordable way in and where a lot of the DJ history lives.',
    ],
    essentialRecords: [
      { title: 'Paid in Full', year: 1987, label: 'Fourth & Broadway' },
      { title: 'Follow the Leader', year: 1988, label: 'Uni' },
      { title: 'Let the Rhythm Hit \'Em', year: 1990, label: 'MCA' },
      { title: 'Don\'t Sweat the Technique', year: 1992, label: 'MCA' },
      { title: 'Eric B. Is President / My Melody 12"', year: 1986, label: 'Zakia' },
    ],
    producerCredits: ['Eric B.', 'Rakim', 'Large Professor (uncredited, Let the Rhythm Hit \'Em)'],
    seo: {
      title: 'Eric B. & Rakim Vinyl Records | Digging in the Sales Crates',
      description: 'Find Eric B. & Rakim vinyl across Discogs, eBay, CDandLP, and Turntable Lab. Shop Paid in Full, Follow the Leader, and the rare Zakia 12" pressings.',
    },
  },

  'boogie-down-productions': {
    slug: 'boogie-down-productions',
    name: 'Boogie Down Productions',
    tagline: 'South Bronx, 1986. KRS-One and Scott La Rock built the blueprint for conscious hip-hop.',
    genres: ['Hip-Hop', 'Golden Era'],
    searchTerms: {
      discogs: 'Boogie Down Productions',
      ebay: 'Boogie Down Productions vinyl',
      cdandlp: 'Boogie Down Productions',
    },
    // Confirmed on Amazon and flipped 2026-09-17. Criminal Minded and
    // By All Means Necessary reissues are carried.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Boogie Down Productions formed in the South Bronx in 1986 around KRS-One and DJ Scott La Rock. Their 1987 debut, Criminal Minded, is one of hip-hop\'s foundational records: raw, minimal, and built from James Brown breaks and dancehall reggae inflections that few rap records were using yet. Scott La Rock was murdered months after its release, at just 25 years old.',
      'KRS-One kept the group going, and By All Means Necessary (1988) turned BDP into hip-hop\'s most visible political voice. Its cover, a direct nod to a famous Malcolm X photograph, signaled the shift; "My Philosophy" and "Stop the Violence" became genre-defining statements. Ghetto Music: The Blueprint of Hip Hop and Edutainment followed, cementing KRS-One\'s reputation as "The Teacher."',
      'Original B-Boy Records pressings of Criminal Minded are the real grail here: hard to find in strong condition and expensive when they surface. The Jive-era albums, from By All Means Necessary through Sex and Violence, are more accessible entry points. KRS-One went fully solo after 1992, and Return of the Boom Bap (1993) is often collected alongside the BDP catalog as a continuation of the same body of work.',
    ],
    essentialRecords: [
      { title: 'Criminal Minded', year: 1987, label: 'B-Boy Records' },
      { title: 'By All Means Necessary', year: 1988, label: 'Jive' },
      { title: 'Ghetto Music: The Blueprint of Hip Hop', year: 1989, label: 'Jive' },
      { title: 'Edutainment', year: 1990, label: 'Jive' },
      { title: 'Sex and Violence', year: 1992, label: 'Jive' },
      { title: 'Return of the Boom Bap', year: 1993, label: 'Jive' },
    ],
    producerCredits: [
      'Scott La Rock — Criminal Minded (1987)',
      'KRS-One — self-produced, By All Means Necessary onward',
    ],
    seo: {
      title: 'Boogie Down Productions Vinyl Records | Digging in the Sales Crates',
      description: 'Find Boogie Down Productions and KRS-One vinyl across Discogs, eBay, CDandLP, and Turntable Lab. Shop Criminal Minded, By All Means Necessary, and rare B-Boy Records pressings.',
    },
  },

  'pete-rock': {
    slug: 'pete-rock',
    name: 'Pete Rock',
    tagline: 'The Soul Brother. Boom bap\'s most sampled sampler.',
    genres: ['Hip-Hop', 'Golden Era'],
    searchTerms: {
      discogs: 'Pete Rock',
      ebay: 'Pete Rock vinyl',
      cdandlp: 'Pete Rock',
    },
    // Confirmed on Amazon and flipped 2026-09-17. Mecca and the Soul
    // Brother is carried, including the Get On Down reissue.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Pete Rock is half of Pete Rock & CL Smooth and one of hip-hop\'s most influential producers, full stop. "They Reminisce Over You (T.R.O.Y.)," released April 2, 1992 as an Elektra 12" ahead of the album, is his signature: a tribute to Trouble T Roy of Heavy D & the Boyz, built from a loop of Tom Scott and The California Dreamers\' 1967 cover of Jefferson Airplane\'s "Today." Pete Rock flipped that same source two more times on the same album, on "Return of the Mecca" and "Skinz" — three different chops of one loop, and none of them sound repetitive.',
      'Mecca and the Soul Brother, the album built around T.R.O.Y., dropped June 9, 1992 on Elektra and is a cornerstone of golden-era boom bap: dense soul horns, drums mixed loud and dry. The Main Ingredient followed on November 8, 1994, also on Elektra — a tighter, moodier record and the duo\'s final album together, still underrated relative to Mecca.',
      'Pete Rock\'s solo debut, Soul Survivor, arrived November 10, 1998 on Loud/RCA, almost entirely self-produced. His outside production work runs deep too: he produced Nas\'s "The World Is Yours" (1994, Columbia), built from an Ahmad Jamal loop, and spent the mid-1990s on InI\'s Center of Attention, a shelved group album that finally surfaced in 2003 on BBE\'s Lost & Found: Hip Hop Underground Soul Classics. Deep-catalog territory for collectors chasing the full production discography, not just the CL Smooth albums.',
    ],
    essentialRecords: [
      { title: 'Pete Rock & CL Smooth — They Reminisce Over You (T.R.O.Y.) 12"', year: 1992, label: 'Elektra' },
      { title: 'Pete Rock & CL Smooth — Mecca and the Soul Brother', year: 1992, label: 'Elektra' },
      { title: 'Pete Rock & CL Smooth — The Main Ingredient', year: 1994, label: 'Elektra' },
      { title: 'Nas — The World Is Yours 12" (Pete Rock production)', year: 1994, label: 'Columbia' },
      { title: 'Soul Survivor', year: 1998, label: 'Loud / RCA' },
      { title: 'InI — Center of Attention (Lost & Found: Hip Hop Underground Soul Classics)', year: 2003, label: 'BBE' },
    ],
    producerCredits: [
      'Pete Rock — self-produced, Pete Rock & CL Smooth catalog and Soul Survivor',
      'Pete Rock — Nas, "The World Is Yours" (1994)',
      'Pete Rock — InI, Center of Attention (recorded mid-1990s, released 2003)',
    ],
    seo: {
      title: 'Pete Rock Vinyl Records | Digging in the Sales Crates',
      description: 'Find Pete Rock and Pete Rock & CL Smooth vinyl across Discogs, eBay, CDandLP, and Turntable Lab. Shop Mecca and the Soul Brother, T.R.O.Y., and rare Elektra pressings.',
    },
  },

  'marvin-gaye': {
    slug: 'marvin-gaye',
    name: 'Marvin Gaye',
    tagline: 'Motown\'s most fearless voice. Soul music\'s most sampled architect.',
    genres: ['Soul', 'R&B', 'Motown'],
    searchTerms: {
      discogs: 'Marvin Gaye',
      ebay: 'Marvin Gaye vinyl',
      cdandlp: 'Marvin Gaye',
    },
    partnerOverride: ['GOOD TASTE Records'],
    // Motown/Universal runs one of the most active reissue programs in
    // soul music, and What's Going On is a perennial vinyl reissue title.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Marvin Gaye signed to Motown\'s Tamla label at the start of the 1960s and built one of the label\'s defining voices: "How Sweet It Is (to Be Loved by You)," "Ain\'t That Peculiar," and 1968\'s "I Heard It Through the Grapevine" (written by Norman Whitfield and Barrett Strong) became the biggest-selling single in Motown\'s history at the time. He was also the label\'s most consistent duet partner, first with Tammi Terrell on "Ain\'t No Mountain High Enough" and "You\'re All I Need to Get By," then with Diana Ross on the 1973 album Diana & Marvin.',
      'What\'s Going On (1971) changed the terms entirely. Gaye pushed Motown to release it against resistance and became one of the first artists at the label to produce his own work, opening the door to Let\'s Get It On (1973), I Want You (1976), and Here, My Dear (1978), a raw, deeply personal record built around the end of his first marriage. These albums, along with the What\'s Going On single itself, are among the most sampled recordings in hip-hop and R&B production.',
      'Gaye left Motown for Columbia Records in 1982 and returned immediately with "Sexual Healing" and its album Midnight Love, his biggest commercial hit and a two-time Grammy winner. He was shot and killed by his father on April 1, 1984, the day before his 45th birthday. Original Tamla pressings from the Motown years, along with Columbia\'s Midnight Love, form the backbone of Marvin Gaye collecting; the Diana & Marvin duet album is a smaller but steadily traded corner of the same catalog.',
    ],
    essentialRecords: [
      { title: 'What\'s Going On', year: 1971, label: 'Tamla' },
      { title: 'Let\'s Get It On', year: 1973, label: 'Tamla' },
      { title: 'I Want You', year: 1976, label: 'Tamla' },
      { title: 'Here, My Dear', year: 1978, label: 'Tamla' },
      { title: 'Midnight Love', year: 1982, label: 'Columbia' },
      { title: 'Diana Ross & Marvin Gaye — Diana & Marvin', year: 1973, label: 'Motown' },
    ],
    producerCredits: [
      'Norman Whitfield — "I Heard It Through the Grapevine" (1968)',
      'Marvin Gaye — self-produced, What\'s Going On (1971) onward',
      'Marvin Gaye and Ed Townsend — Let\'s Get It On (1973)',
    ],
    seo: {
      title: 'Marvin Gaye Vinyl Records | Digging in the Sales Crates',
      description: 'Find Marvin Gaye vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop What\'s Going On, Let\'s Get It On, Midnight Love, and rare Tamla and Motown pressings.',
    },
  },

  'dj-quik': {
    slug: 'dj-quik',
    name: 'DJ Quik',
    tagline: 'Compton. He built the G-funk blueprint before anyone called it that.',
    genres: ['Hip-Hop', 'West Coast'],
    searchTerms: {
      discogs: 'DJ Quik',
      ebay: 'DJ Quik vinyl',
      cdandlp: 'DJ Quik',
    },
    // Confirmed on Amazon and flipped 2026-09-17. Quik Is the Name has
    // circulating reissues, overriding the earlier Profile-catalog doubt.
    amazonEligible: true,
    bio: [
      'David Blake, known everywhere as DJ Quik, released Quik Is the Name on Profile in January 1991, almost two years before The Chronic. The whole G-funk vocabulary is already on it: the high synth lead, the rolling bassline, the live-feel drums, the party-first Compton perspective. He produced all of it himself at twenty years old.',
      'He never stopped producing. Across Way 2 Fonky, Safe + Sound and Rhythm-al-ism he built a catalog that other West Coast records were measured against, and he spent the next three decades behind the boards for everyone from 2Pac to Jay-Z to Kendrick Lamar. Musicians who work with him tend to describe him as a bandleader more than a beatmaker.',
      'The collecting case is straightforward: Quik has never carried the Death Row markup despite getting there first. Original Profile pressings turn up at prices that look like mistakes next to comparable West Coast titles from the same years. Condition is the real hunt, because these were records people played rather than archived.',
    ],
    essentialRecords: [
      { title: 'Quik Is the Name', year: 1991, label: 'Profile' },
      { title: 'Way 2 Fonky', year: 1992, label: 'Profile' },
      { title: 'Safe + Sound', year: 1995, label: 'Profile' },
      { title: 'Rhythm-al-ism', year: 1998, label: 'Profile / Arista' },
      { title: 'Balance & Options', year: 2000, label: 'Arista' },
      { title: 'The Book of David', year: 2011, label: 'Mad Science' },
    ],
    producerCredits: [
      'DJ Quik, self-produced across his entire studio catalog',
      'Quik Is the Name (1991), produced start to finish at age twenty',
      'Later production for 2Pac, Snoop Dogg, Jay-Z and Kendrick Lamar',
    ],
    seo: {
      title: 'DJ Quik Vinyl Records | Digging in the Sales Crates',
      description: 'Find DJ Quik vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Quik Is the Name, Way 2 Fonky, Safe + Sound, Rhythm-al-ism, and original Profile Records pressings.',
    },
  },

  'fleetwood-mac': {
    slug: 'fleetwood-mac',
    name: 'Fleetwood Mac',
    tagline: 'The best-selling record in every bin, and the deadwax decides what it is worth.',
    genres: ['Rock', 'Pop'],
    searchTerms: {
      discogs: 'Fleetwood Mac',
      ebay: 'Fleetwood Mac vinyl',
      cdandlp: 'Fleetwood Mac',
    },
    // Warner/Rhino keeps Rumours and the surrounding catalog in constant
    // vinyl reissue. Confident yes.
    amazonEligible: true,
    turntablelabEligible: true,
    bio: [
      'Fleetwood Mac started in 1967 as a British blues band built around Peter Green, and became something else entirely once Lindsey Buckingham and Stevie Nicks joined in 1975. Both eras are worth digging. The blues records are scarcer; the Buckingham and Nicks records are everywhere, which is exactly what makes them interesting.',
      'Rumours (1977) is the one every store has. It sold in numbers that put a copy in nearly every American household with a turntable, and that ubiquity is why it belongs in a sample digger\'s crate as much as a rock collector\'s. Bone Thugs-N-Harmony built "Wind Blow" on "The Chain," and producers have been pulling from Warner Bros. rock of this era for decades precisely because the supply is endless.',
      'For collectors, Rumours is the clearest lesson in why pressing details matter more than catalog numbers. The US original is Warner Bros. BSK 3010, but Discogs documents multiple pressing plants under that same number, and they do not all sound alike. Two copies with identical jackets and labels can be a five dollar record and a serious one. Read the runout etchings, not the seller\'s title. We broke down the flip in [Bone Thugs Flipped "The Chain"](/blog/bone-thugs-fleetwood-mac-the-chain-sample/) and compared the 1977 originals with the 2021 and 2025 reissues in [Which Copy of Fleetwood Mac\'s Rumours Should You Actually Buy?](/blog/fleetwood-mac-rumours-vinyl-which-copy-to-buy/)',
    ],
    essentialRecords: [
      { title: 'Rumours', year: 1977, label: 'Warner Bros.' },
      { title: 'Fleetwood Mac', year: 1975, label: 'Reprise' },
      { title: 'Tusk', year: 1979, label: 'Warner Bros.' },
      { title: 'Mirage', year: 1982, label: 'Warner Bros.' },
      { title: 'Tango in the Night', year: 1987, label: 'Warner Bros.' },
      { title: 'Then Play On', year: 1969, label: 'Reprise' },
    ],
    producerCredits: [
      'Fleetwood Mac, Ken Caillat and Richard Dashut, Rumours (1977)',
      'Lindsey Buckingham, principal architect of the Tusk sessions (1979)',
      'Sampled by Bone Thugs-N-Harmony, "Wind Blow," from "The Chain"',
    ],
    seo: {
      title: 'Fleetwood Mac Vinyl Records | Digging in the Sales Crates',
      description: 'Find Fleetwood Mac vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Rumours, Tusk, Mirage, Tango in the Night, and original Warner Bros. and Reprise pressings.',
    },
  },

  'prince': {
    slug: 'prince',
    name: 'Prince',
    tagline: 'He played everything, owned everything, and outran every label he signed to.',
    genres: ['Funk', 'Rock', 'Pop'],
    searchTerms: {
      discogs: 'Prince',
      ebay: 'Prince vinyl LP record',
      cdandlp: 'Prince',
    },
    // Warner, Rhino and the estate's NPG imprint keep the catalog in
    // constant reissue, including the 2025 fortieth anniversary editions.
    // Confident yes.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Prince wrote, produced, arranged and mostly performed his own records from the start, and the catalog reflects a musician who never stopped moving. The Warner Bros. run from Dirty Mind in 1980 through Sign o\' the Times in 1987 covers minimal new wave funk, a stadium soundtrack, psychedelia and a sprawling double album in seven years.',
      'Original US pressings from that run are plentiful, which is good news for diggers. Purple Rain sold in the tens of millions, and 1999 and Around the World in a Day both went multi-platinum, so clean originals of the biggest titles still turn up in ordinary bins at ordinary prices. The scarcity sits elsewhere: the early Warner albums from before the breakthrough, promo and picture-disc variants, the Paisley Park era side projects, and the posthumous vault releases.',
      'Expect catalog-number inconsistency across the Warner titles. Multiple US plants handled the big sellers, and the label, sleeve and spine numbers do not always agree on the same copy. Around the World in a Day turns up as 25286-1, as 9 25286-1 and as WB 1-25286 depending on where you look, and none of those is wrong. Canadian, European, Japanese and Australian pressings circulate widely alongside the US ones, and the estate has kept remasters and anniversary editions coming since 2016, which keeps supply moving on the catalog titles.',
    ],
    essentialRecords: [
      { title: 'Dirty Mind', year: 1980, label: 'Warner Bros.' },
      { title: 'Controversy', year: 1981, label: 'Warner Bros.' },
      { title: '1999', year: 1982, label: 'Warner Bros.' },
      { title: 'Purple Rain', year: 1984, label: 'Warner Bros.' },
      { title: 'Around the World in a Day', year: 1985, label: 'Paisley Park / Warner Bros.' },
      { title: 'Parade', year: 1986, label: 'Paisley Park / Warner Bros.' },
      { title: 'Sign o\' the Times', year: 1987, label: 'Paisley Park / Warner Bros.' },
    ],
    producerCredits: [
      'Prince, producer on every record listed above',
      'The Revolution, billed from 1999 (1982) through Parade (1986)',
      'Bernie Grundman, mastering, Around the World in a Day (1985)',
    ],
    seo: {
      title: 'Prince Vinyl Records | Digging in the Sales Crates',
      description: 'Find Prince vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Purple Rain, 1999, Dirty Mind, Around the World in a Day, and Paisley Park era pressings.',
    },
  },

  'tool': {
    slug: 'tool',
    name: 'Tool',
    tagline: 'Late to vinyl, heavily bootlegged, and worth getting right the first time.',
    genres: ['Rock', 'Progressive Metal'],
    searchTerms: {
      // 'Tool' alone is a hardware query on eBay and a weak one on CDandLP.
      // Both are scoped deliberately. Discogs files the band as Tool (2)
      // and resolves the bare name correctly.
      discogs: 'Tool',
      ebay: 'Tool band vinyl LP record',
      cdandlp: 'Tool Lateralus Aenima',
    },
    // Deliberately NOT amazonEligible. Amazon's third-party marketplace is
    // one of the channels unofficial Tool pressings move through, and this
    // page's whole point is steering people away from those. Flip it to
    // true if the RCA-distributed reissues justify it later.
    amazonEligible: false,
    bio: [
      'Tool built one of the most devoted audiences in rock while treating physical releases as objects rather than product. Undertow arrived in 1993, \u00c6nima in 1996, Lateralus in 2001, 10,000 Days in 2006 and Fear Inoculum in 2019, a pace that gave every record years to settle into the catalog before the next one landed.',
      'The vinyl history is the collecting story. Several albums reached vinyl long after their CD release. Lateralus came out in 2001 and did not get an official vinyl pressing until 2005, a four-sided picture disc in a plastic gatefold. Fear Inoculum had no official vinyl at all until 2022, when an ultra deluxe five-LP boxset appeared at shows in February and a standard three-LP followed that August. That gap between demand and legitimate supply is exactly the vacuum bootleggers fill.',
      'Expect to sort through unofficial pressings on any Tool search. Discogs flags a large number of Lateralus and \u00c6nima releases as unofficial, many of them European and cosmetically convincing. Buy from sellers who photograph the dead wax, confirm the release carries a real Volcano or Tool Dissectional catalog number, and treat a picture disc priced well under the market as a warning rather than a find. Legitimate copies are expensive, so the cheap one is usually cheap for a reason.',
    ],
    essentialRecords: [
      { title: 'Opiate', year: 1992, label: 'Zoo Entertainment' },
      { title: 'Undertow', year: 1993, label: 'Zoo Entertainment' },
      { title: '\u00c6nima', year: 1996, label: 'Zoo Entertainment / Volcano' },
      { title: 'Lateralus', year: 2001, label: 'Volcano' },
      { title: '10,000 Days', year: 2006, label: 'Tool Dissectional / Volcano' },
      { title: 'Fear Inoculum', year: 2019, label: 'Tool Dissectional / Volcano / RCA' },
    ],
    producerCredits: [
      'Sylvia Massy, Undertow (1993)',
      'David Bottrill, \u00c6nima (1996), Lateralus (2001) and 10,000 Days (2006)',
      'Joe Barresi, Fear Inoculum (2019)',
    ],
    seo: {
      title: 'Tool Vinyl Records | Digging in the Sales Crates',
      description: 'Find Tool vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Lateralus, \u00c6nima, Undertow, 10,000 Days, and Fear Inoculum pressings, and learn to spot the bootlegs.',
    },
  },

  'blondie': {
    slug: 'blondie',
    name: 'Blondie',
    tagline: 'CBGB to the top of the Hot 100, and hip-hop has been sampling them ever since.',
    genres: ['Rock', 'New Wave', 'Punk'],
    searchTerms: {
      // 'Blondie' alone pulls the comic strip, dolls and hair products on
      // eBay, so that one is scoped. Discogs and CDandLP both resolve the
      // bare band name correctly.
      discogs: 'Blondie',
      ebay: 'Blondie vinyl LP record',
      cdandlp: 'Blondie',
    },
    // Capitol/UMe keep Parallel Lines and the surrounding Chrysalis catalog
    // in constant reissue, which is exactly the major-label-reissue case
    // this flag is for. Confident yes.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Blondie came out of the same downtown New York scene as the Ramones and Television, then did the thing none of their peers managed: they kept the art-damaged instincts and sold records anyway. Parallel Lines arrived September 8, 1978 on Chrysalis, catalog CHR 1192, cut at the Record Plant with Mike Chapman producing, and it turned a CBGB band into a global act. The Library of Congress added it to the National Recording Registry in 2024.',
      'For crate diggers the draw is the sample lineage. Timbaland built the rhythm bed of Missy Elliott\'s "Work It" on the intro synth from "Heart of Glass," and "Rapture" put a rapped verse on top of a number one pop single in 1981, with Fab 5 Freddy and Grandmaster Flash named in the lyric. Blondie were paying attention to what was happening uptown while most of their scene was not.',
      'The market is the surprise. Original US Chrysalis pressings of the big titles are plentiful and cheap, often under fifteen dollars for a clean copy, which is unusual for a band carrying this much cultural weight. One real collector detail on Parallel Lines: there are two "Heart of Glass" runtimes in circulation on the LP. Original pressings carry the 3:54 album version, and later pressings reportedly swapped in the roughly 5:50 disco version from March 1979 onward. Read the runtime printed on the label rather than trusting the seller. European, Canadian, Japanese and Australian pressings circulate widely alongside the US ones.',
    ],
    essentialRecords: [
      { title: 'Parallel Lines', year: 1978, label: 'Chrysalis' },
      { title: 'Blondie', year: 1976, label: 'Private Stock' },
      { title: 'Plastic Letters', year: 1978, label: 'Chrysalis' },
      { title: 'Eat to the Beat', year: 1979, label: 'Chrysalis' },
      { title: 'Autoamerican', year: 1980, label: 'Chrysalis' },
      { title: 'The Hunter', year: 1982, label: 'Chrysalis' },
    ],
    producerCredits: [
      'Richard Gottehrer, Blondie (1976) and Plastic Letters (1978)',
      'Mike Chapman, Parallel Lines (1978) through The Hunter (1982)',
      'Robert Fripp, guest guitar on "Fade Away and Radiate," Parallel Lines (1978)',
      'Sampled by Missy Elliott and Timbaland, "Work It," from "Heart of Glass"',
    ],
    seo: {
      title: 'Blondie Vinyl Records | Digging in the Sales Crates',
      description: 'Find Blondie vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Parallel Lines, Autoamerican, Eat to the Beat and original Chrysalis pressings, and learn which Heart of Glass runtime you are buying.',
    },
  },

  'gravediggaz': {
    slug: 'gravediggaz',
    name: 'Gravediggaz',
    tagline: 'Four Tommy Boy castoffs invented horrorcore, and RZA was in the group before most people knew his name.',
    genres: ['Hip-Hop', 'Horrorcore', 'Wu-Tang'],
    searchTerms: {
      discogs: 'Gravediggaz',
      ebay: 'Gravediggaz vinyl LP',
      cdandlp: 'Gravediggaz',
    },
    // Left false deliberately. 6 Feet Deep is genuinely in print through
    // reissue channels (Turntable Lab stocks the 2LP new), which is the
    // case for flipping this to true, but Amazon's own catalog for a Gee
    // Street title was NOT verified. Check an Amazon search before
    // switching it on.
    amazonEligible: false,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Gravediggaz were Prince Paul, RZA, Frukwan and Poetic, four artists who had all been dropped or sidelined by Tommy Boy and turned that grievance into a record. 6 Feet Deep landed August 9, 1994 on Gee Street and effectively invented horrorcore as a commercial proposition, though calling it a horror record undersells it. The graveyard imagery is a vehicle for satire aimed squarely at the industry that had just discarded them, and the jokes land.',
      'The production split is what collectors care about. Prince Paul handled the majority of the album and RZA produced three tracks, including "Nowhere to Run, Nowhere to Hide." This was 1994, the same year as the early Wu-Tang solo run, so 6 Feet Deep sits inside RZA\'s most productive stretch and almost never gets counted in it. Prince Paul and Frukwan had both come out of Stetsasonic, which explains the record\'s crate-dug looseness underneath the grime.',
      'Supply is good right now, which is not always true of 1994 hip-hop. The album has been repressed repeatedly, including Record Store Day and limited colored variants, so there is a real in-print entry point alongside the original Gee Street US pressing. Two things to check. The European edition was issued under a different and deliberately provocative title, so some European copies look like a separate record entirely and get priced as though they are. And several reissues carry label imprints other than Gee Street, so confirm which pressing a listing actually describes before paying original-pressing money for it.',
    ],
    essentialRecords: [
      { title: '6 Feet Deep', year: 1994, label: 'Gee Street' },
      { title: 'The Pick, the Sickle and the Shovel', year: 1997, label: 'Gee Street / V2' },
      { title: 'Nowhere to Run, Nowhere to Hide (12")', year: 1994, label: 'Gee Street' },
      { title: 'Diary of a Madman (12")', year: 1994, label: 'Gee Street' },
    ],
    producerCredits: [
      'Prince Paul, the majority of 6 Feet Deep (1994)',
      'RZA, three tracks on 6 Feet Deep (1994), including "Nowhere to Run, Nowhere to Hide"',
      'Prince Paul and Frukwan, previously members of Stetsasonic',
      'Poetic, group member through The Pick, the Sickle and the Shovel (1997); died 2001',
    ],
    seo: {
      title: 'Gravediggaz Vinyl Records | Digging in the Sales Crates',
      description: 'Find Gravediggaz vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop 6 Feet Deep original Gee Street pressings and reissues, plus The Pick, the Sickle and the Shovel.',
    },
  },
  'isaac-hayes': {
    slug: 'isaac-hayes',
    name: 'Isaac Hayes',
    tagline: 'He stretched soul until it became something else, and two generations of producers have been quarrying it ever since.',
    genres: ['Soul', 'Funk', 'Soundtrack'],
    searchTerms: {
      discogs: 'Isaac Hayes',
      ebay: 'Isaac Hayes vinyl LP record',
      cdandlp: 'Isaac Hayes',
    },
    // Craft Recordings and Concord keep the Stax/Enterprise catalog in constant
    // reissue, including a 180g AAA Small Batch cut of Hot Buttered Soul. A real
    // reissue house on a major catalog. Confident yes.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Isaac Hayes rebuilt soul on his own terms at Enterprise, the Stax subsidiary that gave him room to ignore the three-minute single. Hot Buttered Soul arrived in June 1969 with four tracks across forty-five minutes, taking "By the Time I Get to Phoenix" and "Walk On By" and stretching them past the point where they were still cover versions. Shaft followed in 1971 and won him an Academy Award. Black Moses came the same year and sprawled across two LPs.',
      'Hip-hop has been in this catalog for decades, and rarely through the famous tracks. The Dust Brothers built "The Sounds of Science" on Paul\'s Boutique around "Walk From Regio\'s," a cue buried in the Shaft soundtrack rather than the theme. Ghostface Killah took "Going in Circles" off Black Moses for "Malcolm." Both flips came from deep inside double albums, which is the useful lesson: the value here is in the track lists, not the covers.',
      'Two things to check before you buy. Hot Buttered Soul has plant variants: Discogs documents distinct Pitman and Monarch pressings of the 1969 Enterprise release under the same catalog number, ENS-1001, so on a record pressed this heavily the runout tells you more than the jacket does. And Black Moses, ENS-2-5003, came in a sleeve that unfolds into a cross-shaped poster, which buyers hung on the wall. The market is now full of listings for the discs with no cover and the cover with no discs, sold separately as art. Read the listing text before you pay for a complete copy.',
    ],
    essentialRecords: [
      { title: 'Hot Buttered Soul', year: 1969, label: 'Enterprise' },
      { title: 'Shaft', year: 1971, label: 'Enterprise' },
      { title: 'Black Moses', year: 1971, label: 'Enterprise' },
      { title: '...To Be Continued', year: 1970, label: 'Enterprise' },
      { title: 'The Isaac Hayes Movement', year: 1970, label: 'Enterprise' },
      { title: 'Joy', year: 1973, label: 'Enterprise' },
      { title: 'Tough Guys', year: 1974, label: 'Enterprise' },
    ],
    producerCredits: [
      'Isaac Hayes, writer, arranger and producer across the Enterprise run',
      'Sampled by the Beastie Boys, "The Sounds of Science," from "Walk From Regio\'s" on Shaft',
      'Sampled by Ghostface Killah, "Malcolm," from "Going in Circles" on Black Moses',
      '"Going in Circles" is itself a cover; the original is The Friends of Distinction, Grazin\' (1969)',
    ],
    seo: {
      title: 'Isaac Hayes Vinyl Records | Digging in the Sales Crates',
      description: 'Find Isaac Hayes vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Hot Buttered Soul, Shaft, Black Moses and original Enterprise pressings, and learn which Hot Buttered Soul plant variant you are buying.',
    },
  },

  'gang-starr': {
    slug: 'gang-starr',
    name: 'Gang Starr',
    tagline: 'Guru and Premier, and the cleanest argument in rap that the break matters more than the genre it came from.',
    genres: ['Hip-Hop', 'Golden Era', 'Jazz Rap'],
    searchTerms: {
      // 'Gangstarr' as one word is a common misspelling. Discogs files the group
      // as Gang Starr and resolves the correct spelling cleanly.
      discogs: 'Gang Starr',
      ebay: 'Gang Starr vinyl LP record',
      cdandlp: 'Gang Starr',
    },
    // Moment of Truth and The Ownerz were major-label releases and the catalog
    // is broadly back in print, with multiple current 2LP and 3LP editions in
    // retail. Less certain than a Warner rock catalog, so revisit if the Amazon
    // results look thin.
    amazonEligible: true,
    // Joe confirmed Turntable Lab stocks Gang Starr (October 2026). The TTL
    // button is opt-in; leave this off for any artist TTL does not carry.
    turntablelabEligible: true,
    bio: [
      'Gang Starr was Guru on the microphone and DJ Premier behind the board, and across five albums they made the most consistent case in rap for treating a record collection as raw material rather than a genre allegiance. Step in the Arena in 1991 and Daily Operation in 1992 set the template; Moment of Truth in 1998 is the one most people name first. Guru died in 2010, and Premier assembled One of the Best Yet from unreleased vocals in 2019.',
      'Premier is the reason this catalog belongs on a site about digging. "Beyond Comprehension," on Step in the Arena, is built on The Band\'s "Up on Cripple Creek," a 1969 Americana record that nobody was mining for breaks. That is the whole Premier method: the source does not have to be funk, or even be any good by its own lights, as long as four bars of it hit. "Jazz Thing," cut for the Mo\' Better Blues soundtrack in 1990, made the argument out loud.',
      'Supply is unusually friendly here. A good share of the catalog is currently in print on 2LP and 3LP, so there is a real entry point at normal retail prices alongside the original Chrysalis pressings of Step in the Arena and Daily Operation. That combination is rare for golden-era rap, where the usual choice is an expensive original or nothing. Check whether a listing describes an original Chrysalis pressing or one of the recent reissues before paying original money.',
    ],
    essentialRecords: [
      { title: 'Step in the Arena', year: 1991, label: 'Chrysalis' },
      { title: 'Daily Operation', year: 1992, label: 'Chrysalis' },
      { title: 'Hard to Earn', year: 1994, label: 'Chrysalis' },
      { title: 'Moment of Truth', year: 1998, label: 'Noo Trybe / Virgin' },
      { title: 'No More Mr. Nice Guy', year: 1989, label: 'Wild Pitch' },
      { title: 'The Ownerz', year: 2003, label: 'Virgin' },
      { title: 'One of the Best Yet', year: 2019, label: 'Gang Starr Enterprises' },
    ],
    producerCredits: [
      'DJ Premier, producer across the catalog',
      'Guru, vocals; died 2010',
      '"Beyond Comprehension" built on The Band, "Up on Cripple Creek" (1969)',
      '"Jazz Thing," recorded for the Mo\' Better Blues soundtrack (1990)',
    ],
    seo: {
      title: 'Gang Starr Vinyl Records | Digging in the Sales Crates',
      description: 'Find Gang Starr vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Step in the Arena, Daily Operation, Moment of Truth and Hard to Earn, on original Chrysalis pressings and current reissues.',
    },
  },

  'main-source': {
    slug: 'main-source',
    name: 'Main Source',
    tagline: 'Large Professor\'s first group, and the record where Nas showed up on wax before anyone knew his name.',
    genres: ['Hip-Hop', 'Golden Era', 'Queens'],
    searchTerms: {
      // 'Main Source' is two common words, so a bare eBay query can pull in
      // unrelated listings. Anchoring eBay to the album title keeps results on
      // the record. Check all three buttons on the live page after deploy.
      discogs: 'Main Source',
      ebay: 'Main Source Breaking Atoms',
      cdandlp: 'Main Source',
    },
    // Amazon confirmed by Joe on December 8, 2026 (a search for "Main Source
    // vinyl" returns the record), so the default search term is used.
    amazonEligible: true,
    // Turntable Lab stock confirmed in the site's own Turntable Lab search
    // feed on December 8, 2026.
    turntablelabEligible: true,
    bio: [
      'Main Source came together in 1989 around three producers: Toronto-born K-Cut and Sir Scratch, and Large Professor out of New York. Breaking Atoms, their only album with the original lineup, came out July 23, 1991 on Wild Pitch Records. It was built on an E-mu SP-1200 and leans on jazz and soul samples with layered percussion, and "Looking at the Front Door" reached number one on the Hot Rap Singles chart.',
      '"Live at the Barbeque" is the reason this record gets traced back to. It carries the first on-record appearance of Nas, alongside Joe Fatal and Akinyele, and that contribution was later sampled for Nas\'s Illmatic in 1994. Large Professor is the thread running forward from there: he produced three tracks on Illmatic, tying DJ Premier for the most credits on that album, and also worked with Mobb Deep, Kool G Rap, Akinyele and Pete Rock. Pete Rock co-produced one track on Breaking Atoms itself.',
      'Business conflicts broke up the original lineup before a second album was finished, and Large Professor went solo. The group played together again in Toronto on December 22, 2002, their first show in nearly a decade. For collectors the catalog is short, so the hunt is mostly one record. Breaking Atoms was reissued in 2008 through Fontana, so confirm whether a listing is the original 1991 Wild Pitch pressing or a later edition before paying original money.',
    ],
    essentialRecords: [
      { title: 'Breaking Atoms', year: 1991, label: 'Wild Pitch' },
    ],
    producerCredits: [
      'Large Professor, primary producer of Breaking Atoms (1991)',
      'Pete Rock, co-producer of one track on Breaking Atoms',
      '"Live at the Barbeque" carries the first on-record appearance of Nas',
      'Large Professor, three tracks on Nas, Illmatic (1994)',
      'Toronto-born K-Cut and Sir Scratch, the other founding producers',
    ],
    seo: {
      title: 'Main Source Vinyl Records | Digging in the Sales Crates',
      description: 'Find Main Source vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Breaking Atoms, the 1991 Wild Pitch album with Nas\'s first recorded verse on "Live at the Barbeque."',
    },
  },

  'the-band': {
    slug: 'the-band',
    name: 'The Band',
    tagline: 'Five musicians, one Capitol rhythm section, and the roots-rock record that DJ Premier and the Beastie Boys both went digging in.',
    genres: ['Rock', 'Roots Rock', 'Americana'],
    searchTerms: {
      // 'The Band' alone is two of the most common words in a record listing, so
      // a bare query returns every band on earth. Pairing the name with an album
      // title ("The Band The Band", the 1969 self-titled record) keeps results on
      // the right catalog, confirmed by testing the live searches. To steer a
      // button at a different album, swap in its title (Music from Big Pink,
      // Stage Fright, Rock of Ages, The Last Waltz).
      discogs: 'The Band The Band',
      ebay: 'The Band The Band vinyl LP',
      cdandlp: 'The Band',
    },
    // CDandLP's q= search matches "band" anywhere and fills with J. Geils Band.
    // Its artist search (a=) is exact, so this page uses a fixed link instead.
    // Same idea as ebayUrlOverride above. ArtistPage.jsx must read this field.
    cdandlpUrlOverride: 'https://www.cdandlp.com/search/?a=The+Band&affilie=digginginthesalescrates&utm_source=digginginthesalescrates.com&utm_medium=link&utm_campaign=affiliation',
    // Turntable Lab has nothing by The Band, so the button stays off here.
    turntablelabEligible: false,
    // Turned on October 7, 2026 after Joe confirmed an Amazon listing for The
    // Band. The site builds the Amazon button from a search query plus the
    // Associates tag, so it cannot take a fixed link. A bare "The Band vinyl"
    // query is too generic, hence the override. Test the button after deploy.
    amazonEligible: true,
    amazonSearchTerm: 'The Band Music from Big Pink vinyl',
    bio: [
      'The Band was Robbie Robertson, Levon Helm, Rick Danko, Richard Manuel and Garth Hudson, four Canadians and one Arkansan who spent the early 1960s as Ronnie Hawkins\' backing group and then as Bob Dylan\'s band on the road in 1965 and 1966. Music from Big Pink arrived in 1968 on Capitol and carried "The Weight." The self-titled album followed in September 1969, and it is the one collectors and producers keep returning to.',
      'That second album is where hip-hop comes in. "Up on Cripple Creek" supplied the rhythm track for Gang Starr\'s "Beyond Comprehension" on Step in the Arena in 1991, and the Beastie Boys worked a replayed piece of its vocals into "High Plains Drifter" on Paul\'s Boutique. Nobody was mining a Woodstock-era Americana record for breaks, which is exactly why the groove still sounds fresh under a drum machine. Levon Helm\'s drumming is the reason it works.',
      'The catalog runs through Stage Fright in 1970 and Cahoots in 1971, the live Rock of Ages in 1972, and The Last Waltz, the 1978 three-LP farewell on Warner Bros. Helm, Danko and Manuel are gone, and Robertson died in 2023. For collectors, the trap is the budget line. In 1980 Capitol reissued the self-titled album in its 16000 Series with two tracks cut, "When You Awake" and "King Harvest (Has Surely Come)." Read the track list before you assume you are getting the complete record.',
    ],
    essentialRecords: [
      { title: 'The Band', year: 1969, label: 'Capitol' },
      { title: 'Music from Big Pink', year: 1968, label: 'Capitol' },
      { title: 'Stage Fright', year: 1970, label: 'Capitol' },
      { title: 'Cahoots', year: 1971, label: 'Capitol' },
      { title: 'Rock of Ages', year: 1972, label: 'Capitol' },
      { title: 'The Last Waltz', year: 1978, label: 'Warner Bros.' },
    ],
    producerCredits: [
      '"Up on Cripple Creek" (1969), rhythm track sampled for Gang Starr, "Beyond Comprehension" (1991)',
      '"Up on Cripple Creek" vocals replayed in Beastie Boys, "High Plains Drifter" (1989)',
      'Levon Helm, drums and vocals; died 2012',
      'Robbie Robertson, guitar and principal songwriter; died 2023',
    ],
    seo: {
      title: 'The Band Vinyl Records | Digging in the Sales Crates',
      description: 'Find The Band vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop The Band, Music from Big Pink and The Last Waltz, plus the Capitol album behind Gang Starr\'s "Beyond Comprehension."',
    },
  },

  'beastie-boys': {
    slug: 'beastie-boys',
    name: 'Beastie Boys',
    tagline: 'Three New Yorkers, two landmark records, and a sample trail that runs from Mountain and the Incredible Bongo Band to Isaac Hayes and The Band.',
    genres: ['Hip-Hop', 'Golden Era', 'Alternative Hip-Hop'],
    searchTerms: {
      discogs: 'Beastie Boys Paul\'s Boutique',
      ebay: 'Beastie Boys Paul\'s Boutique vinyl LP',
      cdandlp: 'Beastie Boys',
    },
    // Turntable Lab carries Paul's Boutique new (LP and 180g 2LP, confirmed in a
    // live search on November 3, 2026). Amazon confirmed by Joe on December 8,
    // 2026 ("Beastie Boys vinyl"), so both buttons are on.
    turntablelabEligible: true,
    amazonEligible: true,
    bio: [
      'The Beastie Boys came out of New York and made two records that collectors keep returning to. Licensed to Ill arrived on Def Jam and Columbia on November 15, 1986, produced by Rick Rubin. It leaned on rock records, among them the Led Zeppelin drums under "Rhymin & Stealin." Paul\'s Boutique followed on Capitol on July 25, 1989, produced by the Dust Brothers.',
      'Paul\'s Boutique is the one that matters for crate diggers. It is built almost entirely from samples; Wikipedia counts 105 songs sampled across the album. It was a commercial disappointment on release, peaking at number 14 on the Billboard 200, and it was later certified double platinum. The trail leads to records you can actually buy: "[Looking Down the Barrel of a Gun](/blog/beastie-boys-looking-down-the-barrel-of-a-gun-sample/)" rests on the Incredible Bongo Band\'s "Last Bongo in Belgium" and Mountain\'s "Mississippi Queen," and our [Isaac Hayes post](/blog/isaac-hayes-beastie-boys-ghostface-sample-dig/) covers the Shaft cue behind "The Sounds of Science."',
      'The group also worked a replayed piece of [The Band](/artists/the-band/)\'s "Up on Cripple Creek" into "High Plains Drifter." For collectors the practical news is that Paul\'s Boutique has been reissued repeatedly, with current LP and 180g 2LP editions in retail, so a first pressing is a choice and not a requirement. Check the Discogs entry against your label and runout before you pay original money.',
    ],
    essentialRecords: [
      { title: 'Paul\'s Boutique', year: 1989, label: 'Capitol' },
      { title: 'Licensed to Ill', year: 1986, label: 'Def Jam / Columbia' },
    ],
    producerCredits: [
      '"Looking Down the Barrel of a Gun" (1989) built on the Incredible Bongo Band, "Last Bongo in Belgium" (1973), and Mountain, "Mississippi Queen" (1970)',
      '"The Sounds of Science" (1989) built on an Isaac Hayes cue from Shaft (see our Isaac Hayes post)',
      '"High Plains Drifter" (1989) replays vocals from The Band, "Up on Cripple Creek" (1969)',
      'The Dust Brothers, producers of Paul\'s Boutique',
    ],
    seo: {
      title: 'Beastie Boys Vinyl Records | Digging in the Sales Crates',
      description: 'Find Beastie Boys vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Paul\'s Boutique and Licensed to Ill, and follow the samples back to Mountain, the Incredible Bongo Band and Isaac Hayes.',
    },
  },

  'czarface': {
    slug: 'czarface',
    name: 'Czarface',
    tagline: 'Inspectah Deck of Wu-Tang Clan with 7L and Esoteric: a comic-book rap group with a long vinyl run, from the 2013 debut to MF DOOM, Ghostface and the new Frankie Pulitzer LP.',
    genres: ['Hip-Hop', 'Underground Hip-Hop', 'Boom Bap'],
    searchTerms: {
      discogs: 'Czarface',
      ebay: 'Czarface vinyl LP',
      cdandlp: 'Czarface',
    },
    // Turntable Lab carries several Czarface LPs new (Meets Ghostface, Meets Metal Face,
    // A Fistful of Peril, Super What?, Czarmageddon!, confirmed in a live search on
    // November 9, 2026). Amazon confirmed by Joe on December 8, 2026 ("Czarface
    // vinyl"), so both buttons are on.
    turntablelabEligible: true,
    amazonEligible: true,
    // DJ 7L's shop, Soundtracks Beverly, is excluded from the general partner
    // rotation (no direct-purchase link), so it is pinned here on purpose.
    partnerOverride: ['Soundtracks Beverly'],
    bio: [
      'Czarface formed in 2013 when 7L and Esoteric teamed up with Wu-Tang Clan\'s Inspectah Deck. The debut, Czarface, came out February 19, 2013 on Brick Records, and the group has kept to a steady release schedule since, with albums that lean on a comic-book world and hard drums.',
      'The records collectors chase are the collaborations. Czarface Meets Metal Face (2018) and Super What? (2021) were recorded with MF DOOM, and Czarface Meets Ghostface (2019) with Ghostface Killah. The newest is Czarface Meets Frankie Pulitzer, dated August 28, 2026 on Silver Age, with guests including Busta Rhymes, Method Man (on "Mad Technology," per the retailer tracklist) and El-P. Before it came "Knull & Void," a pink-vinyl 12-inch from the Venom: The Last Dance soundtrack with Method Man and Frankie Pulitzer, which sold out at the retailers we checked. Our [buying guide](/blog/czarface-vinyl-collecting-guide/) lists what each one cost in our search.',
      'For collectors the practical news is that most of the catalog is easy to find new. Turntable Lab carried several of the albums in our November 9 search, so a copy is a price decision and not a hunt. Check any Discogs pressing against its label details before you pay for a limited or repress edition. DJ 7L\'s own record shop, Soundtracks in Beverly, MA, is one of our featured Stores We Dig and is pinned below. Inspectah Deck\'s other group is on our [Wu-Tang Clan page](/artists/wu-tang-clan/), and the DOOM records pair with our [MF DOOM page](/artists/mf-doom/).',
    ],
    essentialRecords: [
      { title: 'Czarface', year: 2013, label: 'Brick Records' },
      { title: 'A Fistful of Peril', year: 2016, label: 'Silver Age' },
      { title: 'Czarface Meets Metal Face', year: 2018, label: 'Silver Age' },
      { title: 'Czarface Meets Ghostface', year: 2019, label: 'Silver Age' },
      { title: 'Knull & Void (feat. Method Man & Frankie Pulitzer)', year: 2025, label: 'Silver Age' },
      { title: 'Czarface Meets Frankie Pulitzer', year: 2026, label: 'Silver Age' },
    ],
    producerCredits: [
      'Inspectah Deck of Wu-Tang Clan, with 7L and Esoteric, the group formed in 2013',
      'Czarface Meets Metal Face (2018) and Super What? (2021), recorded with MF DOOM',
      'Czarface Meets Ghostface (2019), recorded with Ghostface Killah',
      '"Knull & Void" (2025 12-inch, from Venom: The Last Dance), featuring Method Man and Frankie Pulitzer',
      'Czarface Meets Frankie Pulitzer (2026), with guests Busta Rhymes, Method Man and El-P',
    ],
    seo: {
      title: 'Czarface Vinyl Records | Digging in the Sales Crates',
      description: 'Find Czarface vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Czarface Meets Ghostface, Metal Face and Frankie Pulitzer, from Inspectah Deck, 7L and Esoteric.',
    },
  },

  'led-zeppelin': {
    slug: 'led-zeppelin',
    name: 'Led Zeppelin',
    tagline: 'Every bin has them, and hip-hop keeps going back to the same Bonham break.',
    genres: ['Rock', 'Hard Rock', 'Blues Rock'],
    searchTerms: {
      discogs: 'Led Zeppelin',
      ebay: 'Led Zeppelin vinyl LP',
      cdandlp: 'Led Zeppelin',
    },
    // Atlantic/Rhino keeps the catalog in constant vinyl reissue (2014 Jimmy
    // Page remasters, the 2023 Atlantic 75 clear IV). Same reasoning as
    // Fleetwood Mac: confident yes on Amazon. Turntable Lab carried II, III,
    // Houses of the Holy, Physical Graffiti and the Atlantic 75 IV in our
    // November 24, 2026 site search, so its button stays on.
    amazonEligible: true,
    amazonSearchTerm: 'led zeppelin vinyl',
    turntablelabEligible: true,
    bio: [
      'Led Zeppelin formed in London in 1968: Robert Plant on vocals, Jimmy Page on guitar, John Paul Jones on bass and keyboards, and John Bonham on drums. They signed to Atlantic that November, launched their own Swan Song label in 1974, and split in December 1980 after Bonham\'s death that September. Nine studio albums came out of those twelve years, and every one of them is still easy to find.',
      'For crate diggers, the record is Led Zeppelin IV (Atlantic, November 8, 1971). Bonham\'s drums on "When the Levee Breaks" were recorded in the lobby of Headley Grange with two microphones hung above the staircase, and nobody has matched that sound in a studio since. The Beastie Boys put the break under "Rhymin & Stealin" on Licensed to Ill, Dr. Dre used it on "Lyrical Gangbang," and Björk built "Army of Me" on it. The Beasties also took the riff from "The Ocean" for "She\'s Crafty," and Puff Daddy\'s "Come with Me" is built on "Kashmir," with Page playing guitar on it.',
      'For collectors, the catalog number is only the start. The US original of IV is Atlantic SD 7208, but Discogs lists 27 different 1971 US variants under that one number, split by pressing plant. The UK original is 2401012 on the plum Atlantic label. K 50008 is a later UK number, and Discogs flags a 2014 European "K 50008" LP as unofficial. Read the runouts before you pay original money. We compared the originals with the 2014 Page remaster and the Atlantic 75 clear edition in [Which Copy of Led Zeppelin IV Should You Actually Buy?](/blog/led-zeppelin-iv-which-copy-to-buy/), and the Beastie Boys side of the story is on our [Beastie Boys page](/artists/beastie-boys/).',
    ],
    essentialRecords: [
      { title: 'Led Zeppelin IV', year: 1971, label: 'Atlantic' },
      { title: 'Led Zeppelin II', year: 1969, label: 'Atlantic' },
      { title: 'Led Zeppelin', year: 1969, label: 'Atlantic' },
      { title: 'Led Zeppelin III', year: 1970, label: 'Atlantic' },
      { title: 'Houses of the Holy', year: 1973, label: 'Atlantic' },
      { title: 'Physical Graffiti', year: 1975, label: 'Swan Song' },
    ],
    producerCredits: [
      'Jimmy Page, credited on the 2014 reissues as "Remastered & Produced by Jimmy Page"',
      '"When the Levee Breaks" (1971) drums sampled by Beastie Boys, "Rhymin & Stealin" (1986)',
      '"When the Levee Breaks" also sampled by Dr. Dre, "Lyrical Gangbang" (1992), and Björk, "Army of Me"',
      '"The Ocean" (1973) riff used by Beastie Boys, "She\'s Crafty" (1986)',
      '"Kashmir" (1975) built into Puff Daddy, "Come with Me" (1998), with Jimmy Page on guitar',
    ],
    seo: {
      title: 'Led Zeppelin Vinyl Records | Digging in the Sales Crates',
      description: 'Find Led Zeppelin vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Led Zeppelin IV, II, Houses of the Holy and Physical Graffiti, from 1971 originals to the 2014 Jimmy Page remasters.',
    },
  },

  'a-tribe-called-quest': {
    slug: 'a-tribe-called-quest',
    name: 'A Tribe Called Quest',
    tagline: 'Queens, the Native Tongues, three Jive records every collection needs, and a farewell that went to number one.',
    genres: ['Hip-Hop', 'Golden Era', 'Jazz Rap'],
    searchTerms: {
      discogs: 'A Tribe Called Quest',
      ebay: 'A Tribe Called Quest vinyl LP',
      cdandlp: 'A Tribe Called Quest',
    },
    // Turntable Lab carries Midnight Marauders, People's Instinctive Travels and
    // Anthology new (confirmed in a live search on November 24, 2026), so its
    // button stays on. The catalog is a Jive/Sony major-label catalog with
    // current represses, which meets the amazonEligible rule above. Amazon
    // listings showed up in web search but the pages could not be opened to
    // confirm stock; flip to false if the button lands on nothing.
    amazonEligible: true,
    amazonSearchTerm: 'a tribe called quest vinyl',
    turntablelabEligible: true,
    bio: [
      'A Tribe Called Quest formed in Queens, New York in 1985: Q-Tip, Phife Dawg, Ali Shaheed Muhammad and Jarobi White. In 1988 they co-founded the Native Tongues collective with the Jungle Brothers, De La Soul, Queen Latifah and Monie Love. Jarobi left during the Low End Theory sessions in 1991, and the trio that remained made the records collectors chase.',
      'The run on Jive is the core of any hip-hop shelf: People\'s Instinctive Travels and the Paths of Rhythm (April 17, 1990), The Low End Theory (September 24, 1991) and Midnight Marauders (November 9, 1993). The samples lead straight to other crates. "Can I Kick It?" is built on Lou Reed\'s "Walk on the Wild Side," "Electric Relaxation" on Ronnie Foster\'s "Mystic Brew," and "Award Tour" on Weldon Irvine\'s "We Gettin\' Down." Beats, Rhymes and Life (1996) went to number one, with J Dilla in the production mix; we covered it in [Beats, Rhymes and Life Turns 30](/blog/beats-rhymes-and-life-30th-anniversary/), and there is more on our [J Dilla page](/artists/j-dilla/).',
      'Phife Dawg died on March 22, 2016. The group finished We Got It from Here... Thank You 4 Your Service anyway, and it came out on Epic on November 11, 2016, debuting at number one on the Billboard 200. They entered the Rock and Roll Hall of Fame in 2024. For buyers, the classics are in print: Midnight Marauders, People\'s Instinctive Travels and Anthology were all new at Turntable Lab when we checked on November 24, 2026. The black Low End Theory 2LP was sold out there, and colored represses of Midnight Marauders and The Low End Theory were on pre-order with an estimated early March 2027 ship date. The US original Midnight Marauders is Jive 01241-41490-1 on Discogs; match the label and runout before you pay original money.',
    ],
    essentialRecords: [
      { title: 'The Low End Theory', year: 1991, label: 'Jive' },
      { title: 'Midnight Marauders', year: 1993, label: 'Jive' },
      { title: 'People\'s Instinctive Travels and the Paths of Rhythm', year: 1990, label: 'Jive' },
      { title: 'Beats, Rhymes and Life', year: 1996, label: 'Jive' },
      { title: 'The Love Movement', year: 1998, label: 'Jive' },
      { title: 'We Got It from Here... Thank You 4 Your Service', year: 2016, label: 'Epic' },
    ],
    producerCredits: [
      '"Can I Kick It?" (1990) built on Lou Reed, "Walk on the Wild Side"',
      '"Electric Relaxation" (1993) built on Ronnie Foster, "Mystic Brew"',
      '"Award Tour" (1993) built on Weldon Irvine, "We Gettin\' Down" (1975)',
      'Beats, Rhymes and Life (1996), with J Dilla in the production mix',
      'Native Tongues co-founders, 1988, with the Jungle Brothers and De La Soul',
    ],
    seo: {
      title: 'A Tribe Called Quest Vinyl Records | Digging in the Sales Crates',
      description: 'Find A Tribe Called Quest vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop The Low End Theory, Midnight Marauders and People\'s Instinctive Travels, from Jive originals to current represses.',
    },
  },

  'bob-james': {
    slug: 'bob-james',
    name: 'Bob James',
    tagline: 'The CTI keyboardist behind "Nautilus" and "Take Me to the Mardi Gras," two of the most-flipped records in hip-hop.',
    genres: ['Jazz', 'Jazz-Funk', 'Fusion'],
    searchTerms: {
      discogs: 'Bob James',
      ebay: 'Bob James vinyl LP',
      cdandlp: 'Bob James',
    },
    // Turntable Lab carries the 2026 Ace Records reissue of One (listed at
    // $30.95 on November 30, 2026). Amazon confirmed by Joe on December 8, 2026
    // ("Bob James vinyl"), so both buttons are on.
    turntablelabEligible: true,
    amazonEligible: true,
    bio: [
      'Bob James was born on Christmas Day, 1939, in Marshall, Missouri. Mercury released his first album, Bold Conceptions, in 1963, produced by Quincy Jones. Creed Taylor later brought him to CTI as a producer, arranger and studio musician, and his own CTI albums followed: One (1974), Two (1975), Three (1976) and BJ4 (1977). After that he started his own label, Tappan Zee, with releases through Columbia, and Touchdown (1978) gave us "Angela," the theme from Taxi.',
      'For crate diggers, those first CTI records are the whole story. Wikipedia says his early albums have been sampled often, with "Nautilus" and "Take Me to the Mardi Gras" leading the field. "Nautilus," the closing track on One, sits under Ghostface Killah\'s "Daytona 500," A Tribe Called Quest\'s "Clap Your Hands" and Pete Rock & CL Smooth\'s "Sun Won\'t Come Out." The bells and drums that open "Take Me to the Mardi Gras," his Paul Simon cover on Two, became a basic break beat, and Run-DMC used it on "Peter Piper." "Westchester Lady" from Three turned up in DJ Jazzy Jeff & the Fresh Prince\'s "Here We Go Again."',
      'For buyers, the CTI albums were charting jazz records (One and Two both reached number two on Billboard\'s jazz albums chart), so originals are not scarce. Pay for condition, and check the label against the Discogs entry before you pay collector money. One is back in print from Ace Records, and we covered which copy to buy in [Bob James\' One: The 1974 Jazz Record Hip-Hop Can\'t Stop Flipping](/blog/bob-james-one-nautilus-crate-spotlight/). The flips lead to our [A Tribe Called Quest](/artists/a-tribe-called-quest/), [Pete Rock](/artists/pete-rock/) and [Wu-Tang Clan](/artists/wu-tang-clan/) pages.',
    ],
    essentialRecords: [
      { title: 'One', year: 1974, label: 'CTI' },
      { title: 'Two', year: 1975, label: 'CTI' },
      { title: 'Three', year: 1976, label: 'CTI' },
      { title: 'BJ4', year: 1977, label: 'CTI' },
      { title: 'Touchdown', year: 1978, label: 'Tappan Zee' },
    ],
    producerCredits: [
      '"Nautilus" (One, 1974) sampled by Ghostface Killah, "Daytona 500" (1996)',
      '"Nautilus" also sampled by A Tribe Called Quest, "Clap Your Hands" (1993), and Pete Rock & CL Smooth, "Sun Won\'t Come Out" (1994)',
      '"Take Me to the Mardi Gras" (Two, 1975) break used by Run-DMC, "Peter Piper"',
      '"Westchester Lady" (Three, 1976) sampled by DJ Jazzy Jeff & the Fresh Prince, "Here We Go Again"',
      'Creed Taylor produced One and Two at CTI, engineered by Rudy Van Gelder',
    ],
    seo: {
      title: 'Bob James Vinyl Records | Digging in the Sales Crates',
      description: 'Find Bob James vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop One, Two, Three and Touchdown, the CTI records behind "Nautilus" and "Take Me to the Mardi Gras."',
    },
  },

  'eazy-e': {
    slug: 'eazy-e',
    name: 'Eazy-E',
    tagline: 'The Compton rapper who started Ruthless Records, fronted N.W.A., and borrowed a Bootsy chant for "We Want Eazy."',
    genres: ['Hip-Hop', 'West Coast', 'Gangsta Rap'],
    searchTerms: {
      discogs: 'Eazy-E',
      ebay: 'Eazy-E vinyl LP',
      cdandlp: 'Eazy-E',
    },
    // Amazon confirmed by Joe on December 8, 2026: it carries Eazy-Duz-It on
    // vinyl and nothing else, so the search is pinned to that album.
    amazonEligible: true,
    amazonSearchTerm: 'Eazy-E Eazy-Duz-It vinyl',
    bio: [
      'Eazy-E was born Eric Lynn Wright on September 7, 1964, in Compton, California. He founded Ruthless Records in 1987 with Jerry Heller as his business partner, and he was a member of N.W.A. alongside Dr. Dre, Ice Cube, DJ Yella and MC Ren. N.W.A. and the Posse came out on November 6, 1987, collecting material first issued as singles on Macola.',
      'His solo debut, Eazy-Duz-It, arrived on Ruthless and Priority in November 1988, produced almost entirely by Dr. Dre and DJ Yella. It went double platinum. The third single, "We Want Eazy," borrows heavily from Bootsy\'s Rubber Band\'s "Ahh... The Name Is Bootsy, Baby" (1977), and Bootsy turns up at the end of the video in exchange for the sample. We covered both records in [Before "We Want Eazy," There Was "We Want Bootsy"](/blog/eazy-e-we-want-eazy-bootsy-sample/).',
      'Eazy-E died on March 26, 1995, at 30. Str8 off tha Streetz of Muthaphukkin Compton followed in January 1996. For buyers, Eazy-Duz-It sold in the millions, so copies are not scarce; check the label against the Discogs entry and read the condition grade before you pay up. The source side of his biggest flip lives on our [Bootsy Collins](/artists/bootsy-collins/) page.',
    ],
    essentialRecords: [
      { title: 'N.W.A. and the Posse', year: 1987, label: 'Macola' },
      { title: 'Eazy-Duz-It', year: 1988, label: 'Ruthless / Priority' },
      { title: '5150: Home 4 tha Sick (EP)', year: 1992, label: 'Ruthless / Priority' },
      { title: 'It\'s On (Dr. Dre) 187um Killa (EP)', year: 1993, label: 'Ruthless / Relativity / Epic' },
      { title: 'Str8 off tha Streetz of Muthaphukkin Compton', year: 1996, label: 'Ruthless / Relativity / Epic' },
    ],
    producerCredits: [
      '"We Want Eazy" (Eazy-Duz-It, 1988) samples Bootsy\'s Rubber Band, "Ahh... The Name Is Bootsy, Baby" (1977)',
      'Eazy-Duz-It produced by Dr. Dre and DJ Yella; "We Want Eazy" written by The D.O.C.',
    ],
    seo: {
      title: 'Eazy-E Vinyl Records | Digging in the Sales Crates',
      description: 'Find Eazy-E vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Eazy-Duz-It, N.W.A. and the Posse and the "We Want Eazy" 12-inch.',
    },
  },

  'bootsy-collins': {
    slug: 'bootsy-collins',
    name: 'Bootsy Collins',
    tagline: 'The star-glasses bassist from the J.B.\'s and P-Funk whose "We want Bootsy!" chant became "We Want Eazy."',
    genres: ['Funk', 'P-Funk', 'Soul'],
    searchTerms: {
      discogs: 'Bootsy\'s Rubber Band',
      ebay: 'Bootsy Collins vinyl LP',
      cdandlp: 'Bootsy Collins',
    },
    // Amazon left off until Joe confirms current Bootsy's Rubber Band vinyl
    // listings; flip amazonEligible to true and add an amazonSearchTerm then.
    amazonEligible: false,
    bio: [
      'Bootsy Collins was born William Earl Collins on October 26, 1951, in Cincinnati, Ohio. In March 1970 his band, the Pacemakers, became James Brown\'s backing band, the J.B.\'s, and they lasted about 11 months with Brown. From there he joined George Clinton\'s Parliament-Funkadelic collective, and in 1997 he went into the Rock and Roll Hall of Fame with 15 other P-Funk members.',
      'His own records came as Bootsy\'s Rubber Band on Warner Bros.: Stretchin\' Out in Bootsy\'s Rubber Band (1976), Ahh... The Name Is Bootsy, Baby! (1977), Bootsy? Player of the Year (1978) and This Boot Is Made for Fonk-N (1979). Ahh... The Name Is Bootsy, Baby! topped Billboard\'s R&B albums chart, and so did Player of the Year, whose "Bootzilla" was a number one R&B single. Ultra Wave (1980) was his first solo album.',
      'For crate diggers, the title track of Ahh... The Name Is Bootsy, Baby! is the one to know: Eazy-E built "We Want Eazy" on it in 1988, and Bootsy appears in that video. We covered the pair in [Before "We Want Eazy," There Was "We Want Bootsy"](/blog/eazy-e-we-want-eazy-bootsy-sample/). These were charting albums, so originals are around. Discogs lists the US Warner Bros. LP of Ahh... (BS 2972) from more than one pressing plant, so match your label to an entry before you pay collector money. The Eazy side lives on our [Eazy-E](/artists/eazy-e/) page.',
    ],
    essentialRecords: [
      { title: 'Stretchin\' Out in Bootsy\'s Rubber Band', year: 1976, label: 'Warner Bros.' },
      { title: 'Ahh... The Name Is Bootsy, Baby!', year: 1977, label: 'Warner Bros.' },
      { title: 'Bootsy? Player of the Year', year: 1978, label: 'Warner Bros.' },
      { title: 'This Boot Is Made for Fonk-N', year: 1979, label: 'Warner Bros.' },
      { title: 'Ultra Wave', year: 1980, label: 'Warner Bros.' },
    ],
    producerCredits: [
      '"Ahh... The Name Is Bootsy, Baby" (1977) sampled by Eazy-E, "We Want Eazy" (1988)',
      'Ahh... The Name Is Bootsy, Baby! produced by Bootsy Collins and George Clinton',
    ],
    seo: {
      title: 'Bootsy Collins Vinyl Records | Digging in the Sales Crates',
      description: 'Find Bootsy Collins and Bootsy\'s Rubber Band vinyl across Discogs, eBay, CDandLP, and Turntable Lab. Shop Ahh... The Name Is Bootsy, Baby!, the record behind "We Want Eazy."',
    },
  },

  'notorious-big': {
    slug: 'notorious-big',
    name: 'The Notorious B.I.G.',
    tagline: 'Brooklyn\'s Biggie Smalls: one studio album in his lifetime, Ready to Die, and a crate of Isaac Hayes, Mtume and Isley Brothers records behind it.',
    genres: ['Hip-Hop', 'East Coast'],
    searchTerms: {
      discogs: 'The Notorious B.I.G.',
      ebay: 'Notorious BIG vinyl LP',
      cdandlp: 'Notorious B.I.G.',
      // Same term as the Turntable Lab search Joe confirmed; the dotted name is untested there.
      turntablelab: 'Notorious BIG',
    },
    // Turntable Lab stock confirmed by Joe on December 15, 2026, via
    // turntablelab.com/search?q=Notorious+BIG.
    turntablelabEligible: true,
    // Amazon left off until Joe confirms current Ready to Die vinyl listings
    // (Rhino keeps it in print, so it likely qualifies); flip amazonEligible
    // to true and add an amazonSearchTerm then.
    amazonEligible: false,
    bio: [
      'The Notorious B.I.G. was born Christopher George Latore Wallace on May 21, 1972, in Brooklyn, New York. He signed with Sean "Puffy" Combs and released his debut, Ready to Die, on Bad Boy on September 13, 1994. It was the only studio album he released in his lifetime. He was killed in Los Angeles on March 9, 1997, at 24, and Life After Death followed on March 25, 1997. In 2024 the Library of Congress added Ready to Die to the National Recording Registry.',
      'Ready to Die is a sample digger\'s record. "Juicy" is built on Mtume\'s "Juicy Fruit," and "Big Poppa" takes from the Isley Brothers\' "Between the Sheets." Easy Mo Bee produced "Warning" on Isaac Hayes\' version of "Walk On By," and "Gimme the Loot" lifts from Gang Starr\'s "Just to Get a Rep." DJ Premier produced "Unbelievable." The Hayes source lives on our [Isaac Hayes](/artists/isaac-hayes/) page, and the Premier side on our [Gang Starr](/artists/gang-starr/) page.',
      'Ready to Die has been pressed many times: a numbered white 2LP for Record Store Day 2013, two Vinyl Me, Please runs (2017 and a 2022 repress), a 2021 Bad Boy/Rhino 2LP and a 2024 30th Anniversary edition. Unofficial pressings circulate too. We sorted out which copy to buy, and how to spot a fake, in [Which Copy of Ready to Die Should You Actually Buy?](/blog/notorious-big-ready-to-die-which-copy-to-buy/).',
    ],
    essentialRecords: [
      { title: 'Ready to Die', year: 1994, label: 'Bad Boy' },
      { title: 'Life After Death', year: 1997, label: 'Bad Boy' },
      { title: 'Born Again', year: 1999, label: 'Bad Boy' },
      { title: 'Duets: The Final Chapter', year: 2005, label: 'Bad Boy' },
    ],
    producerCredits: [
      '"Warning" (Ready to Die, 1994) produced by Easy Mo Bee, samples Isaac Hayes, "Walk On By"',
      '"Juicy" produced by Poke and Sean "Puffy" Combs, samples Mtume, "Juicy Fruit"',
      '"Big Poppa" produced by Chucky Thompson and Sean "Puffy" Combs, samples The Isley Brothers, "Between the Sheets"',
      '"Unbelievable" produced by DJ Premier, samples R. Kelly, "Your Body\'s Callin\'"',
    ],
    seo: {
      title: 'The Notorious B.I.G. Vinyl Records | Digging in the Sales Crates',
      description: 'Find Notorious B.I.G. vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Ready to Die, Life After Death and the Record Store Day and VMP pressings.',
    },
  },

  'jimi-hendrix': {
    slug: 'jimi-hendrix',
    name: 'Jimi Hendrix',
    tagline: 'Three studio albums with the Experience, a shelf of live records, and samples in the Pharcyde and Beastie Boys crates.',
    genres: ['Rock', 'Blues Rock', 'Psychedelic Rock'],
    searchTerms: {
      discogs: 'Jimi Hendrix',
      ebay: 'Jimi Hendrix vinyl LP',
      cdandlp: 'Jimi Hendrix',
    },
    // Turntable Lab lists seven Hendrix LPs, but every one was sold out on
    // December 21, 2026 (turntablelab.com/search?q=jimi+hendrix). Flip to true
    // when they restock.
    turntablelabEligible: false,
    // Amazon left off until Joe checks the listings: live Hendrix LPs that
    // are not from the estate are common, same concern as Tool. If the
    // results look clean, set true and add amazonSearchTerm.
    amazonEligible: false,
    bio: [
      'Jimi Hendrix was born in Seattle on November 27, 1942, and died in London on September 18, 1970, at 27. He formed the Jimi Hendrix Experience in London in 1966 with Noel Redding on bass and Mitch Mitchell on drums. The three studio albums they made together, Are You Experienced, Axis: Bold as Love and Electric Ladyland, all came out between May 1967 and October 1968.',
      'Hip-hop found him early. The Pharcyde\'s "Passin\' Me By" samples "Are You Experienced," and the Beastie Boys built "Jimmy James," the opening track on Check Your Head, from pieces of several Hendrix songs, "Foxy Lady" among them. More of that story is on our [Beastie Boys page](/artists/beastie-boys/).',
      'For collectors, the first thing to know is that the UK and US versions of the early albums differ. The UK Are You Experienced (Track, May 1967) has "Red House"; the US version (Reprise, August 1967) dropped it for the singles. American buyers got a different take of the song on Smash Hits in 1969. The second thing is that live Hendrix records come from many labels, and not all of them are official. We sorted out one of the strangest, a 1968 club jam with Jim Morrison, in [Hendrix and Jim Morrison on One Record: Which Copy Do You Have?](/blog/jimi-hendrix-jim-morrison-scene-club-lp-which-copy/).',
    ],
    essentialRecords: [
      { title: 'Are You Experienced', year: 1967, label: 'Track / Reprise' },
      { title: 'Axis: Bold as Love', year: 1967, label: 'Track / Reprise' },
      { title: 'Electric Ladyland', year: 1968, label: 'Track / Reprise' },
      { title: 'Smash Hits', year: 1969, label: 'Reprise' },
      { title: 'Band of Gypsys', year: 1970, label: 'Capitol' },
    ],
    producerCredits: [
      '"Are You Experienced" (1967) sampled by The Pharcyde, "Passin\' Me By"',
      '"Foxy Lady" (1967) sampled by Beastie Boys, "Jimmy James" (1992)',
    ],
    seo: {
      title: 'Jimi Hendrix Vinyl Records | Digging in the Sales Crates',
      description: 'Find Jimi Hendrix vinyl records across Discogs, eBay, CDandLP, and Turntable Lab. Shop Are You Experienced, Axis: Bold as Love, Electric Ladyland, Smash Hits and Band of Gypsys.',
    },
  },

};

export const GENRES = {

  // Neither genre page below is flagged amazonEligible. A broad genre-name
  // search ("golden era hip hop vinyl") is a far worse Amazon query than a
  // specific artist name; it's much more likely to return unrelated
  // inventory than a real result worth linking to.

  'golden-era-hip-hop': {
    slug: 'golden-era-hip-hop',
    // Name has no trailing "Vinyl": page headings and link text already add
    // "Vinyl Records" after it (fixed 2026-10-04, was doubling the word).
    name: 'Golden Era Hip-Hop',
    tagline: '1988–1998. The decade that built the canon.',
    genres: ['Hip-Hop'],
    searchTerms: {
      discogs: 'golden era hip hop',
      ebay: 'golden era hip hop vinyl',
      cdandlp: 'hip hop vinyl',
    },
    bio: [
      'Golden Era hip-hop covers roughly 1988–1998 — from It Takes a Nation of Millions through the end of the No Limit / Cash Money era. This is the most actively traded period in hip-hop vinyl, with original pressings of albums by Nas, Biggie, Wu-Tang, EPMD, Gang Starr, and others commanding serious premiums.',
      'The crates reward patience. Original pressings of Illmatic, Ready to Die, and Enter the Wu-Tang on Loud are increasingly scarce in strong condition. Promo copies and regional pressings surface on Discogs regularly for those paying attention.',
      'Golden Era vinyl is where hip-hop collecting starts for most people — and often where it stays.',
    ],
    essentialRecords: [
      { title: 'Nas — Illmatic', year: 1994, label: 'Columbia' },
      { title: 'The Notorious B.I.G. — Ready to Die', year: 1994, label: 'Bad Boy' },
      { title: 'Wu-Tang Clan — Enter the Wu-Tang (36 Chambers)', year: 1993, label: 'Loud' },
      { title: 'EPMD — Strictly Business', year: 1988, label: 'Fresh' },
      { title: 'Gang Starr — Step in the Arena', year: 1991, label: 'Chrysalis' },
      { title: 'Pete Rock & CL Smooth — Mecca and the Soul Brother', year: 1992, label: 'Elektra' },
      { title: 'A Tribe Called Quest — The Low End Theory', year: 1991, label: 'Jive' },
      { title: 'De La Soul — 3 Feet High and Rising', year: 1989, label: 'Tommy Boy' },
      { title: 'Eric B. & Rakim — Paid in Full', year: 1987, label: 'Fourth & Broadway' },
      { title: 'Public Enemy — It Takes a Nation of Millions', year: 1988, label: 'Def Jam' },
    ],
    producerCredits: [],
    seo: {
      title: 'Golden Era Hip-Hop Vinyl Records | Digging in the Sales Crates',
      description: 'Find Golden Era hip-hop vinyl across Discogs, eBay, CDandLP, and Turntable Lab. Shop rare pressings of Nas, Biggie, Wu-Tang, Gang Starr, and more.',
    },
  },

  'japanese-jazz': {
    slug: 'japanese-jazz',
    // Same as above: no trailing "Vinyl" in the name (fixed 2026-10-04).
    name: 'Japanese Jazz',
    tagline: 'Tokyo pressings. The audiophile\'s holy grail.',
    genres: ['Jazz'],
    searchTerms: {
      discogs: 'japan pressing jazz vinyl',
      ebay: 'japanese jazz pressing vinyl',
      cdandlp: 'japan jazz pressing',
    },
    bio: [
      'Japanese pressings of jazz records — particularly Victor, Toshiba EMI, and King Records releases from the 1970s — are considered among the finest vinyl pressings ever made. Quiet surfaces, heavy vinyl, exceptional mastering. American collectors actively import them.',
      'The major labels pressed domestic Japanese editions of Blue Note, Impulse!, Prestige, and Verve titles that routinely outperform their American originals in playback quality. King Records and Trio labels are the ones to know.',
      'Prices have climbed steadily as Western collectors discovered the format. A patient eye on Discogs and CDandLP — which has strong European inventory — will still turn up bargains.',
    ],
    essentialRecords: [
      { title: 'Miles Davis — Kind of Blue (CBS/Sony Japan)', year: 1979, label: 'CBS/Sony Japan' },
      { title: 'John Coltrane — A Love Supreme (Impulse! / King)', year: 1976, label: 'King Records Japan' },
      { title: 'Bill Evans — Waltz for Debby (Riverside / King)', year: 1975, label: 'King Records Japan' },
      { title: 'Herbie Hancock — Head Hunters (CBS/Sony Japan)', year: 1978, label: 'CBS/Sony Japan' },
      { title: 'Lee Morgan — The Sidewinder (Blue Note / King)', year: 1975, label: 'King Records Japan' },
      { title: 'Art Blakey — Moanin\' (Blue Note / King)', year: 1974, label: 'King Records Japan' },
    ],
    producerCredits: [],
    seo: {
      title: 'Japanese Jazz Vinyl Records | Digging in the Sales Crates',
      description: 'Find Japanese jazz vinyl pressings across Discogs, eBay, CDandLP, and Turntable Lab. Shop King Records, CBS/Sony Japan, and Toshiba EMI audiophile pressings.',
    },
  },

};