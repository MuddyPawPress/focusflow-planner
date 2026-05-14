import { useState, useEffect, useRef } from "react";

const THEMES = {
  calm: {
    name: "Calm Neutrals", bg: "#F5F0EB", surface: "#FFFFFF", surface2: "#EDE8E1",
    accent: "#7C9A92", accent2: "#C4956A", text: "#2D2A26", textMuted: "#8A8178",
    border: "#DDD8D0", tag: "#E8F0EE", tagText: "#4A7A70",
    gradient: "linear-gradient(135deg, #7C9A92 0%, #C4956A 100%)",
  },
  energize: {
    name: "Energizing Pastels", bg: "#FFF8F0", surface: "#FFFFFF", surface2: "#FFF0F5",
    accent: "#FF6B9D", accent2: "#FFB347", text: "#2D1B33", textMuted: "#9B7FA8",
    border: "#F0D9E8", tag: "#FFF0F5", tagText: "#CC3D7A",
    gradient: "linear-gradient(135deg, #FF6B9D 0%, #FFB347 100%)",
  },
  dark: {
    name: "Dark Mode", bg: "#12111A", surface: "#1E1C2E", surface2: "#252338",
    accent: "#A78BFA", accent2: "#34D399", text: "#E8E6F0", textMuted: "#7A7890",
    border: "#302E45", tag: "#252338", tagText: "#A78BFA",
    gradient: "linear-gradient(135deg, #A78BFA 0%, #34D399 100%)",
  },
};

const DOPAMINE_MENU = {
  "5-min Resets": [
    { icon: "🧘", label: "Box breathing" }, { icon: "🎵", label: "Hype song" },
    { icon: "🐾", label: "Pet a pet" }, { icon: "💧", label: "Drink water" },
    { icon: "🌿", label: "Touch a plant" }, { icon: "😂", label: "Funny video" },
  ],
  "15-min Recharges": [
    { icon: "🚶", label: "Quick walk" }, { icon: "📖", label: "Read anything" },
    { icon: "☕", label: "Make a drink" }, { icon: "🎮", label: "Mini game" },
  ],
  "Body Moves": [
    { icon: "💃", label: "Dance break" }, { icon: "🏃", label: "Jumping jacks" },
    { icon: "🧘", label: "Stretch it out" }, { icon: "🤸", label: "Yoga flow" },
  ],
  "Mind Resets": [
    { icon: "✏️", label: "Doodle freely" }, { icon: "🧩", label: "Puzzle" },
    { icon: "🎨", label: "Color something" }, { icon: "📝", label: "Free journal" },
  ],
};

const ENERGY_EMOJIS = ["😴", "😞", "😐", "🙂", "😊", "⚡"];
const ENERGY_LABELS = ["Drained — be gentle", "Low — keep it light", "Neutral — steady wins", "Good — focus time!", "Great — big tasks!", "UNSTOPPABLE ⚡"];

const AFFIRMATIONS = [
  { text: "Your brain works differently, not incorrectly.", tip: "ADHD brains have higher dopamine-seeking drives — that's also why you're creative and passionate." },
  { text: "Progress over perfection. Always.", tip: "Done is better than perfect. A 70% effort repeated beats a 100% effort never started." },
  { text: "You don't need to earn rest.", tip: "Rest is productive. Your brain consolidates learning and resets dopamine during downtime." },
  { text: "Starting is the hardest part. Once you begin, momentum follows.", tip: "The brain's task initiation system is literally different with ADHD. Difficulty starting isn't laziness." },
  { text: "One thing at a time. That's enough.", tip: "Multitasking reduces effectiveness by up to 40% for everyone — more so for ADHD brains." },
  { text: "You've made it through every hard day so far. That's 100%.", tip: "Resilience is one of the most common strengths reported in adults with ADHD." },
  { text: "Your energy will vary. Plan around it, not against it.", tip: "Matching task difficulty to energy levels is called 'energy management' — more effective than time management for ADHD." },
  { text: "Forgetting things doesn't make you careless. It makes you human.", tip: "Working memory differences are a core feature of ADHD — systems and reminders aren't weakness, they're smart." },
  { text: "You are not your to-do list.", tip: "Self-worth is not productivity. You matter whether you checked everything off today or not." },
  { text: "Small wins compound. Celebrate them.", tip: "Dopamine from celebrating small wins literally reinforces the behavior — your brain learns to repeat it." },
  { text: "Chaos is not a character flaw.", tip: "Executive dysfunction affects planning and organization — it's neurological, not a personality trait." },
  { text: "You're allowed to do things differently.", tip: "There's no 'right' way to be productive. The system that works for your brain is the right system." },
  { text: "Movement is medicine for your brain.", tip: "Exercise increases dopamine, norepinephrine, and serotonin — the same chemicals ADHD medication targets." },
  { text: "Asking for help is a skill, not a weakness.", tip: "Delegating, using tools, and asking for support are executive function strategies, not failures." },
  { text: "This moment is all you need to handle right now.", tip: "Time blindness is an ADHD trait — bringing attention to right now reduces overwhelm significantly." },
  { text: "You have a gift for seeing what others miss.", tip: "Hyperfocus, creativity, and divergent thinking are genuine cognitive strengths common in ADHD brains." },
  { text: "Imperfect action beats perfect inaction every time.", tip: "The ADHD brain often gets stuck in planning loops. Starting imperfectly breaks the cycle." },
  { text: "Your sensitivity is strength in disguise.", tip: "Emotional intensity in ADHD often comes with deep empathy, passion, and creativity." },
  { text: "Rest today. Your brain is still working for you.", tip: "Sleep is when the brain clears metabolic waste and consolidates memory — especially important for ADHD." },
  { text: "You showed up today. That counts.", tip: "Consistency over time — even imperfect consistency — creates lasting change." },
  { text: "Boundaries protect your energy. Use them.", tip: "ADHD brains are more vulnerable to overstimulation and energy depletion — boundaries are self-care." },
  { text: "The right environment makes everything easier.", tip: "ADHD is context-dependent. The same person can thrive or struggle based purely on environment design." },
  { text: "You are worthy of grace — especially from yourself.", tip: "Self-compassion has been shown to improve ADHD outcomes more than self-criticism." },
  { text: "Momentum starts with one tiny step.", tip: "The 2-minute rule: if it takes less than 2 minutes, do it now. It breaks task initiation resistance." },
  { text: "Your best looks different every day. That's okay.", tip: "Variable performance is a hallmark of ADHD — it's neurological, not inconsistency of character." },
  { text: "Hydration and food are brain fuel. Take care of the hardware.", tip: "Dehydration and blood sugar dips worsen ADHD symptoms significantly — they're often mistaken for focus problems." },
  { text: "Done today beats perfect someday.", tip: "Perfectionism and ADHD often co-occur — it's often a fear of failure in disguise, not high standards." },
  { text: "You don't have to have it all figured out.", tip: "Ambiguity tolerance is trainable. Start where you are, with what you have." },
  { text: "Creativity is one of your superpowers. Use it.", tip: "Studies show ADHD brains score higher on divergent thinking — the kind of thinking that generates new ideas." },
  { text: "You matter beyond what you produce.", tip: "In a productivity-obsessed world, this one needs repeating. You are not your output." },
];

