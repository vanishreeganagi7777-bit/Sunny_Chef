/**
 * SunnySide AI - Breakfast Recipe Database & Ingredient Taxonomy
 */

const BREAKFAST_CATEGORIES = [
  { id: 'all', label: 'All Recipes', icon: '✨' },
  { id: 'quick', label: 'Under 10 Mins', icon: '⚡' },
  { id: 'protein', label: 'High Protein', icon: '🍳' },
  { id: 'sweet', label: 'Sweet & Bakery', icon: '🥞' },
  { id: 'savory', label: 'Savory & Toast', icon: '🥑' },
  { id: 'smoothie', label: 'Smoothies & Bowls', icon: '🍓' },
  { id: 'vegan', label: 'Plant Based', icon: '🌱' },
  { id: 'warm', label: 'Cozy & Baked', icon: '🥣' }
];

const INGREDIENT_PANTRY_CATEGORIES = {
  staples: {
    name: 'Pantry Staples',
    icon: '🌾',
    items: ['Rolled Oats', 'Flour', 'Bread', 'Tortillas', 'Chia Seeds', 'Granola', 'Pancake Mix', 'Bagels', 'Quinoa']
  },
  dairy_eggs: {
    name: 'Dairy & Eggs',
    icon: '🥚',
    items: ['Eggs', 'Egg Whites', 'Greek Yogurt', 'Milk', 'Almond Milk', 'Oat Milk', 'Cheddar Cheese', 'Feta Cheese', 'Butter', 'Cottage Cheese', 'Cream Cheese', 'Parmesan']
  },
  fruits: {
    name: 'Fruits & Berries',
    icon: '🫐',
    items: ['Banana', 'Blueberries', 'Strawberries', 'Apple', 'Avocado', 'Lemon', 'Raspberries', 'Mango', 'Peaches']
  },
  veggies: {
    name: 'Vegetables & Greens',
    icon: '🥬',
    items: ['Spinach', 'Tomatoes', 'Bell Pepper', 'Mushrooms', 'Onion', 'Garlic', 'Kale', 'Potatoes', 'Green Onions']
  },
  proteins: {
    name: 'Meats & Proteins',
    icon: '🥓',
    items: ['Bacon', 'Sausage', 'Smoked Salmon', 'Tofu', 'Turkey Bacon', 'Ham', 'Protein Powder']
  },
  sweeteners_nuts: {
    name: 'Nuts, Seeds & Flavors',
    icon: '🍯',
    items: ['Honey', 'Maple Syrup', 'Peanut Butter', 'Almond Butter', 'Cinnamon', 'Vanilla Extract', 'Walnuts', 'Almonds', 'Chocolate Chips', 'Cocoa Powder']
  }
};

