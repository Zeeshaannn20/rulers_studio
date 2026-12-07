// Service landing pages (/services/[slug]). Each one targets the searches a buyer types for that
// service. No prices on these pages: pricing is shared after an enquiry.

export type ServicePage = {
  slug: string;
  name: string; // short name for links and cards
  h1: string;
  title: string; // <title>, about 60 characters
  description: string; // meta description, about 155 characters
  intro: string[];
  includes: string[];
  goodFor: string[];
  films: string[]; // project slugs shown on the page
  timeline?: string; // shown under the intro; only claims the site already makes on the home page
  needs: string[]; // "What we need from you"
  faqs: { q: string; a: string }[];
};

export const PROCESS_STEPS: { title: string; body: string }[] = [
  { title: "Brief and script", body: "You tell us about the brand, the product and where the film will run. Our writers turn it into a script and a shot plan." },
  { title: "Visual direction", body: "Our AI director sits with the writer and plans every shot: framing, lens, light and camera movement, exactly like a real production." },
  { title: "Virtual set", body: "We build the characters, locations and props as reference sheets, so faces, outfits and products stay the same from shot to shot." },
  { title: "Shot creation", body: "Our AI artists generate each shot from the director's notes. Every shot is reviewed and redone until it does not look like AI." },
  { title: "Edit and sound", body: "The editor cuts the film, then we add music, sound effects and voice. You get the final film in every format you need." },
];

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "ai-ad-films",
    name: "AI Ad Films",
    h1: "AI ad film production",
    title: "AI Ad Film Production and AI Commercials",
    description: "AI ad film makers for brands worldwide: cinematic AI commercials written, directed and finished like real productions, without a physical shoot.",
    intro: [
      "An AI ad film (also called an AI generated ad or AI commercial) is a brand commercial made with generative AI instead of cameras, sets and crew. The story, characters and locations are real creative work; only the shoot is replaced.",
      "At Rulers Studio, our AI ad film makers (writers, an AI director and AI artists) plan every shot the way a production house would. The result plays like a real commercial, and it is delivered in days instead of the weeks a traditional shoot needs.",
    ],
    timeline: "Brief to final film in 7 days.",
    includes: [
      "Concept and script, written for your brand and platform",
      "Characters, locations and props designed and kept consistent",
      "Directed shots with real camera language: framing, lenses, light and movement",
      "Edit, music, sound effects and voice over",
      "Cut downs and versions for TV, YouTube, Instagram and Meta ads",
    ],
    goodFor: ["Brand campaigns and launches", "Festive and seasonal ads", "Humour led ads with a story and a punchline", "Stories that would need many locations or a big cast", "Brands that want to test several creative ideas before spending on media"],
    films: ["neel-kamal", "swish", "amul", "automotive-film"],
    needs: [
      "A short brief: the product, who it is for and where the ad will run",
      "Your logo, brand colours and any brand guidelines",
      "Product photos, if the product appears on screen",
      "Two or three ads you like, and what you like about them",
      "Any lines, offers or disclaimers that must appear",
    ],
    faqs: [
      { q: "What is an AI ad film?", a: "A brand commercial made with generative AI instead of a physical shoot. The script, direction, edit and sound are done by people; AI replaces the cameras, sets and crew." },
      { q: "Will my AI ad film look like AI?", a: "It should not. Every shot is directed, reviewed and redone until faces, light and movement look real, and the film is finished with professional editing and sound design." },
      { q: "How long does an AI ad film take?", a: "Most films are delivered in days, not weeks, because there is no location, crew or reshoot to plan. We confirm the exact timeline with your quote." },
      { q: "How much does an AI ad film cost?", a: "It depends on the length, the number of shots and characters, and how many versions you need. Send your brief and we will reply with a clear quote." },
      { q: "Can you use our real product, logo and brand colours?", a: "Yes. We work from your product photos, logo and brand guidelines so the film matches your brand exactly." },
      { q: "Can you make funny ads?", a: "Yes. Many of our scripts are comedy: a relatable situation, a twist and a punchline that lands on the product. Our writers plan the timing and the director stages every beat, like the Swish film on our projects page." },
      { q: "Can you put a celebrity or a real person in an AI ad?", a: "Only with that person's written consent and the rights to use their likeness. Without it, we write original characters for your ad instead." },
      { q: "Which AI video models do you use?", a: "We work in Higgsfield with video models such as Seedance and Kling, and image models such as Nano Banana, plus ElevenLabs for voice and Suno for music. We pick the model shot by shot, because each one is better at different things, and the tools change fast. What stays the same is the script, the direction and the review of every shot." },
      { q: "Can we use the film commercially, and who owns it?", a: "Yes. The final film is made for your brand, and it is yours to use in ads and on any platform, as set out in your agreement with us." },
      { q: "Do you make the music and sound for the ad?", a: "Yes. Every film is finished with music, sound effects and voice over. We can make an original track for your ad instead of using a stock one." },
      { q: "What lengths and formats do you deliver?", a: "The lengths and aspect ratios you need, such as 16:9 for YouTube and TV and 9:16 for Reels, plus shorter cut downs of the main film." },
      { q: "How many revisions are included?", a: "Two rounds of revisions are included in every quote." },
    ],
  },
  {
    slug: "ai-product-videos",
    name: "AI Product Videos",
    h1: "AI product videos",
    title: "AI Product Video Production",
    description: "AI product videos made from your product photos: launch films, macro close ups and packshots for ads, websites and marketplaces. No studio shoot needed.",
    intro: [
      "Your product as the hero. We turn product photos into cinematic product films: macro details, splashes, light sweeps and hero packshots that would normally need a studio, a motion control rig and days of setup.",
      "Because there is no physical shoot, you can get several looks, backgrounds and formats of the same product quickly, which is ideal for ads that need constant fresh creative.",
    ],
    timeline: "Brief to final film in 7 days.",
    includes: [
      "Hero product film built from your product photos",
      "Macro close ups, liquids, light and texture shots",
      "Packshots and end cards with your logo",
      "Versions for Instagram, Meta ads, YouTube, websites and marketplaces",
      "Music and sound design",
    ],
    goodFor: ["Product launches", "Ecommerce and marketplace listings", "Performance ads that need many variations", "Products that are hard or expensive to shoot"],
    films: ["monster", "rolex", "amul"],
    needs: [
      "Clear product photos from several angles, including close ups of labels",
      "Your logo and brand guidelines",
      "Where the video will run and the formats you need",
      "Any claims or on screen text that must appear",
    ],
    faqs: [
      { q: "What do you need from us to make a product video?", a: "Clear photos of the product from several angles, your logo and any brand guidelines. No sample shipment or studio shoot is needed." },
      { q: "Will the product look exactly like ours?", a: "We build the product from your photos and check every shot against them, so labels, shapes and colours stay accurate." },
      { q: "Can we get vertical and horizontal versions?", a: "Yes. We deliver the formats you need, such as 9:16 for Reels and 16:9 for YouTube and websites." },
      { q: "How fast can you deliver?", a: "Product videos are usually delivered in days. We confirm the timeline with your quote." },
      { q: "Can you make several versions of the same product video?", a: "Yes. Because there is no physical shoot, we can make the same product video in several looks, backgrounds, lengths and formats for testing." },
      { q: "How many revisions are included?", a: "Two rounds of revisions are included in every quote." },
    ],
  },
  {
    slug: "ai-brand-stories",
    name: "AI Brand Stories",
    h1: "AI brand films and brand stories",
    title: "AI Brand Films and Brand Story Videos",
    description: "AI brand films about why your brand exists: founder stories, origin stories and emotional campaign films, written and directed without a physical shoot.",
    intro: [
      "A brand story film is about the feeling behind the product: why the brand exists, who it is for, and the moments it is part of. These are the films people remember and share.",
      "With AI, stories that would need many locations, decades of time or a large cast become possible on a brand's budget. We write and direct them like short films, with real characters and real emotion.",
    ],
    timeline: "Brief to final film in 7 days.",
    includes: [
      "Story development and script",
      "Consistent characters across many scenes and locations",
      "Directed scenes with cinematic lighting and camera work",
      "Original music, voice over and sound design",
      "Long version plus short cut downs for social media",
    ],
    goodFor: ["Founder and origin stories", "Brand anniversaries and milestones", "Emotional festive campaigns", "Purpose and culture films"],
    films: ["neel-kamal", "swish", "automotive-film"],
    needs: [
      "The story: how the brand started, who it is for and what it believes",
      "Founder notes, or time for a short call so we can hear the story from you",
      "Your logo, colours and photos of real products or places",
      "Where the film will run and how long it should be",
    ],
    faqs: [
      { q: "What is a brand story film?", a: "A film about why your brand exists and what it means to people, rather than a list of product features. It builds trust and recall." },
      { q: "Can you tell our real founder story?", a: "Yes. We interview you or work from your notes, then write and direct the story. Real people can be represented with your consent." },
      { q: "How long are brand story films?", a: "Usually 30 seconds to 2 minutes, with shorter cut downs for social media. We recommend a length based on where it will run." },
      { q: "Can the film be in Hindi or other languages?", a: "Yes. We can write, voice and subtitle the film in the languages your audience speaks." },
      { q: "Do you make AI short films as well as brand films?", a: "Yes. We also make AI short films and micro dramas, written and directed with the same process: script, virtual set, directed shots, edit and sound." },
      { q: "How many revisions are included?", a: "Two rounds of revisions are included in every quote." },
    ],
  },
  {
    slug: "ugc-ads",
    name: "UGC Ads",
    h1: "AI UGC ads and creator style videos",
    title: "AI UGC Ads and Creator Style Videos",
    description: "AI UGC ads and creator style vertical videos that feel native to Instagram Reels and Meta ads. Many variations for testing, without hiring a creator for each.",
    intro: [
      "UGC style ads look like content a real person posted, which is why they often outperform polished commercials on Instagram and Meta. The hard part is making enough of them to test.",
      "We make creator style and fashion videos with AI, so you can test many hooks, faces, outfits and settings without booking a creator, a location and a crew for every version.",
    ],
    timeline: "Brief to final film in 7 days.",
    includes: [
      "Hooks and scripts written for Reels and Meta ads",
      "AI creators, models and presenters kept consistent across videos",
      "Vertical 9:16 videos with captions",
      "Several variations of hooks, faces and settings for testing",
      "Fashion and lookbook style films for apparel brands",
    ],
    goodFor: ["Meta and Instagram performance ads", "Fashion and apparel brands", "D2C brands that need constant fresh creative", "Testing many angles before scaling spend"],
    films: ["snitch", "overlays", "bonkers-corner"],
    needs: [
      "The product and the offer you want to push",
      "Who the buyer is and what usually stops them from buying",
      "Product photos, and real customer reviews if you can share them",
      "The hooks or angles you want to test",
    ],
    faqs: [
      { q: "What is an AI UGC ad?", a: "A short, creator style video made with AI that looks like a real person filmed it on their phone. It is built for Reels and Meta ads." },
      { q: "Why use AI for UGC ads?", a: "You can make many variations of hooks, faces and settings quickly, which makes testing ads much faster and cheaper than booking creators for every version." },
      { q: "Can you show our real clothes or products?", a: "Yes. We work from your product photos so the outfits and products in the video match what you sell." },
      { q: "Do you deliver captions and different lengths?", a: "Yes. Videos come in vertical format with captions, in the lengths your ads need." },
      { q: "Which platforms are these videos made for?", a: "Instagram Reels and Meta ads first: vertical 9:16 with captions. The same videos also work on YouTube Shorts and other vertical feeds." },
      { q: "How many variations can you make?", a: "As many as your test plan needs. We agree the number of hooks, faces and settings with you before production starts." },
    ],
  },
  {
    slug: "ai-micro-dramas",
    name: "AI Micro Dramas",
    h1: "AI micro drama production",
    title: "AI Micro Drama Production",
    description: "AI micro dramas: vertical, episodic series with a recurring cast and cliffhangers, written, directed and produced end to end with generative AI.",
    intro: [
      "Micro dramas are short vertical series made for phones: quick episodes, a small recurring cast, and a cliffhanger at the end of every episode so viewers keep watching.",
      "Shooting a series means booking the same actors and locations again and again. With AI we build the cast and the world once and keep them consistent across every episode. We have already delivered more than 200 minutes of micro drama episodes.",
    ],
    includes: [
      "Series concept, story arc and episode scripts",
      "Dialogue in Hindi, Hinglish or English",
      "A recurring cast built as reference sheets, so faces and costumes stay the same in every episode",
      "Vertical 9:16 episodes with a hook at the start and a cliffhanger at the end",
      "Voices, music and sound design for every episode",
    ],
    goodFor: ["Micro drama and short video apps", "Brands that want a branded series instead of one ad", "Creators building a story led channel", "Pilots to test a story before a bigger production"],
    films: [],
    needs: [
      "Your idea or genre, or a brief so we can develop one",
      "The platform and the episode length you are aiming for",
      "How many episodes you want for the pilot or the season",
      "The language: Hindi, Hinglish or English",
    ],
    faqs: [
      { q: "What is a micro drama?", a: "A short vertical series made for phones, with quick episodes, a small recurring cast and a cliffhanger at the end of each episode." },
      { q: "How do you keep the same characters across episodes?", a: "We design every character, location and prop as a reference sheet before production, and every shot is checked against those sheets." },
      { q: "Which languages can you make micro dramas in?", a: "Hindi, Hinglish and English, written and voiced for your audience." },
      { q: "How many episodes can you produce?", a: "From a short pilot to a full season. We plan the number of episodes and the delivery schedule with you before production starts." },
      { q: "Can you write the story for us?", a: "Yes. We develop the series concept, the story arc and the episode scripts, or we work from your idea." },
      { q: "How long is each episode?", a: "It depends on the platform. We agree the episode length with you before writing starts." },
    ],
  },
];

// Industries on /services. Each one links only to films already on the site, so every claim can be checked.
export const INDUSTRIES: { name: string; body: string; films: string[] }[] = [
  { name: "Fashion and apparel", body: "Lookbook films, jacket and streetwear ads, and creator style reels built from your real garments, with the fit and fabric shown up close.", films: ["snitch", "overlays", "bonkers-corner"] },
  { name: "Food and beverage", body: "Pours, splashes, macro packshots and story led ads for food, drink and delivery brands.", films: ["amul", "monster", "swish"] },
  { name: "Luxury and watches", body: "Slow, detail led product films where every reflection, dial and edge has to look exactly right.", films: ["rolex"] },
  { name: "Automotive", body: "Car films with chase shots, aerials and coastal roads, without closing a road or booking a drone crew.", films: ["automotive-film"] },
  { name: "Home and furniture", body: "Films that place your product inside the everyday moments where people actually use it.", films: ["neel-kamal"] },
];

export const getServicePage = (slug: string) => SERVICE_PAGES.find((s) => s.slug === slug);
