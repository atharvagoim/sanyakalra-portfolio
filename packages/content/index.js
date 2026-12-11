// All portfolio copy lives here. Edit this file; the web app renders it.
// Every item marked "sample" is placeholder text to replace.

export const site = {
  name: "Sanya",
  year: 2026,
  tagline: ["Looks,", "stories &", "graphics."],
  contact: {
    email: "sanyakalra99@gmail.com",
    phone: "+91 9548502995",
    instagram: "@sanyaisworking",
    instagramUrl: "https://www.instagram.com/sanyaisworking",
    city: "Your city",
  },
};

export const about = {
  headline: "Clothes, words and the pictures around them.",
  paragraphs: [
    "I'm Sanya. I style looks, write about fashion and design the graphics that go with both. Each practice feeds the others: a styled look becomes a story, and a story needs a cover.",
    "This portfolio is organised the same way. Pick Styling for looks, Writing for articles, or Design for graphics, books and T-shirts.",
  ],
  facts: [
    ["Styling", "Editorial looks"],
    ["Writing", "3 features"],
    ["Design", "3 disciplines"],
  ],
};

// variant: v0..v5 picks a placeholder tile style until you add real images.
// To use a real image, add `image: "/images/look-01.jpg"` and put the file in apps/web/public/images/.
// What each styling chapter is about, one string per paragraph.
const stylingAbout = {
  "couturverse": [
    "Educating through sensory storytelling, showing how materials, motifs, and techniques grow from ecological and cultural roots.",
    "By 2030, luxury retail is no longer a place — it’s an experience that thinks, feels, and evolves with you. Luxury retail has dissolved the boundary between nature and couture. The Botanical Couture Lab is a living, breathing environment where fashion grows, evolves, and responds — just like the ecosystem it is inspired by. Guests enter a space that feels less like a store and more like an enchanted atelier hidden inside a forest. Drapes mimic the depth of old-growth canopies, while the ground is softened with moss, wild foliage, and textured greenery. A sculpted sofa sits like a relic of quiet luxury amid nature, inviting guests to pause, feel, and reconnect.",
  ],
  "cosmicore": [
    "This concept merges the status-driven Y2K aesthetic with the anti-establishment, free-spirited ethos of the hippie era. It's about embracing individuality, self expression, and personal values while still indulging in the glamour of the Y2K era.",
    "Regina George, the queen bee of Mean Girls, was teleported back in time to the hippie era. Her pristine Y2K wardrobe was a stark contrast to the hippie attire of the 60s. Despite her initial shock, Regina adapted quickly. She embraced the hippie spirit, joining peace rallies, learning to play the guitar, and even participating in a few tie dye sessions. Although she missed her designer labels and status symbols, Regina found joy in the carefree, anti-establishment lifestyle. She realized that true happiness wasn't about appearances or popularity, but about embracing individuality and living authentically.",
  ],
  "first-love": [
    "Exploring the soft chaos of a girl's first love in her teens.",
    "In collaboration with Fiora Tales, a contemporary womenswear label founded by Farah, First love expands the inner world beyond physical space. A quiet bedroom transforms into a dreamlike landscape of soft clouds, pastel light, butterflies, and blooming flowers—each symbolizing emotions that are just beginning to unfold. As reality softens and colors grow warmer, she moves through the space almost weightless, suspended between who she was and who she is becoming. Doors open into endless skies, suggesting hope and imagined futures. In this moment, first love becomes a surreal universe where emotion, identity, and imagination gently merge.",
  ],
  "echoes-of-eras": [
    "Reincarnation through Fashion",
    "A journey through time, embodied in a modern interpretation of historical styles, reflecting the enduring spirit of a soul that has lived through pivotal moments in history.",
    "Inspiration: This shoot draws inspiration from the Victorian era, specifically Queen Victoria's lifelong mourning and its impact on fashion. It also explores the evolution of women's fashion from the late 18th century through the 19th century, incorporating elements of subversive fashion that emerged in the wake of the French Revolution and the Gothic and Victorian eras, with subtle Indian influences woven throughout.",
    "Narrative: The narrative centers around a reincarnated soul who has lived through the tumultuous eras of the late 1790s, the 1800s, and the Victorian period. This soul carries the echoes of these times within them, expressed through their personal style. The shoot captures this journey through fashion, showcasing how each era has left its mark.",
  ],
  "madhubala": [
    "Madhubala’s life was a paradox—draped in beauty, yet burdened by silent struggles. While the world saw a luminous star, few knew of the pain she carried behind her enchanting smile. This shoot is a tribute to her journey—not as a tale of tragedy, but as a testament to her unwavering strength, resilience, and timeless legacy.",
    "Despite the hardships she endured, Madhubala never let sorrow define her. She remained a symbol of grace, determination, and brilliance—a woman who rose above her circumstances and became an eternal icon. Through this shoot, we celebrate her spirit, capturing the depth of her existence beyond the silver screen. Her story reminds us that struggles may shape us, but they do not diminish us. True radiance comes not just from beauty, but from an unbreakable spirit—one that, like Madhubala, continues to shine beyond time.",
  ],
  "denim": [
    "Drawing subtle inspiration from Black activism and the rise of hip-hop culture, the narrative reveals how denim crossed boundaries of race, class, and body type to become a truly democratic fabric. A diverse cast embodies unity without uniformity, celebrating individuality across ethnicity, gender expression, and form. Structured silhouettes gradually soften into fluid styling, reflecting a shift from constraint to liberation. Texture and craftsmanship take precedence over overt symbolism, keeping the story visually refined. The visual language balances restraint with quiet strength, allowing history to be felt rather than stated. Hip-hop’s influence appears through posture, attitude, and styling rather than literal references. Each frame positions denim as both cultural artifact and contemporary luxury. The shoot honors resilience, creativity, and collective memory woven into every seam. The final narrative presents denim as timeless, borderless, and deeply human.",
  ],
  "mango": [
    "The duality of the 1960s—a time when women were beginning to break barriers but still faced societal restrictions. The go-go cages symbolize the confines of expectations, while the vibrant energy of the women inside represents their fight for liberation. The 1960s was a transformative decade for women, marked by a growing demand for independence, self-expression, and bodily autonomy. Among the many cultural shifts that took place, go-go dancers emerged as bold, unapologetic figures who embodied this newfound liberation. However, despite their influence on fashion, music, and nightlife, they were often undervalued and disrespected, seen only as bar dancers rather than as individuals asserting their agency in a male-dominated world.",
    "This project aims to challenge that narrative by reframing go-go girls as symbols of empowerment, not exploitation. They were women who took control of their own image, defied societal norms, and created their own sources of income—breaking away from the expectation that a woman’s place was at home.",
  ],
  "fashion-photography": [
    "Sustainability Editorial Shoot for a premium resort-wear brand VERANDAH.",
    "“Tides of Existence” is a visual meditation on sustainability, inspired by Verandah’s nature driven ethos. Set against the ocean, the shoot explores fashion’s cyclical journey—worn, repurposed, and reborn. Flowing fabrics, organic textures, and coastal elements reflect the harmony between clothing and nature, where nothing is ever lost, only transformed by time, memory, and movement.",
  ],
};

