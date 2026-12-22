const recipes = [
  {
    id: 'gold-rush', name: 'Gold Rush', category: 'Whiskey', style: 'SOUR', time: 5,
    description: 'Bourbon meets honey and lemon in this easygoing modern classic.',
    image: 'artwork/gold-rush.svg',
    ingredients: [{ name: 'Bourbon', amount: 60 }, { name: 'Fresh lemon juice', amount: 22.5 }, { name: 'Honey syrup', amount: 22.5 }],
    glass: 'Double rocks glass', garnish: 'Lemon wheel',
    method: ['Add bourbon, lemon juice, and honey syrup to a shaker.', 'Fill with ice and shake hard for 10–12 seconds until frosty.', 'Strain over fresh ice in a rocks glass. Garnish with a lemon wheel.'],
    technique: 'Shake · Strain over fresh ice'
  },
  {
    id: 'classic-martini', name: 'Dry Martini', category: 'Gin', style: 'STIRRED', time: 4,
    description: 'A crisp, elegant classic. Keep it cold, clean, and beautifully simple.',
    image: 'artwork/dry-martini.svg',
    ingredients: [{ name: 'London dry gin', amount: 60 }, { name: 'Dry vermouth', amount: 10 }, { name: 'Orange bitters', amount: 1 }],
    glass: 'Chilled coupe or Nick & Nora', garnish: 'Lemon twist or green olive',
    method: ['Chill your glass while you prepare the drink.', 'Add gin, vermouth, and bitters to a mixing glass filled with ice.', 'Stir smoothly for 20–30 seconds. Strain into the chilled glass and garnish.'],
    technique: 'Stir · Strain up'
  },
  {
    id: 'daiquiri', name: 'Daiquiri', category: 'Rum', style: 'SOUR', time: 5,
    description: 'White rum, lime, and sugar in perfect, bright balance.',
    image: 'artwork/daiquiri.svg',
    ingredients: [{ name: 'White rum', amount: 60 }, { name: 'Fresh lime juice', amount: 25 }, { name: 'Simple syrup', amount: 15 }],
    glass: 'Chilled coupe', garnish: 'Lime wheel',
    method: ['Add rum, lime juice, and simple syrup to a shaker.', 'Fill with ice and shake vigorously for 10–12 seconds.', 'Double-strain into a chilled coupe. Garnish with a lime wheel.'],
    technique: 'Shake · Double-strain up'
  },
  {
    id: 'paloma', name: 'Paloma', category: 'Tequila', style: 'REFRESHING', time: 4,
    description: 'Tequila and lively grapefruit, with a bright, salty edge.',
    image: 'artwork/paloma.svg',
    ingredients: [{ name: 'Blanco tequila', amount: 50 }, { name: 'Fresh lime juice', amount: 15 }, { name: 'Grapefruit soda', amount: 100 }, { name: 'Fine sea salt', amount: 1 }],
    glass: 'Highball', garnish: 'Grapefruit wedge',
    method: ['Add tequila, lime juice, and a pinch of salt to a highball glass.', 'Fill the glass with ice and top with grapefruit soda.', 'Stir gently to combine. Garnish with a grapefruit wedge.'],
    technique: 'Build · Gentle lift'
  },
  {
    id: 'negroni', name: 'Negroni', category: 'Gin', style: 'BITTER & BOLD', time: 3,
    description: 'Equal parts gin, bittersweet aperitivo, and vermouth. Nothing more.',
    image: 'artwork/negroni.svg',
    ingredients: [{ name: 'London dry gin', amount: 30 }, { name: 'Campari', amount: 30 }, { name: 'Sweet vermouth', amount: 30 }],
    glass: 'Rocks glass', garnish: 'Orange peel',
    method: ['Add gin, Campari, and sweet vermouth to a mixing glass.', 'Fill with ice and stir for about 20 seconds until well chilled.', 'Strain over a large ice cube. Express an orange peel over the top.'],
    technique: 'Stir · Pour over a large cube'
  },
  {
    id: 'whiskey-sour', name: 'Whiskey Sour', category: 'Whiskey', style: 'SOUR', time: 5,
    description: 'A timeless whiskey sour: lemon, a touch of sweetness, and a silky finish.',
    image: 'artwork/whiskey-sour.svg',
    ingredients: [{ name: 'Bourbon', amount: 60 }, { name: 'Fresh lemon juice', amount: 25 }, { name: 'Simple syrup', amount: 20 }, { name: 'Egg white', amount: 20, optional: true }],
    glass: 'Rocks glass or coupe', garnish: 'Angostura bitters',
    method: ['Add bourbon, lemon, syrup, and optional egg white to a shaker.', 'Without ice, shake for 10 seconds to build a soft foam.', 'Add ice and shake again until chilled. Strain into a rocks glass over fresh ice.'],
    technique: 'Dry shake · Shake with ice'
  }
];

