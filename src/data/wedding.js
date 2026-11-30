// Central, editable content for the wedding website.
// Update the values below — components read from this file only.

export const couple = {
  groom: "Aaron",
  bride: "Mary Ann",
  fullNames: "Aaron & Mary Ann",
  hashtag: "#AaronAndMaryAnn2027",
};

export const wedding = {
  // ISO date-time with explicit UTC+8 (Asia/Manila) offset.
  dateTimeISO: "2027-01-09T14:00:00+08:00",
  timezone: "Asia/Manila",
  dateLabelLong: "Saturday, January 9, 2027",
  dateLabelShort: "January 09, 2027",
};

export const hero = {
  eyebrow: "Together With Their Families",
  subtitle: "Are Getting Married",
  scrollHint: "Scroll",
};

export const invitation = {
  intro:
    "With hearts full of love and gratitude, we joyfully invite you to celebrate the beginning of our forever.",
  body:
    "Together with their families, request the pleasure of your company as they exchange vows and begin their journey as one.",
};

export const story = {
  heading: "A Love Written in Time",
  paragraphs: [
    "Every love story is beautiful, but ours is our favorite. Through every moment, every smile, and every journey, we found our way to each other. Now, we're ready to begin our forever.",
  ],
};

// Venue details are placeholders — replace with confirmed information.
export const ceremony = {
  label: "The Ceremony",
  venue: "Saint Joseph Parish Church, Matalom",
  address: "Matalom, Leyte, Philippines",
  time: "2:00 PM",
  date: wedding.dateLabelLong,
};

export const reception = {
  label: "The Reception",
  venue: "SJPC Multipurpose Gym",
  address: "Matalom, Leyte, Philippines",
  time: "5:00 PM",
  date: wedding.dateLabelLong,
};

export const dressCode = {
  heading: "Dress to Celebrate",
  intro:
    "We invite our guests to celebrate with us in elegant attire inspired by our warm, earthy wedding palette.",
  palette: [
    { name: "Champagne", hex: "#E8DCCB" },
    { name: "Beige", hex: "#E3D5C0" },
    { name: "Taupe", hex: "#A89580" },
    { name: "Mocha", hex: "#806653" },
    { name: "Terracotta", hex: "#B87962" },
    { name: "Dusty Rose", hex: "#C9A49B" },
    { name: "Ivory", hex: "#F8F3EA" },
  ],
  guidance: [
    {
      title: "Principal Sponsors",
      description:
        "Ladies: a long dress in taupe or mocha. Gentlemen: barong with black slacks.",
    },
    {
      title: "Guests",
      description:
        "Semi-formal attire in champagne, beige, taupe, mocha, terracotta, dusty rose, or ivory tones.",
    },
  ],
};

export const gift = {
  heading: "Your Presence Is Our Greatest Gift",
  message:
    "Having you celebrate with us is the greatest gift we could ask for. Should you wish to bless us with something more, a monetary gift would be warmly appreciated.",
};

export const closing = {
  message: "Two hearts. One love. One beautiful beginning.",
  line: "We can't wait to celebrate with you!",
};

export const music = {
  enabled: true,
  src: "assets/audio/wedding-theme.mp3",
  title: "A Thousand Years (Wedding Version) — Brooklyn Duo",
};

export const photos = {
  heroPrimary: {
    src: "assets/photos/couple-arch-standing.webp",
    alt: "Aaron standing behind Mary Ann beneath a floral arch, with open lawn in the background",
  },
  storyPrimary: {
    src: "assets/photos/couple-floral-bench.webp",
    alt: "Aaron standing behind Mary Ann seated on a wooden bench beneath a floral arch",
  },
  closingPrimary: {
    src: "assets/photos/couple-arch-seated.webp",
    alt: "Aaron embracing Mary Ann as they sit together beneath a floral arch at golden hour",
  },
};

export const gallery = [
  {
    src: "assets/photos/couple-golden-hour.webp",
    alt: "Aaron and Mary Ann standing together in a golden field at sunrise, holding a bouquet",
  },
  {
    src: "assets/photos/couple-floral-bench.webp",
    alt: "Aaron standing behind Mary Ann seated on a wooden bench beneath a floral arch",
  },
  {
    src: "assets/photos/couple-arch-standing.webp",
    alt: "Aaron standing behind Mary Ann beneath a floral arch, with open lawn in the background",
  },
  {
    src: "assets/photos/couple-arch-seated.webp",
    alt: "Aaron embracing Mary Ann as they sit together beneath a floral arch at golden hour",
  },
];