export const styling = {
  title: "Styling",
  blurb: "Selected looks and lookbooks.",
  // Put pictures in apps/web/public/styling and list them here, e.g. "/styling/1.jpg".
  // Every nine fill one two-page spread of the binder; empty slots show until then.
  // More shoots. Pictures are apps/web/public/styling/<folder>/1.jpg, 2.jpg, ...; "wide" lists the landscape ones.
  projects: [
    { title: "Cosmicore", folder: "cosmicore", count: 5, about: stylingAbout["cosmicore"] },
    { title: "Madhubala", folder: "madhubala", count: 16, about: stylingAbout["madhubala"] },
    { title: "First Love", folder: "first-love", count: 9, about: stylingAbout["first-love"] },
    { title: "Echoes of Eras", folder: "echoes-of-eras", count: 9, about: stylingAbout["echoes-of-eras"] },
    { title: "Denim", folder: "denim", count: 5, about: stylingAbout["denim"] },
    { title: "Coutureverse", folder: "couturverse", count: 6, wide: [4, 6], about: stylingAbout["couturverse"] },
    { title: "Fashion Photography", folder: "fashion-photography", count: 6, wide: [5], about: stylingAbout["fashion-photography"] },
  ],
  shoot: "Mango x Gogo",
  shootAbout: stylingAbout["mango"],
  photos: [
    "/styling/mango-gogo-1.jpg",
    "/styling/mango-gogo-2.jpg",
    "/styling/mango-gogo-3.jpg",
    "/styling/mango-gogo-4.jpg",
    "/styling/mango-gogo-5.jpg",
    "/styling/mango-gogo-6.jpg",
    "/styling/mango-gogo-7.jpg",
    "/styling/mango-gogo-8.jpg",
    "/styling/mango-gogo-9.jpg",
  ],
  items: [
    { title: "Look 01", tag: "Editorial", variant: "v0" },
    { title: "Look 02", tag: "Street", variant: "v1" },
    { title: "Look 03", tag: "Campaign", variant: "v2" },
    { title: "Look 04", tag: "Lookbook", variant: "v3" },
    { title: "Look 05", tag: "Personal", variant: "v4" },
    { title: "Look 06", tag: "Event", variant: "v5" },
  ],
};

