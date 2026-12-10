// Semantic classification of the photography (directive of 2026-12-08, §5).
//
// Technical difference is not editorial difference. Two frames of the same
// dish at different stages, from different angles or under different crops
// show the same subject, and a page that places both repeats itself. Every
// clean export of the Paradyse Drop (P152–P217) is classified here, with the
// watermarked exports placed under the homepage directive of 2026-12-08
// (the rest stay unplaced, docs/media/REJECTIONS.md), and
// every registered asset inherits its classification through its original
// filename (content/media.ts › source.filename).
//
//   shoot         the session the frame comes from (EXIF date)
//   subjectGroup  frames of the same underlying subject or moment. Two
//                 placements on one page may not share a group, and
//                 consecutive sections may not share a dominant group
//                 (scripts/media/dupes.mjs, tests/e2e/media.spec.ts).
//   dishFamily    the dish, for food frames: at most one dominant photograph
//                 per dish family on the home page.
//
// Facts here describe only what each frame shows. No dish is named beyond
// what is visible, and no place, client or occasion is named that the frame
// does not establish.

export type Shoot = { id: string; label: string; date: string; environment: string; lighting: string };

export const shoots = {
  studio: { id: "studio", label: "Studio session", date: "2026-11-08", environment: "Dark studio set: black backdrop, a wooden surface, one dish", lighting: "Low-key studio light from one side" },
  classSep: { id: "classSep", label: "Cooking class", date: "2026-09-25", environment: "Demonstration kitchen: marble island, induction hobs, pendant lamps", lighting: "Warm interior, mixed pendant and overhead light" },
  classJun: { id: "classJun", label: "Cooking class", date: "2026-06-05", environment: "The same demonstration kitchen, seen wide with participants", lighting: "Even interior light, cooler overhead panels" },
  outdoor: { id: "outdoor", label: "A day outdoors", date: "2026-08-30", environment: "Outside a firehouse: brick, an engine bay, lawn and trees", lighting: "Natural daylight" },
  tent: { id: "tent", label: "Outdoor event", date: "2026-07-11", environment: "Service under an event tent on a lawn", lighting: "Late daylight; one frame after dark" },
  night: { id: "night", label: "Nightlife", date: "2026-08-08", environment: "A club, under coloured light", lighting: "Coloured club light" },
  // Research collection: each crop comes from one of Ray's own Instagram
  // posts, so each post is its own "shoot". Dates are the post dates shown
  // on the screenshot (registry B001–B006), not when the photograph was taken.
  postB00103: { id: "postB00103", label: "Ray's post (B001-10)", date: "post of 29 November, year not shown (date from its duplicate screenshot B002-01)", environment: "A dessert table", lighting: "Indoor" },
  postB00206: { id: "postB00206", label: "Ray's post (B002-06)", date: "post of 8 November, year not shown", environment: "Overhead, a bowl on wood", lighting: "Daylight" },
  postB00209: { id: "postB00209", label: "Ray's post (B002-09)", date: "post of 21 July, year not shown", environment: "A bright home kitchen", lighting: "Daylight" },
  postB00305: { id: "postB00305", label: "Ray's post (B003-05)", date: "post of 19 February, year not shown", environment: "A demonstration table", lighting: "Warm interior" },
  postB00308: { id: "postB00308", label: "Ray's post (B003-08)", date: "post of 15 January, year not shown", environment: "A platter on ice", lighting: "Indoor" },
  postB00310: { id: "postB00310", label: "Ray's post (B003-10)", date: "2025-12-09 (post)", environment: "A radio studio", lighting: "Studio interior" },
  postB00403: { id: "postB00403", label: "Ray's post (B004-03)", date: "2025-11-30 (post)", environment: "A set dining table in a home", lighting: "Dim interior, candles" },
  postB00404: { id: "postB00404", label: "Ray's post (B004-04)", date: "2025-11-04 (post)", environment: "A plate on a dark ground", lighting: "Styled, directional" },
  postB00407: { id: "postB00407", label: "Ray's post (B004-07)", date: "2025-09-16 (post)", environment: "A kitchen island", lighting: "Daylight, lens flare" },
  postB00501: { id: "postB00501", label: "Ray's post (B005-01)", date: "2025-08-10 (post)", environment: "A printed archival photograph", lighting: "As printed" },
  postB00508: { id: "postB00508", label: "Ray's post (B005-08)", date: "2025-05-21 (post)", environment: "A home kitchen", lighting: "Interior" },
  postB00509: { id: "postB00509", label: "Ray's post (B005-09)", date: "2025-05-11 (post)", environment: "A plate, close", lighting: "Indoor" },
  postB00604: { id: "postB00604", label: "Ray's post (B006-04)", date: "2024-08-18 (post)", environment: "A plate, close", lighting: "Indoor" },
  postB00106: { id: "postB00106", label: "Ray's post (B001-06)", date: "holiday-season post, year not shown", environment: "A foil catering tray", lighting: "Indoor" },
  postB00204: { id: "postB00204", label: "Ray's post (B002-04)", date: "post of 28 November, year not shown", environment: "A tray, close", lighting: "Indoor" },
  postB00303: { id: "postB00303", label: "Ray's post (B003-03)", date: "post of 15 April, year not shown", environment: "Before a stone-faced oven", lighting: "Warm interior" },
  // Watermarked Stealth Paradyse sessions admitted under the homepage
  // directive of 2026-12-08 (section 04). Dates from each file's EXIF capture
  // time. The file names name the sessions; the site does not.
  consiglioDinner: { id: "consiglioDinner", label: "Plated courses (Stealth Paradyse session)", date: "2026-04-22", environment: "Plates on stoneware and white china, studio-lit", lighting: "Controlled, directional" },
  sicily: { id: "sicily", label: "Pasta (Stealth Paradyse session)", date: "2026-04-18", environment: "A dark wooden table", lighting: "Warm, low-key" },
  kitchenCo: { id: "kitchenCo", label: "Antipasti (Stealth Paradyse session)", date: "2026-04-24", environment: "A marble counter", lighting: "Bright interior" },
  banquet: { id: "banquet", label: "A banquet (Stealth Paradyse session)", date: "2026-03-21", environment: "A commercial kitchen and a banquet room", lighting: "Mixed interior light" },
  buffet: { id: "buffet", label: "A buffet (Stealth Paradyse session)", date: "2026-03-14", environment: "A bright function room", lighting: "Daylight interior" },
  postB00304: { id: "postB00304", label: "Ray's post (B003-04; the same post in B004-10)", date: "2024-07-19 (post; location tag Branford, Connecticut, per B004-10)", environment: "Aboard a boat, open water and a shoreline behind", lighting: "Late daylight" },
  postB00701: { id: "postB00701", label: "Ray's post (B007-01)", date: "post date not recorded (B007 registry)", environment: "A metal tray, close", lighting: "Warm indoor" },
  filmAs3dd: { id: "filmAs3dd", label: "Ray's own footage (as3dd)", date: "post date not recorded", environment: "A home kitchen", lighting: "Interior" },
  courant: { id: "courant", label: "Hartford Courant print feature", date: "2025-12-14", environment: "A newspaper page", lighting: "As printed" },
} as const satisfies Record<string, Shoot>;

