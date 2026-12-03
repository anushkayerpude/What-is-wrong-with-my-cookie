// Dessert-only catalog, dietary adaptations, ingredient swaps, and CV mistake diagnostics

const DESSERTS = [
  {
    id: "cookies",
    name: "Chocolate Chip Cookies",
    emoji: "🍪",
    image: "assets/cookies.jpg",
    category: "baked",
    description: "Chewy centers with crisp golden edges.",
    baseYield: 12,
    unit: "cookies",
    prepTime: "25 min",
    presets: [
      { label: "Small (6)", mult: 0.5 },
      { label: "Standard (12)", mult: 1 },
      { label: "Party (24)", mult: 2 },
    ],
    ingredients: [
      { id: "butter", name: "Unsalted Butter", amount: 115, unit: "g", swap: "Use 100g melted coconut oil or neutral oil + pinch of salt" },
      { id: "brown_sugar", name: "Brown Sugar", amount: 100, unit: "g", swap: "Use 100g white sugar + 1 tbsp honey or maple syrup" },
      { id: "white_sugar", name: "White Sugar", amount: 50, unit: "g", swap: "Use extra 50g brown sugar (cookies will be chewier)" },
      { id: "egg", name: "Egg", amount: 1, unit: "large", role: "binder", swap: "Use 3 tbsp Greek yogurt or 1 tbsp flaxseed + 3 tbsp warm water" },
      { id: "vanilla", name: "Vanilla Extract", amount: 1, unit: "tsp", swap: "Omit or use a pinch of cinnamon" },
      { id: "flour", name: "All-Purpose Flour", amount: 175, unit: "g", swap: "Use oat flour (1:1 by weight, chill dough 20 min extra)" },
      { id: "baking_soda", name: "Baking Soda", amount: 0.5, unit: "tsp", swap: "Use 1.5 tsp baking powder (cookies will be puffier)" },
      { id: "salt", name: "Salt", amount: 0.5, unit: "tsp", swap: "Use salted butter instead if available" },
      { id: "choc_chips", name: "Chocolate Chips", amount: 150, unit: "g", swap: "Use chopped dark chocolate bar or cocoa nibs" },
    ],
    steps: [
      {
        title: "Cream butter & sugars",
        text: "Beat softened butter with brown and white sugar for 2 minutes until smooth.",
        cue: "Visual cue: Pale caramel colour, creamy & aerated",
      },
      {
        title: "Add binder & vanilla",
        text: "Mix in the binder (egg or substitute) and vanilla until glossy and unified.",
        cue: "Visual cue: Glossy, no separated oil droplets",
      },
      {
        title: "Fold dry ingredients & chips",
        text: "Fold in flour, baking soda, and salt just until no dry streaks remain, then fold in chocolate chips.",
        cue: "Visual cue: Soft, cohesive dough that holds a scoop",
      },
      {
        title: "Bake at 175°C (350°F)",
        text: "Scoop onto lined tray and bake 10–12 minutes until edges set.",
        cue: "Visual cue: Golden-brown edges, slightly soft pale centers",
      },
    ],
    diagnostics: {
      mixing: {
        severity: "warning",
        confidence: "91%",
        title: "Sugar & butter look grainy / under-creamed",
        detail: "Visible sugar crystals and dense clumps suggest the butter was too cold or creaming stopped too early.",
        texture: "Grainy & stiff",
        colour: "Dark amber",
        consistency: "Separated",
        correction: "Beat for another 60–90 seconds at medium speed until the mixture lightens in colour and turns fluffy.",
        reminders: ["Did you soften the butter?", "Did you add both sugars?", "Did you scrape the bowl sides?"],
      },
      batter: {
        severity: "critical",
        confidence: "94%",
        title: "Dough looks overly dry & crumbly",
        detail: "The dough is breaking into dry sandy crumbs instead of holding together cleanly.",
        texture: "Dry & sandy",
        colour: "Too pale",
        consistency: "Under-hydrated",
        correction: "Add 1–2 tbsp milk (or melted butter) and fold gently until the dough presses together without cracking.",
        reminders: ["Did you put sugar in it?", "Did you add the egg / binder?", "Check flour measurement (spooned, not packed)"],
      },
      baking: {
        severity: "warning",
        confidence: "89%",
        title: "Cookies are spreading flat too quickly",
        detail: "Thin lacy edges and wide puddles indicate warm dough or missing leavening/flour balance.",
        texture: "Thin & lacy",
        colour: "Darkening edges",
        consistency: "Over-spread",
        correction: "Pull the tray, chill remaining dough for 20 minutes, and bake on a cool parchment-lined sheet.",
        reminders: ["Did you chill the dough?", "Did you add baking soda?", "Is the oven preheated accurately?"],
      },
      finished: {
        severity: "ok",
        confidence: "95%",
        title: "Balanced golden rim & soft center",
        detail: "Surface cracks and caramelised edges match ideal chewy cookie structure.",
        texture: "Crisp edge, soft center",
        colour: "Warm golden brown",
        consistency: "Set & chewy",
        correction: "Let cool on the tray for 5 minutes so carryover heat sets the center cleanly.",
        reminders: ["Check underside colour", "Transfer to cooling rack after 5 min"],
      },
    },
  },
  {
    id: "brownies",
    name: "Fudgy Brownies",
    emoji: "🍫",
    image: "assets/brownies.jpg",
    category: "baked",
    description: "Crinkly shiny top with dense, fudgy center.",
    baseYield: 9,
    unit: "squares",
    prepTime: "35 min",
    presets: [
      { label: "Small Pan (6)", mult: 0.7 },
      { label: "8x8 Pan (9)", mult: 1 },
      { label: "9x13 Pan (18)", mult: 2 },
    ],
    ingredients: [
      { id: "butter", name: "Butter", amount: 115, unit: "g", swap: "Use 100ml neutral oil or coconut oil" },
      { id: "dark_choc", name: "Dark Chocolate", amount: 150, unit: "g", swap: "Use 45g cocoa powder + 25g extra butter" },
      { id: "white_sugar", name: "Sugar", amount: 180, unit: "g", swap: "Use coconut sugar or brown sugar" },
      { id: "egg", name: "Eggs", amount: 2, unit: "large", role: "binder", swap: "Use 120g thick yogurt + 1 tsp cornstarch" },
      { id: "cocoa", name: "Cocoa Powder", amount: 30, unit: "g", swap: "Use extra 50g melted dark chocolate" },
      { id: "flour", name: "All-Purpose Flour", amount: 65, unit: "g", swap: "Use almond flour or oat flour (75g)" },
      { id: "salt", name: "Salt", amount: 0.5, unit: "tsp", swap: "Add a pinch of espresso powder for depth" },
    ],
    steps: [
      {
        title: "Melt chocolate & butter",
        text: "Melt butter and dark chocolate together until silky, then cool slightly.",
        cue: "Visual cue: Smooth, mirror-like dark glaze",
      },
      {
        title: "Whisk sugar & binder",
        text: "Whisk sugar with eggs/binder vigorously for 2 minutes to create the crinkly top.",
        cue: "Visual cue: Thick, ribbony pale foam",
      },
      {
        title: "Fold cocoa & flour",
        text: "Stir in chocolate mixture, then gently fold in cocoa, flour, and salt.",
        cue: "Visual cue: Thick, glossy batter falling in heavy ribbons",
      },
      {
        title: "Bake at 175°C (350°F)",
        text: "Bake 22–26 minutes until edges pull slightly and center has a few moist crumbs.",
        cue: "Visual cue: Shiny papery crust on top",
      },
    ],
    diagnostics: {
      mixing: {
        severity: "warning",
        confidence: "90%",
        title: "Chocolate & butter look seized / grainy",
        detail: "Dull, clumpy paste suggests overheating or accidental water splash in melted chocolate.",
        texture: "Clumpy paste",
        colour: "Matte dark brown",
        consistency: "Split",
        correction: "Whisk in 1 tsp warm neutral oil or warm milk off-heat until smooth and glossy again.",
        reminders: ["Keep bowl dry when melting", "Melt over low heat"],
      },
      batter: {
        severity: "warning",
        confidence: "92%",
        title: "Batter looks dull & overly thick",
        detail: "Lack of sheen means sugar wasn't dissolved enough before adding flour.",
        texture: "Matte & heavy",
        colour: "Muted cocoa",
        consistency: "Too stiff",
        correction: "Stir in 1–2 tbsp warm milk or brewed coffee gently to restore ribbon-like flow.",
        reminders: ["Did you put sugar in it?", "Did you whisk the binder well?", "Avoid over-mixing after flour"],
      },
      baking: {
        severity: "critical",
        confidence: "93%",
        title: "Edges over-baking while center is liquid",
        detail: "Dark crusty corners with a sunken wobbling middle indicate oven heat is too high.",
        texture: "Dry edges, wet core",
        colour: "Charred rim",
        consistency: "Uneven set",
        correction: "Tent loosely with foil and drop oven temp by 15°C for the remaining 8 minutes.",
        reminders: ["Check oven rack position (center)", "Use metal or light-coloured pan"],
      },
      finished: {
        severity: "ok",
        confidence: "96%",
        title: "Glossy crinkle crust achieved",
        detail: "Thin flaky top layer with dense uniform crumb.",
        texture: "Fudgy & moist",
        colour: "Deep mahogany",
        consistency: "Clean slice when cooled",
        correction: "Chill 20 minutes before slicing for razor-clean brownie squares.",
        reminders: ["Cool completely before cutting"],
      },
    },
  },
  {
    id: "cake",
    name: "Vanilla Sponge Cake",
    emoji: "🍰",
    image: "assets/cake.jpg",
    category: "cakes",
    description: "Light, tender crumb for layering or snacking.",
    baseYield: 8,
    unit: "slices",
    prepTime: "40 min",
    presets: [
      { label: "6-inch Mini (4)", mult: 0.5 },
      { label: "8-inch Round (8)", mult: 1 },
      { label: "2-Layer (16)", mult: 2 },
    ],
    ingredients: [
      { id: "butter", name: "Soft Butter", amount: 115, unit: "g", swap: "Use 95ml neutral oil + 2 tbsp milk" },
      { id: "white_sugar", name: "Sugar", amount: 160, unit: "g", swap: "Use superfine sugar or maple syrup (reduce milk by 2 tbsp)" },
      { id: "egg", name: "Eggs", amount: 2, unit: "large", role: "binder", swap: "Use 120g yogurt + 1/2 tsp extra baking powder" },
      { id: "milk", name: "Milk", amount: 120, unit: "ml", swap: "Use oat, almond, or soy milk 1:1" },
      { id: "flour", name: "All-Purpose Flour", amount: 190, unit: "g", swap: "Use 1:1 gluten-free baking blend" },
      { id: "baking_powder", name: "Baking Powder", amount: 1.5, unit: "tsp", swap: "Use 1/2 tsp baking soda + 1 tsp lemon juice" },
      { id: "vanilla", name: "Vanilla Extract", amount: 1.5, unit: "tsp", swap: "Use lemon zest or almond extract" },
    ],
    steps: [
      {
        title: "Whip butter & sugar",
        text: "Beat butter and sugar 3 minutes until light and airy.",
        cue: "Visual cue: Ivory, mousse-like volume",
      },
      {
        title: "Emulsify binder",
        text: "Add binder gradually, scraping down the bowl between additions.",
        cue: "Visual cue: Smooth, curd-free emulsion",
      },
      {
        title: "Alternate flour & milk",
        text: "Fold in dry ingredients and milk in thirds until smooth.",
        cue: "Visual cue: Pourable, velvety batter",
      },
      {
        title: "Bake at 175°C (350°F)",
        text: "Bake 26–30 minutes until a toothpick comes out clean.",
        cue: "Visual cue: Even dome, springs back on light touch",
      },
    ],
    diagnostics: {
      mixing: {
        severity: "warning",
        confidence: "88%",
        title: "Batter looks curdled / broken",
        detail: "Cold eggs or milk caused the creamed butter to separate into small flecks.",
        texture: "Curdled",
        colour: "Patchy yellow",
        consistency: "Separated",
        correction: "Sprinkle 1 tbsp of your measured flour into the bowl and mix gently to re-emulsify.",
        reminders: ["Bring milk & eggs to room temp", "Add binder slowly"],
      },
      batter: {
        severity: "warning",
        confidence: "91%",
        title: "Lumpy or over-bubbled batter",
        detail: "Flour pockets or excessive air bubbles can lead to tunneling and a tough crumb.",
        texture: "Lumpy / foamy",
        colour: "Pale cream",
        consistency: "Too thick",
        correction: "Fold 5–6 gentle strokes with a spatula and tap the pan twice on the counter before baking.",
        reminders: ["Did you add baking powder?", "Did you put sugar in it?", "Don't overbeat after flour"],
      },
      baking: {
        severity: "critical",
        confidence: "90%",
        title: "Center sinking / cratering",
        detail: "The dome collapsed in the middle — often from opening the oven early or excess leavener.",
        texture: "Collapsed center",
        colour: "Pale middle",
        consistency: "Undercooked core",
        correction: "Keep the oven door closed and bake 5–7 minutes longer until center springs back.",
        reminders: ["Did you measure baking powder accurately?", "Avoid opening oven before 20 min"],
      },
      finished: {
        severity: "ok",
        confidence: "95%",
        title: "Even golden dome & fine crumb",
        detail: "Uniform rise and delicate golden surface.",
        texture: "Soft & springy",
        colour: "Light golden",
        consistency: "Evenly baked",
        correction: "Cool 10 minutes in pan, then turn out onto a wire rack before frosting.",
        reminders: ["Wait until fully cool before icing"],
      },
    },
  },
  {
    id: "muffins",
    name: "Double Chocolate Muffins",
    emoji: "🧁",
    image: "assets/muffins.jpg",
    category: "cakes",
    description: "Tall bakery-style domes with rich cocoa flavor.",
    baseYield: 6,
    unit: "muffins",
    prepTime: "28 min",
    presets: [
      { label: "Half Batch (6)", mult: 1 },
      { label: "Dozen (12)", mult: 2 },
    ],
    ingredients: [
      { id: "flour", name: "All-Purpose Flour", amount: 140, unit: "g", swap: "Use oat flour or whole wheat pastry flour" },
      { id: "cocoa", name: "Cocoa Powder", amount: 35, unit: "g", swap: "Use Dutch-process or natural cocoa" },
      { id: "white_sugar", name: "Sugar", amount: 110, unit: "g", swap: "Use brown sugar or coconut sugar" },
      { id: "milk", name: "Milk / Yogurt", amount: 150, unit: "ml", swap: "Use buttermilk or plant milk + 1 tsp vinegar" },
      { id: "oil", name: "Neutral Oil", amount: 60, unit: "ml", swap: "Use melted butter" },
      { id: "egg", name: "Egg", amount: 1, unit: "large", role: "binder", swap: "Use 60g mashed banana or yogurt" },
      { id: "baking_powder", name: "Baking Powder", amount: 1.5, unit: "tsp", swap: "Use 1/2 tsp baking soda + 1 tsp vinegar" },
      { id: "choc_chips", name: "Chocolate Chips", amount: 90, unit: "g", swap: "Use chopped nuts or berries" },
    ],
    steps: [
      {
        title: "Whisk dry ingredients",
        text: "Whisk flour, cocoa, sugar, and baking powder in a large bowl.",
        cue: "Visual cue: Uniform cocoa-brown dry mix, no lumps",
      },
      {
        title: "Combine wet ingredients",
        text: "Whisk milk, oil, and binder in a separate jug.",
        cue: "Visual cue: Smooth liquid mix",
      },
      {
        title: "Fold wet into dry",
        text: "Fold gently just until combined; stir in chocolate chips.",
        cue: "Visual cue: Thick, slightly lumpy batter (do not over-smooth)",
      },
      {
        title: "Bake at 200°C -> 180°C",
        text: "Bake 5 min at 200°C for tall domes, then 14 min at 180°C.",
        cue: "Visual cue: Tall cracked domes",
      },
    ],
    diagnostics: {
      mixing: {
        severity: "warning",
        confidence: "89%",
        title: "Dry cocoa lumps visible",
        detail: "Unsifted cocoa powder tends to clump and leave bitter pockets.",
        texture: "Speckled",
        colour: "Uneven brown",
        consistency: "Dry clumps",
        correction: "Sift or whisk the dry bowl briskly for 15 seconds before pouring in wet ingredients.",
        reminders: ["Did you add sugar?", "Did you add baking powder?"],
      },
      batter: {
        severity: "critical",
        confidence: "92%",
        title: "Batter looks too runny / thin",
        detail: "Runny muffin batter will bake flat instead of forming tall bakery domes.",
        texture: "Watery",
        colour: "Glossy dark",
        consistency: "Too liquid",
        correction: "Fold in 2 tbsp flour and let the batter rest 10 minutes to thicken before scooping.",
        reminders: ["Check milk/oil measurement", "Did you forget flour?"],
      },
      baking: {
        severity: "ok",
        confidence: "94%",
        title: "Strong dome rise in progress",
        detail: "High initial heat is setting the outer crust while the center rises.",
        texture: "Puffed dome",
        colour: "Rich cocoa",
        consistency: "Setting well",
        correction: "Lower oven to 180°C now and avoid opening the door.",
        reminders: ["Test with toothpick at 18 min"],
      },
      finished: {
        severity: "ok",
        confidence: "95%",
        title: "Bakery-style domed muffins",
        detail: "Moist crumb with melted chocolate pockets.",
        texture: "Tender & fluffy",
        colour: "Deep chocolate",
        consistency: "Well-risen",
        correction: "Cool 5 minutes in tin so liners peel cleanly.",
        reminders: ["Transfer to rack to prevent soggy bottoms"],
      },
    },
  },
  {
    id: "cheesecake",
    name: "Classic Cheesecake",
    emoji: "🍮",
    image: "assets/cheesecake.svg",
    category: "chilled",
    description: "Velvety, crack-free baked or no-bake cheesecake.",
    baseYield: 8,
    unit: "slices",
    prepTime: "50 min + chill",
    presets: [
      { label: "Mini (4)", mult: 0.5 },
      { label: "8-inch (8)", mult: 1 },
    ],
    ingredients: [
      { id: "cream_cheese", name: "Cream Cheese", amount: 450, unit: "g", swap: "Use mascarpone or blended silken tofu + lemon" },
      { id: "white_sugar", name: "Sugar", amount: 120, unit: "g", swap: "Use powdered sugar or honey" },
      { id: "yogurt", name: "Sour Cream / Yogurt", amount: 120, unit: "g", swap: "Use heavy cream or coconut cream" },
      { id: "egg", name: "Eggs", amount: 2, unit: "large", role: "binder", swap: "Use 2 tbsp cornstarch (no-bake or gentle bake)" },
      { id: "vanilla", name: "Vanilla & Lemon Juice", amount: 1, unit: "tbsp", swap: "Use orange zest or vanilla only" },
      { id: "biscuits", name: "Graham / Digestive Crumbs", amount: 150, unit: "g", swap: "Use crushed oat cookies or almond meal" },
      { id: "butter", name: "Melted Butter", amount: 60, unit: "g", swap: "Use melted coconut oil" },
    ],
    steps: [
      {
        title: "Press biscuit crust",
        text: "Mix crumbs with melted butter and press firmly into tin.",
        cue: "Visual cue: Damp sand texture that packs flat",
      },
      {
        title: "Beat cream cheese & sugar",
        text: "Beat room-temp cream cheese and sugar on low speed until silky.",
        cue: "Visual cue: Zero lumps, satin finish",
      },
      {
        title: "Fold yogurt, binder & vanilla",
        text: "Mix in yogurt, vanilla, and binder gently without whipping air.",
        cue: "Visual cue: Smooth, bubble-free custard",
      },
      {
        title: "Bake gently & chill",
        text: "Bake at 160°C (320°F) until edges set and center jiggles slightly, then chill 4h.",
        cue: "Visual cue: Slight 2-inch center wobble",
      },
    ],
    diagnostics: {
      mixing: {
        severity: "warning",
        confidence: "93%",
        title: "Cream cheese lumps detected",
        detail: "Cold cream cheese leaves white curd-like specks that won't melt during baking.",
        texture: "Lumpy",
        colour: "Stark white",
        consistency: "Uneven",
        correction: "Warm the bowl gently over a warm towel for 2 minutes and beat on low speed until satin-smooth.",
        reminders: ["Soften cream cheese to room temp", "Scrape paddle & bowl bottom"],
      },
      batter: {
        severity: "warning",
        confidence: "90%",
        title: "Too many air bubbles whipped in",
        detail: "Trapped air expands in the oven and causes surface cracks as it cools.",
        texture: "Frothy surface",
        colour: "Creamy white",
        consistency: "Aerated",
        correction: "Tap the filled pan firmly on the counter 6–8 times and pop surface bubbles with a toothpick.",
        reminders: ["Did you put sugar in it?", "Mix on lowest speed only"],
      },
      baking: {
        severity: "critical",
        confidence: "91%",
        title: "Surface browning & hairline crack forming",
        detail: "Dry oven heat is setting the top faster than the middle.",
        texture: "Dry skin",
        colour: "Browning top",
        consistency: "Over-baking",
        correction: "Turn oven off, crack the door 2 inches, and let it cool slowly inside for 45 minutes.",
        reminders: ["Place a pan of hot water on lower rack for steam"],
      },
      finished: {
        severity: "ok",
        confidence: "96%",
        title: "Silky, crack-free cheesecake",
        detail: "Smooth ivory surface with clean rim.",
        texture: "Velvety",
        colour: "Creamy ivory",
        consistency: "Firm & lush",
        correction: "Run a warm knife around the rim before unmolding.",
        reminders: ["Chill at least 4 hours before slicing"],
      },
    },
  },
  {
    id: "mousse",
    name: "Silky Chocolate Mousse",
    emoji: "🍨",
    image: "assets/mousse.jpg",
    category: "chilled",
    description: "Airy, rich no-bake chocolate mousse.",
    baseYield: 4,
    unit: "cups",
    prepTime: "15 min + chill",
    presets: [
      { label: "For 2", mult: 0.5 },
      { label: "For 4", mult: 1 },
      { label: "For 8", mult: 2 },
    ],
    ingredients: [
      { id: "dark_choc", name: "Dark Chocolate", amount: 150, unit: "g", swap: "Use milk chocolate (reduce added sugar)" },
      { id: "cream", name: "Heavy Whipping Cream", amount: 240, unit: "ml", swap: "Use chilled coconut cream (solid part)" },
      { id: "white_sugar", name: "Powdered Sugar", amount: 30, unit: "g", swap: "Use maple syrup or honey" },
      { id: "vanilla", name: "Vanilla Extract", amount: 1, unit: "tsp", swap: "Use a pinch of espresso powder" },
      { id: "salt", name: "Pinch of Salt", amount: 0.25, unit: "tsp", swap: "Optional" },
    ],
    steps: [
      {
        title: "Melt & cool chocolate",
        text: "Melt chocolate gently and let cool to lukewarm so it won't deflate cream.",
        cue: "Visual cue: Glossy, fluid, body-temperature",
      },
      {
        title: "Whip cream to soft peaks",
        text: "Whip chilled cream with sugar and vanilla until soft peaks hold.",
        cue: "Visual cue: Soft peaks that curl at the tip",
      },
      {
        title: "Fold in two additions",
        text: "Fold 1/3 cream into chocolate to lighten, then fold in the rest gently.",
        cue: "Visual cue: Uniform milk-chocolate cloud",
      },
      {
        title: "Chill 2 hours",
        text: "Spoon into glasses and refrigerate until set.",
        cue: "Visual cue: Light, spoonable airy texture",
      },
    ],
    diagnostics: {
      mixing: {
        severity: "critical",
        confidence: "94%",
        title: "Cream is over-whipped & grainy",
        detail: "Whipped past stiff peaks — fat is starting to separate toward butter.",
        texture: "Curdled / stiff",
        colour: "Yellowish tint",
        consistency: "Over-whipped",
        correction: "Gently fold in 2 tbsp cold liquid cream by hand to bring it back to soft peaks.",
        reminders: ["Stop whipping at soft peaks", "Chill bowl beforehand"],
      },
      batter: {
        severity: "warning",
        confidence: "91%",
        title: "Chocolate specks / streaking in mousse",
        detail: "Melted chocolate was too cool or cream was too cold, causing chocolate to seize into flecks.",
        texture: "Speckled",
        colour: "Marbled",
        consistency: "Uneven",
        correction: "Warm the bowl bottom briefly with your hands while folding gently to smooth out streaks.",
        reminders: ["Did you add sugar to the cream?", "Let chocolate cool to lukewarm, not cold"],
      },
      baking: {
        severity: "ok",
        confidence: "95%",
        title: "No bake required — chilling stage",
        detail: "Mousse structure looks airy and uniform.",
        texture: "Cloud-like",
        colour: "Warm cocoa",
        consistency: "Soft mousse",
        correction: "Cover with wrap and chill 2 hours.",
        reminders: ["Keep chilled until serving"],
      },
      finished: {
        severity: "ok",
        confidence: "96%",
        title: "Airy, velvety mousse",
        detail: "Holds shape on a spoon with micro-bubbles.",
        texture: "Silky & airy",
        colour: "Rich satin brown",
        consistency: "Set",
        correction: "Top with shaved chocolate or berries and serve!",
        reminders: ["Ready to serve"],
      },
    },
  },
  {
    id: "pancakes",
    name: "Fluffy Dessert Pancakes",
    emoji: "🥞",
    image: "assets/pancakes.svg",
    category: "griddle",
    description: "Tall, pillowy golden pancakes for sweet toppings.",
    baseYield: 8,
    unit: "pancakes",
    prepTime: "20 min",
    presets: [
      { label: "Solo (4)", mult: 0.5 },
      { label: "Standard (8)", mult: 1 },
      { label: "Brunch (16)", mult: 2 },
    ],
    ingredients: [
      { id: "flour", name: "All-Purpose Flour", amount: 150, unit: "g", swap: "Use oat flour or whole wheat pastry flour" },
      { id: "white_sugar", name: "Sugar", amount: 25, unit: "g", swap: "Use honey or maple syrup" },
      { id: "baking_powder", name: "Baking Powder", amount: 2, unit: "tsp", swap: "Use 1/2 tsp baking soda + 1 tbsp lemon juice" },
      { id: "milk", name: "Milk", amount: 200, unit: "ml", swap: "Use oat, almond, or soy milk" },
      { id: "egg", name: "Egg", amount: 1, unit: "large", role: "binder", swap: "Use 60g mashed banana or 3 tbsp yogurt" },
      { id: "butter", name: "Melted Butter", amount: 30, unit: "g", swap: "Use neutral oil or melted coconut oil" },
      { id: "vanilla", name: "Vanilla Extract", amount: 1, unit: "tsp", swap: "Use cinnamon" },
    ],
    steps: [
      {
        title: "Mix dry ingredients",
        text: "Whisk flour, sugar, baking powder, and pinch of salt.",
        cue: "Visual cue: Light, aerated dry mix",
      },
      {
        title: "Fold in wet ingredients",
        text: "Pour in milk, binder, melted butter, and vanilla. Stir until just combined (lumps are good!).",
        cue: "Visual cue: Thick, pourable batter with small pea-sized lumps",
      },
      {
        title: "Rest 5 minutes",
        text: "Let baking powder activate while heating pan on medium-low.",
        cue: "Visual cue: Tiny bubbles forming on surface",
      },
      {
        title: "Cook until bubbly & flip",
        text: "Cook 2 min until bubbles pop on top, flip once, cook 1–2 min.",
        cue: "Visual cue: Even golden-brown face",
      },
    ],
    diagnostics: {
      mixing: {
        severity: "warning",
        confidence: "89%",
        title: "Batter is over-mixed & too smooth",
        detail: "Vigorous whisking developed gluten and knocked out air.",
        texture: "Elastic & glossy",
        colour: "Pale",
        consistency: "Stretchy",
        correction: "Let the batter rest 10 minutes so gluten relaxes, and fold in a pinch of extra baking powder.",
        reminders: ["Stop mixing while small lumps remain"],
      },
      batter: {
        severity: "warning",
        confidence: "92%",
        title: "Batter looks too thin / watery",
        detail: "Thin batter spreads into crepes instead of tall fluffy pancakes.",
        texture: "Runny",
        colour: "Milky",
        consistency: "Under-thickened",
        correction: "Whisk in 2 tbsp flour and let rest 3 minutes.",
        reminders: ["Did you add baking powder?", "Did you put sugar in it?"],
      },
      baking: {
        severity: "critical",
        confidence: "93%",
        title: "Burning outside while raw inside",
        detail: "Dark brown spots on exterior with wet batter oozing out.",
        texture: "Scorched crust",
        colour: "Dark brown",
        consistency: "Raw core",
        correction: "Lower pan heat to medium-low and wipe excess butter between batches.",
        reminders: ["Pan is too hot — wait 30 sec off heat"],
      },
      finished: {
        severity: "ok",
        confidence: "96%",
        title: "Even golden-brown fluffy stack",
        detail: "Uniform caramel colour with tall tender crumb.",
        texture: "Pillowy",
        colour: "Golden amber",
        consistency: "Cooked through",
        correction: "Stack and serve warm with berries or syrup.",
        reminders: ["Ready to serve"],
      },
    },
  },
  {
    id: "macarons",
    name: "French Berry Macarons",
    emoji: "🩷",
    image: "assets/macarons.svg",
    category: "baked",
    description: "Crisp meringue shells with ruffled feet and berry ganache.",
    baseYield: 12,
    unit: "macarons",
    prepTime: "55 min",
    presets: [
      { label: "Half (6)", mult: 0.5 },
      { label: "Dozen (12)", mult: 1 },
      { label: "Box (24)", mult: 2 },
    ],
    ingredients: [
      { id: "almond_flour", name: "Fine Almond Flour", amount: 100, unit: "g", swap: "Use finely ground blanched hazelnut meal" },
      { id: "powdered_sugar", name: "Powdered Sugar", amount: 100, unit: "g", swap: "Blend white sugar + 1 tsp cornstarch until powdery" },
      { id: "egg", name: "Egg Whites", amount: 2, unit: "large", role: "binder", swap: "Use 75ml aquafaba (chickpea brine) whipped with cream of tartar" },
      { id: "white_sugar", name: "Caster Sugar", amount: 75, unit: "g", swap: "Use fine granulated white sugar" },
      { id: "cream", name: "Berry Jam / Cream", amount: 60, unit: "g", swap: "Use dark chocolate ganache or lemon curd" },
    ],
    steps: [
      { title: "Sift almond & icing sugar", text: "Sift dry ingredients twice so shells bake glass-smooth.", cue: "Visual cue: Fine, clump-free powder" },
      { title: "Whip stiff meringue", text: "Whip whites/aquafaba with sugar to glossy stiff peaks.", cue: "Visual cue: Stiff, shiny bird's-beak peak" },
      { title: "Macaronage & rest", text: "Fold dry mix until batter flows like slow lava, pipe & rest 30 min.", cue: "Visual cue: Dry matte skin to touch before oven" },
      { title: "Bake at 150°C (300°F)", text: "Bake 14–16 min until ruffled feet form and shells don't wobble.", cue: "Visual cue: Smooth dome, crisp ruffled base" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "92%", title: "Meringue looks dull & under-whipped", detail: "Soft slumped peaks won't hold macaron structure.", texture: "Foamy", colour: "Translucent", consistency: "Too loose", correction: "Whip 90 seconds longer on medium-high until glossy and stiff.", reminders: ["Ensure bowl is 100% grease-free", "Did you add caster sugar gradually?"] },
      batter: { severity: "critical", confidence: "93%", title: "Batter is over-folded & runny", detail: "Flows too fast off the spatula, which causes flat crackly shells.", texture: "Too fluid", colour: "Glossy", consistency: "Over-macaronaged", correction: "Pipe smaller rounds immediately and rest 40 minutes to build a thicker skin.", reminders: ["Stop folding at slow figure-8 ribbon"] },
      baking: { severity: "warning", confidence: "90%", title: "Shells cracking on top", detail: "Trapped steam broke through because skin wasn't dry or oven is too hot.", texture: "Cracked dome", colour: "Browning", consistency: "Too hot", correction: "Crack oven door 10 seconds to vent steam and lower temp by 10°C.", reminders: ["Did shells feel dry before baking?"] },
      finished: { severity: "ok", confidence: "96%", title: "Crisp domes with ruffled feet", detail: "Smooth satin shells ready for berry filling.", texture: "Crisp shell, chewy inside", colour: "Rosy matte", consistency: "Balanced", correction: "Cool completely, pipe filling, and mature 12 hours in fridge.", reminders: ["Peel off parchment only when cool"] },
    },
  },
  {
    id: "red_velvet",
    name: "Red Velvet Cupcakes",
    emoji: "🧁",
    image: "assets/red_velvet.svg",
    category: "cakes",
    description: "Velvety crimson crumb with tangy cream cheese swirl.",
    baseYield: 12,
    unit: "cupcakes",
    prepTime: "35 min",
    presets: [
      { label: "Half (6)", mult: 0.5 },
      { label: "Dozen (12)", mult: 1 },
    ],
    ingredients: [
      { id: "flour", name: "All-Purpose Flour", amount: 160, unit: "g", swap: "Use cake flour for extra tender crumb" },
      { id: "cocoa", name: "Cocoa Powder", amount: 15, unit: "g", swap: "Use Dutch-process cocoa" },
      { id: "white_sugar", name: "Sugar", amount: 150, unit: "g", swap: "Use superfine sugar" },
      { id: "milk", name: "Buttermilk", amount: 120, unit: "ml", swap: "Use 120ml milk + 1 tsp lemon juice or vinegar" },
      { id: "oil", name: "Neutral Oil", amount: 80, unit: "ml", swap: "Use melted butter" },
      { id: "egg", name: "Egg", amount: 1, unit: "large", role: "binder", swap: "Use 60g yogurt" },
      { id: "baking_soda", name: "Baking Soda + Vinegar", amount: 0.5, unit: "tsp", swap: "Use 1.5 tsp baking powder" },
      { id: "cream_cheese", name: "Cream Cheese Frosting", amount: 180, unit: "g", swap: "Use whipped vanilla buttercream" },
    ],
    steps: [
      { title: "Whisk dry cocoa & flour", text: "Sift flour, cocoa, and salt together.", cue: "Visual cue: Pale cocoa-tinted flour" },
      { title: "Emulsify wet & crimson tint", text: "Whisk oil, sugar, binder, buttermilk, and natural/gel red colour.", cue: "Visual cue: Smooth ruby-red liquid" },
      { title: "Fold & activate soda", text: "Fold dry mix in, then stir in baking soda + vinegar fizz.", cue: "Visual cue: Velvety crimson batter" },
      { title: "Bake at 175°C (350°F)", text: "Bake 18–20 minutes until centers spring back, then frost cool.", cue: "Visual cue: Even ruby domes" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "89%", title: "Oil separating from buttermilk", detail: "Cold dairy caused fat droplets to pool on top.", texture: "Oily", colour: "Streaked red", consistency: "Split", correction: "Whisk briskly for 30 seconds until creamy and unified.", reminders: ["Use room-temp buttermilk"] },
      batter: { severity: "warning", confidence: "91%", title: "Batter looks brownish instead of crimson", detail: "Excess cocoa or too little acid dulled the red hue.", texture: "Smooth", colour: "Muddy brown-red", consistency: "Good flow", correction: "Add 1/2 tsp vinegar and a touch more red tint before scooping.", reminders: ["Did you put sugar in it?", "Did you add baking soda + vinegar?"] },
      baking: { severity: "ok", confidence: "94%", title: "Even cupcake rise", detail: "Centers puffing cleanly without spilling over liners.", texture: "Fine crumb", colour: "Deep crimson", consistency: "Setting evenly", correction: "Check with toothpick at 18 min.", reminders: ["Cool completely before frosting"] },
      finished: { severity: "ok", confidence: "96%", title: "Plush velvet crumb", detail: "Moist ruby sponge topped with satin cream cheese swirl.", texture: "Velvety & moist", colour: "Rich crimson", consistency: "Tender", correction: "Pipe chilled frosting and dust with reserved crumbs.", reminders: ["Keep frosted cupcakes chilled"] },
    },
  },
  {
    id: "banana_bread",
    name: "Walnut Banana Bread",
    emoji: "🍌",
    image: "assets/banana_bread.svg",
    category: "cakes",
    description: "Caramelized, moist loaf studded with toasted walnuts.",
    baseYield: 8,
    unit: "slices",
    prepTime: "55 min",
    presets: [
      { label: "Mini Loaf (4)", mult: 0.5 },
      { label: "Standard Loaf (8)", mult: 1 },
    ],
    ingredients: [
      { id: "bananas", name: "Ripe Bananas", amount: 3, unit: "medium", swap: "Use 300g unsweetened applesauce + extra cinnamon" },
      { id: "butter", name: "Melted Butter", amount: 75, unit: "g", swap: "Use melted coconut oil or neutral oil" },
      { id: "brown_sugar", name: "Brown Sugar", amount: 100, unit: "g", swap: "Use white sugar or maple syrup" },
      { id: "egg", name: "Egg", amount: 1, unit: "large", role: "binder", swap: "Use 1/4 cup yogurt (bananas already bind well)" },
      { id: "flour", name: "All-Purpose Flour", amount: 190, unit: "g", swap: "Use whole wheat pastry flour or oat flour" },
      { id: "baking_soda", name: "Baking Soda", amount: 1, unit: "tsp", swap: "Use 2.5 tsp baking powder" },
      { id: "walnuts", name: "Chopped Walnuts", amount: 70, unit: "g", swap: "Use pecans, almonds, or chocolate chips" },
    ],
    steps: [
      { title: "Mash ripe bananas", text: "Mash spotted bananas until mostly smooth with tiny bits.", cue: "Visual cue: Glossy, fragrant puree" },
      { title: "Stir butter, sugar & binder", text: "Whisk in melted butter, brown sugar, and binder.", cue: "Visual cue: Warm caramel-toned liquid" },
      { title: "Fold flour & walnuts", text: "Fold flour, baking soda, and walnuts just until streaks vanish.", cue: "Visual cue: Thick, chunky batter" },
      { title: "Bake at 175°C (350°F)", text: "Bake 45–50 minutes until deep golden with a center crack.", cue: "Visual cue: Caramelized split crust" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "88%", title: "Under-mashed banana chunks", detail: "Large fruit lumps create wet pockets in the finished loaf.", texture: "Chunky", colour: "Pale yellow", consistency: "Uneven", correction: "Mash another 30 seconds with a fork before adding flour.", reminders: ["Use spotty overripe bananas for sweetness"] },
      batter: { severity: "warning", confidence: "91%", title: "Batter looks too dense & dry", detail: "Dry bananas or extra flour made the batter paste-like.", texture: "Heavy paste", colour: "Dull tan", consistency: "Over-thick", correction: "Fold in 2 tbsp milk or yogurt until it drops thickly off a spoon.", reminders: ["Did you put brown sugar in it?", "Did you add baking soda?"] },
      baking: { severity: "critical", confidence: "92%", title: "Top browning fast while center is wet", detail: "Loaf tins trap moisture in the core while crust darkens.", texture: "Dark crust", colour: "Deep mahogany", consistency: "Raw core", correction: "Tent loosely with foil and bake 12 minutes more.", reminders: ["Test deep center with skewer"] },
      finished: { severity: "ok", confidence: "96%", title: "Golden split-top banana loaf", detail: "Caramelized crust with tender walnut-studded crumb.", texture: "Moist & tender", colour: "Warm amber", consistency: "Set through", correction: "Cool 15 minutes before slicing.", reminders: ["Ready to slice"] },
    },
  },
  {
    id: "tiramisu",
    name: "Classic Tiramisu",
    emoji: "☕",
    image: "assets/tiramisu.svg",
    category: "chilled",
    description: "Espresso-kissed layers with whipped mascarpone cloud.",
    baseYield: 6,
    unit: "portions",
    prepTime: "25 min + chill",
    presets: [
      { label: "For 3", mult: 0.5 },
      { label: "8x8 Dish (6)", mult: 1 },
    ],
    ingredients: [
      { id: "mascarpone", name: "Mascarpone Cheese", amount: 250, unit: "g", swap: "Use whipped cream cheese + 2 tbsp heavy cream" },
      { id: "cream", name: "Heavy Whipping Cream", amount: 200, unit: "ml", swap: "Use chilled coconut cream" },
      { id: "white_sugar", name: "Sugar", amount: 70, unit: "g", swap: "Use powdered sugar or maple syrup" },
      { id: "ladyfingers", name: "Ladyfinger Biscuits", amount: 18, unit: "biscuits", swap: "Use sponge cake strips" },
      { id: "espresso", name: "Strong Brewed Espresso", amount: 180, unit: "ml", swap: "Use decaf coffee or chicory brew" },
      { id: "cocoa", name: "Cocoa Powder (dusting)", amount: 15, unit: "g", swap: "Use grated dark chocolate" },
    ],
    steps: [
      { title: "Whip mascarpone & cream", text: "Whip mascarpone, cream, and sugar to soft cloud-like peaks.", cue: "Visual cue: Smooth, fluffy ivory cream" },
      { title: "Quick-dip biscuits", text: "Dip ladyfingers 1 second per side in cooled espresso (never soak!).", cue: "Visual cue: Damp exterior, firm core" },
      { title: "Layer & chill 4 hours", text: "Alternate espresso biscuits and mascarpone cream, then chill.", cue: "Visual cue: Clean distinct layers" },
      { title: "Dust with cocoa", text: "Sift cocoa powder generously right before serving.", cue: "Visual cue: Velvety dark cocoa blanket" },
    ],
    diagnostics: {
      mixing: { severity: "critical", confidence: "93%", title: "Mascarpone cream looks curdled", detail: "Over-whipping mascarpone causes butterfat to split into grainy curds.", texture: "Grainy", colour: "Yellowish", consistency: "Broken", correction: "Stop whipping and gently fold in 2 tbsp cold unwhipped cream by hand.", reminders: ["Whip only to soft-medium peaks"] },
      batter: { severity: "warning", confidence: "90%", title: "Coffee pool at bottom of dish", detail: "Biscuits were soaked too long and are weeping espresso.", texture: "Soggy", colour: "Dark liquid pool", consistency: "Watery", correction: "Tilt dish gently to blot excess coffee and chill 6 hours so cream firms up.", reminders: ["Dip 1 second only", "Did you add sugar to cream?"] },
      baking: { severity: "ok", confidence: "95%", title: "No-bake chilling in progress", detail: "Layers are setting cleanly.", texture: "Fluffy", colour: "Ivory & cocoa", consistency: "Firming", correction: "Keep covered in fridge at least 4 hours.", reminders: ["Dust cocoa only at serving time"] },
      finished: { severity: "ok", confidence: "96%", title: "Clean layered tiramisu", detail: "Velvety cocoa top with distinct coffee-mascarpone strata.", texture: "Cloud-soft", colour: "Espresso & ivory", consistency: "Clean scoop", correction: "Slice or spoon chilled and serve!", reminders: ["Ready to serve"] },
    },
  },
  {
    id: "panna_cotta",
    name: "Berry Panna Cotta",
    emoji: "🍮",
    image: "assets/panna_cotta.svg",
    category: "chilled",
    description: "Silky vanilla-cream custard crowned with berry coulis.",
    baseYield: 4,
    unit: "cups",
    prepTime: "15 min + chill",
    presets: [
      { label: "For 2", mult: 0.5 },
      { label: "For 4", mult: 1 },
    ],
    ingredients: [
      { id: "cream", name: "Heavy Cream", amount: 300, unit: "ml", swap: "Use full-fat coconut milk" },
      { id: "milk", name: "Whole Milk", amount: 100, unit: "ml", swap: "Use almond or oat milk" },
      { id: "white_sugar", name: "Sugar", amount: 50, unit: "g", swap: "Use honey or maple syrup" },
      { id: "gelatin", name: "Gelatin / Agar-Agar", amount: 1.5, unit: "tsp", swap: "Use 1 tsp agar-agar powder (simmer 2 min)" },
      { id: "vanilla", name: "Vanilla Extract", amount: 1, unit: "tsp", swap: "Use cardamom or rose water" },
      { id: "berries", name: "Mixed Berries", amount: 120, unit: "g", swap: "Use mango puree or caramel sauce" },
    ],
    steps: [
      { title: "Bloom gelling agent", text: "Sprinkle gelatin/agar over 2 tbsp cold water for 5 minutes.", cue: "Visual cue: Spongy hydrated gel" },
      { title: "Simmer cream & sugar", text: "Warm cream, milk, sugar, and vanilla just until steaming (do not boil).", cue: "Visual cue: Tiny edge bubbles, sugar dissolved" },
      { title: "Dissolve & pour", text: "Stir in bloomed gel until invisible, pour into ramekins, chill 3h.", cue: "Visual cue: Smooth, speck-free cream" },
      { title: "Top with berry coulis", text: "Spoon simmered berries over set custard.", cue: "Visual cue: Gentle wobble, ruby glaze" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "90%", title: "Undissolved gel specks visible", detail: "Gelatin or agar wasn't stirred into hot enough liquid.", texture: "Speckled", colour: "Creamy", consistency: "Uneven", correction: "Warm gently 60 seconds while whisking, then strain through a fine sieve.", reminders: ["Did you bloom the gelatin/agar first?"] },
      batter: { severity: "warning", confidence: "89%", title: "Cream boiled & formed a skin", detail: "Rolling boil can cause milk proteins to scorch or separate.", texture: "Skin on top", colour: "Off-white", consistency: "Thin", correction: "Strain through a mesh sieve into ramekins to remove skin.", reminders: ["Did you put sugar in it?", "Remove from heat before boiling"] },
      baking: { severity: "ok", confidence: "95%", title: "Chilling cleanly", detail: "Surface is smooth and glossy.", texture: "Silky", colour: "Porcelain cream", consistency: "Setting", correction: "Chill at least 3 hours before unmolding.", reminders: ["Dip ramekin 3 sec in warm water to unmold"] },
      finished: { severity: "ok", confidence: "97%", title: "Classic gentle panna cotta wobble", detail: "Silky custard holds its dome with bright berry glaze.", texture: "Silky", colour: "Ivory & ruby", consistency: "Tender wobble", correction: "Serve chilled with fresh berries.", reminders: ["Ready to serve"] },
    },
  },
  {
    id: "waffles",
    name: "Crisp Belgian Waffles",
    emoji: "🧇",
    image: "assets/waffles.svg",
    category: "griddle",
    description: "Deep golden pockets, crisp outside and cloud-soft inside.",
    baseYield: 6,
    unit: "waffles",
    prepTime: "20 min",
    presets: [
      { label: "For 3", mult: 0.5 },
      { label: "Standard (6)", mult: 1 },
    ],
    ingredients: [
      { id: "flour", name: "All-Purpose Flour", amount: 180, unit: "g", swap: "Use oat flour + 1 tbsp cornstarch for crispness" },
      { id: "white_sugar", name: "Sugar", amount: 30, unit: "g", swap: "Use brown sugar or honey" },
      { id: "baking_powder", name: "Baking Powder", amount: 2, unit: "tsp", swap: "Use 1/2 tsp baking soda + 1 tbsp lemon juice" },
      { id: "milk", name: "Milk", amount: 220, unit: "ml", swap: "Use oat or almond milk" },
      { id: "butter", name: "Melted Butter", amount: 65, unit: "g", swap: "Use neutral oil or melted coconut oil" },
      { id: "egg", name: "Egg", amount: 1, unit: "large", role: "binder", swap: "Use 3 tbsp yogurt + 1 tbsp cornstarch" },
    ],
    steps: [
      { title: "Whisk dry ingredients", text: "Combine flour, sugar, baking powder, and pinch of salt.", cue: "Visual cue: Aerated dry mix" },
      { title: "Whisk wet & combine", text: "Stir milk, melted butter, and binder into dry until smoothish.", cue: "Visual cue: Thick, glossy batter" },
      { title: "Cook in hot waffle iron", text: "Pour into preheated oiled iron; cook 4–5 min until steam slows.", cue: "Visual cue: Crisp golden ridges" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "89%", title: "Butter clumping in cold milk", detail: "Hot melted butter solidified into tiny flakes when hitting cold milk.", texture: "Flecks", colour: "Cream", consistency: "Slightly grainy", correction: "Warm the bowl slightly or whisk briskly; it will melt cleanly on the iron.", reminders: ["Use room-temp milk"] },
      batter: { severity: "warning", confidence: "91%", title: "Batter is too thin for crisp pockets", detail: "Thin batter yields limp pancakes-shaped waffles.", texture: "Runny", colour: "Pale", consistency: "Too liquid", correction: "Whisk in 2 tbsp flour and 1 tsp cornstarch for crunch.", reminders: ["Did you add baking powder?", "Did you put sugar in it?"] },
      baking: { severity: "critical", confidence: "92%", title: "Waffle sticking & tearing when opened", detail: "Opened too early before crust set, or iron wasn't hot/greased.", texture: "Torn", colour: "Pale golden", consistency: "Underset", correction: "Close iron and cook 90 seconds more until steam stops escaping.", reminders: ["Wait until steam subsides before lifting lid"] },
      finished: { severity: "ok", confidence: "96%", title: "Crisp golden Belgian waffles", detail: "Deep pockets and toasted caramel exterior.", texture: "Crisp outside, airy inside", colour: "Deep golden", consistency: "Set", correction: "Serve immediately or keep crisp on a wire rack.", reminders: ["Top with butter & berries"] },
    },
  },
  {
    id: "fruit_tart",
    name: "Glazed Berry Tart",
    emoji: "🍓",
    image: "assets/fruit_tart.svg",
    category: "griddle",
    description: "Buttery shortcrust shell with vanilla custard and berries.",
    baseYield: 8,
    unit: "slices",
    prepTime: "45 min",
    presets: [
      { label: "Mini Tarts (4)", mult: 0.5 },
      { label: "9-inch Tart (8)", mult: 1 },
    ],
    ingredients: [
      { id: "flour", name: "All-Purpose Flour", amount: 180, unit: "g", swap: "Use almond-oat blend for gluten-free crust" },
      { id: "butter", name: "Cold Butter", amount: 100, unit: "g", swap: "Use chilled coconut oil" },
      { id: "powdered_sugar", name: "Powdered Sugar", amount: 50, unit: "g", swap: "Use fine white sugar" },
      { id: "milk", name: "Milk (for custard)", amount: 250, unit: "ml", swap: "Use oat or almond milk" },
      { id: "egg", name: "Egg Yolk", amount: 2, unit: "yolks", role: "binder", swap: "Use 2 tbsp cornstarch + pinch of turmeric for colour" },
      { id: "berries", name: "Fresh Berries", amount: 220, unit: "g", swap: "Use sliced peaches or kiwi" },
    ],
    steps: [
      { title: "Rub cold butter into flour", text: "Cut cold butter into flour and sugar until sandy, then press into tin.", cue: "Visual cue: Pea-sized butter crumbs" },
      { title: "Blind bake crust", text: "Chill shell 15 min, then bake at 180°C for 18–20 min until golden.", cue: "Visual cue: Crisp sandy-gold shell" },
      { title: "Simmer vanilla custard", text: "Whisk milk, sugar, binder/cornstarch until thick and glossy.", cue: "Visual cue: Pudding-thick ribbon" },
      { title: "Assemble & glaze", text: "Spread cool custard in shell and crown with fresh berries.", cue: "Visual cue: Jewel-like glazed berries" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "90%", title: "Pastry dough is greasy & warm", detail: "Butter melted into the flour, which will make a tough, shrinking crust.", texture: "Greasy paste", colour: "Yellowish", consistency: "Too soft", correction: "Wrap and chill the dough 25 minutes before pressing into the tart pan.", reminders: ["Keep butter cold"] },
      batter: { severity: "warning", confidence: "91%", title: "Custard looks lumpy or thin", detail: "Cornstarch/yolks heated unevenly or not brought to a full simmer.", texture: "Lumpy", colour: "Pale yellow", consistency: "Thin", correction: "Whisk vigorously over low heat for 60 sec, then pass through a sieve.", reminders: ["Did you put sugar in the custard?"] },
      baking: { severity: "critical", confidence: "92%", title: "Tart sides shrinking down pan", detail: "Dough was stretched or not chilled before blind baking.", texture: "Shrunk rim", colour: "Golden", consistency: "Slumped", correction: "Press edges gently back up while warm, or chill unbaked shells longer next time.", reminders: ["Dock bottom with fork before baking"] },
      finished: { severity: "ok", confidence: "96%", title: "Crisp shell & jewel-bright berries", detail: "Clean sliceable custard and golden shortcrust.", texture: "Crisp & creamy", colour: "Golden & ruby", consistency: "Set", correction: "Chill 30 minutes before slicing cleanly.", reminders: ["Ready to serve"] },
    },
  },
  {
    id: "gulab_jamun",
    name: "Gulab Jamun",
    emoji: "🟤",
    image: "assets/gulab_jamun.svg",
    category: "mithai",
    description: "Melt-in-mouth milk dumplings soaked in cardamom rose syrup.",
    baseYield: 12,
    unit: "jamuns",
    prepTime: "35 min",
    presets: [
      { label: "Small (6)", mult: 0.5 },
      { label: "Standard (12)", mult: 1 },
      { label: "Festive (24)", mult: 2 },
    ],
    ingredients: [
      { id: "milk_powder", name: "Milk Powder (or Khoya)", amount: 120, unit: "g", swap: "Use 200g grated khoya/mawa" },
      { id: "flour", name: "All-Purpose Flour", amount: 35, unit: "g", swap: "Use 2 tbsp semolina + 2 tbsp flour" },
      { id: "butter", name: "Ghee (Clarified Butter)", amount: 20, unit: "g", swap: "Use melted unsalted butter" },
      { id: "milk", name: "Warm Milk", amount: 60, unit: "ml", swap: "Use oat milk or cream" },
      { id: "baking_powder", name: "Baking Powder", amount: 0.25, unit: "tsp", swap: "Use a tiny pinch of baking soda" },
      { id: "white_sugar", name: "Sugar (for syrup)", amount: 200, unit: "g", swap: "Use jaggery or coconut sugar for deeper colour" },
      { id: "cardamom", name: "Cardamom & Rose Water", amount: 1, unit: "tsp", swap: "Use saffron strands or vanilla" },
    ],
    steps: [
      { title: "Simmer cardamom rose syrup", text: "Boil sugar + 200ml water + cardamom 6 minutes until sticky (no string needed).", cue: "Visual cue: Clear, slightly glossy syrup" },
      { title: "Bind soft dough", text: "Rub ghee into milk powder & flour, add warm milk gently without kneading.", cue: "Visual cue: Soft, crack-free smooth dough" },
      { title: "Roll crack-free spheres", text: "Roll into marble-sized balls with lightly greased palms.", cue: "Visual cue: Zero surface cracks" },
      { title: "Fry slow on low heat & soak", text: "Fry in warm (not smoking) ghee until deep mahogany, then soak 1 hour.", cue: "Visual cue: Even chestnut-brown spheres" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "92%", title: "Dough has surface cracks", detail: "Dry milk powder dough will split open when fried.", texture: "Dry & cracked", colour: "Cream", consistency: "Stiff", correction: "Sprinkle 1–2 tsp warm milk and rest 5 minutes, then re-roll gently.", reminders: ["Do not knead hard like bread", "Did you add ghee?"] },
      batter: { severity: "warning", confidence: "90%", title: "Syrup crystallized or too thick", detail: "Over-boiled sugar syrup won't soak into the center of the jamuns.", texture: "Thick/sugary", colour: "Cloudy", consistency: "Over-reduced", correction: "Stir in 3 tbsp warm water + 2 drops lemon juice and warm gently.", reminders: ["Did you add sugar & cardamom?"] },
      baking: { severity: "critical", confidence: "94%", title: "Browning outside while raw dough inside", detail: "Oil/ghee is too hot, scorching the milk solids before heat reaches the core.", texture: "Dark crust", colour: "Very dark brown", consistency: "Raw center", correction: "Turn heat to lowest setting and let ghee cool 2 minutes before the next batch.", reminders: ["Fry slow & steady on low heat"] },
      finished: { severity: "ok", confidence: "97%", title: "Plump, syrup-soaked mahogany jamuns", detail: "Even chestnut colour and soft spongy interior.", texture: "Pillow-soft", colour: "Deep mahogany", consistency: "Juicy", correction: "Garnish with pistachio slivers and serve warm!", reminders: ["Ready to serve"] },
    },
  },
  {
    id: "kheer",
    name: "Saffron Rice Kheer",
    emoji: "🍚",
    image: "assets/kheer.svg",
    category: "mithai",
    description: "Slow-simmered creamy saffron & cardamom rice pudding.",
    baseYield: 4,
    unit: "bowls",
    prepTime: "40 min",
    presets: [
      { label: "For 2", mult: 0.5 },
      { label: "For 4", mult: 1 },
      { label: "Feast (8)", mult: 2 },
    ],
    ingredients: [
      { id: "milk", name: "Full-Fat Milk", amount: 750, unit: "ml", swap: "Use oat milk + coconut milk blend" },
      { id: "rice", name: "Basmati Rice (soaked)", amount: 50, unit: "g", swap: "Use broken vermicelli or quinoa" },
      { id: "white_sugar", name: "Sugar", amount: 65, unit: "g", swap: "Use condensed milk or jaggery (add off heat)" },
      { id: "cardamom", name: "Cardamom & Saffron", amount: 0.5, unit: "tsp", swap: "Use cinnamon + vanilla" },
      { id: "nuts", name: "Almonds & Pistachios", amount: 30, unit: "g", swap: "Use cashews and golden raisins" },
    ],
    steps: [
      { title: "Soak & crush rice slightly", text: "Soak rice 20 minutes and lightly rub between fingers.", cue: "Visual cue: Broken pearly grains" },
      { title: "Simmer milk & rice slowly", text: "Simmer milk on low-medium heat, stirring bottom often until rice is soft.", cue: "Visual cue: Pale saffron-gold cream thickening" },
      { title: "Add sugar, saffron & cardamom", text: "Stir in sugar and saffron only once rice is completely tender.", cue: "Visual cue: Glossy, spoon-coating pudding" },
      { title: "Top with toasted nuts", text: "Serve warm or chilled with slivered pistachios and rose petals.", cue: "Visual cue: Rich golden creaminess" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "88%", title: "Rice added before milk simmered", detail: "Grains may stick to the pan bottom before starch releases.", texture: "Settled grains", colour: "Stark white", consistency: "Thin milk", correction: "Scrape pan bottom with a flat wooden spatula every 2 minutes.", reminders: ["Soak rice 20 min first"] },
      batter: { severity: "critical", confidence: "92%", title: "Milk catching / scorching at bottom", detail: "Brown flecks mean heat is too high and milk solids are sticking.", texture: "Flecks", colour: "Off-white", consistency: "Separating", correction: "Pour immediately into a clean pot WITHOUT scraping the scorched bottom.", reminders: ["Keep flame low", "Add sugar only after rice softens"] },
      baking: { severity: "warning", confidence: "90%", title: "Pudding looks too thick / pasty", detail: "Kheer thickens considerably as it cools.", texture: "Thick porridge", colour: "Golden cream", consistency: "Over-reduced", correction: "Stir in 60ml warm milk to loosen to a velvety pourable texture.", reminders: ["Did you put sugar in it?"] },
      finished: { severity: "ok", confidence: "96%", title: "Velvety saffron-gold kheer", detail: "Tender rice suspended in fragrant cream.", texture: "Creamy & lush", colour: "Warm saffron gold", consistency: "Spoon-coating", correction: "Garnish with pistachios and serve warm or chilled!", reminders: ["Ready to serve"] },
    },
  },
  {
    id: "matcha_latte",
    name: "Iced Matcha Latte",
    emoji: "🍵",
    image: "assets/matcha_latte.svg",
    category: "drinks",
    description: "Ceremonial whisked matcha layered over cold milk and ice.",
    baseYield: 1,
    unit: "glass",
    prepTime: "5 min",
    presets: [
      { label: "1 Glass", mult: 1 },
      { label: "2 Glasses", mult: 2 },
      { label: "4 Glasses", mult: 4 },
    ],
    ingredients: [
      { id: "matcha", name: "Ceremonial Matcha Powder", amount: 2, unit: "tsp", swap: "Use culinary matcha + extra 1 tsp sweetener" },
      { id: "water", name: "Warm Water (75°C)", amount: 60, unit: "ml", swap: "Use warm oat milk for extra creaminess" },
      { id: "milk", name: "Cold Milk", amount: 200, unit: "ml", swap: "Use oat, almond, or soy barista milk" },
      { id: "white_sugar", name: "Honey / Maple Syrup", amount: 1.5, unit: "tbsp", swap: "Use vanilla syrup or cane sugar" },
    ],
    steps: [
      { title: "Sift & whisk matcha", text: "Sift matcha into a bowl, add 75°C water, and whisk in zig-zags until micro-foamed.", cue: "Visual cue: Vibrant jade-green crema, zero clumps" },
      { title: "Sweeten cold milk", text: "Fill glass with ice, sweetener, and cold milk.", cue: "Visual cue: Chilled ivory base" },
      { title: "Pour matcha over ice", text: "Pour whisked matcha slowly over the back of a spoon for clean layers.", cue: "Visual cue: Crisp green-over-white gradient" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "92%", title: "Matcha powder clumping on surface", detail: "Unsifted matcha or boiling water creates bitter dark-green specks.", texture: "Lumpy", colour: "Speckled olive", consistency: "Unblended", correction: "Sift through a fine tea strainer and whisk briskly in a W-motion with 75°C water.", reminders: ["Do not use boiling water", "Sift matcha first"] },
      batter: { severity: "warning", confidence: "90%", title: "Dull brownish-green colour", detail: "Water was too hot, scorching delicate tea leaves.", texture: "Flat, no foam", colour: "Muddy olive", consistency: "Watery", correction: "Add a splash of extra milk and ice to mellow bitterness.", reminders: ["Did you add sweetener?"] },
      baking: { severity: "ok", confidence: "95%", title: "No heat needed — ready to layer", detail: "Matcha crema looks smooth and vibrant.", texture: "Micro-foamed", colour: "Bright jade", consistency: "Smooth", correction: "Pour gently over iced milk now.", reminders: ["Stir before sipping"] },
      finished: { severity: "ok", confidence: "97%", title: "Café-grade layered iced matcha", detail: "Vibrant jade top with silky milk gradient.", texture: "Silky micro-foam", colour: "Vibrant jade & cream", consistency: "Balanced", correction: "Serve immediately with a straw!", reminders: ["Ready to sip"] },
    },
  },
  {
    id: "iced_latte",
    name: "Iced Caramel Latte",
    emoji: "🧋",
    image: "assets/iced_latte.svg",
    category: "drinks",
    description: "Double-shot espresso swirled with chilled milk and caramel.",
    baseYield: 1,
    unit: "glass",
    prepTime: "5 min",
    presets: [
      { label: "1 Glass", mult: 1 },
      { label: "2 Glasses", mult: 2 },
      { label: "4 Glasses", mult: 4 },
    ],
    ingredients: [
      { id: "espresso", name: "Double Espresso (or Strong Coffee)", amount: 60, unit: "ml", swap: "Dissolve 2 tsp instant espresso in 60ml hot water" },
      { id: "milk", name: "Cold Milk", amount: 220, unit: "ml", swap: "Use oat or almond barista milk" },
      { id: "caramel", name: "Caramel Syrup", amount: 2, unit: "tbsp", swap: "Use brown sugar + pinch of salt" },
    ],
    steps: [
      { title: "Pull espresso & melt caramel", text: "Swirl hot espresso with caramel syrup so it dissolves completely.", cue: "Visual cue: Glossy hazelnut crema" },
      { title: "Build iced milk glass", text: "Fill tall glass with ice and cold milk.", cue: "Visual cue: Frosted cold glass" },
      { title: "Pour espresso & swirl", text: "Pour espresso over ice and watch the marbled ribbons.", cue: "Visual cue: Caramel-mahogany ribbons" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "89%", title: "Caramel sank to bottom undissolved", detail: "Thick syrup won't dissolve in cold milk.", texture: "Thick bottom layer", colour: "Separated", consistency: "Uneven", correction: "Always dissolve syrup into hot espresso first, or stir vigorously with a long spoon.", reminders: ["Dissolve caramel in hot shot"] },
      batter: { severity: "warning", confidence: "90%", title: "Watery & pale coffee colour", detail: "Hot espresso melted too much ice or coffee ratio is too weak.", texture: "Thin", colour: "Pale beige", consistency: "Diluted", correction: "Add an extra half-shot of espresso or 1/2 tsp instant coffee dissolved in 1 tbsp warm water.", reminders: ["Use large ice cubes", "Did you add caramel?"] },
      baking: { severity: "ok", confidence: "95%", title: "Ready to pour", detail: "Espresso crema is rich and aromatic.", texture: "Velvety crema", colour: "Deep mahogany", consistency: "Balanced", correction: "Pour over iced milk and top with cold foam.", reminders: ["Enjoy chilled"] },
      finished: { severity: "ok", confidence: "96%", title: "Barista-style iced caramel latte", detail: "Rich espresso marbling with creamy cold foam.", texture: "Creamy & crisp", colour: "Golden caramel swirl", consistency: "Balanced", correction: "Drizzle extra caramel on foam and serve!", reminders: ["Ready to sip"] },
    },
  },
  {
    id: "hot_chocolate",
    name: "Thick French Hot Chocolate",
    emoji: "☕",
    image: "assets/hot_chocolate.svg",
    category: "drinks",
    description: "Velvety melted dark chocolate café-style chocolat chaud.",
    baseYield: 2,
    unit: "mugs",
    prepTime: "10 min",
    presets: [
      { label: "1 Mug", mult: 0.5 },
      { label: "2 Mugs", mult: 1 },
      { label: "4 Mugs", mult: 2 },
    ],
    ingredients: [
      { id: "milk", name: "Whole Milk", amount: 350, unit: "ml", swap: "Use oat milk or almond milk" },
      { id: "cream", name: "Heavy Cream", amount: 60, unit: "ml", swap: "Use coconut cream" },
      { id: "dark_choc", name: "Chopped Dark Chocolate", amount: 115, unit: "g", swap: "Use 35g cocoa powder + 2 tbsp sugar + 1 tsp cornstarch" },
      { id: "white_sugar", name: "Brown / White Sugar", amount: 1.5, unit: "tbsp", swap: "Use maple syrup" },
      { id: "vanilla", name: "Vanilla & Pinch of Salt", amount: 0.5, unit: "tsp", swap: "Use cinnamon or espresso pinch" },
    ],
    steps: [
      { title: "Simmer milk & cream", text: "Warm milk, cream, and sugar until steaming at the edges.", cue: "Visual cue: Tiny perimeter bubbles" },
      { title: "Melt chopped chocolate", text: "Remove from heat, add dark chocolate, wait 1 min, then whisk smooth.", cue: "Visual cue: Glossy, spoon-coating mahogany" },
      { title: "Serve with cream or marshmallows", text: "Pour into warm mugs and crown with whipped cream.", cue: "Visual cue: Silky dark sheen" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "91%", title: "Unmelted chocolate flecks", detail: "Milk wasn't hot enough or chocolate chunks were too large.", texture: "Speckled", colour: "Dull brown", consistency: "Thin", correction: "Return to very low heat and whisk continuously for 45 seconds until glossy.", reminders: ["Chop chocolate finely before melting"] },
      batter: { severity: "critical", confidence: "93%", title: "Milk scalded or cocoa separating", detail: "Boiling milk causes skin and fat separation.", texture: "Skin / grainy", colour: "Matte", consistency: "Split", correction: "Strain through a fine sieve and whisk in 1 tbsp warm cream off-heat.", reminders: ["Never let milk reach a rolling boil", "Did you add a pinch of salt?"] },
      baking: { severity: "ok", confidence: "95%", title: "Silky steaming texture", detail: "Thick, glossy chocolat chaud consistency.", texture: "Velvety", colour: "Deep mahogany", consistency: "Spoon-coating", correction: "Pour into mugs right away.", reminders: ["Top with marshmallows or cream"] },
      finished: { severity: "ok", confidence: "97%", title: "Rich Parisian hot chocolate", detail: "Mirror-glossy chocolate topped with soft cream.", texture: "Lush & velvety", colour: "Dark cocoa", consistency: "Rich & thick", correction: "Serve warm!", reminders: ["Ready to sip"] },
    },
  },
  {
    id: "chai_latte",
    name: "Spiced Masala Chai Latte",
    emoji: "🫖",
    image: "assets/chai_latte.svg",
    category: "drinks",
    description: "Fragrant cardamom, ginger & cinnamon black tea with frothy milk.",
    baseYield: 2,
    unit: "cups",
    prepTime: "12 min",
    presets: [
      { label: "1 Cup", mult: 0.5 },
      { label: "2 Cups", mult: 1 },
      { label: "4 Cups", mult: 2 },
    ],
    ingredients: [
      { id: "water", name: "Water", amount: 180, unit: "ml", swap: "Filtered water" },
      { id: "tea", name: "Assam Black Tea Leaves", amount: 2, unit: "tbsp", swap: "Use 2–3 black tea bags" },
      { id: "cardamom", name: "Crushed Cardamom, Ginger & Cinnamon", amount: 1.5, unit: "tsp", swap: "Use 1 tsp chai spice blend" },
      { id: "milk", name: "Whole Milk", amount: 240, unit: "ml", swap: "Use oat milk (froths best)" },
      { id: "white_sugar", name: "Sugar / Jaggery", amount: 2, unit: "tbsp", swap: "Use honey or maple syrup" },
    ],
    steps: [
      { title: "Simmer spices in water", text: "Boil crushed ginger, cardamom, and cinnamon in water 3 minutes.", cue: "Visual cue: Fragrant amber spice broth" },
      { title: "Steep black tea & milk", text: "Add black tea, milk, and sugar; bring to a gentle frothy boil twice.", cue: "Visual cue: Rich caramel-tan foam rising" },
      { title: "Strain & froth", text: "Strain into cups and dust with cinnamon.", cue: "Visual cue: Warm spiced caramel colour" },
    ],
    diagnostics: {
      mixing: { severity: "warning", confidence: "89%", title: "Tea looks pale & weak", detail: "Milk was added before tea and spices infused in water.", texture: "Thin", colour: "Milky beige", consistency: "Watery", correction: "Simmer on medium-low for 2 extra minutes so Assam tea deepens to caramel-tan.", reminders: ["Simmer spices in water first"] },
      batter: { severity: "critical", confidence: "92%", title: "Milk boiling over / scorching", detail: "High heat causes milk proteins to foam rapidly and stick.", texture: "Heavy foam", colour: "Pale tan", consistency: "Boiling over", correction: "Lift pot off burner immediately, lower flame, and stir gently.", reminders: ["Watch closely once milk is added", "Did you add sugar/jaggery?"] },
      baking: { severity: "ok", confidence: "95%", title: "Aromatic simmer complete", detail: "Deep caramel-amber colour with gentle froth.", texture: "Frothy", colour: "Warm caramel", consistency: "Rich", correction: "Strain through a fine tea strainer into warm cups.", reminders: ["Dust with cinnamon"] },
      finished: { severity: "ok", confidence: "97%", title: "Balanced spiced masala chai", detail: "Rich caramel hue with velvety micro-foam.", texture: "Silky & frothy", colour: "Warm caramel", consistency: "Full-bodied", correction: "Serve piping hot!", reminders: ["Ready to sip"] },
    },
  },
];