const sampleBody = [
  "Open with the scene or the sharpest observation in the piece. This paragraph sets the tone, so keep it concrete and specific.",
  "Use the middle of the article for the reporting or argument: who you spoke to, what you saw, and your point of view.",
  "Close on the idea you want the reader to carry away, not a summary of what they just read.",
];

// The scripts, by Instagram post code. Paste each one between its backticks; blank lines are kept.
const subkoScripts = {
  DcgG2EOIgXr: ``,
  DaSiWwwk3Dk: ``,
  DbvV1vbIvsS: ``,
};

// The Subko captions written as copy, by Instagram post code.
const subkoCopy = {
  DcgG2EOIgXr: `SHOW & TELL EP.05. PODI

Or, Mulagapodi. Widely known as gunpowder.
The English nickname (gunpowder) stems from both its explosive heat and granular texture. Long before it earned that moniker, podi was an everyday necessity in South Indian cooking.

Historically made as a dry, travel-friendly spice mix, it has spent generations elevating staples like idlis, dosas, and rice. To this day, it remains one of the most versatile condiments in Indian kitchens.

At Subko, we make our podi in-house.
Every ingredient is roasted individually, balancing the fiery punch of Guntur round chillies with mild Kashmiri chillies for color, toasted white sesame seeds for nuttiness, and a touch of hing (asafoetida) before being ground together.

That house-made blend becomes the foundation for some of our most unexpected pairings: anchoring our classic Podi Toast, and bringing a touch of heat to our Podi Coated Milk Chocolate Almonds.

For this episode, Chef Vishakha breaks down gunpowder; an ancient travel staple and one of the key flavors behind our craft.`,

  Dah8t4GoJiv: `SUBKO WAKES & BAKES.

After eating our fill from the OG bakeries of Bombay, we came back to the kitchen knowing we had big shoes to fill.

Because we were recreating a street snack that was embedded in the nostalgia and snacking rituals of the subcontinent: The Puff.

We took the love from its cult following and applied our own obsession with lamination and craft to it.

These were the parameters we knew our puff had to check:
Hyper-flaky
Uninhibitedly buttery
Complex regional fillings
And most importantly; as soulful as the original

Simply put, our goal was a Street menu that feels both deeply comforting and subversively gourmet.

Alongside the ultimate purist throwback — the classic Anda Puff — we’re introducing novel fillings like the umami-rich Mushroom Pepper Fry, a fragrant, coconut-heavy Corn Moilee, and a slow-cooked, juicy Nalli Nihari.

Subko Street: as much of a tribute as it is an evolution.

Puff, puff, passed down the generations.`,

  DZ7tgEuBnGB: `SHOW & TELL EP.01. BLACK WHEAT.

The lockdown led us all to different things.
But in our co-founder Dan’s case, it inexplicably led him to one of our longest standing agri-partnerships: Three One Farms from Abohar, Punjab.

A chance Instagram ad, a friendship with a seventh-generation grower, and six years of craft bakes later....
Here we are. Looking at the grain that started it all.

Black Wheat / Noir Wheat / Kala Gehu.
An earthy, nutty flour, as novel in flavour as it is in colour.
Stone-milled to to preserve texture and nutrient density.
Developed in India after eight years of research by a group of scientists at Mohali’s National Agri-Food Biotechnology Institute.

And at Subko, used to bake the Noir Wheat Focaccia with ample hydration and gentle technique.

For our first episode, you will see Chef Dan baking this bread as he takes you through the rich world of this atta.
From grain to crust, in full detail.`,

  DbvV1vbIvsS: `SHOW AND TELL EP. 05. PROJECT 360

From the hills of Chikmagalur comes Project 360 from Badra Estate.

For nearly a century, the Mammen family has been stewarding the land, with each generation building on the last. Today, Rohan and Varun continue a legacy rooted in a circular ethos where every single part of the harvest has a role to play.

The new release, an anaerobically fermented Excelsa, brings a deeply distinctive flavour profile. For this episode, Shaz traces the complete journey behind Project 360 —from the estate’s sustainable roots, to the pour-over, and finally, to your palate.`,

  Dakht1NCHU7: `A TRIBUTE TO THE STREETS THAT RAISED US

For generations, the puff has carried some of the subcontinent's favourite flavours from bakery counters to Sunday mornings. It was time it carried a few more stories.

We created a laminated, butter-rich puff and filled it with ingredients inspired by food cultures from across the region.
Here's what's tucked inside its many layers:

Nalli Nihari: Rich and juicy mutton nihari layered with caramelised onions and tender lamb shank.
Corn Moilee: Sweet corn simmered in an aromatic Kerala-style coconut curry base and finished with white sesame.
OG Sunday: A nostalgic spiced egg ghotala topped with a soft-boiled egg, vinegared onions and housemade chilli oil.
Shroom Pepper: Chopped mushroom umami layered with a Kerala-style black pepper fry masala and black sesame.
Lankan Chicken: Slow-cooked chicken tossed with smoky Sri Lankan spices, curry leaves and coconut aromatics.

Now crossing a few more borders, across Subko India and Dubai outlets.`,

  Da2B5PxCG_I: `PROJECT PEARL, BACK AGAIN WITH A NEW MICROLOT.

Some estates spend decades refining consistency. Others spend them asking what coffee could become next.
Ratnagiri Estate has long balanced both.

In the hills of Karnataka, every harvest becomes an opportunity to explore how small decisions after picking can reshape the cup, without losing sight of the terroir that defines it.

This release brings together Natural and Honey processing in a single estate blend. Whole cherries develop sweetness as they dry with the fruit intact, while Honey processing preserves a layer of mucilage that adds body and balance. Together, the two approaches produce a cup that is fruit-forward, structured, and complex.

Single Origin Arabica, Ratnagiri Estate, Karnataka
Roast: Medium
Process: Natural + Honey
Cupper's Notes: Raw Mango, Blossom Honey, Hazelnut Tart.

Available now on our website and across Subko India Dukaan shelves.`,
};

