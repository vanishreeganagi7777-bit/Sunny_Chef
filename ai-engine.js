/**
 * SunnySide AI - AI Recipe Engine & Conversation Intelligence
 * Provides smart culinary reasoning, ingredient-to-recipe matching, 
 * dynamic generative breakfast synthesis, and optional Google Gemini API support.
 */

class BreakfastAIEngine {
  constructor() {
    this.apiKey = localStorage.getItem('sunnyside_gemini_key') || '';
    this.conversationHistory = [];
    this.systemPrompt = `You are Chef Sunny, an elite breakfast chef and warm AI culinary advisor. 
You specialize exclusively in morning cuisine: fluffy pancakes, gourmet egg dishes, energizing smoothie bowls, wholesome oats, toasts, breakfast wraps, scrambles, and breakfast bakes.
Your personality is warm, encouraging, joyful, and precise about culinary technique.
When a user provides ingredients, always design or recommend an enticing breakfast recipe tailored strictly to their items (or common pantry basics like salt/water/oil).
Format your recipe recommendations clearly with:
- Title with an emoji
- Quick stats (Prep time, Cook time, Calories, Protein)
- Ingredients list with measurements
- Step-by-step cooking steps (numbered) with estimated cooking times in minutes/seconds
- 1 or 2 Chef Pro Tips for crispiness, fluffiness, or rich flavor
- Ingredient substitutions if relevant`;
  }

  setApiKey(key) {
    this.apiKey = key ? key.trim() : '';
    if (this.apiKey) {
      localStorage.setItem('sunnyside_gemini_key', this.apiKey);
    } else {
      localStorage.removeItem('sunnyside_gemini_key');
    }
  }

  getApiKey() {
    return this.apiKey;
  }

  hasApiKey() {
    return Boolean(this.apiKey && this.apiKey.length > 10);
  }

  /**
   * Main query handler: determines whether to call Gemini Live API or Local Intelligent Generator
   */
  async processUserMessage(userText, activePantry = [], currentDietaryFilters = []) {
    this.conversationHistory.push({ role: 'user', content: userText });

    // If API key is present, attempt live Gemini API call first
    if (this.hasApiKey()) {
      try {
        const liveResponse = await this.callGeminiAPI(userText, activePantry, currentDietaryFilters);
        if (liveResponse) {
          this.conversationHistory.push({ role: 'assistant', content: liveResponse.text });
          return liveResponse;
        }
      } catch (err) {
        console.warn('Gemini API call failed, falling back to local culinary generator:', err);
      }
    }

    // High-fidelity Local Breakfast Intelligence Engine
    const localResponse = this.generateLocalResponse(userText, activePantry, currentDietaryFilters);
    this.conversationHistory.push({ role: 'assistant', content: localResponse.text });
    return localResponse;
  }