// Dietary adaptation rules applied dynamically when generating a recipe
const DIET_RULES = {
  classic: {
    label: "Classic (With Egg)",
    note: "Traditional proportions for rich flavor and structure.",
    transformIngredient: (ing) => ing,
  },
  eggless: {
    label: "Eggless",
    note: "Egg replaced with yogurt/flax binder for tender egg-free results.",
    transformIngredient: (ing) => {
      if (ing.role === "binder") {
        return {
          ...ing,
          name: "Greek Yogurt (or Flax Egg)",
          amount: Math.round(ing.amount * 55),
          unit: "g",
          swapNote: "Eggless binder",
          swap: "Use 1 tbsp ground flax + 3 tbsp warm water, or 60g unsweetened applesauce per serving",
        };
      }
      return ing;
    },
  },
  protein: {
    label: "High-Protein",
    note: "Boosted with protein powder & Greek yogurt while keeping moisture balanced.",
    extraIngredients: [
      { id: "protein_powder", name: "Vanilla / Chocolate Protein Powder", amount: 45, unit: "g", swapNote: "Protein boost", swap: "Use unflavored whey/plant isolate or 3 tbsp PB2 powder" },
      { id: "greek_yogurt", name: "Greek Yogurt (for moisture)", amount: 60, unit: "g", swapNote: "Prevents dry protein bake", swap: "Use silken tofu or 45ml extra milk" },
    ],
    transformIngredient: (ing) => {
      if (ing.id === "flour") {
        return { ...ing, amount: Math.max(40, Math.round(ing.amount * 0.72)), swapNote: "Reduced to balance protein powder" };
      }
      if (ing.id === "white_sugar" || ing.id === "brown_sugar") {
        return { ...ing, amount: Math.round(ing.amount * 0.75), swapNote: "25% reduced sugar" };
      }
      return ing;
    },
  },
  vegan: {
    label: "Vegan / Dairy-Free",
    note: "100% plant-based using plant butter, oat/almond milk, and flax binder.",
    transformIngredient: (ing) => {
      if (ing.role === "binder") {
        return {
          ...ing,
          name: "Flax Egg (1 tbsp flax + 3 tbsp water)",
          amount: ing.amount,
          unit: "flax egg(s)",
          swapNote: "Vegan binder",
          swap: "Use 60g mashed banana, 60g unsweetened applesauce, or 45ml aquafaba",
        };
      }
      if (ing.id === "butter") {
        return { ...ing, name: "Vegan Plant Butter / Coconut Oil", swapNote: "Dairy-free", swap: "Use cold-pressed olive/sunflower oil (85% by weight)" };
      }
      if (ing.id === "milk") {
        return { ...ing, name: "Vegan Milk (Oat / Almond / Soy)", swapNote: "Dairy-free", swap: "Use light coconut milk or cashew milk 1:1" };
      }
      if (ing.id === "cream") {
        return { ...ing, name: "Chilled Coconut Cream", swapNote: "Dairy-free", swap: "Use blended soaked cashews + oat milk" };
      }
      if (ing.id === "cream_cheese") {
        return { ...ing, name: "Vegan Cream Cheese", swapNote: "Dairy-free", swap: "Use blended silken tofu + 1 tbsp lemon juice + 1 tbsp coconut oil" };
      }
      if (ing.id === "yogurt") {
        return { ...ing, name: "Plant-Based Yogurt", swapNote: "Dairy-free", swap: "Use coconut yogurt or silken tofu" };
      }
      return ing;
    },
  },
};