export const writing = {
  title: "Writing",
  blurb: "Three pieces, each with its own page.",
  pieces: [
    { slug: "subko", title: "Subko", logo: "/assets/subko-logo.png",
      // Page images are in apps/web/public/newsletters/<folder>/1.jpg, 2.jpg, ...
      newsletters: [
        { folder: "june", title: "June edition", pages: 10 },
        { folder: "july", title: "July edition", pages: 10 },
      ],
      // Instagram posts: the code is the part after instagram.com/p/
      work: [
        { post: "DcgG2EOIgXr", roles: ["Script writing", "Copywriting"], script: subkoScripts.DcgG2EOIgXr, copy: subkoCopy.DcgG2EOIgXr },
        { post: "Dah8t4GoJiv", roles: ["Copywriting"], copy: subkoCopy.Dah8t4GoJiv },
        { post: "DaSiWwwk3Dk", roles: ["Shoot assisting", "Script writing"], script: subkoScripts.DaSiWwwk3Dk },
        { post: "DZ7tgEuBnGB", roles: ["Copywriting"], copy: subkoCopy.DZ7tgEuBnGB },
        { post: "DbvV1vbIvsS", roles: ["Shoot assisting", "Script writing", "Copywriting"], script: subkoScripts.DbvV1vbIvsS, copy: subkoCopy.DbvV1vbIvsS },
        { post: "DcGd6MVCFU0", roles: ["Label writing"], note: "For a new line of chocolate bars" },
        { post: "Dakht1NCHU7", fill: true, roles: ["Copywriting"], copy: subkoCopy.Dakht1NCHU7 },
        { post: "Da2B5PxCG_I", fill: true, roles: ["Copywriting"], copy: subkoCopy.Da2B5PxCG_I },
      ],
      kind: "Feature", summary: "add a one-line summary of the piece", publication: "Publication name", date: "Month Year", readTime: "6 min read", dek: "Add the standfirst here: one or two sentences that tell the reader why this piece matters.", body: sampleBody },
    { slug: "lv", title: "LV",
      campaign: {
        heading: "Louis Vuitton",
        // Remove this line if the work was commissioned by Louis Vuitton.
        disclaimer: "Concept project. Not affiliated with or endorsed by Louis Vuitton.",
        // pictures are in apps/web/public/lv
        mails: [
          { title: "The formal invite", roles: ["Communication", "Copywriting"], img: "/lv/mail-invite-lipsticks.jpg", alt: "Louis Vuitton lipsticks on a deep red ground",
            subject: "Louis Vuitton cordially invites you to an exclusive evening",
            body: "Dear Ira,\n\nThis October, the Maison unveils La Beauté, its first beauty collection — an ode to scarlet tones, satin textures, and the art of fragrance. With this debut, Louis Vuitton extends its timeless craftsmanship into an extraordinary new chapter.\n\nThe evening will bring together the Maison’s global vision with the vibrance of India. The celebration will be graced by Deepika Padukone, Brand Ambassador for Louis Vuitton in India, and Pietro Beccari, Chairman and Chief Executive Officer of Louis Vuitton,\n\nThe Creative Director for Louis Vuitton's cosmetic line, La Beauté’s mind Dame Pat McGrath, along with distinguished voices from fashion, cinema, and culture.\n\nYou’ll be among the first to discover the debut collection: the striking shades of LV Rouge, the refined finish of LV Baume, and the sculpted depth of LV Ombres, presented in harmony with Louis Vuitton accessories that embody timeless sophistication.\n\nDate: Thursday, October 10, 2025\nTime: 6:00 PM\nVenue: The St. Regis, Mumbai\nDress Code: Scarlet & Satin\n\nSanya Kalra\nPR Manager – Louis Vuitton Mumbai" },
          { title: "Save the date", roles: ["Communication", "Copywriting"], img: "/lv/mail-save-the-date-new.jpg", alt: "Save the date for an evening with La Beauté, 10 October 2025",
            subject: "Save the Date | An Exclusive Louis Vuitton Evening in Mumbai",
            body: "Dear Ira,\n\nLouis Vuitton invites you to discover a new beginning.\n\nThe Maison’s first beauty collection — La Beaute a celebration of scarlet, satin, and scent.\n\nBe part of an evening that brings together the worlds of fashion, beauty, and artistry, as Mumbai becomes the stage for this global debut.\n\nDate: Thursday, October 10, 2025\nTime: 6:00 PM\nVenue: The St. Regis, Mumbai\nDress Code: Scarlet & Satin\n\nSanya Kalra\nPR Manager – Louis Vuitton Mumbai" },
        ],
        messages: [
          { title: "Gentle reminder", roles: ["Communication", "Copywriting"], img: "/lv/reminder.jpg", alt: "Reminder email: the moment is almost here" },
          { title: "On the day text", roles: ["Communication", "Copywriting"], img: "/lv/on-the-day.jpg", alt: "On the day message welcoming guests to the unveiling of La Beauté" },
        ],
        inviteHeading: "The formal invite",
        inviteRoles: ["Visual design", "Copywriting"],
        invites: [
          { img: "/lv/invite-front-new.jpg", alt: "Launch party invitation, October 10, 2025" },
          { img: "/lv/invite-about-new.jpg", alt: "About the La Beauté event" },
        ],
        teaserHeading: "Social media posts",
        teaserRoles: ["Visual design", "Copywriting"],
        teasers: [
          { img: "/lv/save-the-date.jpg", alt: "Save the date: La Beauté at The St. Regis, Mumbai",
            caption: "“A new beginning in beauty.\n\nLouis Vuitton presents La Beauté in Mumbai.\n\n📍 The St. Regis, October 10, 2025\n\n#LVLaBeauté #LouisVuittonIndia”" },
          { img: "/lv/evening.jpg", alt: "An evening of beauty awaits",
            caption: "“Where colour becomes craft.\n\nJoin us for an evening that celebrates the debut of Louis Vuitton La Beauté, an ode to elegance, artistry, and timeless design.\n\n#LVLaBeauté #LouisVuitton”" },
          { img: "/lv/heritage.jpg", alt: "Lipsticks with monogram pouches, stay tuned",
            caption: "“Beauty meets heritage.\n\nOn October 10, Louis Vuitton unveils its first beauty collection in India.\n\n✨ Stay tuned.\n\n#LVLaBeauté #LouisVuitton”" },
        ],
              },
      kind: "Feature", summary: "add a one-line summary of the piece", publication: "Publication name", date: "Month Year", readTime: "5 min read", dek: "Add the standfirst here: one or two sentences that tell the reader why this piece matters.", body: sampleBody },
    { slug: "fashion-2-0", title: "Fashion 2.0", kind: "Essay",
      // A website project: the picture of the site, what it is, and the vision behind it.
      site: {
        image: "/fashion/website-preview-v3.jpg",
        alt: "Preview of the FASHION 2.0 website: a pink and yellow digital fashion publication",
        label: "An independent digital fashion and technology startup",
        about: [
          "FASHION 2.0 is a futuristic digital fashion publication dedicated to exploring and showcasing what fashion could look like in the future. It focuses on the intersection of fashion, technology, creativity and innovation, covering futuristic fashion campaigns, experimental collections, digital couture, AI-generated fashion concepts, virtual fashion, 3D garments, smart textiles and immersive fashion experiences. Through visually driven content, it explores how emerging technologies and creative experimentation are transforming the way fashion is imagined, designed, presented and experienced.",
          "Through fashion editorials, campaign features, designer interviews, creative showcases and industry research, FASHION 2.0 highlights innovative brands, emerging designers and experimental concepts that challenge conventional fashion. Beyond showcasing futuristic aesthetics, the publication also investigates the impact of these developments on creativity, sustainability, digital identity, intellectual property and the future of the fashion industry. It aims to create a space where fashion meets imagination and technology, documenting and envisioning the next era of fashion.",
        ],
        // the Vision slide itself; the lines below are its text, for screen readers
        visionImage: "/fashion/vision-slide-v2.jpg",
        vision: [
          "To become a leading futuristic fashion digital publication.",
          "To showcase innovative fashion campaigns, experimental designs and futuristic collections.",
          "To explore the intersection of fashion, technology, creativity and innovation.",
          "To highlight emerging designers, digital artists and fashion innovators.",
          "To inspire new ways of imagining, presenting and experiencing fashion.",
          "To push creative boundaries and redefine the future of the fashion industry.",
        ],
      }, summary: "add a one-line summary of the piece", publication: "Publication name", date: "Month Year", readTime: "8 min read", dek: "Add the standfirst here: one or two sentences that tell the reader why this piece matters.", body: sampleBody },
  ],
};