export const entourage = {
  heading: "The Wedding Entourage",
  intro: "With grateful hearts, we honor those who stand beside us on this special day.",
  parents: {
    groom: [
      { role: "Mother", name: "Teresita Pagal" },
      { role: "Father", name: "Francisco Pagal" },
    ],
    bride: [
      { role: "Mother", name: "Merly Rapanan" },
      { role: "Uncle", name: "Rolly Omas-as" },
    ],
  },
  bestMan: "Noriel Pil",
  maidOfHonor: "Rica Mae Rapanan",
  groomsmen: [
    "Josh Rubin Plasquita",
    "Raymond Rapanan",
    "Jericho Baro",
    "Joshua Baro",
    "Red Muraya",
    "Yohan Amir Muraya",
    "Joshua Pagal",
    "Jomar Aureada",
    "Rexell Garela",
  ],
  bridesmaids: [
    "Rina Mae Rapanan",
    "Jonalyn Baro",
    "Sheene Kyle Caintic",
    "Leandra Margrett Paderes",
    "Jessica Lutchavez",
    "Aira Mae Pagal",
    "Rafunzelle Aureada",
    "Rosemarie Pagay",
    "Roselle Mar Timkang",
  ],
  flowerGirls: [
    "Jodie Faith Plasquita",
    "Savannah Plasquita",
    "Khielsey Francisco",
    "Jasmine Avery Golo",
    "Mars Rolem Timkang",
    "Aliyah Lavender Muraya",
  ],
  littleOnes: [
    { role: "Bible Bearer", name: "Kaeden Jacob Paderes" },
    { role: "Ring Bearer", name: "Kiel Francis Pagay" },
    { role: "Coin Bearer", name: "Nyle Edrick Cancio" },
  ],
  aisleCandle: [
    ["Royeth Omas-as", "Remelyn Omas-as"],
    ["Angelo Baro", "Toffie Rapanan"],
    ["Allan Gido", "Merlyn Rapanan"],
    ["Ariel Lucin", "Shiela Muraya"],
  ],
  principalSponsors: [
    ["Mr. Melchor Aguinsatan", "Mrs. Niña Aguinsatan"],
    ["Mr. Lucio Godes", "Mrs. Lolita Godes"],
    ["Mr. Romeo Baro", "Mrs. Cresencia Baro"],
    ["Mr. Jose Arvin Pada", "Mrs. Jenny Pada"],
    ["Mr. Rey Saldavia", "Mrs. Anabella Saldavia"],
    ["Mr. Quintino Pal", "Mrs. Maria Victoria Belk"],
    ["Mr. Leonardo Penpeña", "Mrs. Ethel Grace Penpeña"],
    ["Mr. Leo Pagal", "Mrs. Maria Lisa Pagal"],
    ["Mr. Glendon Ganton", "Mrs. Criselda Ganton"],
    ["Mr. Aries Joseph Golo", "Mrs. Janice Golo"],
    ["Mr. Melchor Gare", "Mrs. Anaflor Gare"],
    ["Mr. Winston Samson", "Mrs. Lolita Samson"],
  ],
  secondarySponsors: [
    { role: "Veil", pair: ["Mr. Jed Lutchavez", "Mrs. Marieta Hitchcock"] },
    { role: "Cord", pair: ["Mr. Rey Victor Palen", "Mrs. Mira Palen"] },
    { role: "Candle", pair: ["Mr. Roel Pangatungan", "Mrs. Evelyn Pangatungan"] },
  ],
  offertory: [
    "Ms. Gennylen Fernandez",
    "Mr. Richard Muraya",
    "Mr. Dionemecio Muraya",
    "Mr. Noel Royales",
    "Ms. Wilma Omas-as",
  ],
};

export const symbols = {
  heading: "Symbols of Our Union",
  eyebrow: "Traditions We Carry",
  intro:
    "Each one carried down the aisle by someone we love, holding a meaning of its own in the story of our marriage.",
  items: [
    {
      icon: "BookOpen",
      title: "The Bible",
      meaning:
        "The foundation of our union — a reminder that God's word will guide every step of our marriage.",
    },
    {
      icon: "Gem",
      title: "The Rings",
      meaning:
        "Unbroken circles with no beginning and no end, a promise of a love that never runs out.",
    },
    {
      icon: "Coins",
      title: "The Coins",
      meaning:
        "Entrusted between us as the Arras, a pledge to share all we have and all we will build together.",
    },
    {
      icon: "Feather",
      title: "The Veil",
      meaning:
        "Laid over us both, clothing two lives as one and calling for God's protection over our new family.",
    },
    {
      icon: "Infinity",
      title: "The Cord",
      meaning:
        "Draped around us in the shape of infinity, binding our vows as one that cannot be undone.",
    },
    {
      icon: "Flame",
      title: "The Candle",
      meaning:
        "Two flames lit from one source, a single light we will carry together into every year ahead.",
    },
  ],
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "invitation", label: "Invitation" },
  { id: "story", label: "Our Story" },
  { id: "details", label: "Details" },
  { id: "entourage", label: "Entourage" },
  { id: "dress-code", label: "Dress Code" },
  { id: "gifts", label: "Gifts" },
];
