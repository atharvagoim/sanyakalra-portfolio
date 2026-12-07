// All portfolio copy lives here. Edit this file; the web app renders it.
// Every item marked "sample" is placeholder text to replace.

export const site = {
  name: "Sanya",
  year: 2026,
  tagline: ["Looks,", "stories &", "graphics."],
  contact: {
    email: "hello@example.com",
    instagram: "@yourhandle",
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
export const styling = {
  title: "Styling",
  blurb: "Selected looks and lookbooks.",
  // Put pictures in apps/web/public/styling and list them here, e.g. "/styling/1.jpg".
  // Every nine fill one two-page spread of the binder; empty slots show until then.
  shoot: "Mango x Gogo",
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
        { post: "DcgG2EOIgXr", roles: ["Script writing", "Copywriting"], copy: subkoCopy.DcgG2EOIgXr },
        { post: "Dah8t4GoJiv", roles: ["Copywriting"], copy: subkoCopy.Dah8t4GoJiv },
        { post: "DaSiWwwk3Dk", roles: ["Shoot assisting", "Script writing"] },
        { post: "DZ7tgEuBnGB", roles: ["Copywriting"], copy: subkoCopy.DZ7tgEuBnGB },
        { post: "DbvV1vbIvsS", roles: ["Shoot assisting", "Script writing", "Copywriting"], copy: subkoCopy.DbvV1vbIvsS },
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
          { title: "The formal invite", roles: ["Communication", "Copywriting"], img: "/lv/mail-invite.jpg", alt: "Louis Vuitton lipsticks on a deep red ground",
            subject: "Louis Vuitton cordially invites you to an exclusive evening",
            body: "Dear Ira,\n\nThis October, the Maison unveils La Beauté, its first beauty collection — an ode to scarlet tones, satin textures, and the art of fragrance. With this debut, Louis Vuitton extends its timeless craftsmanship into an extraordinary new chapter.\n\nThe evening will bring together the Maison’s global vision with the vibrance of India. The celebration will be graced by Deepika Padukone, Brand Ambassador for Louis Vuitton in India, and Pietro Beccari, Chairman and Chief Executive Officer of Louis Vuitton,\n\nThe Creative Director for Louis Vuitton's cosmetic line, La Beauté’s mind Dame Pat McGrath, along with distinguished voices from fashion, cinema, and culture.\n\nYou’ll be among the first to discover the debut collection: the striking shades of LV Rouge, the refined finish of LV Baume, and the sculpted depth of LV Ombres, presented in harmony with Louis Vuitton accessories that embody timeless sophistication.\n\nDate: Thursday, October 10, 2025\nTime: 6:00 PM\nVenue: The St. Regis, Mumbai\nDress Code: Scarlet & Satin\n\nSanya Kalra\nPR Manager – Louis Vuitton Mumbai" },
          { title: "Save the date", roles: ["Communication", "Copywriting"], img: "/lv/mail-save-the-date.jpg", alt: "Save the date for an evening with La Beauté, 10 October 2025",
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
          { img: "/lv/invite-front.jpg", alt: "Launch party invitation, October 10, 2025" },
          { img: "/lv/invite-about.jpg", alt: "About the La Beauté event" },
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
    { slug: "fashion-2-0", title: "Fashion 2.0", kind: "Essay", summary: "add a one-line summary of the piece", publication: "Publication name", date: "Month Year", readTime: "8 min read", dek: "Add the standfirst here: one or two sentences that tell the reader why this piece matters.", body: sampleBody },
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
    { slug: "book-design", title: "Book design", blurb: "Covers and layouts", lead: "Covers, spreads and typesetting.", variant: "v4",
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
  { img: a("t-dragon"), colour: "white", name: "Dragon", view: "back", alt: "Dragon T-shirt, back" },
  { img: a("t-make-it-happen"), colour: "colour", name: "Make It Happen", view: "back", alt: "Make It Happen T-shirt, back" },
  { img: a("t-warning"), colour: "white", name: "Lips", view: "back", alt: "Lips T-shirt, back" },
  { img: a("t-confetti"), colour: "white", name: "Confetti", view: "front", alt: "Confetti T-shirt, front" },
  { img: a("t-monaco"), colour: "white", name: "Monaco", view: "back", alt: "Monaco T-shirt, back" },
  { img: a("t-oblivion"), colour: "colour", name: "Oblivion", view: "back", alt: "Oblivion T-shirt, back" },
  { img: a("t-bornyng-skull"), colour: "colour", name: "Statue", view: "front", alt: "Statue T-shirt, front" },
  { img: a("t-vastre"), colour: "white", name: "Halftone", view: "back", alt: "Halftone T-shirt, back" },
  { img: a("t-snake-tiger"), colour: "black", name: "Snake & Tiger", view: "back", alt: "Snake & Tiger T-shirt, back" },
  { img: a("t-metal-dream"), colour: "white", name: "Metal Dream", view: "back", alt: "Metal Dream T-shirt, back" },
  { img: a("t-want-a-tour"), colour: "white", name: "Road Trip", view: "front", alt: "Road Trip T-shirt, front" },
  { img: a("t-utopia"), colour: "black", name: "Utopia", view: "front", alt: "Utopia T-shirt, front" },
];
