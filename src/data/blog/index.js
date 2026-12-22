// ─────────────────────────────────────────────────────────────
// DITSC Blog Posts
//  Add a new entry here to publish it at /blog/:slug.
//  Drafts come from the scheduled blog-generator task as markdown
//  in /blog-drafts — review, then convert into an entry below.
// ─────────────────────────────────────────────────────────────
export const BLOG_POSTS = {
  'jimi-hendrix-jim-morrison-scene-club-lp-which-copy': {
    slug: 'jimi-hendrix-jim-morrison-scene-club-lp-which-copy',
    image: '/og/jimi-hendrix-jim-morrison-scene-club-lp-which-copy.png',
    title: `Hendrix and Jim Morrison on One Record: Which Copy Do You Have?`,
    series: 'CRATE SPOTLIGHT',
    date: '2026-12-21',
    dateDisplay: 'December 21, 2026',
    excerpt: `Jimi Hendrix taped a 1968 club jam with a very loud Jim Morrison, and it has been sold under a pile of titles ever since. We own the 1980 Red Lightnin' LP. Here is how to tell which copy you have, and what to pay.`,
    body: [
      `One night in March 1968, [Jimi Hendrix](/artists/jimi-hendrix/) was jamming at the Scene, a club on West 46th Street in New York, when Jim Morrison of the Doors got on stage. Hendrix had a tape machine running. The sleeve credits Morrison with vocals, harmonica and "obscenities," and it isn't kidding. When we spun it on TikTok, we stuck to "Red House."`,

      { type: 'h2', text: `Our copy: Red Lightnin' RL0015` },
      `Ours is Woke Up This Morning and Found Myself Dead, the UK LP that Red Lightnin' put out in 1980. It's a real label release, with catalog number RL0015 and sleeve notes, and Discogs doesn't tag it as unofficial. That doesn't make it an estate release. Biographer Keith Shadwick says the tape was stolen from Hendrix's apartment. The 1980 sleeve notes say it belonged to Mick Cox, the guitarist in Eire Apparent. We found no version issued by the Hendrix estate.`,
      `Read the credits with some doubt, too. Johnny Winter is listed on rhythm guitar, and he denied ever meeting Morrison. The official Hendrix site dates the jam to March 7. Other sources say March 13, or even June.`,

      { type: 'h2', text: `Check the number before you pay` },
      `The same night has been sold under a pile of titles. Discogs sorts the common LPs like this:`,
      {
        type: 'table',
        caption: `How Discogs lists the common Scene Club LPs, checked December 21, 2026`,
        columns: ['Label / cat #', 'Title', 'Country, year', 'Discogs status'],
        rows: [
          ['Red Lightnin\' RL0015 (ours)', 'Woke Up This Morning and Found Myself Dead', 'UK, 1980', 'Regular release'],
          ['Stony Plain SPL-1038', 'Woke Up This Morning and Found Myself Dead', 'Canada, 1981', 'Regular release'],
          ['Red Lightnin\' RL 0048, picture disc', 'Woke Up This Morning and Found Myself Dead', 'UK, year not listed', 'Tagged unofficial'],
          ['Surprise or Red Lightnin\' JTU AL 77', 'Woke Up This Morning and Found Myself Dead', 'Europe, 1981', 'Most versions tagged unofficial'],
          ['Nutmeg NUT-1001', 'High, Live \'n Dirty', 'US, 1978', 'Tagged unofficial'],
        ],
      },
      `Don't overpay for any of them. When we searched on December 21, the lone eBay copy was $49.95. The median Discogs sale for RL0015 was $11.27.`,
      { type: 'cta', label: 'Compare copies of the Scene Club LP', href: '/search/?q=woke+up+this+morning+and+found+myself+dead', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },

      { type: 'h2', text: `The Hendrix records to buy next` },
      `If "Red House" is what hooks you, get Smash Hits. The US version of Are You Experienced left the song off in 1967, and American buyers got a different studio take on Smash Hits in July 1969. Used Reprise copies started at $10 on eBay in our search.`,
      `For Hendrix on stage with the Experience, get Winterland. The single LP was recorded in San Francisco in October 1968, and Experience Hendrix and Legacy reissued it on April 3, 2026. "Like a Rolling Stone" runs eleven minutes.`,

      { type: 'h2', text: `Our call` },
      `Buy RL0015 for the story, and pay story money, not grail money. Buy Smash Hits and Winterland for the playing. Whichever version of the Scene Club LP you find, check the catalog number before you click buy.`,

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `Did Jimi Hendrix and Jim Morrison record together?`, a: `They were taped at a jam at the Scene club in New York in March 1968. It was a club night, not a studio session, and Hendrix's own tape machine caught it.` },
          { q: `Is Woke Up This Morning and Found Myself Dead a bootleg?`, a: `It depends on the copy. Discogs lists the 1980 UK Red Lightnin' LP (RL0015) as a regular release and tags several other versions as unofficial. We found no version issued by the Hendrix estate.` },
          { q: `How much is the Red Lightnin' LP worth?`, a: `The median Discogs sale for RL0015 was $11.27 when we checked on December 21, 2026.` },
          { q: `Which US Hendrix album has "Red House" on it?`, a: `The original 1967 US version of Are You Experienced left it off. A different studio take came out in the US on Smash Hits in July 1969.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'Jimi Hendrix vinyl', href: '/artists/jimi-hendrix/' },
        { text: 'Led Zeppelin vinyl', href: '/artists/led-zeppelin/' },
        { text: 'Which Copy of Led Zeppelin IV Should You Actually Buy?', href: '/blog/led-zeppelin-iv-which-copy-to-buy/' },
        { text: 'Which Copy of Ready to Die Should You Actually Buy?', href: '/blog/notorious-big-ready-to-die-which-copy-to-buy/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'Jimi Hendrix: Smash Hits',
        pageSlug: 'jimi-hendrix',
        searchTerms: {
          discogs: 'Jimi Hendrix Smash Hits',
          ebay: 'Jimi Hendrix Smash Hits vinyl LP',
          cdandlp: 'Jimi Hendrix Smash Hits',
        },
      },
    ],
    seo: {
      title: `Hendrix and Jim Morrison LP: Woke Up This Morning and Found Myself Dead`,
      description: `Which copy of the 1968 Jimi Hendrix and Jim Morrison Scene Club LP do you have? How to tell Red Lightnin' RL0015 from the versions tagged unofficial, and what to pay.`,
    },
  },

  'notorious-big-ready-to-die-which-copy-to-buy': {
    slug: 'notorious-big-ready-to-die-which-copy-to-buy',
    image: '/og/notorious-big-ready-to-die-which-copy-to-buy.png',
    title: `Which Copy of Ready to Die Should You Actually Buy?`,
    series: 'MARKET WATCH',
    date: '2026-12-15',
    dateDisplay: 'December 15, 2026',
    excerpt: `We own three copies of the Notorious B.I.G.'s Ready to Die: a Vinyl Me, Please pressing, a sealed Record Store Day white vinyl and an unofficial German pressing. Which one to play, which to keep, and how to spot a fake.`,
    body: [
      `Our [video on Easy Mo Bee flipping Isaac Hayes' "Walk On By" into "Warning"](https://www.youtube.com/watch?v=qk1sDoWLZAo) pulled more than 23,000 views on Facebook alone, and the comments kept circling one question: which Ready to Die should you own? We have three copies on our shelf. (The Hayes side of the story lives on our [Isaac Hayes page](/artists/isaac-hayes/), and more of his catalog turns up in [The Beastie Boys and Ghostface Went Digging in the Same Catalog](/blog/isaac-hayes-beastie-boys-ghostface-sample-dig/).)`,

      { type: 'h2', text: `To play: the Vinyl Me, Please pressing` },
      `VMP has pressed [Ready to Die](/artists/notorious-big/) twice, and the two look identical. The first was its Record of the Month for September 2017. The second was an Essentials repress in February 2022. Both carry catalog number R1-562969, and both split the 2LP into a red disc and a white disc, each with black splatter. The tell is the strip: the 2022 copy ships with a black VMP OBI. No OBI and a 2017 date means the first run. VMP credits the mastering to Barry Grint at Alchemy. Ours is the 2022 copy, the one we actually play.`,

      { type: 'h2', text: `To keep: the 2013 Record Store Day white vinyl` },
      `For Record Store Day on April 20, 2013, Rhino issued Ready to Die as a numbered white 2LP in a gatefold with the original artwork. Our copy is still sealed, numbered 2,144 of 3,000, with a silver "Record Store Day Exclusive" sticker in the lower right corner. (Record Store Day's own listing puts the quantity at 2,850, so the printed run and the shipped count don't quite match.) Europe got its own RSD edition that year on gold vinyl, 1,000 copies, with a sticker that wrongly says white. Neither should be confused with the black 180g reissue that followed that September: no numbering, no RSD sticker.`,

      { type: 'h2', text: `To avoid: unofficial pressings` },
      `Our third copy is the warning. It is titled "Ready to Die The Remastered LP," reads Made in Germany, carries catalog number BIGGIEREADY002, and names no label or pressing plant anywhere, yet still bills itself as a Limited Edition. It has no barcode, a cover that looks nothing like the real one, and neon yellow wax. It also plays noticeably lower than our VMP. Every official copy we own credits Bad Boy, Rhino or both. If a listing can't show you that, keep scrolling.`,

      { type: 'h2', text: `If you just want it on wax` },
      `The easy buys are still in print: the 2021 Bad Boy/Rhino 2LP (R1 94567, pressed at Memphis Record Pressing) with the original baby cover, and the 2024 30th Anniversary 2LP with new cover art. An original 1994 copy is another purchase entirely. Match the labels and runout to a Discogs entry before you pay collector money.`,

      { type: 'h2', text: `Our call` },
      `Play the VMP. Keep the RSD sealed. Skip anything without a label credit. Our search checks Discogs, eBay, CDandLP and Turntable Lab at once, so let it find the cleanest copy of whichever one you're after.`,
      { type: 'cta', label: 'Compare copies of Ready to Die', href: '/search/?q=ready+to+die', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `What does Biggie's "Warning" sample?`, a: `Isaac Hayes' version of "Walk On By." Easy Mo Bee produced "Warning" for Ready to Die (Bad Boy, 1994).` },
          { q: `How do you tell the 2017 and 2022 VMP pressings of Ready to Die apart?`, a: `Both share catalog number R1-562969 and the same red and white splatter colors. The February 2022 Essentials repress comes with a black VMP OBI strip; the September 2017 Record of the Month pressing does not.` },
          { q: `How many Record Store Day 2013 white vinyl copies of Ready to Die were made?`, a: `Copies are numbered out of 3,000. Record Store Day's own listing gives a quantity of 2,850. A separate European RSD edition on gold vinyl was limited to 1,000.` },
          { q: `How can you spot an unofficial Ready to Die pressing?`, a: `Look for a label credit. The official pressings we own credit Bad Boy, Rhino or both. The unofficial copy we own names no label or pressing plant, has no barcode and uses different cover art.` },
          { q: `Where can I compare copies?`, a: `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'The Notorious B.I.G. vinyl', href: '/artists/notorious-big/' },
        { text: 'Isaac Hayes vinyl', href: '/artists/isaac-hayes/' },
        { text: 'The Beastie Boys and Ghostface Went Digging in the Same Catalog, Twelve Years Apart', href: '/blog/isaac-hayes-beastie-boys-ghostface-sample-dig/' },
        { text: 'Which Copy of Led Zeppelin IV Should You Actually Buy?', href: '/blog/led-zeppelin-iv-which-copy-to-buy/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'The Notorious B.I.G.: Ready to Die',
        pageSlug: 'notorious-big',
        searchTerms: {
          discogs: 'Notorious B.I.G. Ready To Die',
          ebay: 'Notorious BIG Ready To Die vinyl LP',
          cdandlp: 'Notorious B.I.G. Ready To Die',
        },
      },
    ],
    seo: {
      title: `Ready to Die Vinyl: Which Copy of Biggie's Debut to Buy (VMP, RSD, Fakes)`,
      description: `The Notorious B.I.G.'s Ready to Die on vinyl: the 2017 and 2022 Vinyl Me, Please pressings, the numbered 2013 Record Store Day white 2LP, and how to spot an unofficial copy.`,
    },
  },

  'eazy-e-we-want-eazy-bootsy-sample': {
    slug: 'eazy-e-we-want-eazy-bootsy-sample',
    image: '/og/eazy-e-we-want-eazy-bootsy-sample.png',
    title: `Before "We Want Eazy," There Was "We Want Bootsy"`,
    series: 'SAMPLE DNA',
    date: '2026-12-07',
    dateDisplay: 'December 7, 2026',
    excerpt: `Eazy-E's "We Want Eazy" borrows heavily from Bootsy's Rubber Band's "Ahh... The Name Is Bootsy, Baby." Where each record comes from, and which copies to buy.`,
    body: [
      `The chant came first. Before a crowd yelled "We want Eazy!" on Eazy-E's 1988 single, Bootsy Collins had a room yelling "We want Bootsy!" on Ahh... The Name Is Bootsy, Baby!, the 1977 Bootsy's Rubber Band album on Warner Bros. Eazy didn't hide it. "We Want Eazy" borrows heavily from Bootsy's title track, and in exchange for the sample, Bootsy makes a cameo at the end of the video. Our video on the pair was the most-watched thing we posted in November, so here are both records and how to buy them. Start with our new [Bootsy Collins](/artists/bootsy-collins/) and [Eazy-E](/artists/eazy-e/) pages.`,

      { type: 'h2', text: `Record one: Ahh... The Name Is Bootsy, Baby!` },
      `It came out in January 1977, produced by Bootsy and George Clinton and recorded at United Sound Systems in Detroit and Hollywood Sound Recorders. The title track opens side one and runs almost seven minutes, credited to Collins, Clinton and Maceo Parker. The album went to number one on Billboard's R&B albums chart. It even closes with a 20-second "Reprise: We Want Bootsy." The chant was the brand.`,

      { type: 'h2', text: `Record two: "We Want Eazy"` },
      `This is the third and final single from Eazy-Duz-It, released on Ruthless and Priority in November 1988. Dr. Dre and DJ Yella produced it, The D.O.C. wrote it, and Dre and MC Ren are on it with Eazy. It peaked at number seven on Billboard's Hot Rap Songs chart. Watch the video for Bootsy at the end, and for Ice Cube and MC Eiht in the crowd.`,

      { type: 'h2', text: `Which copies to buy` },
      `Neither record is rare. Bootsy's album topped the R&B chart, and Discogs lists the US Warner Bros. LP (BS 2972) from more than one pressing plant, so originals turn up. Match the label to a Discogs entry and read the condition grade before you pay collector money.`,
      `Eazy-Duz-It went double platinum, so the album is easy to find too. If you only want the song, the 12-inch single puts "We Want Eazy" on side A with "Still Talkin'" on the flip. We have not A/B tested pressings, so this is an availability call, not a sound verdict.`,

      { type: 'h2', text: `Our call` },
      `Start with the Bootsy LP. It is the source, and a used US copy is the most direct version of this story you can own. Then add Eazy-Duz-It and play the two chants back to back. Our search compares Discogs, eBay, CDandLP and Turntable Lab at once, so let it find the cheapest clean copy of each.`,
      { type: 'cta', label: 'Compare copies of Ahh... The Name Is Bootsy, Baby!', href: '/search/?q=bootsy+the+name+is+bootsy+baby', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `What does "We Want Eazy" sample?`, a: `Bootsy's Rubber Band's "Ahh... The Name Is Bootsy, Baby," the title track of their 1977 Warner Bros. album. Bootsy appears at the end of the "We Want Eazy" video in exchange for the sample.` },
          { q: `What album is "We Want Eazy" on?`, a: `Eazy-Duz-It, Eazy-E's 1988 solo debut on Ruthless and Priority. It was the album's third and final single.` },
          { q: `Who produced "We Want Eazy"?`, a: `Dr. Dre and DJ Yella. The D.O.C. wrote it, and Dr. Dre and MC Ren appear on it.` },
          { q: `What album is "Ahh... The Name Is Bootsy, Baby" on?`, a: `Bootsy's Rubber Band's second album, Ahh... The Name Is Bootsy, Baby!, released in January 1977 on Warner Bros. It reached number one on Billboard's R&B albums chart.` },
          { q: `Where can I compare copies?`, a: `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'Bootsy Collins vinyl', href: '/artists/bootsy-collins/' },
        { text: 'Eazy-E vinyl', href: '/artists/eazy-e/' },
        { text: 'DJ Quik Made the G-Funk Blueprint a Year Before The Chronic', href: '/blog/dj-quik-quik-is-the-name-g-funk/' },
        { text: 'Maggot Brain Is Getting Cut From Tape Again, and That\'s a Big Deal', href: '/blog/funkadelic-maggot-brain-reissue-2026/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'Bootsy\'s Rubber Band: Ahh... The Name Is Bootsy, Baby!',
        pageSlug: 'bootsy-collins',
        searchTerms: {
          discogs: 'Bootsy\'s Rubber Band Ahh The Name Is Bootsy Baby',
          ebay: 'Bootsy Ahh The Name Is Bootsy Baby vinyl LP',
          cdandlp: 'Bootsy The Name Is Bootsy Baby',
        },
      },
      {
        name: 'Eazy-E: Eazy-Duz-It',
        pageSlug: 'eazy-e',
        searchTerms: {
          discogs: 'Eazy-E Eazy-Duz-It',
          ebay: 'Eazy-E Eazy Duz It vinyl LP',
          cdandlp: 'Eazy-E Eazy Duz It',
        },
      },
    ],
    seo: {
      title: `Eazy-E "We Want Eazy" Sample: Bootsy's Rubber Band and Which Copies to Buy`,
      description: `"We Want Eazy" borrows heavily from Bootsy's Rubber Band's "Ahh... The Name Is Bootsy, Baby" (1977). Both records, who made them, and which copies to buy.`,
    },
  },

  'bob-james-one-nautilus-crate-spotlight': {
    slug: 'bob-james-one-nautilus-crate-spotlight',
    image: '/og/bob-james-one-nautilus-crate-spotlight.png',
    title: `Bob James' One: The 1974 Jazz Record Hip-Hop Can't Stop Flipping`,
    series: 'CRATE SPOTLIGHT',
    date: '2026-11-30',
    dateDisplay: 'November 30, 2026',
    excerpt: `"Nautilus" closes Bob James' One and has been sampled more than 410 times. What the 1974 CTI album is, who flipped it, and whether to buy an original or the 2026 Ace reissue.`,
    body: [
      `Play the first ten seconds of "Nautilus" in a room full of heads and somebody names a rap record before the bass comes in. That is the strange fate of Bob James' One: its closing track has been sampled more than 410 times, according to WhoSampled's count cited on Wikipedia, and the album around it gets forgotten. We spent all of last week on it, six days and six flips, so here is the record itself and the copy we would buy. It pairs with our new [Bob James page](/artists/bob-james/).`,

      { type: 'h2', text: `What One actually is` },
      `One came out in 1974 on CTI, produced by Creed Taylor and recorded at Rudy Van Gelder's studio in Englewood Cliffs, New Jersey. It is a strange, generous album. James arranges Pachelbel and Mussorgsky, covers "Feel Like Making Love," and writes the rest himself. "Nautilus" closes side two and is close to a trio: James on keys, Gary King on bass, Idris Muhammad on drums. Creed Taylor named it for the submarine-dive intro.`,

      { type: 'h2', text: `The flips` },
      `The list is long, so here are the ones that matter to a crate. RZA lifted the bass riff for Ghostface Killah's "Daytona 500" on Ironman (1996). A Tribe Called Quest built "Clap Your Hands" on it for Midnight Marauders (1993). Pete Rock used it on "Sun Won't Come Out" from The Main Ingredient (1994). Before them came Run-DMC ("Beats to the Rhyme"), EPMD ("Brothers on My Jock") and Eric B. & Rakim ("Let the Rhythm Hit 'Em"), and Slick Rick replayed the bassline on "Children's Story." Our week also ran Madlib's Quasimoto flip, "Sparkdala," and Gensu Dean's beat for Planet Asia on "Thoroughest," from their 2013 album Abrasions.`,
      `One record. Every one of those producers heard something different in it.`,
      `If breaks like this are why you dig, the free [Breaks Bible sampler](/bundle/) covers 10 of the most-sampled breaks, with the original records and who flipped them.`,

      { type: 'h2', text: `Which copy to buy` },
      `You do not need a grail budget for this one. One reached number two on Billboard's jazz albums chart, so original CTI copies were pressed in real numbers. Check the label and the condition grade on any listing, and compare a few before you pay collector money. We have not A/B tested pressings, so this is a price call, not a sound verdict.`,
      `If you want it to play, the new route is simple. Ace Records reissued One in 2026, and [Turntable Lab](https://www.turntablelab.com/products/bob-james-one-vinyl-lp?aff=56122) listed the Ace LP at $30.95 when we checked on November 30. That is the copy in our crate, and it is the one we played all week.`,

      { type: 'h2', text: `Our call` },
      `Buy the Ace reissue if "Nautilus" is the point. Hunt an original CTI if the artifact is the point, and let our search do the comparing across Discogs, eBay, CDandLP and Turntable Lab. Then go back and play the six records from our week, and listen for the moment each one drops the bass.`,
      { type: 'cta', label: 'Compare every copy of Bob James One', href: '/search/?q=bob+james+one', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `What album is "Nautilus" on?`, a: `One, Bob James' 1974 album on CTI. It is the last track on side two.` },
          { q: `Who played on "Nautilus"?`, a: `Bob James on keyboards, Gary King on bass and Idris Muhammad on drums, with strings added. Creed Taylor produced and Rudy Van Gelder engineered.` },
          { q: `Which hip-hop songs sample "Nautilus"?`, a: `Among many: Ghostface Killah "Daytona 500," A Tribe Called Quest "Clap Your Hands," Pete Rock & CL Smooth "Sun Won't Come Out," Run-DMC "Beats to the Rhyme," EPMD "Brothers on My Jock" and Eric B. & Rakim "Let the Rhythm Hit 'Em." Slick Rick replayed the bassline on "Children's Story."` },
          { q: `Is Bob James' One in print?`, a: `Yes. Ace Records reissued it in 2026, and Turntable Lab listed it at $30.95 on November 30, 2026.` },
          { q: `Where can I compare copies?`, a: `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'Bob James vinyl', href: '/artists/bob-james/' },
        { text: 'A Tribe Called Quest vinyl', href: '/artists/a-tribe-called-quest/' },
        { text: 'Pete Rock vinyl', href: '/artists/pete-rock/' },
        { text: 'Wu-Tang Clan vinyl', href: '/artists/wu-tang-clan/' },
        { text: 'The Beastie Boys and Ghostface Went Digging in the Same Catalog, Twelve Years Apart', href: '/blog/isaac-hayes-beastie-boys-ghostface-sample-dig/' },
        { text: 'Pete Rock & CL Smooth: The Sample That Still Defines Boom Bap Vinyl', href: '/blog/pete-rock-vinyl-collecting-guide/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'Bob James: One',
        pageSlug: 'bob-james',
        searchTerms: {
          discogs: 'Bob James One',
          ebay: 'Bob James One vinyl LP',
          cdandlp: 'Bob James One',
        },
      },
    ],
    seo: {
      title: `Bob James One Vinyl: The Nautilus Record and Which Copy to Buy`,
      description: `"Nautilus" closes Bob James' 1974 CTI album One and has been sampled by Ghostface, Tribe, Pete Rock and Run-DMC. Original CTI or the 2026 Ace reissue?`,
    },
  },

  'led-zeppelin-iv-which-copy-to-buy': {
    slug: 'led-zeppelin-iv-which-copy-to-buy',
    image: '/og/led-zeppelin-iv-which-copy-to-buy.png',
    title: `Which Copy of Led Zeppelin IV Should You Actually Buy?`,
    series: 'CRATE SPOTLIGHT',
    date: '2026-11-24',
    dateDisplay: 'November 24, 2026',
    excerpt: `The Beastie Boys opened Licensed to Ill with John Bonham's "When the Levee Breaks" drums. How to read a UK 2401012 or US SD 7208 original, what the 2014 Jimmy Page remaster and the Atlantic 75 clear edition are, and which one to buy.`,
    body: [
      `The Beastie Boys opened Licensed to Ill with John Bonham. The drums under "Rhymin & Stealin" come from "When the Levee Breaks," the closing track on Led Zeppelin IV, and Licensed to Ill turned 40 this month (Def Jam/Columbia, November 15, 1986). Dr. Dre used the same break on "Lyrical Gangbang," and Björk built "Army of Me" on it. That makes IV a sample record as much as a rock record. It is also in every bin, so finding one is easy. Choosing one is the work.`,

      { type: 'h2', text: `Why the drums sound like that` },
      `Bonham's kit was set up in the lobby of Headley Grange, with two microphones hung above the staircase and run through Helios compressors. No studio room sounds like that stairwell, which is why producers keep lifting the break instead of replaying it.`,
      `If breaks like this are why you dig, the free [Breaks Bible sampler](/bundle/) covers 10 of the most-sampled breaks, with the original records and who flipped them.`,

      { type: 'h2', text: `The originals: 2401012 and SD 7208` },
      `IV came out November 8, 1971 on Atlantic. The UK original is 2401012. K 50008 is a later UK number, and Discogs flags a 2014 European "K 50008" LP as unofficial, so do not let that number sell you an "original." UK copies from 1971 have the plum Atlantic label, and Discogs notes that first-batch copies show an inverted feather symbol on side two. The runouts carry hand-etched "Pecko Duck" and "Porky." The main UK entry on Discogs has more collectors wanting it than owning it, and it is priced like a trophy.`,
      `The US original is Atlantic SD 7208, but Discogs lists 27 different 1971 US variants under that one number. The plant tells them apart: "RI" in the matrix for Richmond, Indiana, "PR" for Presswell, and no suffix for Terre Haute. There is no single US first pressing to chase. The three most-owned US entries each have thousands of owners and between 17 and 99 copies for sale, which keeps them cheap.`,
      {
        type: 'table',
        caption: `Discogs collector counts on November 24, 2026 (approximate; Discogs pages and listings disagree slightly)`,
        columns: ['Pressing', 'Label / cat #', 'Have', 'Want'],
        rows: [
          ['UK 1971, plum label', 'Atlantic 2401012', '3,925', '4,555'],
          ['US 1971, Richmond (RI)', 'Atlantic SD 7208', '7,643', '1,645'],
          ['US 1971, Presswell (PR)', 'Atlantic SD 7208', '7,013', '1,573'],
          ['2014 Jimmy Page remaster, Europe', 'Atlantic 8122-79657-7', '28,676', '3,063'],
          ['2023 Atlantic 75, crystal clear', 'Atlantic RCV1 7208', '7,197', '864'],
        ],
      },

      { type: 'h2', text: `The reissues` },
      `Jimmy Page remastered the catalog in 2014: 180g vinyl, with lacquers cut at Metropolis by John Davis. The deluxe 2LP adds a companion disc of alternate mixes, including an alternate UK mix of "When the Levee Breaks." The Atlantic 75 edition (October 27, 2023) is crystal-clear 180g vinyl with a sticker crediting the Page remaster. Turntable Lab lists it at $27.95, though it was out of stock when we checked on November 24.`,

      { type: 'h2', text: `Our call` },
      `For a player, buy a clean US SD 7208 and pay for condition, not the plant. For a keeper, a UK 2401012 plum label is the one, but match the runouts and label to a specific Discogs entry before you pay trophy money. For new, buy the 2014 remaster, or the deluxe if the alternate Levee mix matters to you. We have not A/B tested these pressings, so this is a call on documentation and supply, not sound.`,
      `Shopping this Black Friday week? The 2014 remaster, or the Atlantic 75 clear pressing if you can find it in stock, is an easy gift for a Zeppelin fan. Our [holiday gift guide](/blog/holiday-gift-guide-for-record-collectors-2026/) has more at every budget.`,
      { type: 'cta', label: 'Compare every Led Zeppelin IV copy', href: '/search/?q=led+zeppelin+iv', note: 'eBay, Discogs and Turntable Lab in one search.' },

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `What is the UK original catalog number for Led Zeppelin IV?`, a: `Atlantic 2401012, from 1971, on the plum Atlantic label. K 50008 is a later UK number, and Discogs flags a 2014 European "K 50008" LP as unofficial.` },
          { q: `What is the US original catalog number for Led Zeppelin IV?`, a: `Atlantic SD 7208. Discogs lists 27 different 1971 US variants under that number, split by pressing plant, so read the matrix in the runout.` },
          { q: `What did the Beastie Boys sample from Led Zeppelin IV?`, a: `The drums from "When the Levee Breaks," on "Rhymin & Stealin," the opening track of Licensed to Ill (1986).` },
          { q: `Is the Atlantic 75 Led Zeppelin IV a new remaster?`, a: `Its sticker credits the remaster produced by Jimmy Page, the same credit as the 2014 reissue. It is pressed on crystal-clear 180g vinyl.` },
          { q: `Where can I compare Led Zeppelin IV copies?`, a: `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'Led Zeppelin vinyl', href: '/artists/led-zeppelin/' },
        { text: 'Beastie Boys vinyl', href: '/artists/beastie-boys/' },
        { text: 'Holiday Gift Guide for Record Collectors (2026)', href: '/blog/holiday-gift-guide-for-record-collectors-2026/' },
        { text: 'Two Records Built Beastie Boys\' "Looking Down the Barrel of a Gun." Here Is How to Buy Both.', href: '/blog/beastie-boys-looking-down-the-barrel-of-a-gun-sample/' },
        { text: 'Which Copy of Fleetwood Mac\'s Rumours Should You Actually Buy?', href: '/blog/fleetwood-mac-rumours-vinyl-which-copy-to-buy/' },
        { text: 'Discogs vs eBay for Records', href: '/discogs-vs-ebay-for-records/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'Led Zeppelin: Led Zeppelin IV',
        pageSlug: 'led-zeppelin',
        amazonEligible: true,
        amazonSearchTerm: 'led zeppelin iv vinyl',
        searchTerms: {
          discogs: 'Led Zeppelin IV',
          ebay: 'Led Zeppelin IV vinyl LP',
          cdandlp: 'Led Zeppelin',
        },
      },
    ],
    seo: {
      title: `Led Zeppelin IV Vinyl: Which Copy to Buy?`,
      description: `The Beastie Boys sampled the "When the Levee Breaks" drums. How to read a UK 2401012 or US SD 7208 original, and the 2014 Page remaster vs the Atlantic 75 clear.`,
    },
  },

  // Holiday gift guide (2026-11-19). Uses three fields no earlier post uses:
  //   heroImage  shown under the title (BlogPost.jsx) and in the crawler copy
  //   itemList   becomes ItemList JSON-LD in scripts/prerender.mjs
  //   **bold** and *italic* inside paragraphs (BlogPost.jsx Inline and
  //              prerender.mjs inlineHtml both understand them)
  // Amazon and Awin (tidd.ly) links get rel="sponsored" automatically. The
  // Recordbuilds link is a plain link: no tracked link exists yet. If Joe gets
  // one, swap it in and add Recordbuilds to the disclosure line.
  'holiday-gift-guide-for-record-collectors-2026': {
    slug: 'holiday-gift-guide-for-record-collectors-2026',
    image: '/og/gift-guide-og-2026.jpg',
    heroImage: {
      src: '/og/gift-guide-hero-2026.jpg',
      width: 1600,
      height: 900,
      alt: 'Holiday gift guide for record collectors: a crate of vinyl, wrapped gifts, and a turntable',
    },
    title: `Holiday Gift Guide for Record Collectors (2026)`,
    series: 'GIFT GUIDE',
    date: '2026-12-08',
    dateDisplay: 'December 8, 2026',
    excerpt: `Gifts for vinyl collectors at every budget: the $19 Breaks Bible, slipmats and sleeves under $25, a Spin Clean, a VNYL membership, first record players, and used hi-fi in Boston. Prices checked December 8, 2026.`,
    body: [
      `*Disclosure: Some links in this post are affiliate links. Digging in the Sales Crates is a Turntable Lab affiliate, a VNYL affiliate, and a RetroLife affiliate. As an Amazon Associate I earn from qualifying purchases. If you buy through affiliate links, we may earn a small commission at no extra cost to you. Village Vinyl and HiFi is one of the independent shops we recommend; that link is not an affiliate link.*`,
      `If you are shopping for someone who collects vinyl, especially hip-hop, soul, funk, and breaks, these are gifts they will actually use: things that protect records, clean them, store them, or help them play music.`,
      `Prices were checked on Tuesday, December 8, 2026. They can move before Christmas, so confirm the live price before you buy.`,

      { type: 'h2', text: `Start here: The Breaks Bible ($19)` },
      `The first gift is ours. The [Breaks Bible](/bundle/) is a guide to 100 of the most-sampled breaks, with the records to hunt and what to pay. It is $19. For the first 100 buyers, while they last, code EARLYBIRD takes $5 off.`,
      `If they want a look first, the free 13-page sampler is on the same page.`,

      { type: 'h2', text: `Under $25` },
      `**Turntable Lab Ed Hertz Slipmat (Black, single), $14.95.** A soft-touch felt slipmat with Turntable Lab's op art graphic. It works for everyday listening and for DJing, and it is an easy stocking stuffer if they already have a turntable. [Ed Hertz Slipmat at Turntable Lab](https://www.turntablelab.com/products/turntable-lab-ed-hertz-slipmat-single?aff=56122).`,
      `**Turntable Lab Cork Record Mat, $20.** A 3mm cork platter mat for listening setups. Cork helps cut vibration and static, and it grips a record better than a basic felt mat. (Turntable Lab does not recommend this one for DJ use.) [Cork Record Mat at Turntable Lab](https://www.turntablelab.com/products/turntable-lab-cork-record-mat?aff=56122).`,
      `**Turntable Lab Archival Rice Paper Inner Record Sleeves, 50-pack, $24.95.** Soft, anti-static inner sleeves with a blue rice-paper layer. A practical gift for anyone who is still storing records in old paper inners. This pack was listed as a regular, in-season item, unlike Turntable Lab's perfected antistatic inners, which were on pre-order for January 2027. [Rice paper inner sleeves at Turntable Lab](https://www.turntablelab.com/products/turntable-lab-archival-inner-record-rice-paper-sleeves-50-units?aff=56122).`,

      { type: 'h2', text: `Under $50` },
      `**Record Corner Vinyl Storage and Display Unit, $40.** A clear, freestanding module that holds up to 36 LPs. Good for a "now playing" stack or a small new-arrivals shelf next to the turntable. The page listed the clear single unit at $40. [Record Corner storage unit at Turntable Lab](https://www.turntablelab.com/products/record-corner-vinyl-storage-display-unit?aff=56122).`,
      `**Gifts for Hip-Hop Vinyl Collectors (Amazon Idea List).** A 10-item list with sleeves, a cleaning kit, a now-playing stand, a crate, a couple of hip-hop books, and a few classic albums. When I checked the list on December 8, 2026, the prices shown on that page ranged from $9.99 to $38.99. [Gifts for Hip-Hop Vinyl Collectors](https://www.amazon.com/shop/ditsc.com/list/2IXPWH4DEM0A7?tag=josephnicho03-20).`,
      `**10 Vinyl Accessories Every New Collector Needs (Amazon Idea List).** My starter list for someone who just got a turntable, with the basics that protect records and make setup easier. When I checked the list on December 8, 2026, prices on the page ranged from $9.99 to $66.95. [10 Vinyl Accessories Every New Collector Needs](https://www.amazon.com/shop/ditsc.com/list/18AL82FBV7ISK?tag=josephnicho03-20).`,

      { type: 'h2', text: `Under $100` },
      `**Spin Clean MKII Record Washing System, $79.99.** The everyday record washer I recommend most. It is hand-powered, cleans both sides, and keeps the label dry. If they already clean records in the sink, this is the upgrade. [Spin Clean MKII at Turntable Lab](https://www.turntablelab.com/products/spin-clean-spin-clean-mkii-record-washing-system?aff=56122). Turntable Lab showed this as out of stock on December 8.`,
      `**A VNYL gift membership.** VNYL is a curated vinyl subscription: you tell them what the listener likes, and they send records to keep. [Start at VNYL](https://tidd.ly/4ywTvYZ) and choose the gift option. On VNYL's plans page, memberships started at $22 a month for one record, $39 a month for three records, and a three-month plan billed at $99 every three months. Confirm the gift term and whether it renews before you check out, because those plan prices were listed as membership billing, not as a one-time prepaid gift.`,

      { type: 'h2', text: `Splurge` },
      `**Line Phono Cube Turntable Stand / Record Storage, from $159.** A made-in-the-USA stand that holds the turntable and about 90 LPs. On December 8, the Carbon finish was $159 and the Birch finish was $169, on sale from $199. [Line Phono Cube at Turntable Lab](https://www.turntablelab.com/products/line-phono-cube-turntable-stand-record-storage?aff=56122).`,
      `**AIAIAI TMA-2 DJ Modular Headphones, $199.** Closed-back DJ headphones with replaceable parts and a punchy low end, useful for mixing or late-night listening without a room full of speakers. [TMA-2 DJ headphones at Turntable Lab](https://www.turntablelab.com/products/aiaiai-tma-2-headphones-dj-preset?aff=56122).`,
      `**Retrolife R512 all-in-one record player, $199.99.** A compact first player with built-in speakers, an Audio-Technica AT3600L cartridge, Bluetooth input, and RCA output if they add speakers later. The product page listed it at $199.99, down from $249.99. Retrolife's Christmas sale shows code XMAS10 for an extra 10% off orders of $99 or more (about $179.99). Confirm the code at checkout, because codes expire. This is a starter all-in-one, not a full hi-fi setup. [Shop the R512 at Retrolife](https://tidd.ly/4vOWBpT). Retrolife's page showed a pre-order note, with orders estimated to ship by December 20.`,
      `**Audio-Technica AT-LP120XUSB-BK Direct Drive Turntable, $399.** A better long-term table: direct drive, a built-in switchable preamp, USB recording, and a cartridge you can upgrade later. Turntable Lab listed it at $399. If they are ready to move past an all-in-one player, this is the one. [AT-LP120XUSB at Turntable Lab](https://www.turntablelab.com/products/audio-technica-at-lp120xusb-bk-direct-drive-usb-turntable-black?aff=56122). Turntable Lab showed this as out of stock on December 8.`,
      `**Recordbuilds Aspiring Audiophile's Den, $429.** A complete first listening setup: an Audio-Technica AT-LP70X turntable and Edifier R1280T powered speakers, planned so the pieces work together. Recordbuilds listed this build at $429 on its Builds page on December 8, 2026. [Aspiring Audiophile's Den at Recordbuilds](https://recordbuilds.com/aspiring-audiophiles-den/).`,
      `**Used turntables, amps, and speakers from Village Vinyl and HiFi (Boston).** If you can shop in person, [Village Vinyl and HiFi](https://www.villagevinylhifi.com/?utm_source=ditsc&utm_medium=referral&utm_campaign=village-vinyl-hifi) in Coolidge Corner sells quality used and vintage gear they test and, when needed, repair, alongside the record bins. Their [hi-fi page](https://www.villagevinylhifi.com/hi-fi) is live, but they do not list individual gear prices online, and the inventory changes. Call or visit the shop at 307 Harvard Street, Brookline, MA (open daily, 12:00 PM to 8:00 PM) before you make the trip. This is one of the independent shops we recommend.`,

      { type: 'h2', text: `More gift lists` },
      `If you want a longer browsing list, these Amazon Idea Lists were live on December 8, 2026:`,
      `[10 Must-Have Vinyl Cleaning Tools](https://www.amazon.com/shop/ditsc.com/list/16OQE9F87OJ74?tag=josephnicho03-20). Prices shown on the list page ranged from $12.59 to $79.99.`,
      `[Record Storage and Display Ideas](https://www.amazon.com/shop/ditsc.com/list/3TX0N84LEXO6N?tag=josephnicho03-20). Prices shown on the list page ranged from $9.99 to $95.08.`,
      `[Hip-Hop Books Every Fan Should Own](https://www.amazon.com/shop/ditsc.com/list/CI4P4EI7P08O?tag=josephnicho03-20). Ten titles were listed, including *Can't Stop Won't Stop*, *Check the Technique*, *Dilla Time*, *The Rap Year Book*, and *Decoded*. Prices were not visible on the list page when I checked.`,
      `You can also start from the [Digging in the Sales Crates Amazon storefront](https://www.amazon.com/shop/ditsc.com?tag=josephnicho03-20).`,

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `What is a good vinyl gift under $25?`, a: `The Breaks Bible is $19, and it is something they can use the next time they go looking for records. If they already have a turntable, a cork mat ($20), an Ed Hertz slipmat ($14.95), or a 50-pack of inner sleeves ($24.95) is just as useful.` },
          { q: `Is a Spin Clean a good gift?`, a: `Yes, for most collectors. It is the everyday cleaner I recommend: hand-powered, simple, and built for regular use. If they have only a handful of records, start with sleeves and a mat, and save the Spin Clean for when the collection is growing.` },
          { q: `I need a first record player. Which one should I get?`, a: `If you want everything in one box, the Retrolife R512 is a compact all-in-one that was on sale at $199.99. If you want a turntable that can grow with them, the Audio-Technica AT-LP120XUSB at $399 is the stronger long-term table. If you want a complete setup already matched with speakers, Recordbuilds' Aspiring Audiophile's Den was listed at $429. If you are in the Boston area, Village Vinyl and HiFi can help you hear used and vintage gear in person.` },
          { q: `Do these links earn a commission?`, a: `Some of them do. Turntable Lab, Amazon, VNYL, and RetroLife links are affiliate links. That does not change the price you pay. The Village Vinyl and HiFi link is a referral to a shop we recommend, not an affiliate link.` },
          { q: `Will code EARLYBIRD still work on the Breaks Bible?`, a: `It is for the first 100 buyers, while they last, and it takes $5 off the $19 price. If the code is gone, the book is still $19 on the same page.` },
        ],
      },

      `**Want more crate knowledge?** Grab the free [Breaks Bible Sampler](/bundle/) and get crate finds every Saturday in the [From the Sales Crates](https://fromthesalescrates.beehiiv.com/subscribe?utm_source=website&utm_medium=blog&utm_campaign=gift_guide_2026) newsletter.`,
    ],
    // One entry per gift, in page order. prerender.mjs turns this into
    // ItemList JSON-LD. Names and links match the body above.
    itemList: [
      { name: 'The Breaks Bible', url: 'https://digginginthesalescrates.com/bundle/' },
      { name: 'Turntable Lab Ed Hertz Slipmat', url: 'https://www.turntablelab.com/products/turntable-lab-ed-hertz-slipmat-single?aff=56122' },
      { name: 'Turntable Lab Cork Record Mat', url: 'https://www.turntablelab.com/products/turntable-lab-cork-record-mat?aff=56122' },
      { name: 'Turntable Lab Archival Rice Paper Inner Record Sleeves, 50-pack', url: 'https://www.turntablelab.com/products/turntable-lab-archival-inner-record-rice-paper-sleeves-50-units?aff=56122' },
      { name: 'Record Corner Vinyl Storage and Display Unit', url: 'https://www.turntablelab.com/products/record-corner-vinyl-storage-display-unit?aff=56122' },
      { name: 'Gifts for Hip-Hop Vinyl Collectors (Amazon Idea List)', url: 'https://www.amazon.com/shop/ditsc.com/list/2IXPWH4DEM0A7?tag=josephnicho03-20' },
      { name: '10 Vinyl Accessories Every New Collector Needs (Amazon Idea List)', url: 'https://www.amazon.com/shop/ditsc.com/list/18AL82FBV7ISK?tag=josephnicho03-20' },
      { name: 'Spin Clean MKII Record Washing System', url: 'https://www.turntablelab.com/products/spin-clean-spin-clean-mkii-record-washing-system?aff=56122' },
      { name: 'VNYL gift membership', url: 'https://tidd.ly/4ywTvYZ' },
      { name: 'Line Phono Cube Turntable Stand / Record Storage', url: 'https://www.turntablelab.com/products/line-phono-cube-turntable-stand-record-storage?aff=56122' },
      { name: 'AIAIAI TMA-2 DJ Modular Headphones', url: 'https://www.turntablelab.com/products/aiaiai-tma-2-headphones-dj-preset?aff=56122' },
      { name: 'Retrolife R512 all-in-one record player', url: 'https://tidd.ly/4vOWBpT' },
      { name: 'Audio-Technica AT-LP120XUSB-BK Direct Drive Turntable', url: 'https://www.turntablelab.com/products/audio-technica-at-lp120xusb-bk-direct-drive-usb-turntable-black?aff=56122' },
      { name: "Recordbuilds Aspiring Audiophile's Den", url: 'https://recordbuilds.com/aspiring-audiophiles-den/' },
      { name: 'Used hi-fi gear from Village Vinyl and HiFi', url: 'https://www.villagevinylhifi.com/?utm_source=ditsc&utm_medium=referral&utm_campaign=village-vinyl-hifi' },
    ],
    // No shopArtists: this post is not about one artist, so the "Shop these
    // artists" section is left off.
    seo: {
      title: `Holiday Gift Guide for Record Collectors, 2026`,
      description: `Gifts for vinyl collectors, from $15 slipmats and the Breaks Bible to a Spin Clean, first record players, and used hi-fi in Boston. Prices checked December 8, 2026.`,
    },
  },

  'michael-jackson-thriller-or-bad-which-to-buy': {
    slug: 'michael-jackson-thriller-or-bad-which-to-buy',
    image: '/og/michael-jackson-thriller-or-bad-which-to-buy.png',
    title: `Thriller or Bad: Which Michael Jackson Record Should You Actually Buy?`,
    series: 'MARKET WATCH',
    date: '2026-11-16',
    dateDisplay: 'November 16, 2026',
    excerpt: `Thriller had seven top 10 singles. Bad had five number ones. Neither is scarce, so the buying question is condition and edition: the 2026 Thriller reissue, the MoFi One-Step sets, and what our search showed on November 16.`,
    body: [
      `Thriller or Bad. You only get one. We asked that on our channel this month and the comments split hard. Which album is better is your call. Which copy to buy is ours, and that answer is easier.`,

      { type: 'h2', text: `The case on paper` },
      `Thriller came out November 29, 1982 on Epic. Seven singles came off it, and all seven reached the Billboard Hot 100 top 10, with "Billie Jean" and "Beat It" going to number one. The RIAA has it at 34 times platinum in the US.`,
      `Bad followed on August 31, 1987, Jackson's last album with Quincy Jones. It did something Thriller did not: five Hot 100 number ones from one record ("I Just Can't Stop Loving You," "Bad," "The Way You Make Me Feel," "Man in the Mirror" and "Dirty Diana"), plus "Smooth Criminal" in the top 10. It is 11 times platinum in the US.`,

      { type: 'h2', text: `What that means in the bins` },
      `Those numbers are the whole market story. Neither record is rare, and you should not pay a rarity price for a common pressing. When we searched on November 16, 2026, Thriller came back with listings from all four marketplaces we check. Bad came back mostly from Discogs sellers, so read the condition grades on those listings before you look at the price.`,
      { type: 'cta', label: 'Compare every Thriller copy', href: '/search/?q=thriller', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },
      { type: 'cta', label: 'Compare every Bad copy', href: '/search/?q=michael+jackson+bad', note: 'Most listings were on Discogs when we checked.' },

      { type: 'h2', text: `The new editions` },
      {
        type: 'table',
        caption: `New editions, as listed by the label or retailer, checked November 16, 2026`,
        columns: ['Edition', 'What it is', 'Listed price'],
        rows: [
          ['Thriller, 2026 reissue (Sony)', 'Red and black marble LP, dated October 30, 2026', '£29.99 at Piccadilly Records (UK)'],
          ['Thriller, MoFi UltraDisc One-Step', '180g 33 RPM, from the original analog master tapes, 40,000 numbered', '$100 on MoFi\'s page'],
          ['Bad, MoFi UltraDisc One-Step', '180g 45 RPM 2LP box, 6,000 numbered, adds "Leave Me Alone"', '$125 at MoFi'],
        ],
      },
      `Read the MoFi spec sheets side by side. MoFi says its Thriller set was mastered from the original analog tapes. For Bad, it lists a Mitsubishi X-80 16-bit/48kHz digital master as the source. That is not a knock on the record. It does mean the $125 Bad box is a premium cut of a digital source, not an analog upgrade, and you should buy it for the 45 RPM format and the bonus track, not for a new source tape.`,

      { type: 'h2', text: `Our call` },
      `If you want a player, buy a clean used copy of whichever album you play more. Both were pressed in huge numbers, so pay for condition, not age, and skip any seller who prices a common copy like a grail. If you want one premium copy, Thriller's One-Step is the better-documented buy because of its analog source. Buy the Bad box if the 45 RPM cut and "Leave Me Alone" matter to you. We have not A/B tested these pressings, so this is a call on specs and supply, not sound.`,

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `Which album had more number one singles, Thriller or Bad?`, a: `Bad, with five Billboard Hot 100 number ones. Thriller had two, "Billie Jean" and "Beat It," but all seven of its singles reached the top 10.` },
          { q: `Is an original Thriller LP rare?`, a: `No. Thriller is certified 34 times platinum in the US, so original-era copies are common. Pay for condition, not age.` },
          { q: `Is the MoFi Bad One-Step from analog tapes?`, a: `No. MoFi lists a Mitsubishi X-80 16-bit/48kHz digital master as the source. MoFi's Thriller One-Step is listed as mastered from the original analog master tapes.` },
          { q: `Where can I compare Thriller and Bad copies?`, a: `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'Michael Jackson vinyl', href: '/artists/michael-jackson/' },
        { text: 'Which Copy of Fleetwood Mac\'s Rumours Should You Actually Buy?', href: '/blog/fleetwood-mac-rumours-vinyl-which-copy-to-buy/' },
        { text: 'The Money Is Moving to Originals, and the Data Proves It', href: '/blog/original-pressings-market-premium-2026/' },
        { text: 'Discogs vs eBay for Records', href: '/discogs-vs-ebay-for-records/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'Michael Jackson: Thriller',
        pageSlug: 'michael-jackson',
        amazonEligible: true,
        amazonSearchTerm: 'michael jackson thriller vinyl',
        searchTerms: {
          discogs: 'Michael Jackson Thriller',
          ebay: 'Michael Jackson Thriller vinyl LP',
          cdandlp: 'Michael Jackson Thriller',
        },
      },
      {
        name: 'Michael Jackson: Bad',
        pageSlug: 'michael-jackson',
        amazonEligible: true,
        amazonSearchTerm: 'michael jackson bad vinyl',
        searchTerms: {
          discogs: 'Michael Jackson Bad',
          ebay: 'Michael Jackson Bad vinyl LP 1987',
          cdandlp: 'Michael Jackson Bad',
        },
      },
    ],
    seo: {
      title: `Thriller or Bad on Vinyl: Which Michael Jackson LP to Buy`,
      description: `Thriller had seven top 10 singles; Bad had five number ones. Neither is rare. Which copy to buy, plus the 2026 Thriller reissue and the MoFi One-Step sets.`,
    },
  },

  'czarface-vinyl-collecting-guide': {
    slug: 'czarface-vinyl-collecting-guide',
    image: '/og/czarface-vinyl-collecting-guide.png',
    title: `Czarface on Vinyl: Where to Start, and What Each Record Costs Right Now`,
    series: 'CRATE SPOTLIGHT',
    date: '2026-11-09',
    dateDisplay: 'November 9, 2026',
    excerpt: `Czarface is Inspectah Deck, 7L and Esoteric. Where to start with the records, including the Knull & Void 12-inch from Venom: The Last Dance, and what our search showed on November 9.`,
    body: [
      `Czarface formed in 2013 when 7L and Esoteric teamed up with Wu-Tang Clan's Inspectah Deck, and the catalog has grown into a long run of albums since. If our Method Man clip sent you here, the record we played is "Knull & Void," the 12-inch from the Venom: The Last Dance soundtrack, with Method Man and Frankie Pulitzer. That clip pulled more than 90,000 views, so this is the buying guide. It pairs with our [Czarface page](/artists/czarface/).`,

      { type: 'h2', text: `The single in our clip` },
      `"Knull & Void" is a pink-vinyl 12-inch on Silver Age, listed on Discogs as a 33 RPM EP dated 2025. The catch is supply: a Getondown listing for a numbered pink, black and white splatter pressing, limited to 500 copies at $24.98, showed sold out, and so did Ear Candy at $26.34. The German shop decks.de listed it in stock at 22.14 euros. In our own search it returns two Discogs listings and nothing from the other marketplaces, so expect to buy it there.`,

      { type: 'h2', text: `Where to start` },
      `The debut, Czarface, came out February 19, 2013 on Brick Records, and it is the origin story. Discogs has several pressings, including limited and repress editions. After that, the guest-headliner records are the ones collectors chase: Czarface Meets Metal Face (2018, with MF DOOM) and Czarface Meets Ghostface (2019, with Ghostface Killah).`,

      { type: 'h2', text: `The new album` },
      `Czarface Meets Frankie Pulitzer is the 2026 album, dated August 28, with Busta Rhymes, Method Man (on "Mad Technology") and El-P among the guests. Music Direct lists the standard LP at $29.99, and Good Taste Records had a ruby red indie exclusive at $34 that showed as sold out when we checked. In our search, CDandLP listed it from $45.43, a big step above the retail price, so compare before you buy.`,

      { type: 'h2', text: `What our search showed on November 9` },
      `These are the lowest listings we saw in our own search on November 9, 2026. Prices move daily, so treat them as a starting point.`,
      {
        type: 'table',
        caption: `Starting prices in Digging in the Sales Crates search, November 9, 2026`,
        columns: ['Record', 'Where', 'Starting price'],
        rows: [
          ['[Czarface Meets Ghostface](https://www.turntablelab.com/products/czarface-czarface-meets-ghostface-vinyl-lp?aff=56122) (new)', 'Turntable Lab', '$22.95'],
          ['[A Fistful of Peril](https://www.turntablelab.com/products/czarface-a-fistful-of-peril-vinyl-lp?aff=56122) (new)', 'Turntable Lab', '$23.95'],
          ['[Czarface Meets Metal Face](https://www.turntablelab.com/products/czarface-mf-doom-czarface-meets-metal-face-vinyl-lp?aff=56122) (new)', 'Turntable Lab', '$26.95'],
          ['[Super What?](https://www.turntablelab.com/products/czarface-mf-doom-super-what-vinyl-lp?aff=56122) (new)', 'Turntable Lab', '$27.95'],
          ['[Czarmageddon!](https://www.turntablelab.com/products/czarface-czarmageddon-vinyl-lp?aff=56122) (new)', 'Turntable Lab', '$31.95'],
          ['Czarface, 2013 debut', 'eBay', '$40.26'],
          ['Czarface Meets Frankie Pulitzer', 'CDandLP', '$45.43'],
        ],
      },
      `Nearly every older record is in the $23 to $32 range new, except the 2013 debut, which started at $40.26 on eBay.`,
      { type: 'cta', label: 'Search Czarface copies', href: '/search/?q=czarface', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },

      { type: 'h2', text: `Our call` },
      `Start with Czarface Meets Ghostface or Metal Face new from Turntable Lab, both under about $27. They are the easiest buys and the best sense of what the group does. Add the debut if you want the origin, and for the new album, Music Direct lists it at $29.99 while CDandLP was $45.43 in our search. If you want the exact record from our clip, go to Discogs for "Knull & Void" and check each listing's condition and details. That is a price call, not a pressing comparison; we have not A/B tested these copies.`,

      { type: 'h2', text: `Shop local` },
      `DJ 7L's own record shop, Soundtracks in Beverly, MA, is one of our featured Stores We Dig, and it is pinned on our [Czarface page](/artists/czarface/). If you are on the North Shore, go dig there.`,

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `Who is in Czarface?`, a: `Inspectah Deck of Wu-Tang Clan, 7L and Esoteric. Wikipedia says the group formed in 2013.` },
          { q: `Is Method Man on a Czarface record?`, a: `Yes. He is featured with Frankie Pulitzer on the "Knull & Void" 12-inch from Venom: The Last Dance, and a retailer tracklist credits him on "Mad Technology" on the 2026 album Czarface Meets Frankie Pulitzer.` },
          { q: `Where can I buy "Knull & Void"?`, a: `In our November 9 search it came up only on Discogs. Two US retailers we checked showed it sold out.` },
          { q: `Which Czarface album should I buy first?`, a: `Czarface Meets Ghostface (2019) or Czarface Meets Metal Face (2018). Both started at under $27 new in our November 9 search.` },
          { q: `Where can I compare copies?`, a: `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'Czarface vinyl', href: '/artists/czarface/' },
        { text: 'Starting a Wu-Tang Vinyl Collection: 36 Chambers, Reissues and Essential Solo Albums', href: '/blog/wu-tang-clan-vinyl-collecting-guide/' },
        { text: 'Collecting MF DOOM on Vinyl: What\'s Worth Chasing and What to Verify First', href: '/blog/mf-doom-vinyl-collecting-guide/' },
        { text: 'Discogs vs eBay for Records', href: '/discogs-vs-ebay-for-records/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'Czarface: Knull & Void (12 inch)',
        pageSlug: 'czarface',
        searchTerms: {
          discogs: 'Czarface Knull & Void',
          ebay: 'Czarface Knull Void vinyl',
          cdandlp: 'Czarface Knull Void',
        },
      },
      {
        name: 'Czarface: Czarface Meets Frankie Pulitzer',
        searchTerms: {
          discogs: 'Czarface Meets Frankie Pulitzer',
          ebay: 'Czarface Meets Frankie Pulitzer vinyl',
          cdandlp: 'Czarface Frankie Pulitzer',
        },
      },
      {
        name: 'Czarface: Czarface Meets Ghostface',
        searchTerms: {
          discogs: 'Czarface Meets Ghostface',
          ebay: 'Czarface Meets Ghostface vinyl',
          cdandlp: 'Czarface Ghostface',
        },
      },
      {
        name: 'Czarface: Czarface Meets Metal Face',
        searchTerms: {
          discogs: 'Czarface Meets Metal Face',
          ebay: 'Czarface Meets Metal Face vinyl',
          cdandlp: 'Czarface Metal Face',
        },
      },
    ],
    seo: {
      title: `Czarface Vinyl: Where to Start and What It Costs`,
      description: `Czarface on vinyl: where to start with Inspectah Deck, 7L and Esoteric, what Czarface Meets Frankie Pulitzer costs, and where to search the records.`,
    },
  },

  'beastie-boys-looking-down-the-barrel-of-a-gun-sample': {
    slug: 'beastie-boys-looking-down-the-barrel-of-a-gun-sample',
    image: '/og/beastie-boys-looking-down-the-barrel-of-a-gun-sample.png',
    title: `Two Records Built Beastie Boys' "Looking Down the Barrel of a Gun." Here Is How to Buy Both.`,
    series: 'SAMPLE DNA',
    date: '2026-11-03',
    dateDisplay: 'November 3, 2026',
    excerpt: `"Looking Down the Barrel of a Gun" on Paul's Boutique rests on the Incredible Bongo Band and Mountain. Where each record comes from, and what Bongo Rock, Climbing! and Paul's Boutique cost in our search on November 3.`,
    body: [
      `Paul's Boutique came out July 25, 1989 on Capitol, and the Dust Brothers built it almost entirely from other people's records. Wikipedia counts 105 songs sampled across the album. "Looking Down the Barrel of a Gun" is one of the sparse ones. The Vinyl Factory credits it with just two records: the Incredible Bongo Band's "Last Bongo in Belgium" and Mountain's "Mississippi Queen." Some fan guides list extra fragments, and the sources disagree on them, so we are sticking to the two everyone names. Our video on this track passed 150,000 views across platforms. This is the buying guide, and it pairs with our [Beastie Boys page](/artists/beastie-boys/).`,

      { type: 'h2', text: `Record one: "Last Bongo in Belgium"` },
      `It is track four on Bongo Rock (1973, Pride/MGM), a studio project Michael Viner started in 1972 while working at MGM Records. The track runs 6:55 and is credited to Perry Botkin Jr. and Viner. The same album holds the band's "Apache," one of the best-known breakbeats in hip-hop, which is why the whole LP gets mined. The fan site Paul's Boutique Info lists "Last Bongo in Belgium" as the main beat of the Beastie Boys track.`,

      { type: 'h2', text: `Record two: "Mississippi Queen"` },
      `Mountain's "Mississippi Queen" opens Climbing!, released March 7, 1970 on Windfall Records. Leslie West played guitar and sang, Felix Pappalardi produced and played bass, and Corky Laing was on drums. Discogs lists plenty of Climbing! pressings, including US Windfall copies, UK Bell copies, and reissues from Friday Music (2017) and Music On Vinyl (2023).`,

      { type: 'h2', text: `What our search showed on November 3` },
      `These are the lowest listings we saw for each record in our own search on November 3, 2026. Prices move daily, so treat them as a starting point.`,
      {
        type: 'table',
        caption: `Starting prices in Digging in the Sales Crates search, November 3, 2026`,
        columns: ['Record', 'Where', 'Starting price'],
        rows: [
          ['Bongo Rock, Deluxe 40th Anniversary Edition (new)', 'Turntable Lab', '$25.95'],
          ['Bongo Rock (used)', 'CDandLP', '$31.01'],
          ['Bongo Rock, 1973 original', 'eBay', '$95.00'],
          ['Mountain, Climbing! (used)', 'eBay', '$6.99'],
          ['Paul\'s Boutique LP (new)', 'Turntable Lab', '$29.95'],
        ],
      },
      `Climbing! was the bargain. Most of the eBay listings we saw sat between about $10 and $27.`,
      { type: 'cta', label: 'Search Bongo Rock copies', href: '/search/?q=incredible+bongo+band', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },

      { type: 'h2', text: `Our call` },
      `Buy Climbing! used. It is the cheapest half of this sample and the one with the most pressings to choose from, so match your label to a Discogs entry before you pay. For Bongo Rock, the new Deluxe 40th Anniversary edition at about $26 is the low-risk buy; the 1973 original costs collector money, and we would only pay it for a clean copy. If you want the album both records ended up on, [Paul's Boutique](/search/?q=beastie+boys+paul%27s+boutique) runs about $30 new. That is taste and price, not a pressing comparison; we have not A/B tested these copies. More Beastie Boys digging is on [our Isaac Hayes post](/blog/isaac-hayes-beastie-boys-ghostface-sample-dig/) and the [Beastie Boys page](/artists/beastie-boys/).`,

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `What does "Looking Down the Barrel of a Gun" sample?`, a: `According to The Vinyl Factory, the Incredible Bongo Band's "Last Bongo in Belgium" and Mountain's "Mississippi Queen." Some fan guides list additional fragments, and the sources disagree.` },
          { q: `Which Beastie Boys album is it on?`, a: `Paul's Boutique, released July 25, 1989 on Capitol.` },
          { q: `Which album has "Last Bongo in Belgium"?`, a: `Bongo Rock by the Incredible Bongo Band (Pride/MGM, 1973). It is track four.` },
          { q: `Where can I compare copies?`, a: `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'Beastie Boys vinyl', href: '/artists/beastie-boys/' },
        { text: 'The Beastie Boys and Ghostface Went Digging in the Same Catalog, Twelve Years Apart', href: '/blog/isaac-hayes-beastie-boys-ghostface-sample-dig/' },
        { text: 'DJ Premier Built "Beyond Comprehension" on The Band\'s "Up on Cripple Creek"', href: '/blog/gang-starr-beyond-comprehension-the-band-cripple-creek/' },
        { text: 'Discogs vs eBay for Records', href: '/discogs-vs-ebay-for-records/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'Beastie Boys: Paul\'s Boutique',
        pageSlug: 'beastie-boys',
        searchTerms: {
          discogs: 'Beastie Boys Paul\'s Boutique',
          ebay: 'Beastie Boys Paul\'s Boutique vinyl',
          cdandlp: 'Beastie Boys Paul\'s Boutique',
        },
      },
      {
        name: 'Incredible Bongo Band: Bongo Rock',
        searchTerms: {
          discogs: 'Incredible Bongo Band Bongo Rock',
          ebay: 'Incredible Bongo Band Bongo Rock vinyl',
          cdandlp: 'Incredible Bongo Band Bongo Rock',
        },
      },
      {
        name: 'Mountain: Climbing!',
        searchTerms: {
          discogs: 'Mountain Climbing',
          ebay: 'Mountain Climbing LP Windfall',
          cdandlp: 'Mountain Climbing',
        },
      },
    ],
    seo: {
      title: `"Looking Down the Barrel of a Gun" Sample: Bongo Rock and Climbing! on Vinyl`,
      description: `Beastie Boys built "Looking Down the Barrel of a Gun" from the Incredible Bongo Band and Mountain. Which albums to buy, what they cost, and where to search them.`,
    },
  },

  'fleetwood-mac-rumours-vinyl-which-copy-to-buy': {
    slug: 'fleetwood-mac-rumours-vinyl-which-copy-to-buy',
    image: '/og/fleetwood-mac-rumours-vinyl-which-copy-to-buy.png',
    title: `Which Copy of Fleetwood Mac's Rumours Should You Actually Buy?`,
    series: 'MARKET WATCH',
    date: '2026-10-26',
    dateDisplay: 'October 26, 2026',
    excerpt: `Bone Thugs sampled "The Chain," and Rumours is in every bin. How to read a 1977 BSK 3010 or K 56344 original, what the Discogs numbers showed on October 26, and which reissue to buy instead.`,
    body: [
      `Rumours came out February 4, 1977, and it sold so many copies that finding one is never the problem. Choosing one is. We covered the Bone Thugs flip of "The Chain" in [our earlier post](/blog/bone-thugs-fleetwood-mac-the-chain-sample/). This post answers the buying question.`,

      { type: 'h2', text: `The originals: BSK 3010 and K 56344` },
      `The US original is Warner Bros. BSK 3010; the UK original is K 56344. The catalog number tells you little. Discogs splits the 1977 US copies by pressing plant (Los Angeles, Jacksonville, Gloversville and Pitman among them) and lists a US club edition under the same number. The runout and sleeve do the work.`,
      `The most-owned US entry on Discogs is a Jacksonville pressing with a textured sleeve, an 11" x 22" foldout insert, and "MASTERED BY CAPITOL" in the runout. Over 20,000 collectors list it. The UK entry we checked has etched runouts crediting "ALLEN" and "EG" and a non-textured sleeve; Discogs lists other UK variants separately, so match your copy to a specific entry.`,

      { type: 'h2', text: `What the numbers looked like` },
      `These are the price stats on each Discogs release page when we checked on October 26, 2026. Lows tend to be the roughest copies, so read them as floors.`,
      {
        type: 'table',
        caption: `Rumours pressings, Discogs release-page price stats on October 26, 2026`,
        columns: ['Pressing', 'Label / cat #', 'Low', 'Median'],
        rows: [
          ['US 1977, Jacksonville pressing', 'Warner Bros. BSK 3010', '$6.00', '$26.18'],
          ['UK 1977', 'Warner Bros. K 56344', '$2.25', '$26.67'],
          ['Europe 2021 repress', 'Warner Records 9362-49793-5', '$13.75', '$26.21'],
          ['US 2025 reissue', 'Reprise R1 3010', '$24.21', '$27.29'],
        ],
      },
      `The medians sit within a dollar or two of each other. A typical old copy costs about what a new one does.`,
      { type: 'cta', label: 'Compare every Rumours copy', href: '/search/?q=fleetwood+mac+rumours', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },

      { type: 'h2', text: `The reissues` },
      `The 2021 European repress was cut by Chris Bellman and pressed by Optimal in Germany, with a fold-out sheet. The 2025 Reprise reissue was made in the Czech Republic and also carries Bellman's "CB" in the runout. Turntable Lab had the 2025 edition new at $27.95 in our search.`,

      { type: 'h2', text: `Our call` },
      `If you want a player, buy a cheap original and stop thinking about it. If you want a keeper, pay median for a clean US copy that still has the insert, and check the runout against the Discogs entry before you pay. If you want zero risk, buy the 2025 new. We would take the clean original at the same money, but that is taste, not a measurement.`,

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `What is the US original catalog number for Rumours?`, a: `Warner Bros. BSK 3010, from 1977. The UK original is K 56344. Discogs lists many 1977 variants from different plants, so match your runout and sleeve to a specific entry.` },
          { q: `Is an original Rumours worth a lot more than a reissue?`, a: `Not in the Discogs stats we checked on October 26, 2026. The medians on the US original, UK original, 2021 European repress and 2025 reissue entries were all between about $26 and $27. Lows ranged from $2.25 to $24.21.` },
          { q: `What did Bone Thugs-N-Harmony sample from Rumours?`, a: `"The Chain." It is the base of "Wind Blow" on Strength & Loyalty (2007).` },
          { q: `Where can I compare Rumours copies?`, a: `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'Fleetwood Mac vinyl', href: '/artists/fleetwood-mac/' },
        { text: 'Bone Thugs Flipped "The Chain," and Rumours Is Still the Cheapest Grail in the Store', href: '/blog/bone-thugs-fleetwood-mac-the-chain-sample/' },
        { text: 'Heart of Glass Became Work It, and Parallel Lines Is Still a Ten Dollar Record', href: '/blog/blondie-heart-of-glass-missy-elliott-work-it/' },
        { text: 'The Money Is Moving to Originals, and the Data Proves It', href: '/blog/original-pressings-market-premium-2026/' },
        { text: 'Discogs vs eBay for Records', href: '/discogs-vs-ebay-for-records/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'Fleetwood Mac: Rumours',
        pageSlug: 'fleetwood-mac',
        amazonEligible: true,
        amazonSearchTerm: 'fleetwood mac rumours vinyl',
        searchTerms: {
          discogs: 'Fleetwood Mac Rumours',
          ebay: 'Fleetwood Mac Rumours BSK 3010 1977',
          cdandlp: 'Fleetwood Mac Rumours',
        },
      },
    ],
    seo: {
      title: `Rumours Vinyl: Original Pressing or Reissue to Buy?`,
      description: `Bone Thugs sampled "The Chain," and Rumours is in every bin. How to read a 1977 BSK 3010 or K 56344 original, and which reissue to buy instead.`,
    },
  },

  'eminem-rock-bottom-janis-joplin-summertime-sample': {
    slug: 'eminem-rock-bottom-janis-joplin-summertime-sample',
    image: '/og/eminem-rock-bottom-janis-joplin-summertime-sample.png',
    title: `Eminem Opened "Rock Bottom" With Janis Joplin. Here's Which Cheap Thrills to Buy.`,
    series: 'MARKET WATCH',
    date: '2026-10-19',
    dateDisplay: 'October 19, 2026',
    excerpt: `Eminem's "Rock Bottom" opens with Janis Joplin's "Summertime." Which Cheap Thrills to buy (1968 stereo, mono, or reissue), plus which Slim Shady LP to own.`,
    body: [
      `The opening of Eminem's "Rock Bottom" is not Eminem. It is a 1968 San Francisco band with Janis Joplin out front, and the record it came from is one of the easier old rock LPs to find. The cheapest Cheap Thrills on Discogs on October 19 was two dollars.`,
      { type: 'embed', provider: 'facebook-reel', url: 'https://www.facebook.com/reel/2915035918891631/', title: 'Eminem flip reel: Rock Bottom and Summertime', caption: `This one hit 226,979 views on Facebook. Here is the record behind it.` },

      { type: 'h2', text: `The sample: "Rock Bottom" and "Summertime"` },
      `Jeff and Mark Bass, the Bass Brothers, produced "Rock Bottom" for The Slim Shady LP, which came out February 23, 1999 on Aftermath and Interscope. MusicBrainz lists the track as sampling "Summertime" by Big Brother and the Holding Company, and American Songwriter says Eminem used Joplin's version at the start of the song. WhoSampled lists it as multiple elements rather than one loop.`,
      `The song underneath is older than all of it. "Summertime" is the George Gershwin and DuBose Heyward tune from 1934. Discogs notes that the 1968 front cover wrongly credits it to "Gershwin Bros." while the label credits Gershwin and Heyward, and it credits the arrangement to Sam Andrew. That is the kind of sleeve detail worth knowing before you buy.`,

      { type: 'h2', text: `The record: Cheap Thrills` },
      `Cheap Thrills came out August 12, 1968 on Columbia. It was Big Brother's last album with Joplin. Producer John Simon added crowd noise to make it sound live, and the R. Crumb cover is the part everyone remembers. It reached number one on the Billboard Top LPs chart for eight nonconsecutive weeks in 1968, and it went into the Grammy Hall of Fame in 2007.`,
      `Want the band's full page? See [Big Brother and the Holding Company](/artists/big-brother-and-the-holding-company/).`,
      { type: 'embed', provider: 'facebook-reel', url: 'https://www.facebook.com/reel/1094707699750110/', title: 'Big Brother and the Holding Company Sample DNA reel', caption: `Our Sample DNA take on the Big Brother side of the story.` },

      { type: 'h2', text: `The "live album" that mostly isn't` },
      `The 1968 sleeve says "Live material recorded at Bill Graham's Fillmore Auditorium," and Discogs credits three tracks as live. Wikipedia says only "Ball and Chain" was recorded live, on April 13, 1968 at the Winterland Ballroom. The sources disagree, so we are not picking one for you. What is not in dispute is the crowd noise John Simon added in the studio.`,

      { type: 'h2', text: `Which copy of Cheap Thrills to buy` },
      `The prices below are the cheapest Discogs listing on October 19, 2026, with the number of copies listed. The cheapest copy is often the roughest one, so read them as a floor, not a price.`,
      {
        type: 'table',
        caption: `Cheap Thrills pressings, cheapest Discogs listing on October 19, 2026`,
        columns: ['Pressing', 'Label / cat #', 'Year', 'What to know', 'Cheapest on Discogs'],
        rows: [
          ['US original, stereo', 'Columbia KCS 9700', '1968', `Gatefold, red "360 Sound" labels. A "T" in the runout points to Terre Haute, but other plants pressed 1968 copies too, so match yours to its exact Discogs entry.`, '$2.00 (158 listed)'],
          ['US original, mono', 'Columbia KCL 2900', '1968', `Red label with white "MONO" at the bottom. Far fewer copies out there than stereo.`, '$85.00 (4 listed)'],
          ['UK original, stereo', 'CBS 63392 (S 63392)', '1968', `Laminated front, unlaminated back, "Made in England" labels, runouts 63392 A1 / B1 (or A2 / B2).`, '$12.83 (23 listed)'],
          ['UK original, mono', 'CBS 63392', '1968', `Same number with no prefix. Per Discogs, "Patent Pending" marks a first press.`, '$38.30 (3 listed)'],
          ['US 1970 repress', 'Columbia KCS 9700', '1970', `Same number as the 1968 copy. Discogs marks two entries as represses, so check the label against the specific entry. We did not pull prices.`, 'not pulled'],
          ['US budget reissue', 'Columbia PC 9700', '1980', `The "PC" prefix is the tell. A fine player, not a 1968 copy.`, '$6.47 (60 listed)'],
          ['US 180g reissue', 'Columbia 88697 97824 1', '2011', `180 gram, gatefold, remastered.`, '$14.18 (34 listed)'],
          ['Europe 180g reissue', 'Music On Vinyl MOVLP464', '2012', `180 gram, gatefold, remastered.`, '$19.66 (81 listed)'],
          ['Mono reissue (RSD)', 'Legacy 88691947991', '2012', `Record Store Day Black Friday, limited to 3,000 and numbered. 180 gram from the original mono master.`, '$42.55 (2 listed)'],
          ['Mobile Fidelity 2x45', 'MFSL 2-453', '2016', `Numbered 2LP at 45 RPM, 180 gram, mastered by Krieg Wunderlich.`, '$42.34 (57 listed)'],
          ['Current EU reissue', 'Columbia 19075874991', '2018', `Gatefold.`, '$17.97 (79 listed)'],
        ],
      },
      { type: 'cta', label: 'Compare every Cheap Thrills copy', href: '/search/?q=cheap+thrills+big+brother', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },
      `Watch out for this: the 1968 US stereo, the 1970 repress and some later reissues all say KCS 9700. A listing that just says "original KCS 9700" proves nothing, so ask for label and runout photos. Discogs also lists a Simply Vinyl UK repress (SVLP 053). Claims about which copy sounds best, MoFi or mono or anything else, are opinion, and we have not A/B'd these, so we are not ranking them by ear.`,

      { type: 'h2', text: `Which copy of The Slim Shady LP to buy` },
      `Same rules. These are the cheapest Discogs listings on October 19, 2026.`,
      {
        type: 'table',
        caption: `The Slim Shady LP pressings, cheapest Discogs listing on October 19, 2026`,
        columns: ['Pressing', 'Label / cat #', 'Year', 'What to know', 'Cheapest on Discogs'],
        rows: [
          ['US 1999, colored labels', 'Aftermath / Interscope INT2-90287', '1999', `2LP with colored labels, a white hype sticker top left of the cover and a picture inner sleeve.`, '$66.60 (16 listed)'],
          ['US 1999, black/white labels', 'Interscope / Aftermath INT2-90287', '1999', `Same number and barcode as the colored-label copy. White inner sleeves with an "OFFICIAL RECORD" insert.`, '$14.99 (49 listed)'],
          ['Europe 1999', 'Aftermath 490 287-1', '1999', `Black labels, made in the EU, first copies came with a single-page insert.`, '$113.53 (7 listed)'],
          ['EU 180g reissue', 'Aftermath 606949028718', '2013', `Some track titles are censored on the back cover.`, '$28.08 (60 listed)'],
          ['US reissue', 'Aftermath / Interscope INT2-90287', '2014', `Same number as the original. "RE-1 WG/NRP" in the runouts tells you it is a reissue.`, '$28.09 (17 listed)'],
          ['20th anniversary 3LP', 'Aftermath / Interscope B0030025-01', '2019', `The 2LP album plus a bonus compilation LP, tri-fold jacket, poster.`, '$39.99 (18 listed)'],
          ['2023 RTI remaster', 'Aftermath / Interscope INT2-90287', '2023', `RTI pressing. Same catalog number again.`, '$33.33 (9 listed)'],
          ['2024 three-color edition', 'Interscope 602456143058', '2024', `Limited to 3,000 and numbered. Blue, orange and green LPs in a die-cut trifold jacket.`, '$68.00 (15 listed)'],
        ],
      },
      `One caution on the 1999 US copies. Discogs lists both the colored-label and the black/white-label 2LP as 1999, and we have not settled which one came first, so we are not calling either one the first pressing. Turntable Lab lists a black 2LP with a printed insert at $37.95, but its page showed a back-in-stock notice when we looked on October 19, so check stock before you click.`,
      { type: 'cta', label: 'Compare every Slim Shady LP copy', href: '/search/?q=slim+shady+lp', note: 'eBay, Discogs, CDandLP and Turntable Lab in one search.' },

      { type: 'h2', text: `Our call` },
      `Cheap Thrills is plentiful. There were 158 US stereo copies listed with a floor of two dollars, so buy a clean 1968 stereo for about what a reissue costs. Mono is a different hunt: four copies listed, and the cheapest was $85.`,
      `The Slim Shady LP is the opposite. The colored-label 1999 US copy had a floor of $66.60, and the Europe pressing was above $113. Most people should grab a reissue and put the difference toward something else in the crate.`,

      { type: 'h2', text: `FAQ` },
      {
        type: 'faq',
        items: [
          { q: `What does Eminem sample on "Rock Bottom"?`, a: `Big Brother and the Holding Company's 1968 recording of "Summertime," sung by Janis Joplin. It is from the album Cheap Thrills.` },
          { q: `Who produced "Rock Bottom"?`, a: `Jeff and Mark Bass, the Bass Brothers, for The Slim Shady LP (1999).` },
          { q: `Is Cheap Thrills a live album?`, a: `Not really. It was made to sound live with added crowd noise. Wikipedia says only "Ball and Chain" was recorded live, at Winterland on April 13, 1968, while the original sleeve credits live material to the Fillmore.` },
          { q: `How do I tell an original Cheap Thrills from a reissue?`, a: `1968 US copies are Columbia KCS 9700 (stereo) or KCL 2900 (mono) on red "360 Sound" labels. A "PC 9700" prefix means a later budget reissue. Check the runout: a "T" etched there points to the Terre Haute plant.` },
          { q: `Is the original Slim Shady LP vinyl expensive?`, a: `The 1999 US colored-label 2LP had a lowest Discogs ask of $66.60 on October 19, 2026. Reissues were listed from about $28. Compare eBay, Discogs, CDandLP and Turntable Lab in Vinyl Search before you buy.` },
        ],
      },
      { type: 'links', title: 'Keep digging', items: [
        { text: 'Big Brother and the Holding Company: every Cheap Thrills pressing', href: '/artists/big-brother-and-the-holding-company/' },
        { text: 'Bone Thugs Flipped "The Chain," and Rumours Is Still the Cheapest Grail in the Store', href: '/blog/bone-thugs-fleetwood-mac-the-chain-sample/' },
        { text: 'Fleetwood Mac vinyl', href: '/artists/fleetwood-mac/' },
        { text: 'Heart of Glass Became Work It, and Parallel Lines Is Still a Ten Dollar Record', href: '/blog/blondie-heart-of-glass-missy-elliott-work-it/' },
        { text: 'DJ Premier Built "Beyond Comprehension" on The Band\'s "Up on Cripple Creek"', href: '/blog/gang-starr-beyond-comprehension-the-band-cripple-creek/' },
        { text: 'The Money Is Moving to Originals, and the Data Proves It', href: '/blog/original-pressings-market-premium-2026/' },
        { text: 'Discogs vs eBay for Records', href: '/discogs-vs-ebay-for-records/' },
      ] },
      `Vinyl Search checks eBay, Discogs, CDandLP and Turntable Lab at once. Discogs links are plain links; we earn nothing on them.`,
    ],
    shopArtists: [
      {
        name: 'Big Brother and the Holding Company: Cheap Thrills (1968 stereo)',
        pageSlug: 'big-brother-and-the-holding-company',
        amazonEligible: true,
        amazonSearchTerm: 'cheap thrills big brother vinyl',
        searchTerms: {
          discogs: 'Big Brother Holding Company Cheap Thrills',
          ebay: 'Big Brother Cheap Thrills KCS 9700 1968',
          cdandlp: 'Big Brother Holding Company Cheap Thrills',
        },
      },
      {
        name: 'Big Brother and the Holding Company: Cheap Thrills (mono KCL 2900)',
        pageSlug: 'big-brother-and-the-holding-company',
        amazonEligible: false,
        searchTerms: {
          discogs: 'Big Brother Cheap Thrills KCL 2900',
          ebay: 'Big Brother Cheap Thrills KCL 2900 mono',
          cdandlp: 'Big Brother Holding Company Cheap Thrills CBS 63392',
        },
      },
      {
        name: 'Eminem: The Slim Shady LP',
        amazonEligible: true,
        amazonSearchTerm: 'slim shady lp vinyl',
        searchTerms: {
          discogs: 'Eminem Slim Shady LP',
          ebay: 'Eminem Slim Shady LP 1999 INT2-90287',
          cdandlp: 'Eminem Slim Shady LP',
        },
      },
    ],
    seo: {
      title: `Eminem's Rock Bottom Sample: Which Cheap Thrills to Buy`,
      description: `Eminem's "Rock Bottom" opens with Janis Joplin's "Summertime." Which Cheap Thrills to buy (1968 stereo, mono, or reissue) plus the Slim Shady LP.`,
    },
  },
  'gravediggaz-6-feet-deep-which-copy-to-buy': {
    slug: 'gravediggaz-6-feet-deep-which-copy-to-buy',
    image: '/og/gravediggaz-6-feet-deep-which-copy-to-buy.png',
    title: 'Which Copy of Gravediggaz\' 6 Feet Deep Should You Actually Buy?',
    series: 'MARKET WATCH',
    date: '2026-10-13',
    dateDisplay: 'October 13, 2026',
    excerpt: 'Gravediggaz\' 6 Feet Deep comes as a 2023 reissue, a 2024 blood splatter, a Vinyl Me, Please silver splatter and the 1994 original. Here is how to choose, and what to check before you click.',
    body: [
      'Gravediggaz\' 6 Feet Deep is the record people keep searching for on this site, and the searching is the easy part. The buying takes more thought, because the copies on offer are not interchangeable.',
      'First, what you are chasing. The album came out in August 1994 on Gee Street, the London label. It was Prince Paul\'s idea: he pulled together Frukwan, Poetic and a Prince Rakeem who was about to become RZA, several of them freshly out at Tommy Boy, and gave each a horror alias. Paul was the Undertaker; RZA became the RZArector. Paul produced most of it, RZA a few tracks, including "Graveyard Chamber." "Nowhere to Run, Nowhere to Hide" is credited as built on Eugene McDaniels\' "Jagger the Dagger," and by one account RZA first wanted that track as a solo cut. If you watched our Wu-Tang Wednesday clip, that is the song.',
      'Now the options.',
      'The 2023 reissue. A black 2LP in a gatefold on HHC, listed by Turntable Lab and Spin Dizzy as limited to 2,000 copies. On October 12, Turntable Lab\'s page showed it sold out, and Spin Dizzy had a handful left. Our search still returns two Turntable Lab results, so confirm stock before you click. A limited run this thin is a reason to move, not to wait.',
      'The 2024 blood splatter 2LP. Same label, colored vinyl, also sold out at Turntable Lab when we looked, with no edition size given.',
      'The Vinyl Me, Please silver splatter. This is the one we would buy. Vinyl Me, Please put out a 2022 reissue of the 2LP on silver splatter vinyl, and it is the copy collectors point to. It is not a store-shelf pressing like the HHC runs. Right now it turns up on eBay and Discogs, so compare listings and condition yourself; we are not quoting a number.',
      'The 1994 original. This is the copy most collectors mean when they say "the real one." We are not quoting a market value here. Condition, sleeve wear and which pressing you land on all move the price, and a number from a seller\'s listing is not a number you should pay against. Compare actual listings side by side before you commit.',
      'One wrinkle worth knowing for imports. Per Wikipedia and Albumism, the album was released under a different title, Niggamortis, everywhere outside the United States, and changed to 6 Feet Deep for the US. If you are hunting a non-US original, search both titles. Our search shows two listings under Niggamortis.',
      'Our rule on this one: if you want to hear the album tonight, buy whichever reissue is in stock. If you want the copy to own, go for the Vinyl Me, Please silver splatter. If you want the artifact, hunt the original and take your time.',
    ],
    shopArtists: [
      {
        name: 'Gravediggaz',
        pageSlug: 'gravediggaz',
        searchTerms: {
          discogs: 'Gravediggaz 6 Feet Deep',
          ebay: 'Gravediggaz 6 Feet Deep vinyl',
          cdandlp: 'Gravediggaz 6 Feet Deep',
        },
      },
    ],
    seo: {
      title: 'Gravediggaz 6 Feet Deep Vinyl: Which Copy to Buy | Digging in the Sales Crates',
      description: 'Gravediggaz 6 Feet Deep on vinyl: the 2023 HHC reissue, the 2024 blood splatter, the Vinyl Me, Please silver splatter and the 1994 original. What to check before you buy.',
    },
  },

  'gang-starr-beyond-comprehension-the-band-cripple-creek': {
    slug: 'gang-starr-beyond-comprehension-the-band-cripple-creek',
    image: '/og/gang-starr-beyond-comprehension-the-band-cripple-creek.png',
    title: 'DJ Premier Built "Beyond Comprehension" on The Band\'s "Up on Cripple Creek"',
    series: 'SAMPLE DNA',
    date: '2026-10-05',
    dateDisplay: 'October 5, 2026',
    excerpt: 'Gang Starr\'s "Beyond Comprehension" is built on the rhythm track of The Band\'s "Up on Cripple Creek." Here is how to find both records, and which Band pressing is not the complete album.',
    body: [
      'DJ Premier sourced one of the beats on Step in the Arena from a roots-rock record, not a jazz one, and that single detail says a lot about how he dug.',
      'The record is The Band\'s "Up on Cripple Creek," from their self-titled second album, released September 22, 1969 on Capitol. The track is "Beyond Comprehension," number six on Gang Starr\'s 1991 album for Chrysalis. Premier sampled the rhythm track, which is exactly the part a casual listener never traces. You feel the groove long before you think to ask where it came from.',
      'He was not the only one to borrow from it. The Beastie Boys worked a replayed piece of the song\'s vocals into "High Plains Drifter" on Paul\'s Boutique, so one 1969 Capitol record sits underneath two very different pieces of hip-hop history.',
      'That is the Premier method in miniature. Treat the whole record collection as raw material, and let the source genre land wherever it lands. He and Guru produced Step in the Arena themselves, recording in New York, and the album still sounds like nothing but Gang Starr.',
      'Gang Starr\'s track does not sound like a rock record, and that is the point of a good flip: the sample does the work and never announces itself. If you only ever knew the Gang Starr version, hearing the original is a small shock, and it sends you back to "Beyond Comprehension" listening differently. That is the kind of connection a collector gets to enjoy twice.',
      'Now the collecting part, because these two records each come with their own trap.',
      'Step in the Arena first. Original 1991 Chrysalis copies and later reissues carry the same title, and sellers do not always say which one they are listing. Check the label and the year in the listing before you pay original money for a reissue.',
      'The Band\'s second album is the trickier one. In 1980 Capitol issued it in its 16000 Series budget line, and that pressing dropped two tracks, "When You Awake" and "King Harvest (Has Surely Come)." The record is still a fine way to hear the groove Premier borrowed, but it is not the complete album. Read the track list before you assume you are getting the whole thing.',
      'Search "Gang Starr Step in the Arena" and "The Band The Band" on digginginthesalescrates.com and compare Discogs, eBay and CDandLP in one pass. Then drop the needle on both, back to back, and listen for the rhythm that travelled twenty-one years.',
    ],
    shopArtists: [
      {
        name: 'Gang Starr',
        pageSlug: 'gang-starr',
        searchTerms: {
          discogs: 'Gang Starr Step in the Arena',
          ebay: 'Gang Starr Step in the Arena vinyl',
          cdandlp: 'Gang Starr Step in the Arena',
        },
      },
      {
        name: 'The Band',
        pageSlug: 'the-band',
        searchTerms: {
          discogs: 'The Band The Band',
          ebay: 'The Band The Band Capitol vinyl LP',
          cdandlp: 'The Band The Band',
        },
      },
    ],
    seo: {
      title: 'Gang Starr "Beyond Comprehension" Sample: The Band\'s "Up on Cripple Creek" on Vinyl | Digging in the Sales Crates',
      description: 'DJ Premier sampled the rhythm track of The Band\'s "Up on Cripple Creek" for Gang Starr\'s "Beyond Comprehension." What to look for on Step in the Arena and The Band\'s 1969 Capitol album, and which budget pressing drops two tracks.',
    },
  },

  'isaac-hayes-beastie-boys-ghostface-sample-dig': {
    slug: 'isaac-hayes-beastie-boys-ghostface-sample-dig',
    image: '/og/isaac-hayes-beastie-boys-ghostface-sample-dig.png',
    title: 'The Beastie Boys and Ghostface Went Digging in the Same Catalog, Twelve Years Apart',
    series: 'CRATE SPOTLIGHT',
    date: '2026-09-28',
    dateDisplay: 'September 28, 2026',
    excerpt: 'The Dust Brothers took "Walk From Regio\'s" off Shaft for Paul\'s Boutique. Ghostface took "Going in Circles" off Black Moses. Neither reached for the obvious record, and Isaac Hayes originals still start under ten dollars.',
    body: [
      'Two different eras of hip-hop went looking for something in Isaac Hayes, and neither one reached for the obvious record.',
      'In 1989 the Dust Brothers built "The Sounds of Science" on Paul\'s Boutique around "Walk From Regio\'s," a cue buried deep in the Shaft soundtrack rather than the theme everybody knows. Twelve years later Ghostface Killah took "Going in Circles" off Black Moses for "Malcolm." One flip came from a double-LP film score, the other from a double-LP sprawl with a novelty sleeve. Neither is a greatest-hits pick. Both reward the kind of digging that reads track lists instead of covers.',
      'The entry point is still Hot Buttered Soul, released June 1969 on Enterprise, Stax\'s subsidiary imprint. Four tracks across forty-five minutes. Hayes took "By the Time I Get to Phoenix" and "Walk On By" and stretched them until they became something else, and in doing so he invented the template for symphonic soul that producers have been quarrying ever since. It is a foundational record that still sits in ordinary bins at ordinary prices.',
      'Now the collecting part, because Hayes rewards attention on exactly one axis: which copy you are holding.',
      'Hot Buttered Soul has plant variants. Discogs documents distinct Pitman and Monarch pressings of the 1969 Enterprise release under the same catalog number, ENS-1001. Same jacket, same label, different plant, and on a record this heavily pressed the runout tells you more than the sleeve does. It is the Rumours lesson again: read the etchings, not the seller\'s title.',
      'Black Moses is a trap, and the sleeve is why. The original 1971 Enterprise pressing, ENS-2-5003, came in a sleeve that unfolds into a cross-shaped poster of Hayes, on the theory that buyers would hang it on the wall. Plenty of them did. Search the title today and you will find listings for the discs with no cover, and listings for the cover with no discs, sold separately as art. Read the listing text carefully before you buy a complete copy, because a lot of what looks cheap is half a record.',
      'Shaft, ENS-2-5002, is the easy one. Originals turn up around six dollars.',
      'Search "Isaac Hayes Hot Buttered Soul," "Isaac Hayes Black Moses" and "Isaac Hayes Shaft" on digginginthesalescrates.com. Originals start under ten dollars across all three, which for a catalog this deeply sampled is the bargain of the week.',
    ],
    shopArtists: [
      {
        name: 'Isaac Hayes',
        pageSlug: 'isaac-hayes',
        searchTerms: {
          discogs: 'Isaac Hayes Hot Buttered Soul',
          ebay: 'Isaac Hayes Hot Buttered Soul vinyl',
          cdandlp: 'Isaac Hayes Hot Buttered Soul',
        },
      },
    ],
    seo: {
      title: 'Isaac Hayes Sampled by Beastie Boys and Ghostface: Collecting Hot Buttered Soul, Shaft and Black Moses | Digging in the Sales Crates',
      description: 'The Dust Brothers sampled "Walk From Regio\'s" from Shaft; Ghostface sampled "Going in Circles" from Black Moses. Which Hot Buttered Soul plant variant to look for, why Black Moses sleeves and discs sell separately, and why originals are still under ten dollars.',
    },
  },

  'blondie-heart-of-glass-missy-elliott-work-it': {
    slug: 'blondie-heart-of-glass-missy-elliott-work-it',
    image: '/og/blondie-heart-of-glass-missy-elliott-work-it.png',
    title: 'Heart of Glass Became Work It, and Parallel Lines Is Still a Ten Dollar Record',
    series: 'SAMPLE DNA',
    date: '2026-09-21',
    dateDisplay: 'September 21, 2026',
    excerpt: 'Timbaland built the rhythm bed of Missy Elliott\'s "Work It" on the intro synth from Blondie\'s "Heart of Glass." Why the Blondie side of that lineage is still a ten dollar record, and which runtime on the label tells you what you are actually buying.',
    body: [
      'Play the first four seconds of "Work It" and you are listening to Blondie. Timbaland built the rhythm bed of Missy Elliott\'s 2002 single on the intro synth pattern from "Heart of Glass," and once you hear it you cannot unhear it. It is not a chopped flip buried under new drums. It is the hook, sitting in front.',
      'What makes it a real Sample DNA record is that Timbaland did not stop there. "Work It" stacks Run-DMC\'s "Peter Piper," Rock Master Scott and the Dynamic Three\'s "Request Line" and the Harry Simeone Chorale\'s "Little Drummer Boy" on top of the Blondie line. Four records, three decades, one beat. Under Construction was Missy at her most openly nostalgic, and she and Timbaland built the album\'s biggest single out of a new wave band from CBGB.',
      'The Blondie side of that lineage is where the value sits. Parallel Lines landed September 8, 1978 on Chrysalis, catalog CHR 1192, cut at the Record Plant in New York with Mike Chapman producing. "Heart of Glass" was the album\'s disco experiment, tracked under the working title "Once I Had a Love (The Disco Song)," and the band nearly treated it as a throwaway. It became their first American number one instead, and the Library of Congress added the album to the National Recording Registry in 2024.',
      'Here is the part that matters if you are buying. There are two "Heart of Glass" runtimes in circulation on the LP. Original pressings carry the 3:54 album version. Later pressings swapped in the longer disco version at roughly 5:50, reportedly from March 1979 onward. Do not take a seller\'s word for which one you are getting. Read the runtime printed on the label, because on this record the timing is the fastest tell you have.',
      'Then check the price, because it is absurd. Original US Chrysalis copies of Parallel Lines start around ten dollars across the marketplaces we search. Autoamerican, the 1980 follow-up that gave us "Rapture," turns up from five. This is a band in the Rock and Roll Hall of Fame with an album in the National Recording Registry, and clean domestic originals cost less than lunch. Fleetwood Mac is the only other record we have written about where the gap between cultural weight and bin price runs this wide.',
      'Search "Blondie Parallel Lines" and "Blondie Autoamerican" on digginginthesalescrates.com and buy the one with the runtime you want.',
    ],
    shopArtists: [
      {
        name: 'Blondie',
        pageSlug: 'blondie',
        searchTerms: {
          discogs: 'Blondie Parallel Lines',
          ebay: 'Blondie Parallel Lines vinyl',
          cdandlp: 'Blondie Parallel Lines',
        },
      },
    ],
    seo: {
      title: 'Blondie Heart of Glass to Missy Elliott Work It: Collecting Parallel Lines | Digging in the Sales Crates',
      description: 'Timbaland sampled Blondie\'s "Heart of Glass" for Missy Elliott\'s "Work It." Which Parallel Lines pressing you want, the 3:54 versus 5:50 runtime fork, and why US originals are still around ten dollars.',
    },
  },

  'prince-around-the-world-in-a-day-crate-guide': {
    slug: 'prince-around-the-world-in-a-day-crate-guide',
    image: '/og/prince-around-the-world-in-a-day-crate-guide.png',
    title: 'Prince Buried the Follow-Up to Purple Rain on Purpose',
    series: 'CRATE SPOTLIGHT',
    date: '2026-09-15',
    dateDisplay: 'September 15, 2026',
    excerpt: 'Prince followed Purple Rain with a psychedelic left turn, released with no lead single and almost no publicity at his own request. It went to number one anyway. Why a double platinum album is still one of the cheapest serious records in the bins.',
    body: [
      'Prince had the biggest record in America and chose to walk away from it. Purple Rain was still on the charts when Around the World in a Day arrived on April 22, 1985, and almost nothing about the release made commercial sense.',
      'Warner Bros. put it out with minimal publicity at Prince\'s own request. No lead single. He wanted the album taken in full before anyone zeroed in on a track, so the label held the singles back nearly a month. Coming off a soundtrack that had sold in the tens of millions, that is close to unheard of.',
      'It worked anyway. The album went to number one on the Billboard 200 and was certified double platinum by July 2, 1985, roughly ten weeks after release. “Raspberry Beret” reached number two and “Pop Life” reached number seven. Critics were split, some of them harshly, and the record has spent forty years being reassessed upward.',
      'The sessions are the part collectors tend to miss. Recording ran from February to December 1984, and some of it predates the Purple Rain sessions entirely. This was not a panicked follow-up written after the fact. It was already partly finished while the movie was still building. The title track grew out of a demo by David Coleman, brother of Revolution keyboardist Lisa Coleman, which is why the album opens with finger cymbals and oud instead of a guitar.',
      'For the crate, the 1985 US original is a Paisley Park pressing through Warner Bros., catalog 25286, in a gatefold with a printed flap. Expect variation. The number turns up as 25286-1, as 9 25286-1 and as WB 1-25286 depending on where you look, and there are multiple US plants plus Canadian, European, Japanese and Australian pressings in circulation. Bernie Grundman mastered it, which matters if you care what the lacquer sounded like. Doug Henders painted the cover, and the psychedelic sleeve drew endless Sgt. Pepper comparisons that Prince flatly rejected in a 1985 Rolling Stone interview.',
      'Here is the market read. This is a double platinum album, so originals are common, and common is good news when the record is this underrated. Right now the search turns up thirty-two results across eBay, Discogs and Turntable Lab, with US originals starting around fourteen dollars and a first-press copy listed in the high teens. The fortieth anniversary remaster that landed in November 2025 added fresh supply on top of that.',
      'An album this good at that price is not a bargain that lasts forever. Reassessment eventually reaches the bins.',
      'Run it through digginginthesalescrates.com and compare the spread across Discogs, eBay and CDandLP before you commit.',
    ],
    shopArtists: [
      {
        name: 'Prince',
        pageSlug: 'prince',
        searchTerms: {
          discogs: 'Prince Around The World In A Day',
          ebay: 'Prince Around the World in a Day vinyl',
          cdandlp: 'Prince Around The World In A Day',
        },
      },
    ],
    seo: {
      title: 'Prince Around the World in a Day: Collecting the 1985 Paisley Park LP | Digging in the Sales Crates',
      description: 'Prince released Around the World in a Day with no lead single and minimal publicity, and it still hit number one. Pressing variants, the Bernie Grundman mastering, and why originals are still cheap.',
    },
  },

  'beatles-rubber-soul-2026-reissue': {
    slug: 'beatles-rubber-soul-2026-reissue',
    image: '/og/beatles-rubber-soul-2026-reissue.png',
    title: 'Rubber Soul Returns October 2, and the Capitol Version Is the Real Story',
    series: 'REISSUE RADAR',
    date: '2026-09-10',
    dateDisplay: 'September 10, 2026',
    excerpt: 'The Beatles reissue Rubber Soul on October 2 with a new Giles Martin stereo mix, but the box sets carry something better: the original Capitol US album, which is a genuinely different record. Which configuration actually matters, and why the mono mix is a real fork.',
    body: [
      'The Beatles reissue Rubber Soul on October 2, and the headline is not the new stereo mix. It is that the box sets carry the original Capitol US album, which is a genuinely different record.',
      'American collectors know this and everyone else finds out the hard way. When Capitol issued Rubber Soul in the States in 1965, they rebuilt it. Out went "Drive My Car," "Nowhere Man," "What Goes On" and "If I Needed Someone." In came "I\'ve Just Seen A Face" and "It\'s Only Love," both pulled from Help!. Twelve tracks instead of fourteen, opening on an acoustic sprint that reframes the whole album as folk rock rather than the pop record the UK heard. If you grew up in the States with a copy your parents owned, that is the Rubber Soul in your head, and it is not the one on the Parlophone pressing.',
      'Giles Martin and Sam Okell handled the new mix, sourced from the original four-track masters and separated using the de-mixing technology Emile de la Rey\'s team built at Peter Jackson\'s WingNut Films. That is the same toolchain behind the recent Beatles restoration work, and it is why a four-track tape can now be opened up at all.',
      'The configurations run deep: standard 1CD and 1LP, 2CD and 2LP Special Editions, 4CD and 5LP Super Deluxe sets, and a Blu-ray with the Dolby Atmos mix. There is a limited orange vinyl pressing and a direct-to-consumer zoetrope picture disc, which is the one that will get flipped.',
      'Here is the part that decides your purchase. The mono mix and the Capitol US album appear only in the box sets. The 2LP Special Edition gets a curated selection of session material and the single, not the alternate album. So if you want the Capitol sequence or the 1965 mono on vinyl, it is the 5LP box or nothing, and that is a real fork rather than a completist upsell.',
      'The archival material is substantial too: 24 early session recordings including 20 previously unreleased takes, plus three unreleased home demos. One of them, a Lennon outline called "Little Girl," was reportedly not just unreleased but unrumoured, which is rare this deep into a catalog that has been picked over for sixty years.',
      'Our practical read: preorder the configuration you actually want, because zoetrope and color variants go secondary fast and the standard black stays available. Then go find a clean original. A reissue this comprehensive tends to pull attention toward the catalog, and original Parlophone and Capitol copies are two separate hunts with two separate price curves.',
      'Run both versions through digginginthesalescrates.com and compare the spread across Discogs, eBay and CDandLP before you commit.',
    ],
    shopArtists: [
      {
        name: 'The Beatles',
        pageSlug: 'the-beatles',
        searchTerms: {
          discogs: 'The Beatles Rubber Soul',
          ebay: 'Beatles Rubber Soul vinyl',
          cdandlp: 'Beatles Rubber Soul',
        },
      },
    ],
    seo: {
      title: 'Beatles Rubber Soul 2026 Reissue: Capitol US Version and Box Sets | Digging in the Sales Crates',
      description: 'The Beatles reissue Rubber Soul on October 2, 2026 with a new Giles Martin stereo mix. Why the Capitol US album is a different record, and why the mono mix and Capitol version are box-set only.',
    },
  },
  'bone-thugs-fleetwood-mac-the-chain-sample': {
    slug: 'bone-thugs-fleetwood-mac-the-chain-sample',
    image: '/og/bone-thugs-fleetwood-mac-the-chain-sample.png',
    title: 'Bone Thugs Flipped "The Chain," and Rumours Is Still the Cheapest Grail in the Store',
    series: 'SAMPLE DNA',
    date: '2026-08-24',
    dateDisplay: 'August 24, 2026',
    excerpt: 'Bone Thugs-N-Harmony built "Wind Blow" on Fleetwood Mac\'s "The Chain." Why Rumours is the one record where a five dollar bin copy and a serious collector pressing sit in the same jacket, and why the deadwax is the only thing that tells them apart.',
    body: [
      'Every record store in America has a copy of Rumours in the bin. Most diggers walk past it. That is a mistake, and not for the reason you think.',
      'Bone Thugs-N-Harmony built "Wind Blow" on Fleetwood Mac\'s "The Chain," which is a stranger pairing than it sounds until you actually listen. "The Chain" is the only track on Rumours credited to all five members, stitched together from pieces of other songs during sessions where the band was actively falling apart. That famous bass run at the end, the one everybody knows, was already a Frankenstein part before anyone thought to loop it. Bone Thugs took that tension and put Cleveland harmonies on top of it. The source was built from fragments; the flip treated it like one.',
      'That is the argument for rock records in a hip-hop digger\'s crate. Producers were never genre purists. They were looking for four bars that felt like something, and Warner Bros. rock sold in numbers that put those bars in every thrift store in the country.',
      'Now the collecting part, because Rumours is where cheap and expensive live in the same jacket. The US original is Warner Bros. catalog BSK 3010, 1977. Discogs documents multiple US pressing plants for that catalog number, including Los Angeles, Pitman and Jacksonville variants, and they do not all sound the same. This is the whole game with a record this mass-produced: the catalog number tells you almost nothing, and the deadwax tells you everything. Two copies with identical jackets and identical labels can be a five dollar record and a serious one.',
      'Check the runout before you decide. Some copies carry an "RL" stamp, associated with mastering engineer Robert Ludwig, and audiophile forums have argued about which plants and which mastering house for decades. Accounts genuinely conflict, so treat any listing that advertises a grail pressing as a claim to verify yourself rather than a fact. Read the etchings, not the seller\'s title.',
      'The practical move: buy a beater copy for five dollars to actually play, and keep a want-list entry for a specific runout you have decided you want. That is a better strategy on Rumours than on almost any other record, because supply is enormous and the price spread between variants is enormous too.',
      'Run "Fleetwood Mac" and "Rumours" through digginginthesalescrates.com and compare Discogs, eBay and CDandLP. On a record with this many pressings in circulation, the marketplace spread is where the whole decision gets made.',
      'Want the buying guide? We compared the 1977 originals and the 2021 and 2025 reissues in [Which Copy of Fleetwood Mac\'s Rumours Should You Actually Buy?](/blog/fleetwood-mac-rumours-vinyl-which-copy-to-buy/)',
    ],
    shopArtists: [
      {
        name: 'Fleetwood Mac',
        pageSlug: 'fleetwood-mac',
        searchTerms: {
          discogs: 'Fleetwood Mac Rumours',
          ebay: 'Fleetwood Mac Rumours vinyl',
          cdandlp: 'Fleetwood Mac Rumours',
        },
      },
      {
        name: 'Bone Thugs-N-Harmony',
        searchTerms: {
          discogs: 'Bone Thugs-N-Harmony',
          ebay: 'Bone Thugs-N-Harmony vinyl',
          cdandlp: 'Bone Thugs-N-Harmony',
        },
      },
    ],
    seo: {
      title: 'Fleetwood Mac Rumours Pressings and the Bone Thugs "Chain" Sample | Digging in the Sales Crates',
      description: 'Bone Thugs-N-Harmony sampled Fleetwood Mac\'s "The Chain" on "Wind Blow." How to read the deadwax on a Warner Bros. BSK 3010 pressing of Rumours, and how to compare copies across Discogs, eBay and CDandLP.',
    },
  },
  'dj-quik-quik-is-the-name-g-funk': {
    slug: 'dj-quik-quik-is-the-name-g-funk',
    image: '/og/dj-quik-quik-is-the-name-g-funk.png',
    title: 'DJ Quik Made the G-Funk Blueprint a Year Before The Chronic',
    series: 'CRATE SPOTLIGHT',
    date: '2026-08-17',
    dateDisplay: 'August 17, 2026',
    excerpt: 'Quik Is the Name landed on Profile in January 1991, almost two years before The Chronic, with the whole G-funk vocabulary already in place. How to identify an original Profile pressing, and why the record still sits underpriced against its influence.',
    body: [
      'The standard story says G-funk starts with The Chronic in December 1992. The records say otherwise. DJ Quik\'s Quik Is the Name landed on Profile in January 1991, almost two years earlier, and it already had the whole vocabulary: the high synth lead, the rolling bassline, the live-feel drums, the party-first Compton perspective. Quik produced all of it himself, at twenty years old, on a budget the label reportedly capped around thirty thousand dollars.',
      'That gap matters when you\'re pricing the record. Quik has never carried the collector markup that Death Row-era pressings do, despite getting there first and despite the numbers. Quik Is the Name debuted at 29 on the Billboard 200, went gold in May 1991 and platinum by July 1995. A platinum debut from the architect of a sound everyone else got credit for, and it still turns up in bins at prices that would look like a typo next to a Chronic original.',
      'Here\'s what to actually look for. The original US LP is a 1991 Profile pressing, listed on Discogs under catalog number PRO-1402, standard black vinyl in a cardboard sleeve. Verify that number against the label itself before you pay original-pressing money, because Profile-era rap LPs get miscataloged in listings constantly and there is more than one Quik entry in the database. The spine is not the tell you want here: the UK pressing carries its own catalog number, FILER402, while still showing PRO-1402 on the spine. Condition is the real problem either way. This was a record people played, not a record people archived, so clean copies with intact sleeves are scarcer than the raw pressing count suggests.',
      'If you just want it on the shelf, the 2017 Profile/Legacy reissue is the sane entry point. It came out that October as part of Sony\'s Certified Classics series, black vinyl with a download code, and it is widely available. Nobody is going to mistake it for an OG, but it plays, and it costs a fraction.',
      'Then there\'s the sample lineage, which is the reason this record belongs in a serious crate regardless of price. "Tonite" is built on Kleeer, and Quik\'s whole approach to funk source material (Zapp, Ohio Players, the deeper P-Funk catalog) makes his discography a map of the same records boom-bap producers were mining three thousand miles east, used completely differently. West coast producers looped for groove. East coast producers chopped for grit. Quik sits right on that seam.',
      'Run "DJ Quik" and "Quik Is the Name" through digginginthesalescrates.com and compare Discogs, eBay and CDandLP before you buy. On a record this underpriced relative to its influence, the spread between marketplaces is where the actual deal lives.',
    ],
    shopArtists: [
      {
        name: 'DJ Quik',
        pageSlug: 'dj-quik',
        searchTerms: {
          discogs: 'DJ Quik Quik Is The Name',
          ebay: 'DJ Quik Quik Is The Name vinyl',
          cdandlp: 'DJ Quik',
        },
      },
    ],
    seo: {
      title: 'DJ Quik Quik Is the Name: G-Funk Before The Chronic | Digging in the Sales Crates',
      description: 'DJ Quik\'s Quik Is the Name beat The Chronic to G-funk by almost two years. How to identify the 1991 Profile PRO-1402 original, where the 2017 reissue fits, and how to compare prices across Discogs, eBay and CDandLP.',
    },
  },
  'diana-ross-marvin-gaye-50-cent-ja-rule-sample': {
    slug: 'diana-ross-marvin-gaye-50-cent-ja-rule-sample',
    image: '/og/diana-ross-marvin-gaye-50-cent-ja-rule-sample.png',
    title: 'The Diana Ross & Marvin Gaye Record That 50 Cent and Ja Rule Both Sampled',
    series: 'SAMPLE DNA',
    date: '2026-08-10',
    dateDisplay: 'August 10, 2026',
    excerpt: '50 Cent and Ja Rule spent decades as rivals, but both reached for the same Diana Ross and Marvin Gaye duet. The story behind "Stop, Look, Listen (To Your Heart)" and the two very different records it built.',
    body: [
      '50 Cent and Ja Rule spent the better part of two decades as hip-hop\'s most public feud. Diss tracks, interviews, a rivalry that outlasted most beefs in the genre. And yet, at different points in their careers, both of them reached for the exact same soul record.',
      'That record is Diana Ross and Marvin Gaye\'s "Stop, Look, Listen (To Your Heart)," the standout single off their 1973 Motown duets album, Diana & Marvin. It started life as a Stylistics song, written by Thom Bell and Linda Creed, but the Ross and Gaye version is the one that stuck around in crates and sample libraries for the next thirty years.',
      '50 Cent\'s "Ghetto Qu\'ran (Forgive Me)," produced by Poke & Tone of Trackmasters, sampled it directly, a street-level narrative track that became one of the most talked-about records of his pre-fame run for naming names from his old Southside Jamaica, Queens crew. Ja Rule and Ashanti\'s "Mesmerize," produced by Irv Gotti a few years later, interpolated the same melody into something built for radio, a duet aimed at the charts instead of the block.',
      'Same source, two artists who spent years trading shots at each other publicly, two records that don\'t sound remotely alike. That\'s what a well-built soul record does: it outlives the rap careers that got built arguing over who flipped it better.',
      'Diana & Marvin is worth knowing beyond the sample, too. Motown paired Ross and Gaye somewhat reluctantly, the sessions were famously tense enough that the two mostly recorded their vocal parts separately, and the finished album still sold over a million copies worldwide and went gold in the UK. It\'s a strange, compelling artifact: two of the label\'s biggest stars, pushed together by Berry Gordy, engineered into a duet neither of them was fully sold on making.',
      'Marvin Gaye\'s catalog is live on Digging in the Sales Crates now, pulling listings across Discogs, eBay, and CDandLP in one search. We don\'t have a dedicated Diana Ross page yet, but her catalog searches just as easily: original pressings of Diana & Marvin, Gaye\'s Motown-era solo run, and Ross\'s own solo catalog are all searchable this minute.',
      'If you\'re chasing the sample chain, start with the source. The beef, the chart runs, the movie placements: all of it got built on top of a record neither 50 Cent nor Ja Rule wrote.',
    ],
    shopArtists: [
      {
        name: 'Marvin Gaye',
        pageSlug: 'marvin-gaye',
        searchTerms: {
          discogs: 'Marvin Gaye',
          ebay: 'Marvin Gaye vinyl',
          cdandlp: 'Marvin Gaye',
        },
      },
      {
        name: 'Diana Ross',
        searchTerms: {
          discogs: 'Diana Ross',
          ebay: 'Diana Ross vinyl',
          cdandlp: 'Diana Ross',
        },
      },
    ],
    seo: {
      title: 'Diana Ross & Marvin Gaye: The Sample Behind 50 Cent and Ja Rule | Digging in the Sales Crates',
      description: 'How Diana Ross and Marvin Gaye\'s "Stop, Look, Listen (To Your Heart)" became the source for both 50 Cent\'s "Ghetto Qu\'ran" and Ja Rule\'s "Mesmerize." Shop Marvin Gaye and Diana Ross vinyl across Discogs, eBay, and CDandLP.',
    },
  },
  'pete-rock-vinyl-collecting-guide': {
    slug: 'pete-rock-vinyl-collecting-guide',
    image: '/og/pete-rock-vinyl-collecting-guide.png',
    title: 'Pete Rock & CL Smooth: The Sample That Still Defines Boom Bap Vinyl',
    series: 'CRATE SPOTLIGHT',
    date: '2026-08-03',
    dateDisplay: 'August 3, 2026',
    excerpt: 'How one Tom Scott sample, flipped three times on Mecca and the Soul Brother, built Pete Rock\'s legend, and where The Main Ingredient and Soul Survivor fit into a serious Pete Rock collection.',
    body: [
      'Pete Rock\'s catalog has been generating more cross-platform engagement than almost anything else we\'ve tracked recently, and there\'s a clear reason: one sample, chopped three different ways on one album, still anchors his entire legacy.',
      'Start with "They Reminisce Over You (T.R.O.Y.)," released April 2, 1992 on Elektra as a 12" single ahead of the album. Pete Rock wrote it as a tribute to Trouble T Roy, the Heavy D & the Boyz dancer who died in 1990, and CL Smooth\'s verses turned it into hip-hop\'s definitive eulogy record. The sample underneath is Tom Scott and The California Dreamers\' 1967 recording of "Today," itself a cover of Jefferson Airplane\'s original off Surrealistic Pillow. Pete Rock didn\'t stop at one flip: that same Tom Scott source shows up again on "Return of the Mecca" and "Skinz" (featuring Grand Puba), all from the same record. Three different chops of one loop, and none of them sound repetitive. That\'s the whole Pete Rock production philosophy in miniature.',
      'The album built around it, Mecca and the Soul Brother, dropped June 9, 1992 on Elektra. It\'s a cornerstone of golden-era boom bap, dense with soul horns and drums mixed loud and dry, and it\'s the record every serious hip-hop collector eventually finds themselves chasing a clean pressing of. We\'ve already got it flagged on our Golden Era Hip-Hop page as one of the genre\'s defining releases.',
      'The duo followed up with The Main Ingredient on November 8, 1994, also on Elektra, their second and final album together before going separate ways. It\'s a tighter, moodier record than Mecca, and copies move steadily on the secondary market without commanding the same premiums, which makes it a genuinely underrated pickup right now.',
      'Pete Rock\'s solo turn came with Soul Survivor, released November 10, 1998 on Loud/RCA. Self-produced almost entirely, it\'s where his catalog as a producer-first artist really opens up, and it connects directly to the Wu-Tang and Loud Records ecosystem we\'ve covered before.',
      'We\'ve got Pete Rock\'s page live on Digging in the Sales Crates now, pulling listings across Discogs, eBay, and CDandLP in one search. Search "Pete Rock" or "Pete Rock CL Smooth" and compare what\'s actually available before you buy.',
    ],
    shopArtists: [
      {
        name: 'Pete Rock',
        pageSlug: 'pete-rock',
        searchTerms: {
          discogs: 'Pete Rock',
          ebay: 'Pete Rock vinyl',
          cdandlp: 'Pete Rock',
        },
      },
    ],
    seo: {
      title: 'Pete Rock & CL Smooth Vinyl Collecting Guide | Digging in the Sales Crates',
      description: 'How the T.R.O.Y. sample built Pete Rock\'s legacy, why Mecca and the Soul Brother and The Main Ingredient are essential, and where Soul Survivor fits in a Pete Rock vinyl collection.',
    },
  },
  'boogie-down-productions-vinyl-collecting-guide': {
    slug: 'boogie-down-productions-vinyl-collecting-guide',
    image: '/og/boogie-down-productions-vinyl-collecting-guide.png',
    title: 'Collecting Boogie Down Productions: Why Criminal Minded Still Commands Crate Space',
    series: 'CRATE SPOTLIGHT',
    date: '2026-07-27',
    dateDisplay: 'July 27, 2026',
    excerpt: 'Why an original B-Boy Records pressing of Criminal Minded is a genuine collector grail, how Scott La Rock\'s death reshaped the group, and why By All Means Necessary\'s 2024 reissue makes it the easier entry point today.',
    body: [
      'Boogie Down Productions belongs in the same conversation as Wu-Tang Clan and Public Enemy when it comes to hip-hop\'s foundational catalogs. Cross-platform engagement on our BDP content has outpaced every other artist we\'ve tracked this year by a wide margin, which tells us collectors and casual fans alike still want to talk about this group.',
      'Start with Criminal Minded. Released March 3, 1987 on B-Boy Records (catalog number BB 4787), it\'s widely credited as one of the records that pushed hip-hop toward harder, more explicit realism, years before "gangsta rap" became a genre label. The original pressing carries gold labels and no barcode on the jacket, details serious collectors use to separate a first press from everything that came after. Those later pressings exist because the original B-Boy run was small and independent; Criminal Minded has been repressed multiple times since, including colored vinyl and Record Store Day exclusive editions, which makes it far easier to own a playable copy than to land an original.',
      'The record\'s history carries real weight, too. Five months after Criminal Minded came out, DJ Scott La Rock was shot and killed while trying to defuse an unrelated dispute in the Bronx. That loss reshaped the group. KRS-One\'s follow-up, By All Means Necessary (Jive Records, April 12, 1988), traded the debut\'s outlaw posture for the "Teacher" persona KRS-One is still known for, built on tracks like "My Philosophy" and "Stop the Violence." A 2024 reissue on 180g orange vinyl, done in partnership with Jive, means By All Means Necessary is currently the easier of the two records to track down in solid shape and at a fair price.',
      'For crate diggers, that\'s the real appeal here. Criminal Minded rewards the hunt (an original B-Boy pressing is a genuine grail for serious collectors), while By All Means Necessary is a should-own record that a recent reissue has made accessible again. Both belong in any serious hip-hop collection, and both show up across Discogs, eBay, and CDandLP listings when you search for them.',
      'We\'ve got Boogie Down Productions\' page live on Digging in the Sales Crates now, pulling listings across Discogs, eBay, and CDandLP in one search. If you\'re building out a golden-era hip-hop collection, Criminal Minded and By All Means Necessary both belong near the front of the crate.',
    ],
    shopArtists: [
      {
        name: 'Boogie Down Productions',
        pageSlug: 'boogie-down-productions',
        searchTerms: {
          discogs: 'Boogie Down Productions',
          ebay: 'Boogie Down Productions vinyl',
          cdandlp: 'Boogie Down Productions',
        },
      },
    ],
    seo: {
      title: 'Boogie Down Productions Vinyl Collecting Guide | Digging in the Sales Crates',
      description: 'Why Criminal Minded\'s original B-Boy pressing is a collector grail, how Scott La Rock\'s death reshaped Boogie Down Productions, and why By All Means Necessary\'s 2024 reissue is the easier entry point today.',
    },
  },
  'mf-doom-vinyl-collecting-guide': {
    slug: 'mf-doom-vinyl-collecting-guide',
    image: '/og/mf-doom-vinyl-collecting-guide.png',
    title: 'Collecting MF DOOM on Vinyl: What\'s Worth Chasing and What to Verify First',
    series: 'CRATE SPOTLIGHT',
    date: '2026-07-20',
    dateDisplay: 'July 20, 2026',
    excerpt: 'How to spot an authentic Operation: Doomsday pressing versus a well-made counterfeit, sorting out Madvillainy\'s many editions, and where MM..FOOD and the DOOM alias records fit in a serious collection.',
    body: [
      'MF DOOM\'s catalog rewards patience and punishes carelessness. Prices can be high, pressings are numerous, and one of the most valuable widely collected albums in his discography has a well-known counterfeit problem. If you\'re building a DOOM collection, know what you\'re buying before paying grail money for it.',
      'Start with Operation: Doomsday. Released in 1999 by the small independent label Fondle \'Em Records, it was Daniel Dumile\'s first full-length album under the MF DOOM name and remains one of rap\'s most distinctive debuts.',
      'The original pressing is generally reported to have been limited to roughly 3,000 copies. One visible identifier is the absence of a conventional barcode on the back cover, where the Fondle \'Em logo appears instead. That is the first thing to check, but it should not be the last.',
      'Unofficial copies have circulated with artwork and labels that closely resemble the original. The runout or matrix markings are therefore among the most important details to verify. Ask the seller for clear photographs of the back cover, record labels, and runout markings, then compare them with a trusted entry for the 1999 Fondle \'Em pressing. If those details cannot be confirmed, do not pay original-pressing prices. A quick message to the seller can save you a considerable amount of money.',
      'Madvillainy is the other essential. DOOM and Madlib worked on the project for roughly two years before Stones Throw released it in 2004. It is widely regarded as a landmark of underground and alternative hip-hop.',
      'Unlike Operation: Doomsday, Madvillainy has remained in print. Its challenge is not scarcity as much as the number of editions available. Stones Throw has issued the standard album repeatedly, along with several distinct versions.',
      'The 2014 tenth-anniversary edition used updated silver, black, and fluorescent-orange packaging but contained the regular album pressing. An HHV twentieth-anniversary edition followed in 2023, limited to 4,000 colored copies and housed in a gatefold sleeve. For the album\'s twentieth anniversary, Stones Throw later released a 45 rpm audiophile edition on 180-gram vinyl and issued the early Madvillainy Demos on vinyl for the first time in late 2024.',
      'These are legitimate releases, but they are not interchangeable. Check the catalog number, packaging, vinyl color, speed, and edition details before paying a premium for a copy described merely as "rare."',
      'Round out the core with MM..FOOD, released later in 2004 through Rhymesayers Entertainment. It is one of the most playful and accessible albums in DOOM\'s catalog, built around food-related wordplay, cartoon dialogue, and tightly constructed production. Original copies and certain special editions are collectible, but legitimate reissues make the album considerably easier to obtain than an original Operation: Doomsday.',
      'DOOM\'s aliases are worth digging into once those three are covered. King Geedorah\'s Take Me to Your Leader came first, released on Big Dada in June 2003 and built as a loose concept record narrated by a monster watching humanity from above. Viktor Vaughn\'s Vaudeville Villain followed just three months later on the small Sound-Ink label, a tighter, more narrative-driven record produced mostly by the Sound-Ink production team rather than DOOM himself. Then there\'s The Mouse and the Mask, DOOM\'s 2005 collaboration with Danger Mouse as DANGERDOOM: released on Epitaph in the US and on Lex Records in the UK with different cover art between the two, it\'s the most accessible entry point in the catalog and still moves steadily on the secondary market. None of these carry Doomsday money, but they round out a collection and each one sounds like nothing else DOOM made.',
      'DOOM died on October 31, 2020, and interest in his catalog has remained strong. That makes identification and verification especially important. The records are available, but sellers do not always distinguish clearly between originals, later official editions, and unofficial pressings.',
      'We track MF DOOM listings across Discogs, eBay, and CDandLP at once, so you can compare what\'s currently on the market before you commit to a copy at grail pricing.',
    ],
    shopArtists: [
      {
        name: 'MF DOOM',
        pageSlug: 'mf-doom',
        searchTerms: {
          discogs: 'MF DOOM',
          ebay: 'MF DOOM vinyl',
          cdandlp: 'MF DOOM',
        },
      },
    ],
    seo: {
      title: 'MF DOOM Vinyl Collecting Guide | Digging in the Sales Crates',
      description: 'How to spot an authentic Operation: Doomsday pressing, sort out Madvillainy\'s many editions, and find MF DOOM\'s essential alias records across Discogs, eBay, and CDandLP.',
    },
  },
  'wu-tang-clan-vinyl-collecting-guide': {
    slug: 'wu-tang-clan-vinyl-collecting-guide',
    image: '/og/wu-tang-clan-vinyl-collecting-guide.png',
    title: 'Starting a Wu-Tang Vinyl Collection: 36 Chambers, Reissues and Essential Solo Albums',
    series: 'CRATE SPOTLIGHT',
    date: '2026-07-18',
    dateDisplay: 'July 18, 2026',
    excerpt: 'Where to start collecting Wu-Tang Clan on vinyl: the real catalog number for an original Enter the Wu-Tang (36 Chambers) pressing, which reissues are worth grabbing, and the essential solo records that extend the group\'s sound.',
    body: [
      'Nine original members, one Staten Island-based crew, and a production style RZA built out of tight budgets, limited equipment and a taste for grimy soul loops. Thirty-plus years later, Wu-Tang Clan still pulls collectors deeper into the crate than almost any other hip-hop group, and the vinyl market reflects it.',
      'Start with Enter the Wu-Tang (36 Chambers), 1993, Loud Records. This is the record that started it all, and it\'s also the one worth buying carefully. The original 1993 US pressing carries catalog number 07863 66336-1 on the spine and labels, distributed through RCA. Original copies use the period Loud, Wu-Tang Records and RCA label design, but label color alone won\'t authenticate one; several legitimate reissues use similar black-and-yellow elements. Compare the label\'s pressing-ring size and placement, but confirm it against the full runout inscriptions, catalog number, label text and jacket details too; some legitimate later repressings retain the original catalog number, so no single detail is proof on its own.',
      'Clean original US copies commonly sell for well over $100, swinging sharply by vinyl condition, jacket wear, shrink wrap and confirmed pressing; exceptional or sealed copies can run several hundred. Provenance matters here too, a sealed copy\'s runouts can\'t be inspected, so buy from a seller who can speak to where it came from. Prices checked July 18, 2026; verify current completed sales before buying.',
      'If you don\'t need the original for shelf value and just want to hear it loud, the 2009 Music On Vinyl 180-gram pressing is one well-documented alternative, and several later black and colored-vinyl repressings are also widely available. For the collector who wants the full experience, Get On Down issued a 30th anniversary box in 2023 built around six split black-and-yellow 7-inch records, a 60-page liner notes book and a set of trading cards, one of the most elaborate official vinyl presentations this album has gotten.',
      'Wu-Tang Forever (1997) arrived as an ambitious four-LP set, reflecting the album\'s sprawling double-disc CD configuration, and makes a clean original copy a substantial piece in any Wu collection. Reissues stay easier to find than clean 36 Chambers originals, while original four-LP sets get expensive in strong condition. From there the catalog branches out fast, and it doesn\'t stop being Wu-Tang when a solo name\'s on the spine: GZA\'s Liquid Swords, Raekwon\'s Only Built 4 Cuban Linx..., Ghostface Killah\'s Ironman, and Method Man\'s Tical all extend the group\'s sound, each worth its own dig, before The W (2000) picked the group thread back up. We\'ve catalogued essential pressings, labels and years for the full run on our Wu-Tang Clan artist page, plus a dedicated page for Ol\' Dirty Bastard\'s solo catalog specifically.',
      'This is exactly the kind of catalog where pressing details matter more than usual. A cheap reissue and a $300 original can look identical in a bin from three feet away. Search any of these titles on Digging in the Sales Crates and we\'ll pull live listings from Discogs, eBay, and CDandLP side by side, so you know what you\'re actually looking at before you buy.',
    ],
    shopArtists: [
      {
        name: 'Wu-Tang Clan',
        pageSlug: 'wu-tang-clan',
        searchTerms: {
          discogs: 'Wu-Tang Clan',
          ebay: 'Wu-Tang Clan vinyl',
          cdandlp: 'Wu-Tang Clan',
        },
      },
      {
        name: 'Ol\' Dirty Bastard',
        pageSlug: 'old-dirty-bastard',
        searchTerms: {
          discogs: 'Ol\' Dirty Bastard',
          ebay: 'Old Dirty Bastard vinyl',
          cdandlp: 'Ol Dirty Bastard',
        },
      },
    ],
    seo: {
      title: 'Wu-Tang Clan Vinyl Collecting Guide | Digging in the Sales Crates',
      description: 'How to identify an original Enter the Wu-Tang (36 Chambers) pressing, which reissues are worth buying, and the essential Wu-Tang solo albums every collector should know.',
    },
  },
  'funkadelic-maggot-brain-reissue-2026': {
    slug: 'funkadelic-maggot-brain-reissue-2026',
    image: '/og/funkadelic-maggot-brain-reissue-2026.png',
    title: 'Maggot Brain Is Getting Cut From Tape Again, and That\'s a Big Deal',
    series: 'REISSUE RADAR',
    date: '2026-07-15',
    dateDisplay: 'July 15, 2026',
    excerpt: 'Funkadelic\'s Maggot Brain gets a full analog remaster on September 11, cut direct from the original 1971 tapes. Why the reissue matters, and why P-Funk sits at the root of hip-hop\'s sample lineage.',
    body: [
      'Funkadelic\'s Maggot Brain is getting a proper analog reissue on September 11, and for anyone who cares about where hip-hop\'s DNA actually comes from, this one belongs on the list. Org Music and Westbound Records are handling the release, mastered direct from the original 1971 analog tapes by Dave Gardner at DSG Mastering, with tape restoration by Catherine Vericolli. No digital shortcuts: tape to lathe, pressed at Furnace Record Pressing.',
      'The formats matter here. There\'s a 2LP 45RPM edition in a case-wrapped gatefold from Stoughton Printing, a single-LP black pressing, a limited Armageddon Red color variant, plus SACD and cassette for the completionists. The 45RPM cut is the one to chase if you want the title track\'s guitar solo to hit the way Eddie Hazel intended.',
      'That solo is the reason this album matters beyond funk circles. George Clinton reportedly told Hazel to play like he\'d just learned his mother died, then like he found out it wasn\'t true. Ten minutes later you have one of the most quoted, most covered, most emotionally unhinged guitar performances ever put to wax. Producers don\'t sample it much (it\'s too raw, too singular to chop), but that\'s part of the point. Some records exist to be studied, not looted.',
      'What you should care about as a digger: this is P-Funk, and P-Funk\'s catalog is arguably the single most sampled body of work in hip-hop history. Dr. Dre built The Chronic\'s entire sonic identity on Clinton\'s basslines and synth whine. Digital Underground turned "Atomic Dog" adjacent grooves into "The Humpty Dance." De La Soul, Ice Cube, Snoop, all of them went back to this well repeatedly. If you\'ve ever wondered why so much West Coast rap sounds the way it does, the answer traces back to sessions like the ones that produced this record.',
      'Original 1971 Westbound pressings are already a real hunt, and prices reflect it; clean first pressings with the original gatefold routinely land in the hundreds. This reissue won\'t replace that pressing in a serious collection, but it gives you a way to actually hear what Hazel and Clinton were doing without gambling on a beat-up copy from a bin. For anyone building a P-Funk section or tracing hip-hop\'s sample lineage back to the source, September 11 is worth circling.',
    ],
    shopArtists: [
      {
        name: 'Funkadelic',
        searchTerms: {
          discogs: 'Funkadelic',
          ebay: 'Funkadelic vinyl',
          cdandlp: 'Funkadelic',
        },
      },
    ],
    seo: {
      title: 'Funkadelic Maggot Brain Analog Reissue 2026 | Digging in the Sales Crates',
      description: 'Funkadelic\'s Maggot Brain gets a full analog remaster from the original 1971 tapes, out September 11. What the reissue means for collectors and hip-hop\'s deepest sample lineage.',
    },
  },
  'fatback-band-king-tim-iii-first-rap-record': {
    slug: 'fatback-band-king-tim-iii-first-rap-record',
    image: '/og/fatback-band-king-tim-iii-first-rap-record.png',
    title: 'The Fatback Band Cut the First Rap Record, and It Was Buried on a B-Side',
    series: 'CRATE SPOTLIGHT',
    date: '2026-07-12',
    dateDisplay: 'July 12, 2026',
    excerpt: 'Before "Rapper\'s Delight," Fatback Band buried "King Tim III (Personality Jock)" on a B-side and it still beat Sugarhill Gang to stores. Why the pressing history matters and why the catalog belongs in your crate.',
    body: [
      'Before Sugarhill Gang, before "Rapper\'s Delight" ever touched a turntable, there was a Brooklyn funk band closing out an album with a novelty track nobody expected to matter. That track was "King Tim III (Personality Jock)," and it shipped to stores in late July 1979, roughly a week ahead of Sugarhill\'s single. Most historians now credit it as the first commercially released rap record. Fatback Band buried it as a B-side.',
      'The story is almost too good. Bandleader Bill Curtis was wrapping the "Fatback XII" sessions and brought in a DJ named Timothy Washington, known as King Tim III, to rap over an instrumental called "Catch the Beat." Spring Records slotted the retitled cut on the flip of "You\'re My Candy Sweet" because the label worried radio would balk at a man rapping over a groove. Radio didn\'t balk. DJs flipped the single anyway, airplay piled up on the B-side, and Spring eventually reissued it with the sides swapped to match what the streets already knew.',
      'That reversal is what makes the original pressing worth chasing. A first-run copy with "King Tim III" still listed as the B-side is a documented artifact of a label getting caught off guard by its own record, and that kind of pressing history is exactly what serious collectors hunt for on Discogs and eBay alike.',
      'Fatback earns a spotlight beyond the trivia, though. This is a band that spent the seventies laying down the kind of raw, drum-heavy funk that became sample bait for the next two decades of producers. Deep, uncluttered breaks, live basslines, horn stabs that sit right in the pocket. It is a catalog built for crate diggers, not casual listeners, and it holds up next to any of the Kool & the Gang or B.T. Express records that get more shelf space in reissue bins.',
      'We\'ve got Fatback Band\'s page live on Digging in the Sales Crates already, pulling listings across Discogs, eBay, and CDandLP in one search. If you\'re building out a collection anchored in hip-hop\'s actual origin point rather than the version most people learned, Fatback belongs at the front of the crate. Start with the "Fatback XII" pressings and work backward through the catalog from there.',
    ],
    shopArtists: [
      {
        name: 'Fatback Band',
        pageSlug: 'fatback-band',
        searchTerms: {
          discogs: 'Fatback Band',
          ebay: 'Fatback Band vinyl',
          cdandlp: 'Fatback Band',
        },
      },
    ],
    seo: {
      title: 'Fatback Band and the First Rap Record | Digging in the Sales Crates',
      description: 'Fatback Band\'s "King Tim III (Personality Jock)" beat "Rapper\'s Delight" to stores by a week, buried on a B-side. The pressing history, the story, and why the catalog belongs in your crate.',
    },
  },
  'original-pressings-market-premium-2026': {
    slug: 'original-pressings-market-premium-2026',
    image: '/og/original-pressings-market-premium-2026.png',
    title: 'The Money Is Moving to Originals, and the Data Proves It',
    series: 'MARKET WATCH',
    date: '2026-07-08',
    dateDisplay: 'July 8, 2026',
    excerpt: 'Vinyl dollar-value growth is outpacing unit growth, and original pressings are pulling away from reissues by 300 to 500 percent. What the 2026 market data means for diggers, and where the value plays are hiding.',
    body: [
      'Vinyl buyers are spending more per record than ever. Industry data for 2026 shows dollar-value growth outpacing unit growth across the board, which means the average price paid keeps climbing. Part of that is new-release packaging games: colored variants, deluxe editions, store exclusives. But the more interesting story for diggers is happening on the secondary market, where the premium for original pressings over reissues keeps widening.',
      'The numbers are stark. Original Blue Note pressings with the deep groove and the 47 West 63rd Street address are consistently outperforming later reissues by 300 to 500 percent. A 1959 pressing of Coltrane\'s Giant Steps commands $800 to $1,200 right now; a 1970s reissue of the same music sells for $40 to $80. Same notes, same solos. The market is paying for the artifact, not the audio.',
      'Two forces are driving this. First, demographics. Somewhere between 55 and 58 percent of vinyl buyers entering the market are now under 35, and this generation treats Discogs and eBay as the default way to buy records. More buyers with market literacy means more competition for the pressings that matter, and pressing-variant knowledge that used to live in collector forums is now a Google search away. Second, supply. Pressing plants are running near 85 percent capacity with lead times of 9 to 12 months, so labels prioritize sure sellers. Original pressings are not getting any less finite while demand pools around them.',
      'What this means practically: condition and variant identification are worth more than they have ever been. The gap between a VG and VG+ copy of a sought-after original is real money now. Before you buy, know what you are looking at; dead wax matters, label addresses matter, deep grooves matter. And before you pay collector prices, compare across marketplaces, because the same pressing routinely sits at wildly different prices on Discogs, eBay, and CDandLP at the same moment. That spread is where the deals live.',
      'The flip side is opportunity. If originals keep pulling away, well-mastered reissues become the value play for listeners, and mid-tier originals (the ones without forum hype) are still sitting in bins at prices that have not caught up to the trend. Soul, funk, and jazz records one tier below the trophy names remain the best risk-reward dig in the market.',
      'Our whole site exists for exactly this moment: search once, see every listing, pay the lowest price for the pressing you actually want.',
    ],
    shopArtists: [
      {
        name: 'John Coltrane',
        pageSlug: 'john-coltrane',
        searchTerms: {
          discogs: 'John Coltrane',
          ebay: 'John Coltrane vinyl',
          cdandlp: 'John Coltrane',
        },
      },
    ],
    seo: {
      title: 'Original Pressings vs Reissues: 2026 Market Data | Digging in the Sales Crates',
      description: 'Original pressings are outperforming reissues by 300-500% in 2026. What the vinyl market data means for collectors, and how to find the price spread across Discogs, eBay, and CDandLP.',
    },
  },
  'beats-rhymes-and-life-30th-anniversary': {
    slug: 'beats-rhymes-and-life-30th-anniversary',
    image: '/og/beats-rhymes-and-life-30th-anniversary.png',
    title: 'Beats, Rhymes and Life Turns 30: The Album Where Dilla Went Major',
    series: 'SAMPLE DNA',
    date: '2026-07-06',
    dateDisplay: 'July 6, 2026',
    excerpt: 'A Tribe Called Quest\'s Beats, Rhymes and Life turns 30 on July 30. It was J Dilla\'s major-label debut as part of The Ummah, and the Gary Burton flip on "1nce Again" shows why both sides of the sample belong in your crate.',
    body: [
      'Thirty years ago this month, on July 30, 1996, A Tribe Called Quest released Beats, Rhymes and Life. Fans at the time called it a letdown after Midnight Marauders. History calls it something else: the album where J Dilla stepped onto the biggest stage in hip-hop.',
      'This was the debut of The Ummah, the production collective of Q-Tip, Ali Shaheed Muhammad, and a young Detroit producer then billed as Jay Dee. Tribe handing him the keys, one album removed from a certified classic, was a massive co-sign. The sound changed immediately. The boom-bap crispness of the first three records gave way to something smoother, murkier, more head-nod than neck-snap. That texture became the blueprint for everything from Slum Village to the neo-soul movement.',
      'Listen to "1nce Again" for the clearest example. The backbone comes from "I\'m Your Pal" by the Gary Burton Quartet, a Steve Swallow composition from a vibraphonist most rap fans had never heard of. The flip is subtle; a warm, floating loop under Tip and Phife trading verses, with a Cannonball Adderley monologue stitched in for good measure. It even folds in pieces of Tribe\'s own "Check the Rhime," the group sampling itself like a callback in a long conversation. That layered, self-referential approach is pure Dilla.',
      'For diggers, this anniversary is a two-way street. On one side, original 1996 Jive pressings of Beats, Rhymes and Life are still reasonable compared to Low End Theory and Midnight Marauders originals, and 30th anniversary buzz tends to move prices. If you want an OG copy, this is the summer to grab one. On the other side, the source material remains criminally cheap. Gary Burton records sit in jazz bins everywhere for a few bucks because vibraphone jazz never got the crate-digger markup that Blue Note organ sessions did. That gap will not last forever; RCA-era Burton titles are exactly the kind of records that jump once enough people trace the sample.',
      'We keep a full rundown of Dilla\'s essential pressings on our J Dilla artist page, and Beats, Rhymes and Life belongs in that conversation even though it wears Tribe\'s name. It is the moment his fingerprints showed up on a platinum record.',
      'Run a search for both sides of this sample: the Tribe original and the Burton source. One is a hip-hop landmark turning 30. The other is a five-dollar record hiding in plain sight.',
    ],
    shopArtists: [
      {
        name: 'A Tribe Called Quest',
        searchTerms: {
          discogs: 'A Tribe Called Quest',
          ebay: 'A Tribe Called Quest vinyl',
          cdandlp: 'A Tribe Called Quest',
        },
      },
      {
        name: 'J Dilla',
        pageSlug: 'j-dilla',
        searchTerms: {
          discogs: 'J Dilla',
          ebay: 'J Dilla vinyl',
          cdandlp: 'J Dilla',
        },
      },
      {
        name: 'Gary Burton',
        searchTerms: {
          discogs: 'Gary Burton',
          ebay: 'Gary Burton vinyl',
          cdandlp: 'Gary Burton',
        },
      },
    ],
    seo: {
      title: 'Beats, Rhymes and Life 30th Anniversary | Digging in the Sales Crates',
      description: 'A Tribe Called Quest\'s Beats, Rhymes and Life turns 30. How J Dilla and The Ummah changed Tribe\'s sound, the Gary Burton sample behind "1nce Again," and which pressings to dig for.',
    },
  },
  'curtis-mayfield-super-fly-rhino-reissue': {
    slug: 'curtis-mayfield-super-fly-rhino-reissue',
    image: '/og/curtis-mayfield-super-fly-rhino-reissue.png',
    title: 'Rhino Just Recut Super Fly, and Every Sample Digger Should Care',
    series: 'REISSUE RADAR',
    date: '2026-07-03',
    dateDisplay: 'July 3, 2026',
    excerpt: 'Rhino High Fidelity dropped a new audiophile pressing of Curtis Mayfield\'s Super Fly. Here\'s how it compares to the original Buddah pressing and the 2022 Run Out Groove reissue, and why the cut matters to hip-hop crate diggers.',
    body: [
      'Rhino High Fidelity dropped a new audiophile pressing of Curtis Mayfield\'s Super Fly, and it\'s the best this record has ever sounded on wax. That\'s not hype. The cut uses a Kendun EQ\'ed reference tape, pulling back the overcooked top end that plagued the 2022 Run Out Groove orange vinyl while adding a 3D depth to the instrumentation that neither that pressing nor the original 1972 Buddah run captured. Bass sounds like bass. Curtis\'s guitar sits in its own pocket instead of fighting the horns for space. It\'s available now, vinyl and reel-to-reel, direct through Rhino.',
      'Here\'s why this matters beyond audiophile bragging rights: Super Fly is one of the most foundational sample sources in hip-hop, full stop. "Pusherman" alone has been flipped for decades, and the horn stabs and wah-guitar throughout have been chopped into beats since the SP-1200 era because the tape itself has that much air in it. A cleaner cut doesn\'t just sound better on your turntable. It reveals texture in the original recording that sample-hungry producers have been fishing for since day one. If you dig for breaks, the difference between a muddy pressing and a well-mastered one is the difference between hearing a loop and hearing why it worked.',
      'A few things worth knowing before you buy. The original 1972 Buddah pressing is still the one purists chase for warmth and grit, and it holds real value on the resale market if you find a clean copy. The 2022 Run Out Groove orange vinyl improved on the muddiness of older reissues but pushed the top end too hard. This new RHF cut splits the difference: modern mastering restraint applied to a tape that was already special.',
      'If you already own a beat-up original and just want a listenable copy that won\'t wreck your stylus, this is the one to grab. If you\'re a completist chasing pressing variants, all three are now worth having side by side for comparison.',
      'We\'ll be tracking where secondary market copies of this land once the exclusive Rhino run sells through. Original Buddah pressings, Run Out Groove orange, and now this RHF cut all show up across Discogs, eBay, and CDandLP, and prices move fast on records this foundational to the genre.',
    ],
    shopArtists: [
      {
        name: 'Curtis Mayfield',
        searchTerms: {
          discogs: 'Curtis Mayfield',
          ebay: 'Curtis Mayfield vinyl',
          cdandlp: 'Curtis Mayfield',
        },
      },
    ],
    seo: {
      title: 'Curtis Mayfield Super Fly Rhino Reissue | Digging in the Sales Crates',
      description: 'Rhino High Fidelity\'s new Curtis Mayfield Super Fly reissue compared to the 1972 Buddah original and 2022 Run Out Groove pressing, plus why it matters to hip-hop sample diggers.',
    },
  },
  'roy-ayers-vibrations-reissue': {
    slug: 'roy-ayers-vibrations-reissue',
    image: '/og/roy-ayers-vibrations-reissue.png',
    title: 'Roy Ayers\' Vibrations Gets the Reissue Treatment It Deserves',
    series: 'REISSUE RADAR',
    date: '2026-07-01',
    dateDisplay: 'July 1, 2026',
    excerpt: 'Vampisoul is repressing Roy Ayers Ubiquity\'s Vibrations on July 10. Here\'s why the original has been sampled for five decades, and what to look for in the new pressing.',
    body: [
      'Vampisoul is repressing Roy Ayers Ubiquity\'s Vibrations on July 10. If you\'ve dug through a used bin hoping to land a clean copy of this one, you know why that date matters. Originally cut for Polydor in 1976, Vibrations sits in the stretch of Ayers\' catalog where jazz vibraphone, disco-era funk, and proto-boogie all blur into one sound. It\'s not his most famous record. It\'s arguably his most useful.',
      'Ayers has spent five decades as a sample source. A Tribe Called Quest flipped his instrumentation for "Bonita Applebum." Mary J. Blige built "My Life" around his sound. Producers keep returning to his catalog because his vibraphone tone adds warmth without clutter. Chop it, pitch it, loop two bars, and it still sounds like a live band breathing.',
      'Vibrations is packed with exactly the material that makes Ayers a go-to source: extended vamps, loose horn charts, basslines that sit in the pocket long enough for a producer to find the loop point. Original 1976 Polydor pressings aren\'t ultra-rare, but clean copies with intact vibraphone presence aren\'t cheap; a lot of them got beat up by decades of DJ use. A new pressing from Vampisoul, a label with a track record of respecting the source material, gives collectors a legitimate entry point without gambling on a $40-plus original in unknown condition.',
      'Check whether Vampisoul presses on standard black or offers a colored variant; first-run colored pressings on reissue labels tend to move fast and hold value on the secondary market. Confirm the mastering credit. A reissue sourced from analog tape sounds noticeably different from one sourced off a digital transfer, especially on a record this dependent on low-end warmth. If you already own an original, this is a good moment to A/B them side by side.',
      'For anyone building a crate around sample sources rather than just artist names, Ayers belongs in the same tier as James Brown, Lou Donaldson, and Idris Muhammad. Not the flashiest name in the stack, but the one that keeps showing up in the credits of records you already love.',
      'We\'re tracking listings across Discogs, eBay, and CDandLP as the reissue hits shelves. Original pressings usually see a small bump in search interest right after a reissue announcement. If you\'ve been waiting on a vintage copy, the next couple weeks might be the window.',
    ],
    shopArtists: [
      {
        name: 'Roy Ayers',
        searchTerms: {
          discogs: 'Roy Ayers',
          ebay: 'Roy Ayers vinyl',
          cdandlp: 'Roy Ayers',
        },
      },
    ],
    seo: {
      title: 'Roy Ayers Vibrations Reissue | Digging in the Sales Crates',
      description: 'Vampisoul reissues Roy Ayers Ubiquity\'s Vibrations on July 10. What the album\'s sampling legacy means for collectors, and what to look for in the new pressing.',
    },
  },
};