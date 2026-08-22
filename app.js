/**
 * SunnySide AI - Frontend Application Controller
 * Handles UI interactions, state management, chat rendering,
 * recipe card scaling, pantry management, and guided cooking mode.
 */

document.addEventListener('DOMContentLoaded', () => {
  // ── State Initialization ──────────────────────────────────────────
  const state = {
    activePantry: new Set(['Eggs', 'Bread', 'Avocado', 'Butter']),
    activeDietaryFilters: new Set(),
    savedFavorites: [],
    recipeServingsMap: new Map(),
    currentCookingRecipe: null,
    cookingStepIndex: 0,
    timerInterval: null,
    timerSecondsLeft: 0,
    timerTotalSeconds: 0,
    isTimerRunning: false,
    speechRecognition: null,
    isListening: false
  };

  // Load Saved Favorites from LocalStorage
  try {
    const rawFavs = localStorage.getItem('sunnyside_saved_recipes');
    if (rawFavs) {
      state.savedFavorites = JSON.parse(rawFavs);
    }
  } catch (e) {
    console.error('Failed to load favorites from localStorage', e);
  }

  // Load Theme Preference
  const savedTheme = localStorage.getItem('sunnyside_theme') || 'morning';
  if (savedTheme === 'candlelight') {
    document.body.classList.add('theme-candlelight');
    document.getElementById('theme-icon').textContent = '☀️';
  }

  // ── DOM References ────────────────────────────────────────────────
  const DOM = {
    // Theme & Modals
    themeToggleBtn: document.getElementById('theme-toggle-btn'),
    themeIcon: document.getElementById('theme-icon'),
    apiSettingsBtn: document.getElementById('api-settings-btn'),
    settingsModal: document.getElementById('settings-modal'),
    closeSettingsModal: document.getElementById('close-settings-modal'),
    geminiApiKeyInput: document.getElementById('gemini-api-key'),
    saveSettingsBtn: document.getElementById('save-settings-btn'),
    clearApiKeyBtn: document.getElementById('clear-api-key-btn'),
    headerFavBtn: document.getElementById('header-fav-btn'),
    favBadge: document.getElementById('fav-badge'),

    // Sidebar & Pantry
    tabBtnPantry: document.getElementById('tab-btn-pantry'),
    tabBtnFavorites: document.getElementById('tab-btn-favorites'),
    tabPantry: document.getElementById('tab-pantry'),
    tabFavorites: document.getElementById('tab-favorites'),
    favTabCount: document.getElementById('fav-tab-count'),
    activeIngredientTags: document.getElementById('active-ingredient-tags'),
    activePantryCount: document.getElementById('active-pantry-count'),
    clearAllPantryBtn: document.getElementById('clear-all-pantry-btn'),
    pantryCustomInput: document.getElementById('pantry-custom-input'),
    pantryAddBtn: document.getElementById('pantry-add-btn'),
    pantryCategoriesContainer: document.getElementById('pantry-categories-container'),
    findRecipesBtn: document.getElementById('find-recipes-btn'),
    surpriseRecipeBtn: document.getElementById('surprise-recipe-btn'),
    favoritesListContainer: document.getElementById('favorites-list-container'),

    // Dietary Filter Chips
    filterChips: document.querySelectorAll('.filter-chip'),

    // Chat
    chatMessages: document.getElementById('chat-messages'),
    chatForm: document.getElementById('chat-form'),
    chatInput: document.getElementById('chat-input'),
    sendMsgBtn: document.getElementById('send-msg-btn'),
    voiceInputBtn: document.getElementById('voice-input-btn'),
    clearChatBtn: document.getElementById('clear-chat-btn'),
    quickPromptBtns: document.querySelectorAll('.quick-prompt-btn'),
    brandHome: document.getElementById('brand-home'),

    // Cooking Mode Modal
    cookingModal: document.getElementById('cooking-modal'),
    closeCookingModal: document.getElementById('close-cooking-modal'),
    cookingModalEmoji: document.getElementById('cooking-modal-emoji'),
    cookingModalTitle: document.getElementById('cooking-modal-title'),
    cookingStepProgress: document.getElementById('cooking-step-progress'),
    cookingStepText: document.getElementById('cooking-step-text'),
    cookingStepTipBox: document.getElementById('cooking-step-tip-box'),
    cookingStepTip: document.getElementById('cooking-step-tip'),
    cookingTimerContainer: document.getElementById('cooking-timer-container'),
    timerProgressBar: document.getElementById('timer-progress-bar'),
    timerDisplay: document.getElementById('timer-display'),
    timerStartBtn: document.getElementById('timer-start-btn'),
    timerPauseBtn: document.getElementById('timer-pause-btn'),
    timerResetBtn: document.getElementById('timer-reset-btn'),
    cookingPrevBtn: document.getElementById('cooking-prev-btn'),
    cookingNextBtn: document.getElementById('cooking-next-btn'),

    // Toast Container
    toastContainer: document.getElementById('toast-container')
  };

  // ── Web Audio Synthesizer (Gentle Morning Chime) ───────────────────
  function playCompletionChime() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.14);
        gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.14);
        gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + i * 0.14 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.14);
        osc.stop(ctx.currentTime + i * 0.14 + 0.65);
      });
    } catch (e) {
      console.log('Audio chime error:', e);
    }
  }

  // ── Toast Notification Helper ─────────────────────────────────────
  function showToast(message, icon = '✨', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast-notice';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 320);
    }, duration);
  }

  // ── Pantry UI Manager ─────────────────────────────────────────────
  function renderPantryCategories() {
    DOM.pantryCategoriesContainer.innerHTML = '';

    for (const [key, category] of Object.entries(INGREDIENT_PANTRY_CATEGORIES)) {
      const section = document.createElement('div');
      section.className = 'category-section';

      const title = document.createElement('div');
      title.className = 'category-title';
      title.innerHTML = `<span>${category.icon}</span> ${category.name}`;
      section.appendChild(title);

      const grid = document.createElement('div');
      grid.className = 'pantry-pill-grid';

      category.items.forEach(item => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isSelected = isIngredientInPantry(item);
        btn.className = `pantry-item-btn ${isSelected ? 'selected' : ''}`;
        btn.dataset.item = item;
        btn.innerHTML = `${item} ${isSelected ? '✓' : '+'}`;

        btn.addEventListener('click', () => {
          togglePantryIngredient(item);
        });

        grid.appendChild(btn);
      });

      section.appendChild(grid);
      DOM.pantryCategoriesContainer.appendChild(section);
    }
  }

  function isIngredientInPantry(item) {
    const norm = item.toLowerCase();
    for (const p of state.activePantry) {
      if (p.toLowerCase() === norm) return true;
    }
    return false;
  }

  function togglePantryIngredient(item) {
    const normalizedItem = item.trim();
    if (!normalizedItem) return;

    let found = null;
    for (const p of state.activePantry) {
      if (p.toLowerCase() === normalizedItem.toLowerCase()) {
        found = p;
        break;
      }
    }

    if (found) {
      state.activePantry.delete(found);
      showToast(`Removed ${normalizedItem} from pantry`, '🗑️', 1800);
    } else {
      state.activePantry.add(normalizedItem);
      showToast(`Added ${normalizedItem} to pantry`, '✨', 1800);
    }

    updatePantryUI();
  }

  function updatePantryUI() {
    // Update count
    DOM.activePantryCount.textContent = state.activePantry.size;

    // Render active tags
    DOM.activeIngredientTags.innerHTML = '';
    if (state.activePantry.size === 0) {
      DOM.activeIngredientTags.innerHTML = `<span class="empty-tray-notice">✨ Select items below or type to add ingredients!</span>`;
    } else {
      state.activePantry.forEach(item => {
        const chip = document.createElement('div');
        chip.className = 'active-chip';
        chip.innerHTML = `
          <span>${item}</span>
          <button type="button" title="Remove ${item}" aria-label="Remove ${item}">×</button>
        `;
        chip.querySelector('button').addEventListener('click', (e) => {
          e.stopPropagation();
          togglePantryIngredient(item);
        });
        DOM.activeIngredientTags.appendChild(chip);
      });
    }

    // Update pill buttons states in categories
    document.querySelectorAll('.pantry-item-btn').forEach(btn => {
      const item = btn.dataset.item;
      if (isIngredientInPantry(item)) {
        btn.classList.add('selected');
        btn.innerHTML = `${item} ✓`;
      } else {
        btn.classList.remove('selected');
        btn.innerHTML = `${item} +`;
      }
    });
  }

  // ── Custom Ingredient Input Handler ───────────────────────────────
  function handleAddCustomIngredient() {
    const val = DOM.pantryCustomInput.value.trim();
    if (!val) return;

    // Check comma separated
    const parts = val.split(',').map(s => s.trim()).filter(Boolean);
    parts.forEach(p => {
      // Capitalize first letter
      const formatted = p.charAt(0).toUpperCase() + p.slice(1);
      state.activePantry.add(formatted);
    });

    DOM.pantryCustomInput.value = '';
    showToast(`Added ${parts.join(', ')} to your pantry`, '🥑', 2000);
    updatePantryUI();
  }

  DOM.pantryAddBtn.addEventListener('click', handleAddCustomIngredient);
  DOM.pantryCustomInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddCustomIngredient();
    }
  });

  DOM.clearAllPantryBtn.addEventListener('click', () => {
    if (state.activePantry.size === 0) return;
    state.activePantry.clear();
    updatePantryUI();
    showToast('Pantry cleared', '🧹', 2000);
  });

  // ── Dietary Filters Handlers ──────────────────────────────────────
  DOM.filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      if (state.activeDietaryFilters.has(filter)) {
        state.activeDietaryFilters.delete(filter);
        chip.classList.remove('active');
      } else {
        state.activeDietaryFilters.add(filter);
        chip.classList.add('active');
      }

      showToast(`Filter: ${Array.from(state.activeDietaryFilters).join(', ') || 'None'}`, '🥗', 2000);
    });
  });

  // ── Tab Switching ─────────────────────────────────────────────────
  function switchSidebarTab(tabName) {
    if (tabName === 'pantry') {
      DOM.tabBtnPantry.classList.add('active');
      DOM.tabBtnPantry.setAttribute('aria-selected', 'true');
      DOM.tabBtnFavorites.classList.remove('active');
      DOM.tabBtnFavorites.setAttribute('aria-selected', 'false');
      DOM.tabPantry.classList.add('active');
      DOM.tabFavorites.classList.remove('active');
    } else {
      DOM.tabBtnFavorites.classList.add('active');
      DOM.tabBtnFavorites.setAttribute('aria-selected', 'true');
      DOM.tabBtnPantry.classList.remove('active');
      DOM.tabBtnPantry.setAttribute('aria-selected', 'false');
      DOM.tabFavorites.classList.add('active');
      DOM.tabPantry.classList.remove('active');
      renderFavoritesList();
    }
  }

  DOM.tabBtnPantry.addEventListener('click', () => switchSidebarTab('pantry'));
  DOM.tabBtnFavorites.addEventListener('click', () => switchSidebarTab('favorites'));
  DOM.headerFavBtn.addEventListener('click', () => switchSidebarTab('favorites'));

  // ── Favorites Management ──────────────────────────────────────────
  function isRecipeSaved(recipeId) {
    return state.savedFavorites.some(r => r.id === recipeId);
  }

  function toggleSaveRecipe(recipe) {
    const idx = state.savedFavorites.findIndex(r => r.id === recipe.id);
    if (idx >= 0) {
      state.savedFavorites.splice(idx, 1);
      showToast(`Removed "${recipe.title}" from favorites`, '💔', 2000);
    } else {
      state.savedFavorites.push(recipe);
      showToast(`Saved "${recipe.title}" to favorites!`, '❤️', 2000);
    }

    localStorage.setItem('sunnyside_saved_recipes', JSON.stringify(state.savedFavorites));
    updateFavoritesUI();
  }

  function updateFavoritesUI() {
    const count = state.savedFavorites.length;
    DOM.favTabCount.textContent = count;
    if (count > 0) {
      DOM.favBadge.style.display = 'flex';
      DOM.favBadge.textContent = count;
    } else {
      DOM.favBadge.style.display = 'none';
    }

    // Re-render open favorite card buttons
    document.querySelectorAll('.btn-fav-toggle').forEach(btn => {
      const id = btn.dataset.recipeId;
      if (isRecipeSaved(id)) {
        btn.innerHTML = '❤️ Saved';
        btn.classList.add('saved');
      } else {
        btn.innerHTML = '🤍 Save to Favorites';
        btn.classList.remove('saved');
      }
    });

    if (DOM.tabFavorites.classList.contains('active')) {
      renderFavoritesList();
    }
  }

  function renderFavoritesList() {
    DOM.favoritesListContainer.innerHTML = '';
    if (state.savedFavorites.length === 0) {
      DOM.favoritesListContainer.innerHTML = `
        <div style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted);">
          <div style="font-size: 2.5rem; margin-bottom: 0.5rem;">🥞</div>
          <p style="font-weight: 600; color: var(--text-main); margin-bottom: 0.25rem;">No saved breakfasts yet</p>
          <p style="font-size: 0.8rem;">Tap the ❤️ button on any recipe card to keep it in your favorites collection!</p>
        </div>
      `;
      return;
    }

    state.savedFavorites.forEach(recipe => {
      const card = document.createElement('div');
      card.className = 'favorite-item-card';
      card.innerHTML = `
        <div class="fav-card-title">${recipe.image || '🍳'} ${recipe.title}</div>
        <div class="fav-card-meta">
          <span>⏱️ ${recipe.prepTime + recipe.cookTime} mins</span>
          <span>🔥 ${recipe.calories} kcal</span>
          <span>💪 ${recipe.protein}</span>
        </div>
        <button type="button" class="fav-remove-btn" title="Remove from favorites" aria-label="Remove from favorites">✕</button>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.classList.contains('fav-remove-btn')) return;
        // View recipe in chat & start cooking
        appendUserMessage(`Show recipe for ${recipe.title}`);
        renderBotResponse({
          text: `Here is your saved breakfast favorite: **${recipe.title}**! 🌟 Ready to start cooking?`,
          recipe: recipe,
          suggestions: [
            "Start cooking mode ⏱️",
            "What ingredients do I need? 🛒",
            "Suggest another breakfast 🥞"
          ]
        });
      });

      card.querySelector('.fav-remove-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSaveRecipe(recipe);
      });

      DOM.favoritesListContainer.appendChild(card);
    });
  }

  // ── Markdown & Formatting Helper ──────────────────────────────────
  function formatMarkdown(text) {
    if (!text) return '';
    
    let html = text
      // Escape basic HTML
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Headers
      .replace(/^### (.*$)/gim, '<h4 style="margin: 0.6rem 0 0.3rem; font-family: var(--font-display); font-size: 1rem; color: var(--text-main);">$1</h4>')
      .replace(/^## (.*$)/gim, '<h3 style="margin: 0.8rem 0 0.4rem; font-family: var(--font-display); font-size: 1.1rem; color: var(--text-main);">$1</h3>')
      // Bullet lists
      .replace(/^\s*[•\-\*]\s+(.*$)/gim, '<li>$1</li>')
      // Numbered lists
      .replace(/^\s*(\d+)\.\s+(.*$)/gim, '<li><strong>$1.</strong> $2</li>');

    // Wrap consecutive <li> into <ul>
    html = html.replace(/(<li>.*<\/li>(\n| )*)+/g, (match) => `<ul style="margin: 0.4rem 0 0.4rem 1.2rem; padding: 0;">${match}</ul>`);

    // Line breaks
    html = html.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');

    return html;
  }

  // Helper for fraction formatting in recipe scaling
  function formatIngredientAmount(amount) {
    if (!amount) return '';
    const rounded = Math.round(amount * 100) / 100;
    
    if (rounded === 0.25) return '1/4';
    if (rounded === 0.33) return '1/3';
    if (rounded === 0.5) return '1/2';
    if (rounded === 0.66 || rounded === 0.67) return '2/3';
    if (rounded === 0.75) return '3/4';
    if (rounded === 1.5) return '1 ½';
    if (rounded === 2.5) return '2 ½';
    
    return rounded.toString();
  }

  // ── Recipe Card Component Generator ───────────────────────────────
  function createRecipeCardElement(recipe) {
    const card = document.createElement('div');
    card.className = 'recipe-embed-card';
    card.dataset.recipeId = recipe.id;

    // Servings state
    const currentServings = state.recipeServingsMap.get(recipe.id) || recipe.servings || 1;
    const baseServings = recipe.servings || 1;
    const ratio = currentServings / baseServings;

    // Dietary badges HTML
    const dietaryBadgesHtml = (recipe.dietary || [])
      .map(d => `<span style="background: var(--bg-surface); padding: 2px 8px; border-radius: var(--radius-full); font-size: 0.7rem; font-weight: 600; color: var(--accent-sage); border: 1px solid rgba(95, 143, 123, 0.2);">${d}</span>`)
      .join(' ');

    // Ingredients checklist HTML
    const ingredientsHtml = (recipe.ingredients || []).map((ing, idx) => {
      const scaledAmount = ing.amount ? formatIngredientAmount(ing.amount * ratio) : '';
      const unit = ing.unit || '';
      const notes = ing.notes ? `<em style="color: var(--text-muted);">(${ing.notes})</em>` : '';
      return `
        <li class="ing-item" data-idx="${idx}">
          <input type="checkbox" class="ing-checkbox" id="chk-${recipe.id}-${idx}">
          <label for="chk-${recipe.id}-${idx}" style="cursor: pointer; flex: 1;">
            <strong>${scaledAmount} ${unit}</strong> ${ing.name} ${notes}
          </label>
        </li>
      `;
    }).join('');

    // Steps list HTML
    const stepsHtml = (recipe.steps || []).map((step, idx) => {
      const tipHtml = step.tip ? `
        <div class="step-tip">
          <span>💡</span> <span>${step.tip}</span>
        </div>
      ` : '';

      const timerBtnHtml = step.timerSeconds > 0 ? `
        <button type="button" class="step-timer-btn" data-seconds="${step.timerSeconds}" data-step-idx="${idx}">
          ⏱️ Timer: ${Math.floor(step.timerSeconds / 60)}m ${step.timerSeconds % 60 ? (step.timerSeconds % 60) + 's' : ''}
        </button>
      ` : '';

      return `
        <li class="step-card">
          <div class="step-num">${idx + 1}</div>
          <div class="step-body">
            <div>${step.instruction}</div>
            ${tipHtml}
            ${timerBtnHtml}
          </div>
        </li>
      `;
    }).join('');

    // Substitutions HTML
    let substitutionsHtml = '';
    if (recipe.substitutions && recipe.substitutions.length > 0) {
      substitutionsHtml = `
        <div style="background: var(--accent-honey-soft); border: 1px dashed var(--accent-honey); border-radius: var(--radius-md); padding: 0.75rem 0.9rem; font-size: 0.8rem;">
          <strong style="color: var(--accent-honey); display: flex; align-items: center; gap: 0.3rem; margin-bottom: 0.3rem;">
            <span>🔄</span> Chef Substitutions & Swaps:
          </strong>
          <ul style="margin: 0; padding-left: 1.1rem; color: var(--text-body);">
            ${recipe.substitutions.map(s => `<li>Swap <strong>${s.from}</strong> with <em>${s.to}</em></li>`).join('')}
          </ul>
        </div>
      `;
    }

    const isSaved = isRecipeSaved(recipe.id);

    card.innerHTML = `
      <div class="recipe-hero-banner">
        <div class="recipe-hero-title-group">
          <div style="display: flex; align-items: center; gap: 0.4rem; margin-bottom: 0.3rem; flex-wrap: wrap;">
            ${dietaryBadgesHtml}
          </div>
          <h3 class="recipe-hero-title">${recipe.title}</h3>
          <p class="recipe-hero-subtitle">${recipe.subtitle || recipe.description || ''}</p>
        </div>
        <div class="recipe-hero-badge">${recipe.image || '🍳'}</div>
      </div>

      <div class="recipe-macro-ribbon">
        <div class="macro-item">
          <span class="macro-label">Prep Time</span>
          <span class="macro-val">⏱️ ${recipe.prepTime || 5} min</span>
        </div>
        <div class="macro-item">
          <span class="macro-label">Cook Time</span>
          <span class="macro-val">🔥 ${recipe.cookTime || 8} min</span>
        </div>
        <div class="macro-item">
          <span class="macro-label">Calories</span>
          <span class="macro-val">${Math.round((recipe.calories || 340) * ratio)} kcal</span>
        </div>
        <div class="macro-item">
          <span class="macro-label">Protein</span>
          <span class="macro-val" style="color: var(--accent-honey);">${recipe.protein || '18g'}</span>
        </div>
      </div>

      <div class="recipe-card-content">
        <!-- Serving size adjustment -->
        <div class="recipe-serving-bar">
          <div class="serving-label">
            <span>👥</span> Servings:
          </div>
          <div class="serving-stepper">
            <button type="button" class="stepper-btn btn-serve-minus" title="Decrease servings" aria-label="Decrease servings">−</button>
            <span class="stepper-val servings-count">${currentServings}</span>
            <button type="button" class="stepper-btn btn-serve-plus" title="Increase servings" aria-label="Increase servings">+</button>
          </div>
        </div>

        <!-- Ingredients Section -->
        <div>
          <div class="recipe-section-title">
            <span>🧺</span> Ingredients Checklist
          </div>
          <ul class="recipe-ingredients-list" style="margin-top: 0.6rem;">
            ${ingredientsHtml}
          </ul>
        </div>

        <!-- Steps Section -->
        <div>
          <div class="recipe-section-title">
            <span>👨‍🍳</span> Recipe Preparation Steps
          </div>
          <ul class="recipe-steps-list" style="margin-top: 0.6rem;">
            ${stepsHtml}
          </ul>
        </div>

        ${substitutionsHtml}

        <!-- Actions -->
        <div class="recipe-card-actions">
          <button type="button" class="recipe-action-btn primary btn-start-cooking">
            <span>⏱️</span> Start Guided Cooking
          </button>
          <button type="button" class="recipe-action-btn btn-fav-toggle ${isSaved ? 'saved' : ''}" data-recipe-id="${recipe.id}">
            ${isSaved ? '❤️ Saved' : '🤍 Save to Favorites'}
          </button>
          <button type="button" class="recipe-action-btn btn-copy-recipe">
            <span>📋</span> Copy
          </button>
          <button type="button" class="recipe-action-btn btn-print-recipe">
            <span>🖨️</span> Print
          </button>
        </div>
      </div>
    `;

    // ── Event Handlers inside Recipe Card ──
    
    // Checkbox toggles
    card.querySelectorAll('.ing-checkbox').forEach(chk => {
      chk.addEventListener('change', () => {
        const item = chk.closest('.ing-item');
        if (chk.checked) {
          item.classList.add('checked');
        } else {
          item.classList.remove('checked');
        }
      });
    });

    // Serving Steppers
    card.querySelector('.btn-serve-minus').addEventListener('click', () => {
      const cur = state.recipeServingsMap.get(recipe.id) || recipe.servings || 1;
      if (cur > 1) {
        state.recipeServingsMap.set(recipe.id, cur - 1);
        reRenderCard(card, recipe);
      }
    });

    card.querySelector('.btn-serve-plus').addEventListener('click', () => {
      const cur = state.recipeServingsMap.get(recipe.id) || recipe.servings || 1;
      if (cur < 12) {
        state.recipeServingsMap.set(recipe.id, cur + 1);
        reRenderCard(card, recipe);
      }
    });

    // Start Guided Cooking
    card.querySelector('.btn-start-cooking').addEventListener('click', () => {
      openGuidedCookingMode(recipe, 0);
    });

    // In-step timer clicks
    card.querySelectorAll('.step-timer-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const stepIdx = parseInt(btn.dataset.stepIdx, 10);
        openGuidedCookingMode(recipe, stepIdx);
      });
    });

    // Save Favorite
    card.querySelector('.btn-fav-toggle').addEventListener('click', () => {
      toggleSaveRecipe(recipe);
    });

    // Copy Recipe
    card.querySelector('.btn-copy-recipe').addEventListener('click', () => {
      copyRecipeToClipboard(recipe, currentServings);
    });

    // Print Recipe
    card.querySelector('.btn-print-recipe').addEventListener('click', () => {
      window.print();
    });

    return card;
  }

  function reRenderCard(oldCard, recipe) {
    const newCard = createRecipeCardElement(recipe);
    oldCard.replaceWith(newCard);
  }

  function copyRecipeToClipboard(recipe, servings = 1) {
    const ratio = servings / (recipe.servings || 1);
    let text = `🍳 ${recipe.title}\n`;
    text += `Subtitle: ${recipe.subtitle || ''}\n`;
    text += `Servings: ${servings} | Prep: ${recipe.prepTime}m | Cook: ${recipe.cookTime}m | Calories: ${Math.round((recipe.calories || 340) * ratio)} kcal | Protein: ${recipe.protein}\n\n`;
    
    text += `🧺 INGREDIENTS:\n`;
    (recipe.ingredients || []).forEach(ing => {
      const amt = ing.amount ? formatIngredientAmount(ing.amount * ratio) : '';
      text += `• ${amt} ${ing.unit || ''} ${ing.name} ${ing.notes ? `(${ing.notes})` : ''}\n`;
    });

    text += `\n👨‍🍳 INSTRUCTIONS:\n`;
    (recipe.steps || []).forEach((s, idx) => {
      text += `${idx + 1}. ${s.instruction}\n`;
      if (s.tip) text += `   💡 Chef Tip: ${s.tip}\n`;
    });

    text += `\nCreated with SunnySide AI ☀️`;

    navigator.clipboard.writeText(text).then(() => {
      showToast('Recipe copied to clipboard!', '📋', 2200);
    }).catch(() => {
      showToast('Copied text to clipboard', '📋', 2000);
    });
  }

  // ── Chat Rendering Engine ─────────────────────────────────────────
  function appendUserMessage(text) {
    const row = document.createElement('div');
    row.className = 'message-row user';
    row.innerHTML = `
      <div class="msg-avatar">👤</div>
      <div class="msg-bubble">
        <p>${formatMarkdown(text)}</p>
      </div>
    `;
    DOM.chatMessages.appendChild(row);
    scrollChatToBottom();
  }

  function createTypingIndicator() {
    const row = document.createElement('div');
    row.className = 'message-row bot typing-indicator-row';
    row.innerHTML = `
      <div class="msg-avatar">👨‍🍳</div>
      <div class="msg-bubble typing-bubble">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    DOM.chatMessages.appendChild(row);
    scrollChatToBottom();
    return row;
  }

  function renderBotResponse(responsePayload) {
    // Remove typing indicator if present
    document.querySelectorAll('.typing-indicator-row').forEach(el => el.remove());

    const row = document.createElement('div');
    row.className = 'message-row bot';

    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar';
    avatar.textContent = '👨‍🍳';

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';

    // Markdown text
    const textP = document.createElement('div');
    textP.innerHTML = formatMarkdown(responsePayload.text);
    bubble.appendChild(textP);

    // If recipe is attached, embed rich card
    if (responsePayload.recipe) {
      const recipeCard = createRecipeCardElement(responsePayload.recipe);
      bubble.appendChild(recipeCard);
    }

    // If suggestions are provided, render suggestion chips
    if (responsePayload.suggestions && responsePayload.suggestions.length > 0) {
      const tray = document.createElement('div');
      tray.className = 'chat-suggestions-tray';
      responsePayload.suggestions.forEach(sugg => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'suggestion-pill';
        chip.textContent = sugg;
        chip.addEventListener('click', () => {
          handleUserSubmit(sugg);
        });
        tray.appendChild(chip);
      });
      bubble.appendChild(tray);
    }

    row.appendChild(avatar);
    row.appendChild(bubble);
    DOM.chatMessages.appendChild(row);
    scrollChatToBottom();
  }

  function scrollChatToBottom() {
    DOM.chatMessages.scrollTop = DOM.chatMessages.scrollHeight;
  }

  // ── Send Message Controller ───────────────────────────────────────
  async function handleUserSubmit(overrideText = null) {
    const rawText = overrideText !== null ? overrideText : DOM.chatInput.value.trim();
    if (!rawText) return;

    if (overrideText === null) {
      DOM.chatInput.value = '';
    }

    appendUserMessage(rawText);

    // Show animated typing indicator
    const typingIndicator = createTypingIndicator();

    try {
      // Process through SunnySide AI Engine
      const pantryArr = Array.from(state.activePantry);
      const dietaryArr = Array.from(state.activeDietaryFilters);
      
      const response = await window.breakfastAI.processUserMessage(rawText, pantryArr, dietaryArr);
      
      // Artificial subtle delay for realistic AI thinking animation
      setTimeout(() => {
        typingIndicator.remove();
        renderBotResponse(response);
      }, 450);

    } catch (err) {
      console.error('AI Error:', err);
      typingIndicator.remove();
      renderBotResponse({
        text: `Oops! I had a little hiccup in the kitchen: ${err.message}. Please try again! 🍳`,
        recipe: null,
        suggestions: ["Suggest another breakfast 🥞", "I have eggs and toast 🥪"]
      });
    }
  }

  DOM.chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleUserSubmit();
  });

  DOM.sendMsgBtn.addEventListener('click', (e) => {
    e.preventDefault();
    handleUserSubmit();
  });

  // ── Quick Prompts & CTA Actions ───────────────────────────────────
  DOM.quickPromptBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const prompt = btn.dataset.prompt;
      handleUserSubmit(prompt);
    });
  });

  DOM.findRecipesBtn.addEventListener('click', () => {
    if (state.activePantry.size === 0) {
      handleUserSubmit("Suggest a delicious breakfast recipe with pantry staples");
    } else {
      const items = Array.from(state.activePantry).join(', ');
      handleUserSubmit(`I have ${items}. What breakfast can I make with these?`);
    }
  });

  DOM.surpriseRecipeBtn.addEventListener('click', () => {
    handleUserSubmit("Surprise me with a cozy breakfast dish! ✨");
  });

  DOM.clearChatBtn.addEventListener('click', () => {
    DOM.chatMessages.innerHTML = '';
    renderWelcomeMessage();
    showToast('Chat history cleared', '🧹', 2000);
  });

  DOM.brandHome.addEventListener('click', () => {
    handleUserSubmit("Good morning Chef Sunny! What's on today's breakfast menu? ☀️");
  });

  // ── Guided Cooking Mode Modal Controller ──────────────────────────
  function openGuidedCookingMode(recipe, stepIndex = 0) {
    state.currentCookingRecipe = recipe;
    state.cookingStepIndex = Math.max(0, Math.min(stepIndex, (recipe.steps || []).length - 1));

    DOM.cookingModalEmoji.textContent = recipe.image || '🍳';
    DOM.cookingModalTitle.textContent = recipe.title;
    
    updateCookingStepDisplay();
    DOM.cookingModal.classList.add('active');
  }

  function closeGuidedCookingMode() {
    stopTimer();
    DOM.cookingModal.classList.remove('active');
  }

  DOM.closeCookingModal.addEventListener('click', closeGuidedCookingMode);
  DOM.cookingModal.addEventListener('click', (e) => {
    if (e.target === DOM.cookingModal) closeGuidedCookingMode();
  });

  function updateCookingStepDisplay() {
    const recipe = state.currentCookingRecipe;
    if (!recipe || !recipe.steps || recipe.steps.length === 0) return;

    const totalSteps = recipe.steps.length;
    const currentStep = recipe.steps[state.cookingStepIndex];

    DOM.cookingStepProgress.textContent = `Step ${state.cookingStepIndex + 1} of ${totalSteps}`;
    DOM.cookingStepText.textContent = currentStep.instruction;

    if (currentStep.tip) {
      DOM.cookingStepTipBox.style.display = 'block';
      DOM.cookingStepTip.textContent = `💡 Chef Tip: ${currentStep.tip}`;
    } else {
      DOM.cookingStepTipBox.style.display = 'none';
    }

    // Timer setup
    stopTimer();
    if (currentStep.timerSeconds && currentStep.timerSeconds > 0) {
      DOM.cookingTimerContainer.style.display = 'flex';
      setupStepTimer(currentStep.timerSeconds);
    } else {
      DOM.cookingTimerContainer.style.display = 'none';
    }

    // Navigation buttons state
    DOM.cookingPrevBtn.disabled = state.cookingStepIndex === 0;
    DOM.cookingPrevBtn.style.opacity = state.cookingStepIndex === 0 ? '0.4' : '1';

    if (state.cookingStepIndex === totalSteps - 1) {
      DOM.cookingNextBtn.innerHTML = '🎉 Finish & Enjoy!';
    } else {
      DOM.cookingNextBtn.innerHTML = 'Next Step →';
    }
  }

  DOM.cookingPrevBtn.addEventListener('click', () => {
    if (state.cookingStepIndex > 0) {
      state.cookingStepIndex--;
      updateCookingStepDisplay();
    }
  });

  DOM.cookingNextBtn.addEventListener('click', () => {
    const totalSteps = (state.currentCookingRecipe.steps || []).length;
    if (state.cookingStepIndex < totalSteps - 1) {
      state.cookingStepIndex++;
      updateCookingStepDisplay();
    } else {
      // Completed recipe!
      playCompletionChime();
      showToast(`Bon Appétit! You made ${state.currentCookingRecipe.title}! 🥞✨`, '🌟', 4000);
      closeGuidedCookingMode();
    }
  });

  // ── Step Countdown Timer Logic ────────────────────────────────────
  function setupStepTimer(seconds) {
    state.timerTotalSeconds = seconds;
    state.timerSecondsLeft = seconds;
    state.isTimerRunning = false;

    updateTimerDisplay();
    DOM.timerStartBtn.classList.add('active');
    DOM.timerPauseBtn.classList.remove('active');
  }

  function updateTimerDisplay() {
    const mins = Math.floor(state.timerSecondsLeft / 60);
    const secs = state.timerSecondsLeft % 60;
    DOM.timerDisplay.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    // Update SVG progress ring (circumference is 2 * pi * 60 ~= 377)
    const circumference = 377;
    const progress = state.timerTotalSeconds > 0 ? (state.timerSecondsLeft / state.timerTotalSeconds) : 0;
    const offset = circumference * (1 - progress);
    DOM.timerProgressBar.style.strokeDashoffset = offset;
  }

  function startTimer() {
    if (state.isTimerRunning) return;
    state.isTimerRunning = true;
    DOM.timerStartBtn.classList.add('active');
    DOM.timerPauseBtn.classList.remove('active');

    state.timerInterval = setInterval(() => {
      if (state.timerSecondsLeft > 0) {
        state.timerSecondsLeft--;
        updateTimerDisplay();

        if (state.timerSecondsLeft === 0) {
          stopTimer();
          playCompletionChime();
          showToast('Timer finished! Step complete! 🔔', '⏰', 3500);
        }
      } else {
        stopTimer();
      }
    }, 1000);
  }

  function pauseTimer() {
    state.isTimerRunning = false;
    clearInterval(state.timerInterval);
    DOM.timerStartBtn.classList.remove('active');
    DOM.timerPauseBtn.classList.add('active');
  }

  function resetTimer() {
    pauseTimer();
    state.timerSecondsLeft = state.timerTotalSeconds;
    updateTimerDisplay();
    DOM.timerPauseBtn.classList.remove('active');
  }

  function stopTimer() {
    state.isTimerRunning = false;
    clearInterval(state.timerInterval);
  }

  DOM.timerStartBtn.addEventListener('click', startTimer);
  DOM.timerPauseBtn.addEventListener('click', pauseTimer);
  DOM.timerResetBtn.addEventListener('click', resetTimer);

  // ── Voice Input Simulation / Web Speech Recognition ───────────────
  function initSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      state.speechRecognition = new SpeechRecognition();
      state.speechRecognition.continuous = false;
      state.speechRecognition.interimResults = false;
      state.speechRecognition.lang = 'en-US';

      state.speechRecognition.onstart = () => {
        state.isListening = true;
        DOM.voiceInputBtn.classList.add('recording');
        DOM.chatInput.placeholder = 'Listening for your breakfast craving...';
        showToast('Listening... Speak your ingredients', '🎙️', 2000);
      };

      state.speechRecognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        DOM.chatInput.value = transcript;
        handleUserSubmit(transcript);
      };

      state.speechRecognition.onerror = (event) => {
        console.warn('Speech recognition error:', event.error);
        state.isListening = false;
        DOM.voiceInputBtn.classList.remove('recording');
        DOM.chatInput.placeholder = "Ask Chef Sunny anything or list what's in your fridge...";
      };

      state.speechRecognition.onend = () => {
        state.isListening = false;
        DOM.voiceInputBtn.classList.remove('recording');
        DOM.chatInput.placeholder = "Ask Chef Sunny anything or list what's in your fridge...";
      };
    }
  }

  initSpeechRecognition();

  DOM.voiceInputBtn.addEventListener('click', () => {
    if (state.speechRecognition) {
      if (!state.isListening) {
        try {
          state.speechRecognition.start();
        } catch (e) {
          console.warn('Could not start recognition', e);
        }
      } else {
        state.speechRecognition.stop();
      }
    } else {
      // Fallback demo speech simulation
      const samplePrompts = [
        "I have eggs, cheddar cheese, and spinach. What can I cook?",
        "Make me a quick sweet pancake breakfast in 10 minutes",
        "Suggest a high-protein vegan breakfast smoothie bowl"
      ];
      const randomPrompt = samplePrompts[Math.floor(Math.random() * samplePrompts.length)];
      DOM.chatInput.value = randomPrompt;
      showToast('Voice simulated: Added prompt to input', '🎙️', 2000);
    }
  });

  // ── Theme Switcher ────────────────────────────────────────────────
  DOM.themeToggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('theme-candlelight');
    if (isDark) {
      DOM.themeIcon.textContent = '☀️';
      localStorage.setItem('sunnyside_theme', 'candlelight');
      showToast('Cozy Candlelight Mode enabled 🕯️', '🌙', 1800);
    } else {
      DOM.themeIcon.textContent = '🌙';
      localStorage.setItem('sunnyside_theme', 'morning');
      showToast('Soft Morning Glow enabled ☀️', '🌅', 1800);
    }
  });

  // ── AI Settings Modal ─────────────────────────────────────────────
  DOM.apiSettingsBtn.addEventListener('click', () => {
    DOM.geminiApiKeyInput.value = window.breakfastAI.getApiKey();
    DOM.settingsModal.classList.add('active');
  });

  DOM.closeSettingsModal.addEventListener('click', () => {
    DOM.settingsModal.classList.remove('active');
  });

  DOM.settingsModal.addEventListener('click', (e) => {
    if (e.target === DOM.settingsModal) DOM.settingsModal.classList.remove('active');
  });

  DOM.saveSettingsBtn.addEventListener('click', () => {
    const key = DOM.geminiApiKeyInput.value.trim();
    window.breakfastAI.setApiKey(key);
    DOM.settingsModal.classList.remove('active');
    if (key) {
      showToast('Gemini API Key saved! Live generative AI activated ✨', '🤖', 3000);
    } else {
      showToast('Using local intelligent breakfast engine 🍳', '✨', 2500);
    }
  });

  DOM.clearApiKeyBtn.addEventListener('click', () => {
    window.breakfastAI.setApiKey('');
    DOM.geminiApiKeyInput.value = '';
    DOM.settingsModal.classList.remove('active');
    showToast('API key removed. Running local culinary generator.', 'ℹ️', 2500);
  });

  // ── Welcome Message ───────────────────────────────────────────────
  function renderWelcomeMessage() {
    renderBotResponse({
      text: `Good morning! ☀️ I'm **Chef Sunny**, your personal AI breakfast chef.\n\nTell me what ingredients you have in your kitchen, pick items from the **Pantry Panel** on the left, or pick one of the quick morning vibes above.\n\nWhat are you craving to start your day? 🥞🍳🥑`,
      recipe: null,
      suggestions: [
        "I have eggs, cheese and bread 🥪",
        "Quick 5-minute sweet breakfast 🫐",
        "High protein breakfast without eggs 🥣",
        "Surprise me with a cozy breakfast ✨"
      ]
    });
  }

  // ── App Startup ───────────────────────────────────────────────────
  renderPantryCategories();
  updatePantryUI();
  updateFavoritesUI();
  renderWelcomeMessage();
});