// ─── BUILT-IN RECIPE LIBRARY (100 recipes) ───────────────────────────────────
const RECIPES = [
  // ── BREAKFAST ──────────────────────────────────────────────────────────────
  { id:1, icon:"🥣", name:"Overnight Oats", time:"5 min", energy:"Low", cat:"Breakfast", desc:"Prep the night before, grab and go. Zero morning brain required.", ingredients:["½ cup rolled oats","½ cup milk or almond milk","2 tbsp chia seeds","1 tbsp honey","Berries to top"], note:"Prep 5 jars on Sunday = breakfast solved all week." },
  { id:2, icon:"🍌", name:"Peanut Butter Banana Toast", time:"5 min", energy:"Low", cat:"Breakfast", desc:"Fast dopamine hit with protein to keep you steady.", ingredients:["2 slices whole grain bread","2 tbsp peanut butter","1 banana sliced","Drizzle of honey","Cinnamon optional"], note:"Bananas boost dopamine naturally. Win." },
  { id:3, icon:"🥚", name:"Scrambled Eggs & Spinach", time:"10 min", energy:"Low", cat:"Breakfast", desc:"Protein-packed, one pan, minimal cleanup.", ingredients:["3 eggs","Handful of spinach","Salt & pepper","1 tbsp butter","Toast to serve"], note:"Eggs = choline, which supports focus and memory." },
  { id:4, icon:"🧇", name:"Banana Oat Pancakes", time:"15 min", energy:"Med", cat:"Breakfast", desc:"2-ingredient base. Fluffy, filling, no measuring stress.", ingredients:["2 ripe bananas","2 eggs","Pinch of salt","Coconut oil to cook","Maple syrup to top"], note:"Ripe bananas are sweeter — no added sugar needed." },
  { id:5, icon:"🥑", name:"Avocado Egg Toast", time:"10 min", energy:"Low", cat:"Breakfast", desc:"Healthy fats for brain function, protein to power through.", ingredients:["2 slices sourdough","1 avocado","2 fried eggs","Chili flakes","Salt & lemon"], note:"Avocado's omega-3s directly feed your brain." },
  { id:6, icon:"🫐", name:"Greek Yogurt Parfait", time:"5 min", energy:"Low", cat:"Breakfast", desc:"Layer and eat. No cooking, full of probiotics and protein.", ingredients:["1 cup Greek yogurt","½ cup granola","Handful of blueberries","1 tbsp honey","Mint optional"], note:"Blueberries are one of the best brain foods on the planet." },
  { id:7, icon:"🥤", name:"Protein Smoothie Bowl", time:"5 min", energy:"Low", cat:"Breakfast", desc:"Thick smoothie eaten with a spoon — feels like a treat.", ingredients:["1 frozen banana","½ cup frozen berries","¼ cup Greek yogurt","Granola to top","Sliced fruit to top"], note:"Eating rather than drinking slows sugar absorption." },
  { id:8, icon:"🍳", name:"Veggie Omelette", time:"15 min", energy:"Med", cat:"Breakfast", desc:"Use whatever veggies are in the fridge — hard to mess up.", ingredients:["3 eggs","¼ cup shredded cheese","Bell pepper diced","Onion diced","Salt & pepper"], note:"Eggs for breakfast significantly reduces brain fog." },
  { id:9, icon:"🧆", name:"Egg Muffin Cups", time:"25 min", energy:"Med", cat:"Breakfast", desc:"Batch cook 12 at once. Reheat in 60 seconds all week.", ingredients:["6 eggs","½ cup diced veggies","¼ cup shredded cheese","Salt & pepper","Cooking spray"], note:"Batch cooking is the ultimate ADHD strategy." },
  { id:10, icon:"🍫", name:"Chocolate Chia Pudding", time:"5 min", energy:"Low", cat:"Breakfast", desc:"Prep tonight, eat tomorrow. Rich, creamy, actually healthy.", ingredients:["3 tbsp chia seeds","1 cup almond milk","1 tbsp cocoa powder","1 tbsp maple syrup","Banana to top"], note:"Chia seeds = sustained energy, no crash." },
  { id:11, icon:"🌯", name:"Breakfast Burrito", time:"10 min", energy:"Low", cat:"Breakfast", desc:"Scramble, wrap, go. High protein keeps you full.", ingredients:["2 eggs scrambled","1 large tortilla","¼ cup black beans","2 tbsp salsa","Shredded cheese"], note:"Protein in the morning reduces impulsivity later in the day." },
  { id:12, icon:"🍓", name:"Berry Oat Bake", time:"30 min", energy:"Med", cat:"Breakfast", desc:"Bake on Sunday, slice and reheat all week. Zero daily effort.", ingredients:["2 cups rolled oats","2 cups milk","2 eggs","2 cups mixed berries","3 tbsp maple syrup"], note:"One Sunday bake = 5 easy mornings." },

  // ── LUNCH ──────────────────────────────────────────────────────────────────
  { id:13, icon:"🥙", name:"Turkey & Avocado Wrap", time:"5 min", energy:"Low", cat:"Lunch", desc:"No cooking. Protein, fats, fiber — everything your brain needs.", ingredients:["1 large tortilla","4 slices deli turkey","½ avocado sliced","Lettuce","Mustard or mayo"], note:"Perfect for days when cooking feels impossible." },
  { id:14, icon:"🥗", name:"Tuna Salad Bowl", time:"5 min", energy:"Low", cat:"Lunch", desc:"Canned tuna = zero cooking, maximum omega-3s.", ingredients:["1 can tuna drained","2 tbsp mayo","Celery diced","Lemon juice","Mixed greens"], note:"Tuna is one of the highest sources of brain-boosting omega-3s." },
  { id:15, icon:"🫔", name:"Quesadilla", time:"10 min", energy:"Low", cat:"Lunch", desc:"One pan, 10 minutes, customizable with whatever you have.", ingredients:["2 tortillas","½ cup shredded cheese","¼ cup black beans","Salsa to serve","Sour cream to serve"], note:"Add leftover chicken or veggies to level it up." },
  { id:16, icon:"🍜", name:"Upgraded Instant Ramen", time:"10 min", energy:"Low", cat:"Lunch", desc:"Transform cheap ramen into an actually nutritious meal.", ingredients:["1 pack instant ramen","1 egg","Handful of spinach","Soy sauce","Sesame oil & green onion"], note:"The egg adds protein that makes it filling rather than crashing." },
  { id:17, icon:"🥪", name:"Classic BLT", time:"5 min", energy:"Low", cat:"Lunch", desc:"Simple, satisfying, fast. A classic for good reason.", ingredients:["4 strips bacon","2 slices toasted bread","Lettuce","Tomato sliced","Mayo"], note:"Keep bacon pre-cooked in the fridge for 0-effort assembly." },
  { id:18, icon:"🍱", name:"Chicken Caesar Wrap", time:"10 min", energy:"Low", cat:"Lunch", desc:"Use rotisserie chicken — no cooking needed.", ingredients:["Rotisserie chicken shredded","1 large tortilla","Romaine lettuce","Caesar dressing","Parmesan"], note:"Buying rotisserie chicken is a legitimate ADHD life hack." },
  { id:19, icon:"🫙", name:"Mason Jar Salad", time:"10 min", energy:"Low", cat:"Lunch", desc:"Prep 5 jars Sunday — lunch sorted for the whole week.", ingredients:["Mixed greens","Cherry tomatoes","Cucumber","Chickpeas","Dressing of choice"], note:"Dressing at the bottom keeps it from going soggy." },
  { id:20, icon:"🍕", name:"Pita Pizzas", time:"15 min", energy:"Low", cat:"Lunch", desc:"Fun, fast, customizable. Kids love it, adults love it.", ingredients:["2 pita breads","½ cup marinara","Shredded mozzarella","Your favorite toppings","Dried oregano"], note:"No rolling, no dough — instant gratification cooking." },
  { id:21, icon:"🌮", name:"Black Bean Tacos", time:"15 min", energy:"Low", cat:"Lunch", desc:"Meatless, cheap, filling, and ready in minutes.", ingredients:["1 can black beans drained","Corn tortillas","Shredded cabbage","Salsa","Lime & cilantro"], note:"Black beans have more antioxidants than most fruits." },
  { id:22, icon:"🥐", name:"Salmon Cream Cheese Bagel", time:"5 min", energy:"Low", cat:"Lunch", desc:"Smoked salmon = omega-3s for focus, zero cooking.", ingredients:["1 everything bagel","3 tbsp cream cheese","2 oz smoked salmon","Capers","Red onion & dill"], note:"Smoked salmon requires zero prep — it's pre-cooked." },
  { id:23, icon:"🍝", name:"Pasta with Pesto", time:"15 min", energy:"Low", cat:"Lunch", desc:"Boil pasta, toss with jarred pesto. That's genuinely it.", ingredients:["2 cups pasta","3 tbsp jarred pesto","Cherry tomatoes","Parmesan","Handful of spinach"], note:"Jarred pesto is one of the best time-saving pantry items." },
  { id:24, icon:"🥘", name:"Microwave Baked Potato", time:"10 min", energy:"Low", cat:"Lunch", desc:"Stab, microwave 5 minutes, add toppings. Zero effort.", ingredients:["1 large russet potato","Butter","Sour cream","Shredded cheese","Chives or green onion"], note:"A loaded potato has more potassium than a banana." },

  // ── DINNER ─────────────────────────────────────────────────────────────────
  { id:25, icon:"🍗", name:"Sheet Pan Chicken & Veggies", time:"30 min", energy:"Med", cat:"Dinner", desc:"Toss everything on one pan. Roast. Eat. One pan to wash.", ingredients:["2 chicken breasts","Broccoli florets","Bell peppers","Olive oil & garlic","Italian seasoning"], note:"Double the chicken for tomorrow's lunch wrap." },
  { id:26, icon:"🍝", name:"One-Pot Pasta", time:"20 min", energy:"Low", cat:"Dinner", desc:"Everything goes in one pot — pasta, sauce, and all.", ingredients:["300g pasta","2 cups marinara","3 cups broth","1 can diced tomatoes","Parmesan to top"], note:"One pot = minimal cleanup. ADHD-approved." },
  { id:27, icon:"🥩", name:"Ground Turkey Tacos", time:"20 min", energy:"Med", cat:"Dinner", desc:"Classic weeknight dinner. Easy to scale, everyone loves it.", ingredients:["500g ground turkey","Taco seasoning","Corn tortillas","Shredded cheese","Lettuce & salsa"], note:"Make a double batch — tacos reheat perfectly for lunch." },
  { id:28, icon:"🐟", name:"Baked Salmon & Broccoli", time:"25 min", energy:"Low", cat:"Dinner", desc:"Season, bake, done. Salmon is the ultimate brain food dinner.", ingredients:["2 salmon fillets","Broccoli florets","Olive oil","Lemon","Garlic powder & salt"], note:"Omega-3s in salmon literally rebuild brain cell membranes." },
  { id:29, icon:"🍛", name:"Easy Chickpea Curry", time:"25 min", energy:"Med", cat:"Dinner", desc:"One pot, plant-based, warming, and surprisingly filling.", ingredients:["2 cans chickpeas","1 can coconut milk","1 can diced tomatoes","2 tbsp curry powder","Rice to serve"], note:"Chickpeas are one of the best plant sources of dopamine precursors." },
  { id:30, icon:"🥘", name:"Turkey Chili", time:"30 min", energy:"Med", cat:"Dinner", desc:"Big batch meal — eat tonight, freeze the rest.", ingredients:["500g ground turkey","2 cans kidney beans","1 can diced tomatoes","Chili powder & cumin","Onion & garlic"], note:"Chili freezes perfectly in portions. Future you will be grateful." },
  { id:31, icon:"🍜", name:"Teriyaki Salmon Bowl", time:"20 min", energy:"Med", cat:"Dinner", desc:"Restaurant-quality bowl at home in 20 minutes.", ingredients:["2 salmon fillets","3 tbsp soy sauce","2 tbsp honey","Steamed rice","Edamame & sesame seeds"], note:"Honey-soy glaze is a 2-ingredient sauce that tastes impressive." },
  { id:32, icon:"🌮", name:"Chicken Fajitas", time:"25 min", energy:"Med", cat:"Dinner", desc:"Sizzling, colorful, and fast. Great for busy weeknights.", ingredients:["2 chicken breasts sliced","Bell peppers sliced","Onion sliced","Fajita seasoning","Tortillas & toppings"], note:"Pre-slice everything in one batch — cook in under 10 minutes." },
  { id:33, icon:"🍳", name:"Shakshuka", time:"25 min", energy:"Med", cat:"Dinner", desc:"Eggs poached in spiced tomato sauce. Impressive, simple.", ingredients:["1 can crushed tomatoes","4 eggs","1 tsp cumin","1 tsp paprika","Crusty bread to serve"], note:"This looks fancy but requires almost zero skill." },
  { id:34, icon:"🥡", name:"Chicken Fried Rice", time:"20 min", energy:"Med", cat:"Dinner", desc:"Use leftover rice — makes the best fried rice.", ingredients:["2 cups cooked rice","2 eggs","1 cup frozen peas & carrots","3 tbsp soy sauce","2 cups cooked chicken"], note:"Leftover rice is drier and fries better than fresh rice." },
  { id:35, icon:"🫕", name:"Lentil Soup", time:"30 min", energy:"Med", cat:"Dinner", desc:"Cheap, nutritious, filling. Lentils need no soaking.", ingredients:["1 cup red lentils","1 can diced tomatoes","4 cups vegetable broth","1 tsp cumin","Garlic & onion"], note:"Lentils have more iron per serving than steak." },
  { id:36, icon:"🥩", name:"Garlic Butter Steak", time:"15 min", energy:"Med", cat:"Dinner", desc:"A proper steak dinner in under 15 minutes. You deserve it.", ingredients:["2 ribeye or sirloin steaks","3 tbsp butter","4 garlic cloves","Fresh thyme","Salt & pepper"], note:"Rest the steak 5 minutes after cooking — non-negotiable." },
  { id:37, icon:"🍤", name:"Garlic Shrimp Pasta", time:"20 min", energy:"Med", cat:"Dinner", desc:"Shrimp cooks in 3 minutes. Elegant and fast.", ingredients:["300g shrimp peeled","300g linguine","4 garlic cloves","¼ cup butter","Lemon & parsley"], note:"Shrimp is done when it turns pink and curls — that's it." },
  { id:38, icon:"🫘", name:"Black Bean Soup", time:"20 min", energy:"Low", cat:"Dinner", desc:"Open cans, blend half, simmer. Ridiculously easy.", ingredients:["2 cans black beans","1 can diced tomatoes","2 cups broth","1 tsp cumin","Lime & sour cream"], note:"Canned beans are just as nutritious as dried beans." },
  { id:39, icon:"🐔", name:"One-Pot Chicken & Rice", time:"30 min", energy:"Med", cat:"Dinner", desc:"Everything cooks together. Chicken stays moist, rice absorbs all the flavor.", ingredients:["4 chicken thighs","1 cup rice","2 cups chicken broth","1 onion diced","Garlic & thyme"], note:"Chicken thighs are harder to overcook than breasts — forgiving recipe." },
  { id:40, icon:"🥦", name:"Veggie Stir-Fry & Rice", time:"20 min", energy:"Med", cat:"Dinner", desc:"High heat, fast cooking, maximum flavor.", ingredients:["Mixed frozen veggies","2 cups cooked rice","3 tbsp soy sauce","1 tbsp sesame oil","Garlic & ginger"], note:"Frozen veggies are flash-frozen at peak nutrition — just as good as fresh." },
  { id:41, icon:"🍕", name:"Homemade Pizza", time:"25 min", energy:"Med", cat:"Dinner", desc:"Use store-bought dough — the hard part is already done.", ingredients:["Store-bought pizza dough","½ cup marinara","Shredded mozzarella","Your favorite toppings","Olive oil & oregano"], note:"Pre-made dough makes this totally doable on a weeknight." },
  { id:42, icon:"🌯", name:"Stuffed Bell Peppers", time:"30 min", energy:"Med", cat:"Dinner", desc:"Colorful, filling, looks impressive — genuinely easy.", ingredients:["4 bell peppers","500g ground beef","1 cup cooked rice","1 can diced tomatoes","Shredded cheese"], note:"Make 6 at once — leftovers are excellent." },
  { id:43, icon:"🐠", name:"Salmon Patties", time:"20 min", energy:"Med", cat:"Dinner", desc:"Canned salmon + a few pantry staples = a proper dinner.", ingredients:["2 cans salmon drained","1 egg","¼ cup breadcrumbs","Lemon juice","Dijon mustard"], note:"Canned salmon has identical nutrition to fresh — way cheaper." },
  { id:44, icon:"🥗", name:"Mediterranean Bowl", time:"15 min", energy:"Low", cat:"Dinner", desc:"No cooking needed if you use canned chickpeas and jarred olives.", ingredients:["1 can chickpeas","Cucumber & tomato diced","Kalamata olives","Feta cheese","Olive oil & lemon"], note:"A genuinely no-cook dinner that feels satisfying." },
  { id:45, icon:"🍠", name:"Sweet Potato & Black Bean Bowl", time:"25 min", energy:"Med", cat:"Dinner", desc:"Roast sweet potato, add beans and avocado. Done.", ingredients:["2 sweet potatoes cubed","1 can black beans","1 avocado","Lime & cumin","Greek yogurt to top"], note:"Sweet potatoes have a low glycemic index — steady energy, no crash." },
  { id:46, icon:"🥩", name:"Meatball Sub", time:"25 min", energy:"Med", cat:"Dinner", desc:"Use frozen meatballs — they're surprisingly good.", ingredients:["12 frozen meatballs","1 cup marinara","Hoagie rolls","Shredded mozzarella","Parmesan & basil"], note:"Keep frozen meatballs on hand for a quick dinner anytime." },
  { id:47, icon:"🌭", name:"One-Pan Sausage & Veggies", time:"25 min", energy:"Low", cat:"Dinner", desc:"Slice everything, roast together, eat straight from the pan.", ingredients:["4 sausage links sliced","Bell peppers sliced","Onion sliced","Olive oil","Italian seasoning"], note:"The sausage seasons the whole pan — minimal seasoning needed." },
  { id:48, icon:"🍗", name:"Honey Garlic Chicken", time:"20 min", energy:"Med", cat:"Dinner", desc:"4-ingredient glaze that tastes incredible.", ingredients:["4 chicken thighs","3 tbsp honey","3 garlic cloves minced","2 tbsp soy sauce","Sesame seeds to top"], note:"This sauce caramelizes beautifully — looks impressive, tastes better." },
  { id:49, icon:"🥘", name:"Vegetable Frittata", time:"25 min", energy:"Med", cat:"Dinner", desc:"Fancy name, simple concept: baked scrambled eggs.", ingredients:["6 eggs","½ cup milk","Assorted veggies diced","½ cup cheese","Salt & pepper"], note:"Frittatas are nearly impossible to mess up. Great fridge-clean-out meal." },
  { id:50, icon:"🍜", name:"Miso Soup with Tofu & Noodles", time:"15 min", energy:"Low", cat:"Dinner", desc:"Warming, calming, and genuinely restorative after a long day.", ingredients:["3 tbsp miso paste","Silken tofu cubed","Rice noodles","Seaweed flakes","Green onion"], note:"Miso is fermented — great for gut health which directly affects mood." },

  // ── SNACKS ─────────────────────────────────────────────────────────────────
  { id:51, icon:"⚡", name:"Energy Balls", time:"15 min", energy:"Low", cat:"Snack", desc:"Roll and refrigerate. High protein, no baking required.", ingredients:["1 cup rolled oats","½ cup peanut butter","3 tbsp honey","¼ cup mini chocolate chips","2 tbsp chia seeds"], note:"Make 20 at once — grab one instead of reaching for junk food." },
  { id:52, icon:"🍫", name:"Dark Chocolate Bark", time:"10 min", energy:"Low", cat:"Snack", desc:"Melt, pour, top with nuts and seeds. Refrigerate.", ingredients:["200g dark chocolate 70%+","¼ cup mixed nuts","2 tbsp pumpkin seeds","Flaky sea salt","Dried cranberries"], note:"70%+ dark chocolate genuinely improves focus and mood. Not just an excuse." },
  { id:53, icon:"🧁", name:"Blueberry Oat Muffins", time:"30 min", energy:"Med", cat:"Snack", desc:"Batch bake 12. Freeze half. Breakfast and snacks handled.", ingredients:["2 cups oats","2 eggs","1 cup blueberries","½ cup honey","1 tsp baking powder"], note:"Blueberries are the #1 food for memory and focus." },
  { id:54, icon:"🍌", name:"Frozen Banana Ice Cream", time:"5 min", energy:"Low", cat:"Snack", desc:"Blend frozen banana. That's it. Legitimately creamy.", ingredients:["2 frozen bananas","1 tbsp peanut butter","Splash of almond milk","Cocoa powder optional","Toppings of choice"], note:"Zero added sugar, naturally sweet. ADHD brains love it." },
  { id:55, icon:"🫐", name:"Chia Pudding", time:"5 min", energy:"Low", cat:"Snack", desc:"Mix and refrigerate overnight. Morning grab-and-go.", ingredients:["3 tbsp chia seeds","1 cup coconut milk","1 tbsp maple syrup","Vanilla extract","Berries to top"], note:"Chia seeds provide 4 hours of steady energy with no sugar spike." },
  { id:56, icon:"🥜", name:"Homemade Trail Mix", time:"5 min", energy:"Low", cat:"Snack", desc:"Mix and keep in a jar. Grab a handful when hungry.", ingredients:["½ cup almonds","½ cup walnuts","¼ cup dark chocolate chips","¼ cup dried cranberries","¼ cup pumpkin seeds"], note:"Walnuts are shaped like brains for a reason — highest omega-3 of any nut." },
  { id:57, icon:"🍎", name:"Apple Nachos", time:"5 min", energy:"Low", cat:"Snack", desc:"Slice, drizzle, top. Looks fancy, takes 5 minutes.", ingredients:["2 apples sliced thin","3 tbsp peanut butter","1 tbsp honey","2 tbsp granola","Cinnamon"], note:"Apples contain quercetin which protects brain cells from damage." },
  { id:58, icon:"🧀", name:"Cheese & Fruit Board", time:"5 min", energy:"Low", cat:"Snack", desc:"Arrange on a board. No cooking, pure dopamine from the presentation.", ingredients:["Assorted cheeses","Grapes & berries","Apple slices","Almonds","Crackers"], note:"A pretty plate makes eating feel like a reward, not a chore." },
  { id:59, icon:"🥚", name:"Deviled Eggs", time:"20 min", energy:"Med", cat:"Snack", desc:"Batch cook, keep in fridge, snack for 3 days.", ingredients:["6 hard-boiled eggs","3 tbsp mayo","1 tsp mustard","Paprika","Chives"], note:"Hard-boiled eggs keep for a week — ideal batch-prep snack." },
  { id:60, icon:"🌽", name:"Edamame with Sea Salt", time:"5 min", energy:"Low", cat:"Snack", desc:"Microwave frozen edamame 3 minutes. Done.", ingredients:["2 cups frozen edamame in pods","½ tsp sea salt","Squeeze of lemon","Chili flakes optional","That's genuinely it"], note:"Edamame has complete protein — rare for a plant-based snack." },
  { id:61, icon:"🥣", name:"Almond Butter Date Balls", time:"15 min", energy:"Low", cat:"Snack", desc:"Blitz in a food processor, roll into balls. Natural sweetness.", ingredients:["1 cup Medjool dates pitted","½ cup almond butter","¼ cup oats","2 tbsp cocoa powder","Desiccated coconut to roll"], note:"Dates provide quick energy followed by slow release — no crash." },
  { id:62, icon:"🍦", name:"Frozen Yogurt Bark", time:"5 min", energy:"Low", cat:"Snack", desc:"Spread, freeze, break into pieces. Keep in freezer all week.", ingredients:["2 cups Greek yogurt","3 tbsp honey","½ cup mixed berries","¼ cup granola","Dark chocolate drizzle"], note:"Higher protein than regular ice cream, satisfies the same craving." },

  // ── SMOOTHIES ──────────────────────────────────────────────────────────────
  { id:63, icon:"🫐", name:"Focus Smoothie", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Blueberries, flaxseed, and spinach — the ultimate brain smoothie.", ingredients:["1 cup blueberries frozen","1 banana","1 tbsp ground flaxseed","1 cup spinach","1 cup almond milk"], note:"This combination is scientifically backed for cognitive function." },
  { id:64, icon:"🥬", name:"Green Energy Smoothie", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Tastes like fruit. Hides a full serving of greens.", ingredients:["2 cups spinach","1 banana","1 cup frozen mango","1 cup coconut water","Squeeze of lime"], note:"Magnesium in spinach directly reduces ADHD symptoms in studies." },
  { id:65, icon:"🍫", name:"Chocolate Protein Smoothie", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Tastes like a chocolate shake. Is actually breakfast.", ingredients:["1 banana frozen","1 scoop chocolate protein powder","1 tbsp peanut butter","1 tbsp cocoa powder","1 cup almond milk"], note:"Protein at breakfast reduces impulsivity and improves focus." },
  { id:66, icon:"🍓", name:"Berry Antioxidant Smoothie", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Maximum antioxidants for brain protection and mood.", ingredients:["1 cup mixed frozen berries","½ cup Greek yogurt","1 tbsp honey","1 cup orange juice","Handful of ice"], note:"Mixed berries have the highest antioxidant content of any food group." },
  { id:67, icon:"🥭", name:"Mango Turmeric Smoothie", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Anti-inflammatory, mood-boosting, and tastes tropical.", ingredients:["1 cup frozen mango","1 banana","1 tsp turmeric","1 tsp ginger","1 cup coconut milk"], note:"Turmeric crosses the blood-brain barrier and reduces brain inflammation." },
  { id:68, icon:"🥜", name:"Peanut Butter Banana Smoothie", time:"5 min", energy:"Low", cat:"Smoothie", desc:"High protein, filling, and hits the dopamine receptors hard.", ingredients:["2 bananas","3 tbsp peanut butter","1 cup milk","1 tbsp honey","Handful of ice"], note:"Peanut butter contains niacin which supports brain dopamine production." },
  { id:69, icon:"🫚", name:"Avocado Smoothie", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Creamy, rich, filling. Healthy fats that feed your brain.", ingredients:["½ avocado","1 banana","1 cup spinach","1 cup almond milk","1 tbsp honey"], note:"Avocado's oleic acid forms the coating on brain cell connections." },
  { id:70, icon:"🍑", name:"Peach & Almond Smoothie", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Light, refreshing, perfect for low-appetite mornings.", ingredients:["1 cup frozen peaches","½ cup almond butter","1 cup almond milk","1 tsp vanilla","Pinch of cinnamon"], note:"Almonds are highest nut source of vitamin E, which protects brain cells." },
  { id:71, icon:"🫚", name:"Omega-3 Brain Booster", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Purpose-built for focus. Every ingredient supports brain function.", ingredients:["1 cup blueberries","1 tbsp hemp seeds","1 tbsp walnuts","1 tbsp chia seeds","1 cup oat milk"], note:"Hemp, walnut, and chia all provide omega-3s your brain runs on." },
  { id:72, icon:"🍵", name:"Matcha Focus Latte", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Smooth energy without coffee jitters. ADHD brains love it.", ingredients:["1 tsp matcha powder","1 cup oat milk","1 tbsp honey","Ice","Vanilla extract"], note:"L-theanine in matcha creates calm alertness — no anxiety spike." },
  { id:73, icon:"🌿", name:"Golden Milk Latte", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Anti-inflammatory, calming evening drink. Perfect wind-down.", ingredients:["1 cup milk of choice","1 tsp turmeric","½ tsp cinnamon","1 tbsp honey","Pinch of black pepper"], note:"Black pepper increases turmeric absorption by 2000%. Always add it." },
  { id:74, icon:"🍊", name:"Citrus Immunity Smoothie", time:"5 min", energy:"Low", cat:"Smoothie", desc:"Vitamin C overload for immune support and mood.", ingredients:["2 oranges peeled","1 carrot","1 cup frozen mango","1 tsp ginger","1 cup water"], note:"Vitamin C is essential for dopamine synthesis — most ADHD meds deplete it." },

  // ── MORE DINNERS ────────────────────────────────────────────────────────────
  { id:75, icon:"🍣", name:"Simple Poke Bowl", time:"15 min", energy:"Low", cat:"Dinner", desc:"Buy pre-marinated salmon or tuna, assemble, eat.", ingredients:["200g sushi-grade salmon or tuna","1 cup cooked rice","Edamame","Avocado sliced","Soy sauce & sesame oil"], note:"Pre-marinated fish from the store makes this truly effortless." },
  { id:76, icon:"🌯", name:"Chicken Burrito Bowl", time:"20 min", energy:"Med", cat:"Dinner", desc:"Chipotle at home for a fraction of the cost.", ingredients:["2 chicken breasts","1 cup rice","1 can black beans","Shredded cheese","Salsa, sour cream, guacamole"], note:"Season chicken with just cumin and garlic — simple and delicious." },
  { id:77, icon:"🍝", name:"Carbonara", time:"20 min", energy:"Med", cat:"Dinner", desc:"No cream needed — just eggs, cheese, and pasta water.", ingredients:["300g spaghetti","4 egg yolks","100g pancetta","½ cup Parmesan","Black pepper"], note:"The egg thickens with residual heat — remove from heat before adding." },
  { id:78, icon:"🥗", name:"Quinoa Power Bowl", time:"20 min", energy:"Med", cat:"Dinner", desc:"Protein-complete grain with roasted veggies and tahini.", ingredients:["1 cup quinoa","Roasted vegetables","1 can chickpeas","2 tbsp tahini","Lemon & garlic"], note:"Quinoa is one of the only plant foods with complete protein." },
  { id:79, icon:"🍤", name:"Coconut Shrimp Curry", time:"25 min", energy:"Med", cat:"Dinner", desc:"Quick, fragrant, restaurant quality. Shrimp cooks fast.", ingredients:["500g shrimp","1 can coconut milk","2 tbsp red curry paste","Rice to serve","Lime & cilantro"], note:"Jarred curry paste does all the heavy lifting here." },
  { id:80, icon:"🫕", name:"Minestrone Soup", time:"30 min", energy:"Med", cat:"Dinner", desc:"Big pot, big batch, freezes perfectly. Future meals handled.", ingredients:["2 cans diced tomatoes","1 can kidney beans","2 cups mixed vegetables","2 cups pasta","4 cups vegetable broth"], note:"Doubles easily — make 8 servings and freeze half." },
  { id:81, icon:"🌽", name:"Mexican Street Corn Bowl", time:"20 min", energy:"Med", cat:"Dinner", desc:"Bold flavors, colorful, satisfying. Char the corn for 2 minutes.", ingredients:["2 ears corn or 2 cups frozen","Black beans","Cotija cheese","Lime juice","Chili powder & mayo"], note:"This is one of those meals that makes you excited about eating." },
  { id:82, icon:"🥬", name:"Tofu Stir-Fry", time:"20 min", energy:"Med", cat:"Dinner", desc:"Press the tofu first for crispiness — that's the only trick.", ingredients:["400g firm tofu cubed","Mixed vegetables","3 tbsp soy sauce","1 tbsp sesame oil","Garlic & ginger"], note:"Extra-firm tofu gets crispy in a pan — no deep frying needed." },
  { id:83, icon:"🍗", name:"Chicken Soup", time:"30 min", energy:"Med", cat:"Dinner", desc:"Use rotisserie chicken to skip the hard part.", ingredients:["Rotisserie chicken shredded","4 cups chicken broth","Carrots & celery diced","1 cup egg noodles","Garlic & thyme"], note:"Genuinely comforting after a hard day. Your nervous system needs this." },
  { id:84, icon:"🫘", name:"White Bean & Kale Soup", time:"25 min", energy:"Med", cat:"Dinner", desc:"Tuscan-style soup. Hearty, nutritious, one pot.", ingredients:["2 cans white beans","4 cups broth","2 cups kale torn","4 garlic cloves","Parmesan rind for flavor"], note:"Kale has more vitamin C per serving than an orange." },
  { id:85, icon:"🥩", name:"Beef & Broccoli", time:"20 min", energy:"Med", cat:"Dinner", desc:"Better than takeout, faster than delivery.", ingredients:["300g beef sirloin sliced thin","2 cups broccoli","3 tbsp soy sauce","2 tbsp oyster sauce","Rice to serve"], note:"Slice beef thin and it cooks in 2 minutes." },
  { id:86, icon:"🍳", name:"Spanish Omelette", time:"20 min", energy:"Med", cat:"Dinner", desc:"Eggs, potato, onion. A complete, filling meal.", ingredients:["4 eggs","2 potatoes sliced thin","1 onion","Olive oil","Salt & parsley"], note:"Potatoes are highly satiating — reduces snacking urge after dinner." },
  { id:87, icon:"🥙", name:"Greek Chicken Pitas", time:"20 min", energy:"Med", cat:"Dinner", desc:"Marinate chicken in lemon and oregano, grill or pan-fry.", ingredients:["2 chicken breasts","2 pita breads","Tzatziki","Tomato & cucumber","Red onion & feta"], note:"Marinating for even 15 minutes makes a huge difference." },
  { id:88, icon:"🍱", name:"Teriyaki Chicken Bowl", time:"20 min", energy:"Med", cat:"Dinner", desc:"Sticky, sweet, savory. Works with thighs or breasts.", ingredients:["2 chicken breasts","3 tbsp soy sauce","2 tbsp honey","1 tbsp rice vinegar","Rice & steamed broccoli"], note:"Make extra teriyaki sauce and keep in the fridge for a week." },

  // ── MORE SNACKS & QUICK BITES ───────────────────────────────────────────────
  { id:89, icon:"🍞", name:"Ricotta Toast with Honey & Fruit", time:"5 min", energy:"Low", cat:"Snack", desc:"Creamy, sweet, protein-rich. Feels indulgent.", ingredients:["2 slices thick bread","½ cup ricotta","Sliced strawberries or figs","2 tbsp honey","Mint leaves"], note:"Ricotta has more protein per serving than Greek yogurt." },
  { id:90, icon:"🥑", name:"Guacamole & Chips", time:"5 min", energy:"Low", cat:"Snack", desc:"Mash avocado with lime and salt. That's real guac.", ingredients:["2 ripe avocados","1 lime juiced","Salt","½ tomato diced","Tortilla chips"], note:"The simpler the guac, the better. Don't overthink it." },
  { id:91, icon:"🫙", name:"Protein Overnight Oats", time:"5 min", energy:"Low", cat:"Breakfast", desc:"Double the protein version with Greek yogurt mixed in.", ingredients:["½ cup oats","½ cup Greek yogurt","½ cup almond milk","1 tbsp peanut butter","Banana sliced"], note:"28g protein per serving — more than most protein bars." },
  { id:92, icon:"🧇", name:"French Toast", time:"15 min", energy:"Low", cat:"Breakfast", desc:"Egg-soaked bread, cinnamon, maple syrup. Classic comfort.", ingredients:["4 thick bread slices","2 eggs","¼ cup milk","1 tsp cinnamon","Maple syrup & berries"], note:"Use day-old bread — it absorbs the egg mixture better." },
  { id:93, icon:"🌮", name:"Breakfast Tacos", time:"10 min", energy:"Low", cat:"Breakfast", desc:"Scramble eggs in a tortilla with cheese. Simple perfection.", ingredients:["3 eggs scrambled","2 small corn tortillas","¼ cup shredded cheese","Salsa","Avocado sliced"], note:"Corn tortillas are naturally gluten-free and easier to digest." },
  { id:94, icon:"🍲", name:"Egg Drop Soup", time:"10 min", energy:"Low", cat:"Dinner", desc:"Broth + egg = done. More comforting than it looks.", ingredients:["3 cups chicken broth","2 eggs beaten","2 tbsp cornstarch","1 tbsp soy sauce","Green onion & sesame oil"], note:"This soup is genuinely soothing for an overwhelmed nervous system." },
  { id:95, icon:"🥪", name:"Caprese Sandwich", time:"5 min", energy:"Low", cat:"Lunch", desc:"Fresh mozzarella, tomato, basil, done. No cooking.", ingredients:["Ciabatta or sourdough","Fresh mozzarella sliced","Tomato sliced","Fresh basil","Olive oil & balsamic"], note:"No cooking required. This is legitimate no-effort elegant eating." },
  { id:96, icon:"🍛", name:"Coconut Rice with Mango", time:"20 min", energy:"Low", cat:"Dinner", desc:"Sweet coconut rice, fresh mango, lime. Simple and beautiful.", ingredients:["1 cup jasmine rice","1 cup coconut milk","1 cup water","1 mango diced","Lime juice & mint"], note:"Naturally sweet — dessert and dinner in one bowl." },
  { id:97, icon:"🌮", name:"Smash Burgers", time:"15 min", energy:"Med", cat:"Dinner", desc:"Smash the patty thin for maximum crust and flavor.", ingredients:["500g ground beef","4 brioche buns","American cheese","Pickles & onions","Mustard & ketchup"], note:"80/20 fat ratio beef makes the crispiest smash burgers." },
  { id:98, icon:"🫕", name:"Potato Leek Soup", time:"30 min", energy:"Med", cat:"Dinner", desc:"Blend half for creamy texture without heavy cream.", ingredients:["4 potatoes diced","2 leeks sliced","4 cups broth","½ cup cream","Salt, pepper, chives"], note:"Leeks are high in prebiotic fiber — feeds your gut bacteria which makes serotonin." },
  { id:99, icon:"🍝", name:"Butter Pasta", time:"15 min", energy:"Low", cat:"Dinner", desc:"The ultimate no-brain-required meal. Parmesan and butter are non-negotiable.", ingredients:["300g pasta","4 tbsp salted butter","½ cup Parmesan","Salt","Black pepper & pasta water"], note:"Save pasta water — the starch helps the sauce coat every strand." },
  { id:100, icon:"🥗", name:"Nicoise Salad", time:"15 min", energy:"Low", cat:"Lunch", desc:"French classic using pantry staples — canned tuna, olives, egg.", ingredients:["2 cans tuna","Hard-boiled eggs","Green beans blanched","Olives & tomatoes","Dijon vinaigrette"], note:"Everything can come from cans and the pantry — zero fresh shopping needed." },
];

const WEEKLY_ACTIVITIES = [
  [{ icon:"🚶",name:"Morning Walk",duration:"20 min",benefit:"Boosts dopamine before your workday begins",tip:"Walk before screens for maximum effect" },{ icon:"🧘",name:"Body Scan Meditation",duration:"10 min",benefit:"Reduces anxiety and improves task-starting ability",tip:"Use the Insight Timer app — free guided sessions" },{ icon:"💃",name:"Dance Break",duration:"5 min",benefit:"Instant dopamine hit, resets your mood fast",tip:"Put on one hype song and just go" },{ icon:"🏊",name:"Swimming",duration:"30 min",benefit:"Rhythmic movement is uniquely calming for ADHD brains",tip:"Even just floating counts" },{ icon:"🤸",name:"Morning Stretch Routine",duration:"10 min",benefit:"Activates body awareness and reduces restlessness",tip:"Do it before getting dressed" }],
  [{ icon:"🚴",name:"Cycling",duration:"30 min",benefit:"Cardio dramatically increases focus for up to 4 hours after",tip:"Even a stationary bike works" },{ icon:"🏃",name:"Interval Run",duration:"20 min",benefit:"High-intensity cardio is the single most effective ADHD exercise",tip:"Run 1 min hard, walk 2 min. Repeat." },{ icon:"🧗",name:"Rock Climbing",duration:"60 min",benefit:"Demands full attention — impossible to hyperfocus on worries",tip:"Climbing gyms are incredibly beginner-friendly" },{ icon:"🏋️",name:"Bodyweight Workout",duration:"20 min",benefit:"Builds dopamine receptors over time with consistent training",tip:"Squats, push-ups, lunges. No equipment needed." },{ icon:"🌲",name:"Nature Walk",duration:"30 min",benefit:"Trees literally reduce cortisol. Not a metaphor.",tip:"Leave your phone on silent" }],
  [{ icon:"⛹️",name:"Basketball Shooting Practice",duration:"30 min",benefit:"Repetitive movement builds rhythm and calm",tip:"Just shooting alone counts as great exercise" },{ icon:"🧘",name:"Yoga Flow",duration:"30 min",benefit:"Combines movement with mindfulness — double ADHD benefit",tip:"Yoga with Adriene on YouTube is free and excellent" },{ icon:"🏸",name:"Badminton",duration:"30 min",benefit:"Fast reactions required — your brain stays fully engaged",tip:"Great with a friend. Hard to get bored." },{ icon:"🚶",name:"Lunchtime Walk",duration:"15 min",benefit:"Breaks up sedentary work, resets afternoon focus",tip:"Block it in your calendar like a meeting" },{ icon:"🤾",name:"HIIT Session",duration:"20 min",benefit:"Mimics stimulant medication effects on the ADHD brain",tip:"7-Minute Workout app is a great starting point" }],
  [{ icon:"🏄",name:"Swimming Laps",duration:"30 min",benefit:"Water creates a sensory-calm environment",tip:"Focus on your breathing rhythm, not distance" },{ icon:"🎾",name:"Tennis Wall Practice",duration:"30 min",benefit:"Instant feedback loop keeps ADHD brains engaged",tip:"Any tennis wall works — no partner needed" },{ icon:"🚶",name:"Post-Dinner Walk",duration:"20 min",benefit:"Improves sleep quality which dramatically affects ADHD symptoms",tip:"No phone. Just walk." },{ icon:"🤸",name:"Trampoline Jumping",duration:"10 min",benefit:"Vestibular input is uniquely regulating for ADHD",tip:"Mini trampolines are surprisingly affordable" },{ icon:"🧘",name:"Progressive Muscle Relaxation",duration:"15 min",benefit:"Releases physical tension that worsens distraction",tip:"Tense each muscle for 5 seconds, then release" }],
];

const BRAIN_FOODS = [
  { icon:"🫐", name:"Blueberries", why:"Highest antioxidant density of any fruit. Improves memory and focus.", tag:"Memory" },
  { icon:"🐟", name:"Salmon", why:"Omega-3 DHA directly rebuilds brain cell membranes.", tag:"Focus" },
  { icon:"🥑", name:"Avocado", why:"Oleic acid forms the myelin sheath that speeds brain signals.", tag:"Brain Health" },
  { icon:"🥚", name:"Eggs", why:"Choline in yolks is essential for making acetylcholine (learning neurotransmitter).", tag:"Learning" },
  { icon:"🌰", name:"Walnuts", why:"Shaped like a brain, highest omega-3 of any nut. Not a coincidence.", tag:"Omega-3" },
  { icon:"🍫", name:"Dark Chocolate 70%+", why:"Increases blood flow to brain, boosts serotonin and dopamine.", tag:"Mood" },
  { icon:"🥬", name:"Spinach", why:"Magnesium deficiency worsens ADHD symptoms. Spinach is magnesium-rich.", tag:"ADHD" },
  { icon:"🫘", name:"Black Beans", why:"Complex carbs provide steady glucose — the brain's preferred fuel.", tag:"Energy" },
  { icon:"🍵", name:"Green Tea / Matcha", why:"L-theanine creates calm alertness without anxiety spike.", tag:"Focus" },
  { icon:"🫚", name:"Olive Oil", why:"Oleocanthal is anti-inflammatory — reduces brain inflammation linked to ADHD.", tag:"Anti-Inflammatory" },
  { icon:"🍊", name:"Oranges", why:"Vitamin C is essential for dopamine synthesis. Depleted by stress.", tag:"Dopamine" },
  { icon:"🌿", name:"Turmeric", why:"Curcumin crosses the blood-brain barrier and reduces neuroinflammation.", tag:"Anti-Inflammatory" },
  { icon:"🥦", name:"Broccoli", why:"Vitamin K and choline support brain structure and function.", tag:"Brain Health" },
  { icon:"🌻", name:"Pumpkin Seeds", why:"Zinc, magnesium, iron, and copper — the four minerals ADHD brains need most.", tag:"ADHD" },
  { icon:"🫙", name:"Greek Yogurt", why:"Probiotic gut bacteria produce 90% of the body's serotonin.", tag:"Mood" },
  { icon:"🍠", name:"Sweet Potato", why:"Low glycemic — provides sustained glucose without a crash.", tag:"Energy" },
];

const todayKey = () => new Date().toISOString().slice(0, 10);

const freshDay = (dateStr) => {
  const d = dateStr ? new Date(dateStr + "T12:00:00") : new Date();
  return {
    dateKey: dateStr || todayKey(),
    dateLabel: d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
    energy: 3,
    moodNote: "",
    focusWord: "",
    bigWhy: "",
    sleepHours: "",
    mits: [],
    blocks: [],
    todos: [],
    brainDump: "",
    wins: [""],
    whatWorked: "",
    adjustment: "",
    tomorrowTop3: [],
    habitsDone: {},
  };
};

function ls(key, def) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; }
}
function lsSet(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}
function useLS(key, def) {
  const [val, setVal] = useState(() => ls(key, def));
  const set = (v) => {
    const next = typeof v === "function" ? v(val) : v;
    setVal(next);
    lsSet(key, next);
  };
  return [val, set];
}

export default function ADHDPlanner() {
  const [themeKey, setThemeKey] = useLS("adhd-theme", "calm");
  const [tab, setTab] = useLS("adhd-tab", "dashboard");
  const [history, setHistory] = useLS("adhd-history", {});
  const [streak, setStreak] = useLS("adhd-streak", 0);
  const [lastActiveDate, setLastActiveDate] = useLS("adhd-last-active", "");
  const [onboardingDone, setOnboardingDone] = useLS("adhd-onboarding-done", false);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [showExportImport, setShowExportImport] = useLS("adhd-show-export", false);
  const [importText, setImportText] = useState("");
  const [importError, setImportError] = useState("");
  const [importSuccess, setImportSuccess] = useState(false);
  const [showMoodChart, setShowMoodChart] = useState(false);
  const [milestone, setMilestone] = useState(null);
  const [totalTasksDone, setTotalTasksDone] = useLS("adhd-total-tasks", 0);

  // ── FOCUS TIMER STATE ─────────────────────────────────────────────────────
  const [timerActive, setTimerActive] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [timerMode, setTimerMode] = useState("focus"); // focus | break
  const [timerDuration, setTimerDuration] = useLS("adhd-timer-duration", 25);
  const [timerBreakDuration, setTimerBreakDuration] = useLS("adhd-break-duration", 5);
  const [timerSessions, setTimerSessions] = useLS("adhd-timer-sessions", 0);
  const [timerTask, setTimerTask] = useState("");
  const [showTimer, setShowTimer] = useState(false);
  const timerRef = useRef(null);

  // ── AFFIRMATIONS / TIPS ───────────────────────────────────────────────────
  const [affirmationIdx, setAffirmationIdx] = useLS("adhd-affirmation-idx", 0);
  const [lastAffirmationDate, setLastAffirmationDate] = useLS("adhd-affirmation-date", "");

  // ── STRUGGLING MODE ───────────────────────────────────────────────────────
  const [strugglingMode, setStrugglingMode] = useState(false);

  // ── BODY DOUBLE ───────────────────────────────────────────────────────────
  const [bodyDoubleText, setBodyDoubleText] = useLS("adhd-body-double", "");

  // ── SEARCH ────────────────────────────────────────────────────────────────
  const [globalSearch, setGlobalSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // ── NOTES TAB ─────────────────────────────────────────────────────────────
  const [notes, setNotes] = useLS("adhd-notes", [
    { id: 1, title: "Welcome Note", body: "This is your free-form notes space. Jot anything here — ideas, thoughts, links, random things you need to remember.", color: "#7C9A92", pinned: true },
  ]);
  const [noteSearch, setNoteSearch] = useState("");
  const [editingNote, setEditingNote] = useState(null);
  const [addingNote, setAddingNote] = useState(false);

  // ── RECURRING TASKS ───────────────────────────────────────────────────────
  const [recurringTasks, setRecurringTasks] = useLS("adhd-recurring", [
    { id: 1, name: "Take out trash", emoji: "🗑️", freq: "Weekly", day: "Monday", lastDone: null },
    { id: 2, name: "Clean bathroom", emoji: "🚿", freq: "Weekly", day: "Saturday", lastDone: null },
    { id: 3, name: "Pay credit card", emoji: "💳", freq: "Monthly", day: "15", lastDone: null },
  ]);

  // ── WEEKLY SUMMARY ────────────────────────────────────────────────────────
  const [showWeeklySummary, setShowWeeklySummary] = useState(false);
  // ── LIFE BOARD STATE ──────────────────────────────────────────────────────
  const [lifeColumns, setLifeColumns] = useLS("adhd-life-cols", [
    { id: 1, name: "🏠 Home", color: "#7C9A92" },
    { id: 2, name: "🛒 Errands", color: "#FFB347" },
    { id: 3, name: "💆 Self-Care", color: "#FF6B9D" },
    { id: 4, name: "✅ Done", color: "#34D399" },
  ]);
  const [lifeTasks, setLifeTasks] = useLS("adhd-life-tasks", [
    { id: 1, col: 1, name: "Clean bedroom", emoji: "🛏️", priority: "High", note: "" },
    { id: 2, col: 1, name: "Take out trash", emoji: "🗑️", priority: "Med", note: "" },
    { id: 3, col: 1, name: "Do laundry", emoji: "🧺", priority: "Med", note: "" },
    { id: 4, col: 1, name: "Wash dishes", emoji: "🍽️", priority: "Low", note: "" },
    { id: 5, col: 2, name: "Grocery run", emoji: "🛒", priority: "High", note: "" },
    { id: 6, col: 2, name: "Pick up prescription", emoji: "💊", priority: "Med", note: "" },
    { id: 7, col: 3, name: "Take a walk", emoji: "🚶", priority: "Low", note: "" },
    { id: 8, col: 3, name: "Call a friend", emoji: "📞", priority: "Low", note: "" },
  ]);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [editingColumn, setEditingColumn] = useState(null);
  const [deletingColumn, setDeletingColumn] = useState(null);
  const [taskQuickAdd, setTaskQuickAdd] = useState({}); // { colId: "text" }
  const [weekGoals, setWeekGoals] = useLS("adhd-weekgoals", [""]);
  const [weekThemeDays, setWeekThemeDays] = useLS("adhd-theme-days", {
    Monday: { theme: "", tasks: "", energy: "Med" },
    Tuesday: { theme: "", tasks: "", energy: "Med" },
    Wednesday: { theme: "", tasks: "", energy: "Med" },
    Thursday: { theme: "", tasks: "", energy: "Med" },
    Friday: { theme: "", tasks: "", energy: "Med" },
    Saturday: { theme: "", tasks: "", energy: "Med" },
    Sunday: { theme: "", tasks: "", energy: "Med" },
  });
  const [weekWins, setWeekWins] = useLS("adhd-week-wins", [""]);
  const [weekReview, setWeekReview] = useLS("adhd-week-review", { patterns: "", lessons: "", carryovers: "", feelGood: "", nextWeekIntention: "" });
  const [weekSelfCare, setWeekSelfCare] = useLS("adhd-week-selfcare", [
    { id: 1, text: "Got enough sleep most nights", done: false },
    { id: 2, text: "Moved my body at least 3x", done: false },
    { id: 3, text: "Ate regular meals", done: false },
    { id: 4, text: "Spent time outside", done: false },
    { id: 5, text: "Connected with someone I care about", done: false },
    { id: 6, text: "Did something just for fun", done: false },
    { id: 7, text: "Took breaks during the day", done: false },
    { id: 8, text: "Limited doom-scrolling", done: false },
  ]);
  const [dopamineUsed, setDopamineUsed] = useLS("adhd-dopa-today", null);

  // ── HABITS STATE ─────────────────────────────────────────────────────────
  const [habits, setHabits] = useLS("adhd-habits-custom", [
    { id: "water", icon: "💧", label: "Drink water" },
    { id: "move", icon: "🏃", label: "Movement" },
    { id: "sleep", icon: "😴", label: "Sleep 7h+" },
    { id: "meals", icon: "🍽️", label: "Eat regular meals" },
    { id: "outside", icon: "☀️", label: "Go outside" },
    { id: "screen", icon: "📵", label: "Limit screen time" },
    { id: "connect", icon: "🤝", label: "Connect with someone" },
    { id: "fun", icon: "🎉", label: "Do something fun" },
  ]);
  const [habitNewIcon, setHabitNewIcon] = useState("✨");
  const [habitNewLabel, setHabitNewLabel] = useState("");
  const [habitShowAdd, setHabitShowAdd] = useState(false);
  const [habitShowEmoji, setHabitShowEmoji] = useState(false);
  const [habitEditingId, setHabitEditingId] = useState(null);
  const [habitDeletingId, setHabitDeletingId] = useState(null);

  const [reflectionPrompts, setReflectionPrompts] = useLS("adhd-reflection-prompts", [
    "Did I honor my energy?",
    "Work/personal boundaries?",
    "Celebrated a win?",
  ]);

  const HABIT_EMOJIS = ["💧","🏃","😴","🍽️","☀️","📵","🤝","🎉","💊","🧘","📚","🎨","🎵","🧹","🛁","🐕","🌿","💪","🧠","❤️","🍎","☕","✏️","💤","🚶","🎯","🛏️","🏋️","🚴","🧺","🌊","🎮","📞","🌸","✨"];
  const [customDopaItems, setCustomDopaItems] = useLS("adhd-custom-dopa", []);
  const [dopaAddingCat, setDopaAddingCat] = useState(null);
  const [dopaNewIcon, setDopaNewIcon] = useState("✨");
  const [dopaNewLabel, setDopaNewLabel] = useState("");
  const [dopaShowEmoji, setDopaShowEmoji] = useState(false);
  const [dopaEditingItem, setDopaEditingItem] = useState(null);
  const [globalBrainDump, setGlobalBrainDump] = useLS("adhd-braindump", "");

  // ── FINANCE STATE ──────────────────────────────────────────────────────────
  const [incomeStreams, setIncomeStreams] = useLS("adhd-income-streams", [
    { id: 1, source: "Primary Job / Salary", amount: "", recurring: true },
    { id: 2, source: "Freelance / Side Income", amount: "", recurring: false },
  ]);
  const [budgetCats, setBudgetCats] = useLS("adhd-budget-cats", [
    { id: 1, icon: "🏠", name: "Housing", budget: "", spent: "", color: "#A78BFA" },
    { id: 2, icon: "🚗", name: "Transportation", budget: "", spent: "", color: "#FFB347" },
    { id: 3, icon: "🍽️", name: "Food & Groceries", budget: "", spent: "", color: "#34D399" },
    { id: 4, icon: "💡", name: "Utilities", budget: "", spent: "", color: "#7C9A92" },
    { id: 5, icon: "🏥", name: "Health & Medical", budget: "", spent: "", color: "#FF6B9D" },
    { id: 6, icon: "🎮", name: "Entertainment", budget: "", spent: "", color: "#C4956A" },
    { id: 7, icon: "👗", name: "Clothing", budget: "", spent: "", color: "#9B7FA8" },
    { id: 8, icon: "📦", name: "Other / Misc", budget: "", spent: "", color: "#8A8178" },
  ]);
  const [savingsGoals, setSavingsGoals] = useLS("adhd-savings-goals", [
    { id: 1, icon: "🆘", name: "Emergency Fund (3-6 months)", target: "", current: "", color: "#FF6B9D" },
    { id: 2, icon: "✈️", name: "Vacation / Travel", target: "", current: "", color: "#7C9A92" },
    { id: 3, icon: "🏠", name: "Down Payment / Big Purchase", target: "", current: "", color: "#A78BFA" },
  ]);
  const [yearlyData, setYearlyData] = useLS("adhd-yearly-data", {});
  const [finTab, setFinTab] = useLS("adhd-fin-tab", "monthly");
  const [finYear, setFinYear] = useState(new Date().getFullYear());

  // ── LIFE GOALS STATE ───────────────────────────────────────────────────────
  const [lifeGoals, setLifeGoals] = useLS("adhd-life-goals", [
    { id: 1, area: "💰 Finance", goal: "", why: "", steps: ["", "", ""], deadline: "", done: false },
    { id: 2, area: "🏥 Health", goal: "", why: "", steps: ["", "", ""], deadline: "", done: false },
    { id: 3, area: "💼 Career", goal: "", why: "", steps: ["", "", ""], deadline: "", done: false },
    { id: 4, area: "🧠 Personal Growth", goal: "", why: "", steps: ["", "", ""], deadline: "", done: false },
    { id: 5, area: "❤️ Relationships", goal: "", why: "", steps: ["", "", ""], deadline: "", done: false },
    { id: 6, area: "🎉 Fun & Hobbies", goal: "", why: "", steps: ["", "", ""], deadline: "", done: false },
  ]);
  const [expandedGoal, setExpandedGoal] = useState(null);
  const [goalTimeframe, setGoalTimeframe] = useLS("adhd-goal-timeframe", "year");
  const [calendarEvents, setCalendarEvents] = useLS("adhd-calendar", {});
  const [calYear, setCalYear] = useState(new Date().getFullYear());
  const [calMonth, setCalMonth] = useState(new Date().getMonth());
  const [selectedCalDay, setSelectedCalDay] = useState(null);
  const [calInput, setCalInput] = useState("");
  // Recommendations tab state (must be at top level — hooks can't live inside render functions)
  const [recTab, setRecTab] = useLS("adhd-rec-tab", "recipes");
  const [recSearch, setRecSearch] = useState("");
  const [recFilterCat, setRecFilterCat] = useState("All");
  const [recFilterEnergy, setRecFilterEnergy] = useState("All");
  const [savedRecipes, setSavedRecipes] = useLS("adhd-saved-recipes", []);
  const [expandedRecipe, setExpandedRecipe] = useState(null);

  // Bill / payment reminders
  const [billPayments, setBillPayments] = useLS("adhd-bills", [
    { id: 1, name: "Credit Card", amount: "", dueDay: "15", autopay: false, paid: false, color: "#FF6B9D" },
    { id: 2, name: "Car Payment", amount: "", dueDay: "1", autopay: false, paid: false, color: "#7C9A92" },
    { id: 3, name: "Rent / Mortgage", amount: "", dueDay: "1", autopay: false, paid: false, color: "#A78BFA" },
    { id: 4, name: "Electric / Gas", amount: "", dueDay: "20", autopay: false, paid: false, color: "#FFB347" },
    { id: 5, name: "Phone Bill", amount: "", dueDay: "10", autopay: true, paid: false, color: "#34D399" },
    { id: 6, name: "Internet", amount: "", dueDay: "5", autopay: true, paid: false, color: "#C4956A" },
  ]);

  // Grocery list
  const [groceryCategories, setGroceryCategories] = useLS("adhd-grocery", [
    { id: 1, name: "🥦 Produce", items: [{ id: 101, text: "", done: false }] },
    { id: 2, name: "🥩 Protein", items: [{ id: 201, text: "", done: false }] },
    { id: 3, name: "🥛 Dairy", items: [{ id: 301, text: "", done: false }] },
    { id: 4, name: "🍞 Pantry", items: [{ id: 401, text: "", done: false }] },
  ]);
  const [groceryInput, setGroceryInput] = useState("");
  const [groceryTarget, setGroceryTarget] = useState(1);
  const [groceryNewCatName, setGroceryNewCatName] = useState("");
  const [groceryShowNewCat, setGroceryShowNewCat] = useState(false);
  const [groceryDeletingCat, setGroceryDeletingCat] = useState(null);

  // Reminders
  const [reminders, setReminders] = useLS("adhd-reminders", [
    { id: 1, text: "Take medication", time: "08:00", repeat: "Daily", done: false, priority: "High" },
    { id: 2, text: "Drink water", time: "10:00", repeat: "Daily", done: false, priority: "Med" },
    { id: 3, text: "Check invoices", time: "17:00", repeat: "Weekly", done: false, priority: "Med" },
  ]);
  const [reminderInput, setReminderInput] = useState({ text: "", time: "", repeat: "Once", priority: "Med" });
  const [showReminderForm, setShowReminderForm] = useState(false);

  // Physical Activity
  const [activityLog, setActivityLog] = useLS("adhd-activity", []);
  const [activityForm, setActivityForm] = useLS("adhd-actform", { type: "Walk", duration: "", intensity: "Med", notes: "", mood_before: 3, mood_after: 3 });
  const ACTIVITY_TYPES = ["Walk", "Run", "Cycle", "Swim", "Yoga", "Weights", "HIIT", "Dance", "Stretch", "Sports", "Other"];

  const [confetti, setConfetti] = useState(false);
  const [newDayBanner, setNewDayBanner] = useState(false);
  const [viewingDate, setViewingDate] = useState(null);
  const [showTabSettings, setShowTabSettings] = useState(false);
  const [lastHistoryView, setLastHistoryView] = useLS("adhd-last-history-view", null);
  const navRef = useRef(null);

  const scrollNav = (dir) => {
    if (navRef.current) {
      navRef.current.scrollBy({ left: dir * 180, behavior: "smooth" });
    }
  };

  // Allow vertical mouse wheel to scroll the nav horizontally on desktop
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (e.deltaY !== 0) {
        e.preventDefault();
        el.scrollBy({ left: e.deltaY * 2, behavior: "smooth" });
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);
  const [tabConfig, setTabConfig] = useLS("adhd-tab-config", [
    { id: "dashboard",  label: "🏠 Dashboard",       visible: true },
    { id: "daily",      label: "📅 Daily",            visible: true },
    { id: "history",    label: "📚 History",          visible: true },
    { id: "calendar",   label: "🗓️ Calendar",         visible: true },
    { id: "timer",      label: "⏱️ Focus Timer",      visible: true },
    { id: "reminders",  label: "🔔 Reminders",        visible: true },
    { id: "recurring",  label: "🔄 Recurring",        visible: true },
    { id: "grocery",    label: "🛒 Grocery",          visible: true },
    { id: "activity",   label: "🏃 Activity",         visible: true },
    { id: "recs",       label: "💡 Recommendations",  visible: true },
    { id: "weekly",     label: "📆 Weekly",           visible: true },
    { id: "habits",     label: "🔁 Habits",           visible: true },
    { id: "dopamine",   label: "⚡ Dopamine",          visible: true },
    { id: "projects",   label: "📋 Life Board",       visible: true },
    { id: "notes",      label: "📝 Notes",            visible: true },
    { id: "braindump",  label: "🧠 Brain Dump",       visible: true },
    { id: "finances",   label: "💰 Finances",         visible: true },
    { id: "goals",      label: "🌟 Life Goals",       visible: true },
  ]);

  const t = THEMES[themeKey];
  const today = todayKey();

  useEffect(() => {
    if (!history[today]) {
      const newHistory = { ...history, [today]: freshDay(today) };
      setHistory(newHistory);
      setNewDayBanner(true);
      setTimeout(() => setNewDayBanner(false), 4000);

      // Forgiving streak: keep streak if missed 1 day, reset only if missed 2+
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yKey = yesterday.toISOString().slice(0, 10);
      const dayBefore = new Date();
      dayBefore.setDate(dayBefore.getDate() - 2);
      const dbKey = dayBefore.toISOString().slice(0, 10);

      if (lastActiveDate === yKey || lastActiveDate === today) {
        setStreak((s) => s + 1);
        // Milestone check happens in the streak useEffect below
      } else if (lastActiveDate === dbKey) {
        // Missed exactly 1 day — keep streak but don't increment (grace day)
        setStreak((s) => s); // unchanged
        setNewDayBanner(true); // already set above
      } else {
        setStreak(1);
      }
      setLastActiveDate(today);
    }
  }, []);

  // Check streak milestones whenever streak changes
  useEffect(() => {
    if (streak > 0) {
      const STREAK_MILESTONES = [3, 7, 14, 21, 30, 50, 100];
      STREAK_MILESTONES.forEach((val) => {
        if (streak === val) {
          const msgs = {
            3:   { emoji: "🌱", title: "3-Day Streak!",     message: "Three days in a row. Your brain is building a habit. Keep going!" },
            7:   { emoji: "🔥", title: "One Full Week!",    message: "7 days! That's a full week of showing up for yourself. That's huge." },
            14:  { emoji: "💪", title: "Two Weeks Strong!", message: "14 days. Most habits form around now. You're doing it." },
            21:  { emoji: "⭐", title: "21 Days!",           message: "Three weeks! Science says habits solidify around now. You've built something real." },
            30:  { emoji: "🏆", title: "30-Day Champion!",  message: "A full month. This is not a phase — this is who you are now. Incredible." },
            50:  { emoji: "🚀", title: "50 Days!",           message: "50 days of showing up. You are genuinely unstoppable." },
            100: { emoji: "👑", title: "100 Days!!!",        message: "ONE HUNDRED DAYS. You are a legend. Seriously." },
          };
          if (msgs[val]) setTimeout(() => setMilestone(msgs[val]), 600);
        }
      });
    }
  }, [streak]);
  useEffect(() => {
    if (timerActive) {
      timerRef.current = setInterval(() => {
        setTimerSeconds((s) => {
          if (s <= 1) {
            clearInterval(timerRef.current);
            setTimerActive(false);
            if (timerMode === "focus") {
              setTimerSessions((n) => n + 1);
              setTimerMode("break");
              setTimerSeconds(timerBreakDuration * 60);
              setConfetti(true);
              setTimeout(() => setConfetti(false), 2200);
            } else {
              setTimerMode("focus");
              setTimerSeconds(timerDuration * 60);
            }
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [timerActive, timerMode, timerDuration, timerBreakDuration]);

  // Rotate affirmation daily
  useEffect(() => {
    if (lastAffirmationDate !== today) {
      setAffirmationIdx((i) => (i + 1) % AFFIRMATIONS.length);
      setLastAffirmationDate(today);
    }
  }, [today]);

  const activeKey = viewingDate || today;
  const isToday = activeKey === today;
  const day = history[activeKey] || freshDay(activeKey);

  const updateDay = (path, value) => {
    if (!isToday) return;
    setHistory((prev) => {
      const current = prev[today] || freshDay(today);
      const next = JSON.parse(JSON.stringify(current));
      const keys = path.split(".");
      let obj = next;
      for (let i = 0; i < keys.length - 1; i++) {
        if (obj[keys[i]] === undefined) obj[keys[i]] = {};
        obj = obj[keys[i]];
      }
      obj[keys[keys.length - 1]] = value;
      return { ...prev, [today]: next };
    });
  };

  const triggerConfetti = (taskCount = 0) => {
    setConfetti(true);
    if (taskCount > 0) {
      setTotalTasksDone((prev) => {
        const newTotal = prev + taskCount;
        const TASK_MILESTONES = [
          { value: 10,  emoji: "✅", title: "10 Tasks Done!",   message: "10 tasks completed. Every one of those was a win." },
          { value: 25,  emoji: "🎯", title: "25 Tasks Done!",   message: "25 tasks! You're building serious momentum." },
          { value: 50,  emoji: "🌟", title: "50 Tasks Done!",   message: "50 tasks completed. Think about that — 50 things you actually did." },
          { value: 100, emoji: "💯", title: "100 Tasks!",        message: "100 completed tasks. That's 100 times your brain started and finished something." },
          { value: 250, emoji: "🏅", title: "250 Tasks!",        message: "250 tasks. You are someone who gets things done. That is your identity now." },
        ];
        TASK_MILESTONES.forEach((m) => {
          if (newTotal >= m.value && prev < m.value) {
            setTimeout(() => setMilestone(m), 400);
          }
        });
        return newTotal;
      });
    }
    setTimeout(() => setConfetti(false), 2200);
  };

  const triggerHabitConfetti = () => {
    setConfetti(true);
    const totalHabitsEver = Object.values(history).reduce((sum, d) =>
      sum + Object.values(d.habitsDone || {}).filter(Boolean).length, 0) + 1;
    const HABIT_MILESTONES = [
      { value: 50,  emoji: "💧", title: "50 Habits Done!",  message: "50 habits checked off. You're taking care of yourself consistently." },
      { value: 100, emoji: "🧠", title: "100 Habits!",       message: "100 habits! Your brain and body thank you." },
      { value: 200, emoji: "🌈", title: "200 Habits!",       message: "200 habits done. That's real, lasting self-care." },
    ];
    HABIT_MILESTONES.forEach((m) => {
      if (totalHabitsEver >= m.value && totalHabitsEver - 1 < m.value) {
        setTimeout(() => setMilestone(m), 300);
      }
    });
    setTimeout(() => setConfetti(false), 2200);
  };

  const completedMits = day.mits.filter((m) => m.done).length;
  const completedBlocks = day.blocks.filter((b) => b.done).length;
  const completedHabits = Object.values(day.habitsDone || {}).filter(Boolean).length;
  const totalProgress = habits.length > 0 || day.mits.length > 0
    ? Math.round(((completedMits + completedHabits) / (day.mits.length + habits.length || 1)) * 100)
    : 0;
  const pastDays = Object.keys(history).filter((k) => k !== today).sort((a, b) => b.localeCompare(a));

  const RO = isToday ? {} : { disabled: true };

  // Perfect day check — runs after derived values are available
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (
      isToday &&
      day.mits.length > 0 &&
      habits.length > 0 &&
      completedMits === day.mits.length &&
      completedHabits === habits.length &&
      !milestone
    ) {
      setTimeout(() => setMilestone({
        emoji: "🌟",
        title: "Perfect Day!",
        message: "You completed all your MITs AND all your habits today. That's a genuinely incredible day. Be proud of yourself.",
      }), 500);
    }
  }, [completedMits, completedHabits]);

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;0,700;1,300&family=DM+Sans:wght@300;400;500;600&display=swap');
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:'DM Sans',sans-serif;background:${t.bg};color:${t.text};min-height:100vh}
    .planner{max-width:1100px;margin:0 auto;padding:0 16px 80px}
    .header{padding:28px 0 12px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px}
    .logo{font-family:'Fraunces',serif;font-size:1.6rem;font-weight:700;background:${t.gradient};-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
    .logo span{font-style:italic;font-weight:300}
    .theme-btns{display:flex;gap:8px}
    .theme-btn{width:28px;height:28px;border-radius:50%;border:2px solid transparent;cursor:pointer;transition:transform .2s}
    .theme-btn:hover,.theme-btn.active{transform:scale(1.25);border-color:${t.accent}}
    .nav-wrap{position:sticky;top:0;background:${t.bg};z-index:90;border-bottom:1px solid ${t.border};margin-bottom:16px;display:flex;align-items:center;gap:4px}
    .nav{display:flex;gap:6px;overflow-x:auto;padding:6px 0 10px;scrollbar-width:none;flex-wrap:nowrap;flex:1}
    .nav::-webkit-scrollbar{display:none}
    .nav-arrow{width:30px;height:30px;border-radius:50%;border:1.5px solid ${t.border};background:${t.surface};color:${t.textMuted};display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;font-size:.8rem;transition:all .2s;user-select:none}
    .nav-arrow:hover{background:${t.accent};color:#fff;border-color:${t.accent}}
    .nav-btn{padding:8px 16px;border-radius:20px;border:1.5px solid ${t.border};background:${t.surface};color:${t.textMuted};font-size:.82rem;font-weight:500;cursor:pointer;transition:all .2s;white-space:nowrap;font-family:'DM Sans',sans-serif}
    .nav-btn.active,.nav-btn:hover{background:${t.accent};color:#fff;border-color:${t.accent}}
    .card{background:${t.surface};border:1.5px solid ${t.border};border-radius:16px;padding:20px;margin-bottom:16px}
    .card-title{font-family:'Fraunces',serif;font-size:1rem;font-weight:500;margin-bottom:14px;display:flex;align-items:center;gap:8px}
    .section-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
    @media(max-width:700px){.section-grid{grid-template-columns:1fr}}
    .input{width:100%;padding:9px 12px;border-radius:10px;border:1.5px solid ${t.border};background:${t.surface2};color:${t.text};font-family:'DM Sans',sans-serif;font-size:.88rem;outline:none;transition:border .2s;resize:vertical}
    .input:focus{border-color:${t.accent}}
    .input:disabled{opacity:.55;cursor:not-allowed}
    .label{font-size:.75rem;font-weight:600;color:${t.textMuted};text-transform:uppercase;letter-spacing:.06em;margin-bottom:5px;display:block}
    .btn{padding:9px 18px;border-radius:10px;border:none;background:${t.accent};color:#fff;font-family:'DM Sans',sans-serif;font-size:.85rem;font-weight:600;cursor:pointer;transition:opacity .2s,transform .15s}
    .btn:hover{opacity:.85;transform:translateY(-1px)}
    .btn-ghost{background:transparent!important;border:1.5px solid ${t.border}!important;color:${t.text}!important}
    .btn-sm{padding:6px 12px!important;font-size:.78rem!important}
    .energy-track{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    .energy-pip{width:30px;height:30px;border-radius:50%;border:2px solid ${t.border};display:flex;align-items:center;justify-content:center;font-size:1rem;cursor:pointer;transition:all .2s}
    .energy-pip.active{border-color:${t.accent};background:${t.tag};transform:scale(1.2)}
    .check-box{width:22px;height:22px;border-radius:6px;border:2px solid ${t.border};cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s;flex-shrink:0}
    .check-box.done{background:${t.accent};border-color:${t.accent}}
    .progress-bar{height:8px;border-radius:4px;background:${t.border};overflow:hidden}
    .progress-fill{height:100%;border-radius:4px;background:${t.gradient};transition:width .6s ease}
    .tag{display:inline-block;padding:3px 10px;border-radius:20px;background:${t.tag};color:${t.tagText};font-size:.75rem;font-weight:600}
    .tag.high{background:#FFE8E8;color:#CC4444}
    .tag.med{background:#FFF5E0;color:#CC8800}
    .tag.low{background:#E8F5E8;color:#2E7D32}
    .stat-box{background:${t.surface2};border-radius:12px;padding:14px;text-align:center}
    .stat-num{font-family:'Fraunces',serif;font-size:1.8rem;font-weight:700;background:${t.gradient};-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
    .stat-label{font-size:.75rem;color:${t.textMuted};margin-top:2px}
    .habit-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
    @media(max-width:500px){.habit-grid{grid-template-columns:repeat(2,1fr)}}
    .habit-item{background:${t.surface2};border-radius:12px;padding:12px 8px;text-align:center;cursor:pointer;transition:all .2s;border:2px solid transparent}
    .habit-item.done{border-color:${t.accent};background:${t.tag}}
    .habit-item:hover{transform:translateY(-2px)}
    .dopa-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:10px}
    .dopa-item{background:${t.surface2};border-radius:12px;padding:14px 10px;text-align:center;cursor:pointer;transition:all .2s;border:2px solid transparent}
    .dopa-item:hover{border-color:${t.accent};transform:translateY(-2px)}
    .dopa-item.used{border-color:${t.accent2};background:${t.tag}}
    .kanban{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
    @media(max-width:700px){.kanban{grid-template-columns:1fr 1fr}}
    .kanban-col{background:${t.surface2};border-radius:12px;padding:14px}
    .kanban-title{font-size:.78rem;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:${t.textMuted};margin-bottom:10px}
    .kanban-card{background:${t.surface};border-radius:10px;padding:12px;margin-bottom:8px;border:1.5px solid ${t.border}}
    .dash-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:16px}
    @media(max-width:600px){.dash-grid{grid-template-columns:repeat(2,1fr)}}
    .section-header{font-family:'Fraunces',serif;font-size:1.4rem;font-weight:500;margin-bottom:20px}
    .divider{height:1px;background:${t.border};margin:16px 0}
    .todo-row{display:flex;gap:8px;align-items:center;margin-bottom:8px}
    .block-row{display:grid;grid-template-columns:90px 1fr 80px 60px 60px 28px;gap:8px;align-items:center;margin-bottom:8px}
    @media(max-width:600px){.block-row{grid-template-columns:1fr 1fr}}
    .finance-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
    .focus-word{font-family:'Fraunces',serif;font-size:2rem;font-weight:700;background:${t.gradient};-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
    .big-why{font-family:'Fraunces',serif;font-style:italic;font-size:1.05rem;color:${t.accent}}
    .new-day-banner{position:fixed;top:20px;left:50%;transform:translateX(-50%);background:${t.gradient};color:#fff;padding:14px 28px;border-radius:16px;font-weight:600;font-size:.95rem;z-index:1000;box-shadow:0 8px 32px rgba(0,0,0,.2);animation:slideDown .4s ease;white-space:nowrap}
    @keyframes slideDown{from{top:-60px;opacity:0}to{top:20px;opacity:1}}
    .readonly-badge{display:inline-block;padding:4px 12px;border-radius:20px;background:#FFE8E8;color:#CC4444;font-size:.75rem;font-weight:700}
    .history-card{background:${t.surface2};border-radius:12px;padding:14px;margin-bottom:10px;cursor:pointer;transition:all .2s;border:1.5px solid transparent}
    .history-card:hover{border-color:${t.accent}}
    .history-card.active-hist{border-color:${t.accent};background:${t.tag}}
    .confetti-wrap{position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999}
    .confetti-p{position:absolute;width:10px;height:10px;border-radius:2px;animation:fall 2.2s ease-in forwards}
    @keyframes fall{0%{top:-10px;transform:rotate(0)}100%{top:110%;transform:rotate(720deg)}}
    @keyframes bounce{from{transform:scale(1) translateY(0)}to{transform:scale(1.15) translateY(-8px)}}
    select.input{cursor:pointer}
    textarea.input{min-height:90px}
  `;

  const confettiColors = [t.accent, t.accent2, "#FFD700", "#FF6B9D", "#34D399"];
  const confettiPieces = Array.from({ length: 35 }, (_, i) => ({
    left: Math.random() * 100 + "%",
    delay: (Math.random() * 1).toFixed(2) + "s",
    color: confettiColors[i % 5],
  }));

  // ── EXPORT / IMPORT ────────────────────────────────────────────────────────
  const exportData = () => {
    const allKeys = Object.keys(localStorage).filter((k) => k.startsWith("adhd-"));
    const data = {};
    allKeys.forEach((k) => { try { data[k] = JSON.parse(localStorage.getItem(k)); } catch {} });
    data["_exported"] = new Date().toISOString();
    data["_version"] = "1.0";
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `focusflow-backup-${todayKey()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importData = () => {
    setImportError("");
    setImportSuccess(false);
    try {
      const parsed = JSON.parse(importText);
      if (!parsed["_version"]) { setImportError("This doesn't look like a FocusFlow backup file."); return; }
      let count = 0;
      Object.entries(parsed).forEach(([k, v]) => {
        if (k.startsWith("adhd-")) { localStorage.setItem(k, JSON.stringify(v)); count++; }
      });
      setImportSuccess(true);
      setImportText("");
      setTimeout(() => window.location.reload(), 1500);
    } catch {
      setImportError("Invalid file — make sure you paste the full contents of your backup file.");
    }
  };

  // ── ONBOARDING WIZARD ─────────────────────────────────────────────────────
  const ONBOARDING_STEPS = [
    {
      title: "Welcome to FocusFlow ✦",
      subtitle: "Your ADHD life planner — built for your brain, not against it.",
      desc: "This is NOT another overwhelming productivity app. It's a gentle system designed around how ADHD brains actually work. Let's get you set up in 3 quick steps.",
      icon: "🧠",
      action: null,
    },
    {
      title: "Pick your theme",
      subtitle: "Choose what feels right for your eyes.",
      desc: "You can always change this later in the header.",
      icon: "🎨",
      action: "theme",
    },
    {
      title: "Choose your tabs",
      subtitle: "Hide the sections you don't need right now.",
      desc: "Start simple. You can always turn more on later in the ⚙️ Tabs menu.",
      icon: "📋",
      action: "tabs",
    },
    {
      title: "You're all set! 🎉",
      subtitle: "Start with the Daily tab and add your first MIT.",
      desc: "MIT = Most Important Task. Just 1–3 things that would make today feel like a win. Everything else is optional.",
      icon: "🚀",
      action: null,
    },
  ];

  const renderOnboarding = () => {
    const step = ONBOARDING_STEPS[onboardingStep];
    const isLast = onboardingStep === ONBOARDING_STEPS.length - 1;
    const t2 = THEMES[themeKey];

    return (
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.55)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div style={{ background: t2.surface, borderRadius: 20, padding: "32px 28px", maxWidth: 480, width: "100%", boxShadow: "0 24px 64px rgba(0,0,0,.25)" }}>
          {/* Progress dots */}
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 28 }}>
            {ONBOARDING_STEPS.map((_, i) => (
              <div key={i} style={{ width: i === onboardingStep ? 24 : 8, height: 8, borderRadius: 4, background: i === onboardingStep ? t2.accent : t2.border, transition: "all .3s" }} />
            ))}
          </div>

          {/* Icon */}
          <div style={{ textAlign: "center", fontSize: "3rem", marginBottom: 16 }}>{step.icon}</div>
          <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.5rem", fontWeight: 700, textAlign: "center", marginBottom: 6, color: t2.text }}>{step.title}</div>
          <div style={{ fontSize: ".9rem", fontWeight: 600, color: t2.accent, textAlign: "center", marginBottom: 12 }}>{step.subtitle}</div>
          <div style={{ fontSize: ".85rem", color: t2.textMuted, textAlign: "center", lineHeight: 1.6, marginBottom: 24 }}>{step.desc}</div>

          {/* Theme picker step */}
          {step.action === "theme" && (
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 24 }}>
              {Object.entries(THEMES).map(([key, th]) => (
                <div key={key} onClick={() => setThemeKey(key)}
                  style={{ width: 64, height: 64, borderRadius: 14, background: th.gradient, cursor: "pointer", border: `3px solid ${themeKey === key ? th.accent : "transparent"}`, transition: "all .2s", transform: themeKey === key ? "scale(1.1)" : "scale(1)" }}>
                  <div style={{ textAlign: "center", paddingTop: 10, fontSize: "1.2rem" }}>{themeKey === key ? "✓" : ""}</div>
                  <div style={{ textAlign: "center", fontSize: ".65rem", color: "#fff", fontWeight: 700, marginTop: 4 }}>{th.name.split(" ")[0]}</div>
                </div>
              ))}
            </div>
          )}

          {/* Tab visibility step */}
          {step.action === "tabs" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 24 }}>
              {tabConfig.filter(tc => tc.id !== "dashboard" && tc.id !== "daily").map((tc) => (
                <div key={tc.id} onClick={() => toggleTabVisible(tc.id)}
                  style={{ display: "flex", alignItems: "center", gap: 8, background: tc.visible ? t2.tag : t2.surface2, borderRadius: 10, padding: "8px 10px", cursor: "pointer", border: `1.5px solid ${tc.visible ? t2.accent : t2.border}`, transition: "all .2s" }}>
                  <div style={{ width: 32, height: 18, borderRadius: 9, background: tc.visible ? t2.accent : t2.border, position: "relative", flexShrink: 0, transition: "background .2s" }}>
                    <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: tc.visible ? 17 : 3, transition: "left .2s" }} />
                  </div>
                  <span style={{ fontSize: ".78rem", fontWeight: 500, color: tc.visible ? t2.text : t2.textMuted }}>{tc.label}</span>
                </div>
              ))}
            </div>
          )}

          {/* Navigation */}
          <div style={{ display: "flex", gap: 10 }}>
            {onboardingStep > 0 && (
              <button onClick={() => setOnboardingStep((s) => s - 1)}
                style={{ flex: 1, padding: "12px", borderRadius: 12, border: `1.5px solid ${t2.border}`, background: "transparent", color: t2.textMuted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".88rem" }}>
                ← Back
              </button>
            )}
            <button onClick={() => {
              if (isLast) { setOnboardingDone(true); setTab("daily"); }
              else setOnboardingStep((s) => s + 1);
            }}
              style={{ flex: 2, padding: "12px", borderRadius: 12, border: "none", background: t2.gradient, color: "#fff", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontSize: ".95rem", fontWeight: 700 }}>
              {isLast ? "🚀 Let's go!" : "Next →"}
            </button>
          </div>
          {!isLast && (
            <div style={{ textAlign: "center", marginTop: 12 }}>
              <span onClick={() => setOnboardingDone(true)} style={{ fontSize: ".78rem", color: t2.textMuted, cursor: "pointer", textDecoration: "underline" }}>Skip setup</span>
            </div>
          )}
        </div>
      </div>
    );
  };

  // ── MOOD / ENERGY TREND CHART ─────────────────────────────────────────────
  const renderMoodChart = () => {
    const last30 = Object.entries(history)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-30);

    if (last30.length < 2) return (
      <div className="card">
        <div className="card-title">📈 Energy & Mood Trends</div>
        <div style={{ textAlign: "center", color: t.textMuted, padding: "20px 0", fontSize: ".88rem" }}>
          Use the app for at least 2 days to see your trends here.
        </div>
      </div>
    );

    const W = 600, H = 160, PAD = 32;
    const chartW = W - PAD * 2;
    const chartH = H - PAD;

    const points = last30.map(([, d], i) => ({
      x: PAD + (i / (last30.length - 1)) * chartW,
      y: H - PAD - ((d.energy || 0) / 5) * chartH,
      energy: d.energy || 0,
      date: d.dateLabel?.split(",")[0] || "",
      mits: d.mits?.filter(m => m.done).length || 0,
      habits: Object.values(d.habitsDone || {}).filter(Boolean).length,
    }));

    const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const fillD = `${pathD} L${points[points.length - 1].x},${H - PAD + 2} L${points[0].x},${H - PAD + 2} Z`;

    const avgEnergy = (points.reduce((s, p) => s + p.energy, 0) / points.length).toFixed(1);
    const bestDay = points.reduce((a, b) => b.energy > a.energy ? b : a, points[0]);
    const totalHabits = points.reduce((s, p) => s + p.habits, 0);

    return (
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
          <div className="card-title" style={{ marginBottom: 0 }}>📈 Energy Trend (last {last30.length} days)</div>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowMoodChart(false)}>Hide</button>
        </div>

        {/* Mini stats */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 14 }}>
          <div className="stat-box"><div className="stat-num" style={{ fontSize: "1.4rem" }}>{avgEnergy}</div><div className="stat-label">Avg Energy /5</div></div>
          <div className="stat-box"><div className="stat-num" style={{ fontSize: "1.1rem" }}>{ENERGY_EMOJIS[Math.round(parseFloat(avgEnergy))]}</div><div className="stat-label">Your typical feel</div></div>
          <div className="stat-box"><div className="stat-num" style={{ fontSize: "1.1rem" }}>{totalHabits}</div><div className="stat-label">Total habits done</div></div>
        </div>

        {/* SVG chart */}
        <div style={{ overflowX: "auto" }}>
          <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", minWidth: 320, height: "auto" }}>
            {/* Grid lines */}
            {[0,1,2,3,4,5].map((level) => {
              const y = H - PAD - (level / 5) * chartH;
              return (
                <g key={level}>
                  <line x1={PAD} y1={y} x2={W - PAD} y2={y} stroke={t.border} strokeWidth="1" strokeDasharray={level === 0 ? "none" : "4,4"} />
                  <text x={PAD - 6} y={y + 4} textAnchor="end" fontSize="10" fill={t.textMuted}>{ENERGY_EMOJIS[level]}</text>
                </g>
              );
            })}

            {/* Fill */}
            <path d={fillD} fill={t.accent} opacity="0.12" />

            {/* Line */}
            <path d={pathD} fill="none" stroke={t.accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

            {/* Dots */}
            {points.map((p, i) => (
              <g key={i}>
                <circle cx={p.x} cy={p.y} r="4" fill={t.accent} />
                {i % Math.max(1, Math.floor(points.length / 8)) === 0 && (
                  <text x={p.x} y={H - 4} textAnchor="middle" fontSize="9" fill={t.textMuted}>{p.date}</text>
                )}
              </g>
            ))}

            {/* Best day marker */}
            <circle cx={bestDay.x} cy={bestDay.y} r="6" fill={t.accent2} />
            <text x={bestDay.x} y={bestDay.y - 10} textAnchor="middle" fontSize="9" fill={t.accent2} fontWeight="bold">best</text>
          </svg>
        </div>

        <div style={{ fontSize: ".78rem", color: t.textMuted, marginTop: 8 }}>
          💡 Look for patterns — what days do you feel best? What came before your low days?
        </div>

        {/* Sleep correlation */}
        {last30.some(([, d]) => d.sleepHours) && (
          <div style={{ marginTop: 14 }}>
            <div style={{ fontWeight: 700, fontSize: ".82rem", marginBottom: 8, color: t.textMuted }}>😴 Sleep Hours</div>
            <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 50 }}>
              {last30.map(([, d], i) => {
                const hrs = parseFloat(d.sleepHours) || 0;
                const h = (hrs / 10) * 100;
                const color = hrs <= 5 ? "#CC4444" : hrs === 6 ? "#CC8800" : "#34D399";
                return (
                  <div key={i} style={{ flex: 1 }}>
                    <div style={{ height: 44, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                      <div style={{ width: "70%", background: color, borderRadius: "3px 3px 0 0", height: `${h}%`, minHeight: h > 0 ? 3 : 0, opacity: .85 }} title={`${hrs}h`} />
                    </div>
                    {hrs > 0 && <div style={{ fontSize: ".6rem", color: t.textMuted, textAlign: "center" }}>{hrs}</div>}
                  </div>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 6, fontSize: ".72rem" }}>
              <span style={{ color: "#CC4444" }}>■ Low (≤5h)</span>
              <span style={{ color: "#CC8800" }}>■ OK (6h)</span>
              <span style={{ color: "#34D399" }}>■ Good (7h+)</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ── DASHBOARD ──────────────────────────────────────────────────────────────
  const renderDashboard = () => (
    <div>
      {/* Focus word / intention */}
      <div style={{ marginBottom: 20 }}>
        {day.focusWord
          ? <div className="focus-word">{day.focusWord}</div>
          : <div style={{ color: t.textMuted, fontStyle: "italic", fontSize: ".9rem" }}>
              No focus word set yet —{" "}
              <span style={{ color: t.accent, cursor: "pointer", fontWeight: 600 }}
                onClick={() => setTab("daily")}>open Daily to set one ✨</span>
            </div>}
        {day.bigWhy && <div className="big-why" style={{ marginTop: 4 }}>"Why: {day.bigWhy}"</div>}
      </div>

      {/* Stats */}
      <div className="dash-grid">
        <div className="stat-box" style={{ cursor: "pointer" }} onClick={() => setTab("daily")}>
          <div className="stat-num">{completedMits}/{day.mits.length || "—"}</div>
          <div className="stat-label">MITs Done</div>
        </div>
        <div className="stat-box" style={{ cursor: "pointer" }} onClick={() => setTab("habits")}>
          <div className="stat-num">{completedHabits}/{habits.length || "—"}</div>
          <div className="stat-label">Habits</div>
        </div>
        <div className="stat-box" style={{ cursor: "pointer" }} onClick={() => setTab("daily")}>
          <div className="stat-num">{totalProgress}%</div>
          <div className="stat-label">Day Score</div>
        </div>
        <div className="stat-box">
          <div className="stat-num">🔥{streak}</div>
          <div className="stat-label">Day Streak</div>
          {streak > 0 && (
            <div style={{ fontSize: ".65rem", color: t.textMuted, marginTop: 2 }}>1 grace day</div>
          )}
        </div>
      </div>

      {/* Energy + progress */}
      <div className="card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div className="card-title" style={{ marginBottom: 0 }}>⚡ Today's Energy</div>
          <button className="btn btn-sm" onClick={() => setTab("daily")} style={{ fontSize: ".75rem", padding: "5px 12px" }}>
            Open Daily →
          </button>
        </div>
        <div className="energy-track">
          {ENERGY_EMOJIS.map((e, i) => (
            <div key={i} className={`energy-pip${day.energy === i ? " active" : ""}`}
              onClick={() => updateDay("energy", i)}>{e}</div>
          ))}
          <span style={{ fontSize: ".82rem", color: t.textMuted, marginLeft: 8 }}>{ENERGY_LABELS[day.energy]}</span>
        </div>
        <div style={{ marginTop: 14 }}>
          <div className="progress-bar"><div className="progress-fill" style={{ width: totalProgress + "%" }} /></div>
          <div style={{ fontSize: ".78rem", color: t.textMuted, marginTop: 4 }}>
            {totalProgress}% complete &nbsp;·&nbsp; {completedMits}/{day.mits.length || 0} MITs &nbsp;+&nbsp; {completedHabits}/{habits.length} habits
          </div>
        </div>
      </div>

      {/* MITs + Week Goals */}
      <div className="section-grid">
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>🎯 Today's MITs</div>
          </div>
          {day.mits.length === 0 ? (
            <div style={{ textAlign: "center", padding: "14px 0" }}>
              <div style={{ fontSize: ".85rem", color: t.textMuted, marginBottom: 10 }}>No MITs set for today yet.</div>
              <button className="btn btn-sm" onClick={() => setTab("daily")}>+ Add in Daily tab</button>
            </div>
          ) : (
            day.mits.map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <div className={`check-box${m.done ? " done" : ""}`}
                  onClick={() => { updateDay(`mits.${i}.done`, !m.done); if (!m.done) triggerConfetti(1); }}>
                  {m.done && <span style={{ color: "#fff", fontSize: ".85rem" }}>✓</span>}
                </div>
                <span style={{ fontSize: ".88rem", textDecoration: m.done ? "line-through" : "none", color: m.done ? t.textMuted : t.text, flex: 1 }}>
                  {m.task || <span style={{ color: t.textMuted, fontStyle: "italic" }}>Untitled MIT</span>}
                </span>
              </div>
            ))
          )}
        </div>
        <div className="card">
          <div className="card-title">📋 This Week's Goals</div>
          {weekGoals.filter(g => g).length === 0 ? (
            <div style={{ textAlign: "center", padding: "14px 0" }}>
              <div style={{ fontSize: ".85rem", color: t.textMuted, marginBottom: 10 }}>No weekly goals set yet.</div>
              <button className="btn btn-sm" onClick={() => setTab("weekly")}>+ Set in Weekly tab</button>
            </div>
          ) : (
            weekGoals.filter(g => g).map((g, i) => (
              <div key={i} style={{ fontSize: ".88rem", padding: "6px 0", borderBottom: i < weekGoals.filter(g=>g).length - 1 ? `1px solid ${t.border}` : "none", display: "flex", gap: 8 }}>
                <span style={{ color: t.accent, fontWeight: 700, flexShrink: 0 }}>{i + 1}.</span>
                <span>{g}</span>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Quick nav to all tabs */}
      <div className="card">
        <div className="card-title">🚀 Quick Access</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {tabConfig.filter(tc => tc.visible && tc.id !== "dashboard").map((tc) => (
            <button key={tc.id} className="btn btn-ghost"
              style={{ fontSize: ".78rem", padding: "6px 12px" }}
              onClick={() => setTab(tc.id)}>
              {tc.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recent days */}
      {pastDays.length > 0 && (
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>📅 Recent Days</div>
            <button className="btn btn-ghost btn-sm" onClick={() => setTab("history")}>View all →</button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 10 }}>
            {pastDays.slice(0, 6).map((dk) => {
              const pd = history[dk];
              const pdM = (pd.mits || []).filter((m) => m.done).length;
              const pdTotal = (pd.mits || []).length;
              const pdH = Object.values(pd.habitsDone || {}).filter(Boolean).length;
              return (
                <div key={dk} className="history-card" onClick={() => { setViewingDate(dk); setTab("daily"); }}>
                  <div style={{ fontWeight: 700, fontSize: ".82rem", marginBottom: 4 }}>{pd.dateLabel?.split(",")[0]}</div>
                  <div style={{ fontSize: ".72rem", color: t.textMuted }}>{dk}</div>
                  <div style={{ marginTop: 8, display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <span className="tag">{pdM}/{pdTotal} MITs</span>
                    <span className="tag">{pdH} habits</span>
                  </div>
                  <div style={{ marginTop: 6 }}>
                    <div className="progress-bar" style={{ height: 4 }}>
                      <div style={{ height: "100%", borderRadius: 2, background: t.gradient, width: `${pdTotal > 0 ? (pdM / pdTotal) * 100 : 0}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mood/Energy trend chart */}
      {showMoodChart ? renderMoodChart() : (
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowMoodChart(true)}>
            📈 Show Energy Trends
          </button>
        </div>
      )}

      {/* Export / Import */}
      <div className="card" style={{ border: `1.5px solid ${t.border}` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: showExportImport ? 14 : 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: "1rem" }}>💾</span>
            <span style={{ fontWeight: 600, fontSize: ".88rem" }}>Backup & Restore</span>
            <span style={{ fontSize: ".75rem", color: t.textMuted }}>— protect your data</span>
          </div>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowExportImport((v) => !v)}>
            {showExportImport ? "Hide" : "Open"}
          </button>
        </div>
        {showExportImport && (
          <div>
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontSize: ".82rem", color: t.textMuted, marginBottom: 10 }}>
                ⚠️ Your data lives in this browser. If you clear browser storage or switch devices, it's gone. Export regularly to keep a backup.
              </div>
              <button className="btn" style={{ width: "100%" }} onClick={exportData}>
                ⬇️ Export All My Data (JSON backup)
              </button>
            </div>
            <div className="divider" />
            <div>
              <label className="label">Restore from backup</label>
              <div style={{ fontSize: ".78rem", color: t.textMuted, marginBottom: 8 }}>
                Open your backup JSON file, copy all the text, and paste it below. This will overwrite all current data.
              </div>
              <textarea className="input" style={{ minHeight: 80, fontFamily: "monospace", fontSize: ".75rem" }}
                placeholder='Paste your backup JSON here... {"adhd-theme":"calm","adhd-history":{...}}'
                value={importText} onChange={(e) => { setImportText(e.target.value); setImportError(""); setImportSuccess(false); }} />
              {importError && (
                <div style={{ color: "#CC4444", fontSize: ".8rem", marginTop: 6 }}>⚠️ {importError}</div>
              )}
              {importSuccess && (
                <div style={{ color: "#34D399", fontSize: ".8rem", marginTop: 6 }}>✓ Restored! Reloading...</div>
              )}
              <button className="btn" style={{ width: "100%", marginTop: 8, background: importText.trim() ? t.accent : t.border }}
                disabled={!importText.trim()} onClick={importData}>
                ⬆️ Restore Data
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  // ── DAILY ──────────────────────────────────────────────────────────────────
  const renderDaily = () => {
    // ── helpers that update array fields cleanly ──────────────────────────
    const deleteMit = (i) => {
      if (!isToday) return;
      const arr = day.mits.filter((_, idx) => idx !== i);
      updateDay("mits", arr);
    };
    const addMit = () => {
      if (!isToday) return;
      updateDay("mits", [...day.mits, { task: "", firstStep: "", done: false }]);
    };

    const deleteBlock = (i) => {
      if (!isToday) return;
      updateDay("blocks", day.blocks.filter((_, idx) => idx !== i));
    };
    const addBlock = () => {
      if (!isToday) return;
      updateDay("blocks", [...day.blocks, { time: "", label: "", energy: "Med", est: "", actual: "", done: false }]);
    };

    const deleteTodo = (i) => {
      if (!isToday) return;
      updateDay("todos", day.todos.filter((_, idx) => idx !== i));
    };

    const deleteWin = (i) => {
      if (!isToday) return;
      updateDay("wins", day.wins.filter((_, idx) => idx !== i));
    };
    const addWin = () => {
      if (!isToday) return;
      updateDay("wins", [...day.wins, ""]);
    };

    const deleteTomorrow = (i) => {
      if (!isToday) return;
      updateDay("tomorrowTop3", day.tomorrowTop3.filter((_, idx) => idx !== i));
    };
    const addTomorrow = () => {
      if (!isToday) return;
      updateDay("tomorrowTop3", [...day.tomorrowTop3, ""]);
    };

    const btnStyle = {
      background: "none", border: "none", cursor: isToday ? "pointer" : "not-allowed",
      color: t.textMuted, fontSize: ".85rem", padding: "2px 4px", opacity: isToday ? .5 : .2,
      lineHeight: 1, flexShrink: 0,
    };
    const deleteBtnStyle = { ...btnStyle, color: "#CC4444", opacity: isToday ? .55 : .2 };

    return (
      <div>
        {/* ── Header / read-only badge ── */}
        <div style={{ display: "flex", alignItems: "center", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
          <div className="section-header" style={{ marginBottom: 0 }}>📅 Daily Planner</div>
          {!isToday && <span className="readonly-badge">👁 Viewing Past Day — Read Only</span>}
          {!isToday && (
            <button className="btn btn-sm btn-ghost" onClick={() => setViewingDate(null)}>← Back to Today</button>
          )}
        </div>

        {/* ── Focus Word + Big Why ── */}
        <div className="card">
          {day.mits.length === 0 && day.blocks.length === 0 && isToday && (
            <div style={{ background: t.gradient, borderRadius: 12, padding: "16px 18px", marginBottom: 16 }}>
              <div style={{ color: "#fff", fontFamily: "Fraunces, serif", fontSize: "1.05rem", fontWeight: 600, marginBottom: 4 }}>
                👋 Fresh start! Let's plan your day.
              </div>
              <div style={{ color: "rgba(255,255,255,.85)", fontSize: ".85rem" }}>
                Set a Focus Word, add your MITs, and build your day below. You only need to do what works for you.
              </div>
            </div>
          )}
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 14 }}>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label className="label">Date</label>
              <input className="input" value={day.dateLabel} disabled />
            </div>
            <div style={{ flex: 1, minWidth: 160 }}>
              <label className="label">Focus Word</label>
              <input className="input" placeholder="e.g. Momentum, Calm, Brave..." value={day.focusWord}
                onChange={(e) => updateDay("focusWord", e.target.value)} {...RO} />
            </div>
          </div>
          <label className="label">Big Why — Why does today matter?</label>
          <input className="input" placeholder="e.g. I'm building a life I'm proud of..." value={day.bigWhy}
            onChange={(e) => updateDay("bigWhy", e.target.value)} {...RO} />
        </div>

        {/* ── Morning Check-In ── */}
        <div className="card">
          <div className="card-title">🌡️ Morning Check-In</div>
          <div style={{ marginBottom: 14 }}>
            <label className="label">Energy Level</label>
            <div className="energy-track">
              {ENERGY_EMOJIS.map((e, i) => (
                <div key={i} className={`energy-pip${day.energy === i ? " active" : ""}`}
                  style={{ cursor: isToday ? "pointer" : "default" }}
                  onClick={() => isToday && updateDay("energy", i)}>{e}</div>
              ))}
              <span style={{ fontSize: ".8rem", color: t.textMuted }}>{ENERGY_LABELS[day.energy]}</span>
            </div>
          </div>
          <div className="section-grid">
            <div>
              <label className="label">What drained/recharged me yesterday?</label>
              <textarea className="input" value={day.moodNote}
                onChange={(e) => updateDay("moodNote", e.target.value)} placeholder="Quick reflection..." {...RO} />
            </div>
            <div>
              <label className="label">Quick Win from Yesterday 🎉</label>
              <textarea className="input" value={day.wins[0] || ""}
                onChange={(e) => { const w = [...day.wins]; w[0] = e.target.value; updateDay("wins", w); }}
                placeholder="Something to celebrate..." {...RO} />
            </div>
          </div>

          {/* Sleep tracker */}
          <div style={{ marginTop: 14 }}>
            <label className="label">😴 Hours Slept Last Night</label>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {["4","5","6","7","8","9","9+"].map((h) => {
                const isSelected = day.sleepHours === h;
                const isBad = ["4","5"].includes(h);
                const isOk = h === "6";
                const isGood = ["7","8","9","9+"].includes(h);
                return (
                  <button key={h} onClick={() => isToday && updateDay("sleepHours", h)} {...RO}
                    style={{ padding: "8px 14px", borderRadius: 10, border: `1.5px solid ${isSelected ? t.accent : t.border}`,
                      background: isSelected ? t.accent : t.surface2,
                      color: isSelected ? "#fff" : isBad ? "#CC4444" : isOk ? "#CC8800" : "#2E7D32",
                      fontWeight: 600, cursor: isToday ? "pointer" : "default", fontFamily: "'DM Sans',sans-serif", fontSize: ".85rem", transition: "all .15s" }}>
                    {h}h
                  </button>
                );
              })}
              {day.sleepHours && (
                <span style={{ fontSize: ".82rem", color: t.textMuted }}>
                  {["4","5"].includes(day.sleepHours) ? "😬 Low sleep amplifies ADHD symptoms. Be gentle today." :
                   day.sleepHours === "6" ? "😐 Slightly under. Try to rest this afternoon if you can." :
                   "😊 Good sleep! Your brain is ready."}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* ── MITs — fully customizable ── */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>🎯 Most Important Tasks</div>
            {isToday && (
              <button className="btn btn-sm" onClick={addMit}>+ Add MIT</button>
            )}
          </div>
          <div style={{ fontSize: ".8rem", color: t.textMuted, marginBottom: 12 }}>
            Add as many as you need. Each one has a "First Step" to help you start. ✕ removes it.
          </div>
          {day.mits.length === 0 && (
            <div style={{ textAlign: "center", color: t.textMuted, fontStyle: "italic", padding: "16px 0", fontSize: ".88rem" }}>
              No MITs yet — hit "+ Add MIT" to add your first priority!
            </div>
          )}
          {day.mits.map((m, i) => (
            <div key={i} style={{ background: t.surface2, borderRadius: 12, padding: "12px 14px", marginBottom: 10, border: `1.5px solid ${m.done ? t.accent : "transparent"}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div className={`check-box${m.done ? " done" : ""}`}
                  style={{ cursor: isToday ? "pointer" : "default" }}
                  onClick={() => { if (!isToday) return; updateDay(`mits.${i}.done`, !m.done); if (!m.done) triggerConfetti(1); }}>
                  {m.done && <span style={{ color: "#fff", fontSize: ".85rem" }}>✓</span>}
                </div>
                <span style={{ fontSize: ".75rem", fontWeight: 700, color: t.accent, textTransform: "uppercase", letterSpacing: ".06em", flex: 1 }}>
                  MIT {i + 1}
                </span>
                <button style={deleteBtnStyle} title="Remove this MIT" onClick={() => deleteMit(i)}>✕</button>
              </div>
              <input className="input" style={{ marginBottom: 8 }} placeholder="What's the task?"
                value={m.task} onChange={(e) => updateDay(`mits.${i}.task`, e.target.value)} {...RO} />
              <input className="input" placeholder="🚀 First tiny step to start (makes it easier to begin)..."
                value={m.firstStep} onChange={(e) => updateDay(`mits.${i}.firstStep`, e.target.value)} {...RO} />
            </div>
          ))}
          {isToday && (
            <button className="btn btn-ghost btn-sm" style={{ width: "100%", marginTop: 4 }} onClick={addMit}>
              + Add Another MIT
            </button>
          )}
        </div>

        {/* ── Focus Blocks — add + delete per row ── */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>⏱️ Focus Blocks</div>
            {isToday && (
              <button className="btn btn-sm" onClick={addBlock}>+ Add Block</button>
            )}
          </div>
          <div style={{ fontSize: ".8rem", color: t.textMuted, marginBottom: 12 }}>
            Plan your day in chunks. Set a time label, task, energy level, and estimate. ✕ to remove a block.
          </div>
          {day.blocks.length === 0 && (
            <div style={{ textAlign: "center", color: t.textMuted, fontStyle: "italic", padding: "12px 0", fontSize: ".88rem" }}>
              No blocks yet — hit "+ Add Block" to plan your day.
            </div>
          )}
          <div style={{ overflowX: "auto" }}>
            {day.blocks.length > 0 && (
              <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 80px 60px 60px 28px 24px", gap: 8, marginBottom: 8 }}>
                {["Time", "Task", "Energy", "Est(m)", "Actual", "✓", ""].map((h, i) => (
                  <div key={i} className="label" style={{ marginBottom: 0 }}>{h}</div>
                ))}
              </div>
            )}
            {day.blocks.map((b, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "90px 1fr 80px 60px 60px 28px 24px", gap: 8, alignItems: "center", marginBottom: 8 }}>
                <input className="input" value={b.time} onChange={(e) => updateDay(`blocks.${i}.time`, e.target.value)} placeholder="Morning" {...RO} />
                <input className="input" value={b.label} onChange={(e) => updateDay(`blocks.${i}.label`, e.target.value)} placeholder="What are you doing?" {...RO} />
                <select className="input" value={b.energy} onChange={(e) => updateDay(`blocks.${i}.energy`, e.target.value)} {...RO}>
                  <option>High</option><option>Med</option><option>Low</option>
                </select>
                <input className="input" value={b.est} onChange={(e) => updateDay(`blocks.${i}.est`, e.target.value)} placeholder="60" {...RO} />
                <input className="input" value={b.actual} onChange={(e) => updateDay(`blocks.${i}.actual`, e.target.value)} placeholder="—" {...RO} />
                <div className={`check-box${b.done ? " done" : ""}`}
                  style={{ cursor: isToday ? "pointer" : "default" }}
                  onClick={() => { if (!isToday) return; updateDay(`blocks.${i}.done`, !b.done); if (!b.done) triggerConfetti(1); }}>
                  {b.done && <span style={{ color: "#fff", fontSize: ".85rem" }}>✓</span>}
                </div>
                <button style={deleteBtnStyle} title="Delete block" onClick={() => deleteBlock(i)}>✕</button>
              </div>
            ))}
          </div>
        </div>

        {/* ── Task List + Brain Dump ── */}
        <div className="section-grid">
          <div className="card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <div className="card-title" style={{ marginBottom: 0 }}>📋 Task List</div>
              {isToday && (
                <button className="btn btn-sm" onClick={() => updateDay("todos", [...day.todos, { text: "", priority: "Med", done: false }])}>
                  + Add
                </button>
              )}
            </div>
            {day.todos.length === 0 && (
              <div style={{ color: t.textMuted, fontStyle: "italic", fontSize: ".85rem", padding: "8px 0" }}>No tasks — hit + Add to start your list.</div>
            )}
            {day.todos.map((td, i) => (
              <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                <div className={`check-box${td.done ? " done" : ""}`}
                  style={{ cursor: isToday ? "pointer" : "default" }}
                  onClick={() => { if (!isToday) return; const t2 = [...day.todos]; t2[i].done = !t2[i].done; updateDay("todos", t2); if (!td.done) triggerConfetti(1); }}>
                  {td.done && <span style={{ color: "#fff", fontSize: ".85rem" }}>✓</span>}
                </div>
                <input className="input" style={{ flex: 1 }} placeholder="Task..."
                  value={td.text} onChange={(e) => { const t2 = [...day.todos]; t2[i].text = e.target.value; updateDay("todos", t2); }} {...RO} />
                <select className="input" style={{ width: 70 }} value={td.priority}
                  onChange={(e) => { const t2 = [...day.todos]; t2[i].priority = e.target.value; updateDay("todos", t2); }} {...RO}>
                  <option>High</option><option>Med</option><option>Low</option>
                </select>
                <button style={deleteBtnStyle} onClick={() => deleteTodo(i)}>✕</button>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-title">🧠 Brain Dump Parking Lot</div>
            <div style={{ fontSize: ".8rem", color: t.textMuted, marginBottom: 8 }}>Distracting thought? Park it here, come back later.</div>
            <textarea className="input" style={{ minHeight: 140 }} value={day.brainDump}
              onChange={(e) => updateDay("brainDump", e.target.value)}
              placeholder="Random thoughts, ideas, distractions — dump them all here..." {...RO} />
          </div>
        </div>

        {/* ── Evening Wind-Down ── */}
        <div className="card">
          <div className="card-title">🌙 Evening Wind-Down</div>
          <div className="section-grid">

            {/* Wins — add/delete */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <label className="label" style={{ marginBottom: 0 }}>Today's Wins 🏆</label>
                {isToday && <button style={{ ...btnStyle, fontSize: ".75rem", opacity: .7, color: t.accent }} onClick={addWin}>+ Win</button>}
              </div>
              {day.wins.slice(1).map((w, i) => (
                <div key={i + 1} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 8 }}>
                  <span style={{ fontSize: ".9rem" }}>🌟</span>
                  <input className="input" style={{ flex: 1 }} placeholder={`Win ${i + 1}...`}
                    value={w} onChange={(e) => { const arr = [...day.wins]; arr[i + 1] = e.target.value; updateDay("wins", arr); }} {...RO} />
                  <button style={deleteBtnStyle} onClick={() => deleteWin(i + 1)}>✕</button>
                </div>
              ))}
              {day.wins.length <= 1 && (
                <div style={{ color: t.textMuted, fontStyle: "italic", fontSize: ".82rem" }}>Tap "+ Win" to log what went well today.</div>
              )}
            </div>

            {/* Reflection */}
            <div>
              <div style={{ marginBottom: 12 }}>
                <label className="label">What Worked?</label>
                <textarea className="input" value={day.whatWorked}
                  onChange={(e) => updateDay("whatWorked", e.target.value)} placeholder="Strategies, routines, or moments that helped you today..." {...RO} />
              </div>
              <div>
                <label className="label">Adjust Tomorrow</label>
                <textarea className="input" value={day.adjustment}
                  onChange={(e) => updateDay("adjustment", e.target.value)} placeholder="One thing you'd do differently tomorrow..." {...RO} />
              </div>
            </div>
          </div>

          <div className="divider" />

          {/* Tomorrow preview — add/delete */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <label className="label" style={{ marginBottom: 0 }}>Tomorrow's Priorities</label>
            {isToday && <button style={{ ...btnStyle, fontSize: ".75rem", opacity: .7, color: t.accent }} onClick={addTomorrow}>+ Add</button>}
          </div>
          {day.tomorrowTop3.map((t2, i) => (
            <div key={i} style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 8 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", background: t.gradient, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: ".72rem", fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
              <input className="input" placeholder={`Priority ${i + 1}...`}
                value={t2} onChange={(e) => { const arr = [...day.tomorrowTop3]; arr[i] = e.target.value; updateDay("tomorrowTop3", arr); }} {...RO} />
              <button style={deleteBtnStyle} onClick={() => deleteTomorrow(i)}>✕</button>
            </div>
          ))}
          {day.tomorrowTop3.length === 0 && (
            <div style={{ color: t.textMuted, fontStyle: "italic", fontSize: ".82rem", marginBottom: 8 }}>No priorities set yet — tap "+ Add" above.</div>
          )}

          {/* Reflection prompts — customizable */}
          <div style={{ marginTop: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span className="label" style={{ marginBottom: 0 }}>Evening Reflections</span>
              {isToday && (
                <button onClick={() => setReflectionPrompts((p) => [...p, "New reflection..."])}
                  style={{ background: "none", border: "none", cursor: "pointer", fontSize: ".75rem", color: t.accent, fontWeight: 600, fontFamily: "'DM Sans',sans-serif" }}>
                  + Add Prompt
                </button>
              )}
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              {reflectionPrompts.map((q, i) => (
                <div key={i} style={{ background: t.surface2, borderRadius: 10, padding: "8px 12px", fontSize: ".82rem", color: t.textMuted, flex: 1, minWidth: 140, display: "flex", gap: 6, alignItems: "center" }}>
                  <span>💭</span>
                  <input
                    style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: ".82rem", color: t.textMuted, fontFamily: "'DM Sans',sans-serif", minWidth: 0 }}
                    value={q}
                    disabled={!isToday}
                    onChange={(e) => setReflectionPrompts((p) => p.map((x, idx) => idx === i ? e.target.value : x))} />
                  {isToday && (
                    <button onClick={() => setReflectionPrompts((p) => p.filter((_, idx) => idx !== i))}
                      style={{ background: "none", border: "none", cursor: "pointer", color: "#CC4444", fontSize: ".75rem", opacity: .5, flexShrink: 0 }}>✕</button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ── HISTORY ────────────────────────────────────────────────────────────────
  const renderHistory = () => (
    <div>
      <div className="section-header">📚 Day History</div>
      {pastDays.length === 0 ? (
        <div className="card" style={{ textAlign: "center", color: t.textMuted, padding: 40 }}>
          <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>📅</div>
          <div style={{ fontWeight: 600 }}>No past days yet — come back tomorrow!</div>
          <div style={{ fontSize: ".82rem", marginTop: 8 }}>Each day auto-saves and archives here when a new day begins.</div>
        </div>
      ) : (
        <>
          <div style={{ fontSize: ".85rem", color: t.textMuted, marginBottom: 16 }}>
            {pastDays.length} day{pastDays.length > 1 ? "s" : ""} archived. Click any day to review it.
          </div>
          {pastDays.map((dk) => {
            const pd = history[dk];
            const pdM = (pd.mits || []).filter((m) => m.done).length;
            const pdH = Object.values(pd.habitsDone || {}).filter(Boolean).length;
            const pdB = (pd.blocks || []).filter((b) => b.done).length;
            const pdTotal = Math.round(((pdM + pdH) / (3 + habits.length)) * 100);
            return (
              <div key={dk} className={`history-card${viewingDate === dk ? " active-hist" : ""}`}
                onClick={() => { setViewingDate(dk); setTab("daily"); }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: ".95rem" }}>{pd.dateLabel}</div>
                    {pd.focusWord && <div style={{ fontSize: ".82rem", color: t.accent, marginTop: 2 }}>✦ {pd.focusWord}</div>}
                    {pd.bigWhy && <div style={{ fontSize: ".8rem", color: t.textMuted, fontStyle: "italic", marginTop: 2 }}>"{pd.bigWhy}"</div>}
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center" }}>
                    <span className="tag">{pdM}/{pd.mits?.length || 0} MITs</span>
                    <span className="tag">{pdH} habits ✓</span>
                    {pd.sleepHours && <span className="tag">😴 {pd.sleepHours}h</span>}
                    <span className="tag">{pdTotal}%</span>
                    <span style={{ fontSize: "1.1rem" }}>{ENERGY_EMOJIS[pd.energy]}</span>
                  </div>
                </div>
                {(pd.wins || []).some((w) => w) && (
                  <div style={{ marginTop: 10 }}>
                    {(pd.wins || []).filter((w) => w).map((w, i) => (
                      <div key={i} style={{ fontSize: ".83rem", color: t.textMuted }}>🌟 {w}</div>
                    ))}
                  </div>
                )}
                <div style={{ marginTop: 10 }}>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: pdTotal + "%" }} /></div>
                </div>
                <div style={{ fontSize: ".75rem", color: t.accent, marginTop: 8, fontWeight: 600 }}>Tap to view full day →</div>
              </div>
            );
          })}
        </>
      )}
    </div>
  );

  // ── WEEKLY ─────────────────────────────────────────────────────────────────
  const renderWeekly = () => {
    const DAY_ENERGY_COLORS = { Low: "#7C9A92", Med: "#FFB347", High: "#FF6B9D" };
    const selfCareDone = weekSelfCare.filter((s) => s.done).length;

    // Get current week dates (Mon–Sun)
    const getWeekDates = () => {
      const now = new Date();
      const day = now.getDay();
      const monday = new Date(now);
      monday.setDate(now.getDate() - ((day + 6) % 7));
      return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      });
    };
    const weekDates = getWeekDates();
    const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

    return (
      <div>
        <div className="section-header">📆 Weekly Planner</div>

        {/* Weekly intention */}
        <div className="card" style={{ background: t.gradient, border: "none" }}>
          <div style={{ color: "#fff" }}>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.1rem", fontWeight: 700, marginBottom: 8 }}>
              This week, I want to feel...
            </div>
            <input
              style={{ width: "100%", background: "rgba(255,255,255,.2)", border: "1.5px solid rgba(255,255,255,.4)", borderRadius: 10, padding: "10px 14px", color: "#fff", fontFamily: "'DM Sans',sans-serif", fontSize: ".95rem", outline: "none" }}
              placeholder="e.g. Calm, in control, proud of myself..."
              value={weekReview.feelGood}
              onChange={(e) => setWeekReview((r) => ({ ...r, feelGood: e.target.value }))} />
          </div>
        </div>

        {/* Top goals — add/delete */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>🎯 Priorities This Week</div>
            <button className="btn btn-sm" onClick={() => setWeekGoals((g) => [...g, ""])}>+ Add</button>
          </div>
          <div style={{ fontSize: ".8rem", color: t.textMuted, marginBottom: 12 }}>
            What would make this week feel successful? Add as many or as few as you need.
          </div>
          {weekGoals.length === 0 && (
            <div style={{ color: t.textMuted, fontStyle: "italic", fontSize: ".85rem", padding: "8px 0" }}>
              No priorities yet — hit "+ Add" to set your first one.
            </div>
          )}
          {weekGoals.map((g, i) => (
            <div key={i} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: t.gradient, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: ".85rem", fontWeight: 700, flexShrink: 0 }}>{i + 1}</div>
              <input className="input" placeholder={`Priority ${i + 1}...`} value={g}
                onChange={(e) => { const arr = [...weekGoals]; arr[i] = e.target.value; setWeekGoals(arr); }} />
              <button onClick={() => setWeekGoals((arr) => arr.filter((_, idx) => idx !== i))}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#CC4444", fontSize: ".9rem", opacity: .55, flexShrink: 0 }}>✕</button>
            </div>
          ))}
        </div>

        {/* Day-by-day planner */}
        <div className="card">
          <div className="card-title">📅 Plan Your Week</div>
          <div style={{ fontSize: ".8rem", color: t.textMuted, marginBottom: 14 }}>
            Set a theme or intention for each day. Note any appointments, errands, or things you want to tackle. Set your expected energy so you can plan accordingly.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
            {DAY_NAMES.map((dayName, i) => {
              const d = weekThemeDays[dayName];
              const isWeekend = dayName === "Saturday" || dayName === "Sunday";
              return (
                <div key={dayName} style={{
                  background: isWeekend ? t.surface2 : t.surface,
                  border: `1.5px solid ${isWeekend ? t.border : t.border}`,
                  borderTop: `3px solid ${DAY_ENERGY_COLORS[d.energy]}`,
                  borderRadius: 12, padding: 12,
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: ".85rem", color: t.accent }}>{dayName}</div>
                      <div style={{ fontSize: ".72rem", color: t.textMuted }}>{weekDates[i]}</div>
                    </div>
                    <select
                      style={{ background: `${DAY_ENERGY_COLORS[d.energy]}22`, border: `1px solid ${DAY_ENERGY_COLORS[d.energy]}`, borderRadius: 8, padding: "3px 6px", fontSize: ".7rem", fontWeight: 700, color: DAY_ENERGY_COLORS[d.energy], cursor: "pointer", fontFamily: "'DM Sans',sans-serif", outline: "none" }}
                      value={d.energy}
                      onChange={(e) => setWeekThemeDays((prev) => ({ ...prev, [dayName]: { ...prev[dayName], energy: e.target.value } }))}>
                      <option value="Low">😴 Low</option>
                      <option value="Med">😊 Med</option>
                      <option value="High">⚡ High</option>
                    </select>
                  </div>
                  <input className="input" placeholder={isWeekend ? "Rest / fun plan..." : "Day theme..."} style={{ marginBottom: 6, fontSize: ".8rem" }}
                    value={d.theme}
                    onChange={(e) => setWeekThemeDays((prev) => ({ ...prev, [dayName]: { ...prev[dayName], theme: e.target.value } }))} />
                  <textarea className="input" placeholder="Appointments, tasks, errands..." style={{ minHeight: 70, fontSize: ".77rem", resize: "none" }}
                    value={d.tasks}
                    onChange={(e) => setWeekThemeDays((prev) => ({ ...prev, [dayName]: { ...prev[dayName], tasks: e.target.value } }))} />
                </div>
              );
            })}
          </div>
        </div>

        {/* Self-care check-in */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>💚 Self-Care Check-In</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ fontSize: ".8rem", color: t.textMuted }}>{selfCareDone}/{weekSelfCare.length}</span>
              <button className="btn btn-sm btn-ghost"
                onClick={() => setWeekSelfCare((s) => [...s, { id: Date.now(), text: "New self-care item", done: false }])}>
                + Add
              </button>
            </div>
          </div>
          <div style={{ fontSize: ".8rem", color: t.textMuted, marginBottom: 12 }}>
            ADHD isn't just about productivity. Customize this list for what matters to you.
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {weekSelfCare.map((item) => (
              <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 8, background: item.done ? t.tag : t.surface2, borderRadius: 10, padding: "8px 10px", border: `1.5px solid ${item.done ? t.accent : "transparent"}`, transition: "all .2s" }}>
                <div className={`check-box${item.done ? " done" : ""}`} style={{ flexShrink: 0, cursor: "pointer" }}
                  onClick={() => setWeekSelfCare((s) => s.map((x) => x.id === item.id ? { ...x, done: !x.done } : x))}>
                  {item.done && <span style={{ color: "#fff", fontSize: ".75rem" }}>✓</span>}
                </div>
                <input
                  style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: ".82rem", color: item.done ? t.textMuted : t.text, textDecoration: item.done ? "line-through" : "none", fontFamily: "'DM Sans',sans-serif", minWidth: 0 }}
                  value={item.text}
                  onChange={(e) => setWeekSelfCare((s) => s.map((x) => x.id === item.id ? { ...x, text: e.target.value } : x))} />
                <button onClick={() => setWeekSelfCare((s) => s.filter((x) => x.id !== item.id))}
                  style={{ background: "none", border: "none", cursor: "pointer", color: "#CC4444", fontSize: ".8rem", opacity: .5, flexShrink: 0 }}>✕</button>
              </div>
            ))}
          </div>
          {weekSelfCare.length === 0 && (
            <div style={{ color: t.textMuted, fontStyle: "italic", fontSize: ".85rem", padding: "8px 0" }}>No items — hit "+ Add" to build your self-care list.</div>
          )}
          {weekSelfCare.length > 0 && (
            <div style={{ marginTop: 12 }}>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(selfCareDone / weekSelfCare.length) * 100}%` }} />
              </div>
            </div>
          )}
        </div>

        {/* Weekly wins — add/delete */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>🏆 This Week's Wins</div>
            <button className="btn btn-sm" onClick={() => setWeekWins((w) => [...w, ""])}>+ Add Win</button>
          </div>
          <div style={{ fontSize: ".8rem", color: t.textMuted, marginBottom: 12 }}>
            What went well? Big or tiny — it all counts. ADHD brains need to log wins deliberately.
          </div>
          {weekWins.length === 0 && (
            <div style={{ color: t.textMuted, fontStyle: "italic", fontSize: ".85rem", padding: "8px 0" }}>
              No wins logged yet — hit "+ Add Win" to celebrate something.
            </div>
          )}
          {weekWins.map((w, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
              <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>🌟</span>
              <input className="input" placeholder="What went well this week?" value={w}
                onChange={(e) => { const arr = [...weekWins]; arr[i] = e.target.value; setWeekWins(arr); }} />
              <button onClick={() => setWeekWins((arr) => arr.filter((_, idx) => idx !== i))}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#CC4444", fontSize: ".9rem", opacity: .55, flexShrink: 0 }}>✕</button>
            </div>
          ))}
        </div>

        {/* Weekly review */}
        <div className="card">
          <div className="card-title">🔍 Weekly Review</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label className="label">Energy Patterns I Noticed</label>
              <textarea className="input" placeholder="e.g. Mornings were great, afternoons crashed..."
                value={weekReview.patterns}
                onChange={(e) => setWeekReview((r) => ({ ...r, patterns: e.target.value }))} />
            </div>
            <div>
              <label className="label">What I Learned About Myself</label>
              <textarea className="input" placeholder="e.g. I focus better with music, I need more breaks..."
                value={weekReview.lessons}
                onChange={(e) => setWeekReview((r) => ({ ...r, lessons: e.target.value }))} />
            </div>
            <div>
              <label className="label">Carrying Over to Next Week</label>
              <textarea className="input" placeholder="Unfinished tasks — no shame, just awareness..."
                value={weekReview.carryovers}
                onChange={(e) => setWeekReview((r) => ({ ...r, carryovers: e.target.value }))} />
            </div>
            <div>
              <label className="label">My Intention for Next Week</label>
              <textarea className="input" placeholder="One word or phrase to guide next week..."
                value={weekReview.nextWeekIntention}
                onChange={(e) => setWeekReview((r) => ({ ...r, nextWeekIntention: e.target.value }))} />
            </div>
          </div>
        </div>

        {/* ADHD tip */}
        <div className="card" style={{ background: t.gradient, border: "none" }}>
          <div style={{ color: "#fff", fontSize: ".88rem" }}>
            💡 <strong>Weekly planning tip:</strong> Don't plan every hour — plan your energy. Schedule hard things when you're typically sharp, easy things when you're not. A realistic plan you follow beats a perfect plan you abandon.
          </div>
        </div>
      </div>
    );
  };

  // ── HABITS ─────────────────────────────────────────────────────────────────
  const renderHabits = () => {
    const addHabit = () => {
      if (!habitNewLabel.trim()) return;
      setHabits((prev) => [...prev, { id: `custom-${Date.now()}`, icon: habitNewIcon, label: habitNewLabel.trim() }]);
      setHabitNewLabel("");
      setHabitNewIcon("✨");
      setHabitShowAdd(false);
      setHabitShowEmoji(false);
    };

    const deleteHabit = (id) => {
      setHabits((prev) => prev.filter((h) => h.id !== id));
      // Also clear it from today's habitsDone
      updateDay(`habitsDone.${id}`, false);
      setHabitDeletingId(null);
    };

    const updateHabit = (id, field, val) =>
      setHabits((prev) => prev.map((h) => h.id === id ? { ...h, [field]: val } : h));

    return (
      <div>
        <div className="section-header">🔁 Habit Tracker</div>

        {/* Today's habits */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>Today's Habits</div>
            <button
              onClick={() => { setHabitShowAdd((v) => !v); setHabitDeletingId(null); setHabitEditingId(null); }}
              style={{ background: habitShowAdd ? t.accent : t.surface2, border: `1.5px solid ${habitShowAdd ? t.accent : t.border}`, borderRadius: 10, padding: "5px 12px", fontSize: ".78rem", fontWeight: 600, color: habitShowAdd ? "#fff" : t.textMuted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
              {habitShowAdd ? "✕ Cancel" : "+ Add Habit"}
            </button>
          </div>
          <div style={{ fontSize: ".82rem", color: t.textMuted, marginBottom: 14 }}>
            Tap to mark done. These are <em>your</em> habits — add, rename, or remove any of them.
          </div>

          {/* Add habit form */}
          {habitShowAdd && (
            <div style={{ background: t.surface2, borderRadius: 12, padding: 14, marginBottom: 16, border: `1.5px solid ${t.accent}` }}>
              <div style={{ fontSize: ".82rem", fontWeight: 600, color: t.accent, marginBottom: 10 }}>New Habit</div>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end", flexWrap: "wrap" }}>
                {/* Emoji picker */}
                <div style={{ position: "relative" }}>
                  <label className="label">Icon</label>
                  <div onClick={() => setHabitShowEmoji((v) => !v)}
                    style={{ width: 46, height: 42, borderRadius: 10, border: `1.5px solid ${t.border}`, background: t.surface, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", cursor: "pointer" }}>
                    {habitNewIcon}
                  </div>
                  {habitShowEmoji && (
                    <div style={{ position: "absolute", top: "110%", left: 0, background: t.surface, border: `1.5px solid ${t.border}`, borderRadius: 12, padding: 10, display: "flex", flexWrap: "wrap", gap: 5, width: 250, zIndex: 100, boxShadow: "0 8px 24px rgba(0,0,0,.14)" }}>
                      {HABIT_EMOJIS.map((e) => (
                        <div key={e} onClick={() => { setHabitNewIcon(e); setHabitShowEmoji(false); }}
                          style={{ width: 34, height: 34, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", cursor: "pointer", background: habitNewIcon === e ? t.tag : "transparent", border: `1.5px solid ${habitNewIcon === e ? t.accent : "transparent"}` }}>
                          {e}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 160 }}>
                  <label className="label">Habit Name</label>
                  <input className="input" placeholder="e.g. Read 10 pages, Take vitamins..."
                    value={habitNewLabel} autoFocus
                    onChange={(e) => setHabitNewLabel(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addHabit()} />
                </div>
                <button className="btn" onClick={addHabit} style={{ alignSelf: "flex-end" }}>Add</button>
              </div>
            </div>
          )}

          {/* Habit grid */}
          <div className="habit-grid">
            {habits.map((h) => {
              const isDone = day.habitsDone[h.id];
              const isDeleting = habitDeletingId === h.id;
              const isEditing = habitEditingId === h.id;

              if (isDeleting) {
                return (
                  <div key={h.id} style={{ background: "#FFF0F0", border: "1.5px solid #FFCCCC", borderRadius: 12, padding: "10px 8px", textAlign: "center" }}>
                    <div style={{ fontSize: ".75rem", color: "#CC4444", fontWeight: 600, marginBottom: 8 }}>Remove "{h.label}"?</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button onClick={() => deleteHabit(h.id)}
                        style={{ flex: 1, background: "#CC4444", border: "none", borderRadius: 6, padding: "5px", fontSize: ".72rem", color: "#fff", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>
                        Yes
                      </button>
                      <button onClick={() => setHabitDeletingId(null)}
                        style={{ flex: 1, background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 6, padding: "5px", fontSize: ".72rem", color: t.textMuted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                        No
                      </button>
                    </div>
                  </div>
                );
              }

              if (isEditing) {
                return (
                  <div key={h.id} style={{ background: t.surface2, border: `1.5px solid ${t.accent}`, borderRadius: 12, padding: "10px 8px" }}>
                    <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginBottom: 6, justifyContent: "center" }}>
                      {HABIT_EMOJIS.slice(0, 12).map((e) => (
                        <div key={e} onClick={() => updateHabit(h.id, "icon", e)}
                          style={{ width: 26, height: 26, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".95rem", cursor: "pointer", background: h.icon === e ? t.tag : "transparent", border: `1.5px solid ${h.icon === e ? t.accent : "transparent"}` }}>
                          {e}
                        </div>
                      ))}
                    </div>
                    <input className="input" style={{ fontSize: ".78rem", marginBottom: 6, textAlign: "center" }}
                      value={h.label} onChange={(e) => updateHabit(h.id, "label", e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && setHabitEditingId(null)} />
                    <button onClick={() => setHabitEditingId(null)}
                      style={{ width: "100%", background: t.accent, border: "none", borderRadius: 6, padding: "4px", fontSize: ".72rem", color: "#fff", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>
                      ✓ Save
                    </button>
                  </div>
                );
              }

              return (
                <div key={h.id} style={{ position: "relative" }}>
                  <div className={`habit-item${isDone ? " done" : ""}`}
                    onClick={() => { updateDay(`habitsDone.${h.id}`, !isDone); if (!isDone) triggerHabitConfetti(); }}>
                    <div style={{ fontSize: "1.4rem" }}>{h.icon}</div>
                    <div style={{ fontSize: ".72rem", color: t.textMuted, marginTop: 4, fontWeight: 500, lineHeight: 1.3, textAlign: "center" }}>{h.label}</div>
                    {isDone && <div style={{ fontSize: ".7rem", color: t.accent, fontWeight: 700, marginTop: 2 }}>✓ Done!</div>}
                  </div>
                  {/* Edit / delete controls */}
                  <div style={{ position: "absolute", top: 4, right: 4, display: "flex", gap: 2 }}
                    onClick={(e) => e.stopPropagation()}>
                    <div onClick={() => { setHabitEditingId(h.id); setHabitDeletingId(null); }}
                      style={{ width: 18, height: 18, borderRadius: 4, background: t.surface, border: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".55rem", cursor: "pointer", color: t.textMuted }}>✏️</div>
                    <div onClick={() => { setHabitDeletingId(h.id); setHabitEditingId(null); }}
                      style={{ width: 18, height: 18, borderRadius: 4, background: "#FFF0F0", border: "1px solid #FFCCCC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".55rem", cursor: "pointer", color: "#CC4444" }}>✕</div>
                  </div>
                </div>
              );
            })}
          </div>

          {habits.length === 0 && (
            <div style={{ textAlign: "center", color: t.textMuted, padding: "20px 0", fontStyle: "italic", fontSize: ".88rem" }}>
              No habits yet — hit "+ Add Habit" to build your list!
            </div>
          )}

          {/* Progress */}
          {habits.length > 0 && (
            <div style={{ marginTop: 14 }}>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${(completedHabits / habits.length) * 100}%` }} />
              </div>
              <div style={{ fontSize: ".78rem", color: t.textMuted, marginTop: 4 }}>
                {completedHabits}/{habits.length} — {completedHabits === habits.length ? "🎉 Perfect day!" : "Keep going!"}
              </div>
            </div>
          )}
        </div>

        {/* 7-day history */}
        {pastDays.length > 0 && habits.length > 0 && (
          <div className="card">
            <div className="card-title">📅 Habit History (last 7 days)</div>
            <div style={{ overflowX: "auto" }}>
              {habits.map((h) => {
                const last7 = pastDays.slice(0, 7);
                return (
                  <div key={h.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 140, fontSize: ".8rem", flexShrink: 0 }}>{h.icon} {h.label}</div>
                    <div style={{ display: "flex", gap: 5 }}>
                      <div title="Today" style={{ width: 24, height: 24, borderRadius: 6, background: day.habitsDone[h.id] ? t.accent : t.border, border: `2px solid ${t.accent}`, flexShrink: 0 }} />
                      {last7.map((dk) => (
                        <div key={dk} title={dk} style={{ width: 24, height: 24, borderRadius: 6, background: history[dk]?.habitsDone?.[h.id] ? t.accent : t.border, opacity: history[dk]?.habitsDone?.[h.id] ? 1 : .3, flexShrink: 0 }} />
                      ))}
                    </div>
                  </div>
                );
              })}
              <div style={{ fontSize: ".72rem", color: t.textMuted, marginTop: 4 }}>■ Today &nbsp;·&nbsp; Past 7 days →</div>
            </div>
          </div>
        )}

        <div className="card" style={{ background: t.gradient, border: "none" }}>
          <div style={{ color: "#fff", fontSize: ".88rem" }}>
            💡 <strong>Habit tip:</strong> Start with just 3–4 habits. ADHD brains get overwhelmed by long lists. Once those feel automatic, add more. Small and consistent beats ambitious and abandoned every time.
          </div>
        </div>
      </div>
    );
  };

  // ── DOPAMINE ───────────────────────────────────────────────────────────────
  const renderDopamine = () => {
    const ALL_CATEGORIES = ["5-min Resets", "15-min Recharges", "Body Moves", "Mind Resets", "My Favourites"];
    const EMOJI_OPTIONS = ["🎵","🎮","📖","🚶","💃","🧘","🍿","☕","🛁","🎨","✏️","🐾","📞","🌿","😂","🎸","🏃","🧩","🍫","🎯","🌊","🧹","💤","🎬","🛒","🎤","🌸","🍕","🤸","🎲","🏋️","🎧","✨","🌙","🦋"];

    const addCustom = (cat) => {
      if (!dopaNewLabel.trim()) return;
      setCustomDopaItems((prev) => [...prev, { id: Date.now(), icon: dopaNewIcon, label: dopaNewLabel.trim(), cat }]);
      setDopaNewLabel("");
      setDopaNewIcon("✨");
      setDopaAddingCat(null);
      setDopaShowEmoji(false);
    };

    const deleteCustom = (id) => setCustomDopaItems((prev) => prev.filter((x) => x.id !== id));

    const updateCustom = (id, field, val) =>
      setCustomDopaItems((prev) => prev.map((x) => x.id === id ? { ...x, [field]: val } : x));

    const getItemsForCat = (cat) => {
      const builtIn = (DOPAMINE_MENU[cat] || []).map((x) => ({ ...x, builtIn: true }));
      const custom = customDopaItems.filter((x) => x.cat === cat).map((x) => ({ ...x, builtIn: false }));
      return [...builtIn, ...custom];
    };

    const totalCustom = customDopaItems.length;

    return (
      <div>
        <div className="section-header">⚡ Dopamine Menu</div>

        {/* Header */}
        <div className="card" style={{ background: t.gradient, border: "none" }}>
          <div style={{ color: "#fff" }}>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.2rem", fontWeight: 700, marginBottom: 4 }}>
              Feeling stuck? Time for a reset.
            </div>
            <div style={{ fontSize: ".88rem", opacity: .9, marginBottom: 8 }}>
              This is NOT procrastination. It's maintenance. Tap an activity, do it, come back recharged. 🧠
            </div>
            {dopamineUsed && (
              <div style={{ background: "rgba(255,255,255,.2)", borderRadius: 10, padding: "8px 12px", fontSize: ".85rem", fontWeight: 600 }}>
                ✓ Last reset: {dopamineUsed} &nbsp;·&nbsp;
                <span style={{ cursor: "pointer", textDecoration: "underline", opacity: .85 }}
                  onClick={() => setDopamineUsed(null)}>Clear</span>
              </div>
            )}
          </div>
        </div>

        {/* Add new activity — always visible quick-add bar */}
        <div className="card" style={{ border: `2px solid ${t.accent}` }}>
          <div className="card-title">➕ Add Your Own Activity</div>
          <div style={{ fontSize: ".8rem", color: t.textMuted, marginBottom: 12 }}>
            What helps YOU reset? Add it here — it'll live in the category you choose and save forever.
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "flex-end" }}>
            {/* Emoji picker */}
            <div style={{ position: "relative" }}>
              <label className="label">Emoji</label>
              <div
                onClick={() => setDopaShowEmoji((v) => !v)}
                style={{ width: 48, height: 42, borderRadius: 10, border: `1.5px solid ${t.border}`, background: t.surface2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", cursor: "pointer" }}>
                {dopaNewIcon}
              </div>
              {dopaShowEmoji && (
                <div style={{ position: "absolute", top: "110%", left: 0, background: t.surface, border: `1.5px solid ${t.border}`, borderRadius: 12, padding: 10, display: "flex", flexWrap: "wrap", gap: 6, width: 240, zIndex: 100, boxShadow: "0 8px 24px rgba(0,0,0,.12)" }}>
                  {EMOJI_OPTIONS.map((e) => (
                    <div key={e} onClick={() => { setDopaNewIcon(e); setDopaShowEmoji(false); }}
                      style={{ width: 34, height: 34, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", cursor: "pointer", background: dopaNewIcon === e ? t.tag : "transparent", border: `1.5px solid ${dopaNewIcon === e ? t.accent : "transparent"}` }}>
                      {e}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Activity name */}
            <div style={{ flex: 1, minWidth: 160 }}>
              <label className="label">Activity Name</label>
              <input className="input" placeholder="e.g. Play guitar, Pet my dog, Hot shower..."
                value={dopaNewLabel}
                onChange={(e) => setDopaNewLabel(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && dopaAddingCat) addCustom(dopaAddingCat); }} />
            </div>

            {/* Category */}
            <div>
              <label className="label">Category</label>
              <select className="input" style={{ minWidth: 150 }}
                value={dopaAddingCat || ""}
                onChange={(e) => setDopaAddingCat(e.target.value)}>
                <option value="" disabled>Choose category...</option>
                {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <button className="btn" style={{ alignSelf: "flex-end" }}
              onClick={() => dopaAddingCat && addCustom(dopaAddingCat)}
              disabled={!dopaNewLabel.trim() || !dopaAddingCat}>
              Add
            </button>
          </div>
          {totalCustom > 0 && (
            <div style={{ marginTop: 10, fontSize: ".78rem", color: t.textMuted }}>
              ✨ You have <strong style={{ color: t.accent }}>{totalCustom}</strong> personal activit{totalCustom === 1 ? "y" : "ies"} saved
            </div>
          )}
        </div>

        {/* All categories */}
        {ALL_CATEGORIES.map((cat) => {
          const items = getItemsForCat(cat);
          if (items.length === 0 && cat === "My Favourites") return null;
          return (
            <div key={cat} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div className="card-title" style={{ marginBottom: 0 }}>{cat}</div>
                <button
                  onClick={() => setDopaAddingCat(cat)}
                  style={{ background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 8, padding: "4px 10px", fontSize: ".75rem", fontWeight: 600, color: t.textMuted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                  + Add to {cat.split(" ")[0]}
                </button>
              </div>

              {items.length === 0 && (
                <div style={{ fontSize: ".82rem", color: t.textMuted, fontStyle: "italic", textAlign: "center", padding: "16px 0" }}>
                  No activities yet — add one above!
                </div>
              )}

              <div className="dopa-grid">
                {items.map((item) => {
                  const itemKey = item.id || item.label;
                  const isUsed = dopamineUsed === (item.id ? String(item.id) : item.label);
                  const isEditing = dopaEditingItem === itemKey;

                  return (
                    <div key={itemKey} className={`dopa-item${isUsed ? " used" : ""}`}
                      style={{ position: "relative" }}
                      onClick={() => { if (!isEditing) { setDopamineUsed(item.id ? String(item.id) : item.label); triggerConfetti(); } }}>

                      {/* Edit/delete for custom items */}
                      {!item.builtIn && (
                        <div style={{ position: "absolute", top: 4, right: 4, display: "flex", gap: 3 }}
                          onClick={(e) => e.stopPropagation()}>
                          <div
                            onClick={() => setDopaEditingItem(isEditing ? null : itemKey)}
                            style={{ width: 18, height: 18, borderRadius: 4, background: t.surface, border: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".6rem", cursor: "pointer", color: t.textMuted }}>
                            ✏️
                          </div>
                          <div
                            onClick={() => deleteCustom(item.id)}
                            style={{ width: 18, height: 18, borderRadius: 4, background: "#FFF0F0", border: "1px solid #FFCCCC", display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".6rem", cursor: "pointer", color: "#CC4444" }}>
                            ✕
                          </div>
                        </div>
                      )}

                      {isEditing ? (
                        /* Inline edit mode */
                        <div onClick={(e) => e.stopPropagation()} style={{ width: "100%" }}>
                          <div style={{ fontSize: "1.4rem", marginBottom: 4, textAlign: "center", cursor: "pointer" }}
                            onClick={() => setDopaShowEmoji((v) => !v)}>
                            {item.icon}
                          </div>
                          <input
                            style={{ width: "100%", background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 6, padding: "4px 6px", fontSize: ".75rem", textAlign: "center", fontFamily: "'DM Sans',sans-serif", outline: "none", color: t.text }}
                            value={item.label}
                            onChange={(e) => updateCustom(item.id, "label", e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && setDopaEditingItem(null)} />
                          <button
                            onClick={() => setDopaEditingItem(null)}
                            style={{ marginTop: 4, width: "100%", background: t.accent, border: "none", borderRadius: 6, padding: "3px", fontSize: ".7rem", color: "#fff", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                            ✓ Done
                          </button>
                        </div>
                      ) : (
                        <>
                          <div style={{ fontSize: "1.6rem" }}>{item.icon}</div>
                          <div style={{ fontSize: ".78rem", marginTop: 6, fontWeight: 500, lineHeight: 1.3, textAlign: "center" }}>{item.label}</div>
                          {isUsed && <div style={{ fontSize: ".68rem", color: t.accent, fontWeight: 700, marginTop: 4 }}>✓ Chosen!</div>}
                          {!item.builtIn && <div style={{ fontSize: ".65rem", color: t.textMuted, marginTop: 2, opacity: .6 }}>My reset</div>}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  // ── PROJECTS ───────────────────────────────────────────────────────────────
  const renderProjects = () => {
    const TASK_EMOJIS = ["🏠","🛒","🧺","🍽️","🗑️","🚿","🐕","🌱","📦","💊","✉️","📞","🚗","🏃","🛏️","👕","🔧","💡","🧹","🛁","🍳","🌿","📚","🎮","💰","🏥","🎨","🎵","🧘","🤝","🌟","⚡","🎯","💌","🛠️"];
    const PRIORITY_STYLE = {
      High: { bg: "#FFE8E8", color: "#CC4444", label: "🔴 High" },
      Med: { bg: "#FFF5E0", color: "#CC8800", label: "🟡 Med" },
      Low: { bg: "#E8F5E8", color: "#2E7D32", label: "🟢 Low" },
    };

    const addTask = (colId) => {
      const text = (taskQuickAdd[colId] || "").trim();
      if (!text) return;
      setLifeTasks((prev) => [...prev, { id: Date.now(), col: colId, name: text, emoji: "✨", priority: "Med", note: "" }]);
      setTaskQuickAdd((prev) => ({ ...prev, [colId]: "" }));
    };

    const updateTask = (id, field, val) =>
      setLifeTasks((prev) => prev.map((x) => x.id === id ? { ...x, [field]: val } : x));

    const confirmDeleteTask = (id) => {
      setLifeTasks((prev) => prev.filter((x) => x.id !== id));
      setDeletingTask(null);
      setEditingTask(null);
    };

    const addColumn = () => {
      const colors = ["#A78BFA","#FFB347","#FF6B9D","#7C9A92","#34D399","#C4956A","#9B7FA8"];
      setLifeColumns((prev) => [...prev, { id: Date.now(), name: "New List", color: colors[prev.length % colors.length] }]);
    };

    const updateColumn = (id, field, val) =>
      setLifeColumns((prev) => prev.map((x) => x.id === id ? { ...x, [field]: val } : x));

    const confirmDeleteColumn = (id) => {
      setLifeColumns((prev) => prev.filter((x) => x.id !== id));
      setLifeTasks((prev) => prev.filter((x) => x.col !== id));
      setDeletingColumn(null);
    };

    const doneColId = lifeColumns.find((c) => c.name.toLowerCase().includes("done") || c.name.includes("✅"))?.id;
    const totalDone = doneColId ? lifeTasks.filter((t2) => t2.col === doneColId).length : 0;
    const totalTasks = lifeTasks.length;

    return (
      <div>
        <div className="section-header">📋 Life Board</div>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
          <div style={{ fontSize: ".85rem", color: t.textMuted }}>
            Your personal task board — customize it however works for your brain.
            {totalTasks > 0 && <span style={{ marginLeft: 8, color: t.accent, fontWeight: 600 }}>{totalDone}/{totalTasks} tasks done</span>}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {totalDone > 0 && doneColId && (
              <button className="btn btn-ghost btn-sm"
                onClick={() => setLifeTasks((prev) => prev.filter((x) => x.col !== doneColId))}>
                🧹 Clear Done
              </button>
            )}
            <button className="btn btn-sm" onClick={addColumn}>+ New Column</button>
          </div>
        </div>

        {/* Progress bar */}
        {totalTasks > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${(totalDone / totalTasks) * 100}%` }} />
            </div>
            <div style={{ fontSize: ".75rem", color: t.textMuted, marginTop: 4 }}>
              {totalDone} of {totalTasks} tasks completed
            </div>
          </div>
        )}

        {/* Kanban board */}
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(lifeColumns.length, 4)}, 1fr)`, gap: 14 }}>
          {lifeColumns.map((col) => {
            const colTasks = lifeTasks.filter((x) => x.col === col.id);
            const isDoneCol = col.name.toLowerCase().includes("done") || col.name.includes("✅");

            return (
              <div key={col.id} style={{ background: t.surface2, borderRadius: 14, padding: 14, borderTop: `3px solid ${col.color}` }}>

                {/* Column header */}
                {editingColumn === col.id ? (
                  <div style={{ marginBottom: 12, display: "flex", gap: 6 }}>
                    <input className="input" style={{ flex: 1, fontSize: ".88rem", fontWeight: 700 }}
                      value={col.name} autoFocus
                      onChange={(e) => updateColumn(col.id, "name", e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && setEditingColumn(null)} />
                    <button className="btn btn-sm" onClick={() => setEditingColumn(null)}>✓</button>
                  </div>
                ) : deletingColumn === col.id ? (
                  <div style={{ marginBottom: 12, textAlign: "center" }}>
                    <div style={{ fontSize: ".82rem", color: "#CC4444", fontWeight: 600, marginBottom: 8 }}>
                      Delete "{col.name}" and all its tasks?
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="btn btn-sm" style={{ flex: 1, background: "#CC4444" }}
                        onClick={() => confirmDeleteColumn(col.id)}>Delete</button>
                      <button className="btn btn-ghost btn-sm" style={{ flex: 1 }}
                        onClick={() => setDeletingColumn(null)}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: "50%", background: col.color, flexShrink: 0 }} />
                      <span style={{ fontWeight: 700, fontSize: ".85rem", color: t.text }}>{col.name}</span>
                      <span style={{ fontSize: ".72rem", color: t.textMuted, opacity: .7 }}>({colTasks.length})</span>
                    </div>
                    <div style={{ display: "flex", gap: 4 }}>
                      <button onClick={() => setEditingColumn(col.id)}
                        style={{ background: "none", border: "none", cursor: "pointer", fontSize: ".75rem", color: t.textMuted, padding: "2px 4px" }}>✏️</button>
                      {lifeColumns.length > 1 && (
                        <button onClick={() => setDeletingColumn(col.id)}
                          style={{ background: "none", border: "none", cursor: "pointer", fontSize: ".75rem", color: "#CC4444", padding: "2px 4px" }}>🗑️</button>
                      )}
                    </div>
                  </div>
                )}

                {/* Tasks */}
                {colTasks.map((task) => (
                  <div key={task.id} style={{
                    background: isDoneCol ? `${t.surface}88` : t.surface,
                    borderRadius: 10, padding: "10px 12px", marginBottom: 8,
                    border: `1.5px solid ${isDoneCol ? t.border : t.border}`,
                    opacity: isDoneCol ? .65 : 1, transition: "all .2s",
                  }}>
                    {deletingTask === task.id ? (
                      <div style={{ textAlign: "center" }}>
                        <div style={{ fontSize: ".8rem", color: "#CC4444", fontWeight: 600, marginBottom: 6 }}>Delete?</div>
                        <div style={{ display: "flex", gap: 6 }}>
                          <button className="btn btn-sm" style={{ flex: 1, background: "#CC4444", padding: "4px" }}
                            onClick={() => confirmDeleteTask(task.id)}>Yes</button>
                          <button className="btn btn-ghost btn-sm" style={{ flex: 1, padding: "4px" }}
                            onClick={() => setDeletingTask(null)}>No</button>
                        </div>
                      </div>
                    ) : editingTask === task.id ? (
                      <div>
                        {/* Emoji row */}
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 8 }}>
                          {TASK_EMOJIS.slice(0, 18).map((em) => (
                            <div key={em} onClick={() => updateTask(task.id, "emoji", em)}
                              style={{ width: 28, height: 28, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", cursor: "pointer", background: task.emoji === em ? t.tag : "transparent", border: `1.5px solid ${task.emoji === em ? t.accent : "transparent"}` }}>
                              {em}
                            </div>
                          ))}
                        </div>
                        <input className="input" style={{ marginBottom: 6, fontWeight: 600 }}
                          value={task.name} autoFocus
                          onChange={(e) => updateTask(task.id, "name", e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && setEditingTask(null)} />
                        <textarea className="input" style={{ minHeight: 50, fontSize: ".78rem", marginBottom: 6 }}
                          placeholder="Add a note..." value={task.note}
                          onChange={(e) => updateTask(task.id, "note", e.target.value)} />
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 6 }}>
                          <select className="input" style={{ fontSize: ".78rem", padding: "4px 6px" }}
                            value={task.priority} onChange={(e) => updateTask(task.id, "priority", e.target.value)}>
                            <option>High</option><option>Med</option><option>Low</option>
                          </select>
                          <select className="input" style={{ fontSize: ".78rem", padding: "4px 6px" }}
                            value={task.col} onChange={(e) => updateTask(task.id, "col", Number(e.target.value))}>
                            {lifeColumns.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                          </select>
                        </div>
                        <button className="btn btn-sm" style={{ width: "100%" }}
                          onClick={() => setEditingTask(null)}>✓ Done</button>
                      </div>
                    ) : (
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 6 }}>
                          <div style={{ display: "flex", gap: 8, alignItems: "center", flex: 1 }}>
                            <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>{task.emoji}</span>
                            <span style={{ fontSize: ".88rem", fontWeight: 600, textDecoration: isDoneCol ? "line-through" : "none", color: isDoneCol ? t.textMuted : t.text, lineHeight: 1.3 }}>
                              {task.name}
                            </span>
                          </div>
                          <div style={{ display: "flex", gap: 3, flexShrink: 0 }}>
                            <button onClick={() => { setEditingTask(task.id); setDeletingTask(null); }}
                              style={{ background: t.surface2, border: `1px solid ${t.border}`, cursor: "pointer", fontSize: ".72rem", padding: "2px 5px", borderRadius: 5, color: t.textMuted }}>✏️</button>
                            <button onClick={() => { setDeletingTask(task.id); setEditingTask(null); }}
                              style={{ background: "#FFF0F0", border: "1px solid #FFCCCC", cursor: "pointer", fontSize: ".72rem", padding: "2px 5px", borderRadius: 5, color: "#CC4444" }}>✕</button>
                          </div>
                        </div>
                        {task.note && (
                          <div style={{ fontSize: ".75rem", color: t.textMuted, marginTop: 5, fontStyle: "italic", lineHeight: 1.4 }}>{task.note}</div>
                        )}
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
                          <span style={{ padding: "2px 8px", borderRadius: 20, fontSize: ".68rem", fontWeight: 600, background: PRIORITY_STYLE[task.priority]?.bg, color: PRIORITY_STYLE[task.priority]?.color }}>
                            {PRIORITY_STYLE[task.priority]?.label}
                          </span>
                          {/* Quick move to done */}
                          {!isDoneCol && doneColId && (
                            <button
                              onClick={() => { updateTask(task.id, "col", doneColId); triggerConfetti(); }}
                              style={{ background: "#E8F5E8", border: "1px solid #A5D6A7", borderRadius: 8, padding: "2px 8px", fontSize: ".7rem", color: "#2E7D32", cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }}>
                              ✓ Done
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                {colTasks.length === 0 && (
                  <div style={{ fontSize: ".78rem", color: t.textMuted, fontStyle: "italic", textAlign: "center", padding: "10px 6px", opacity: .6 }}>
                    Nothing here yet
                  </div>
                )}

                {/* Quick add row */}
                <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                  <input className="input" style={{ flex: 1, fontSize: ".82rem", padding: "6px 10px" }}
                    placeholder="+ Add task..."
                    value={taskQuickAdd[col.id] || ""}
                    onChange={(e) => setTaskQuickAdd((prev) => ({ ...prev, [col.id]: e.target.value }))}
                    onKeyDown={(e) => e.key === "Enter" && addTask(col.id)} />
                  <button className="btn btn-sm" style={{ padding: "6px 10px", flexShrink: 0 }}
                    onClick={() => addTask(col.id)}>+</button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="card" style={{ marginTop: 16, background: t.gradient, border: "none" }}>
          <div style={{ color: "#fff", fontSize: ".88rem" }}>
            💡 <strong>ADHD tip:</strong> Keep your board simple — 3 to 4 columns max. The more columns you have, the more decisions you have to make. When in doubt: To Do → Doing → Done.
          </div>
        </div>
      </div>
    );
  };

  // ── CALENDAR ──────────────────────────────────────────────────────────────
  const renderCalendar = () => {
    const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
    const DAY_NAMES = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const todayStr = todayKey();

    const prevMonth = () => { if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); } else setCalMonth(m => m - 1); };
    const nextMonth = () => { if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); } else setCalMonth(m => m + 1); };

    const dayKey = (d) => `${calYear}-${String(calMonth + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;

    const addEvent = () => {
      if (!calInput.trim() || !selectedCalDay) return;
      const k = dayKey(selectedCalDay);
      setCalendarEvents((ev) => ({ ...ev, [k]: [...(ev[k] || []), { id: Date.now(), text: calInput.trim(), color: t.accent }] }));
      setCalInput("");
    };

    const deleteEvent = (k, id) =>
      setCalendarEvents((ev) => ({ ...ev, [k]: (ev[k] || []).filter((e) => e.id !== id) }));

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    const selKey = selectedCalDay ? dayKey(selectedCalDay) : null;
    const selEvents = selKey ? (calendarEvents[selKey] || []) : [];

    // Count total events this month
    const monthEventCount = Object.entries(calendarEvents)
      .filter(([k]) => k.startsWith(`${calYear}-${String(calMonth + 1).padStart(2,"0")}`))
      .reduce((acc, [, evs]) => acc + evs.length, 0);

    return (
      <div>
        <div className="section-header">📅 Calendar</div>

        {/* Month nav */}
        <div className="card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <button className="btn btn-ghost btn-sm" onClick={prevMonth}>← Prev</button>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.3rem", fontWeight: 700 }}>
              {MONTH_NAMES[calMonth]} {calYear}
            </div>
            <button className="btn btn-ghost btn-sm" onClick={nextMonth}>Next →</button>
          </div>
          {monthEventCount > 0 && (
            <div style={{ textAlign: "center", fontSize: ".8rem", color: t.textMuted, marginBottom: 12 }}>
              {monthEventCount} event{monthEventCount !== 1 ? "s" : ""} this month
            </div>
          )}

          {/* Day headers */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4, marginBottom: 4 }}>
            {DAY_NAMES.map((d) => (
              <div key={d} style={{ textAlign: "center", fontSize: ".72rem", fontWeight: 700, color: t.textMuted, textTransform: "uppercase", padding: "4px 0" }}>{d}</div>
            ))}
          </div>

          {/* Calendar grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 4 }}>
            {cells.map((d, i) => {
              if (!d) return <div key={`e-${i}`} />;
              const k = dayKey(d);
              const isToday2 = k === todayStr;
              const isSelected = selectedCalDay === d;
              const hasEvents = calendarEvents[k]?.length > 0;
              const hasDayData = history[k];
              return (
                <div key={d}
                  onClick={() => setSelectedCalDay(isSelected ? null : d)}
                  style={{
                    minHeight: 52, borderRadius: 10, padding: "6px 4px", cursor: "pointer",
                    background: isSelected ? t.accent : isToday2 ? t.tag : t.surface2,
                    border: `1.5px solid ${isSelected ? t.accent : isToday2 ? t.accent : t.border}`,
                    transition: "all .15s", position: "relative",
                  }}>
                  <div style={{ fontSize: ".82rem", fontWeight: isToday2 || isSelected ? 700 : 400, color: isSelected ? "#fff" : isToday2 ? t.accent : t.text, textAlign: "center" }}>
                    {d}
                  </div>
                  <div style={{ display: "flex", justifyContent: "center", gap: 2, marginTop: 3, flexWrap: "wrap" }}>
                    {hasEvents && (
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: isSelected ? "#fff" : t.accent2 }} title="Has events" />
                    )}
                    {hasDayData && (
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: isSelected ? "#fff" : t.accent }} title="Planner entry" />
                    )}
                  </div>
                  {calendarEvents[k]?.length > 0 && (
                    <div style={{ fontSize: ".62rem", textAlign: "center", color: isSelected ? "rgba(255,255,255,.8)" : t.textMuted, marginTop: 2 }}>
                      {calendarEvents[k].length} event{calendarEvents[k].length > 1 ? "s" : ""}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div style={{ display: "flex", gap: 16, marginTop: 12, fontSize: ".75rem", color: t.textMuted, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.accent }} /> Planner day
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.accent2 }} /> Calendar event
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <div style={{ width: 16, height: 16, borderRadius: 4, background: t.tag, border: `1.5px solid ${t.accent}` }} /> Today
            </div>
          </div>
        </div>

        {/* Selected day panel */}
        {selectedCalDay && (
          <div className="card">
            <div className="card-title">
              📌 {MONTH_NAMES[calMonth]} {selectedCalDay}, {calYear}
              {selKey === todayStr && <span className="tag" style={{ marginLeft: 8 }}>Today</span>}
            </div>

            {/* Events for this day */}
            {selEvents.length > 0 && (
              <div style={{ marginBottom: 14 }}>
                {selEvents.map((ev) => (
                  <div key={ev.id} style={{ display: "flex", alignItems: "center", gap: 8, background: t.surface2, borderRadius: 10, padding: "8px 12px", marginBottom: 6 }}>
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.accent, flexShrink: 0 }} />
                    <span style={{ flex: 1, fontSize: ".88rem" }}>{ev.text}</span>
                    <button onClick={() => deleteEvent(selKey, ev.id)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, fontSize: ".85rem", opacity: .6 }}>✕</button>
                  </div>
                ))}
              </div>
            )}

            {selEvents.length === 0 && (
              <div style={{ fontSize: ".85rem", color: t.textMuted, marginBottom: 14, fontStyle: "italic" }}>No events yet for this day.</div>
            )}

            {/* Add event input */}
            <div style={{ display: "flex", gap: 8 }}>
              <input className="input" style={{ flex: 1 }} placeholder="Add event, note, deadline, appointment..."
                value={calInput} onChange={(e) => setCalInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addEvent()} />
              <button className="btn" onClick={addEvent}>Add</button>
            </div>

            {/* If there's planner data for this day */}
            {history[selKey] && (
              <div style={{ marginTop: 14, padding: "12px 14px", background: t.surface2, borderRadius: 12 }}>
                <div style={{ fontSize: ".78rem", fontWeight: 700, color: t.accent, marginBottom: 8, textTransform: "uppercase", letterSpacing: ".06em" }}>
                  Planner Entry for this day
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                  <span className="tag">{ENERGY_EMOJIS[history[selKey].energy]} Energy {history[selKey].energy}/5</span>
                  <span className="tag">{(history[selKey].mits || []).filter((m) => m.done).length}/{history[selKey].mits?.length || 0} MITs</span>
                  <span className="tag">{Object.values(history[selKey].habitsDone || {}).filter(Boolean).length} habits</span>
                </div>
                {(history[selKey].wins || []).filter((w) => w).length > 0 && (
                  <div>
                    {(history[selKey].wins || []).filter((w) => w).map((w, i) => (
                      <div key={i} style={{ fontSize: ".82rem", color: t.textMuted }}>🌟 {w}</div>
                    ))}
                  </div>
                )}
                <button className="btn btn-ghost btn-sm" style={{ marginTop: 8 }}
                  onClick={() => { setViewingDate(selKey); setTab("daily"); }}>
                  View full day →
                </button>
              </div>
            )}
          </div>
        )}

        {/* Upcoming events list */}
        {Object.keys(calendarEvents).filter((k) => k >= todayStr).sort().slice(0, 8).length > 0 && (
          <div className="card">
            <div className="card-title">🔜 Upcoming Events</div>
            {Object.entries(calendarEvents)
              .filter(([k]) => k >= todayStr)
              .sort(([a], [b]) => a.localeCompare(b))
              .slice(0, 8)
              .map(([k, evs]) => {
                const d2 = new Date(k + "T12:00:00");
                return evs.map((ev) => (
                  <div key={ev.id} style={{ display: "flex", gap: 12, alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${t.border}` }}>
                    <div style={{ background: t.gradient, borderRadius: 8, padding: "4px 10px", color: "#fff", fontSize: ".75rem", fontWeight: 700, flexShrink: 0 }}>
                      {d2.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </div>
                    <div style={{ flex: 1, fontSize: ".88rem" }}>{ev.text}</div>
                    <button onClick={() => deleteEvent(k, ev.id)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, fontSize: ".82rem", opacity: .5 }}>✕</button>
                  </div>
                ));
              })}
          </div>
        )}
      </div>
    );
  };

  // ── BRAIN DUMP ─────────────────────────────────────────────────────────────
  const renderBrainDump = () => (
    <div>
      <div className="section-header">🧠 Brain Dump</div>
      <div className="card" style={{ background: t.gradient, border: "none" }}>
        <div style={{ color: "#fff", fontFamily: "Fraunces, serif", fontSize: "1.1rem" }}>
          Capture everything rattling around in your head. Get it out. Clear the RAM.
        </div>
      </div>
      <div className="card">
        <label className="label">Full Brain Dump — no filters, no editing</label>
        <textarea className="input" style={{ minHeight: 300 }} value={globalBrainDump}
          onChange={(e) => setGlobalBrainDump(e.target.value)}
          placeholder="Thoughts, worries, ideas, random facts, things you're scared of forgetting... ALL of it goes here." />
        <div style={{ marginTop: 12, display: "flex", gap: 10, alignItems: "center" }}>
          <button className="btn" onClick={triggerConfetti}>✨ Brain Cleared!</button>
          <span style={{ fontSize: ".8rem", color: t.textMuted }}>{globalBrainDump.split(" ").filter(Boolean).length} words captured</span>
        </div>
      </div>
      <div className="card">
        <div className="card-title">🔍 Distraction Log</div>
        <textarea className="input" placeholder="e.g. 10:23am — checked Instagram, needed dopamine spike after hard email..." style={{ minHeight: 120 }} />
      </div>
    </div>
  );

  // ── FINANCES ───────────────────────────────────────────────────────────────
  const renderFinances = () => {
    const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const currentMonthKey = `${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,"0")}`;

    const totalIncome = incomeStreams.reduce((s,i) => s + (parseFloat(i.amount)||0), 0);
    const totalBudget = budgetCats.reduce((s,c) => s + (parseFloat(c.budget)||0), 0);
    const totalSpent  = budgetCats.reduce((s,c) => s + (parseFloat(c.spent)||0), 0);
    const totalBills  = billPayments.reduce((s,b) => s + (parseFloat(b.amount)||0), 0);
    const totalExpenses = totalSpent + totalBills;
    const saved = totalIncome - totalExpenses;
    const savingsRate = totalIncome > 0 ? Math.round((saved / totalIncome) * 100) : 0;

    const saveMonthSnapshot = () => {
      const key = currentMonthKey;
      setYearlyData((prev) => ({ ...prev, [key]: { income: totalIncome, expenses: totalExpenses, saved } }));
    };

    const yearMonths = Array.from({ length: 12 }, (_, i) => {
      const k = `${finYear}-${String(i+1).padStart(2,"0")}`;
      return { month: MONTHS[i], key: k, data: yearlyData[k] || null };
    });
    const yearIncome  = yearMonths.reduce((s,m) => s + (m.data?.income||0), 0);
    const yearExpense = yearMonths.reduce((s,m) => s + (m.data?.expenses||0), 0);
    const yearSaved   = yearMonths.reduce((s,m) => s + (m.data?.saved||0), 0);

    return (
      <div>
        <div className="section-header">💰 Financial Life Planner</div>

        {/* Sub-nav */}
        <div style={{ display:"flex", gap:8, marginBottom:20, flexWrap:"wrap" }}>
          {[["monthly","📅 Monthly Budget"],["bills","💳 Bills & Payments"],["savings","🎯 Savings Goals"],["yearly","📊 Yearly Overview"]].map(([id,label]) => (
            <button key={id} className={`nav-btn${finTab===id?" active":""}`} onClick={() => setFinTab(id)} style={{ fontSize:".85rem" }}>{label}</button>
          ))}
        </div>

        {/* ── MONTHLY BUDGET ── */}
        {finTab === "monthly" && (
          <div>
            {/* Big summary */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12, marginBottom:16 }}>
              <div className="stat-box">
                <div className="stat-num" style={{ fontSize:"1.4rem", color:"#34D399" }}>${totalIncome.toLocaleString()}</div>
                <div className="stat-label">Total Income</div>
              </div>
              <div className="stat-box">
                <div className="stat-num" style={{ fontSize:"1.4rem", color:"#FF6B9D" }}>${totalExpenses.toLocaleString()}</div>
                <div className="stat-label">Total Expenses</div>
              </div>
              <div className="stat-box">
                <div className="stat-num" style={{ fontSize:"1.4rem", color: saved >= 0 ? t.accent : "#CC4444" }}>${Math.abs(saved).toLocaleString()}</div>
                <div className="stat-label">{saved >= 0 ? "💚 Saved" : "🔴 Over Budget"}</div>
              </div>
              <div className="stat-box">
                <div className="stat-num" style={{ fontSize:"1.4rem" }}>{savingsRate}%</div>
                <div className="stat-label">Savings Rate</div>
              </div>
            </div>

            {/* Savings rate bar */}
            <div className="card" style={{ marginBottom:16 }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                <span style={{ fontWeight:700, fontSize:".9rem" }}>Monthly Overview</span>
                <button className="btn btn-ghost btn-sm" onClick={saveMonthSnapshot}>💾 Save to Year</button>
              </div>
              <div style={{ display:"flex", height:20, borderRadius:10, overflow:"hidden", background:t.border, marginBottom:8 }}>
                {totalIncome > 0 && (
                  <>
                    <div style={{ width:`${Math.min((totalExpenses/totalIncome)*100,100)}%`, background:"linear-gradient(90deg,#FF6B9D,#FFB347)", transition:"width .5s" }} />
                    {saved > 0 && <div style={{ width:`${Math.min((saved/totalIncome)*100,100)}%`, background:"linear-gradient(90deg,#34D399,#7C9A92)", transition:"width .5s" }} />}
                  </>
                )}
              </div>
              <div style={{ display:"flex", gap:16, fontSize:".75rem", color:t.textMuted }}>
                <span>🔴 Expenses: ${totalExpenses.toLocaleString()}</span>
                <span>💚 Saved: ${Math.max(saved,0).toLocaleString()}</span>
                {saved < 0 && <span style={{ color:"#CC4444", fontWeight:700 }}>⚠️ Over by ${Math.abs(saved).toLocaleString()}</span>}
              </div>
            </div>

            {/* Income sources */}
            <div className="card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <div className="card-title" style={{ marginBottom:0 }}>💚 Income Sources</div>
                <button className="btn btn-sm btn-ghost" onClick={() => setIncomeStreams((s) => [...s, { id:Date.now(), source:"New Income", amount:"", recurring:false }])}>+ Add</button>
              </div>
              {incomeStreams.map((inc) => (
                <div key={inc.id} style={{ display:"flex", gap:8, alignItems:"center", marginBottom:8 }}>
                  <input style={{ flex:1, background:"none", border:"none", outline:"none", fontSize:".88rem", fontFamily:"'DM Sans',sans-serif", color:t.text }}
                    value={inc.source} onChange={(e) => setIncomeStreams((s) => s.map((x) => x.id===inc.id ? {...x,source:e.target.value} : x))} />
                  <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                    <span style={{ fontSize:".82rem", color:t.textMuted }}>$</span>
                    <input className="input" style={{ width:100, textAlign:"center", fontWeight:700 }} placeholder="0.00"
                      value={inc.amount} onChange={(e) => setIncomeStreams((s) => s.map((x) => x.id===inc.id ? {...x,amount:e.target.value} : x))} />
                  </div>
                  <div onClick={() => setIncomeStreams((s) => s.map((x) => x.id===inc.id ? {...x,recurring:!x.recurring} : x))}
                    style={{ padding:"3px 8px", borderRadius:20, fontSize:".7rem", fontWeight:600, cursor:"pointer", background: inc.recurring ? t.tag : t.surface2, color: inc.recurring ? t.tagText : t.textMuted, border:`1px solid ${inc.recurring ? t.accent : t.border}`, whiteSpace:"nowrap" }}>
                    {inc.recurring ? "↺ Monthly" : "One-time"}
                  </div>
                  <button onClick={() => setIncomeStreams((s) => s.filter((x) => x.id !== inc.id))}
                    style={{ background:"none", border:"none", cursor:"pointer", color:t.textMuted, opacity:.5, fontSize:".85rem" }}>✕</button>
                </div>
              ))}
              <div style={{ borderTop:`1px solid ${t.border}`, marginTop:8, paddingTop:8, fontWeight:700, fontSize:".9rem", color:"#34D399" }}>
                Total: ${totalIncome.toLocaleString()} / month
              </div>
            </div>

            {/* Budget categories */}
            <div className="card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                <div className="card-title" style={{ marginBottom:0 }}>📊 Budget vs Actual</div>
                <button className="btn btn-sm btn-ghost"
                  onClick={() => setBudgetCats((c) => [...c, { id:Date.now(), icon:"📦", name:"New Category", budget:"", spent:"", color:t.accent }])}>
                  + Add Category
                </button>
              </div>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginBottom:10, fontSize:".72rem", fontWeight:700, color:t.textMuted, textTransform:"uppercase" }}>
                <span>Category</span><span style={{ textAlign:"center" }}>Budget</span><span style={{ textAlign:"center" }}>Spent</span><span style={{ textAlign:"center" }}>Left</span>
              </div>
              {budgetCats.map((cat) => {
                const b = parseFloat(cat.budget)||0;
                const s = parseFloat(cat.spent)||0;
                const left = b - s;
                const pct = b > 0 ? Math.min((s/b)*100,100) : 0;
                const over = s > b && b > 0;
                return (
                  <div key={cat.id} style={{ marginBottom:12 }}>
                    <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, alignItems:"center", marginBottom:4 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <span style={{ fontSize:"1rem" }}>{cat.icon}</span>
                        <input style={{ background:"none", border:"none", outline:"none", fontSize:".83rem", fontWeight:600, color:t.text, fontFamily:"'DM Sans',sans-serif", width:"100%" }}
                          value={cat.name} onChange={(e) => setBudgetCats((c) => c.map((x) => x.id===cat.id ? {...x,name:e.target.value} : x))} />
                      </div>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:2 }}>
                        <span style={{ fontSize:".75rem", color:t.textMuted }}>$</span>
                        <input className="input" style={{ width:"100%", textAlign:"center", fontSize:".82rem", padding:"5px 6px" }} placeholder="0"
                          value={cat.budget} onChange={(e) => setBudgetCats((c) => c.map((x) => x.id===cat.id ? {...x,budget:e.target.value} : x))} />
                      </div>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:2 }}>
                        <span style={{ fontSize:".75rem", color:t.textMuted }}>$</span>
                        <input className="input" style={{ width:"100%", textAlign:"center", fontSize:".82rem", padding:"5px 6px" }} placeholder="0"
                          value={cat.spent} onChange={(e) => setBudgetCats((c) => c.map((x) => x.id===cat.id ? {...x,spent:e.target.value} : x))} />
                      </div>
                      <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
                        <span style={{ fontSize:".82rem", fontWeight:700, color: over ? "#CC4444" : b > 0 ? "#34D399" : t.textMuted }}>
                          {b > 0 ? (over ? `-$${Math.abs(left).toFixed(0)}` : `$${left.toFixed(0)}`) : "—"}
                        </span>
                        <button onClick={() => setBudgetCats((c) => c.filter((x) => x.id!==cat.id))}
                          style={{ background:"none", border:"none", cursor:"pointer", color:t.textMuted, fontSize:".8rem", opacity:.4 }}>✕</button>
                      </div>
                    </div>
                    {b > 0 && (
                      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                        <div className="progress-bar" style={{ flex:1, height:6 }}>
                          <div style={{ height:"100%", borderRadius:4, width:`${pct}%`, background: over ? "#CC4444" : cat.color, transition:"width .5s" }} />
                        </div>
                        <span style={{ fontSize:".7rem", color: over ? "#CC4444" : t.textMuted, whiteSpace:"nowrap" }}>{Math.round(pct)}%</span>
                      </div>
                    )}
                  </div>
                );
              })}
              <div style={{ borderTop:`1px solid ${t.border}`, paddingTop:10, display:"flex", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
                <span style={{ fontSize:".82rem", color:t.textMuted }}>Total budget: <strong>${totalBudget.toLocaleString()}</strong></span>
                <span style={{ fontSize:".82rem", color:t.textMuted }}>Total spent: <strong style={{ color: totalSpent > totalBudget ? "#CC4444" : "#34D399" }}>${totalSpent.toLocaleString()}</strong></span>
              </div>
            </div>

            <div className="card" style={{ background:t.gradient, border:"none" }}>
              <div style={{ color:"#fff", fontSize:".88rem" }}>
                💡 <strong>ADHD Money Tip:</strong> Automate as much as possible — savings transfers, bill payments, investments. Every decision you remove is decision fatigue you avoid. Set it up once and let it run.
              </div>
            </div>
          </div>
        )}

        {/* ── BILLS & PAYMENTS ── */}
        {finTab === "bills" && (
          <div>
            <div className="card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                <div className="card-title" style={{ marginBottom:0 }}>💳 Bills & Recurring Payments</div>
                <button className="btn btn-sm"
                  onClick={() => setBillPayments((b) => [...b, { id:Date.now(), name:"New Bill", amount:"", dueDay:"1", autopay:false, paid:false, color:t.accent }])}>
                  + Add Bill
                </button>
              </div>

              {/* Summary */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginBottom:16 }}>
                <div className="stat-box"><div className="stat-num">{billPayments.filter(b=>b.paid).length}/{billPayments.length}</div><div className="stat-label">Paid This Month</div></div>
                <div className="stat-box"><div className="stat-num">{billPayments.filter(b=>!b.paid&&!b.autopay).length}</div><div className="stat-label">Need Attention</div></div>
                <div className="stat-box"><div className="stat-num" style={{ fontSize:"1.2rem" }}>${totalBills.toLocaleString()}</div><div className="stat-label">Monthly Total</div></div>
              </div>

              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {billPayments.slice().sort((a,b)=>Number(a.dueDay)-Number(b.dueDay)).map((bill) => {
                  const today2 = new Date().getDate();
                  const daysUntil = Number(bill.dueDay) - today2;
                  const isOverdue = daysUntil < 0 && !bill.paid;
                  const isDueSoon = daysUntil >= 0 && daysUntil <= 5 && !bill.paid;
                  return (
                    <div key={bill.id} style={{ display:"flex", gap:10, alignItems:"center", flexWrap:"wrap",
                      background: bill.paid ? t.surface2 : t.surface,
                      border:`1.5px solid ${isOverdue?"#CC4444":isDueSoon?"#CC8800":t.border}`,
                      borderLeft:`4px solid ${bill.paid ? t.border : bill.color}`,
                      borderRadius:12, padding:"10px 14px", opacity:bill.paid?.6:1, transition:"all .2s" }}>
                      <div className={`check-box${bill.paid?" done":""}`}
                        onClick={() => { setBillPayments((b)=>b.map((x)=>x.id===bill.id?{...x,paid:!x.paid}:x)); if(!bill.paid) triggerConfetti(); }}>
                        {bill.paid && <span style={{ color:"#fff", fontSize:".8rem" }}>✓</span>}
                      </div>
                      <input style={{ flex:1, minWidth:120, background:"none", border:"none", outline:"none", fontSize:".9rem", fontWeight:600, color:bill.paid?t.textMuted:t.text, textDecoration:bill.paid?"line-through":"none", fontFamily:"'DM Sans',sans-serif" }}
                        value={bill.name} onChange={(e)=>setBillPayments((b)=>b.map((x)=>x.id===bill.id?{...x,name:e.target.value}:x))} />
                      <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                        <span style={{ fontSize:".82rem", color:t.textMuted }}>$</span>
                        <input className="input" style={{ width:80, textAlign:"center", fontSize:".85rem", padding:"5px 8px" }}
                          placeholder="0.00" value={bill.amount} onChange={(e)=>setBillPayments((b)=>b.map((x)=>x.id===bill.id?{...x,amount:e.target.value}:x))} />
                      </div>
                      <div style={{ display:"flex", alignItems:"center", gap:4, flexShrink:0 }}>
                        <span style={{ fontSize:".75rem", color:t.textMuted }}>Due</span>
                        <select className="input" style={{ width:52, fontSize:".8rem", padding:"5px 4px" }}
                          value={bill.dueDay} onChange={(e)=>setBillPayments((b)=>b.map((x)=>x.id===bill.id?{...x,dueDay:e.target.value}:x))}>
                          {Array.from({length:31},(_,i)=>i+1).map((d)=><option key={d}>{d}</option>)}
                        </select>
                      </div>
                      <div style={{ display:"flex", gap:6, flexShrink:0, flexWrap:"wrap" }}>
                        {bill.paid && <span className="tag low">✓ Paid</span>}
                        {isOverdue && <span className="tag high">⚠️ Overdue</span>}
                        {isDueSoon && !bill.paid && <span className="tag med">⏰ Due Soon</span>}
                        <div onClick={()=>setBillPayments((b)=>b.map((x)=>x.id===bill.id?{...x,autopay:!x.autopay}:x))}
                          style={{ padding:"3px 10px", borderRadius:20, fontSize:".72rem", fontWeight:600, cursor:"pointer", background:bill.autopay?t.tag:t.surface2, color:bill.autopay?t.tagText:t.textMuted, border:`1px solid ${bill.autopay?t.accent:t.border}` }}>
                          {bill.autopay ? "🤖 Auto" : "Manual"}
                        </div>
                      </div>
                      <button onClick={()=>setBillPayments((b)=>b.filter((x)=>x.id!==bill.id))}
                        style={{ background:"none", border:"none", cursor:"pointer", color:t.textMuted, fontSize:".85rem", opacity:.45, flexShrink:0 }}>🗑️</button>
                    </div>
                  );
                })}
              </div>
              {billPayments.some((b)=>b.paid) && (
                <button className="btn btn-ghost" style={{ marginTop:14, width:"100%" }}
                  onClick={()=>setBillPayments((b)=>b.map((x)=>({...x,paid:false})))}>↺ Reset All for New Month</button>
              )}
            </div>
          </div>
        )}

        {/* ── SAVINGS GOALS ── */}
        {finTab === "savings" && (
          <div>
            <div className="card" style={{ background:t.gradient, border:"none", marginBottom:16 }}>
              <div style={{ color:"#fff" }}>
                <div style={{ fontFamily:"Fraunces, serif", fontSize:"1.2rem", fontWeight:700, marginBottom:4 }}>Your Savings Goals</div>
                <div style={{ fontSize:".85rem", opacity:.9 }}>Seeing your goals visually is one of the most powerful motivators for ADHD brains. Update your progress regularly.</div>
              </div>
            </div>

            {savingsGoals.map((goal) => {
              const target = parseFloat(goal.target)||0;
              const current = parseFloat(goal.current)||0;
              const pct = target > 0 ? Math.min((current/target)*100,100) : 0;
              const left = Math.max(target-current,0);
              return (
                <div key={goal.id} className="card" style={{ borderTop:`3px solid ${goal.color}` }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12, gap:10 }}>
                    <div style={{ display:"flex", gap:10, alignItems:"center", flex:1 }}>
                      <span style={{ fontSize:"1.6rem" }}>{goal.icon}</span>
                      <input style={{ flex:1, background:"none", border:"none", outline:"none", fontSize:"1rem", fontWeight:700, color:t.text, fontFamily:"'DM Sans',sans-serif" }}
                        value={goal.name} onChange={(e)=>setSavingsGoals((g)=>g.map((x)=>x.id===goal.id?{...x,name:e.target.value}:x))} />
                    </div>
                    <button onClick={()=>setSavingsGoals((g)=>g.filter((x)=>x.id!==goal.id))}
                      style={{ background:"none", border:"none", cursor:"pointer", color:t.textMuted, opacity:.5, fontSize:".9rem" }}>🗑️</button>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10, marginBottom:14 }}>
                    <div>
                      <label className="label">Target Amount</label>
                      <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                        <span style={{ color:t.textMuted }}>$</span>
                        <input className="input" placeholder="10,000" value={goal.target}
                          onChange={(e)=>setSavingsGoals((g)=>g.map((x)=>x.id===goal.id?{...x,target:e.target.value}:x))} />
                      </div>
                    </div>
                    <div>
                      <label className="label">Saved So Far</label>
                      <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                        <span style={{ color:t.textMuted }}>$</span>
                        <input className="input" placeholder="0" value={goal.current}
                          onChange={(e)=>setSavingsGoals((g)=>g.map((x)=>x.id===goal.id?{...x,current:e.target.value}:x))} />
                      </div>
                    </div>
                    <div>
                      <label className="label">Target Date</label>
                      <input className="input" type="month" value={goal.deadline||""}
                        onChange={(e)=>setSavingsGoals((g)=>g.map((x)=>x.id===goal.id?{...x,deadline:e.target.value}:x))} />
                    </div>
                  </div>
                  <div className="progress-bar" style={{ height:16, marginBottom:8 }}>
                    <div style={{ height:"100%", borderRadius:8, width:`${pct}%`, background:`linear-gradient(90deg, ${goal.color}, ${goal.color}aa)`, transition:"width .6s ease", position:"relative" }}>
                      {pct > 15 && <span style={{ position:"absolute", right:8, top:"50%", transform:"translateY(-50%)", fontSize:".7rem", color:"#fff", fontWeight:700 }}>{Math.round(pct)}%</span>}
                    </div>
                  </div>
                  <div style={{ display:"flex", justifyContent:"space-between", fontSize:".8rem", color:t.textMuted }}>
                    <span>💚 Saved: <strong style={{ color:goal.color }}>${current.toLocaleString()}</strong></span>
                    {target > 0 && <span>Still need: <strong>${left.toLocaleString()}</strong></span>}
                    {target > 0 && <span><strong style={{ color:goal.color }}>{Math.round(pct)}%</strong> there</span>}
                  </div>
                  {pct >= 100 && (
                    <div style={{ marginTop:10, background:t.tag, borderRadius:10, padding:"8px 12px", fontSize:".85rem", fontWeight:700, color:t.tagText, textAlign:"center" }}>
                      🎉 Goal reached! Incredible work!
                    </div>
                  )}
                </div>
              );
            })}

            <button className="btn" onClick={() => setSavingsGoals((g) => [...g, { id:Date.now(), icon:"💰", name:"New Savings Goal", target:"", current:"", color:t.accent, deadline:"" }])}>
              + Add Savings Goal
            </button>
          </div>
        )}

        {/* ── YEARLY OVERVIEW ── */}
        {finTab === "yearly" && (
          <div>
            <div className="card">
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                <div style={{ fontFamily:"Fraunces, serif", fontSize:"1.1rem", fontWeight:600 }}>{finYear} Overview</div>
                <div style={{ display:"flex", gap:8 }}>
                  <button className="btn btn-ghost btn-sm" onClick={()=>setFinYear(y=>y-1)}>← {finYear-1}</button>
                  <button className="btn btn-ghost btn-sm" onClick={()=>setFinYear(y=>y+1)}>{finYear+1} →</button>
                </div>
              </div>

              {/* Year totals */}
              <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:20 }}>
                <div className="stat-box"><div className="stat-num" style={{ color:"#34D399", fontSize:"1.3rem" }}>${yearIncome.toLocaleString()}</div><div className="stat-label">Year Income</div></div>
                <div className="stat-box"><div className="stat-num" style={{ color:"#FF6B9D", fontSize:"1.3rem" }}>${yearExpense.toLocaleString()}</div><div className="stat-label">Year Expenses</div></div>
                <div className="stat-box"><div className="stat-num" style={{ fontSize:"1.3rem", color: yearSaved >= 0 ? t.accent : "#CC4444" }}>${Math.abs(yearSaved).toLocaleString()}</div><div className="stat-label">{yearSaved >= 0 ? "Year Saved" : "Year Over"}</div></div>
              </div>

              {/* Monthly bars */}
              <div style={{ overflowX:"auto" }}>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(12,1fr)", gap:6, minWidth:600 }}>
                  {yearMonths.map((m) => {
                    const maxVal = Math.max(...yearMonths.map(x => Math.max(x.data?.income||0, x.data?.expenses||0)), 1);
                    const incH = m.data ? (m.data.income / maxVal) * 100 : 0;
                    const expH = m.data ? (m.data.expenses / maxVal) * 100 : 0;
                    const isCurrent = m.key === currentMonthKey;
                    return (
                      <div key={m.month} style={{ textAlign:"center" }}>
                        <div style={{ height:100, display:"flex", alignItems:"flex-end", justifyContent:"center", gap:2, marginBottom:4 }}>
                          <div style={{ width:10, height:`${incH}%`, background:"#34D399", borderRadius:"3px 3px 0 0", minHeight: m.data ? 4 : 0, opacity: m.data ? 1 : .2 }} title={`Income: $${m.data?.income||0}`} />
                          <div style={{ width:10, height:`${expH}%`, background:"#FF6B9D", borderRadius:"3px 3px 0 0", minHeight: m.data ? 4 : 0, opacity: m.data ? 1 : .2 }} title={`Expenses: $${m.data?.expenses||0}`} />
                        </div>
                        <div style={{ fontSize:".68rem", fontWeight: isCurrent ? 700 : 400, color: isCurrent ? t.accent : t.textMuted }}>{m.month}</div>
                        {m.data?.saved > 0 && <div style={{ fontSize:".6rem", color:"#34D399", marginTop:2 }}>+${m.data.saved.toLocaleString()}</div>}
                      </div>
                    );
                  })}
                </div>
                <div style={{ display:"flex", gap:16, marginTop:10, fontSize:".75rem", color:t.textMuted }}>
                  <span>■ <span style={{ color:"#34D399" }}>Income</span></span>
                  <span>■ <span style={{ color:"#FF6B9D" }}>Expenses</span></span>
                  <span style={{ opacity:.6 }}>Hit "Save to Year" on the Monthly tab to record each month.</span>
                </div>
              </div>
            </div>

            <div className="card" style={{ background:t.gradient, border:"none" }}>
              <div style={{ color:"#fff", fontSize:".88rem" }}>
                💡 <strong>ADHD tip:</strong> Check in on your yearly numbers once a month — not every day. Obsessing over finances creates anxiety. One monthly review session is enough to stay on track.
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // ── LIFE GOALS ─────────────────────────────────────────────────────────────
  const renderGoals = () => {
    const AREAS = ["💰 Finance","🏥 Health","💼 Career","🧠 Personal Growth","❤️ Relationships","🎉 Fun & Hobbies","🏠 Home","🌍 Travel","📚 Learning","✨ Other"];
    const TIMEFRAMES = [["month","This Month"],["quarter","This Quarter"],["year","This Year"],["5year","5 Year Vision"]];
    const areaColors = { "💰 Finance":"#34D399","🏥 Health":"#FF6B9D","💼 Career":"#A78BFA","🧠 Personal Growth":"#FFB347","❤️ Relationships":"#FF6B9D","🎉 Fun & Hobbies":"#7C9A92","🏠 Home":"#C4956A","🌍 Travel":"#7C9A92","📚 Learning":"#A78BFA","✨ Other":t.accent };

    const doneCount = lifeGoals.filter((g) => g.done).length;

    return (
      <div>
        <div className="section-header">🌟 Life Goals</div>

        {/* Header */}
        <div className="card" style={{ background:t.gradient, border:"none", marginBottom:16 }}>
          <div style={{ color:"#fff" }}>
            <div style={{ fontFamily:"Fraunces, serif", fontSize:"1.2rem", fontWeight:700, marginBottom:4 }}>Your life, your direction</div>
            <div style={{ fontSize:".85rem", opacity:.9 }}>ADHD brains need to see the big picture. Set goals across every area of life — then break them into steps small enough to actually start.</div>
          </div>
        </div>

        {/* Stats + timeframe */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16, flexWrap:"wrap", gap:10 }}>
          <div style={{ display:"flex", gap:8 }}>
            {TIMEFRAMES.map(([id,label]) => (
              <button key={id} onClick={()=>setGoalTimeframe(id)}
                style={{ padding:"6px 14px", borderRadius:20, border:`1.5px solid ${goalTimeframe===id?t.accent:t.border}`, background:goalTimeframe===id?t.accent:t.surface2, color:goalTimeframe===id?"#fff":t.textMuted, fontSize:".78rem", fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans',sans-serif" }}>
                {label}
              </button>
            ))}
          </div>
          <div style={{ fontSize:".82rem", color:t.textMuted }}>{doneCount}/{lifeGoals.length} goals completed</div>
        </div>

        {doneCount > 0 && (
          <div style={{ marginBottom:14 }}>
            <div className="progress-bar"><div className="progress-fill" style={{ width:`${(doneCount/lifeGoals.length)*100}%` }} /></div>
          </div>
        )}

        {/* Goal cards */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(320px,1fr))", gap:14 }}>
          {lifeGoals.map((goal) => {
            const isExpanded = expandedGoal === goal.id;
            const stepsCompleted = goal.steps.filter((s) => s && s.startsWith("✓")).length;
            const stepsTotal = goal.steps.filter((s) => s).length;
            const areaColor = areaColors[goal.area] || t.accent;
            return (
              <div key={goal.id} style={{ background:t.surface, border:`1.5px solid ${goal.done ? t.accent : t.border}`, borderTop:`3px solid ${areaColor}`, borderRadius:14, overflow:"hidden", opacity: goal.done ? .75 : 1 }}>
                <div style={{ padding:"14px 14px 10px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:8, marginBottom:10 }}>
                    <div style={{ flex:1 }}>
                      <select className="input" style={{ fontSize:".72rem", padding:"3px 8px", marginBottom:6, width:"auto", fontWeight:700, color:areaColor, background:`${areaColor}18`, border:`1px solid ${areaColor}44` }}
                        value={goal.area} onChange={(e)=>setLifeGoals((g)=>g.map((x)=>x.id===goal.id?{...x,area:e.target.value}:x))}>
                        {AREAS.map((a)=><option key={a}>{a}</option>)}
                      </select>
                      <input style={{ width:"100%", background:"none", border:"none", outline:"none", fontSize:".95rem", fontWeight:700, color: goal.done ? t.textMuted : t.text, textDecoration:goal.done?"line-through":"none", fontFamily:"'DM Sans',sans-serif" }}
                        placeholder="What's the goal?" value={goal.goal}
                        onChange={(e)=>setLifeGoals((g)=>g.map((x)=>x.id===goal.id?{...x,goal:e.target.value}:x))} />
                    </div>
                    <div style={{ display:"flex", gap:6, flexShrink:0 }}>
                      <div className={`check-box${goal.done?" done":""}`}
                        onClick={()=>{ setLifeGoals((g)=>g.map((x)=>x.id===goal.id?{...x,done:!x.done}:x)); if(!goal.done) triggerConfetti(); }}>
                        {goal.done && <span style={{ color:"#fff", fontSize:".8rem" }}>✓</span>}
                      </div>
                      <button onClick={()=>setLifeGoals((g)=>g.filter((x)=>x.id!==goal.id))}
                        style={{ background:"none", border:"none", cursor:"pointer", color:t.textMuted, fontSize:".85rem", opacity:.5 }}>🗑️</button>
                    </div>
                  </div>

                  {/* Why + deadline */}
                  <div style={{ display:"grid", gridTemplateColumns:"1fr auto", gap:8, marginBottom:8 }}>
                    <input style={{ background:t.surface2, border:`1px solid ${t.border}`, borderRadius:8, padding:"6px 10px", fontSize:".8rem", color:t.textMuted, fontFamily:"'DM Sans',sans-serif", outline:"none" }}
                      placeholder="Why does this matter to me?" value={goal.why}
                      onChange={(e)=>setLifeGoals((g)=>g.map((x)=>x.id===goal.id?{...x,why:e.target.value}:x))} />
                    <input className="input" type="month" style={{ width:140, fontSize:".78rem", padding:"5px 8px" }} value={goal.deadline||""}
                      onChange={(e)=>setLifeGoals((g)=>g.map((x)=>x.id===goal.id?{...x,deadline:e.target.value}:x))} />
                  </div>

                  {stepsTotal > 0 && (
                    <div style={{ fontSize:".75rem", color:t.textMuted }}>{stepsCompleted}/{stepsTotal} steps done</div>
                  )}
                </div>

                {/* Steps expand */}
                <button onClick={()=>setExpandedGoal(isExpanded?null:goal.id)}
                  style={{ width:"100%", background:t.surface2, border:"none", borderTop:`1px solid ${t.border}`, padding:"7px 14px", cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center", fontFamily:"'DM Sans',sans-serif", fontSize:".78rem", color:t.textMuted, fontWeight:600 }}>
                  <span>Action Steps (break it down)</span>
                  <span>{isExpanded?"▲":"▼"}</span>
                </button>

                {isExpanded && (
                  <div style={{ padding:"12px 14px", background:t.surface }}>
                    <div style={{ fontSize:".78rem", color:t.textMuted, marginBottom:10 }}>
                      Break your goal into small, concrete steps. Prefix with ✓ when done.
                    </div>
                    {goal.steps.map((step, si) => (
                      <div key={si} style={{ display:"flex", gap:8, alignItems:"center", marginBottom:6 }}>
                        <div style={{ width:20, height:20, borderRadius:6, background:step?.startsWith("✓")?areaColor:t.border, flexShrink:0, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}
                          onClick={()=>{
                            const updated = [...goal.steps];
                            updated[si] = step?.startsWith("✓") ? step.slice(2) : `✓ ${step}`;
                            setLifeGoals((g)=>g.map((x)=>x.id===goal.id?{...x,steps:updated}:x));
                          }}>
                          {step?.startsWith("✓") && <span style={{ color:"#fff", fontSize:".65rem" }}>✓</span>}
                        </div>
                        <input style={{ flex:1, background:t.surface2, border:`1px solid ${t.border}`, borderRadius:8, padding:"5px 10px", fontSize:".83rem", color:t.text, fontFamily:"'DM Sans',sans-serif", outline:"none", textDecoration:step?.startsWith("✓")?"line-through":"none" }}
                          placeholder={`Step ${si+1}...`} value={step||""}
                          onChange={(e)=>{
                            const updated = [...goal.steps];
                            updated[si] = e.target.value;
                            setLifeGoals((g)=>g.map((x)=>x.id===goal.id?{...x,steps:updated}:x));
                          }} />
                        <button onClick={()=>{
                            const updated = goal.steps.filter((_,idx)=>idx!==si);
                            setLifeGoals((g)=>g.map((x)=>x.id===goal.id?{...x,steps:updated}:x));
                          }}
                          style={{ background:"none", border:"none", cursor:"pointer", color:t.textMuted, opacity:.4, fontSize:".8rem" }}>✕</button>
                      </div>
                    ))}
                    <button className="btn btn-ghost btn-sm" style={{ marginTop:4, width:"100%" }}
                      onClick={()=>setLifeGoals((g)=>g.map((x)=>x.id===goal.id?{...x,steps:[...x.steps,""]}:x))}>
                      + Add Step
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <button className="btn" style={{ marginTop:16 }}
          onClick={()=>setLifeGoals((g)=>[...g, { id:Date.now(), area:"✨ Other", goal:"", why:"", steps:["","",""], deadline:"", done:false }])}>
          + Add Life Goal
        </button>

        <div className="card" style={{ marginTop:16, background:t.gradient, border:"none" }}>
          <div style={{ color:"#fff", fontSize:".88rem" }}>
            💡 <strong>ADHD + Goals:</strong> The key isn't setting goals — it's breaking them down until the first step is so small it takes less than 2 minutes. "Start a business" is paralyzing. "Write one sentence about my idea" is doable right now.
          </div>
        </div>
      </div>
    );
  };

  // ── GROCERY LIST ───────────────────────────────────────────────────────────
  const renderGrocery = () => {
    const addItem = (catId) => {
      if (!groceryInput.trim()) return;
      setGroceryCategories((cats) => cats.map((c) =>
        c.id === catId ? { ...c, items: [...c.items, { id: Date.now(), text: groceryInput.trim(), done: false }] } : c
      ));
      setGroceryInput("");
    };
    const toggleItem = (catId, itemId) =>
      setGroceryCategories((cats) => cats.map((c) =>
        c.id === catId ? { ...c, items: c.items.map((i) => i.id === itemId ? { ...i, done: !i.done } : i) } : c
      ));
    const deleteItem = (catId, itemId) =>
      setGroceryCategories((cats) => cats.map((c) =>
        c.id === catId ? { ...c, items: c.items.filter((i) => i.id !== itemId) } : c
      ));
    const editItem = (catId, itemId, text) =>
      setGroceryCategories((cats) => cats.map((c) =>
        c.id === catId ? { ...c, items: c.items.map((i) => i.id === itemId ? { ...i, text } : i) } : c
      ));
    const addCategory = () => {
      if (!groceryNewCatName.trim()) return;
      setGroceryCategories((cats) => [...cats, { id: Date.now(), name: groceryNewCatName.trim(), items: [] }]);
      setGroceryNewCatName("");
      setGroceryShowNewCat(false);
    };
    const deleteCategory = (catId) => {
      setGroceryCategories((cats) => cats.filter((c) => c.id !== catId));
      setGroceryDeletingCat(null);
    };
    const clearDone = () =>
      setGroceryCategories((cats) => cats.map((c) => ({ ...c, items: c.items.filter((i) => !i.done) })));
    const totalItems = groceryCategories.reduce((a, c) => a + c.items.length, 0);
    const doneItems = groceryCategories.reduce((a, c) => a + c.items.filter((i) => i.done).length, 0);

    return (
      <div>
        <div className="section-header">🛒 Grocery List</div>

        {/* Quick-add bar */}
        <div className="card">
          <div className="card-title">➕ Quick Add</div>
          <div style={{ fontSize: ".8rem", color: t.textMuted, marginBottom: 10 }}>
            Pick a category, type your item, press Enter or Add.
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <select className="input" style={{ width: 160, flexShrink: 0 }}
              value={groceryTarget} onChange={(e) => setGroceryTarget(Number(e.target.value))}>
              {groceryCategories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input className="input" style={{ flex: 1, minWidth: 160 }} placeholder="e.g. Oat milk, chicken breast..."
              value={groceryInput} onChange={(e) => setGroceryInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addItem(groceryTarget)} />
            <button className="btn" onClick={() => addItem(groceryTarget)}>Add</button>
          </div>
          {totalItems > 0 && (
            <div style={{ marginTop: 12 }}>
              <div className="progress-bar"><div className="progress-fill" style={{ width: `${(doneItems / totalItems) * 100}%` }} /></div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <span style={{ fontSize: ".78rem", color: t.textMuted }}>{doneItems}/{totalItems} items checked off</span>
                {doneItems > 0 && <button className="btn btn-ghost btn-sm" onClick={clearDone}>Clear checked ✓</button>}
              </div>
            </div>
          )}
        </div>

        {/* Categories */}
        <div className="section-grid">
          {groceryCategories.map((cat) => (
            <div key={cat.id} className="card">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontFamily: "Fraunces, serif", fontSize: ".95rem", fontWeight: 500 }}>{cat.name}</div>
                <div style={{ display: "flex", gap: 6 }}>
                  <span style={{ fontSize: ".75rem", color: t.textMuted }}>{cat.items.filter((i) => i.done).length}/{cat.items.length}</span>
                  {groceryDeletingCat === cat.id ? (
                    <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                      <span style={{ fontSize: ".72rem", color: "#CC4444", fontWeight: 600 }}>Delete?</span>
                      <button onClick={() => deleteCategory(cat.id)}
                        style={{ background: "#CC4444", border: "none", borderRadius: 4, padding: "1px 6px", fontSize: ".7rem", color: "#fff", cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>Yes</button>
                      <button onClick={() => setGroceryDeletingCat(null)}
                        style={{ background: t.surface2, border: `1px solid ${t.border}`, borderRadius: 4, padding: "1px 6px", fontSize: ".7rem", color: t.textMuted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>No</button>
                    </div>
                  ) : (
                    <button onClick={() => setGroceryDeletingCat(cat.id)}
                      style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, fontSize: ".85rem", opacity: .5 }}>🗑️</button>
                  )}
                </div>
              </div>
              {cat.items.length === 0 && (
                <div style={{ fontSize: ".8rem", color: t.textMuted, fontStyle: "italic", marginBottom: 8 }}>Empty — add items above!</div>
              )}
              {cat.items.map((item) => (
                <div key={item.id} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 6, opacity: item.done ? .5 : 1 }}>
                  <div className={`check-box${item.done ? " done" : ""}`} onClick={() => { toggleItem(cat.id, item.id); if (!item.done) triggerConfetti(); }}>
                    {item.done && <span style={{ color: "#fff", fontSize: ".8rem" }}>✓</span>}
                  </div>
                  <input
                    style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: ".88rem", color: t.text, textDecoration: item.done ? "line-through" : "none", fontFamily: "'DM Sans',sans-serif" }}
                    value={item.text} onChange={(e) => editItem(cat.id, item.id, e.target.value)}
                    placeholder="Item name..." />
                  <button onClick={() => deleteItem(cat.id, item.id)}
                    style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, fontSize: ".82rem", opacity: .4 }}>✕</button>
                </div>
              ))}
              <button className="btn btn-ghost btn-sm" style={{ width: "100%", marginTop: 4 }}
                onClick={() => { setGroceryTarget(cat.id); setGroceryInput(""); }}>
                + Add to {cat.name.split(" ")[1] || cat.name}
              </button>
            </div>
          ))}
        </div>

        {/* Inline new category form */}
        {groceryShowNewCat ? (
          <div style={{ display: "flex", gap: 8, marginTop: 8, alignItems: "center" }}>
            <input className="input" style={{ flex: 1 }} placeholder="e.g. 🥩 Meat & Fish"
              value={groceryNewCatName} autoFocus
              onChange={(e) => setGroceryNewCatName(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") addCategory(); if (e.key === "Escape") setGroceryShowNewCat(false); }} />
            <button className="btn" onClick={addCategory}>Add</button>
            <button className="btn btn-ghost" onClick={() => { setGroceryShowNewCat(false); setGroceryNewCatName(""); }}>Cancel</button>
          </div>
        ) : (
          <button className="btn btn-ghost" style={{ marginTop: 8 }} onClick={() => setGroceryShowNewCat(true)}>+ New Category</button>
        )}

        {/* ADHD tip */}
        <div className="card" style={{ marginTop: 16, background: t.gradient, border: "none" }}>
          <div style={{ color: "#fff", fontSize: ".88rem" }}>
            💡 <strong>ADHD tip:</strong> Add items the moment you notice you're low on something — don't rely on remembering later. Keep this tab open next time you're in the kitchen!
          </div>
        </div>
      </div>
    );
  };

  // ── REMINDERS ──────────────────────────────────────────────────────────────
  const renderReminders = () => {
    const addReminder = () => {
      if (!reminderInput.text.trim()) return;
      setReminders((r) => [...r, { id: Date.now(), ...reminderInput, done: false }]);
      setReminderInput({ text: "", time: "", repeat: "Once", priority: "Med" });
      setShowReminderForm(false);
      triggerConfetti();
    };
    const deleteReminder = (id) => setReminders((r) => r.filter((x) => x.id !== id));
    const toggleDone = (id) => setReminders((r) => r.map((x) => x.id === id ? { ...x, done: !x.done } : x));
    const updateReminder = (id, field, val) => setReminders((r) => r.map((x) => x.id === id ? { ...x, [field]: val } : x));
    const resetDailyDone = () => setReminders((r) => r.map((x) => ({ ...x, done: false })));

    const byPriority = { High: [], Med: [], Low: [] };
    reminders.forEach((r) => { if (byPriority[r.priority]) byPriority[r.priority].push(r); });
    const priorityColors = { High: "#CC4444", Med: "#CC8800", Low: "#2E7D32" };
    const priorityBg = { High: "#FFE8E8", Med: "#FFF5E0", Low: "#E8F5E8" };
    const doneCount = reminders.filter((r) => r.done).length;

    return (
      <div>
        <div className="section-header">🔔 Reminders</div>

        {/* Stats bar */}
        <div className="dash-grid" style={{ marginBottom: 16 }}>
          <div className="stat-box"><div className="stat-num">{reminders.length}</div><div className="stat-label">Total</div></div>
          <div className="stat-box"><div className="stat-num">{doneCount}</div><div className="stat-label">Done Today</div></div>
          <div className="stat-box"><div className="stat-num">{reminders.filter((r) => r.priority === "High").length}</div><div className="stat-label">High Priority</div></div>
          <div className="stat-box"><div className="stat-num">{reminders.filter((r) => r.repeat !== "Once").length}</div><div className="stat-label">Recurring</div></div>
        </div>

        {/* Action bar */}
        <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
          <button className="btn" onClick={() => setShowReminderForm((v) => !v)}>
            {showReminderForm ? "✕ Cancel" : "+ New Reminder"}
          </button>
          {doneCount > 0 && (
            <button className="btn btn-ghost" onClick={resetDailyDone}>↺ Reset Today's Done</button>
          )}
        </div>

        {/* Add form */}
        {showReminderForm && (
          <div className="card" style={{ border: `2px solid ${t.accent}` }}>
            <div className="card-title">🔔 New Reminder</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
              <div style={{ gridColumn: "span 2" }}>
                <label className="label">What to remember</label>
                <input className="input" placeholder="e.g. Take medication, Call client back..."
                  value={reminderInput.text} onChange={(e) => setReminderInput((r) => ({ ...r, text: e.target.value }))}
                  onKeyDown={(e) => e.key === "Enter" && addReminder()} autoFocus />
              </div>
              <div>
                <label className="label">Time (optional)</label>
                <input className="input" type="time" value={reminderInput.time}
                  onChange={(e) => setReminderInput((r) => ({ ...r, time: e.target.value }))} />
              </div>
              <div>
                <label className="label">Repeat</label>
                <select className="input" value={reminderInput.repeat}
                  onChange={(e) => setReminderInput((r) => ({ ...r, repeat: e.target.value }))}>
                  {["Once", "Daily", "Weekdays", "Weekly", "Monthly"].map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Priority</label>
                <select className="input" value={reminderInput.priority}
                  onChange={(e) => setReminderInput((r) => ({ ...r, priority: e.target.value }))}>
                  <option>High</option><option>Med</option><option>Low</option>
                </select>
              </div>
            </div>
            <button className="btn" style={{ width: "100%" }} onClick={addReminder}>💾 Save Reminder</button>
          </div>
        )}

        {/* Reminders by priority */}
        {Object.entries(byPriority).map(([level, items]) => items.length === 0 ? null : (
          <div key={level} className="card">
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <span style={{ display: "inline-block", width: 10, height: 10, borderRadius: "50%", background: priorityColors[level] }} />
              <span style={{ fontFamily: "Fraunces, serif", fontSize: ".95rem", fontWeight: 600 }}>{level} Priority</span>
              <span style={{ fontSize: ".75rem", color: t.textMuted }}>({items.filter((i) => i.done).length}/{items.length} done)</span>
            </div>
            {items.map((r) => (
              <div key={r.id} style={{ display: "flex", gap: 10, alignItems: "flex-start", background: r.done ? t.surface2 : t.surface, border: `1.5px solid ${r.done ? t.border : priorityBg[r.priority]}`, borderRadius: 12, padding: "10px 12px", marginBottom: 8, opacity: r.done ? .6 : 1, transition: "all .2s" }}>
                <div className={`check-box${r.done ? " done" : ""}`} style={{ marginTop: 2 }} onClick={() => { toggleDone(r.id); if (!r.done) triggerConfetti(); }}>
                  {r.done && <span style={{ color: "#fff", fontSize: ".8rem" }}>✓</span>}
                </div>
                <div style={{ flex: 1 }}>
                  <input
                    style={{ width: "100%", background: "none", border: "none", outline: "none", fontSize: ".9rem", fontWeight: 600, color: r.done ? t.textMuted : t.text, textDecoration: r.done ? "line-through" : "none", fontFamily: "'DM Sans',sans-serif" }}
                    value={r.text} onChange={(e) => updateReminder(r.id, "text", e.target.value)} />
                  <div style={{ display: "flex", gap: 8, marginTop: 4, flexWrap: "wrap" }}>
                    {r.time && <span className="tag">🕐 {r.time}</span>}
                    <span className="tag" style={{ background: priorityBg[r.priority], color: priorityColors[r.priority] }}>↺ {r.repeat}</span>
                    <select style={{ background: "none", border: "none", fontSize: ".75rem", color: t.textMuted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", outline: "none" }}
                      value={r.priority} onChange={(e) => updateReminder(r.id, "priority", e.target.value)}>
                      <option>High</option><option>Med</option><option>Low</option>
                    </select>
                  </div>
                </div>
                <button onClick={() => deleteReminder(r.id)}
                  style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, fontSize: ".9rem", opacity: .5, padding: "2px 4px" }}>🗑️</button>
              </div>
            ))}
          </div>
        ))}

        {reminders.length === 0 && (
          <div className="card" style={{ textAlign: "center", color: t.textMuted, padding: 40 }}>
            <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🔔</div>
            <div style={{ fontWeight: 600 }}>No reminders yet</div>
            <div style={{ fontSize: ".82rem", marginTop: 6 }}>Add your first reminder above!</div>
          </div>
        )}

        {/* ADHD tip */}
        <div className="card" style={{ background: t.gradient, border: "none", marginTop: 8 }}>
          <div style={{ color: "#fff", fontSize: ".88rem" }}>
            💡 <strong>ADHD tip:</strong> Add a reminder the moment something pops into your head — don't trust "I'll remember this later." Your brain is not a storage device, it's a processing machine. Let this app store it for you!
          </div>
        </div>
      </div>
    );
  };

  // ── PHYSICAL ACTIVITY ──────────────────────────────────────────────────────
  const renderActivity = () => {
    const logActivity = () => {
      if (!activityForm.duration) return;
      const entry = {
        id: Date.now(),
        date: todayKey(),
        dateLabel: new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
        ...activityForm,
      };
      setActivityLog((logs) => [entry, ...logs]);
      setActivityForm({ type: "Walk", duration: "", intensity: "Med", notes: "", mood_before: 3, mood_after: 3 });
      triggerConfetti();
    };
    const deleteEntry = (id) => setActivityLog((logs) => logs.filter((l) => l.id !== id));

    const intensityColor = { Low: "#2E7D32", Med: "#CC8800", High: "#CC4444" };
    const intensityBg = { Low: "#E8F5E8", Med: "#FFF5E0", High: "#FFE8E8" };
    const moodDiff = (e) => {
      const diff = e.mood_after - e.mood_before;
      if (diff > 0) return { label: `+${diff} mood boost ⬆️`, color: "#2E7D32" };
      if (diff < 0) return { label: `${diff} mood drop ⬇️`, color: "#CC4444" };
      return { label: "Mood unchanged", color: t.textMuted };
    };

    // Stats
    const thisWeek = activityLog.filter((e) => {
      const d = new Date(e.date); const now = new Date();
      const diff = (now - d) / (1000 * 60 * 60 * 24);
      return diff <= 7;
    });
    const totalMinutes = thisWeek.reduce((a, e) => a + (parseInt(e.duration) || 0), 0);
    const avgMoodBoost = thisWeek.length > 0
      ? (thisWeek.reduce((a, e) => a + (e.mood_after - e.mood_before), 0) / thisWeek.length).toFixed(1)
      : "—";

    return (
      <div>
        <div className="section-header">🏃 Physical Activity</div>

        {/* Weekly stats */}
        <div className="dash-grid" style={{ marginBottom: 16 }}>
          <div className="stat-box"><div className="stat-num">{thisWeek.length}</div><div className="stat-label">Sessions (7d)</div></div>
          <div className="stat-box"><div className="stat-num">{totalMinutes}m</div><div className="stat-label">Active Mins (7d)</div></div>
          <div className="stat-box"><div className="stat-num">{activityLog.length}</div><div className="stat-label">Total Sessions</div></div>
          <div className="stat-box"><div className="stat-num">{avgMoodBoost}</div><div className="stat-label">Avg Mood Boost</div></div>
        </div>

        {/* Log new activity */}
        <div className="card" style={{ border: `2px solid ${t.accent}` }}>
          <div className="card-title">➕ Log Today's Activity</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 10 }}>
            <div>
              <label className="label">Activity Type</label>
              <select className="input" value={activityForm.type}
                onChange={(e) => setActivityForm((f) => ({ ...f, type: e.target.value }))}>
                {ACTIVITY_TYPES.map((a) => <option key={a}>{a}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Duration (mins)</label>
              <input className="input" type="number" placeholder="30" value={activityForm.duration}
                onChange={(e) => setActivityForm((f) => ({ ...f, duration: e.target.value }))} />
            </div>
            <div>
              <label className="label">Intensity</label>
              <select className="input" value={activityForm.intensity}
                onChange={(e) => setActivityForm((f) => ({ ...f, intensity: e.target.value }))}>
                <option>Low</option><option>Med</option><option>High</option>
              </select>
            </div>
          </div>

          {/* Mood sliders */}
          <div className="section-grid" style={{ marginBottom: 10 }}>
            <div>
              <label className="label">Mood Before {ENERGY_EMOJIS[activityForm.mood_before]}</label>
              <input type="range" min="0" max="5" value={activityForm.mood_before}
                onChange={(e) => setActivityForm((f) => ({ ...f, mood_before: Number(e.target.value) }))}
                style={{ width: "100%", accentColor: t.accent }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".7rem", color: t.textMuted }}>
                <span>😴 Drained</span><span>⚡ Great</span>
              </div>
            </div>
            <div>
              <label className="label">Mood After {ENERGY_EMOJIS[activityForm.mood_after]}</label>
              <input type="range" min="0" max="5" value={activityForm.mood_after}
                onChange={(e) => setActivityForm((f) => ({ ...f, mood_after: Number(e.target.value) }))}
                style={{ width: "100%", accentColor: t.accent }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".7rem", color: t.textMuted }}>
                <span>😴 Drained</span><span>⚡ Great</span>
              </div>
            </div>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label className="label">Notes (optional)</label>
            <input className="input" placeholder="e.g. Felt great after, struggled to start but glad I did..."
              value={activityForm.notes} onChange={(e) => setActivityForm((f) => ({ ...f, notes: e.target.value }))} />
          </div>

          <button className="btn" style={{ width: "100%" }} onClick={logActivity}>
            🏃 Log Activity
          </button>
        </div>

        {/* Activity type quick-pick */}
        <div className="card">
          <div className="card-title">⚡ Quick Log</div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {ACTIVITY_TYPES.map((a) => (
              <button key={a} className="btn btn-ghost btn-sm"
                style={{ borderColor: activityForm.type === a ? t.accent : t.border, color: activityForm.type === a ? t.accent : t.textMuted }}
                onClick={() => setActivityForm((f) => ({ ...f, type: a }))}>
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Activity log */}
        {activityLog.length > 0 && (
          <div className="card">
            <div className="card-title">📋 Activity History</div>
            {activityLog.slice(0, 20).map((entry) => {
              const md = moodDiff(entry);
              return (
                <div key={entry.id} style={{ background: t.surface2, borderRadius: 12, padding: "12px 14px", marginBottom: 10 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: ".92rem" }}>
                        {entry.type} — {entry.duration} mins
                      </div>
                      <div style={{ fontSize: ".75rem", color: t.textMuted, marginTop: 2 }}>{entry.dateLabel}</div>
                    </div>
                    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                      <span className="tag" style={{ background: intensityBg[entry.intensity], color: intensityColor[entry.intensity] }}>
                        {entry.intensity} intensity
                      </span>
                      <button onClick={() => deleteEntry(entry.id)}
                        style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, fontSize: ".85rem", opacity: .5 }}>🗑️</button>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap", alignItems: "center" }}>
                    <span style={{ fontSize: ".82rem" }}>{ENERGY_EMOJIS[entry.mood_before]} → {ENERGY_EMOJIS[entry.mood_after]}</span>
                    <span style={{ fontSize: ".78rem", fontWeight: 600, color: md.color }}>{md.label}</span>
                  </div>
                  {entry.notes && <div style={{ fontSize: ".82rem", color: t.textMuted, marginTop: 6, fontStyle: "italic" }}>"{entry.notes}"</div>}
                </div>
              );
            })}
          </div>
        )}

        {activityLog.length === 0 && (
          <div className="card" style={{ textAlign: "center", color: t.textMuted, padding: 40 }}>
            <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>🏃</div>
            <div style={{ fontWeight: 600 }}>No activities logged yet</div>
            <div style={{ fontSize: ".82rem", marginTop: 6 }}>Log your first workout above to start tracking your mood + energy patterns!</div>
          </div>
        )}

        {/* ADHD + exercise tip */}
        <div className="card" style={{ background: t.gradient, border: "none", marginTop: 8 }}>
          <div style={{ color: "#fff", fontSize: ".88rem" }}>
            💡 <strong>Exercise is one of the most powerful tools for ADHD brains.</strong> Even a 10-minute walk boosts dopamine, norepinephrine, and serotonin — the exact chemicals your brain craves. Track your mood before and after to see the pattern for yourself!
          </div>
        </div>
      </div>
    );
  };

  // ── RECOMMENDATIONS ────────────────────────────────────────────────────────
  const renderRecommendations = () => {
    const getWeek = () => {
      const d = new Date(); d.setHours(0,0,0,0);
      d.setDate(d.getDate() + 3 - (d.getDay() + 6) % 7);
      const w1 = new Date(d.getFullYear(), 0, 4);
      return Math.round(((d - w1) / 86400000 - 3 + (w1.getDay() + 6) % 7) / 7);
    };
    const weekActivities = WEEKLY_ACTIVITIES[getWeek() % WEEKLY_ACTIVITIES.length];

    const cats = ["All", "Breakfast", "Lunch", "Dinner", "Snack", "Smoothie"];
    const energies = ["All", "Low", "Med", "High"];

    const filtered = RECIPES.filter((r) => {
      const matchSearch = !recSearch || r.name.toLowerCase().includes(recSearch.toLowerCase()) || r.desc.toLowerCase().includes(recSearch.toLowerCase()) || r.ingredients.some((i) => i.toLowerCase().includes(recSearch.toLowerCase()));
      const matchCat = recFilterCat === "All" || r.cat === recFilterCat;
      const matchEnergy = recFilterEnergy === "All" || r.energy === recFilterEnergy;
      return matchSearch && matchCat && matchEnergy;
    });

    const isSaved = (id) => savedRecipes.includes(id);
    const toggleSave = (id) => setSavedRecipes((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);

    const energyStyle = { Low: { bg: "#E8F5E8", color: "#2E7D32" }, Med: { bg: "#FFF5E0", color: "#CC8800" }, High: { bg: "#FFE8E8", color: "#CC4444" } };
    const catStyle = { Breakfast: "#FF6B9D", Lunch: "#7C9A92", Dinner: "#A78BFA", Snack: "#FFB347", Smoothie: "#34D399" };

    return (
      <div>
        <div className="section-header">💡 Recommendations</div>

        {/* Sub-nav */}
        <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
          {[["recipes","🍳 100 Recipes"],["activities","⚡ This Week's Activities"],["brainfoods","🧠 Brain Foods"]].map(([id, label]) => (
            <button key={id} className={`nav-btn${recTab === id ? " active" : ""}`}
              onClick={() => setRecTab(id)} style={{ fontSize: ".85rem" }}>{label}</button>
          ))}
        </div>

        {/* ── RECIPES TAB ── */}
        {recTab === "recipes" && (
          <div>
            {/* Search & filters */}
            <div className="card">
              <input className="input" placeholder="🔍 Search recipes, ingredients, categories..."
                value={recSearch} onChange={(e) => setRecSearch(e.target.value)} style={{ marginBottom: 12 }} />
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <div>
                  <label className="label" style={{ marginBottom: 4 }}>Category</label>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {cats.map((c) => (
                      <button key={c} onClick={() => setRecFilterCat(c)}
                        style={{ padding: "5px 12px", borderRadius: 20, border: `1.5px solid ${recFilterCat === c ? t.accent : t.border}`, background: recFilterCat === c ? t.accent : t.surface2, color: recFilterCat === c ? "#fff" : t.textMuted, fontSize: ".78rem", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label" style={{ marginBottom: 4 }}>Energy needed</label>
                  <div style={{ display: "flex", gap: 6 }}>
                    {energies.map((e) => (
                      <button key={e} onClick={() => setRecFilterEnergy(e)}
                        style={{ padding: "5px 12px", borderRadius: 20, border: `1.5px solid ${recFilterEnergy === e ? t.accent : t.border}`, background: recFilterEnergy === e ? t.accent : t.surface2, color: recFilterEnergy === e ? "#fff" : t.textMuted, fontSize: ".78rem", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif" }}>
                        {e}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div style={{ marginTop: 10, fontSize: ".78rem", color: t.textMuted }}>
                Showing <strong style={{ color: t.accent }}>{filtered.length}</strong> of 100 recipes
                {savedRecipes.length > 0 && <span style={{ marginLeft: 10 }}>· ⭐ {savedRecipes.length} saved</span>}
              </div>
            </div>

            {/* Recipe grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 14 }}>
              {filtered.map((r) => (
                <div key={r.id} style={{ background: t.surface, border: `1.5px solid ${expandedRecipe === r.id ? t.accent : t.border}`, borderRadius: 14, overflow: "hidden", transition: "all .2s" }}>
                  {/* Card header */}
                  <div style={{ borderTop: `3px solid ${catStyle[r.cat] || t.accent}`, padding: "14px 14px 10px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        <span style={{ fontSize: "1.8rem" }}>{r.icon}</span>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: ".92rem", lineHeight: 1.2 }}>{r.name}</div>
                          <div style={{ display: "flex", gap: 5, marginTop: 4, flexWrap: "wrap" }}>
                            <span style={{ padding: "2px 8px", borderRadius: 20, fontSize: ".7rem", fontWeight: 600, background: `${catStyle[r.cat]}22`, color: catStyle[r.cat] }}>{r.cat}</span>
                            <span style={{ padding: "2px 8px", borderRadius: 20, fontSize: ".7rem", fontWeight: 600, background: energyStyle[r.energy]?.bg, color: energyStyle[r.energy]?.color }}>{r.energy} energy</span>
                            <span className="tag">⏱ {r.time}</span>
                          </div>
                        </div>
                      </div>
                      <button onClick={() => toggleSave(r.id)}
                        style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.2rem", flexShrink: 0 }}
                        title={isSaved(r.id) ? "Remove from saved" : "Save recipe"}>
                        {isSaved(r.id) ? "⭐" : "☆"}
                      </button>
                    </div>
                    <div style={{ fontSize: ".82rem", color: t.textMuted, marginTop: 8, lineHeight: 1.4 }}>{r.desc}</div>
                  </div>

                  {/* Expand toggle */}
                  <button onClick={() => setExpandedRecipe(expandedRecipe === r.id ? null : r.id)}
                    style={{ width: "100%", background: t.surface2, border: "none", borderTop: `1px solid ${t.border}`, padding: "8px 14px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "'DM Sans',sans-serif", fontSize: ".8rem", color: t.textMuted, fontWeight: 600 }}>
                    <span>Ingredients & ADHD Note</span>
                    <span>{expandedRecipe === r.id ? "▲" : "▼"}</span>
                  </button>

                  {expandedRecipe === r.id && (
                    <div style={{ padding: "12px 14px 14px", background: t.surface }}>
                      <div style={{ marginBottom: 10 }}>
                        <div className="label" style={{ marginBottom: 6 }}>Ingredients</div>
                        {r.ingredients.map((ing, i) => (
                          <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                            <div style={{ width: 5, height: 5, borderRadius: "50%", background: t.accent, flexShrink: 0 }} />
                            <span style={{ fontSize: ".83rem" }}>{ing}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ background: t.tag, borderRadius: 10, padding: "10px 12px" }}>
                        <span style={{ fontSize: ".75rem", fontWeight: 700, color: t.tagText, textTransform: "uppercase", letterSpacing: ".06em" }}>🧠 ADHD Note</span>
                        <div style={{ fontSize: ".82rem", color: t.textMuted, marginTop: 4, lineHeight: 1.5 }}>{r.note}</div>
                      </div>
                      <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                        <button className="btn btn-ghost btn-sm" style={{ flex: 1 }}
                          onClick={() => {
                            const newItems = r.ingredients.map((ing, i) => ({
                              id: Date.now() + i + r.id,
                              text: ing,
                              done: false,
                            }));
                            setGroceryCategories((cats) => {
                              const target = cats[3] || cats[cats.length - 1] || cats[0];
                              if (!target) return cats;
                              return cats.map((c) =>
                                c.id === target.id
                                  ? { ...c, items: [...c.items, ...newItems] }
                                  : c
                              );
                            });
                            triggerConfetti();
                          }}>
                          🛒 Add to Grocery List
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="card" style={{ textAlign: "center", padding: 40, color: t.textMuted }}>
                <div style={{ fontSize: "2rem", marginBottom: 10 }}>🔍</div>
                <div style={{ fontWeight: 600 }}>No recipes match your filters</div>
                <button className="btn btn-ghost btn-sm" style={{ marginTop: 10 }}
                  onClick={() => { setRecSearch(""); setRecFilterCat("All"); setRecFilterEnergy("All"); }}>
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* ── ACTIVITIES TAB ── */}
        {recTab === "activities" && (
          <div>
            <div className="card" style={{ background: t.gradient, border: "none", marginBottom: 16 }}>
              <div style={{ color: "#fff" }}>
                <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.2rem", fontWeight: 700, marginBottom: 4 }}>This Week's Movement Challenge</div>
                <div style={{ fontSize: ".85rem", opacity: .9 }}>5 activities to try this week. Rotate every Monday automatically.</div>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {weekActivities.map((act, i) => (
                <div key={i} className="card" style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <div style={{ fontSize: "2.2rem", flexShrink: 0 }}>{act.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 6 }}>
                      <div style={{ fontWeight: 700, fontSize: ".95rem" }}>{act.name}</div>
                      <span className="tag">⏱ {act.duration}</span>
                    </div>
                    <div style={{ fontSize: ".85rem", color: t.textMuted, marginBottom: 6 }}>{act.benefit}</div>
                    <div style={{ background: t.tag, borderRadius: 8, padding: "6px 10px", fontSize: ".8rem", color: t.tagText }}>
                      💡 {act.tip}
                    </div>
                  </div>
                  <button className="btn btn-sm" style={{ flexShrink: 0, fontSize: ".78rem" }}
                    onClick={() => { setActivityForm((f) => ({ ...f, type: act.name.split(" ")[0] })); setTab("activity"); }}>
                    Log it →
                  </button>
                </div>
              ))}
            </div>
            <div className="card" style={{ marginTop: 8, background: t.gradient, border: "none" }}>
              <div style={{ color: "#fff", fontSize: ".88rem" }}>
                💡 <strong>Science note:</strong> Exercise increases dopamine, norepinephrine, and serotonin — the exact same neurotransmitters targeted by ADHD medication. Even a 10-minute walk can provide 1-2 hours of improved focus.
              </div>
            </div>
          </div>
        )}

        {/* ── BRAIN FOODS TAB ── */}
        {recTab === "brainfoods" && (
          <div>
            <div className="card" style={{ background: t.gradient, border: "none", marginBottom: 16 }}>
              <div style={{ color: "#fff" }}>
                <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.2rem", fontWeight: 700, marginBottom: 4 }}>16 Foods That Actually Help ADHD</div>
                <div style={{ fontSize: ".85rem", opacity: .9 }}>Not wellness hype — these are backed by neuroscience. Add them to your grocery list with one tap.</div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
              {BRAIN_FOODS.map((f, i) => (
                <div key={i} className="card" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <span style={{ fontSize: "2rem", flexShrink: 0 }}>{f.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                      <div style={{ fontWeight: 700, fontSize: ".9rem" }}>{f.name}</div>
                      <span style={{ padding: "2px 8px", borderRadius: 20, fontSize: ".68rem", fontWeight: 700, background: t.tag, color: t.tagText }}>{f.tag}</span>
                    </div>
                    <div style={{ fontSize: ".8rem", color: t.textMuted, lineHeight: 1.5, marginBottom: 8 }}>{f.why}</div>
                    <button className="btn btn-ghost btn-sm" style={{ fontSize: ".75rem", padding: "4px 10px" }}
                      onClick={() => {
                        setGroceryCategories((cats) => {
                          const target =
                            cats.find((c) => c.name.toLowerCase().includes("produce") || c.name.toLowerCase().includes("veggie")) ||
                            cats[0];
                          if (!target) return cats;
                          return cats.map((c) =>
                            c.id === target.id
                              ? { ...c, items: [...c.items, { id: Date.now() + i * 37, text: f.name, done: false }] }
                              : c
                          );
                        });
                        triggerConfetti();
                      }}>
                      🛒 Add to Grocery List
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // ── FOCUS TIMER ────────────────────────────────────────────────────────────
  const renderFocusTimer = () => {
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    const totalSecs = timerMode === "focus" ? timerDuration * 60 : timerBreakDuration * 60;
    const pct = ((totalSecs - timerSeconds) / totalSecs) * 100;
    const radius = 54;
    const circ = 2 * Math.PI * radius;
    const dashOffset = circ - (pct / 100) * circ;

    return (
      <div>
        <div className="section-header">⏱️ Focus Timer</div>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 20 }}>
            {[["focus", "🎯 Focus"], ["break", "☕ Break"]].map(([m, label]) => (
              <button key={m} onClick={() => { setTimerMode(m); setTimerSeconds((m === "focus" ? timerDuration : timerBreakDuration) * 60); setTimerActive(false); }}
                style={{ padding: "6px 18px", borderRadius: 20, border: `1.5px solid ${timerMode === m ? t.accent : t.border}`, background: timerMode === m ? t.accent : t.surface2, color: timerMode === m ? "#fff" : t.textMuted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", fontWeight: 600, fontSize: ".82rem" }}>
                {label}
              </button>
            ))}
          </div>

          {/* SVG circle timer */}
          <div style={{ position: "relative", display: "inline-block", marginBottom: 20 }}>
            <svg width="140" height="140" style={{ transform: "rotate(-90deg)" }}>
              <circle cx="70" cy="70" r={radius} fill="none" stroke={t.border} strokeWidth="8" />
              <circle cx="70" cy="70" r={radius} fill="none" stroke={timerMode === "focus" ? t.accent : t.accent2}
                strokeWidth="8" strokeLinecap="round"
                strokeDasharray={circ} strokeDashoffset={dashOffset}
                style={{ transition: "stroke-dashoffset 1s linear" }} />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontFamily: "Fraunces, serif", fontSize: "2rem", fontWeight: 700, color: t.text }}>
                {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
              </div>
              <div style={{ fontSize: ".72rem", color: t.textMuted, fontWeight: 600, textTransform: "uppercase" }}>
                {timerMode === "focus" ? "Focus" : "Break"}
              </div>
            </div>
          </div>

          {/* What are you working on */}
          <div style={{ marginBottom: 16 }}>
            <input className="input" style={{ textAlign: "center", maxWidth: 320 }}
              placeholder="What are you working on? (optional)"
              value={timerTask} onChange={(e) => setTimerTask(e.target.value)} />
          </div>

          {/* Controls */}
          <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 20 }}>
            <button className="btn" style={{ minWidth: 100, background: timerActive ? "#CC4444" : t.accent }}
              onClick={() => setTimerActive((v) => !v)}>
              {timerActive ? "⏸ Pause" : timerSeconds === (timerMode === "focus" ? timerDuration : timerBreakDuration) * 60 ? "▶ Start" : "▶ Resume"}
            </button>
            <button className="btn btn-ghost" onClick={() => { setTimerActive(false); setTimerSeconds((timerMode === "focus" ? timerDuration : timerBreakDuration) * 60); }}>
              ↺ Reset
            </button>
          </div>

          {/* Sessions count */}
          {timerSessions > 0 && (
            <div style={{ display: "flex", gap: 6, justifyContent: "center", flexWrap: "wrap", marginBottom: 16 }}>
              {Array.from({ length: timerSessions }).map((_, i) => (
                <div key={i} style={{ width: 20, height: 20, borderRadius: "50%", background: t.accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ".65rem", color: "#fff" }}>✓</div>
              ))}
              <div style={{ fontSize: ".8rem", color: t.textMuted, alignSelf: "center" }}>{timerSessions} session{timerSessions > 1 ? "s" : ""} completed today</div>
            </div>
          )}

          {/* Duration settings */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 320, margin: "0 auto" }}>
            <div>
              <label className="label">Focus (mins)</label>
              <input className="input" type="number" min="1" max="120" value={timerDuration}
                onChange={(e) => { const v = Number(e.target.value); setTimerDuration(v); if (!timerActive) setTimerSeconds(v * 60); }} />
            </div>
            <div>
              <label className="label">Break (mins)</label>
              <input className="input" type="number" min="1" max="60" value={timerBreakDuration}
                onChange={(e) => setTimerBreakDuration(Number(e.target.value))} />
            </div>
          </div>
        </div>

        <div className="card" style={{ background: t.gradient, border: "none" }}>
          <div style={{ color: "#fff", fontSize: ".88rem" }}>
            💡 <strong>Why Pomodoro works for ADHD:</strong> Short sprints with built-in breaks match the ADHD brain's natural attention rhythm. The timer creates urgency (dopamine) and the break prevents burnout. Even 10-minute sessions count.
          </div>
        </div>
      </div>
    );
  };

  // ── STRUGGLING MODE ────────────────────────────────────────────────────────
  const renderStrugglingMode = () => {
    const todayWin = day.wins.find(w => w) || "";
    const oneMit = day.mits.find(m => m.task && !m.done);
    const oneHabit = habits.find(h => !day.habitsDone[h.id]);
    const affirmation = AFFIRMATIONS[affirmationIdx];

    return (
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", zIndex: 1500, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
        <div style={{ background: t.surface, borderRadius: 24, padding: "32px 28px", maxWidth: 440, width: "100%", boxShadow: "0 24px 64px rgba(0,0,0,.3)" }}>
          <div style={{ textAlign: "center", marginBottom: 24 }}>
            <div style={{ fontSize: "3rem", marginBottom: 12 }}>🌊</div>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.4rem", fontWeight: 700, marginBottom: 8 }}>
              It's okay to be struggling.
            </div>
            <div style={{ fontSize: ".9rem", color: t.textMuted, lineHeight: 1.6 }}>
              You don't need to do everything. Here's what matters most right now.
            </div>
          </div>

          {/* Just ONE task */}
          <div style={{ background: t.surface2, borderRadius: 14, padding: 16, marginBottom: 12 }}>
            <div style={{ fontSize: ".72rem", fontWeight: 700, color: t.accent, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 8 }}>🎯 One Task</div>
            {oneMit ? (
              <div>
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{oneMit.task}</div>
                {oneMit.firstStep && <div style={{ fontSize: ".82rem", color: t.textMuted }}>Start here: {oneMit.firstStep}</div>}
              </div>
            ) : (
              <div style={{ color: t.textMuted, fontSize: ".88rem" }}>No tasks yet. That's okay — rest is valid.</div>
            )}
          </div>

          {/* Just ONE habit */}
          <div style={{ background: t.surface2, borderRadius: 14, padding: 16, marginBottom: 12 }}>
            <div style={{ fontSize: ".72rem", fontWeight: 700, color: t.accent, textTransform: "uppercase", letterSpacing: ".06em", marginBottom: 8 }}>💚 One Self-Care</div>
            {oneHabit ? (
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ fontSize: "1.4rem" }}>{oneHabit.icon}</span>
                <div>
                  <div style={{ fontWeight: 600 }}>{oneHabit.label}</div>
                  <div style={{ fontSize: ".78rem", color: t.textMuted }}>Just this one thing.</div>
                </div>
                <button className="btn btn-sm" style={{ marginLeft: "auto" }}
                  onClick={() => { updateDay(`habitsDone.${oneHabit.id}`, true); triggerConfetti(); }}>
                  Done ✓
                </button>
              </div>
            ) : (
              <div style={{ color: t.textMuted, fontSize: ".88rem" }}>All habits done! You're doing better than you think. 🌟</div>
            )}
          </div>

          {/* Kind word */}
          <div style={{ background: t.gradient, borderRadius: 14, padding: 16, marginBottom: 20 }}>
            <div style={{ color: "#fff", fontFamily: "Fraunces, serif", fontSize: "1rem", fontWeight: 500, lineHeight: 1.5 }}>
              "{affirmation.text}"
            </div>
          </div>

          <button className="btn" style={{ width: "100%", padding: 14 }} onClick={() => setStrugglingMode(false)}>
            I've got this 💪
          </button>
          <div style={{ textAlign: "center", marginTop: 10 }}>
            <span style={{ fontSize: ".78rem", color: t.textMuted, cursor: "pointer" }} onClick={() => setStrugglingMode(false)}>
              Close
            </span>
          </div>
        </div>
      </div>
    );
  };

  // ── GLOBAL SEARCH ──────────────────────────────────────────────────────────
  const renderGlobalSearch = () => {
    if (!globalSearch.trim()) return null;
    const q = globalSearch.toLowerCase();
    const results = [];

    // Search today's tasks
    day.mits.forEach((m, i) => { if (m.task?.toLowerCase().includes(q)) results.push({ type: "MIT", label: m.task, sub: "Today's Daily", action: () => { setTab("daily"); setShowSearch(false); } }); });
    day.todos.forEach((td) => { if (td.text?.toLowerCase().includes(q)) results.push({ type: "Task", label: td.text, sub: "Today's Task List", action: () => { setTab("daily"); setShowSearch(false); } }); });

    // Search reminders
    reminders.forEach((r) => { if (r.text?.toLowerCase().includes(q)) results.push({ type: "Reminder", label: r.text, sub: `${r.time || "No time"} · ${r.repeat}`, action: () => { setTab("reminders"); setShowSearch(false); } }); });

    // Search life board
    lifeTasks.forEach((lt) => { if (lt.name?.toLowerCase().includes(q) || lt.note?.toLowerCase().includes(q)) results.push({ type: "Life Board", label: lt.name, sub: lt.note || "", action: () => { setTab("projects"); setShowSearch(false); } }); });

    // Search grocery
    groceryCategories.forEach((cat) => { cat.items.forEach((item) => { if (item.text?.toLowerCase().includes(q)) results.push({ type: "Grocery", label: item.text, sub: cat.name, action: () => { setTab("grocery"); setShowSearch(false); } }); }); });

    // Search notes
    notes.forEach((n) => { if (n.title?.toLowerCase().includes(q) || n.body?.toLowerCase().includes(q)) results.push({ type: "Note", label: n.title, sub: n.body?.slice(0, 60) + "...", action: () => { setTab("notes"); setShowSearch(false); } }); });

    // Search history
    Object.entries(history).slice(-30).forEach(([dk, d]) => {
      if (d.mits?.some(m => m.task?.toLowerCase().includes(q)) || d.wins?.some(w => w?.toLowerCase().includes(q))) {
        results.push({ type: "History", label: d.dateLabel || dk, sub: d.mits?.find(m => m.task?.toLowerCase().includes(q))?.task || "", action: () => { setViewingDate(dk); setTab("daily"); setShowSearch(false); } });
      }
    });

    // Search life goals
    lifeGoals.forEach((g) => { if (g.goal?.toLowerCase().includes(q) || g.why?.toLowerCase().includes(q)) results.push({ type: "Goal", label: g.goal || "Untitled Goal", sub: g.area, action: () => { setTab("goals"); setShowSearch(false); } }); });

    const typeColors = { MIT: t.accent, Task: t.accent, Reminder: "#FF6B9D", "Life Board": "#FFB347", Grocery: "#34D399", Note: "#A78BFA", History: "#7C9A92", Goal: "#C4956A" };

    return (
      <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: t.surface, border: `1.5px solid ${t.border}`, borderRadius: 14, maxHeight: 360, overflowY: "auto", zIndex: 500, boxShadow: "0 8px 32px rgba(0,0,0,.15)", marginTop: 4 }}>
        {results.length === 0 ? (
          <div style={{ padding: "20px", textAlign: "center", color: t.textMuted, fontSize: ".88rem" }}>
            No results for "{globalSearch}"
          </div>
        ) : (
          results.slice(0, 12).map((r, i) => (
            <div key={i} onClick={r.action} style={{ display: "flex", gap: 10, alignItems: "center", padding: "10px 14px", cursor: "pointer", borderBottom: `1px solid ${t.border}`, transition: "background .15s" }}
              onMouseEnter={(e) => e.currentTarget.style.background = t.surface2}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
              <span style={{ padding: "2px 8px", borderRadius: 20, fontSize: ".68rem", fontWeight: 700, background: `${typeColors[r.type]}22`, color: typeColors[r.type], flexShrink: 0 }}>{r.type}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: ".88rem", fontWeight: 600, color: t.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.label}</div>
                {r.sub && <div style={{ fontSize: ".75rem", color: t.textMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.sub}</div>}
              </div>
              <span style={{ color: t.textMuted, fontSize: ".8rem" }}>→</span>
            </div>
          ))
        )}
        {results.length > 12 && <div style={{ padding: "8px 14px", fontSize: ".75rem", color: t.textMuted, textAlign: "center" }}>+{results.length - 12} more results</div>}
      </div>
    );
  };

  // ── NOTES ─────────────────────────────────────────────────────────────────
  const renderNotes = () => {
    const NOTE_COLORS = ["#7C9A92","#FF6B9D","#FFB347","#A78BFA","#34D399","#C4956A","#7B9EBC","#E8916A"];
    const filtered = notes.filter(n => !noteSearch || n.title?.toLowerCase().includes(noteSearch.toLowerCase()) || n.body?.toLowerCase().includes(noteSearch.toLowerCase()));
    const pinned = filtered.filter(n => n.pinned);
    const unpinned = filtered.filter(n => !n.pinned);

    return (
      <div>
        <div className="section-header">📝 Notes</div>
        <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
          <input className="input" style={{ flex: 1, minWidth: 200 }} placeholder="🔍 Search notes..."
            value={noteSearch} onChange={(e) => setNoteSearch(e.target.value)} />
          <button className="btn" onClick={() => { setAddingNote(true); setEditingNote({ id: Date.now(), title: "", body: "", color: NOTE_COLORS[0], pinned: false }); }}>
            + New Note
          </button>
        </div>

        {/* Add/edit note form */}
        {addingNote && editingNote && (
          <div className="card" style={{ border: `2px solid ${editingNote.color}` }}>
            <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
              {NOTE_COLORS.map(c => (
                <div key={c} onClick={() => setEditingNote(n => ({ ...n, color: c }))}
                  style={{ width: 24, height: 24, borderRadius: "50%", background: c, cursor: "pointer", border: `3px solid ${editingNote.color === c ? t.text : "transparent"}`, flexShrink: 0 }} />
              ))}
              <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: ".78rem", color: t.textMuted, cursor: "pointer" }}>
                  <input type="checkbox" checked={editingNote.pinned} onChange={(e) => setEditingNote(n => ({ ...n, pinned: e.target.checked }))} />
                  Pin
                </label>
              </div>
            </div>
            <input className="input" style={{ marginBottom: 8, fontWeight: 700, fontSize: "1rem" }}
              placeholder="Note title..." value={editingNote.title} autoFocus
              onChange={(e) => setEditingNote(n => ({ ...n, title: e.target.value }))} />
            <textarea className="input" style={{ minHeight: 120 }}
              placeholder="Write anything here..."
              value={editingNote.body} onChange={(e) => setEditingNote(n => ({ ...n, body: e.target.value }))} />
            <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
              <button className="btn" style={{ flex: 1 }} onClick={() => {
                if (notes.find(n => n.id === editingNote.id)) {
                  setNotes(ns => ns.map(n => n.id === editingNote.id ? editingNote : n));
                } else {
                  setNotes(ns => [editingNote, ...ns]);
                }
                setAddingNote(false); setEditingNote(null);
              }}>💾 Save</button>
              <button className="btn btn-ghost" onClick={() => { setAddingNote(false); setEditingNote(null); }}>Cancel</button>
            </div>
          </div>
        )}

        {/* Pinned notes */}
        {pinned.length > 0 && (
          <div>
            <div className="label" style={{ marginBottom: 8 }}>📌 Pinned</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12, marginBottom: 16 }}>
              {pinned.map(n => (
                <div key={n.id} style={{ background: `${n.color}18`, border: `1.5px solid ${n.color}44`, borderTop: `3px solid ${n.color}`, borderRadius: 14, padding: 14, cursor: "pointer", position: "relative" }}
                  onClick={() => { setEditingNote({ ...n }); setAddingNote(true); }}>
                  <div style={{ fontWeight: 700, marginBottom: 6, color: t.text }}>{n.title || "Untitled"}</div>
                  <div style={{ fontSize: ".82rem", color: t.textMuted, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{n.body?.slice(0, 120)}{n.body?.length > 120 ? "..." : ""}</div>
                  <button onClick={(e) => { e.stopPropagation(); setNotes(ns => ns.filter(x => x.id !== n.id)); }}
                    style={{ position: "absolute", top: 8, right: 8, background: "none", border: "none", cursor: "pointer", color: t.textMuted, opacity: .5, fontSize: ".8rem" }}>✕</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Regular notes */}
        {unpinned.length > 0 && (
          <div>
            {pinned.length > 0 && <div className="label" style={{ marginBottom: 8 }}>All Notes</div>}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
              {unpinned.map(n => (
                <div key={n.id} style={{ background: t.surface, border: `1.5px solid ${t.border}`, borderTop: `3px solid ${n.color}`, borderRadius: 14, padding: 14, cursor: "pointer", position: "relative" }}
                  onClick={() => { setEditingNote({ ...n }); setAddingNote(true); }}>
                  <div style={{ fontWeight: 700, marginBottom: 6, color: t.text }}>{n.title || "Untitled"}</div>
                  <div style={{ fontSize: ".82rem", color: t.textMuted, lineHeight: 1.5 }}>{n.body?.slice(0, 100)}{n.body?.length > 100 ? "..." : ""}</div>
                  <button onClick={(e) => { e.stopPropagation(); setNotes(ns => ns.filter(x => x.id !== n.id)); }}
                    style={{ position: "absolute", top: 8, right: 8, background: "none", border: "none", cursor: "pointer", color: t.textMuted, opacity: .5, fontSize: ".8rem" }}>✕</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {filtered.length === 0 && !addingNote && (
          <div style={{ textAlign: "center", color: t.textMuted, padding: 40 }}>
            <div style={{ fontSize: "2.5rem", marginBottom: 12 }}>📝</div>
            <div style={{ fontWeight: 600 }}>No notes yet</div>
            <div style={{ fontSize: ".82rem", marginTop: 6 }}>Hit "+ New Note" to capture anything that doesn't fit elsewhere.</div>
          </div>
        )}
      </div>
    );
  };

  // ── RECURRING TASKS ────────────────────────────────────────────────────────
  const renderRecurring = () => {
    const DAYS_OF_WEEK = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
    const todayName = new Date().toLocaleDateString("en-US", { weekday: "long" });
    const todayDate = new Date().getDate().toString();

    const isDueToday = (task) => {
      if (task.freq === "Daily") return true;
      if (task.freq === "Weekly") return task.day === todayName;
      if (task.freq === "Monthly") return task.day === todayDate;
      return false;
    };

    const dueToday = recurringTasks.filter(isDueToday);
    const markDone = (id) => {
      setRecurringTasks(prev => prev.map(t2 => t2.id === id ? { ...t2, lastDone: todayKey() } : t2));
      triggerConfetti();
    };

    return (
      <div>
        <div className="section-header">🔄 Recurring Tasks</div>
        <div style={{ fontSize: ".82rem", color: t.textMuted, marginBottom: 16 }}>
          Tasks that repeat on a schedule. Set them once, see them automatically on the right day.
        </div>

        {/* Due today */}
        {dueToday.length > 0 && (
          <div className="card" style={{ border: `2px solid ${t.accent}` }}>
            <div className="card-title">📅 Due Today — {todayName}</div>
            {dueToday.map(task => {
              const doneTodayAlready = task.lastDone === todayKey();
              return (
                <div key={task.id} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10, opacity: doneTodayAlready ? .55 : 1 }}>
                  <div className={`check-box${doneTodayAlready ? " done" : ""}`}
                    onClick={() => !doneTodayAlready && markDone(task.id)}>
                    {doneTodayAlready && <span style={{ color: "#fff", fontSize: ".8rem" }}>✓</span>}
                  </div>
                  <span style={{ fontSize: "1.2rem" }}>{task.emoji}</span>
                  <span style={{ flex: 1, fontWeight: 600, textDecoration: doneTodayAlready ? "line-through" : "none" }}>{task.name}</span>
                  <span className={`tag ${task.freq === "Daily" ? "high" : task.freq === "Weekly" ? "med" : "low"}`}>{task.freq}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* All recurring tasks */}
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <div className="card-title" style={{ marginBottom: 0 }}>All Recurring Tasks</div>
            <button className="btn btn-sm" onClick={() => setRecurringTasks(p => [...p, { id: Date.now(), name: "New task", emoji: "⭐", freq: "Weekly", day: "Monday", lastDone: null }])}>
              + Add
            </button>
          </div>
          {recurringTasks.map(task => (
            <div key={task.id} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10, background: t.surface2, borderRadius: 10, padding: "8px 12px", flexWrap: "wrap" }}>
              <input style={{ width: 28, textAlign: "center", background: "none", border: "none", outline: "none", fontSize: "1.1rem" }}
                value={task.emoji} onChange={(e) => setRecurringTasks(p => p.map(x => x.id === task.id ? { ...x, emoji: e.target.value } : x))} />
              <input style={{ flex: 1, minWidth: 100, background: "none", border: "none", outline: "none", fontWeight: 600, fontSize: ".88rem", color: t.text, fontFamily: "'DM Sans',sans-serif" }}
                value={task.name} onChange={(e) => setRecurringTasks(p => p.map(x => x.id === task.id ? { ...x, name: e.target.value } : x))} />
              <select className="input" style={{ width: 90, fontSize: ".78rem", padding: "4px 6px" }}
                value={task.freq} onChange={(e) => setRecurringTasks(p => p.map(x => x.id === task.id ? { ...x, freq: e.target.value } : x))}>
                <option>Daily</option><option>Weekly</option><option>Monthly</option>
              </select>
              {task.freq === "Weekly" && (
                <select className="input" style={{ width: 110, fontSize: ".78rem", padding: "4px 6px" }}
                  value={task.day} onChange={(e) => setRecurringTasks(p => p.map(x => x.id === task.id ? { ...x, day: e.target.value } : x))}>
                  {DAYS_OF_WEEK.map(d => <option key={d}>{d}</option>)}
                </select>
              )}
              {task.freq === "Monthly" && (
                <select className="input" style={{ width: 70, fontSize: ".78rem", padding: "4px 6px" }}
                  value={task.day} onChange={(e) => setRecurringTasks(p => p.map(x => x.id === task.id ? { ...x, day: e.target.value } : x))}>
                  {Array.from({ length: 31 }, (_, i) => String(i + 1)).map(d => <option key={d}>{d}</option>)}
                </select>
              )}
              {task.lastDone && <span style={{ fontSize: ".72rem", color: t.textMuted }}>Last: {task.lastDone}</span>}
              <button onClick={() => setRecurringTasks(p => p.filter(x => x.id !== task.id))}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#CC4444", opacity: .5, fontSize: ".85rem" }}>🗑️</button>
            </div>
          ))}
          {recurringTasks.length === 0 && (
            <div style={{ textAlign: "center", color: t.textMuted, fontSize: ".88rem", fontStyle: "italic", padding: "12px 0" }}>
              No recurring tasks yet — hit "+ Add" to set one up.
            </div>
          )}
        </div>
      </div>
    );
  };

  // ── WEEKLY SUMMARY CARD ────────────────────────────────────────────────────
  const renderWeeklySummary = () => {
    // Get last 7 days from history
    const last7Keys = Object.keys(history).sort().slice(-7);
    const last7 = last7Keys.map(k => history[k]);
    const totalMits = last7.reduce((s, d) => s + (d.mits?.filter(m => m.done).length || 0), 0);
    const totalHabitsW = last7.reduce((s, d) => s + (Object.values(d.habitsDone || {}).filter(Boolean).length), 0);
    const avgEnergyW = last7.length > 0 ? (last7.reduce((s, d) => s + (d.energy || 0), 0) / last7.length).toFixed(1) : 0;
    const allWins = last7.flatMap(d => (d.wins || []).filter(w => w));
    const topFocusWord = last7.map(d => d.focusWord).filter(Boolean)[0] || "";

    return (
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", zIndex: 1500, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, overflowY: "auto" }}>
        <div style={{ background: t.surface, borderRadius: 24, padding: "28px 24px", maxWidth: 480, width: "100%", boxShadow: "0 24px 64px rgba(0,0,0,.3)" }}>

          {/* Header */}
          <div style={{ background: t.gradient, borderRadius: 16, padding: "20px 20px 16px", marginBottom: 20, textAlign: "center" }}>
            <div style={{ color: "#fff", opacity: .85, fontSize: ".78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: ".1em", marginBottom: 4 }}>FocusFlow Weekly Summary</div>
            <div style={{ color: "#fff", fontFamily: "Fraunces, serif", fontSize: "1.5rem", fontWeight: 700, marginBottom: 4 }}>
              {new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </div>
            {topFocusWord && <div style={{ color: "rgba(255,255,255,.85)", fontSize: ".9rem", fontStyle: "italic" }}>Focus word: "{topFocusWord}"</div>}
          </div>

          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 16 }}>
            {[
              { num: totalMits, label: "Tasks Done", icon: "✅" },
              { num: totalHabitsW, label: "Habits Done", icon: "🔁" },
              { num: `${avgEnergyW}/5`, label: "Avg Energy", icon: "⚡" },
            ].map((s, i) => (
              <div key={i} style={{ background: t.surface2, borderRadius: 12, padding: "12px 8px", textAlign: "center" }}>
                <div style={{ fontSize: "1.2rem", marginBottom: 4 }}>{s.icon}</div>
                <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.4rem", fontWeight: 700, background: t.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{s.num}</div>
                <div style={{ fontSize: ".72rem", color: t.textMuted }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Streak */}
          <div style={{ background: t.surface2, borderRadius: 12, padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: "1.6rem" }}>🔥</span>
            <div>
              <div style={{ fontWeight: 700 }}>{streak} day streak</div>
              <div style={{ fontSize: ".78rem", color: t.textMuted }}>Keep showing up — that's everything.</div>
            </div>
          </div>

          {/* Weekly wins */}
          {allWins.length > 0 && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontWeight: 700, fontSize: ".85rem", marginBottom: 10, display: "flex", alignItems: "center", gap: 6 }}>
                🌟 Wins This Week
              </div>
              {allWins.slice(0, 5).map((w, i) => (
                <div key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
                  <span style={{ color: t.accent, fontWeight: 700, flexShrink: 0 }}>✦</span>
                  <span style={{ fontSize: ".85rem", color: t.text }}>{w}</span>
                </div>
              ))}
            </div>
          )}

          {/* Day-by-day energy */}
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontWeight: 700, fontSize: ".85rem", marginBottom: 10 }}>📊 Energy by Day</div>
            <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 60 }}>
              {last7.map((d, i) => {
                const h = ((d.energy || 0) / 5) * 100;
                const dayName = last7Keys[i] ? new Date(last7Keys[i] + "T12:00:00").toLocaleDateString("en-US", { weekday: "short" }) : "";
                return (
                  <div key={i} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{ height: 48, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
                      <div style={{ width: "70%", background: t.gradient, borderRadius: "4px 4px 0 0", height: `${h}%`, minHeight: h > 0 ? 4 : 0 }} />
                    </div>
                    <div style={{ fontSize: ".65rem", color: t.textMuted, marginTop: 3 }}>{dayName}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Affirmation */}
          <div style={{ background: t.gradient, borderRadius: 12, padding: "12px 16px", marginBottom: 20, textAlign: "center" }}>
            <div style={{ color: "#fff", fontFamily: "Fraunces, serif", fontSize: ".95rem", fontStyle: "italic", lineHeight: 1.5 }}>
              "{AFFIRMATIONS[affirmationIdx].text}"
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn" style={{ flex: 1 }} onClick={() => {
              // Print/screenshot prompt
              window.print();
            }}>🖨️ Print / Save</button>
            <button className="btn btn-ghost" onClick={() => setShowWeeklySummary(false)}>Close</button>
          </div>
        </div>
      </div>
    );
  };

  // ── DERIVED TABS from user config ─────────────────────────────────────────
  // Only show badge for days added since the user last visited the History tab
  const unseenDays = pastDays.filter((dk) => !lastHistoryView || dk > lastHistoryView).length;

  const TABS = tabConfig
    .filter((tc) => tc.visible)
    .map((tc) => ({
      ...tc,
      badge: tc.id === "history" ? unseenDays : undefined,
    }));

  // Ensure current tab is still visible; fall back to dashboard
  const activeTab = TABS.find((tb) => tb.id === tab) ? tab : "dashboard";

  // Tab config helpers
  const visibleCount = tabConfig.filter((tc) => tc.visible).length;

  const toggleTabVisible = (id) => {
    if (visibleCount <= 1 && tabConfig.find((tc) => tc.id === id)?.visible) return; // keep at least 1
    setTabConfig((prev) => prev.map((tc) => tc.id === id ? { ...tc, visible: !tc.visible } : tc));
  };

  const renameTab = (id, label) =>
    setTabConfig((prev) => prev.map((tc) => tc.id === id ? { ...tc, label } : tc));

  const moveTab = (id, dir) => {
    setTabConfig((prev) => {
      const idx = prev.findIndex((tc) => tc.id === id);
      const next = [...prev];
      const swapIdx = idx + dir;
      if (swapIdx < 0 || swapIdx >= next.length) return prev;
      [next[idx], next[swapIdx]] = [next[swapIdx], next[idx]];
      return next;
    });
  };

  const resetTabConfig = () => setTabConfig([
    { id: "dashboard",  label: "🏠 Dashboard",       visible: true },
    { id: "daily",      label: "📅 Daily",            visible: true },
    { id: "history",    label: "📚 History",          visible: true },
    { id: "calendar",   label: "🗓️ Calendar",         visible: true },
    { id: "timer",      label: "⏱️ Focus Timer",      visible: true },
    { id: "reminders",  label: "🔔 Reminders",        visible: true },
    { id: "recurring",  label: "🔄 Recurring",        visible: true },
    { id: "grocery",    label: "🛒 Grocery",          visible: true },
    { id: "activity",   label: "🏃 Activity",         visible: true },
    { id: "recs",       label: "💡 Recommendations",  visible: true },
    { id: "weekly",     label: "📆 Weekly",           visible: true },
    { id: "habits",     label: "🔁 Habits",           visible: true },
    { id: "dopamine",   label: "⚡ Dopamine",          visible: true },
    { id: "projects",   label: "📋 Life Board",       visible: true },
    { id: "notes",      label: "📝 Notes",            visible: true },
    { id: "braindump",  label: "🧠 Brain Dump",       visible: true },
    { id: "finances",   label: "💰 Finances",         visible: true },
    { id: "goals",      label: "🌟 Life Goals",       visible: true },
  ]);

  return (
    <>
      <style>{css}</style>

      {!onboardingDone && renderOnboarding()}
      {strugglingMode && renderStrugglingMode()}
      {showWeeklySummary && renderWeeklySummary()}

      {/* ── MILESTONE CELEBRATION ── */}
      {milestone && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.6)", zIndex: 2500, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
          onClick={() => setMilestone(null)}>
          <div style={{ background: t.surface, borderRadius: 24, padding: "36px 28px", maxWidth: 420, width: "100%", textAlign: "center", boxShadow: "0 24px 64px rgba(0,0,0,.3)", animation: "slideDown .4s ease" }}
            onClick={(e) => e.stopPropagation()}>
            <div style={{ fontSize: "4rem", marginBottom: 12, animation: "bounce 0.6s ease infinite alternate" }}>{milestone.emoji}</div>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.6rem", fontWeight: 700, marginBottom: 10, background: t.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              {milestone.title}
            </div>
            <div style={{ fontSize: ".95rem", color: t.textMuted, lineHeight: 1.6, marginBottom: 24 }}>
              {milestone.message}
            </div>
            <button className="btn" style={{ width: "100%", padding: 14, fontSize: "1rem" }}
              onClick={() => { setMilestone(null); triggerConfetti(); }}>
              🎉 Thank you!
            </button>
          </div>
        </div>
      )}

      {confetti && (
        <div className="confetti-wrap">
          {confettiPieces.map((p, i) => (
            <div key={i} className="confetti-p" style={{ left: p.left, animationDelay: p.delay, background: p.color }} />
          ))}
        </div>
      )}

      {newDayBanner && (
        <div className="new-day-banner">🌅 Fresh new day! Yesterday is saved in History. You've got this!</div>
      )}

      <div className="planner">
        {/* ── HEADER ── */}
        <div className="header">
          <div>
            <div className="logo">Focus<span>Flow</span> ✦</div>
            <div style={{ fontSize: ".78rem", color: t.textMuted, marginTop: 2 }}>ADHD Life Planner — Built for Your Brain</div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
            <div style={{ fontSize: ".75rem", color: t.textMuted, fontWeight: 600 }}>THEME</div>
            <div className="theme-btns">
              {Object.entries(THEMES).map(([key, th]) => (
                <div key={key} className={`theme-btn${themeKey === key ? " active" : ""}`}
                  style={{ background: th.gradient }} onClick={() => setThemeKey(key)} title={th.name} />
              ))}
            </div>
            <div style={{ fontSize: ".78rem", color: t.textMuted }}>🔥 {streak} day streak</div>
            <div style={{ fontSize: ".78rem", color: t.textMuted, background: t.surface2, padding: "4px 10px", borderRadius: 20 }}>
              {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </div>
            {/* Customize tabs button */}
            <button
              onClick={() => setShowTabSettings((v) => !v)}
              title="Customize tabs"
              style={{ background: showTabSettings ? t.accent : t.surface2, border: `1.5px solid ${showTabSettings ? t.accent : t.border}`, borderRadius: 10, padding: "5px 12px", fontSize: ".78rem", fontWeight: 600, color: showTabSettings ? "#fff" : t.textMuted, cursor: "pointer", fontFamily: "'DM Sans',sans-serif', display: 'flex", alignItems: "center", gap: 5 }}>
              ⚙️ Tabs
            </button>
            <button onClick={() => setBodyDoubleText(bodyDoubleText === "__hidden" ? "" : "__hidden")}
              title="Body double"
              style={{ background: t.surface2, border: `1.5px solid ${t.border}`, borderRadius: 10, padding: "5px 10px", fontSize: ".82rem", cursor: "pointer" }}>
              👥
            </button>
            <button onClick={() => setShowWeeklySummary(true)}
              title="Weekly summary"
              style={{ background: t.surface2, border: `1.5px solid ${t.border}`, borderRadius: 10, padding: "5px 10px", fontSize: ".82rem", cursor: "pointer" }}>
              📊
            </button>
          </div>
        </div>

        {/* ── AFFIRMATION BAR ── */}
        {AFFIRMATIONS[affirmationIdx] && (
          <div style={{ background: t.surface2, borderRadius: 12, padding: "10px 16px", marginBottom: 12, display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ fontSize: "1.1rem", flexShrink: 0 }}>✨</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: ".82rem", fontWeight: 600, color: t.text }}>{AFFIRMATIONS[affirmationIdx].text}</div>
              <div style={{ fontSize: ".72rem", color: t.textMuted, marginTop: 2 }}>{AFFIRMATIONS[affirmationIdx].tip}</div>
            </div>
            <button onClick={() => setStrugglingMode(true)}
              style={{ background: t.gradient, border: "none", borderRadius: 10, padding: "6px 12px", color: "#fff", fontSize: ".75rem", fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans',sans-serif", whiteSpace: "nowrap", flexShrink: 0 }}>
              😔 Struggling?
            </button>
          </div>
        )}

        {/* ── SEARCH BAR ── */}
        <div style={{ position: "relative", marginBottom: 8 }}>
          <input className="input"
            placeholder="🔍 Search everything — tasks, notes, reminders, goals..."
            value={globalSearch}
            onChange={(e) => { setGlobalSearch(e.target.value); setShowSearch(true); }}
            onFocus={() => setShowSearch(true)}
            onBlur={() => setTimeout(() => setShowSearch(false), 200)}
            style={{ paddingRight: globalSearch ? 36 : 12 }} />
          {globalSearch && (
            <button onClick={() => { setGlobalSearch(""); setShowSearch(false); }}
              style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: t.textMuted, fontSize: "1rem" }}>✕</button>
          )}
          {showSearch && globalSearch && renderGlobalSearch()}
        </div>

        {/* ── BODY DOUBLE ── */}
        {bodyDoubleText !== "__hidden" && (
          <div style={{ background: t.tag, borderRadius: 10, padding: "8px 14px", marginBottom: 8, display: "flex", gap: 8, alignItems: "center", border: `1px solid ${t.accent}44` }}>
            <span style={{ fontSize: "1rem", flexShrink: 0 }}>👥</span>
            <input style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: ".82rem", fontWeight: 500, color: t.text, fontFamily: "'DM Sans',sans-serif" }}
              placeholder="Body double: I'm currently working on..."
              value={bodyDoubleText}
              onChange={(e) => setBodyDoubleText(e.target.value)} />
            <button onClick={() => setBodyDoubleText("__hidden")}
              style={{ background: "none", border: "none", cursor: "pointer", color: t.textMuted, fontSize: ".8rem", opacity: .5 }}>✕</button>
          </div>
        )}
        {showTabSettings && (
          <div className="card" style={{ marginBottom: 16, border: `2px solid ${t.accent}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
              <div>
                <div style={{ fontFamily: "Fraunces, serif", fontSize: "1rem", fontWeight: 600 }}>⚙️ Customize Your Tabs</div>
                <div style={{ fontSize: ".78rem", color: t.textMuted, marginTop: 2 }}>
                  Toggle visibility, rename, or reorder. Changes save instantly.
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button className="btn btn-ghost btn-sm" onClick={resetTabConfig}>↺ Reset</button>
                <button className="btn btn-sm" onClick={() => setShowTabSettings(false)}>✓ Done</button>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 8 }}>
              {tabConfig.map((tc, idx) => (
                <div key={tc.id} style={{
                  display: "flex", gap: 8, alignItems: "center",
                  background: tc.visible ? t.surface2 : `${t.border}55`,
                  borderRadius: 10, padding: "8px 10px",
                  border: `1.5px solid ${tc.visible ? t.border : t.border}`,
                  opacity: tc.visible ? 1 : .5,
                  transition: "all .2s",
                }}>
                  {/* Visible toggle */}
                  <div
                    onClick={() => toggleTabVisible(tc.id)}
                    style={{
                      width: 36, height: 20, borderRadius: 10, flexShrink: 0, cursor: "pointer",
                      background: tc.visible ? t.accent : t.border,
                      position: "relative", transition: "background .2s",
                    }}>
                    <div style={{
                      width: 14, height: 14, borderRadius: "50%", background: "#fff",
                      position: "absolute", top: 3,
                      left: tc.visible ? 19 : 3,
                      transition: "left .2s",
                      boxShadow: "0 1px 3px rgba(0,0,0,.2)",
                    }} />
                  </div>

                  {/* Editable label */}
                  <input
                    style={{ flex: 1, background: "none", border: "none", outline: "none", fontSize: ".85rem", fontWeight: 500, color: tc.visible ? t.text : t.textMuted, fontFamily: "'DM Sans',sans-serif", minWidth: 0 }}
                    value={tc.label}
                    onChange={(e) => renameTab(tc.id, e.target.value)} />

                  {/* Reorder arrows */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 2, flexShrink: 0 }}>
                    <button
                      onClick={() => moveTab(tc.id, -1)}
                      disabled={idx === 0}
                      style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 4, width: 20, height: 18, cursor: idx === 0 ? "not-allowed" : "pointer", color: idx === 0 ? t.border : t.textMuted, fontSize: ".65rem", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>▲</button>
                    <button
                      onClick={() => moveTab(tc.id, 1)}
                      disabled={idx === tabConfig.length - 1}
                      style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 4, width: 20, height: 18, cursor: idx === tabConfig.length - 1 ? "not-allowed" : "pointer", color: idx === tabConfig.length - 1 ? t.border : t.textMuted, fontSize: ".65rem", display: "flex", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>▼</button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 12, fontSize: ".75rem", color: t.textMuted }}>
              {visibleCount} of {tabConfig.length} tabs visible · Click the toggle to show/hide · Click the label to rename · Use ▲▼ to reorder
            </div>
          </div>
        )}

        {/* ── NAV ── */}
        <div className="nav-wrap">
          <div className="nav-arrow" onClick={() => scrollNav(-1)} title="Scroll left">◀</div>
          <div className="nav" ref={navRef}>
            {TABS.map((tb) => (
              <button key={tb.id} className={`nav-btn${activeTab === tb.id ? " active" : ""}`}
                onClick={() => {
                  setTab(tb.id);
                  if (tb.id !== "daily") setViewingDate(null);
                  if (tb.id === "history") setLastHistoryView(today);
                  setShowTabSettings(false);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}>
                {tb.label}
                {tb.badge > 0 && (
                  <span style={{ marginLeft: 6, background: activeTab === tb.id ? "rgba(255,255,255,.3)" : t.accent, color: "#fff", borderRadius: 10, padding: "1px 7px", fontSize: ".7rem" }}>
                    {tb.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="nav-arrow" onClick={() => scrollNav(1)} title="Scroll right">▶</div>
        </div>

        {/* ── TAB CONTENT ── */}
        {activeTab === "dashboard" && renderDashboard()}
        {activeTab === "daily" && renderDaily()}
        {activeTab === "history" && renderHistory()}
        {activeTab === "calendar" && renderCalendar()}
        {activeTab === "reminders" && renderReminders()}
        {activeTab === "grocery" && renderGrocery()}
        {activeTab === "activity" && renderActivity()}
        {activeTab === "recs" && renderRecommendations()}
        {activeTab === "weekly" && renderWeekly()}
        {activeTab === "habits" && renderHabits()}
        {activeTab === "dopamine" && renderDopamine()}
        {activeTab === "projects" && renderProjects()}
        {activeTab === "braindump" && renderBrainDump()}
        {activeTab === "finances" && renderFinances()}
        {activeTab === "goals" && renderGoals()}
        {activeTab === "timer" && renderFocusTimer()}
        {activeTab === "notes" && renderNotes()}
        {activeTab === "recurring" && renderRecurring()}
      </div>
    </>
  );
}