export const design = {
  title: "Design",
  blurb: "Three disciplines, one eye.",
  disciplines: [
    { slug: "graphic-design", title: "Graphic design", blurb: "Posters, social and identity", lead: "Posters, social posts and brand identity.", variant: "v0", image: "/assets/g-artcharlie.webp",
      items: [
        { title: "Poster series", tag: "2025", variant: "v0" },
        { title: "Brand identity", tag: "2025", variant: "v1" },
        { title: "Social campaign", tag: "2024", variant: "v5" },
        { title: "Packaging", tag: "2024", variant: "v3" },
      ] },
    { slug: "book-design", title: "Book design",
      // the book as double-page spreads: apps/web/public/book/spread-01.jpg, spread-02.jpg, ...
      // skip: spreads left out of the book, by number in the PDF
      books: [
        { slug: "next-lahar", title: "NEXT लहर", cover: "/book/cover.jpg", book: { folder: "/book/spread-", spreads: 43, skip: [3] } },
        // Fashion Zeitgeist trend report: apps/web/public/trend/spread-01.jpg ... (A4 pages, two to a spread)
        { slug: "trend-report", title: "Trend report", cover: "/trend/cover.jpg", book: { folder: "/trend/spread-", spreads: 6, page: [1237, 1750] } },
      ],
      blurb: "Covers and layouts", lead: "Covers, spreads and typesetting.", variant: "v4",
      items: [
        { title: "Cover 01", tag: "Fiction", variant: "v4" },
        { title: "Cover 02", tag: "Non-fiction", variant: "v2" },
        { title: "Interior spread", tag: "Layout", variant: "v1" },
        { title: "Cover 03", tag: "Poetry", variant: "v0" },
      ] },
    { slug: "tshirt-design", title: "T-shirt design", blurb: "Graphics and merch", lead: "Graphics made for fabric.", variant: "v3", image: "/assets/t-self-care.webp",
      items: [
        { title: "Tee 01", tag: "Front print", variant: "v3" },
        { title: "Tee 02", tag: "Back print", variant: "v5" },
        { title: "Tee 03", tag: "Pocket graphic", variant: "v0" },
        { title: "Tee 04", tag: "All-over", variant: "v2" },
      ] },
  ],
};

