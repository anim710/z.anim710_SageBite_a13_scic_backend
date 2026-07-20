import "dotenv/config";
import bcrypt from "bcryptjs";
import { connectDb } from "../db/connect.js";
import { User } from "../models/User.js";
import { Recipe } from "../models/Recipe.js";
import { Favorite } from "../models/Favorite.js";

const DEMO_EMAIL = "demo@sagebite.com";
const DEMO_PASSWORD = "Demo1234!";

const recipesSeed = [
  {
    title: "Herb-Roasted Lemon Chicken",
    description: "Crisp-skinned chicken with bright lemon, garlic, and garden herbs.",
    fullDescription:
      "A weeknight classic elevated with fresh thyme and rosemary. Roast until the skin crackles and the juices run clear. Perfect alongside roasted potatoes or a simple green salad.",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=900&q=80",
    cuisine: "Mediterranean",
    difficulty: "easy" as const,
    timeMinutes: 55,
    rating: 4.8,
    calories: 420,
    servings: 4,
    ingredients: [
      "1 whole chicken (1.5 kg)",
      "2 lemons",
      "6 garlic cloves",
      "3 tbsp olive oil",
      "Fresh thyme and rosemary",
      "Salt and black pepper",
    ],
    instructions: [
      "Preheat oven to 220°C (425°F).",
      "Pat chicken dry; rub with oil, salt, pepper, and minced garlic.",
      "Stuff cavity with lemon halves and herbs.",
      "Roast 50–60 minutes until juices run clear; rest 10 minutes before carving.",
    ],
    tags: ["chicken", "roast", "gluten-free"],
    reviews: [
      { author: "Maya", rating: 5, comment: "Restaurant quality at home." },
      { author: "Jon", rating: 4, comment: "Crispy skin every time." },
    ],
  },
  {
    title: "Miso Ginger Salmon Bowls",
    description: "Glazed salmon over rice with sesame greens and a quick pickle.",
    fullDescription:
      "Umami-rich miso glaze caramelizes on the salmon while jasmine rice soaks up every drop. Finished with sesame spinach and quick-pickled cucumber.",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=900&q=80",
    cuisine: "Japanese",
    difficulty: "medium" as const,
    timeMinutes: 35,
    rating: 4.9,
    calories: 510,
    servings: 2,
    ingredients: [
      "2 salmon fillets",
      "2 tbsp white miso",
      "1 tbsp honey",
      "1 tbsp grated ginger",
      "2 cups cooked jasmine rice",
      "Spinach, cucumber, sesame seeds",
    ],
    instructions: [
      "Whisk miso, honey, ginger, and a splash of soy.",
      "Brush salmon; broil or pan-sear 6–8 minutes.",
      "Serve over rice with wilted spinach and pickled cucumber.",
    ],
    tags: ["seafood", "bowl", "high-protein"],
    reviews: [{ author: "Aya", rating: 5, comment: "Weeknight favorite." }],
  },
  {
    title: "Smoky Chickpea Shakshuka",
    description: "Eggs poached in a spiced tomato and chickpea sauce.",
    fullDescription:
      "North African–inspired skillet breakfast (or dinner). Smoked paprika and cumin deepen the tomato base; chickpeas make it hearty enough for lunch.",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=900&q=80",
    cuisine: "Middle Eastern",
    difficulty: "easy" as const,
    timeMinutes: 30,
    rating: 4.7,
    calories: 380,
    servings: 3,
    ingredients: [
      "1 can chickpeas",
      "1 can crushed tomatoes",
      "1 onion, 1 red pepper",
      "4 eggs",
      "Smoked paprika, cumin, garlic",
      "Parsley and crusty bread",
    ],
    instructions: [
      "Sauté onion and pepper; add spices and garlic.",
      "Stir in tomatoes and chickpeas; simmer 10 minutes.",
      "Nestle eggs; cover until whites set. Finish with parsley.",
    ],
    tags: ["vegetarian", "one-pan", "brunch"],
    reviews: [{ author: "Leila", rating: 5, comment: "Perfect with warm pita." }],
  },
  {
    title: "Creamy Tuscan White Bean Soup",
    description: "Silky white beans, kale, and rosemary in a cozy broth.",
    fullDescription:
      "Blended cannellini beans create creaminess without dairy. Finished with lemon zest and peppery olive oil for brightness.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&q=80",
    cuisine: "Italian",
    difficulty: "easy" as const,
    timeMinutes: 40,
    rating: 4.6,
    calories: 320,
    servings: 4,
    ingredients: [
      "2 cans cannellini beans",
      "4 cups vegetable stock",
      "2 cups chopped kale",
      "Onion, carrot, celery",
      "Rosemary, garlic, lemon",
    ],
    instructions: [
      "Sweat aromatics; add beans, stock, and rosemary.",
      "Simmer 20 minutes; blend half for creaminess.",
      "Stir in kale until wilted; finish with lemon.",
    ],
    tags: ["soup", "vegetarian", "meal-prep"],
    reviews: [{ author: "Marco", rating: 4, comment: "Better the next day." }],
  },
  {
    title: "Thai Basil Beef Stir-Fry",
    description: "Fast high-heat stir-fry with holy basil, chili, and fish sauce.",
    fullDescription:
      "Pad krapow–inspired wok dish ready in under 20 minutes. Serve over jasmine rice with a fried egg if you like.",
    image: "https://images.unsplash.com/photo-1604908177453-746295401915?w=900&q=80",
    cuisine: "Thai",
    difficulty: "medium" as const,
    timeMinutes: 20,
    rating: 4.8,
    calories: 460,
    servings: 2,
    ingredients: [
      "400g ground beef or sliced steak",
      "Thai basil",
      "Bird's eye chilies",
      "Fish sauce, soy, palm sugar",
      "Garlic and shallot",
    ],
    instructions: [
      "Stir-fry garlic, shallot, and chili in hot oil.",
      "Add beef until browned; season with fish sauce and sugar.",
      "Toss in basil off heat; serve immediately.",
    ],
    tags: ["stir-fry", "spicy", "quick"],
    reviews: [{ author: "Ploy", rating: 5, comment: "Tastes like Bangkok street food." }],
  },
  {
    title: "Roasted Cauliflower Tacos",
    description: "Charred cauliflower with chipotle crema and pickled onion.",
    fullDescription:
      "Smoky spices, crunchy slaw, and a cool crema make these vegetarian tacos a crowd-pleaser on taco Tuesday.",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=900&q=80",
    cuisine: "Mexican",
    difficulty: "easy" as const,
    timeMinutes: 35,
    rating: 4.5,
    calories: 390,
    servings: 4,
    ingredients: [
      "1 large cauliflower",
      "Corn tortillas",
      "Chipotle crema",
      "Red cabbage slaw",
      "Pickled red onions, cilantro, lime",
    ],
    instructions: [
      "Toss cauliflower with oil and spices; roast at 220°C until charred.",
      "Warm tortillas; assemble with crema, slaw, and onion.",
      "Finish with cilantro and lime.",
    ],
    tags: ["vegetarian", "tacos", "weeknight"],
    reviews: [{ author: "Diego", rating: 5, comment: "Even the meat-eaters asked for seconds." }],
  },
  {
    title: "French Onion Farro Bowl",
    description: "Caramelized onions, farro, and melted Gruyère in a cozy bowl.",
    fullDescription:
      "All the comfort of French onion soup, rebuilt as a grain bowl with chewy farro and a broiled cheese top.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=80",
    cuisine: "French",
    difficulty: "medium" as const,
    timeMinutes: 50,
    rating: 4.6,
    calories: 480,
    servings: 3,
    ingredients: [
      "1 cup farro",
      "3 large onions",
      "Thyme, bay leaf",
      "Beef or mushroom stock",
      "Gruyère cheese",
    ],
    instructions: [
      "Slowly caramelize onions 25–30 minutes.",
      "Cook farro in stock with thyme.",
      "Combine, top with Gruyère, broil until bubbling.",
    ],
    tags: ["grain-bowl", "comfort"],
    reviews: [{ author: "Claire", rating: 4, comment: "Worth the onion time." }],
  },
  {
    title: "Mango Coconut Chia Pudding",
    description: "Creamy overnight pudding with ripe mango and toasted coconut.",
    fullDescription:
      "Make-ahead breakfast that feels like dessert. Coconut milk and chia set overnight; top with mango in the morning.",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=900&q=80",
    cuisine: "Fusion",
    difficulty: "easy" as const,
    timeMinutes: 10,
    rating: 4.4,
    calories: 280,
    servings: 2,
    ingredients: [
      "3 tbsp chia seeds",
      "1 cup coconut milk",
      "1 tbsp maple syrup",
      "1 ripe mango",
      "Toasted coconut flakes",
    ],
    instructions: [
      "Stir chia, coconut milk, and maple; chill overnight.",
      "Layer with diced mango and coconut before serving.",
    ],
    tags: ["breakfast", "vegan", "meal-prep"],
    reviews: [{ author: "Nina", rating: 5, comment: "My go-to busy morning breakfast." }],
  },
  {
    title: "Harissa Roast Vegetable Couscous",
    description: "Spiced roasted veg tossed with fluffy couscous and herbs.",
    fullDescription:
      "Harissa brings heat and depth to seasonal vegetables. Lemon yogurt cools each bite.",
    image: "https://images.unsplash.com/photo-1511690650812-57fc93829548?w=900&q=80",
    cuisine: "North African",
    difficulty: "easy" as const,
    timeMinutes: 40,
    rating: 4.5,
    calories: 410,
    servings: 4,
    ingredients: [
      "Couscous",
      "Zucchini, peppers, eggplant",
      "Harissa paste",
      "Chickpeas",
      "Lemon yogurt, mint",
    ],
    instructions: [
      "Roast vegetables coated in harissa oil.",
      "Steam couscous; fluff with olive oil.",
      "Toss with veg and chickpeas; dollop yogurt.",
    ],
    tags: ["vegetarian", "meal-prep"],
    reviews: [{ author: "Samir", rating: 4, comment: "Adjust harissa to taste." }],
  },
  {
    title: "Sesame Soba Noodle Salad",
    description: "Chilled buckwheat noodles with crunchy veg and tangy sesame dressing.",
    fullDescription:
      "Ideal packed lunch. Nutty soba, crisp cucumber and edamame, toasted sesame dressing.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=900&q=80",
    cuisine: "Japanese",
    difficulty: "easy" as const,
    timeMinutes: 25,
    rating: 4.3,
    calories: 360,
    servings: 3,
    ingredients: [
      "Soba noodles",
      "Edamame, cucumber, scallion",
      "Sesame oil, rice vinegar, soy",
      "Toasted sesame seeds",
    ],
    instructions: [
      "Cook soba; rinse under cold water.",
      "Whisk dressing; toss with noodles and veg.",
      "Chill 10 minutes before serving.",
    ],
    tags: ["salad", "lunch", "make-ahead"],
    reviews: [{ author: "Ken", rating: 4, comment: "Great picnic food." }],
  },
  {
    title: "Brown Butter Apple Galette",
    description: "Rustic free-form tart with nutty brown butter and cinnamon apples.",
    fullDescription:
      "No tart pan needed. Fold pastry around spiced apples and bake until deeply golden.",
    image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a0?w=900&q=80",
    cuisine: "French",
    difficulty: "hard" as const,
    timeMinutes: 75,
    rating: 4.9,
    calories: 340,
    servings: 6,
    ingredients: [
      "Pie dough",
      "3 apples",
      "Butter, brown sugar, cinnamon",
      "Egg wash",
      "Vanilla ice cream (optional)",
    ],
    instructions: [
      "Brown butter; toss with sliced apples and sugar.",
      "Roll dough, mound filling, fold edges.",
      "Bake at 190°C until pastry is deep gold.",
    ],
    tags: ["dessert", "baking"],
    reviews: [{ author: "Helen", rating: 5, comment: "Impresses every dinner guest." }],
  },
  {
    title: "Coconut Lentil Dal",
    description: "Golden red lentils simmered with coconut milk and warm spices.",
    fullDescription:
      "Comforting, frugal, and deeply flavorful. Temper cumin seeds in oil for an aromatic finish.",
    image: "https://images.unsplash.com/photo-1546833996-07770fed9788?w=900&q=80",
    cuisine: "Indian",
    difficulty: "easy" as const,
    timeMinutes: 35,
    rating: 4.7,
    calories: 370,
    servings: 4,
    ingredients: [
      "1.5 cups red lentils",
      "1 can coconut milk",
      "Turmeric, cumin, coriander",
      "Onion, garlic, ginger, tomato",
      "Cilantro and lime",
    ],
    instructions: [
      "Sauté aromatics and spices.",
      "Add lentils, water, and coconut milk; simmer until soft.",
      "Temper cumin in oil; pour over dal; finish with lime.",
    ],
    tags: ["vegan", "comfort", "gluten-free"],
    reviews: [{ author: "Priya", rating: 5, comment: "Better than takeout." }],
  },
  {
    title: "Grilled Peach Caprese",
    description: "Summer peaches meet mozzarella, basil, and balsamic glaze.",
    fullDescription:
      "Lightly charred peaches sweeten the classic Caprese. Serve as a starter or light lunch.",
    image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=900&q=80",
    cuisine: "Italian",
    difficulty: "easy" as const,
    timeMinutes: 20,
    rating: 4.4,
    calories: 290,
    servings: 2,
    ingredients: [
      "Ripe peaches",
      "Fresh mozzarella",
      "Basil leaves",
      "Balsamic glaze",
      "Olive oil, flaky salt",
    ],
    instructions: [
      "Grill peach halves 2 minutes per side.",
      "Arrange with mozzarella and basil.",
      "Drizzle oil and balsamic; season.",
    ],
    tags: ["salad", "summer", "no-cook-finish"],
    reviews: [{ author: "Sofia", rating: 5, comment: "Peak summer on a plate." }],
  },
  {
    title: "Kimchi Fried Rice",
    description: "Spicy-tangy kimchi crisps rice with a jammy fried egg on top.",
    fullDescription:
      "Day-old rice is essential for texture. Gochujang and butter round out the heat.",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=900&q=80",
    cuisine: "Korean",
    difficulty: "easy" as const,
    timeMinutes: 20,
    rating: 4.8,
    calories: 450,
    servings: 2,
    ingredients: [
      "3 cups day-old rice",
      "1 cup chopped kimchi",
      "Gochujang, soy, butter",
      "Scallions, sesame oil",
      "Eggs",
    ],
    instructions: [
      "Sauté kimchi in butter; add rice and seasonings.",
      "Press for crisp bits; finish with sesame oil.",
      "Top each bowl with a fried egg.",
    ],
    tags: ["quick", "spicy", "leftovers"],
    reviews: [{ author: "Min", rating: 5, comment: "Faster than delivery." }],
  },
  {
    title: "Maple Mustard Pork Tenderloin",
    description: "Juicy pork with a sticky maple-Dijon glaze and roasted roots.",
    fullDescription:
      "Sheet-pan dinner with sweet heat. Rest the tenderloin before slicing for maximum juiciness.",
    image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=900&q=80",
    cuisine: "American",
    difficulty: "medium" as const,
    timeMinutes: 45,
    rating: 4.6,
    calories: 490,
    servings: 4,
    ingredients: [
      "Pork tenderloin",
      "Maple syrup, Dijon mustard",
      "Carrots and baby potatoes",
      "Garlic, thyme",
      "Olive oil, salt, pepper",
    ],
    instructions: [
      "Rub pork with maple-mustard; roast with vegetables at 200°C.",
      "Cook until pork hits 63°C internal; rest 8 minutes.",
      "Slice and serve with pan juices.",
    ],
    tags: ["sheet-pan", "dinner"],
    reviews: [{ author: "Alex", rating: 4, comment: "Kids licked the glaze." }],
  },
  {
    title: "Spinach Ricotta Stuffed Shells",
    description: "Jumbo pasta shells filled with herbed ricotta in marinara.",
    fullDescription:
      "Bake until bubbly. A make-ahead casserole that freezes well for busy weeks.",
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&q=80",
    cuisine: "Italian",
    difficulty: "medium" as const,
    timeMinutes: 60,
    rating: 4.7,
    calories: 520,
    servings: 6,
    ingredients: [
      "Jumbo pasta shells",
      "Ricotta, spinach, Parmesan",
      "Egg, nutmeg, garlic",
      "Marinara sauce",
      "Mozzarella",
    ],
    instructions: [
      "Boil shells al dente; mix filling.",
      "Stuff shells; nestle in marinara.",
      "Top with mozzarella; bake covered then uncovered.",
    ],
    tags: ["pasta", "baked", "comfort"],
    reviews: [{ author: "Rosa", rating: 5, comment: "Sunday dinner staple." }],
  },
  {
    title: "Avocado Lime Shrimp Salad",
    description: "Chilled shrimp, creamy avocado, and a zippy lime vinaigrette.",
    fullDescription:
      "Light, protein-forward salad for hot days. Toss gently so avocado stays chunky.",
    image: "https://images.unsplash.com/photo-1551248429-40975aa4de74?w=900&q=80",
    cuisine: "Mexican",
    difficulty: "easy" as const,
    timeMinutes: 25,
    rating: 4.5,
    calories: 340,
    servings: 2,
    ingredients: [
      "Cooked shrimp",
      "2 avocados",
      "Cherry tomatoes, red onion",
      "Lime, cilantro, olive oil",
      "Chili flakes",
    ],
    instructions: [
      "Whisk lime vinaigrette.",
      "Combine shrimp, tomato, onion; fold in avocado.",
      "Dress lightly; serve chilled.",
    ],
    tags: ["salad", "seafood", "low-carb"],
    reviews: [{ author: "Tom", rating: 4, comment: "Bright and filling." }],
  },
  {
    title: "Overnight Oats Trio",
    description: "Three jars: berry almond, peanut banana, and cocoa cherry.",
    fullDescription:
      "Batch breakfast for the week. Rolled oats soften overnight in milk with mix-ins you actually look forward to.",
    image: "https://images.unsplash.com/photo-1517673407483-7566cc480c30?w=900&q=80",
    cuisine: "American",
    difficulty: "easy" as const,
    timeMinutes: 15,
    rating: 4.2,
    calories: 310,
    servings: 3,
    ingredients: [
      "Rolled oats",
      "Milk or oat milk",
      "Chia seeds",
      "Berries, banana, cocoa, cherries",
      "Almond butter or peanut butter",
    ],
    instructions: [
      "Divide oats, milk, and chia into jars.",
      "Add flavor mix-ins; refrigerate overnight.",
      "Stir and top before eating.",
    ],
    tags: ["breakfast", "meal-prep", "vegetarian"],
    reviews: [{ author: "Eva", rating: 4, comment: "Saves my mornings." }],
  },
  {
    title: "Za'atar Roasted Chicken Thighs",
    description: "Crispy thighs rubbed with za'atar and lemon over charred broccoli.",
    fullDescription:
      "Middle Eastern spice blend meets sheet-pan ease. Broccoli soaks up the chicken drippings.",
    image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=900&q=80",
    cuisine: "Middle Eastern",
    difficulty: "easy" as const,
    timeMinutes: 45,
    rating: 4.8,
    calories: 470,
    servings: 4,
    ingredients: [
      "Bone-in chicken thighs",
      "Za'atar spice blend",
      "Lemon, garlic, olive oil",
      "Broccoli florets",
      "Salt and pepper",
    ],
    instructions: [
      "Rub chicken with za'atar, oil, garlic, lemon.",
      "Roast with broccoli at 210°C until chicken is crisp.",
      "Rest briefly; squeeze more lemon to serve.",
    ],
    tags: ["chicken", "sheet-pan"],
    reviews: [{ author: "Omar", rating: 5, comment: "Insanely fragrant." }],
  },
  {
    title: "Wild Mushroom Risotto",
    description: "Creamy arborio rice with thyme and a mix of wild mushrooms.",
    fullDescription:
      "Ladle stock slowly and stir for that signature silkiness. Finish with Parmesan and cold butter.",
    image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=900&q=80",
    cuisine: "Italian",
    difficulty: "hard" as const,
    timeMinutes: 50,
    rating: 4.9,
    calories: 530,
    servings: 4,
    ingredients: [
      "Arborio rice",
      "Mixed mushrooms",
      "Shallot, white wine",
      "Warm vegetable stock",
      "Parmesan, butter, thyme",
    ],
    instructions: [
      "Sauté mushrooms; set aside.",
      "Toast rice; deglaze with wine; add stock ladle by ladle.",
      "Fold in mushrooms, butter, and Parmesan.",
    ],
    tags: ["vegetarian", "dinner-party"],
    reviews: [{ author: "Giulia", rating: 5, comment: "Worth every stir." }],
  },
];

async function seed() {
  await connectDb();

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);
  let demo = await User.findOne({ email: DEMO_EMAIL });
  if (!demo) {
    demo = await User.create({
      name: "Demo Chef",
      email: DEMO_EMAIL,
      passwordHash,
    });
    console.log(`Created demo user ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
  } else {
    demo.passwordHash = passwordHash;
    await demo.save();
    console.log(`Updated demo user ${DEMO_EMAIL}`);
  }

  await Recipe.deleteMany({});
  await Favorite.deleteMany({});

  const docs = await Recipe.insertMany(
    recipesSeed.map((r) => ({
      ...r,
      ownerId: demo!._id,
      images: [r.image],
    }))
  );

  // Favorite a few for demo recommendations context
  await Favorite.insertMany(
    docs.slice(0, 4).map((r) => ({ userId: demo!._id, recipeId: r._id }))
  );

  console.log(`Seeded ${docs.length} recipes`);
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