const BREAKFAST_RECIPES_DATABASE = [
  {
    id: 'fluffy-cottage-cheese-pancakes',
    title: 'Cloud-Fluffy High-Protein Pancakes',
    subtitle: 'Golden, tender, and naturally packed with 28g protein per serving',
    category: 'protein',
    prepTime: 5,
    cookTime: 8,
    servings: 2,
    difficulty: 'Easy',
    calories: 340,
    protein: '28g',
    carbs: '32g',
    fat: '9g',
    dietary: ['High Protein', 'Vegetarian'],
    tags: ['sweet', 'protein', 'quick'],
    matchIngredients: ['eggs', 'cottage cheese', 'rolled oats', 'banana', 'cinnamon', 'maple syrup', 'vanilla extract'],
    image: '🥞',
    description: 'Blender-made pancakes with a custard-like soft center and golden crisp edges. No flour needed—just wholesome oats, cottage cheese, and ripe bananas!',
    ingredients: [
      { name: 'Rolled Oats', amount: 1, unit: 'cup', notes: 'or oat flour' },
      { name: 'Cottage Cheese', amount: 0.75, unit: 'cup', notes: 'full fat or low fat' },
      { name: 'Eggs', amount: 2, unit: 'large', notes: 'room temperature' },
      { name: 'Ripe Banana', amount: 1, unit: 'medium', notes: 'mashed' },
      { name: 'Cinnamon', amount: 0.5, unit: 'tsp', notes: 'ground' },
      { name: 'Baking Powder', amount: 1, unit: 'tsp', notes: '' },
      { name: 'Butter', amount: 1, unit: 'tbsp', notes: 'for skillet' },
      { name: 'Maple Syrup', amount: 2, unit: 'tbsp', notes: 'for drizzling' }
    ],
    steps: [
      {
        instruction: 'Add rolled oats, cottage cheese, eggs, banana, baking powder, and cinnamon into a high-speed blender.',
        timerSeconds: 45,
        tip: 'Blend on high for 40-50 seconds until silky smooth and bubbly.'
      },
      {
        instruction: 'Heat a non-stick skillet or griddle over medium-low heat and melt a dab of butter.',
        timerSeconds: 60,
        tip: 'Cooking on medium-low ensures the center cooks gently without burning the crust.'
      },
      {
        instruction: 'Pour 1/4 cup batter for each pancake onto the skillet. Cook until bubbles form on top and edges turn matte.',
        timerSeconds: 150,
        tip: 'Watch for tiny pinhole bubbles in the center before flipping.'
      },
      {
        instruction: 'Carefully flip and cook the other side until golden brown and puffed up.',
        timerSeconds: 90,
        tip: 'Do not press down with the spatula to keep them airy.'
      },
      {
        instruction: 'Stack warmly, top with fresh berries, a knob of butter, and warm maple syrup.',
        timerSeconds: 0,
        tip: 'Serve immediately while hot!'
      }
    ],
    substitutions: [
      { from: 'Cottage Cheese', to: 'Greek Yogurt or Silken Tofu (dairy-free)' },
      { from: 'Rolled Oats', to: 'Almond Flour (for Keto) or All-Purpose Flour' },
      { from: 'Eggs', to: '2 Flax Eggs (2 tbsp flaxseed meal + 5 tbsp water)' }
    ]
  },
  {
    id: 'gourmet-avocado-poached-egg-toast',
    title: 'Gourmet Whipped Feta & Avocado Toast with Crispy Chili Egg',
    subtitle: 'Creamy smashed avocado over crusty sourdough crowned with a runny golden yolk',
    category: 'savory',
    prepTime: 5,
    cookTime: 5,
    servings: 1,
    difficulty: 'Easy',
    calories: 390,
    protein: '16g',
    carbs: '30g',
    fat: '24g',
    dietary: ['Vegetarian'],
    tags: ['savory', 'quick', 'cafe-style'],
    matchIngredients: ['bread', 'avocado', 'eggs', 'feta cheese', 'lemon', 'butter', 'tomatoes', 'chili flakes'],
    image: '🥑',
    description: 'Crisp artisan sourdough slathered with tangy whipped feta and lemon-herb avocado mash, finished with a crispy-edged fried egg and everything seasoning.',
    ingredients: [
      { name: 'Artisan Sourdough Bread', amount: 1, unit: 'thick slice', notes: 'toasted golden' },
      { name: 'Ripe Avocado', amount: 0.5, unit: 'medium', notes: 'smashed with fork' },
      { name: 'Egg', amount: 1, unit: 'large', notes: 'fresh pasture-raised' },
      { name: 'Feta Cheese', amount: 2, unit: 'tbsp', notes: 'crumbled' },
      { name: 'Lemon Juice', amount: 1, unit: 'tsp', notes: 'freshly squeezed' },
      { name: 'Olive Oil or Butter', amount: 1, unit: 'tsp', notes: 'for frying' },
      { name: 'Red Chili Flakes & Flaky Salt', amount: 0.25, unit: 'tsp', notes: 'to taste' },
      { name: 'Cherry Tomatoes', amount: 3, unit: 'halved', notes: 'optional garnish' }
    ],
    steps: [
      {
        instruction: 'Toast the sourdough slice in a toaster or pan with olive oil until crisp and deep golden.',
        timerSeconds: 120,
        tip: 'Rub a raw cut garlic clove over the warm toast for subtle bistro aroma.'
      },
      {
        instruction: 'In a small bowl, mash the avocado with crumbled feta, lemon juice, pinch of sea salt, and black pepper.',
        timerSeconds: 60,
        tip: 'Leave slight texture in the avocado for the best mouthfeel.'
      },
      {
        instruction: 'Heat olive oil or chili oil in a non-stick skillet over medium-high heat. Crack the egg directly into the sizzling oil.',
        timerSeconds: 120,
        tip: 'Tilt the pan and spoon hot oil over the egg whites to cook them fast while keeping the yolk silky.'
      },
      {
        instruction: 'Spread the feta-avocado cream generously onto the warm toasted bread.',
        timerSeconds: 30,
        tip: 'Top with halved cherry tomatoes and greens if on hand.'
      },
      {
        instruction: 'Slide the crispy fried egg on top, sprinkle with red chili flakes, microgreens, and flaky sea salt.',
        timerSeconds: 0,
        tip: 'Slice through to let that luxurious yolk run all over the toast!'
      }
    ],
    substitutions: [
      { from: 'Feta Cheese', to: 'Ricotta, Cream Cheese, or Hummus (vegan)' },
      { from: 'Egg', to: 'Pan-seared Smoked Tofu or Chickpea Scramble' },
      { from: 'Sourdough', to: 'Gluten-Free Bread, Bagel, or Sweet Potato Toast' }
    ]
  },
  {
    id: 'velvety-matcha-berry-smoothie-bowl',
    title: 'Silky Acai Berry & Chia Breakfast Bowl',
    subtitle: 'Thick, spoonable antioxidant power bowl with crunchy toasted toppings',
    category: 'smoothie',
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    difficulty: 'Easy',
    calories: 310,
    protein: '14g',
    carbs: '48g',
    fat: '8g',
    dietary: ['Vegan', 'Gluten-Free', 'Dairy-Free'],
    tags: ['smoothie', 'vegan', 'sweet', 'quick'],
    matchIngredients: ['banana', 'blueberries', 'strawberries', 'almond milk', 'chia seeds', 'granola', 'peanut butter', 'protein powder'],
    image: '🫐',
    description: 'Thick like soft-serve ice cream, made by blending frozen berries with banana and a splash of plant milk, topped with crunchy granola and almond butter drizzle.',
    ingredients: [
      { name: 'Frozen Blueberries & Strawberries', amount: 1.5, unit: 'cups', notes: 'frozen solid' },
      { name: 'Frozen Banana', amount: 1, unit: 'medium', notes: 'sliced' },
      { name: 'Almond Milk or Oat Milk', amount: 0.33, unit: 'cup', notes: 'keep minimal for thick texture' },
      { name: 'Chia Seeds', amount: 1, unit: 'tbsp', notes: 'for omega-3 & fiber' },
      { name: 'Granola', amount: 3, unit: 'tbsp', notes: 'crunchy topping' },
      { name: 'Almond Butter or Peanut Butter', amount: 1, unit: 'tbsp', notes: 'drizzle' },
      { name: 'Plant Protein Powder (Optional)', amount: 1, unit: 'scoop', notes: 'vanilla flavor' }
    ],
    steps: [
      {
        instruction: 'Add frozen berries, frozen banana, protein powder, and just 1/3 cup of plant milk into a blender.',
        timerSeconds: 30,
        tip: 'Keep liquid minimal so the bowl stays thick enough to eat with a spoon.'
      },
      {
        instruction: 'Blend on low, using the tamper to push ingredients into the blades until thick, creamy, and soft-serve consistency.',
        timerSeconds: 60,
        tip: 'Stop and scrape sides down once or twice if blender struggles.'
      },
      {
        instruction: 'Spoon the luscious purple smoothie base into your favorite breakfast bowl and smooth the surface.',
        timerSeconds: 30,
        tip: 'Chill the bowl in the freezer for 5 minutes beforehand to keep it icy cold.'
      },
      {
        instruction: 'Artfully arrange granola, fresh sliced banana, chia seeds, and a generous drizzle of nut butter.',
        timerSeconds: 60,
        tip: 'Enjoy immediately with a spoon!'
      }
    ],
    substitutions: [
      { from: 'Almond Milk', to: 'Coconut Milk, Dairy Milk, or Greek Yogurt' },
      { from: 'Granola', to: 'Toasted Rolled Oats, Pumpkin Seeds, or Coconut Flakes' }
    ]
  },
  {
    id: 'mediterranean-shakshuka-skillet',
    title: 'Rustic Shakshuka with Feta, Peppers & Herbs',
    subtitle: 'Eggs gently poached in a simmering aromatic tomato, garlic, and spiced pepper sauce',
    category: 'savory',
    prepTime: 8,
    cookTime: 12,
    servings: 2,
    difficulty: 'Medium',
    calories: 290,
    protein: '17g',
    carbs: '18g',
    fat: '18g',
    dietary: ['Vegetarian', 'Gluten-Free', 'Keto-Friendly'],
    tags: ['savory', 'warm', 'protein'],
    matchIngredients: ['eggs', 'tomatoes', 'bell pepper', 'onion', 'garlic', 'feta cheese', 'bread', 'spinach'],
    image: '🍳',
    description: 'A vibrant Mediterranean breakfast skillet of simmering spiced crushed tomatoes, sweet bell peppers, and bubbling feta with poached eggs ready for dipping crusty bread.',
    ingredients: [
      { name: 'Eggs', amount: 3, unit: 'large', notes: 'fresh' },
      { name: 'Crushed Tomatoes or Diced Tomatoes', amount: 1.5, unit: 'cups', notes: 'canned or fresh ripe' },
      { name: 'Bell Pepper', amount: 1, unit: 'medium', notes: 'diced' },
      { name: 'Onion', amount: 0.5, unit: 'medium', notes: 'finely chopped' },
      { name: 'Garlic', amount: 2, unit: 'cloves', notes: 'minced' },
      { name: 'Feta Cheese', amount: 0.25, unit: 'cup', notes: 'crumbled' },
      { name: 'Olive Oil', amount: 1.5, unit: 'tbsp', notes: 'extra virgin' },
      { name: 'Cumin & Paprika', amount: 1, unit: 'tsp', notes: 'ground' },
      { name: 'Fresh Spinach or Parsley', amount: 1, unit: 'handful', notes: 'chopped' }
    ],
    steps: [
      {
        instruction: 'Heat olive oil in a skillet over medium heat. Sauté chopped onion and bell pepper until soft and fragrant.',
        timerSeconds: 240,
        tip: 'Let onions get lightly caramelized for natural sweetness.'
      },
      {
        instruction: 'Stir in minced garlic, cumin, paprika, and a pinch of salt. Cook until aromatic.',
        timerSeconds: 60,
        tip: 'Blooming the spices in oil releases their rich earthy warmth.'
      },
      {
        instruction: 'Pour in the crushed tomatoes and baby spinach. Simmer on medium-low until the sauce thickens nicely.',
        timerSeconds: 300,
        tip: 'Taste sauce and balance acidity with a tiny pinch of honey or sugar if needed.'
      },
      {
        instruction: 'Use a spoon to make 3 small wells in the sauce. Gently crack an egg into each well.',
        timerSeconds: 45,
        tip: 'Crack each egg into a small ramekin first to ensure unbroken yolks.'
      },
      {
        instruction: 'Cover skillet with a lid and simmer until egg whites are just set and yolks are still delightfully jammy.',
        timerSeconds: 270,
        tip: 'Keep the heat on gentle simmer to prevent bottom from burning.'
      },
      {
        instruction: 'Scatter crumbled feta, fresh parsley or cilantro, and serve right from the skillet with warm crusty bread.',
        timerSeconds: 0,
        tip: 'Dip bread straight into the skillet!'
      }
    ],
    substitutions: [
      { from: 'Feta Cheese', to: 'Goat Cheese, Mozzarella, or Nutritional Yeast' },
      { from: 'Bell Pepper', to: 'Zucchini, Mushrooms, or Eggplant' },
      { from: 'Eggs', to: 'Firm Tofu blocks or White Cannellini Beans' }
    ]
  },
  {
    id: 'overnight-golden-chia-oats',
    title: 'Vanilla Maple Overnight Oats with Toasted Pecans',
    subtitle: 'Zero-cook breakfast meal prep that transforms overnight into creamy perfection',
    category: 'warm',
    prepTime: 5,
    cookTime: 0,
    servings: 1,
    difficulty: 'Easy',
    calories: 320,
    protein: '15g',
    carbs: '45g',
    fat: '10g',
    dietary: ['Vegetarian', 'Gluten-Free', 'Meal Prep'],
    tags: ['quick', 'sweet', 'warm', 'vegan'],
    matchIngredients: ['rolled oats', 'milk', 'almond milk', 'greek yogurt', 'chia seeds', 'maple syrup', 'vanilla extract', 'banana', 'walnuts', 'cinnamon'],
    image: '🥣',
    description: 'The ultimate morning time-saver: rolled oats soaked in vanilla almond milk and Greek yogurt with chia seeds, plump blueberries, and maple sweetness.',
    ingredients: [
      { name: 'Rolled Oats', amount: 0.5, unit: 'cup', notes: 'old-fashioned rolled' },
      { name: 'Milk or Oat Milk', amount: 0.5, unit: 'cup', notes: 'unsweetened' },
      { name: 'Greek Yogurt', amount: 0.33, unit: 'cup', notes: 'vanilla or plain' },
      { name: 'Chia Seeds', amount: 1, unit: 'tbsp', notes: 'for creamy thickening' },
      { name: 'Pure Maple Syrup or Honey', amount: 1, unit: 'tbsp', notes: 'natural sweetener' },
      { name: 'Vanilla Extract & Cinnamon', amount: 0.5, unit: 'tsp', notes: 'warm aroma' },
      { name: 'Fresh Blueberries or Banana', amount: 0.25, unit: 'cup', notes: 'for topping' },
      { name: 'Toasted Walnuts or Almonds', amount: 1, unit: 'tbsp', notes: 'chopped crunch' }
    ],
    steps: [
      {
        instruction: 'In a mason jar or glass container, combine rolled oats, chia seeds, and cinnamon.',
        timerSeconds: 30,
        tip: 'Stir dry ingredients first so chia seeds distribute evenly without clumping.'
      },
      {
        instruction: 'Pour in milk, Greek yogurt, vanilla extract, and maple syrup.',
        timerSeconds: 30,
        tip: 'Use full-fat Greek yogurt for an extra velvety cheesecake texture.'
      },
      {
        instruction: 'Stir thoroughly until well combined, seal lid, and refrigerate for at least 4 hours or overnight.',
        timerSeconds: 0,
        tip: 'Can be meal-prepped up to 5 days in advance!'
      },
      {
        instruction: 'In the morning, give it a quick stir. Add a splash more milk if you prefer a looser consistency.',
        timerSeconds: 30,
        tip: 'Can be enjoyed cold straight from fridge or warmed 60s in microwave.'
      },
      {
        instruction: 'Top with fresh berries, banana slices, and toasted nuts for a satisfying crunch.',
        timerSeconds: 0,
        tip: 'Grab and go ready!'
      }
    ],
    substitutions: [
      { from: 'Greek Yogurt', to: 'Coconut Yogurt (for 100% Vegan)' },
      { from: 'Maple Syrup', to: 'Honey, Agave, or Date Syrup' }
    ]
  },
  {
    id: 'french-cafe-croque-madame',
    title: 'Parisian Brioche French Toast with Caramelized Apples',
    subtitle: 'Golden custard-dipped brioche with cinnamon-spiced warm spiced apples',
    category: 'sweet',
    prepTime: 7,
    cookTime: 8,
    servings: 2,
    difficulty: 'Easy',
    calories: 420,
    protein: '14g',
    carbs: '54g',
    fat: '16g',
    dietary: ['Vegetarian'],
    tags: ['sweet', 'bakery', 'comfort'],
    matchIngredients: ['bread', 'eggs', 'milk', 'cinnamon', 'vanilla extract', 'butter', 'apple', 'maple syrup'],
    image: '🍞',
    description: 'Thick slices of brioche or sourdough soaked in a rich vanilla-cinnamon custard, seared in foaming butter, and crowned with tender warm sautéed apples.',
    ingredients: [
      { name: 'Brioche or Challah Bread', amount: 4, unit: 'thick slices', notes: 'day-old works best' },
      { name: 'Eggs', amount: 2, unit: 'large', notes: 'whisked' },
      { name: 'Milk or Cream', amount: 0.5, unit: 'cup', notes: 'whole or oat' },
      { name: 'Cinnamon', amount: 1, unit: 'tsp', notes: 'ground' },
      { name: 'Vanilla Extract', amount: 1, unit: 'tsp', notes: 'pure' },
      { name: 'Butter', amount: 2, unit: 'tbsp', notes: 'for pan frying' },
      { name: 'Honeycrisp Apple', amount: 1, unit: 'sliced thin', notes: 'for topping' },
      { name: 'Maple Syrup', amount: 3, unit: 'tbsp', notes: 'warm' }
    ],
    steps: [
      {
        instruction: 'In a shallow dish, whisk together eggs, milk, vanilla extract, ground cinnamon, and a tiny pinch of salt.',
        timerSeconds: 60,
        tip: 'Whisk until completely uniform so no egg white streaks remain.'
      },
      {
        instruction: 'In a small pan, melt 1 tbsp butter over medium heat. Sauté sliced apples with a pinch of cinnamon and 1 tbsp maple syrup until tender and fragrant.',
        timerSeconds: 180,
        tip: 'Apples will turn slightly translucent and caramelized.'
      },
      {
        instruction: 'Melt remaining 1 tbsp butter in a large skillet over medium heat.',
        timerSeconds: 45,
        tip: 'Ensure the butter foams without browning before adding bread.'
      },
      {
        instruction: 'Dip each bread slice into the custard for 15-20 seconds per side, allowing it to soak without becoming soggy.',
        timerSeconds: 40,
        tip: 'Let excess custard drip off before placing in skillet.'
      },
      {
        instruction: 'Fry bread slices for 3-4 minutes per side until golden brown and puffed.',
        timerSeconds: 210,
        tip: 'Cook on steady medium heat so center cooks through without burning edges.'
      },
      {
        instruction: 'Stack French toast, top with warm caramelized apples, a dusting of powdered sugar, and warm maple syrup.',
        timerSeconds: 0,
        tip: 'Serve hot with fresh coffee or tea.'
      }
    ],
    substitutions: [
      { from: 'Brioche', to: 'Sourdough, Whole Wheat, or Gluten-Free Bread' },
      { from: 'Apple', to: 'Bananas, Peaches, or Mixed Berries' }
    ]
  },
  {
    id: 'speedy-spinach-egg-breakfast-burrito',
    title: 'Crispy Cheddar & Loaded Veggie Breakfast Burrito',
    subtitle: 'Golden toasted tortilla wrapped around fluffy scrambled eggs, melted cheddar, and crisp spinach',
    category: 'savory',
    prepTime: 5,
    cookTime: 7,
    servings: 1,
    difficulty: 'Easy',
    calories: 410,
    protein: '22g',
    carbs: '28g',
    fat: '21g',
    dietary: ['High Protein', 'Vegetarian'],
    tags: ['savory', 'protein', 'quick'],
    matchIngredients: ['tortillas', 'eggs', 'spinach', 'cheddar cheese', 'tomatoes', 'bell pepper', 'butter', 'bacon', 'potatoes', 'onion'],
    image: '🌯',
    description: 'Crispy on the outside, cheesy and fluffy on the inside. Packed with sautéed greens, soft scrambled eggs, melted sharp cheddar, and zesty salsa.',
    ingredients: [
      { name: 'Large Flour Tortilla', amount: 1, unit: 'burrito size', notes: 'warm' },
      { name: 'Eggs', amount: 2, unit: 'large', notes: 'beaten with splash of milk' },
      { name: 'Sharp Cheddar Cheese', amount: 0.33, unit: 'cup', notes: 'shredded' },
      { name: 'Baby Spinach', amount: 1, unit: 'cup', notes: 'fresh' },
      { name: 'Diced Tomatoes or Salsa', amount: 2, unit: 'tbsp', notes: 'drained' },
      { name: 'Butter or Olive Oil', amount: 1, unit: 'tsp', notes: 'for pan' },
      { name: 'Avocado or Hot Sauce', amount: 2, unit: 'slices', notes: 'for serving' }
    ],
    steps: [
      {
        instruction: 'Heat a dab of butter in a non-stick skillet over medium-low heat. Add fresh baby spinach and wilt for 60 seconds.',
        timerSeconds: 60,
        tip: 'Wilted spinach adds moisture and deep green goodness.'
      },
      {
        instruction: 'Pour in beaten eggs. Gently push curds with a spatula from edge to center until soft and velvety.',
        timerSeconds: 90,
        tip: 'Remove from heat slightly underdone as residual heat continues cooking.'
      },
      {
        instruction: 'Lay the tortilla flat. Sprinkle half the cheddar cheese in the center, layer scrambled eggs, tomatoes, spinach, and remaining cheese.',
        timerSeconds: 30,
        tip: 'Putting cheese on bottom and top creates a delicious melted glue.'
      },
      {
        instruction: 'Fold the sides inward, then roll up tightly into a snug burrito package.',
        timerSeconds: 30,
        tip: 'Tuck tightly so no fillings spill during searing.'
      },
      {
        instruction: 'Place burrito seam-side down in the hot skillet. Toast for 2 minutes per side until crunchy and golden.',
        timerSeconds: 150,
        tip: 'Searing the seam seals the burrito shut without needing foil!'
      },
      {
        instruction: 'Slice diagonally and serve with avocado slices, salsa, or your favorite hot sauce.',
        timerSeconds: 0,
        tip: 'Can be wrapped in foil and frozen for quick weekday mornings.'
      }
    ],
    substitutions: [
      { from: 'Tortilla', to: 'Low-Carb Wrap, Gluten-Free Tortilla, or Egg Wrap' },
      { from: 'Cheddar Cheese', to: 'Pepper Jack, Mozzarella, or Vegan Cheeze' }
    ]
  },
  {
    id: 'cozy-apple-cinnamon-baked-oatmeal',
    title: 'Spiced Apple Cinnamon Warm Baked Oatmeal Cake',
    subtitle: 'Fragrant, warm, cake-like baked oats infused with caramelized apples and toasted nuts',
    category: 'warm',
    prepTime: 10,
    cookTime: 25,
    servings: 4,
    difficulty: 'Easy',
    calories: 275,
    protein: '9g',
    carbs: '42g',
    fat: '8g',
    dietary: ['Vegetarian', 'Gluten-Free', 'High Fiber'],
    tags: ['warm', 'sweet', 'comfort', 'meal-prep'],
    matchIngredients: ['rolled oats', 'apple', 'milk', 'eggs', 'cinnamon', 'maple syrup', 'walnuts', 'butter', 'vanilla extract'],
    image: '🥧',
    description: 'Feels like dessert for breakfast! Wholesome oats baked in a golden cinnamon-scented custard with diced sweet apples and crunchy walnuts.',
    ingredients: [
      { name: 'Rolled Oats', amount: 2, unit: 'cups', notes: 'gluten-free certified if needed' },
      { name: 'Apples', amount: 2, unit: 'medium', notes: 'peeled and diced' },
      { name: 'Milk or Almond Milk', amount: 1.5, unit: 'cups', notes: 'warm' },
      { name: 'Egg', amount: 1, unit: 'large', notes: 'beaten' },
      { name: 'Pure Maple Syrup', amount: 0.33, unit: 'cup', notes: 'natural sweetness' },
      { name: 'Melted Butter or Coconut Oil', amount: 2, unit: 'tbsp', notes: 'for richness' },
      { name: 'Cinnamon & Nutmeg', amount: 1.5, unit: 'tsp', notes: 'ground spices' },
      { name: 'Baking Powder', amount: 1, unit: 'tsp', notes: '' },
      { name: 'Chopped Walnuts or Pecans', amount: 0.33, unit: 'cup', notes: 'for top' }
    ],
    steps: [
      {
        instruction: 'Preheat oven to 375°F (190°C) and lightly grease an 8x8 inch baking dish with butter.',
        timerSeconds: 0,
        tip: 'Greasing ensures clean slices that lift effortlessly.'
      },
      {
        instruction: 'In a large bowl, mix rolled oats, baking powder, ground cinnamon, nutmeg, and a pinch of salt.',
        timerSeconds: 45,
        tip: 'Evenly distribute the spices throughout the oats.'
      },
      {
        instruction: 'In a separate bowl, whisk milk, beaten egg, maple syrup, melted butter, and vanilla extract.',
        timerSeconds: 60,
        tip: 'Whisk until completely blended.'
      },
      {
        instruction: 'Fold diced apples into the dry oat mixture, then pour over the wet milk mixture and stir gently.',
        timerSeconds: 45,
        tip: 'Transfer into the prepared baking dish and sprinkle with chopped walnuts.'
      },
      {
        instruction: 'Bake for 25-30 minutes until top is golden and oats have absorbed the liquid completely.',
        timerSeconds: 1500,
        tip: 'A toothpick inserted in the center should come out clean.'
      },
      {
        instruction: 'Let rest for 5 minutes. Slice into squares and serve warm with a splash of cold cream or milk.',
        timerSeconds: 300,
        tip: 'Keeps in the fridge for 5 days—reheats wonderfully in the microwave!'
      }
    ],
    substitutions: [
      { from: 'Egg', to: '1/4 cup Applesauce or 1 Chia Egg (for vegan)' },
      { from: 'Apples', to: 'Pears, Blueberries, or Peaches' }
    ]
  },
  {
    id: 'quick-silky-parmesan-scrambled-eggs',
    title: 'French-Style Velvety Soft Scramble with Herbs',
    subtitle: 'Melt-in-your-mouth custardy eggs with golden butter and fresh chives',
    category: 'quick',
    prepTime: 2,
    cookTime: 4,
    servings: 1,
    difficulty: 'Easy',
    calories: 240,
    protein: '18g',
    carbs: '2g',
    fat: '18g',
    dietary: ['Keto', 'Gluten-Free', 'High Protein', 'Vegetarian'],
    tags: ['quick', 'protein', 'savory'],
    matchIngredients: ['eggs', 'butter', 'cheddar cheese', 'feta cheese', 'green onions', 'bread', 'parmesan'],
    image: '🍳',
    description: 'Slow-curd, ultra-creamy scrambled eggs cooked with low heat and rich butter, finished with freshly cracked black pepper and green chives.',
    ingredients: [
      { name: 'Eggs', amount: 3, unit: 'large', notes: 'fresh pasture-raised' },
      { name: 'Butter', amount: 1.5, unit: 'tbsp', notes: 'cold, cubed' },
      { name: 'Heavy Cream or Milk', amount: 1, unit: 'tbsp', notes: 'optional' },
      { name: 'Parmesan or Feta Cheese', amount: 1.5, unit: 'tbsp', notes: 'finely grated' },
      { name: 'Fresh Chives or Green Onion', amount: 1, unit: 'tbsp', notes: 'finely minced' },
      { name: 'Flaky Sea Salt & Black Pepper', amount: 0.25, unit: 'tsp', notes: 'to taste' }
    ],
    steps: [
      {
        instruction: 'Crack eggs directly into a cold non-stick saucepan with 1 tablespoon of cold butter cubes. Do not whisk yet.',
        timerSeconds: 30,
        tip: 'Starting in a cold pan prevents the egg proteins from seizing and getting rubbery.'
      },
      {
        instruction: 'Place pan on medium-low heat. Begin stirring continuously with a silicone spatula in figure-eight motion.',
        timerSeconds: 120,
        tip: 'As butter melts, whisk and scrape the bottom continuously.'
      },
      {
        instruction: 'Take pan on and off heat every 30 seconds to control the temperature while continuing to stir.',
        timerSeconds: 90,
        tip: 'Small, delicate curds will begin to form like soft risotto.'
      },
      {
        instruction: 'When eggs are 90% set and glossy, remove from heat completely. Stir in cream, grated parmesan, and minced chives.',
        timerSeconds: 30,
        tip: 'The residual pan heat finishes the eggs to a silky custard texture.'
      },
      {
        instruction: 'Spoon immediately onto warm toasted bread and season with flaky sea salt and cracked pepper.',
        timerSeconds: 0,
        tip: 'Unmatched breakfast luxury in under 5 minutes!'
      }
    ],
    substitutions: [
      { from: 'Butter', to: 'Ghee or Olive Oil' },
      { from: 'Parmesan', to: 'Nutritional yeast, Goat Cheese, or Cheddar' }
    ]
  },
  {
    id: 'chaffle-keto-crispy-waffle',
    title: '2-Ingredient Crispy Golden Cheese Chaffle',
    subtitle: 'Crunchy keto waffle made in 3 minutes with egg and shredded cheese',
    category: 'quick',
    prepTime: 2,
    cookTime: 4,
    servings: 1,
    difficulty: 'Easy',
    calories: 220,
    protein: '16g',
    carbs: '1g',
    fat: '17g',
    dietary: ['Keto', 'Gluten-Free', 'High Protein', 'Sugar-Free'],
    tags: ['quick', 'protein', 'savory', 'keto'],
    matchIngredients: ['eggs', 'cheddar cheese', 'bacon', 'avocado'],
    image: '🧇',
    description: 'Crisp on the edges and soft inside, this miraculous low-carb waffle uses just egg and cheese. Works as a waffle or bread substitute!',
    ingredients: [
      { name: 'Egg', amount: 1, unit: 'large', notes: 'beaten' },
      { name: 'Shredded Mozzarella or Cheddar Cheese', amount: 0.5, unit: 'cup', notes: 'finely shredded' },
      { name: 'Garlic Powder or Cinnamon (Optional)', amount: 0.25, unit: 'tsp', notes: 'savory or sweet version' }
    ],
    steps: [
      {
        instruction: 'Preheat your waffle iron or mini waffle maker until smoking hot and spray lightly with oil.',
        timerSeconds: 90,
        tip: 'A hot iron is essential for the super crunchy exterior.'
      },
      {
        instruction: 'In a small cup, whisk the egg with shredded cheese and a pinch of seasoning.',
        timerSeconds: 30,
        tip: 'Mozzarella creates a neutral bread-like waffle; cheddar creates a savory crispy bite.'
      },
      {
        instruction: 'Pour batter into the center of the waffle iron and close lid gently.',
        timerSeconds: 200,
        tip: 'Cook for 3 to 4 minutes without opening early until steam stops escaping.'
      },
      {
        instruction: 'Carefully lift out with a fork and let cool on a wire rack for 1 minute to crisp up.',
        timerSeconds: 60,
        tip: 'Resting allows the melted cheese to solidify into an incredible crunch.'
      },
      {
        instruction: 'Top with avocado and bacon, or sugar-free syrup for a sweet treat.',
        timerSeconds: 0,
        tip: 'Enjoy the easiest keto breakfast ever!'
      }
    ],
    substitutions: [
      { from: 'Mozzarella', to: 'Colby Jack, Pepper Jack, or Gouda' }
    ]
  },
  {
    id: 'golden-turmeric-tofu-scramble',
    title: 'Savory Sunburst Tofu & Herb Scramble',
    subtitle: 'Golden turmeric-infused plant scramble loaded with bell peppers and wilted greens',
    category: 'vegan',
    prepTime: 5,
    cookTime: 7,
    servings: 2,
    difficulty: 'Easy',
    calories: 210,
    protein: '19g',
    carbs: '8g',
    fat: '11g',
    dietary: ['Vegan', 'Gluten-Free', 'Dairy-Free', 'High Protein'],
    tags: ['vegan', 'savory', 'protein', 'quick'],
    matchIngredients: ['tofu', 'spinach', 'bell pepper', 'onion', 'garlic', 'tomatoes', 'mushrooms'],
    image: '🌱',
    description: 'A deeply satisfying egg-free breakfast scramble made with crumbled firm tofu seasoned with golden turmeric, garlic, nutritional yeast, and crisp colorful veggies.',
    ingredients: [
      { name: 'Firm Tofu', amount: 1, unit: 'block (14 oz)', notes: 'drained and crumbled' },
      { name: 'Olive Oil', amount: 1, unit: 'tbsp', notes: 'for sautéing' },
      { name: 'Bell Pepper & Onion', amount: 0.5, unit: 'cup', notes: 'diced' },
      { name: 'Baby Spinach', amount: 1.5, unit: 'cups', notes: 'fresh' },
      { name: 'Ground Turmeric', amount: 0.5, unit: 'tsp', notes: 'for vibrant sun color' },
      { name: 'Garlic Powder & Cumin', amount: 0.5, unit: 'tsp', notes: 'each' },
      { name: 'Nutritional Yeast', amount: 2, unit: 'tbsp', notes: 'for cheesy savory depth' },
      { name: 'Kala Namak (Black Salt)', amount: 0.25, unit: 'tsp', notes: 'optional for egg aroma' }
    ],
    steps: [
      {
        instruction: 'Heat olive oil in a large skillet over medium heat. Sauté diced onions and bell peppers for 3 minutes until tender.',
        timerSeconds: 180,
        tip: 'Add sliced mushrooms too if you have them!'
      },
      {
        instruction: 'Crumble the firm tofu directly into the skillet using your hands into bite-sized egg-like curds.',
        timerSeconds: 45,
        tip: 'Vary the crumble size so some pieces are larger curds and some are fine.'
      },
      {
        instruction: 'Sprinkle turmeric, nutritional yeast, garlic powder, cumin, and black pepper. Stir well until tofu glows vibrant golden.',
        timerSeconds: 120,
        tip: 'Let tofu sear against the hot pan for slight crispy brown edges.'
      },
      {
        instruction: 'Fold in fresh baby spinach and cook until wilted and vibrant green.',
        timerSeconds: 60,
        tip: 'Stir gently so curds keep their fluffy texture.'
      },
      {
        instruction: 'Season with black salt and serve immediately alongside sliced avocado and warm toast.',
        timerSeconds: 0,
        tip: 'Packed with 19g of clean plant protein!'
      }
    ],
    substitutions: [
      { from: 'Tofu', to: 'Canned Chickpeas (mashed) or Tempeh' },
      { from: 'Spinach', to: 'Kale, Arugula, or Swiss Chard' }
    ]
  },
  {
    id: 'lemon-blueberry-microwave-mug-cake',
    title: '90-Second Lemon Blueberry Protein Mug Muffin',
    subtitle: 'Warm, sponge-soft single-serve breakfast muffin ready in under 2 minutes',
    category: 'quick',
    prepTime: 2,
    cookTime: 2,
    servings: 1,
    difficulty: 'Easy',
    calories: 260,
    protein: '16g',
    carbs: '24g',
    fat: '7g',
    dietary: ['Vegetarian', 'Quick Snack', 'High Protein'],
    tags: ['quick', 'sweet', 'bakery'],
    matchIngredients: ['flour', 'rolled oats', 'blueberries', 'eggs', 'milk', 'lemon', 'maple syrup', 'baking powder'],
    image: '🧁',
    description: 'Instant morning gratification! A moist, tender lemon-zested muffin stuffed with juicy burst blueberries, mixed in a single mug and microwaved.',
    ingredients: [
      { name: 'Oat Flour or Rolled Oats (blended)', amount: 4, unit: 'tbsp', notes: '' },
      { name: 'Egg White or 1 Small Egg', amount: 1, unit: '', notes: 'whisked' },
      { name: 'Milk or Almond Milk', amount: 2, unit: 'tbsp', notes: '' },
      { name: 'Pure Maple Syrup or Honey', amount: 1, unit: 'tbsp', notes: '' },
      { name: 'Lemon Zest & Juice', amount: 0.5, unit: 'tsp', notes: 'fresh citrus kick' },
      { name: 'Baking Powder', amount: 0.5, unit: 'tsp', notes: '' },
      { name: 'Fresh or Frozen Blueberries', amount: 2, unit: 'tbsp', notes: 'folded in' }
    ],
    steps: [
      {
        instruction: 'In a microwave-safe mug, whisk together oat flour, baking powder, and a tiny pinch of salt.',
        timerSeconds: 20,
        tip: 'Use a fork to quickly break up any clumps.'
      },
      {
        instruction: 'Add the egg, milk, maple syrup, and fresh lemon zest. Stir until a smooth batter forms.',
        timerSeconds: 30,
        tip: 'Do not overfill the mug; batter should reach no higher than half-way.'
      },
      {
        instruction: 'Gently drop in blueberries, pressing a couple down into the center.',
        timerSeconds: 15,
        tip: 'Tossing berries in a pinch of flour stops them sinking to the bottom.'
      },
      {
        instruction: 'Microwave on high for 75 to 90 seconds until top is puffed and springs back when lightly pressed.',
        timerSeconds: 85,
        tip: 'If center seems wet, add 10 more seconds.'
      },
      {
        instruction: 'Let rest for 1 minute to finish steaming. Drizzle with Greek yogurt or a drop of honey and enjoy with a spoon!',
        timerSeconds: 60,
        tip: 'No pots, pans, or ovens required!'
      }
    ],
    substitutions: [
      { from: 'Blueberries', to: 'Chocolate chips, diced strawberries, or raspberries' },
      { from: 'Oat Flour', to: 'Almond flour or All-purpose flour' }
    ]
  }
];