export type ShootId = keyof typeof shoots;

export type Semantic = {
  code: string;
  shoot: ShootId;
  subject: string;
  subjectGroup: string;
  dishFamily?: string;
  ingredients?: string;
  technique?: string;
  stage?: "preparation" | "cooking" | "finishing" | "finished" | "service" | "portrait" | "teaching" | "candid";
  composition: string;
  lighting: string;
  emotion: string;
  narrative: string;
  /** "use": cleared for placement · otherwise the reason it is held back (docs/media/REJECTIONS.md) */
  status: "use" | string;
};

const P = "Paradyse - ";
const R = "RG-";
const W = "_Website.jpg";

/** Keyed by the original filename, exactly as delivered. */
export const semantics: Record<string, Semantic> = {
  // ── Outdoor day, 2026-08-30 ────────────────────────────────────────────
  [`${P}260100CR${W}`]: { code: "P152", shoot: "outdoor", subject: "Ray laughing in an open doorway", subjectGroup: "outdoor-doorway", stage: "candid", composition: "Vertical, close; red door frame and a bystander at the right (cropped out)", lighting: "Soft daylight", emotion: "Warmth, ease", narrative: "Who Ray is away from the stove", status: "use" },
  [`${P}260108CR${W}`]: { code: "P160", shoot: "outdoor", subject: "Ray speaking to camera in front of a fire engine", subjectGroup: "outdoor-interview", stage: "candid", composition: "Vertical, waist-up, centred", lighting: "Open shade", emotion: "Openness", narrative: "Ray in conversation", status: "use" },
  [`${P}260109CR${W}`]: { code: "P161", shoot: "outdoor", subject: "Ray leaning in a doorway, laughing", subjectGroup: "outdoor-doorway", stage: "candid", composition: "Vertical, full length; utility pole and wires at the right (cropped out)", lighting: "Bright daylight", emotion: "Relaxed", narrative: "Ray at home in Connecticut daylight", status: "use" },
  [`${P}260110CR${W}`]: { code: "P162", shoot: "outdoor", subject: "Ray being filmed on a phone, seated against brick", subjectGroup: "outdoor-interview", stage: "candid", composition: "Vertical; a phone and a shoulder in the foreground", lighting: "Open shade", emotion: "Attentive", narrative: "Behind the scenes", status: "use" },
  [`${P}260111CR${W}`]: { code: "P163", shoot: "outdoor", subject: "Group photograph with firefighters", subjectGroup: "outdoor-group", stage: "candid", composition: "Horizontal group", lighting: "Daylight", emotion: "Camaraderie", narrative: "—", status: "use (cleared by the homepage directive of 2026-12-08, section 04, which authorizes frames with recognizable people; earlier held back as third parties who had not consented)" },
  [`${P}260124CR${W}`]: { code: "P176", shoot: "outdoor", subject: "Ray outdoors among trees, a steel cover in the foreground", subjectGroup: "outdoor-lawn", stage: "candid", composition: "Vertical; curved steel edge frames the left", lighting: "Daylight, green surround", emotion: "Calm, open air", narrative: "Cooking beyond the kitchen", status: "use" },

  // ── Outdoor event under a tent, 2026-07-11 ─────────────────────────────
  [`${P}260112CR${W}`]: { code: "P164", shoot: "tent", subject: "Ray at chafing dishes under a tent after dark, guests behind", subjectGroup: "tent-service", stage: "service", composition: "Vertical, wide", lighting: "Night, string lights", emotion: "Busy service", narrative: "—", status: "Guests' faces identifiable in the background" },
  [`${P}260113CR${W}`]: { code: "P165", shoot: "tent", subject: "Ray serving from a row of chafing dishes under a tent, sunlit lawn behind", subjectGroup: "tent-service", ingredients: "Trays of hot food", technique: "Buffet service", stage: "service", composition: "Vertical; Ray left of centre, the lawn bright behind", lighting: "Late daylight, warm", emotion: "Generosity, a full day of hosting", narrative: "Cooking for a gathering", status: "use" },
  [`${P}260114CR${W}`]: { code: "P166", shoot: "tent", subject: "Ray with another man in a branded shirt at the service line", subjectGroup: "tent-service", stage: "service", composition: "Vertical, two figures", lighting: "Daylight", emotion: "—", narrative: "—", status: "Another business's branding implies an unconfirmed collaboration" },

  // ── Nightlife, 2026-08-08 ──────────────────────────────────────────────
  [`${P}260127CR${W}`]: { code: "P179", shoot: "night", subject: "Ray with a third party in a club", subjectGroup: "nightlife", stage: "candid", composition: "Vertical selfie-style", lighting: "Coloured club light", emotion: "—", narrative: "—", status: "Off-brand and an unconsented third party" },

  // ── Cooking class, 2026-09-25 ──────────────────────────────────────────
  [`${P}260101CR${W}`]: { code: "P153", shoot: "classSep", subject: "Shrimp searing in a steel pan, guests watching", subjectGroup: "shrimp-linguine", dishFamily: "shrimp-linguine", ingredients: "Shrimp", technique: "Searing", stage: "cooking", composition: "Vertical; guests in the upper half", lighting: "Warm interior", emotion: "Attention", narrative: "—", status: "Guests' faces in the background" },
  [`${P}260102CR${W}`]: { code: "P154", shoot: "classSep", subject: "Toasted bread on a plate, olive oil beside it", subjectGroup: "crostini", dishFamily: "crostini", ingredients: "Bread, olive oil", technique: "Toasting", stage: "finishing", composition: "Vertical, shallow focus on the plate", lighting: "Warm, marble reflecting", emotion: "Simplicity, appetite", narrative: "Where a meal starts", status: "use" },
  [`${P}260103CR${W}`]: { code: "P155", shoot: "classSep", subject: "Toasted bread on a plate (softer frame)", subjectGroup: "crostini", dishFamily: "crostini", stage: "finishing", composition: "As P154", lighting: "As P154", emotion: "—", narrative: "—", status: "Near-duplicate of P154 and softer" },
  [`${P}260104CR${W}`]: { code: "P156", shoot: "classSep", subject: "Chopped tomato on a board, oil being poured", subjectGroup: "crostini", dishFamily: "crostini", ingredients: "Tomato, olive oil", technique: "Preparation", stage: "preparation", composition: "Vertical", lighting: "Warm", emotion: "—", narrative: "—", status: "Subject out of focus at full resolution" },
  [`${P}260105CR${W}`]: { code: "P157", shoot: "classSep", subject: "Ray at the stove, pans going, seen from the side", subjectGroup: "class-sep-stove", technique: "Sautéing", stage: "cooking", composition: "Vertical; a guest's shoulder at the left edge (cropped)", lighting: "Warm pendant light", emotion: "Concentration", narrative: "The work itself", status: "use" },
  [`${P}260106CR${W}`]: { code: "P158", shoot: "classSep", subject: "Ray teaching, knife raised, mid-explanation", subjectGroup: "class-sep-teaching", technique: "Demonstration", stage: "teaching", composition: "Vertical; a guest's back in the foreground (cropped)", lighting: "Warm interior", emotion: "Engagement", narrative: "Ray as a teacher", status: "use" },
  [`${P}260107CR${W}`]: { code: "P159", shoot: "classSep", subject: "Ray reaching across the stove, steam rising", subjectGroup: "class-sep-reach", technique: "Cooking on the line", stage: "cooking", composition: "Vertical; movement left to right, steam in the light", lighting: "Warm pendant light", emotion: "Momentum, craft", narrative: "The craft behind every plate", status: "use" },
  [`${P}260115CR${W}`]: { code: "P167", shoot: "classSep", subject: "Long pasta with shrimp in a white bowl, on a white cloth, a glass with lemon behind (the strands read round, so never named linguine)", subjectGroup: "shrimp-linguine", dishFamily: "shrimp-linguine", ingredients: "Linguine, shrimp, herbs", technique: "Plating", stage: "finished", composition: "Vertical; plate low, glassware soft behind", lighting: "Bright, clean, high-key", emotion: "Refinement, a course arriving at the table", narrative: "A plated course at a set table", status: "use" },
  [`${P}260116CR${W}`]: { code: "P168", shoot: "classSep", subject: "Ray seen from the side and behind, guests at the counter", subjectGroup: "class-sep-room", stage: "teaching", composition: "Vertical, wide", lighting: "Interior", emotion: "—", narrative: "—", status: "Guests' faces in the background" },
  [`${P}260117CR${W}`]: { code: "P169", shoot: "classSep", subject: "Shrimp in a hot steel pan, close", subjectGroup: "shrimp-linguine", dishFamily: "shrimp-linguine", ingredients: "Shrimp", technique: "Searing", stage: "cooking", composition: "Vertical, close, the pan filling the frame", lighting: "Warm, glossy steel", emotion: "Heat, precision", narrative: "Technique at the pan", status: "use" },
  [`${P}260118CR${W}`]: { code: "P170", shoot: "classSep", subject: "Ray small behind a wall edge, guests at the counter", subjectGroup: "class-sep-room", stage: "teaching", composition: "Vertical", lighting: "Interior", emotion: "—", narrative: "—", status: "Ray small; guests' faces" },
  [`${P}260119CR${W}`]: { code: "P171", shoot: "classSep", subject: "Ray mid-word at the stove", subjectGroup: "class-sep-teaching", stage: "teaching", composition: "Vertical", lighting: "Warm", emotion: "—", narrative: "—", status: "Expression mid-word; P158 carries the teaching moment" },
  [`${P}260120CR${W}`]: { code: "P172", shoot: "classSep", subject: "Ray behind a guest's head", subjectGroup: "class-sep-room", stage: "teaching", composition: "Vertical", lighting: "Warm", emotion: "—", narrative: "—", status: "A guest's head fills the foreground" },
  [`${P}260121CR${W}`]: { code: "P173", shoot: "classSep", subject: "Guests in the foreground watching Ray", subjectGroup: "class-sep-room", stage: "teaching", composition: "Vertical, wide", lighting: "Interior", emotion: "—", narrative: "—", status: "Guests in profile in the foreground" },
  [`${P}260122CR${W}`]: { code: "P174", shoot: "classSep", subject: "Ray at the counter, guests facing him", subjectGroup: "class-sep-room", stage: "teaching", composition: "Vertical", lighting: "Interior", emotion: "—", narrative: "—", status: "Guests' faces at the counter" },
  [`${P}260123CR${W}`]: { code: "P175", shoot: "classSep", subject: "Ray at the stove (softer twin of P157)", subjectGroup: "class-sep-stove", stage: "cooking", composition: "As P157", lighting: "As P157", emotion: "—", narrative: "—", status: "Near-duplicate of P157" },
  [`${P}260125CR${W}`]: { code: "P177", shoot: "classSep", subject: "Pasta tipped from a pan into a bowl, guests behind", subjectGroup: "shrimp-linguine", dishFamily: "shrimp-linguine", technique: "Plating", stage: "finishing", composition: "Vertical", lighting: "Warm", emotion: "—", narrative: "—", status: "Guests' faces in focus behind the pan" },
  [`${P}260126CR${W}`]: { code: "P178", shoot: "classSep", subject: "Ray at the stove facing the room, tongs and pan in hand", subjectGroup: "class-sep-counter", technique: "Sautéing", stage: "teaching", composition: "Vertical; Ray centred under the pendant", lighting: "Warm pendant light", emotion: "Confidence, address to the room", narrative: "Teaching at the stove", status: "use" },

  // ── Cooking class, 2026-06-05 ──────────────────────────────────────────
  [`${P}260128CR${W}`]: { code: "P180", shoot: "classJun", subject: "Wide class view, two participants facing camera", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical, wide", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants' faces" },
  [`${P}260129CR${W}`]: { code: "P181", shoot: "classJun", subject: "A fried rice ball on tomato sauce, cheese and basil, in a white bowl", subjectGroup: "arancini", dishFamily: "arancini", ingredients: "Rice, tomato, cheese, basil", technique: "Frying", stage: "finished", composition: "Horizontal, three-quarter view", lighting: "Soft, even", emotion: "Comfort, generosity", narrative: "An Italian-American classic, done well", status: "use" },
  [`${P}260130CR${W}`]: { code: "P182", shoot: "classJun", subject: "Wide class view", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical, wide", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants' faces at the far counter" },
  [`${P}260131CR${W}`]: { code: "P183", shoot: "classJun", subject: "Participant walking past the counter", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participant in profile" },
  [`${P}260132CR${W}`]: { code: "P184", shoot: "classJun", subject: "Two participants facing camera", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants' faces" },
  [`${P}260133CR${W}`]: { code: "P185", shoot: "classJun", subject: "Participants in profile in the foreground", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants in profile" },
  [`${P}260134CR${W}`]: { code: "P186", shoot: "classJun", subject: "Participants seen from behind, watching Ray cook at the stove", subjectGroup: "class-jun-room", technique: "Demonstration", stage: "teaching", composition: "Vertical; two backs frame Ray at the far stove", lighting: "Even interior under a pendant", emotion: "Participation, learning together", narrative: "A cooking class in progress", status: "use" },
  [`${P}260135CR${W}`]: { code: "P187", shoot: "classJun", subject: "As P186, Ray less clear", subjectGroup: "class-jun-room", stage: "teaching", composition: "As P186", lighting: "As P186", emotion: "—", narrative: "—", status: "Near-duplicate of P186" },
  [`${P}260136CR${W}`]: { code: "P188", shoot: "classJun", subject: "A fried rice ball on tomato sauce, from above, on a square plate", subjectGroup: "arancini", dishFamily: "arancini", ingredients: "Rice, tomato, cheese, basil", technique: "Frying", stage: "finished", composition: "Vertical, overhead, diamond plate", lighting: "Soft, even", emotion: "Order, care", narrative: "Plating", status: "use" },
  [`${P}260137CR${W}`]: { code: "P189", shoot: "classJun", subject: "Ray cooking, participants across the counter", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants' faces" },
  [`${P}260138CR${W}`]: { code: "P190", shoot: "classJun", subject: "Ray at the hob, participants across", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants' faces" },
  [`${P}260139CR${W}`]: { code: "P191", shoot: "classJun", subject: "Ray at the hob, participants across", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants' faces" },
  [`${P}260140CR${W}`]: { code: "P192", shoot: "classJun", subject: "Wide class view from the end of the room", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical, wide", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants front-on" },
  [`${P}260141CR${W}`]: { code: "P193", shoot: "classJun", subject: "Frying in a pan on the hob, two participants behind", subjectGroup: "arancini", dishFamily: "arancini", technique: "Frying", stage: "cooking", composition: "Vertical", lighting: "Even interior", emotion: "—", narrative: "—", status: "Two participants' faces dominate the frame" },
  [`${P}260142CR${W}`]: { code: "P194", shoot: "classJun", subject: "Wide class view", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical, wide", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants' faces" },
  [`${P}260143CR${W}`]: { code: "P195", shoot: "classJun", subject: "Ray from behind, participants facing camera", subjectGroup: "class-jun-room", stage: "teaching", composition: "Vertical", lighting: "Even interior", emotion: "—", narrative: "—", status: "Participants' faces" },

  // ── Studio session, 2026-11-08 ─────────────────────────────────────────
  [`${P}260145CR-Headshot${W}`]: { code: "P196", shoot: "studio", subject: "Ray in his chef's jacket, slight smile, toward camera", subjectGroup: "studio-portrait", stage: "portrait", composition: "Vertical, head and shoulders, black ground", lighting: "Low-key, side light", emotion: "Quiet confidence", narrative: "Identity", status: "use (held as the alternative hero)" },
  [`${P}260146CR-Headshot${W}`]: { code: "P197", shoot: "studio", subject: "Ray in his chef's jacket, toward camera", subjectGroup: "studio-portrait", stage: "portrait", composition: "Vertical, chest up", lighting: "Low-key", emotion: "Direct, warm", narrative: "Identity", status: "use" },
  [`${P}260147CR-Headshot${W}`]: { code: "P198", shoot: "studio", subject: "Ray looking down, teal grade", subjectGroup: "studio-portrait", stage: "portrait", composition: "Vertical", lighting: "Cold teal grade", emotion: "—", narrative: "—", status: "Teal grade breaks the warm palette; P199 is the same moment, warm" },
  [`${P}2601488CR-Headshot${W}`]: { code: "P199", shoot: "studio", subject: "Ray looking down at his work", subjectGroup: "studio-portrait", stage: "portrait", composition: "Vertical, head and shoulders", lighting: "Low-key, warm", emotion: "Focus", narrative: "Attention to detail", status: "use" },
  [`${P}2601489CR-Headshot${W}`]: { code: "P200", shoot: "studio", subject: "Ray head down at the plate", subjectGroup: "studio-portrait", stage: "portrait", composition: "Vertical", lighting: "Low-key", emotion: "—", narrative: "—", status: "Near-duplicate of P201" },
  [`${P}2601490CR-Headshot${W}`]: { code: "P201", shoot: "studio", subject: "Ray head down at the plate, the dish low in frame", subjectGroup: "studio-portrait", stage: "portrait", composition: "Vertical, waist up", lighting: "Low-key", emotion: "Focus", narrative: "The chef and the plate", status: "use" },
  [`${P}2601491CR-Headshot${W}`]: { code: "P202", shoot: "studio", subject: "Ray toward camera holding the finished plate", subjectGroup: "studio-portrait", stage: "portrait", composition: "Vertical, waist up, the plate at the bottom edge", lighting: "Low-key, side light", emotion: "Pride in the work, welcome", narrative: "The chef and his food: the hero", status: "use" },
  [`${P}2601492CR-Headshot${W}`]: { code: "P203", shoot: "studio", subject: "Ray smiling, half-turned, kitchen behind", subjectGroup: "studio-portrait", stage: "portrait", composition: "Vertical, chest up", lighting: "Low-key", emotion: "Warmth", narrative: "Where it started", status: "use" },
  [`${P}2601493CR-Headshot${W}`]: { code: "P205", shoot: "studio", subject: "Ray head bowed under the cap brim", subjectGroup: "studio-portrait", stage: "portrait", composition: "Vertical", lighting: "Low-key", emotion: "—", narrative: "—", status: "Face does not read at card size" },
  [`${P}2601493CR-ActionShot${W}`]: { code: "P204", shoot: "studio", subject: "Meatballs in tomato sauce in a black skillet, whipped topping and basil", subjectGroup: "meatball-studio", dishFamily: "meatballs", ingredients: "Meatballs, tomato sauce, whipped cheese, basil", stage: "finished", composition: "Vertical, three-quarter, the skillet low", lighting: "Low-key", emotion: "Abundance", narrative: "A signature-style plate", status: "use" },
  [`${P}2601494CR-ActionShot${W}`]: { code: "P206", shoot: "studio", subject: "The finished skillet of meatballs, closer", subjectGroup: "meatball-studio", dishFamily: "meatballs", ingredients: "Meatballs, tomato sauce, whipped cheese, basil", stage: "finished", composition: "Vertical, close", lighting: "Low-key", emotion: "Appetite", narrative: "The finished dish", status: "use" },
  [`${P}2601495CR-ActionShot${W}`]: { code: "P207", shoot: "studio", subject: "Ray bent over the plate", subjectGroup: "meatball-studio", dishFamily: "meatballs", stage: "finishing", composition: "Vertical", lighting: "Low-key", emotion: "—", narrative: "—", status: "Soft at full resolution" },
  [`${P}2601496CR-ActionShot${W}`]: { code: "P208", shoot: "studio", subject: "Piping the topping", subjectGroup: "meatball-studio", dishFamily: "meatballs", technique: "Piping", stage: "finishing", composition: "Vertical", lighting: "Low-key", emotion: "—", narrative: "—", status: "Soft; the hand blurs" },
  [`${P}2601497CR-ActionShot${W}`]: { code: "P209", shoot: "studio", subject: "Piping the topping", subjectGroup: "meatball-studio", dishFamily: "meatballs", technique: "Piping", stage: "finishing", composition: "Vertical", lighting: "Low-key", emotion: "—", narrative: "—", status: "Soft; superseded by P210" },
  [`${P}2601498CR-ActionShot${W}`]: { code: "P210", shoot: "studio", subject: "Gloved hands piping over the meatballs, wide", subjectGroup: "meatball-studio", dishFamily: "meatballs", technique: "Piping", stage: "finishing", composition: "Vertical, the hands above the dish", lighting: "Low-key", emotion: "Care", narrative: "Finishing by hand", status: "use" },
  [`${P}2601499CR-ActionShot${W}`]: { code: "P211", shoot: "studio", subject: "Close on the piping bag beside a basil leaf", subjectGroup: "meatball-studio", dishFamily: "meatballs", technique: "Piping", stage: "finishing", composition: "Vertical, close", lighting: "Low-key", emotion: "Precision", narrative: "One dish, up close (1)", status: "use" },
  [`${P}2601500CR-ActionShot${W}`]: { code: "P212", shoot: "studio", subject: "Hands placing basil", subjectGroup: "meatball-studio", dishFamily: "meatballs", stage: "finishing", composition: "Vertical", lighting: "Low-key", emotion: "—", narrative: "—", status: "Soft; superseded by P213 and P215" },
  [`${P}2601501CR-ActionShot${W}`]: { code: "P213", shoot: "studio", subject: "Gloved hands placing basil on the finished plate", subjectGroup: "meatball-studio", dishFamily: "meatballs", technique: "Garnish", stage: "finishing", composition: "Vertical, close", lighting: "Low-key", emotion: "Care", narrative: "The private table, in detail", status: "use" },
  [`${P}2601502CR-ActionShot${W}`]: { code: "P214", shoot: "studio", subject: "Hands placing basil", subjectGroup: "meatball-studio", dishFamily: "meatballs", stage: "finishing", composition: "Vertical", lighting: "Low-key", emotion: "—", narrative: "—", status: "Soft; superseded by P213 and P215" },
  [`${P}2601503CR-ActionShot${W}`]: { code: "P215", shoot: "studio", subject: "Basil set on the topping, closer", subjectGroup: "meatball-studio", dishFamily: "meatballs", technique: "Garnish", stage: "finishing", composition: "Vertical, close", lighting: "Low-key", emotion: "Precision", narrative: "One dish, up close (2)", status: "use" },
  [`${P}2601504CR-ActionShot${W}`]: { code: "P216", shoot: "studio", subject: "A thread of olive oil over the finished plate", subjectGroup: "meatball-studio", dishFamily: "meatballs", technique: "Finishing with oil", stage: "finishing", composition: "Vertical", lighting: "Low-key", emotion: "The last touch", narrative: "One dish, up close (3)", status: "use" },
  [`${P}2601505CR-ActionShot${W}`]: { code: "P217", shoot: "studio", subject: "Olive oil poured over meatballs and whipped cheese, close", subjectGroup: "meatball-studio", dishFamily: "meatballs", technique: "Finishing with oil", stage: "finishing", composition: "Vertical, close, the oil thread catching light", lighting: "Low-key, glossy highlights", emotion: "Appetite, drama", narrative: "The food at its most vivid", status: "use" },
  // ── Research collection: crops of Ray's own posts (pending rights) ──────
  // Screenshot-sized (about 700 px): never a large-format slot (dupes rule 8).
  [`${R}B004-03__chef-finishing-courses-set-dining-table.png`]: { code: "B004-03", shoot: "postB00403", subject: "Ray finishing bowls at a set dining table in a home", subjectGroup: "ig-dining-table", technique: "Finishing at the table", stage: "service", composition: "Vertical; Ray at the right, the table running into the frame", lighting: "Dim upper third, candles", emotion: "Hosting, care", narrative: "The private table, as it happens", status: "use" },
  [`${R}B002-09__chef-plating-multiple-courses-home-kitchen.png`]: { code: "B002-09", shoot: "postB00209", subject: "Ray spooning sauce over a row of plated courses", subjectGroup: "ig-home-plating", technique: "Plating", stage: "finishing", composition: "Square; head clipped at the top in the source", lighting: "Bright daylight", emotion: "Concentration", narrative: "Cooking in someone's home", status: "use" },
  [`${R}B005-01__heritage-chef-portrait-gennaros-ristorante-damalfi.png`]: { code: "B005-01", shoot: "postB00501", subject: "An archival print: a chef in whites behind a laden table, lettered Gennaro's Ristorante d'Amalfi", subjectGroup: "ig-heritage-print", stage: "portrait", composition: "Vertical; the lettering is part of the print", lighting: "As printed", emotion: "Lineage", narrative: "Where it started", status: "use (Eric identified the subject as Ray's father, Chef Gennaro Aurioso, 2026-12-09; never captioned with a year)" },
  [`${R}B003-10__iheart-radio-studio-appearance.png`]: { code: "B003-10", shoot: "postB00310", subject: "Ray smiling in a radio studio beside a branded microphone", subjectGroup: "ig-radio", stage: "candid", composition: "Square", lighting: "Studio interior", emotion: "Ease", narrative: "On air", status: "use" },
  [`${R}B003-05__chef-cooking-class-preparation.png`]: { code: "B003-05", shoot: "postB00305", subject: "Ray at a demonstration table slicing bread, no audience in frame", subjectGroup: "ig-class-table", technique: "Demonstration", stage: "teaching", composition: "Square; Ray left of centre", lighting: "Warm interior", emotion: "Welcome", narrative: "Where Ray teaches", status: "use" },
  [`${R}B003-08__seafood-platter-lobster-oysters-lemon.png`]: { code: "B003-08", shoot: "postB00308", subject: "A seafood platter on ice", subjectGroup: "ig-seafood-platter", dishFamily: "seafood-platter", ingredients: "Lobster, oysters, shrimp, lemon, red sauce", stage: "finished", composition: "Vertical, abundant", lighting: "Indoor", emotion: "Abundance", narrative: "Food for a table", status: "use" },
  [`${R}B005-09__lobster-tail-shrimp-wide-pasta.png`]: { code: "B005-09", shoot: "postB00509", subject: "A lobster tail and shrimp over ribbons of pasta", subjectGroup: "ig-lobster-pasta", dishFamily: "lobster-pasta", ingredients: "Lobster, shrimp, pasta, parsley", stage: "finished", composition: "Near square, close", lighting: "Indoor", emotion: "Indulgence", narrative: "A plate", status: "use" },
  [`${R}B002-06__overhead-short-pasta-red-sauce-basil.png`]: { code: "B002-06", shoot: "postB00206", subject: "Short pasta in red sauce from above", subjectGroup: "ig-pasta-overhead", dishFamily: "pasta-red-sauce", ingredients: "Short pasta, tomato sauce, cheese, basil", stage: "finished", composition: "Square, overhead", lighting: "Daylight", emotion: "Comfort", narrative: "A plate", status: "use" },
  [`${R}B006-04__fried-burrata-tomato-sauce-basil.png`]: { code: "B006-04", shoot: "postB00604", subject: "Fried burrata opened in tomato sauce", subjectGroup: "ig-burrata", dishFamily: "burrata", ingredients: "Burrata, tomato sauce, cherry tomato, basil", stage: "finished", composition: "Vertical, close", lighting: "Indoor", emotion: "Appetite", narrative: "A plate Ray named himself", status: "use" },
  [`${R}B001-10__strawberry-cream-desserts-stemmed-glasses.png`]: { code: "B001-10", shoot: "postB00103", subject: "Strawberry desserts in stemmed glasses", subjectGroup: "ig-strawberry-dessert", dishFamily: "strawberry-dessert", ingredients: "Cake, strawberries, whipped cream, crumb", stage: "finished", composition: "Vertical, several glasses", lighting: "Indoor", emotion: "Celebration", narrative: "The sweet end", status: "use" },
  [`${R}B004-04__plated-octopus-vegetables-garnish.png`]: { code: "B004-04", shoot: "postB00404", subject: "Charred octopus over a stew with olives", subjectGroup: "ig-octopus", dishFamily: "octopus", ingredients: "Octopus, olives, chives", stage: "finished", composition: "Square, plated", lighting: "Styled, directional", emotion: "Precision", narrative: "A plate", status: "use" },
  [`${R}B005-08__chef-finishing-multiple-bowls-kitchen.png`]: { code: "B005-08", shoot: "postB00508", subject: "Ray finishing a row of bowls with herbs", subjectGroup: "ig-bowls", technique: "Garnish", stage: "finishing", composition: "Square", lighting: "Interior", emotion: "Rhythm", narrative: "Cooking for many", status: "use" },
  [`${R}B001-06__penne-style-pasta-holiday-catering-tray.png`]: { code: "B001-06", shoot: "postB00106", subject: "A full catering tray of penne in a creamy tomato sauce", subjectGroup: "ig-catering-tray", dishFamily: "pasta-tray", ingredients: "Penne, tomato cream sauce, cheese, basil", stage: "finished", composition: "Vertical, the tray filling the frame", lighting: "Indoor", emotion: "Plenty", narrative: "Food made to travel", status: "use" },
  [`${R}B002-04__sausage-peppers-grated-cheese.png`]: { code: "B002-04", shoot: "postB00204", subject: "Sausage with peppers and onions, grated cheese", subjectGroup: "ig-sausage-peppers", dishFamily: "sausage-peppers", ingredients: "Sausage, red and yellow peppers, onion, cheese, parsley", stage: "finished", composition: "Landscape, close", lighting: "Indoor", emotion: "Comfort", narrative: "A dish Ray named himself", status: "use" },
  [`${R}B003-03__chef-portrait-stone-oven.png`]: { code: "B003-03", shoot: "postB00303", subject: "Ray smiling in his jacket before a stone oven", subjectGroup: "ig-stone-oven", stage: "portrait", composition: "Near square; Ray centred", lighting: "Warm interior", emotion: "Ease", narrative: "Ray himself, between classes", status: "use" },
  [`${R}B004-07__chef-with-plated-salads-kitchen.png`]: { code: "B004-07", shoot: "postB00407", subject: "Ray behind an island of plated salads and toasts; another man from behind", subjectGroup: "ig-salads", stage: "service", composition: "Square; the second man unidentifiable", lighting: "Daylight, lens flare", emotion: "Getting a table ready", narrative: "Food for a gathering", status: "use" },
  // ── Homepage directive of 2026-12-08: watermarked exports, a newer crop
  // of Ray's post and the Courant clipping. The © notice stays in frame.
  ["StealthParadyse_Chef Ray x Consiglio's 27.jpg"]: { code: "M0174", shoot: "consiglioDinner", subject: "A plated main course: a glazed roast over greens in sauce", subjectGroup: "sp-entree", dishFamily: "roast-entree", stage: "finished", composition: "Near-square vertical, the plate centred", lighting: "Controlled, directional", emotion: "Refinement", narrative: "The main course", status: "use" },
  ["StealthParadyse_Chef Ray x Consiglio's 14.jpg"]: { code: "M0161", shoot: "consiglioDinner", subject: "A seared fish fillet in broth with olives and tomatoes", subjectGroup: "sp-fish", dishFamily: "fish-broth", stage: "finished", composition: "Vertical, the bowl centred", lighting: "Controlled, directional", emotion: "Freshness", narrative: "From the sea", status: "use" },
  ["StealthParadyse_Chef Ray x Flavors of Sicily 5.jpg"]: { code: "M0179", shoot: "sicily", subject: "Oil poured over a bowl of spaghetti with toasted crumbs", subjectGroup: "sp-spaghetti", dishFamily: "spaghetti-crumbs", technique: "Finishing with oil", stage: "finishing", composition: "Vertical", lighting: "Warm, low-key", emotion: "Simplicity", narrative: "Pasta", status: "use" },
  ["StealthParadyse_Chef Ray x Kitchen Company 4.jpg"]: { code: "M0191", shoot: "kitchenCo", subject: "Arancini (identified by Eric, 2026-12-09) around a salad garnish on a platter", subjectGroup: "sp-arancini-platter", dishFamily: "arancini", stage: "finished", composition: "Vertical, the platter from above at an angle", lighting: "Bright interior", emotion: "Sharing", narrative: "To begin", status: "use" },
  ["StealthParadyse_ Chef Ray 03.21.2026 9.jpg"]: { code: "M0136", shoot: "banquet", subject: "Ray passing a plated course across a commercial kitchen", subjectGroup: "sp-banquet-kitchen", stage: "service", composition: "Vertical", lighting: "Kitchen fluorescents", emotion: "Pace", narrative: "Service, from the kitchen side", status: "use" },
  ["StealthParadyse_ Chef Ray 03.21.2026 11.jpg"]: { code: "M0138", shoot: "banquet", subject: "A banquet room of guests at round tables", subjectGroup: "sp-banquet-room", stage: "service", composition: "Vertical, the room receding", lighting: "Warm interior", emotion: "A full room", narrative: "The guests", status: "use" },
  ["StealthParadyse_ Chef Ray x Abdou Toure 5.jpg"]: { code: "M0141", shoot: "buffet", subject: "Ray setting out a long buffet in a function room", subjectGroup: "sp-buffet", stage: "service", composition: "Horizontal, the buffet running across", lighting: "Daylight interior", emotion: "Plenty", narrative: "Catering at scale", status: "use" },
  [`${R}B007-01__stuffed-lobster-tails-lemon-tray-preferred.png`]: { code: "B007-01", shoot: "postB00701", subject: "Stuffed lobster tails with lemon in a metal tray", subjectGroup: "ig-lobster-tray", dishFamily: "lobster-tails", ingredients: "Lobster tails, crumb, lemon, herbs", stage: "finished", composition: "Square, close", lighting: "Warm indoor", emotion: "Abundance", narrative: "Stuffed lobster tails (supersedes B001-07)", status: "use" },
  [`${R}B003-04__chef-waterfront-portrait.png`]: { code: "B003-04", shoot: "postB00304", subject: "Ray smiling, seated aboard a boat beside a wooden mast, open water behind", subjectGroup: "ig-boat", stage: "portrait", composition: "Vertical, waist up; Ray left of centre, the mast at the right edge", lighting: "Late daylight, blue sky", emotion: "Ease, warmth", narrative: "Somewhere different: a setting beyond the dining room (no paid service on board is established)", status: "use" },
  ["as3ddctf5nf1_poster_0.3s.jpg"]: { code: "AS3DD-poster", shoot: "filmAs3dd", subject: "Ray at work in a home kitchen, a frame from his own film", subjectGroup: "film-as3dd", technique: "Cooking", stage: "cooking", composition: "Vertical 9:16", lighting: "Interior", emotion: "Energy", narrative: "At the stove (the film's poster)", status: "use" },
  [`${R}PRIORITY__hartford-courant-the-jordan-of-cooking-homepage.webp`]: { code: "RG-PRIORITY", shoot: "courant", subject: "The Hartford Courant clipping, headline and photograph", subjectGroup: "press-courant", stage: "service", composition: "Vertical page, shown whole", lighting: "As printed", emotion: "Recognition", narrative: "As featured in the Hartford Courant", status: "use" },
};

/** The cutout Eric supplied was made from 2601491CR: it shares its subject. */
export const derivedFrom: Record<string, string> = {
  "Ray_2601491CR_Hero_Transparent_Lighting.png": `${P}2601491CR-Headshot${W}`,
};

export function semanticFor(filename: string): Semantic | undefined {
  return semantics[filename] ?? semantics[derivedFrom[filename] ?? ""];
}

// ── Page plans ─────────────────────────────────────────────────────────────
// The order in which each page shows its photographs, section by section.
// scripts/media/dupes.mjs checks every plan against the rules above; the
// home plan is also checked against the rendered page (tests/e2e).
export type PagePlan = {
  page: string;
  /** `sequence`: a labelled storytelling sequence, the only place frames of one subject group may sit together */
  sections: { section: string; slots: string[]; sequence?: boolean }[];
};

export const pagePlans: PagePlan[] = [
  {
    page: "/",
    sections: [
      { section: "Hero", slots: ["hero"] },
      { section: "Experiences", slots: ["exp-private-table", "exp-occasion", "exp-island-water", "exp-private-events"] },
      { section: "As featured in the Hartford Courant", slots: ["home-courant"] },
      { section: "The cuisine", slots: ["home-cuisine-lead", "home-cuisine-sea", "home-cuisine-pasta", "home-cuisine-antipasti", "home-cuisine-dolci", "home-cuisine-trays"] },
      // At the stove: the film (no photograph slot while it plays).
      { section: "The chef behind the experience", slots: ["home-heritage"] },
      { section: "Selected work", slots: ["home-work-buffet", "home-work-kitchen", "home-work-room", "home-work-table"] },
      { section: "On air and in print", slots: ["home-onair"] },
      { section: "Sharing the craft", slots: ["home-craft", "home-craft-venue"] },
      { section: "Beyond the kitchen", slots: ["home-fire-crew", "home-fire-portrait"] },
    ],
  },
  {
    page: "/experiences",
    sections: [
      { section: "Private Dining", slots: ["exp-private-table"] },
      { section: "Weddings & Celebrations", slots: ["exp-occasion"] },
      { section: "Destination Dining", slots: ["exp-island-water"] },
      { section: "Private Events", slots: ["exp-private-events"] },
      { section: "Cooking Lessons", slots: ["exp-kitchen-lessons"] },
      { section: "Where Ray teaches", slots: ["teach-venue-experiences"] },
      { section: "Also by arrangement", slots: ["catering-tray"] },
    ],
  },
  {
    // The portfolio: four collections (copy in content/gallery.ts). Order
    // matches galleryPicks in content/media.ts.
    page: "/gallery",
    sections: [
      { section: "Plated dishes", slots: ["gallery-01", "gallery-02", "gallery-03"] },
      { section: "One dish, up close", slots: ["gallery-04", "gallery-05", "gallery-06", "gallery-07"], sequence: true },
      { section: "Classes and events", slots: ["gallery-08", "gallery-09", "gallery-10", "gallery-11", "gallery-12"] },
      { section: "Chef Ray", slots: ["gallery-13", "gallery-14", "gallery-15", "gallery-16"] },
      { section: "From Chef Ray's kitchen", slots: ["gallery-17", "gallery-18", "gallery-19", "gallery-20", "gallery-21", "gallery-22", "gallery-23", "gallery-24"] },
    ],
  },
  {
    page: "/chef",
    sections: [
      { section: "Where it started", slots: ["chapter-roots"] },
      { section: "The kitchen", slots: ["chapter-kitchen"] },
      { section: "The private table", slots: ["chapter-private"] },
      { section: "The teacher", slots: ["chapter-teacher"] },
      { section: "Today", slots: ["chapter-today"] },
      { section: "In print and on air", slots: ["record-radio"] },
    ],
  },
  {
    page: "/private-chef/connecticut",
    sections: [{ section: "Connecticut", slots: ["place-connecticut"] }],
  },
  {
    page: "/menus",
    sections: [
      { section: "Sunday", slots: ["menu-sunday"] },
      { section: "Late summer", slots: ["menu-late-summer"] },
      { section: "By the water", slots: ["menu-water"] },
      { section: "Winter", slots: ["menu-winter"] },
      { section: "Dishes Ray has named", slots: ["menu-posted"] },
    ],
  },
  { page: "/press", sections: [{ section: "On air", slots: ["press-studio"] }] },
  {
    page: "/weddings",
    sections: [
      { section: "Opening", slots: ["weddings-lead"] },
      { section: "The menu", slots: ["weddings-table"] },
      { section: "Larger gatherings", slots: ["weddings-room"] },
    ],
  },
  {
    page: "/destination-dining",
    sections: [
      { section: "Opening", slots: ["destination-lead"] },
      { section: "The menu", slots: ["destination-sea"] },
    ],
  },
  {
    page: "/classes",
    sections: [
      { section: "At Consiglio's", slots: ["teach-venue"] },
      { section: "A class of your own", slots: ["classes-portrait"] },
    ],
  },
  { page: "/community", sections: [{ section: "The CT Food & Fire Project", slots: ["community-firehouse"] }] },
];