const SUGAR_IDS = new Set(["white_sugar", "brown_sugar", "powdered_sugar"]);
const FAT_IDS = new Set(["butter", "oil"]);
const LIQUID_IDS = new Set(["milk", "cream", "yogurt", "water", "espresso"]);
const DRY_IDS = new Set(["flour", "cocoa", "baking_soda", "baking_powder", "salt", "oats", "almond_flour", "cornstarch", "milk_powder", "rice_flour"]);

function getPantryGroups(dessert, diet) {
  const dietRule = DIET_RULES[diet] || DIET_RULES.classic;
  const groups = [
    { key: "step1", title: "Step 1 — Fats & Sweeteners (Mixed First)", items: [] },
    { key: "step2", title: "Step 2 — Binders, Liquids & Aromatics", items: [] },
    { key: "step3", title: "Step 3 — Dry Base & Leaveners", items: [] },
    { key: "step4", title: "Step 4 — Mix-ins, Fruit & Toppings", items: [] },
  ];

  const seenIds = new Set();
  const pushUnique = (groupIdx, item) => {
    if (seenIds.has(item.id)) return;
    seenIds.add(item.id);
    groups[groupIdx].items.push(item);
  };

  let hasFat = false;
  let hasSugar = false;
  let hasMilk = false;
  let hasFlour = false;
  let baseFatAmt = 100;
  let baseSugarAmt = 100;
  let baseMilkAmt = 200;
  let baseFlourAmt = 150;

  dessert.ingredients.forEach((raw) => {
    const ing = { ...dietRule.transformIngredient(raw) };

    if (FAT_IDS.has(raw.id)) {
      hasFat = true;
      baseFatAmt = ing.amount;
      pushUnique(0, { ...ing, family: "fat" });
    } else if (SUGAR_IDS.has(raw.id)) {
      hasSugar = true;
      baseSugarAmt = Math.max(baseSugarAmt, ing.amount);
      pushUnique(0, { ...ing, family: "sugar" });
    } else if (raw.role === "binder" || LIQUID_IDS.has(raw.id) || raw.id === "vanilla" || raw.id === "cardamom" || raw.id === "lemon" || raw.id === "lime") {
      if (raw.id === "milk" || raw.id === "cream") {
        hasMilk = true;
        baseMilkAmt = ing.amount;
      }
      pushUnique(1, { ...ing, family: raw.role === "binder" ? "binder" : (raw.id === "milk" || raw.id === "cream" ? "milk" : "other") });
    } else if (DRY_IDS.has(raw.id)) {
      if (raw.id === "flour") {
        hasFlour = true;
        baseFlourAmt = ing.amount;
      }
      pushUnique(2, { ...ing, family: raw.id === "flour" ? "flour" : "dry" });
    } else {
      pushUnique(3, { ...ing, family: "mixin" });
    }
  });

  // Add grouped fat alternatives right next to butter/oil
  if (hasFat) {
    if (diet !== "vegan") {
      pushUnique(0, { id: "alt_ghee", name: "Pure Ghee", amount: Math.max(10, Math.round(baseFatAmt * 0.85)), unit: "g", swapNote: "Ghee (85% weight)", family: "fat", swap: "Use butter or neutral oil" });
    }
    pushUnique(0, { id: "alt_coconut_oil", name: "Coconut Oil", amount: Math.max(10, Math.round(baseFatAmt * 0.85)), unit: "ml", swapNote: "85% volume swap", family: "fat", swap: "Use neutral oil or butter" });
    pushUnique(0, { id: "alt_neutral_oil", name: "Neutral Oil (Sunflower / Canola)", amount: Math.max(10, Math.round(baseFatAmt * 0.85)), unit: "ml", swapNote: "85% volume swap", family: "fat", swap: "Use coconut oil or olive oil" });
    pushUnique(0, { id: "alt_olive_oil", name: "Light Olive Oil", amount: Math.max(10, Math.round(baseFatAmt * 0.85)), unit: "ml", swapNote: "85% volume swap", family: "fat", swap: "Use neutral oil" });
    if (diet !== "vegan") {
      pushUnique(0, { id: "alt_vegan_butter", name: "Vegan Plant Butter", amount: baseFatAmt, unit: "g", swapNote: "Dairy-free 1:1 butter", family: "fat", swap: "Use coconut oil" });
    }
  }

  // Add grouped sweetener alternatives right next to sugar
  if (hasSugar) {
    pushUnique(0, { id: "alt_monk_fruit", name: "Monk Fruit (1:1)", amount: baseSugarAmt, unit: "g", swapNote: "Zero-glycemic 1:1 swap", family: "sugar", swap: "Use stevia or erythritol" });
    pushUnique(0, { id: "alt_jaggery", name: "Jaggery (Gur)", amount: baseSugarAmt, unit: "g", swapNote: "Unrefined caramel sweetener", family: "sugar", swap: "Use coconut sugar" });
    pushUnique(0, { id: "alt_coconut_sugar", name: "Coconut Sugar", amount: baseSugarAmt, unit: "g", swapNote: "Unrefined 1:1 brown swap", family: "sugar", swap: "Use jaggery or brown sugar" });
    pushUnique(0, { id: "alt_sugarfree", name: "Sugar-Free / Stevia", amount: Math.max(10, Math.round(baseSugarAmt * 0.5)), unit: "g", swapNote: "Low-calorie sweetener", family: "sugar", swap: "Use monk fruit 1:1" });
    pushUnique(0, { id: "alt_maple", name: "Maple Syrup", amount: Math.max(15, Math.round(baseSugarAmt * 0.75)), unit: "ml", swapNote: "Liquid sweetener (reduce milk 1 tbsp)", family: "sugar", swap: "Use date syrup" });
    pushUnique(0, { id: "alt_date_syrup", name: "Date Syrup", amount: Math.max(15, Math.round(baseSugarAmt * 0.75)), unit: "ml", swapNote: "Fruit-based liquid sweetener", family: "sugar", swap: "Use maple syrup" });
    if (diet !== "vegan") {
      pushUnique(0, { id: "alt_honey", name: "Raw Honey", amount: Math.max(15, Math.round(baseSugarAmt * 0.75)), unit: "ml", swapNote: "Natural liquid sweetener", family: "sugar", swap: "Use maple syrup" });
    }
  }

  // Keep fats grouped together first, then sugars grouped together in Step 1
  const step1Fats = groups[0].items.filter((i) => i.family === "fat");
  const step1Sugars = groups[0].items.filter((i) => i.family === "sugar");
  const step1Other = groups[0].items.filter((i) => i.family !== "fat" && i.family !== "sugar");
  groups[0].items = [...step1Fats, ...step1Sugars, ...step1Other];

  // Add grouped binder & vegan milk alternatives in Step 2
  const hasBinder = dessert.ingredients.some((i) => i.role === "binder");
  if (hasBinder && diet === "eggless") {
    pushUnique(1, { id: "alt_flax_egg", name: "Flax Egg", amount: 1, unit: "flax egg", swapNote: "1 tbsp flax + 3 tbsp water", family: "binder", swap: "Use 60g applesauce" });
    pushUnique(1, { id: "alt_chia_egg", name: "Chia Egg", amount: 1, unit: "chia egg", swapNote: "1 tbsp chia + 3 tbsp water", family: "binder", swap: "Use flax egg" });
    pushUnique(1, { id: "alt_applesauce", name: "Unsweetened Applesauce", amount: 60, unit: "g", swapNote: "Eggless fruit binder", family: "binder", swap: "Use mashed banana" });
    pushUnique(1, { id: "alt_banana", name: "Mashed Banana", amount: 60, unit: "g", swapNote: "Natural eggless binder", family: "binder", swap: "Use applesauce" });
  } else if (hasBinder && diet === "vegan") {
    pushUnique(1, { id: "alt_chia_egg", name: "Chia Egg", amount: 1, unit: "chia egg", swapNote: "1 tbsp chia + 3 tbsp water", family: "binder", swap: "Use flax egg" });
    pushUnique(1, { id: "alt_aquafaba", name: "Aquafaba", amount: 45, unit: "ml", swapNote: "Whipped chickpea brine", family: "binder", swap: "Use flax egg" });
    pushUnique(1, { id: "alt_applesauce", name: "Unsweetened Applesauce", amount: 60, unit: "g", swapNote: "Vegan fruit binder", family: "binder", swap: "Use mashed banana" });
    pushUnique(1, { id: "alt_banana", name: "Mashed Banana", amount: 60, unit: "g", swapNote: "Vegan fruit binder", family: "binder", swap: "Use applesauce" });
    pushUnique(1, { id: "alt_silken_tofu", name: "Blended Silken Tofu", amount: 60, unit: "g", swapNote: "High-protein vegan binder", family: "binder", swap: "Use flax egg" });
  }

  if (hasMilk) {
    pushUnique(1, { id: "alt_oat_milk", name: "Oat Milk (Vegan)", amount: baseMilkAmt, unit: "ml", swapNote: "Creamy vegan milk 1:1", family: "milk", swap: "Use almond or soy milk" });
    pushUnique(1, { id: "alt_almond_milk", name: "Almond Milk (Vegan)", amount: baseMilkAmt, unit: "ml", swapNote: "Light vegan milk 1:1", family: "milk", swap: "Use oat milk" });
    pushUnique(1, { id: "alt_soy_milk", name: "Soy Milk (Vegan)", amount: baseMilkAmt, unit: "ml", swapNote: "High-protein vegan milk 1:1", family: "milk", swap: "Use oat milk" });
    pushUnique(1, { id: "alt_coconut_milk", name: "Coconut Milk (Vegan)", amount: baseMilkAmt, unit: "ml", swapNote: "Rich plant milk 1:1", family: "milk", swap: "Use oat milk" });
  }

  // Keep binders grouped together, then milks, then aromatics in Step 2
  const step2Binders = groups[1].items.filter((i) => i.family === "binder");
  const step2Milks = groups[1].items.filter((i) => i.family === "milk");
  const step2Other = groups[1].items.filter((i) => i.family !== "binder" && i.family !== "milk");
  groups[1].items = [...step2Binders, ...step2Milks, ...step2Other];

  // Add protein extras & flour alternatives in Step 3
  if (dietRule.extraIngredients) {
    dietRule.extraIngredients.forEach((extra) => {
      pushUnique(2, { ...extra, family: "protein" });
    });
  }
  if (hasFlour) {
    pushUnique(2, { id: "alt_whole_wheat", name: "Whole Wheat / Atta", amount: baseFlourAmt, unit: "g", swapNote: "Whole grain flour 1:1", family: "flour", swap: "Use all-purpose flour" });
    pushUnique(2, { id: "alt_oat_flour", name: "Oat Flour", amount: baseFlourAmt, unit: "g", swapNote: "Wholesome oat flour 1:1", family: "flour", swap: "Use almond flour" });
    pushUnique(2, { id: "alt_almond_flour", name: "Almond Flour", amount: Math.round(baseFlourAmt * 1.1), unit: "g", swapNote: "Low-carb nutty flour", family: "flour", swap: "Use oat flour" });
    pushUnique(2, { id: "alt_gf_flour", name: "1:1 Gluten-Free Flour", amount: baseFlourAmt, unit: "g", swapNote: "Gluten-free baking blend", family: "flour", swap: "Use oat flour" });
  }

  const step3Flours = groups[2].items.filter((i) => i.family === "flour");
  const step3Other = groups[2].items.filter((i) => i.family !== "flour");
  groups[2].items = [...step3Flours, ...step3Other];

  return groups.filter((g) => g.items.length > 0);
}
