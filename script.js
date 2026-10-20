"use strict";

/* PromptPantry library data.
   Each prompt is copy-ready: replace the [BRACKETED] variables, paste, run. */
const PROMPTS = [
  /* ---------------- AI ART (7) ---------------- */
  {
    title: "Cinematic Character Portrait",
    category: "AI Art",
    prompt: "Photorealistic portrait of a [AGE AND DESCRIPTION, e.g. 40-year-old lighthouse keeper with a gray beard], wearing [CLOTHING], lit by [LIGHTING, e.g. warm window light at golden hour], shallow depth of field, 85mm lens look, detailed skin texture, weathered expression showing [EMOTION], background of [SETTING] softly blurred, cinematic color grade, ultra detailed"
  },
  {
    title: "Sticker-Ready Flat Illustration",
    category: "AI Art",
    prompt: "Flat vector-style illustration of a [SUBJECT, e.g. grumpy orange cat wearing a tiny witch hat], thick dark outlines, bold simple shapes, limited palette of [3-4 COLORS], cute but slightly sarcastic expression, centered composition with generous margin on all sides, plain solid [BACKGROUND COLOR] background, no text, no shadows, sticker design, print-ready"
  },
  {
    title: "Isometric Mini World",
    category: "AI Art",
    prompt: "Isometric diorama of a [SCENE, e.g. cozy ramen shop at night], cutaway view floating on a soft studio background, tiny detailed props including [PROP 1] and [PROP 2], warm interior lighting against cool exterior tones, soft shadows, high detail miniature style, no people, no text"
  },
  {
    title: "Clean Product Mockup Shot",
    category: "AI Art",
    prompt: "Professional product photo of [PRODUCT] on a [SURFACE, e.g. brushed concrete counter], styled with [2-3 PROPS] placed to the side, soft diffused daylight from the left, subtle shadow, [BRAND MOOD, e.g. minimalist scandi] aesthetic, lots of negative space above the product for headline text, advertising quality, no hands, no text"
  },
  {
    title: "Fantasy Map for a Story World",
    category: "AI Art",
    prompt: "Hand-drawn fantasy map of [REGION NAME], a land of [TERRAIN FEATURES, e.g. volcanic highlands, a flooded delta and pine forests], parchment texture, ink and watercolor style, labeled regions left blank for custom text, compass rose in the corner, dotted trade routes between [NUMBER] settlements, aged edges, top-down cartography illustration"
  },
  {
    title: "Seamless Repeat Pattern",
    category: "AI Art",
    prompt: "Seamless repeating pattern of [MOTIFS, e.g. tiny mushrooms, snails and ferns], flat illustration style, [COLOR PALETTE] on a [BACKGROUND COLOR] background, evenly spaced motifs at two scales, no text, no gradients, edges tile perfectly in all directions, surface design for fabric and wrapping paper"
  },
  {
    title: "Mascot Logo Concept Sheet",
    category: "AI Art",
    prompt: "Mascot logo concept for a [TYPE OF BUSINESS] called [BUSINESS NAME]: a friendly [ANIMAL OR CHARACTER] with [DISTINCTIVE FEATURE, e.g. lightning-bolt tail], flat vector logo style, strong silhouette that reads at small sizes, [2-3 BRAND COLORS], shown in three poses — front, side and waving — on a plain white background, no text, no mockups"
  },

  /* ---------------- WRITING (7) ---------------- */
  {
    title: "Blog Post: Outline to Draft",
    category: "Writing",
    prompt: "Act as an experienced blog writer. Topic: [TOPIC]. Audience: [AUDIENCE AND THEIR SKILL LEVEL]. First give me a headline plus a section outline (H2s and one-line notes). Then write the full post in a [TONE, e.g. friendly expert] tone, about [WORD COUNT] words, with a concrete example in each section, a short FAQ at the end, and a closing call to action to [CTA]. Avoid fluff intros and generic filler — every paragraph must teach something specific."
  },
  {
    title: "Story Opening That Hooks",
    category: "Writing",
    prompt: "Write the opening 250 words of a [GENRE] story about [PROTAGONIST + SITUATION]. Start mid-action with a specific, surprising detail — no weather descriptions or waking up. Establish voice, one unanswered question, and a hint of the central conflict. End the excerpt on a line that makes the reader need the next paragraph. Protagonist voice should feel [VOICE QUALITY, e.g. dry, wry, exhausted]."
  },
  {
    title: "Rewrite: Clearer and Sharper",
    category: "Writing",
    prompt: "Rewrite the text below so a busy [AUDIENCE] understands it in one read. Keep every fact and the author’s meaning, but: cut filler, replace jargon with plain words, break long sentences, and lead with the most important point. Target tone: [TONE]. Keep it under [WORD COUNT] words. After the rewrite, list the 3 biggest changes you made and why.\n\nText:\n[PASTE YOUR TEXT]"
  },
  {
    title: "Newsletter Issue From Bullet Points",
    category: "Writing",
    prompt: "Turn these rough notes into a complete email newsletter issue for [AUDIENCE]. Structure: a subject line plus 3 alternatives, a 2-sentence personal opener, each note expanded into a short scannable section with its own mini-headline, one practical takeaway per section, and a closing question that invites replies. Tone: [TONE]. Length: under [WORD COUNT] words.\n\nMy notes:\n[PASTE BULLET POINTS]"
  },
  {
    title: "Book Blurb That Sells the Click",
    category: "Writing",
    prompt: "Write a back-cover blurb for my [GENRE] novel. Hero: [PROTAGONIST IN ONE LINE]. Stakes: [WHAT THEY LOSE IF THEY FAIL]. Twist to hint at but not reveal: [TWIST]. Comparable titles: [COMP 1] and [COMP 2]. Structure: 1 hook sentence, 2 short paragraphs raising tension, 1 closing line with the impossible choice. Under 180 words, present tense, no spoilers past the midpoint."
  },
  {
    title: "Sharpen Flat Dialogue",
    category: "Writing",
    prompt: "Rewrite this dialogue scene so each character sounds distinct and the subtext crackles. Character A wants [GOAL] but is hiding [SECRET]; Character B suspects it. Give A short, deflecting lines and B calm, precise ones. Cut any line that only delivers information the reader already knows, add two beats of action or silence, and end on the line that changes the power balance.\n\nScene:\n[PASTE YOUR SCENE]"
  },
  {
    title: "SEO Article Brief in One Shot",
    category: "Writing",
    prompt: "Create a complete SEO content brief for the keyword “[TARGET KEYWORD]”. Audience: [AUDIENCE]. Include: search intent in one sentence, a title tag (under 60 characters) and meta description (under 155), the H2/H3 outline ordered by what a searcher needs first, 6 questions the article must answer, 3 internal-link suggestions described by topic, and the single fact or example that would make this article better than the current top results."
  },

  /* ---------------- CODING (7) ---------------- */
  {
    title: "Explain This Code Like I'm Junior",
    category: "Coding",
    prompt: "Explain the code below like you’re mentoring a junior developer. Structure: (1) what it does in one sentence, (2) a walkthrough of the key sections in order, (3) any library or pattern choices and why they were probably made, (4) the parts most likely to confuse a beginner, explained with a small analogy, (5) two questions to test my understanding. Language: [LANGUAGE].\n\nCode:\n[PASTE YOUR CODE]"
  },
  {
    title: "Debug With Root Cause, Not Guesses",
    category: "Coding",
    prompt: "Act as a senior debugger. I’ll give you an error and the relevant code. First restate what the error actually means in plain terms, then list the 3 most likely root causes ranked by probability, and for each one give me a single quick test to confirm or rule it out. Do not rewrite my code until we’ve identified the cause. Then provide the minimal fix and explain how to prevent this class of bug.\n\nError: [PASTE ERROR / STACK TRACE]\nCode: [PASTE RELEVANT CODE]\nEnvironment: [LANGUAGE, FRAMEWORK, VERSIONS]"
  },
  {
    title: "Generate Real Unit Tests",
    category: "Coding",
    prompt: "Write a thorough unit test suite for the function below using [TEST FRAMEWORK, e.g. pytest / Jest / JUnit]. Cover: the happy path, empty and null inputs, boundary values, invalid types, and at least two failure modes of any external dependency (mock it — no real network or database). Name tests descriptively (should_[behavior]_when_[condition]), keep them independent, and add a comment above any test that exposes a possible bug in the original code.\n\nFunction:\n[PASTE YOUR FUNCTION]"
  },
  {
    title: "Code Review That Teaches",
    category: "Coding",
    prompt: "Review this [LANGUAGE] code like a kind but exacting senior engineer. Organize findings by severity: bugs and correctness risks first, then security issues, then performance, then readability. For every finding: quote the line, explain the risk in one sentence, and show the corrected snippet. End with the 3 highest-value improvements if I only have an hour. Don’t comment on formatting a linter would catch.\n\nCode:\n[PASTE YOUR CODE]"
  },
  {
    title: "Refactor Without Changing Behavior",
    category: "Coding",
    prompt: "Refactor the code below for readability only — identical behavior, identical inputs and outputs, no new dependencies. Goals: extract long blocks into well-named functions, remove duplication, replace magic numbers with named constants, and simplify nested conditionals. Show the full refactored code, then a short changelog mapping each change to the original lines, and flag anything you deliberately left alone because changing it could alter behavior.\n\nCode:\n[PASTE YOUR CODE]"
  },
  {
    title: "Database Schema From Plain English",
    category: "Coding",
    prompt: "Design a database schema for [APP DESCRIPTION, e.g. a booking app for dog groomers]. Database: [PostgreSQL / MySQL / SQLite]. Deliver: (1) the tables with columns, types and which are nullable, (2) primary and foreign keys plus the relationships in words, (3) indexes you’d add and the query each one serves, (4) the CREATE TABLE SQL, (5) two design trade-offs you made and what would make you revisit them. Plan for about [EXPECTED SCALE, e.g. 10k users] — no premature sharding."
  },
  {
    title: "Regex Built and Explained",
    category: "Coding",
    prompt: "Build me a regular expression that matches [WHAT TO MATCH, e.g. dates in DD/MM/YYYY format] and does NOT match [WHAT TO REJECT]. Flavor: [PCRE / JavaScript / Python]. Give me: the regex, a piece-by-piece breakdown of what each part does, 5 strings it should match and 5 it should reject with the actual results, and any edge cases where it will fail so I can decide if they matter."
  },

  /* ---------------- BUSINESS (7) ---------------- */
  {
    title: "One-Person Business Idea Validator",
    category: "Business",
    prompt: "Stress-test this business idea like a skeptical investor who likes me: [IDEA IN 2-3 SENTENCES]. Cover: (1) who exactly pays, and what painful problem this solves for them, (2) how the first 10 customers realistically find it, (3) the price I should test first and why, (4) the cheapest version I can launch in 14 days, (5) the 3 most likely ways it fails and the earliest warning sign of each, (6) a verdict — pursue, shrink, or kill — with the one experiment that would change your answer."
  },
  {
    title: "Product Description That Actually Sells",
    category: "Business",
    prompt: "Write a product description for [PRODUCT]. Buyer: [WHO BUYS IT AND WHY]. Facts you must use: [FEATURES, MATERIALS, SIZES, SHIPPING]. Structure: a benefit-led headline, 3 short paragraphs that translate features into outcomes the buyer cares about, a bullet list of specs, and one honest line about who this is NOT for. Tone: [TONE]. No hype words like “revolutionary” or “game-changer”, no invented claims — if a fact isn’t above, don’t add it."
  },
  {
    title: "Cold Email That Gets Replies",
    category: "Business",
    prompt: "Write a cold outreach email to [RECIPIENT ROLE] at companies like [COMPANY TYPE]. I offer [SERVICE] which helps them [SPECIFIC OUTCOME]. Personalization hook I know about them: [DETAIL]. Rules: under 90 words, subject line under 5 words, open with their world not mine, one specific proof point ([PROOF]), a single low-friction call to action (a 15-minute look, not a ‘quick call’), and a P.S. that adds value instead of pressure. Then give me a 2-line follow-up for day 4 that isn’t ‘just bumping this’."
  },
  {
    title: "Meeting Notes to Action Items",
    category: "Business",
    prompt: "Convert these raw meeting notes into a clean follow-up document. Sections: Decisions made (one line each), Action items in a table with columns Task / Owner / Due date / How we’ll know it’s done, Open questions with who owns answering them, and a 3-line summary I can paste into Slack or email. If an owner or date is missing from the notes, mark it [UNASSIGNED] or [NO DATE] instead of guessing.\n\nNotes:\n[PASTE YOUR NOTES]"
  },
  {
    title: "Pricing Page Copy, Section by Section",
    category: "Business",
    prompt: "Write pricing page copy for [PRODUCT/SERVICE] with [NUMBER] tiers: [TIER NAMES AND PRICES]. Audience: [AUDIENCE]. For each tier: a one-line ‘best for’ label, 5 benefits written as outcomes (not features), and an anchor line comparing it to the tier above or below. Then write: a headline + subhead for the page, a ‘which plan should I pick?’ helper paragraph, and 4 FAQ answers covering [CONCERN 1] and [CONCERN 2]. Tone: [TONE]. No fake discounts or invented testimonials."
  },
  {
    title: "Angry Customer Reply That De-escalates",
    category: "Business",
    prompt: "Write a reply to this unhappy customer message for my [TYPE OF BUSINESS]. The reply must: acknowledge the specific problem in their words, apologize once without groveling or blaming, state exactly what I’ll do next and by when ([RESOLUTION AND TIMELINE]), and end with an easy way for them to check back in. Under 150 words. Calm, human, no corporate filler like ‘we value your feedback’. Then tell me separately — not in the reply — whether their complaint points to a process I should fix.\n\nTheir message:\n[PASTE THE MESSAGE]"
  },
  {
    title: "Honest SWOT With Teeth",
    category: "Business",
    prompt: "Build a SWOT analysis for [BUSINESS OR PRODUCT] in the [MARKET] market. No generic entries — every point must name a specific competitor, resource, constraint or fact pattern I’ve given you here: [KEY FACTS ABOUT YOUR SITUATION]. For each quadrant give 4 items with a one-sentence evidence line. Then the part most SWOTs skip: the 3 strategy moves that connect a strength to an opportunity, and the 2 defensive moves for the scariest weakness-threat combination, each with a first step I can take this week."
  },

  /* ---------------- SOCIAL MEDIA (7) ---------------- */
  {
    title: "Scroll-Stopping Hook Generator",
    category: "Social Media",
    prompt: "Give me 15 opening hooks for a [TikTok / Reel / Short] about [TOPIC] for [AUDIENCE]. Each hook must work in the first 2 seconds: use one of these patterns across the set — a mistake they’re making, a surprising number, a before/after promise, a myth to bust, or a story that starts mid-disaster. No clickbait you can’t deliver on, no ‘you won’t believe’. Mark the 3 strongest and say why each works."
  },
  {
    title: "LinkedIn Post From One Raw Idea",
    category: "Social Media",
    prompt: "Turn this rough idea into a LinkedIn post: [YOUR IDEA / STORY / LESSON]. Write in first person, [TONE, e.g. direct and wry] voice. Structure: a first line that works as a standalone hook (no ‘I’m thrilled to announce’), short 1-2 line paragraphs with white space, the story or lesson in the middle with one specific number or detail, and a closing question my audience ([AUDIENCE]) would actually answer. Under 220 words. Give me 2 alternative opening lines to choose from."
  },
  {
    title: "7-Day Content Calendar on One Topic",
    category: "Social Media",
    prompt: "Build a 7-day content calendar for [PLATFORM] around the topic [TOPIC], for a [TYPE OF CREATOR/BUSINESS] speaking to [AUDIENCE]. One post per day, rotating formats: teach, story, myth-bust, behind-the-scenes, question/poll, proof/result, and a soft sell of [PRODUCT OR OFFER]. For each day give: the hook (first line), the format, the key points in 3 bullets, and the call to action. Nothing should require more than 30 minutes to produce."
  },
  {
    title: "Caption + Hashtag Pack",
    category: "Social Media",
    prompt: "Write 3 caption options for a post showing [DESCRIBE THE PHOTO/VIDEO AND THE STORY BEHIND IT]. Platform: [PLATFORM]. Audience: [AUDIENCE]. One caption should be short and punchy, one storytelling (3-5 lines), one question-led to drive comments. Tone: [TONE]. Then add a hashtag set: 5 broad, 5 mid-size niche, 5 specific to this exact post — all genuinely relevant, no banned or spammy tags."
  },
  {
    title: "Repurpose One Post Into Five",
    category: "Social Media",
    prompt: "Here is a piece of content that performed well: [PASTE YOUR POST OR SCRIPT]. Repurpose it into: (1) a hook-first short video script (30 seconds, spoken naturally), (2) a text post for [SECOND PLATFORM] rewritten for that platform’s style — not a copy-paste, (3) a carousel outline, slide by slide, (4) a newsletter section under 150 words, and (5) a single-line quote graphic text. Keep the core idea identical; adapt the delivery completely."
  },
  {
    title: "X Thread That Earns Bookmarks",
    category: "Social Media",
    prompt: "Write an X (Twitter) thread teaching [TOPIC] to [AUDIENCE]. 8-10 posts. Post 1 is a hook with a specific promise and a number. Each middle post delivers exactly one complete, usable idea — practical enough to bookmark — with a tiny example where it helps. The last post summarizes the thread in 3 lines and ends with a question. No hype words, no ‘a thread 🧵’ filler, no engagement bait. Write it like an expert talking to peers, because my audience is [AUDIENCE DETAIL]."
  },
  {
    title: "Pinterest Pins That Get Clicks",
    category: "Social Media",
    prompt: "I’m pinning a [TYPE OF PRODUCT/CONTENT, e.g. printable calendar] that links to [DESTINATION PAGE TOPIC]. Audience: [AUDIENCE]. Give me: 5 pin titles (under 60 characters, front-load the keyword a searcher would type, no clickbait), 3 descriptions of 2-3 sentences each that naturally include the keywords [KEYWORD 1] and [KEYWORD 2] and end with a reason to click, and 10 board name ideas that use words real people search for. My product’s honest standout feature: [FEATURE]."
  }
];

