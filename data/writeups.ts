// Case study text for each film page. Written from the films themselves (what is on screen) and the
// facts in data/projects.ts. Films marked as concepts were not commissioned by the brand shown.
// Keep every line true: if a detail is not visible in the film or confirmed by the team, leave it out.

export type Writeup = {
  summary: string; // used as the page's meta description (keep under about 155 characters)
  idea: string[];
  onScreen: string[];
};

export const WRITEUPS: Record<string, Writeup> = {
  "neel-kamal": {
    summary: "Nilkamal AI ad film: one plastic chair through weddings, rallies, waiting rooms and street cricket. \"Poora India isi pe baitha hai.\"",
    idea: [
      "Almost every Indian has sat on a moulded plastic chair: at a wedding, in a hospital corridor, at a rally, at a tea stall. The film turns that everyday object into the hero and lets the moments do the talking, ending on the line \"Poora India isi pe baitha hai\" (all of India sits on this).",
    ],
    onScreen: [
      "It opens on a single white chair in an empty courtyard, against a weathered wall and a green metal gate. From there the same kind of chair carries us through India: a woman in a saree taking her seat at a wedding lined with marigold garlands, a tired man asleep in a waiting corridor, a politician in white at a crowded rally with photographers around him, a young man on his phone at a stall in the rain, an elderly woman in white at a prayer meeting in front of a garlanded portrait, and children using the chair as wickets in a street cricket match.",
      "The film closes at night, with the chair alone in the warm light of a street lamp, the Nilkamal logo above it and the tagline below. The grade stays warm and natural throughout, so every scene feels lived in rather than staged.",
    ],
  },
  amul: {
    summary: "Amul Gold AI ad film: an animated Amul girl, tired at night, gets her energy back with a glass of Amul Gold milk.",
    idea: [
      "A short, playful product film for Amul Gold milk told through the Amul girl as a 3D animated character. The story is simple: low energy, one glass of milk, full energy, which keeps the product at the centre of every beat.",
    ],
    onScreen: [
      "In a dim kitchen at night, the Amul girl, with her blue bob, polka dot dress and bow, droops against the counter. A carton of Amul Gold appears beside her, milk pours into a glass in close up, and her eyes widen. She drinks it in one go, sparks burst around her, and she comes back wearing a chef's hat, grinning and flexing next to the carton.",
      "The film ends on a packshot: the Amul Gold carton with a milk splash and the illustrated Amul girl beside it. Soft rim lighting, expressive animation and clean product shots keep it feeling like a premium animated commercial.",
    ],
  },
  swish: {
    summary: "Swish AI ad film: two hostel roommates on a rainy night, one hungry, one quick on the app. Swish delivers in 10 minutes.",
    idea: [
      "A relatable hostel story for a 10 minute food delivery brand. Instead of listing features, the film shows the exact moment the product is for: late night, rain outside, hungry and too lazy to move.",
    ],
    onScreen: [
      "Rain runs down a window beside a desk lamp. Inside a small hostel room, one roommate sprawls across his bed, starving and dramatic about it, while the other scrolls on his phone and quietly places an order. Moments later there is a knock: a delivery rider in a green Swish uniform hands over a Swish bag in the corridor.",
      "Iced coffee and food boxes come out on the desk, an end card reads \"swish, Delivers in 10 minutes\", and the two friends sit down to eat together. It runs about 70 seconds, long enough for real comic timing, with natural interiors and moody night light that make it feel like a live action shoot.",
    ],
  },
  monster: {
    summary: "Monster Energy AI product film (concept): macro can shots, glowing claw marks, a splash crown and lightning in a dark wet alley.",
    idea: [
      "A concept product film built entirely around the can. The goal was the kind of high energy hero shot energy drink brands use in launches: dark, wet, glowing and fast, with no actors needed.",
    ],
    onScreen: [
      "The film starts in extreme macro: condensation beading on the black can and the neon green claw marks lighting up along its curve. The ring pull opens in close up, then the can lands in a dark, misty back alley as green liquid rises around it in a splash crown.",
      "Lightning cracks through a glass, the claw logo fills the frame, and the film ends on the can standing alone on a dark floor with a green glow at its base. Every shot is about texture and light, the details that make a product film feel expensive.",
    ],
  },
  overlays: {
    summary: "Overlays streetwear AI fashion film (concept): an eagle print hoodie in concrete car parks and steel stairways, shot like a lookbook.",
    idea: [
      "A vertical streetwear film made as a showcase, styled like a digital lookbook. On screen notes name each piece, so the film works as both a mood piece and a product catalogue.",
    ],
    onScreen: [
      "The model wears a black fleece hoodie with an eagle print, black wide leg pants and chunky white shoes. The film cuts between a concrete car park, a steel stair tower and a caged walkway, using fisheye lenses, motion blur and fast push ins, while camcorder style text lists the look: hoodie, pants, print and fit.",
      "Close ups on the face and the print alternate with full length walking shots, and the film ends on the Overlays wordmark. It was made with Higgsfield's tools as a showcase of what an AI fashion shoot can look like.",
    ],
  },
  rolex: {
    summary: "Rolex Oyster Perpetual AI product film (concept): the watch assembles itself on white, then stands on still water under open sky.",
    idea: [
      "A concept luxury product film for a watch with a bold multicolour dial. The structure is classic for high end products: first show how it is made, then show it in a world of its own.",
    ],
    onScreen: [
      "On a clean white set, the parts come together one by one: the polished ring, the colourful dial, the crystal and the bracelet links, until the finished watch stands upright. The scene then changes to calm water under a soft blue sky, where the watch rests on the surface with light flares around it.",
      "Close ups move across the case, the crown and the dial, followed by a shot on the wrist and a final pair of watches standing in the water. It is a vertical film made for social feeds, where crisp detail and slow, controlled camera moves matter most.",
    ],
  },
  snitch: {
    summary: "Snitch AI fashion film (concept): a woven black jacket on three models in a clean studio, styled as a fast, editorial vertical ad.",
    idea: [
      "A concept fashion ad for a Snitch jacket, made in the fast cut, studio editorial style the brand's own ads use. The product is the woven black jacket, so every shot is built to show its fit, texture and attitude.",
    ],
    onScreen: [
      "It opens on a silhouette against a white backdrop, then cuts to a thumb running across the woven fabric in close up. Three models wear the jacket with a white tank top, jeans or black trousers, and silver jewellery, against white and warm beige backdrops: popping the collar, sliding on sunglasses, walking toward the camera, turning in profile.",
      "The film ends on the SNITCH wordmark on black. Quick cuts, natural studio light and confident styling make it feel like a real fashion shoot made for Instagram.",
    ],
  },
  "bonkers-corner": {
    summary: "Bonkers Corner AI fashion film (concept): a checked overshirt, sunglasses and white sneakers on a sunlit old European street.",
    idea: [
      "A concept menswear film that sells a full look rather than a single product, built around one character and one easy, sunlit afternoon.",
    ],
    onScreen: [
      "A young man in a checked overshirt, black tee and white trousers walks through an arched passage covered in graffiti and out onto a cobbled street lined with cafe umbrellas and a cream scooter. The camera stays close on his face, then he slides on his sunglasses.",
      "It ends low on the ground: his white sneaker on the cobbles as he kicks the scooter stand, followed by the B logo on black. Golden light, shallow depth of field and steady handheld moves give it the feel of a real location shoot.",
    ],
  },
  "automotive-film": {
    summary: "Automotive AI film (concept): two hypercars, one yellow and black, one red, racing along a coastal mountain road at golden hour.",
    idea: [
      "A concept car film made to show that a full scale automotive shoot, with chase cars, drones and closed roads, can be made without any of them.",
    ],
    onScreen: [
      "It opens on misty sea cliffs from above, then drops to the road: a yellow and black hypercar and a red hypercar racing along a coastal mountain road at golden hour. The film cuts between the driver in the cockpit, low wheel shots, a run through a tunnel, a chase seen from behind the wheel and the two cars side by side.",
      "It ends wide, with the red car on the cliff road and a final aerial over the sea. The wide cinema frame, warm light and fast cutting are what you would expect from a big budget car commercial.",
    ],
  },
};

// Running time in seconds, measured from the video files.
export const LENGTH: Record<string, number> = { "neel-kamal": 30, amul: 17, swish: 71, monster: 15, overlays: 13, rolex: 15, snitch: 25, "bonkers-corner": 24, "automotive-film": 27 };

// The studio's process, the same for every film (as described by the team).
export const PROCESS_TEXT = [
  "Like every Rulers Studio film, it started as a written script. Our AI director then planned each shot with the writer, and we built the characters, locations and props as reference sheets on a virtual set so they stay consistent from shot to shot. Our AI artists generated the shots from the director's camera notes, every shot was reviewed until it no longer looked like AI, and the film was finished with editing, music and full sound design.",
];