const initialInventory = ['Bourbon', 'London dry gin', 'White rum', 'Blanco tequila', 'Fresh lemon juice', 'Fresh lime juice', 'Simple syrup', 'Honey syrup'];
const ingredientCatalog = [...new Set(recipes.flatMap(recipe => recipe.ingredients.map(item => item.name)))].sort();
const state = {
  category: 'All',
  search: '',
  ingredientMode: false,
  inventory: loadJSON('mixo-inventory', initialInventory.map((name, index) => ({ id: `seed-${index}`, name, type: guessType(name) }))),
  saved: loadJSON('mixo-saved', []),
  photo: null
};
let toastTimer;

function loadJSON(key, fallback) {
  try {
    const stored = JSON.parse(localStorage.getItem(key));
    return Array.isArray(stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}
function persist() {
  localStorage.setItem('mixo-inventory', JSON.stringify(state.inventory));
  localStorage.setItem('mixo-saved', JSON.stringify(state.saved));
}
function guessType(name) {
  if (/juice|syrup|soda|water|tonic/i.test(name)) return 'Mixer';
  if (/lemon|lime|orange|grapefruit|olive|salt/i.test(name)) return 'Fruit & garnish';
  if (/campari|vermouth|bitters/i.test(name)) return 'Liqueur';
  if (/gin|rum|bourbon|whisk|tequila|vodka|brandy/i.test(name)) return 'Spirit';
  return 'Other';
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}
function imageFor(recipe) {
  return recipe.customImage || recipe.image;
}
function isSaved(id) {
  return state.saved.includes(id);
}
function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}
function recipeMatches(recipe) {
  const have = state.inventory.map(item => normalize(item.name));
  return recipe.ingredients.filter(item => !item.optional && have.some(name => name === normalize(item.name))).length;
}
function isMakeable(recipe) {
  return recipeMatches(recipe) === recipe.ingredients.filter(item => !item.optional).length;
}
function visibleRecipes() {
  let list = recipes.filter(recipe => {
    const matchesCategory = state.category === 'All' || recipe.category === state.category;
    const search = `${recipe.name} ${recipe.category} ${recipe.description} ${recipe.ingredients.map(item => item.name).join(' ')}`.toLowerCase();
    return matchesCategory && search.includes(state.search.toLowerCase());
  });
  if (state.ingredientMode) list = list.filter(recipe => recipeMatches(recipe) > 0).sort((a, b) => recipeMatches(b) - recipeMatches(a));
  return list;
}
function recipeCard(recipe) {
  const ready = isMakeable(recipe);
  return `<article class="recipe-card">
    <div class="recipe-image-wrap" data-open-recipe="${recipe.id}" role="button" tabindex="0" aria-label="View ${escapeHTML(recipe.name)} recipe">
      <img class="recipe-image" src="${escapeHTML(imageFor(recipe))}" alt="${escapeHTML(recipe.name)} cocktail" loading="lazy" onerror="this.style.opacity='.18'">
      <span class="recipe-type">${escapeHTML(recipe.style)}</span>
      <button class="save-button ${isSaved(recipe.id) ? 'saved' : ''}" data-save="${recipe.id}" aria-label="${isSaved(recipe.id) ? 'Remove from saved' : 'Save'} ${escapeHTML(recipe.name)}">${isSaved(recipe.id) ? '♥' : '♡'}</button>
    </div>
    <div class="recipe-card-body">
      <div class="recipe-title-row"><h3 class="recipe-title" data-open-recipe="${recipe.id}">${escapeHTML(recipe.name)}</h3><span class="recipe-time">◷ ${recipe.time} MIN</span></div>
      <p class="recipe-desc">${escapeHTML(recipe.description)}</p>
      <div class="recipe-card-foot"><span>${recipe.ingredients.length} INGREDIENTS</span><span class="${ready ? 'match-badge' : ''}">${ready ? '✓ READY TO MAKE' : `${recipe.category.toUpperCase()}`}</span></div>
    </div>
  </article>`;
}
function renderRecipes() {
  const list = visibleRecipes();
  document.querySelector('#recipe-grid').innerHTML = list.map(recipeCard).join('');
  document.querySelector('#recipe-empty').hidden = list.length > 0;
  document.querySelector('#recipe-count').textContent = String(recipes.length).padStart(2, '0');
}
function renderSaved() {
  const list = recipes.filter(recipe => state.saved.includes(recipe.id));
  document.querySelector('#saved-grid').innerHTML = list.map(recipeCard).join('');
  document.querySelector('#saved-empty').hidden = list.length > 0;
}
function renderInventory() {
  const list = document.querySelector('#inventory-list');
  document.querySelector('#inventory-empty').hidden = state.inventory.length > 0;
  document.querySelector('#inventory-total').textContent = state.inventory.length;
  document.querySelector('#bar-count').textContent = state.inventory.length;
  const matches = recipes.filter(isMakeable);
  document.querySelector('#ready-total').textContent = matches.length;
  list.innerHTML = state.inventory.map(item => {
    const icon = item.type === 'Spirit' ? '◒' : item.type === 'Liqueur' ? '◉' : item.type === 'Mixer' ? '◌' : '✳';
    const photo = item.photo ? `<img class="inventory-thumb" src="${escapeHTML(item.photo)}" alt="">` : `<span class="inventory-thumb" aria-hidden="true">${icon}</span>`;
    return `<div class="inventory-item">${photo}<div class="inventory-details"><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(item.type || guessType(item.name))}</span></div>
      <div class="item-actions"><button class="small-action" data-bottle-photo="${escapeHTML(item.id)}" aria-label="Add bottle photo for ${escapeHTML(item.name)}">＋ photo</button><button class="small-action remove" data-remove="${escapeHTML(item.id)}" aria-label="Remove ${escapeHTML(item.name)}">Remove</button></div></div>`;
  }).join('');
  document.querySelector('#bar-matches').innerHTML = matches.length
    ? matches.map(recipe => `<div class="bar-match" data-open-recipe="${recipe.id}"><img src="${escapeHTML(imageFor(recipe))}" alt=""><span><strong>${escapeHTML(recipe.name)}</strong><small>${recipe.time} MIN · ${recipe.style}</small></span></div>`).join('')
    : '<div class="bar-match-empty">Add a few more ingredients to unlock a ready-to-pour recipe.</div>';
  renderRecipes();
  renderSaved();
}
function showPage(page) {
  document.querySelectorAll('.page-section').forEach(section => section.classList.toggle('active', section.id === `page-${page}`));
  document.querySelectorAll('[data-page]').forEach(button => button.classList.toggle('active', button.dataset.page === page));
  const labels = { discover: 'DISCOVER', mybar: 'MY BAR', saved: 'SAVED RECIPES', techniques: 'TECHNIQUES' };
  document.querySelector('#current-page-label').textContent = labels[page] || 'DISCOVER';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function toast(message) {
  const el = document.querySelector('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}
function openRecipe(id) {
  const recipe = recipes.find(item => item.id === id);
  if (!recipe) return;
  const dialog = document.querySelector('#recipe-dialog');
  document.querySelector('#recipe-detail').innerHTML = `
    <div class="detail-hero"><img src="${escapeHTML(imageFor(recipe))}" alt="${escapeHTML(recipe.name)}"><div class="detail-hero-copy"><span>${escapeHTML(recipe.category.toUpperCase())} · ${recipe.time} MIN</span><h2>${escapeHTML(recipe.name)}</h2></div></div>
    <div class="detail-content">
      <div class="detail-topline"><span>${escapeHTML(recipe.technique.toUpperCase())}</span><button data-save="${recipe.id}">${isSaved(recipe.id) ? '♥ Saved' : '♡ Save recipe'}</button></div>
      <p class="detail-summary">${escapeHTML(recipe.description)} Every measurement is in milliliters. Adjust to taste and enjoy mindfully.</p>
      <div class="detail-columns">
        <div><h3>What you'll need</h3>${recipe.ingredients.map(item => `<div class="ingredient-row"><span>${escapeHTML(item.name)}${item.optional ? ' <small>(optional)</small>' : ''}</span><span>${item.amount} ml</span></div>`).join('')}<div class="serve-note"><strong>Serve in:</strong> ${escapeHTML(recipe.glass)}<br><strong>Garnish:</strong> ${escapeHTML(recipe.garnish)}</div></div>
        <div><h3>Method</h3><ol class="method-list">${recipe.method.map(step => `<li>${escapeHTML(step)}</li>`).join('')}</ol>
          <label class="photo-recipe">＋ <span>Add your cocktail photo</span><input type="file" accept="image/*" data-recipe-photo="${recipe.id}"></label>
        </div>
      </div>
    </div>`;
  dialog.showModal();
}
function saveRecipe(id) {
  if (state.saved.includes(id)) {
    state.saved = state.saved.filter(savedId => savedId !== id);
    toast('Removed from your saved recipes');
  } else {
    state.saved.push(id);
    toast('Saved for your next pour');
  }
  persist();
  renderInventory();
  const dialog = document.querySelector('#recipe-dialog');
  if (dialog.open) openRecipe(id);
}
function openIngredientDialog() {
  const options = [...new Set([...ingredientCatalog, ...state.inventory.map(item => item.name)])].sort();
  document.querySelector('#ingredient-options').innerHTML = options.map(name => `<option value="${escapeHTML(name)}"></option>`).join('');
  state.photo = null;
  document.querySelector('#bottle-photo').value = '';
  document.querySelector('#ingredient-form').reset();
  document.querySelector('#ingredient-dialog').showModal();
}
function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) return reject(new Error('Choose an image file.'));
    if (file.size > 12 * 1024 * 1024) return reject(new Error('Choose an image smaller than 12 MB.'));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that image.'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error('Could not open that image.'));
      image.onload = () => {
        const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(image.naturalWidth * scale);
        canvas.height = Math.round(image.naturalHeight * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function requestPhoto(ownerId, onPhoto) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.addEventListener('change', async () => {
    if (!input.files?.[0]) return;
    try {
      const data = await readImage(input.files[0]);
      onPhoto(data);
    } catch (error) {
      toast(error.message);
    }
  });
  input.click();
}

document.addEventListener('click', event => {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) { showPage(pageButton.dataset.page); return; }
  if (event.target.closest('[data-close-dialog]')) {
    document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
    return;
  }
  const saveButton = event.target.closest('[data-save]');
  if (saveButton) { event.preventDefault(); event.stopPropagation(); saveRecipe(saveButton.dataset.save); return; }
  const openButton = event.target.closest('[data-open-recipe]');
  if (openButton) { openRecipe(openButton.dataset.openRecipe); return; }
  if (event.target.closest('#add-ingredient, [data-add-ingredient]')) { openIngredientDialog(); return; }
  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) {
    const item = state.inventory.find(entry => entry.id === removeButton.dataset.remove);
    state.inventory = state.inventory.filter(entry => entry.id !== removeButton.dataset.remove);
    persist(); renderInventory(); toast(`${item?.name || 'Ingredient'} removed from your bar`); return;
  }
  const photoButton = event.target.closest('[data-bottle-photo]');
  if (photoButton) {
    const id = photoButton.dataset.bottlePhoto;
    requestPhoto(id, data => {
      const item = state.inventory.find(entry => entry.id === id);
      if (item) { item.photo = data; persist(); renderInventory(); toast('Bottle photo added'); }
    });
  }
});
document.addEventListener('keydown', event => {
  if (event.target.matches('[data-open-recipe]') && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    openRecipe(event.target.dataset.openRecipe);
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    showPage('discover');
    document.querySelector('#recipe-search').focus();
  }
});
document.querySelector('#recipe-search').addEventListener('input', event => {
  state.search = event.target.value.trim();
  renderRecipes();
});
document.querySelector('#focus-search').addEventListener('click', () => {
  showPage('discover');
  document.querySelector('#recipe-search').focus();
});
document.querySelector('#category-filters').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  state.category = button.dataset.category;
  document.querySelectorAll('.filter-pill').forEach(pill => pill.classList.toggle('selected', pill === button));
  renderRecipes();
});
document.querySelector('#ingredient-mode').addEventListener('click', event => {
  state.ingredientMode = !state.ingredientMode;
  event.currentTarget.classList.toggle('on', state.ingredientMode);
  renderRecipes();
  if (state.ingredientMode && !state.inventory.length) toast('Add ingredients in My bar to find matches');
});
document.querySelector('#ingredient-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  if (!name) return;
  if (state.inventory.some(item => normalize(item.name) === normalize(name))) {
    toast('That ingredient is already in your bar');
    return;
  }
  const item = { id: `item-${Date.now()}`, name, type: String(form.get('type') || guessType(name)) };
  const photoFile = document.querySelector('#bottle-photo').files?.[0];
  if (photoFile) {
    try { item.photo = await readImage(photoFile); }
    catch (error) { toast(error.message); return; }
  }
  state.inventory.push(item);
  persist();
  renderInventory();
  document.querySelector('#ingredient-dialog').close();
  toast(`${name} added to your bar`);
});
document.querySelector('#recipe-detail').addEventListener('change', async event => {
  const input = event.target.closest('[data-recipe-photo]');
  if (!input || !input.files?.[0]) return;
  try {
    const data = await readImage(input.files[0]);
    const recipe = recipes.find(item => item.id === input.dataset.recipePhoto);
    if (recipe) {
      recipe.customImage = data;
      const photoKey = `mixo-photo-${recipe.id}`;
      localStorage.setItem(photoKey, data);
      document.querySelector('#recipe-detail .detail-hero img').src = data;
      renderInventory();
      toast('Cocktail photo saved on this device');
    }
  } catch (error) { toast(error.message); }
});

recipes.forEach(recipe => {
  try {
    const image = localStorage.getItem(`mixo-photo-${recipe.id}`);
    if (image) recipe.customImage = image;
  } catch { /* The recipe remains available if local storage is full. */ }
});
renderInventory();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