/* ---------------- Library logic ---------------- */
const grid = document.getElementById("grid");
const countEl = document.getElementById("count");
const emptyEl = document.getElementById("empty");
const searchEl = document.getElementById("search");
const pillsEl = document.getElementById("pills");
const heroCount = document.getElementById("hero-count");

let activeCategory = "All";

function slugify(s) {
  return s.toLowerCase().replace(/\s+/g, "-");
}

function matches(p, query) {
  if (!query) return true;
  const q = query.toLowerCase();
  return (
    p.title.toLowerCase().includes(q) ||
    p.prompt.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );
}

function render() {
  const query = searchEl.value.trim();
  const list = PROMPTS.filter(
    (p) => (activeCategory === "All" || p.category === activeCategory) && matches(p, query)
  );

  grid.innerHTML = "";
  for (const p of list) {
    const card = document.createElement("article");
    card.className = "card";

    const tag = document.createElement("span");
    tag.className = "tag tag--" + slugify(p.category);
    tag.textContent = p.category;

    const h = document.createElement("h3");
    h.textContent = p.title;

    const body = document.createElement("p");
    body.className = "prompt";
    body.textContent = p.prompt;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy prompt";
    btn.setAttribute("aria-label", "Copy prompt: " + p.title);
    btn.addEventListener("click", () => copyPrompt(p.prompt, btn));

    card.append(tag, h, body, btn);
    grid.appendChild(card);
  }

  countEl.textContent =
    "Showing " + list.length + " of " + PROMPTS.length + " prompts" +
    (activeCategory !== "All" ? " in " + activeCategory : "") +
    (query ? " matching “" + query + "”" : "");
  emptyEl.hidden = list.length !== 0;
}

async function copyPrompt(text, btn) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(text);
    ok = true;
  } catch (err) {
    /* Clipboard API needs a secure context; fall back for local files. */
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
  }
  const original = "Copy prompt";
  btn.textContent = ok ? "✓ Copied!" : "Select the text to copy";
  btn.classList.toggle("copied", ok);
  setTimeout(() => {
    btn.textContent = original;
    btn.classList.remove("copied");
  }, 1600);
}

searchEl.addEventListener("input", render);

pillsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".pill");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  for (const pill of pillsEl.querySelectorAll(".pill")) {
    const on = pill === btn;
    pill.classList.toggle("is-active", on);
    pill.setAttribute("aria-pressed", on ? "true" : "false");
  }
  render();
});

if (heroCount) heroCount.textContent = PROMPTS.length + " prompts";
render();
