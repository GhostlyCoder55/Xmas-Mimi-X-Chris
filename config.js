
export const SITE_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. Names & Greetings
  // --------------------------------------------------------------------------
  recipientName: "Mimi",
  senderName: "Chris",
  year: "Christmas 2026",

  opening: {
    eyebrow: "December 25th, 2026 • Handcrafted for You",
    headline: "Merry Christmas, Amanda ❤️",
    subtitle: "A little something made just for you...",
    buttonLabel: "Open Your Christmas Surprise",
  },

  finale: {
    eyebrow: "Until next Christmas, and every one after",
    headline: "Merry Christmas, Mimi ❤️",
    closing: "With love, Chris.",
    replayLabel: "Relive the surprise",
  },

  // --------------------------------------------------------------------------
  // 2. Pixel-Art Characters (Mimi & Chris)
  // --------------------------------------------------------------------------
  // Default mode "couple" uses your 4-frame combined Mimi & Chris pixel-art
  // sprite frames (already preloaded from your uploaded sprite sheet!).
  //
  // If you ever want separate sprites for Mimi and Chris instead, set:
  //   mode: "separate"
  // and provide their individual frame paths under `mimi` and `chris`.
  characters: {
    mode: "couple", // "couple" | "separate"
    alt: "Pixel-art Mimi and Chris wearing Santa hats together by the fireplace",

    // Combined couple frames (currently using your uploaded pixel-art sprite!)
    coupleFrames: {
      smile: "assets/characters/frame-smile.png",
      blink: "assets/characters/frame-blink.png",
      wink: "assets/characters/frame-wink.png",
      glance: "assets/characters/frame-glance.png",
    },

    // Natural idle animation timeline (frame key + duration in ms)
    idleSequence: [
      { frame: "smile", duration: 2200 },
      { frame: "blink", duration: 190 },
      { frame: "smile", duration: 1500 },
      { frame: "glance", duration: 1700 },
      { frame: "blink", duration: 180 },
      { frame: "wink", duration: 1450 },
      { frame: "smile", duration: 1800 },
    ],

    // Optional separate character sprites (used only when mode === "separate")
    mimi: {
      name: "Mimi",
      frames: ["assets/characters/frame-smile.png"],
      frameDurationMs: 600,
    },
    chris: {
      name: "Chris",
      frames: ["assets/characters/frame-smile.png"],
      frameDurationMs: 600,
    },

    // Playful little notes shown when Mimi taps on the characters
    tapMessages: [
      "Merry Christmas, Mimi! ❤️",
      "You're my favorite gift ✨",
      "Cozy by the fire with you 🎄",
      "Sending you the biggest hug ❤️",
    ],
  },

  // --------------------------------------------------------------------------
  // 3. Interactive Christmas Presents (in the living room scene)
  // --------------------------------------------------------------------------
  // Tapping each wrapped gift under the fireplace reveals a little message.
  presents: [
    {
      id: "gift-1",
      label: "Burgundy gift with gold ribbon",
      tag: "For Mimi",
      style: "burgundy",
      title: "Gift #1 — A Christmas Blessing",
      message:
        "“May the Lord bless you and protect you. May the Lord smile on you and be gracious to you.”  Numbers 6:24–25",
    },
    {
      id: "gift-2",
      label: "Forest green gift with cream ribbon",
      tag: "Open me",
      style: "forest",
      title: "Gift 2 – Favourite Moment",
      message:
        "Those deep, meaningful conversations we shared on our first date at OEB Breakfast Co. I could've sat there talking with you for hours.",
    },
    {
      id: "gift-3",
      label: "Candy-cane striped gift",
      tag: "Coupon",
      style: "candy",
      type: "coupon",
      frontTitle: "ONE MIMI'S WISH IS CHRIS'S COMMAND",
      frontHint: "Tap to flip",
      backMessage:
        "Show me this coupon and I'll automatically say YES. No questions, no negotiations, no complaints. You get your way.",
      backNote: "Redeemable once",
    },
  ],

  // --------------------------------------------------------------------------
  // 4. Background Music — Christmas Soundtrack
  // --------------------------------------------------------------------------
  music: {
    title: "All I Want for Christmas Is You",
    artist: "DJ Chris x Mimi",
    src: "assets/audio/all-i-want-for-christmas-is-you.mp3",
    defaultVolume: 1.0,
    loop: true,
  },

  // --------------------------------------------------------------------------
  // 5. Personal Christmas Letter
  // --------------------------------------------------------------------------
  letter: {
    title: "A Little Christmas Note For You ❤️",
    dateLabel: "December 25th, 2026",
    salutation: "Dear Amanda,",
    paragraphs: [
      "Merry Christmas, my love.",
      "I don't think there's ever a dull moment with you. From Zuzzi, the talented artist, Big Papa who always wants to take charge, Amanda, the loving and caring woman, to my Mimi, who knows exactly how to keep me on my toes. I love every side of you.",
      "You're beautiful, funny, talented, and I genuinely admire your passion for music, your creativity, your gorgeous smile, and how much you care about your family and the people you love.",
      "I'm happy I get to experience all these sides of you. I look forward to making more beautiful memories, stealing more kisses, sharing plenty of cuddles, and giving you all the affection you can handle.",
      "Merry Christmas, baby. Keep being the beautiful woman you are. I'm lucky to call you mine.",
    ],
    signoff: "Forever yours,",
    signature: "Chris ❤️",
  },
};