// ---- Graphic design and T-shirt design galleries (copied from the secondary portfolio) ----
const a = (name) => `/assets/${name}.webp`;

/** `g-` files in apps/web/public/assets are graphic design. */
export const graphicDesigns = [
  { img: a("g-artcharlie"), alt: "Art + Charlie exhibition poster" },
  { img: a("g-timeless-hands"), alt: "Timeless Hands infographic on sustainable fashion" },
  { img: a("g-hummingway"), alt: "A Hummingway coming soon poster" },
  { img: a("g-hummingway-collection"), alt: "A Hummingway spring 2025 collection layout" },
  { img: a("g-tahiliani"), alt: "Tarun Tahiliani bridal banner" },
  { img: a("g-playlist"), alt: "My Monthly Playlist moodboard" },
  { img: "/assets/g-brochure-outside.jpg", alt: "Art + Charlie brochure, outer side" },
  { img: "/assets/g-brochure-inside.jpg", alt: "Art + Charlie brochure, inner side" },
  { img: a("g-menstrual-health"), alt: "Menstrual health infographic" },
  { img: "/assets/g-jodi.jpg", alt: "Jodi x Gen Alpha infographic" },
];

/** `t-` files in apps/web/public/assets are T-shirt design. */
export const tshirtDesigns = [
  { img: a("t-lucid-dreams"), colour: "black", name: "Lucid Dreams", view: "back", alt: "Lucid Dreams T-shirt, back" },
  { img: a("t-self-care"), colour: "black", name: "Self Care 101", view: "front", alt: "Self Care 101 T-shirt, front" },
  { img: a("t-eagle"), colour: "white", name: "Eagle", view: "back", alt: "Eagle T-shirt, back" },
  { img: a("t-dragon-vastre"), colour: "white", name: "Dragon", view: "back", alt: "Dragon T-shirt, back" },
  { img: a("t-make-it-happen"), colour: "colour", name: "Make It Happen", view: "back", alt: "Make It Happen T-shirt, back" },
  { img: a("t-she-bites"), colour: "white", name: "Lips", view: "back", alt: "Lips T-shirt, back" },
  { img: a("t-confetti"), colour: "white", name: "Confetti", view: "front", alt: "Confetti T-shirt, front" },
  { img: a("t-monaco"), colour: "white", name: "Monaco", view: "back", alt: "Monaco T-shirt, back" },
  { img: a("t-oblivion"), colour: "colour", name: "Oblivion", view: "back", alt: "Oblivion T-shirt, back" },
  { img: a("t-bornyng-statue"), colour: "colour", name: "Statue", view: "front", alt: "Statue T-shirt, front" },
  { img: a("t-vastre"), colour: "white", name: "Halftone", view: "back", alt: "Halftone T-shirt, back" },
  { img: a("t-snake-tiger"), colour: "black", name: "Snake & Tiger", view: "back", alt: "Snake & Tiger T-shirt, back" },
  { img: a("t-metal-dream"), colour: "white", name: "Metal Dream", view: "back", alt: "Metal Dream T-shirt, back" },
  { img: a("t-bornyng-tour"), colour: "white", name: "Road Trip", view: "front", alt: "Road Trip T-shirt, front" },
  { img: a("t-utopia"), colour: "black", name: "Utopia", view: "front", alt: "Utopia T-shirt, front" },
];