  /**
   * Gemini API integration
   */
  async callGeminiAPI(userText, activePantry, currentDietaryFilters) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`;
    
    let contextNote = '';
    if (activePantry.length > 0) {
      contextNote += `User's active pantry ingredients: ${activePantry.join(', ')}. `;
    }
    if (currentDietaryFilters.length > 0) {
      contextNote += `Dietary preferences: ${currentDietaryFilters.join(', ')}. `;
    }

    const promptText = `${this.systemPrompt}\n\nContext: ${contextNote}\n\nUser: ${userText}`;

    const requestBody = {
      contents: [
        {
          role: 'user',
          parts: [{ text: promptText }]
        }
      ],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1000,
      }
    };

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestBody)
    });

    if (!res.ok) {
      const errJson = await res.json().catch(() => ({}));
      throw new Error(errJson?.error?.message || `API error ${res.status}`);
    }

    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    // Parse if it can be represented as an interactive recipe
    const extractedRecipe = this.extractRecipeFromText(rawText, userText, activePantry);

    return {
      text: rawText,
      recipe: extractedRecipe,
      isLiveAI: true
    };
  }

  /**
   * Local Smart Generative AI Engine
   */
  generateLocalResponse(userText, activePantry = [], currentDietaryFilters = []) {
    const cleanQuery = userText.toLowerCase();
    
    // Check for substitutions query
    if (cleanQuery.includes('substitute') || cleanQuery.includes('replace') || cleanQuery.includes('instead of')) {
      return this.handleSubstitutionQuery(cleanQuery);
    }

    // Check for greeting / general query
    if (/^(hi|hello|hey|good morning|morning|greetings|help)/i.test(cleanQuery) && !this.extractIngredientsFromText(cleanQuery).length) {
      return {
        text: `Good morning! ☀️ I'm **Chef Sunny**, your personal breakfast AI assistant.\n\nTell me what ingredients you have in your kitchen, pick items from the pantry panel on the left, or choose a vibe below (e.g. *High Protein*, *Under 10 Mins*, or *Plant Based*).\n\nWhat are you craving to start your day? 🥞🍳🥑`,
        recipe: null,
        suggestions: [
          "I have eggs, cheese and bread 🥪",
          "Quick 5-minute sweet breakfast 🫐",
          "High protein breakfast without eggs 🥣",
          "Surprise me with a cozy breakfast ✨"
        ]
      };
    }

    // Check for "surprise me"
    if (cleanQuery.includes('surprise') || cleanQuery.includes('random') || cleanQuery.includes('anything')) {
      const randomRecipe = BREAKFAST_RECIPES_DATABASE[Math.floor(Math.random() * BREAKFAST_RECIPES_DATABASE.length)];
      return {
        text: `✨ Here is a vibrant breakfast surprise to brighten your morning! How about making **${randomRecipe.title}**? It takes only **${randomRecipe.prepTime + randomRecipe.cookTime} minutes** and gives you **${randomRecipe.protein} of protein**!`,
        recipe: randomRecipe,
        suggestions: [
          "Show me another surprise 🎲",
          "How can I make this vegan? 🌱",
          "Start cooking mode ⏱️"
        ]
      };
    }

    // Extract ingredients from text + combine with active pantry
    const textIngredients = this.extractIngredientsFromText(cleanQuery);
    const combinedIngredients = Array.from(new Set([...textIngredients, ...activePantry.map(i => i.toLowerCase())]));

    // Match against database recipes
    const bestMatch = this.findBestDatabaseMatch(combinedIngredients, cleanQuery, currentDietaryFilters);

    if (bestMatch && bestMatch.score >= 2) {
      const matchPercent = Math.min(100, Math.round((bestMatch.score / Math.max(bestMatch.recipe.matchIngredients.length, 3)) * 100));
      return {
        text: `I found the perfect match for you! 🌟 **${bestMatch.recipe.title}** (${bestMatch.recipe.prepTime + bestMatch.recipe.cookTime} mins).\n\n${bestMatch.recipe.description}`,
        recipe: bestMatch.recipe,
        matchScore: matchPercent,
        suggestions: [
          "Start cooking mode ⏱️",
          "Can I swap any ingredients? 🔄",
          "Scale to 4 servings 👥",
          "Suggest a sweet alternative 🥞"
        ]
      };
    }

    // If user provided custom ingredients not directly matching a standard recipe, dynamically synthesize one!
    if (combinedIngredients.length > 0) {
      const dynamicRecipe = this.synthesizeCustomRecipe(combinedIngredients, cleanQuery, currentDietaryFilters);
      return {
        text: `I've crafted a custom breakfast creation tailored to your exact ingredients! 🍳 Meet the **${dynamicRecipe.title}**.\n\n${dynamicRecipe.description}`,
        recipe: dynamicRecipe,
        suggestions: [
          "Start cooking mode ⏱️",
          "How to make it crunchier? 💡",
          "Double the portion 👥",
          "Show step 1 in detail"
        ]
      };
    }

    // General fallback search by dietary or keyword
    const categoryMatches = BREAKFAST_RECIPES_DATABASE.filter(r => {
      if (cleanQuery.includes('protein') && r.tags.includes('protein')) return true;
      if (cleanQuery.includes('sweet') && r.tags.includes('sweet')) return true;
      if (cleanQuery.includes('savory') && r.tags.includes('savory')) return true;
      if (cleanQuery.includes('quick') && (r.prepTime + r.cookTime <= 10)) return true;
      if (cleanQuery.includes('vegan') && r.dietary.includes('Vegan')) return true;
      if (cleanQuery.includes('keto') && r.dietary.includes('Keto')) return true;
      return false;
    });

    if (categoryMatches.length > 0) {
      const selected = categoryMatches[0];
      return {
        text: `Here is a fantastic breakfast idea matching your craving: **${selected.title}**! Ready in just **${selected.prepTime + selected.cookTime} minutes**.`,
        recipe: selected,
        suggestions: [
          "Start cooking mode ⏱️",
          "What ingredients do I need? 🛒",
          "Give me another option 🥞"
        ]
      };
    }

    // Default gentle recommendation
    const featured = BREAKFAST_RECIPES_DATABASE[0];
    return {
      text: `Let's make something delicious! Tell me a few ingredients in your fridge or pantry (like *eggs, oats, bread, cheese, milk, or fruit*), or check out this crowd-favorite: **${featured.title}**!`,
      recipe: featured,
      suggestions: [
        "I have eggs and bread 🍳",
        "I have oats, milk and banana 🍌",
        "Give me a 5-minute breakfast ⚡"
      ]
    };
  }

  /**
   * Extracts ingredients from freeform text
   */
  extractIngredientsFromText(text) {
    const commonIngredients = [
      'egg', 'eggs', 'egg whites', 'bread', 'sourdough', 'toast', 'avocado', 'cheese', 'cheddar', 'feta', 'parmesan',
      'mozzarella', 'milk', 'almond milk', 'oat milk', 'oats', 'rolled oats', 'banana', 'bananas', 'blueberry', 'blueberries',
      'strawberry', 'strawberries', 'apple', 'apples', 'spinach', 'tomato', 'tomatoes', 'bell pepper', 'mushrooms',
      'onion', 'garlic', 'bacon', 'sausage', 'tofu', 'butter', 'chia seeds', 'flour', 'tortilla', 'tortillas', 'peanut butter',
      'almond butter', 'honey', 'maple syrup', 'cinnamon', 'vanilla', 'yogurt', 'greek yogurt', 'cottage cheese', 'protein powder',
      'potatoes', 'lemon', 'chocolate chips', 'cocoa powder', 'walnuts', 'pecans', 'almonds'
    ];

    const detected = [];
    for (const item of commonIngredients) {
      const regex = new RegExp(`\\b${item}\\b`, 'i');
      if (regex.test(text)) {
        // Normalize singular/plural
        let normalized = item;
        if (normalized === 'egg') normalized = 'eggs';
        if (normalized === 'banana') normalized = 'banana';
        if (normalized === 'apple') normalized = 'apple';
        if (normalized === 'blueberry') normalized = 'blueberries';
        if (normalized === 'strawberry') normalized = 'strawberries';
        if (normalized === 'tomato') normalized = 'tomatoes';
        if (normalized === 'oat') normalized = 'rolled oats';
        detected.push(normalized);
      }
    }
    return Array.from(new Set(detected));
  }

  /**
   * Find best recipe match in DB
   */
  findBestDatabaseMatch(userIngredients, queryText, dietaryFilters) {
    if (!userIngredients.length) return null;

    let bestRecipe = null;
    let highestScore = 0;

    for (const recipe of BREAKFAST_RECIPES_DATABASE) {
      let score = 0;
      for (const ing of userIngredients) {
        if (recipe.matchIngredients.some(mi => mi.includes(ing) || ing.includes(mi))) {
          score += 1.5;
        }
      }

      // Bonus if tags match query
      for (const tag of recipe.tags) {
        if (queryText.includes(tag)) score += 0.8;
      }

      // Dietary filter filter/boost
      for (const filter of dietaryFilters) {
        if (recipe.dietary.some(d => d.toLowerCase().includes(filter.toLowerCase()))) {
          score += 1.0;
        }
      }

      if (score > highestScore) {
        highestScore = score;
        bestRecipe = recipe;
      }
    }

    return bestRecipe ? { recipe: bestRecipe, score: highestScore } : null;
  }

  /**
   * Synthesize a custom, realistic breakfast recipe for arbitrary ingredient sets
   */
  synthesizeCustomRecipe(ingredients, queryText, dietaryFilters) {
    const mainNames = ingredients.map(i => i.charAt(0).toUpperCase() + i.slice(1));
    const hasEggs = ingredients.some(i => i.includes('egg'));
    const hasBread = ingredients.some(i => i.includes('bread') || i.includes('toast') || i.includes('tortilla'));
    const hasOats = ingredients.some(i => i.includes('oat'));
    const hasFruit = ingredients.some(i => i.includes('banana') || i.includes('apple') || i.includes('berr') || i.includes('mango'));
    const hasDairy = ingredients.some(i => i.includes('cheese') || i.includes('milk') || i.includes('yogurt') || i.includes('butter'));
    const hasVeggies = ingredients.some(i => i.includes('spinach') || i.includes('pepper') || i.includes('tomato') || i.includes('onion') || i.includes('mushroom'));

    let title = '';
    let category = 'savory';
    let image = '🍳';
    let prepTime = 5;
    let cookTime = 8;
    let calories = 350;
    let protein = '18g';
    let carbs = '30g';
    let fat = '14g';
    let description = '';
    const recipeIngredients = [];
    const steps = [];

    if (hasOats && (hasFruit || hasDairy || queryText.includes('sweet'))) {
      category = 'sweet';
      image = '🥣';
      title = `Custom Golden ${mainNames.slice(0, 2).join(' & ')} Breakfast Bowl`;
      description = `A warm, creamy morning oat creation infused with ${ingredients.join(', ')}, finished with a touch of natural sweetness.`;
      
      ingredients.forEach((ing, idx) => {
        let amount = 1;
        let unit = 'cup';
        let notes = '';
        if (ing.includes('oat')) { amount = 0.5; unit = 'cup'; notes = 'rolled oats'; }
        else if (ing.includes('milk') || ing.includes('yogurt')) { amount = 0.75; unit = 'cup'; }
        else if (ing.includes('banana') || ing.includes('apple')) { amount = 1; unit = 'sliced'; }
        else if (ing.includes('berr')) { amount = 0.5; unit = 'cup'; }
        else if (ing.includes('chia')) { amount = 1; unit = 'tbsp'; }
        else if (ing.includes('honey') || ing.includes('syrup')) { amount = 1; unit = 'tbsp'; }
        else if (ing.includes('cinnamon')) { amount = 0.5; unit = 'tsp'; }
        else { amount = 2; unit = 'tbsp'; }
        
        recipeIngredients.push({ name: ing.charAt(0).toUpperCase() + ing.slice(1), amount, unit, notes });
      });

      steps.push(
        { instruction: `In a saucepan or bowl, combine your oats with liquid and bring to a gentle simmer for 3 minutes.`, timerSeconds: 180, tip: 'Stir frequently to achieve that silky, creamy oatmeal texture.' },
        { instruction: `Fold in your ${ingredients.filter(i => !i.includes('oat') && !i.includes('milk')).join(' and ')}.`, timerSeconds: 60, tip: 'Adding fruit towards the end keeps the flavors vibrant.' },
        { instruction: `Transfer to your breakfast bowl and top with a sprinkle of nuts, cinnamon, or sweetener if available.`, timerSeconds: 0, tip: 'Serve warm and enjoy with your favorite morning beverage.' }
      );
      prepTime = 3;
      cookTime = 5;
      calories = 330;
      protein = '14g';
    } 
    else if (hasEggs) {
      category = 'savory';
      image = '🍳';
      title = `Artisan Sautéed ${mainNames.slice(0, 2).join(' & ')} Egg Delight`;
      description = `Fluffy scrambled or skillet-seared eggs blended with ${ingredients.join(', ')} for an energizing high-protein morning start.`;

      ingredients.forEach(ing => {
        let amount = 1;
        let unit = 'serving';
        let notes = '';
        if (ing.includes('egg')) { amount = 2; unit = 'large'; notes = 'whisked' }
        else if (ing.includes('cheese')) { amount = 0.33; unit = 'cup'; notes = 'shredded' }
        else if (ing.includes('spinach') || ing.includes('greens')) { amount = 1; unit = 'cup'; notes = 'fresh' }
        else if (ing.includes('bread') || ing.includes('toast')) { amount = 2; unit = 'slices'; notes = 'toasted' }
        else if (ing.includes('butter') || ing.includes('oil')) { amount = 1; unit = 'tbsp'; }
        else { amount = 0.5; unit = 'cup'; notes = 'chopped' }

        recipeIngredients.push({ name: ing.charAt(0).toUpperCase() + ing.slice(1), amount, unit, notes });
      });

      steps.push(
        { instruction: `Heat your skillet over medium-low heat with a little butter or oil. Sauté your vegetables or proteins until tender and fragrant.`, timerSeconds: 180, tip: 'Cooking over moderate heat prevents browning and keeps ingredients juicy.' },
        { instruction: `Whisk the eggs with a pinch of salt and black pepper, then pour gently into the skillet.`, timerSeconds: 90, tip: 'Use a spatula to gently sweep curds across the bottom for maximum fluffiness.' },
        { instruction: `Fold in the cheese and remaining toppings just before taking off heat so it melts into gooey perfection.`, timerSeconds: 45, tip: 'Residual heat will melt cheese without drying out the eggs.' },
        { instruction: `Plate warmly and serve immediately alongside crisp toast.`, timerSeconds: 0, tip: 'Garnish with fresh herbs or black pepper.' }
      );
      prepTime = 4;
      cookTime = 6;
      calories = 380;
      protein = '24g';
    } 
    else {
      category = 'savory';
      image = '🥪';
      title = `Crispy Skillet ${mainNames.slice(0, 3).join(' & ')} Brunch Melt`;
      description = `A golden pan-toasted skillet breakfast combining ${ingredients.join(', ')} for wholesome morning satisfaction.`;

      ingredients.forEach(ing => {
        recipeIngredients.push({
          name: ing.charAt(0).toUpperCase() + ing.slice(1),
          amount: 1,
          unit: 'portion',
          notes: 'prepped'
        });
      });

      steps.push(
        { instruction: `Prep your ingredients by chopping into bite-sized pieces.`, timerSeconds: 120, tip: 'Uniform pieces cook at the same rate!' },
        { instruction: `Heat a skillet with oil or butter and sear ingredients until golden and aromatic.`, timerSeconds: 240, tip: 'Allow a slight sear for deep caramelization and flavor.' },
        { instruction: `Season with salt, pepper, and your favorite breakfast spices, then serve crisp and hot.`, timerSeconds: 0, tip: 'Enjoy your custom morning dish!' }
      );
    }

    return {
      id: `custom-${Date.now()}`,
      title,
      subtitle: `Specially generated using your ${ingredients.length} available pantry items`,
      category,
      prepTime,
      cookTime,
      servings: 1,
      difficulty: 'Easy',
      calories,
      protein,
      carbs,
      fat,
      dietary: dietaryFilters.length > 0 ? dietaryFilters : ['Custom Creation', 'Fresh & Wholesome'],
      tags: [category, 'custom', 'quick'],
      matchIngredients: ingredients,
      image,
      description,
      ingredients: recipeIngredients,
      steps,
      substitutions: [
        { from: ingredients[0] || 'Base item', to: 'Any preferred pantry substitute' }
      ]
    };
  }

  /**
   * Handle ingredient substitution lookup
   */
  handleSubstitutionQuery(text) {
    for (const [key, subs] of Object.entries(INGREDIENT_SUBSTITUTIONS)) {
      if (text.includes(key)) {
        const titleCaseKey = key.charAt(0).toUpperCase() + key.slice(1);
        return {
          text: `🔄 **Substitutions for ${titleCaseKey}:**\n\nYou can easily replace **${titleCaseKey}** with:\n${subs.map(s => `• **${s}**`).join('\n')}\n\nWould you like me to adapt any recipe using one of these options?`,
          recipe: null,
          suggestions: [
            `Make my breakfast with ${subs[0]} 🍳`,
            "Give me a dairy-free recipe 🌱",
            "Show high protein options ⚡"
          ]
        };
      }
    }

    return {
      text: `🔄 What ingredient would you like to swap out? (e.g. *eggs, milk, butter, flour, sugar, cheese, or oats*). I can give you instant culinary substitutes for vegan, gluten-free, or keto diets!`,
      recipe: null,
      suggestions: [
        "What can I replace eggs with?",
        "Substitutes for milk?",
        "Substitutes for butter?",
        "Gluten-free flour alternatives?"
      ]
    };
  }

  /**
   * Attempt to extract structured recipe from LLM text
   */
  extractRecipeFromText(text, userText, activePantry) {
    if (!text || text.length < 50) return null;
    
    // Check if text has title, ingredients and steps
    const hasIngredients = /ingredients/i.test(text);
    const hasInstructions = /(steps|instructions|method|directions)/i.test(text);

    if (hasIngredients && hasInstructions) {
      return {
        id: `gemini-recipe-${Date.now()}`,
        title: text.split('\n')[0].replace(/^[#*\s]+/, '').replace(/[*#]/g, '').trim() || "Chef Sunny's Breakfast Creation",
        subtitle: 'Freshly generated by Live Gemini AI',
        category: 'custom',
        prepTime: 5,
        cookTime: 10,
        servings: 2,
        difficulty: 'Easy',
        calories: 360,
        protein: '20g',
        carbs: '30g',
        fat: '14g',
        dietary: ['AI Generated', 'Custom Recipe'],
        tags: ['custom', 'live-ai'],
        matchIngredients: activePantry,
        image: '✨',
        description: 'A customized morning recipe generated live just for you by Chef Sunny.',
        rawText: text,
        ingredients: activePantry.map(item => ({ name: item, amount: 1, unit: 'serving', notes: '' })),
        steps: [
          { instruction: 'Follow the live AI step-by-step instructions displayed in the conversation.', timerSeconds: 180, tip: 'Enjoy your custom breakfast!' }
        ],
        substitutions: []
      };
    }
    return null;
  }
}

// Global instance
window.breakfastAI = new BreakfastAIEngine();