// Quick ingredient substitutions dictionary
const INGREDIENT_SUBSTITUTIONS = {
  'milk': ['Almond milk', 'Oat milk', 'Soy milk', 'Water + splash of yogurt'],
  'eggs': ['1/4 cup unsweetened applesauce', '1/4 cup mashed banana', '1 tbsp chia seeds + 3 tbsp water', 'Silken tofu'],
  'butter': ['Coconut oil', 'Olive oil', 'Ghee', 'Mashed avocado'],
  'rolled oats': ['Quinoa flakes', 'Buckwheat flakes', 'Almond flour (for baking)'],
  'flour': ['Oat flour', 'Almond flour', 'Gluten-free 1-to-1 baking flour'],
  'maple syrup': ['Honey', 'Agave nectar', 'Brown sugar + water', 'Date syrup'],
  'feta cheese': ['Goat cheese', 'Cottage cheese', 'Ricotta', 'Nutritional yeast'],
  'cheddar cheese': ['Mozzarella', 'Swiss', 'Parmesan', 'Nutritional yeast (vegan)'],
  'bread': ['Tortilla wrap', 'English muffin', 'Sweet potato slices', 'Waffle'],
  'banana': ['Applesauce', 'Pumpkin puree', 'Greek yogurt', 'Mango chunks'],
  'bacon': ['Turkey bacon', 'Tempeh bacon', 'Smoked paprika mushrooms', 'Crispy chickpeas'],
  'greek yogurt': ['Coconut yogurt', 'Cottage cheese', 'Silken tofu puree', 'Sour cream'],
  'cottage cheese': ['Greek yogurt', 'Ricotta cheese', 'Silken tofu', 'Mashed avocado'],
  'tofu': ['Chickpeas', 'White beans', 'Tempeh', 'Paneer']
};
