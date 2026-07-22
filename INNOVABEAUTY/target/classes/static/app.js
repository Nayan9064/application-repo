// ===== NAVIGATION =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.page === page);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'ingredients') renderIngredients(ingredientsData);
  if (page === 'herbs') renderHerbs(herbsData);
  if (page === 'products') renderProducts(productsData);
  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ===== SIGN IN (accepts any user/pass without error) =====
function handleSignIn() {
  const toast = document.getElementById('signin-toast');
  const name = document.getElementById('username').value || 'Guest';
  toast.textContent = '\u2726 Welcome, ' + name + '!';
  toast.style.display = 'block';
  setTimeout(function() {
    toast.style.display = 'none';
    showPage('home');
  }, 1500);
}

// Scroll effect on navbar
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ===== DATA =====
const ingredientsData = [
  {
    name: "Niacinamide", purpose: "Brightens skin, minimizes pores, reduces redness, controls oil production.",
    safetyRating: 9, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: true, pregnancySafe: true, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Salicylic Acid", purpose: "Exfoliates inside pores, clears blackheads and whiteheads, anti-inflammatory.",
    safetyRating: 8, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: false, pregnancySafe: false, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Hyaluronic Acid", purpose: "Intense hydration, plumps skin, reduces fine lines, suitable for all skin types.",
    safetyRating: 10, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: true, pregnancySafe: true, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Retinol", purpose: "Anti-aging, boosts collagen, reduces wrinkles and hyperpigmentation, speeds cell turnover.",
    safetyRating: 7, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: false, pregnancySafe: false, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Vitamin C (Ascorbic Acid)", purpose: "Brightens skin tone, reduces dark spots, powerful antioxidant, boosts collagen synthesis.",
    safetyRating: 9, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: false, pregnancySafe: true, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Glycolic Acid (AHA)", purpose: "Chemical exfoliant, removes dead skin cells, improves texture, reduces hyperpigmentation.",
    safetyRating: 8, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: false, pregnancySafe: false, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Ceramides", purpose: "Strengthens skin barrier, locks in moisture, prevents water loss, soothes irritation.",
    safetyRating: 10, comedogenic: 0, acneSafe: true, vegan: false, crueltyFree: true,
    sensitiveSafe: true, pregnancySafe: true, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Benzoyl Peroxide", purpose: "Kills acne-causing bacteria, reduces inflammation, clears breakouts.",
    safetyRating: 6, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: false, pregnancySafe: false, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Green Tea Extract", purpose: "Powerful antioxidant, reduces inflammation, soothes redness, anti-aging properties.",
    safetyRating: 10, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: true, pregnancySafe: true, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Fragrance / Parfum", purpose: "Added to improve scent of cosmetic products. Can cause irritation.",
    safetyRating: 3, comedogenic: 0, acneSafe: false, vegan: false, crueltyFree: false,
    sensitiveSafe: false, pregnancySafe: false, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: true, hasSilicone: false
  },
  {
    name: "Parabens (Methylparaben)", purpose: "Preservative to extend shelf life. Possible endocrine disruptor.",
    safetyRating: 4, comedogenic: 0, acneSafe: false, vegan: true, crueltyFree: false,
    sensitiveSafe: false, pregnancySafe: false, hasParabens: true, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Azelaic Acid", purpose: "Treats acne, rosacea, and hyperpigmentation. Exfoliates gently.",
    safetyRating: 9, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: true, pregnancySafe: true, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Centella Asiatica", purpose: "Calms sensitive skin, promotes wound healing, boosts collagen production.",
    safetyRating: 10, comedogenic: 0, acneSafe: true, vegan: true, crueltyFree: true,
    sensitiveSafe: true, pregnancySafe: true, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Peptides", purpose: "Signal proteins for collagen production, anti-aging, firms skin.",
    safetyRating: 9, comedogenic: 0, acneSafe: true, vegan: false, crueltyFree: true,
    sensitiveSafe: true, pregnancySafe: true, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Sodium Lauryl Sulfate", purpose: "Cleansing and foaming agent. Can strip natural oils and irritate skin.",
    safetyRating: 4, comedogenic: 0, acneSafe: false, vegan: true, crueltyFree: false,
    sensitiveSafe: false, pregnancySafe: false, hasParabens: false, hasSulfates: true,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  },
  {
    name: "Squalane", purpose: "Lightweight moisturizer, non-comedogenic, anti-aging, derived from olives or sharks.",
    safetyRating: 10, comedogenic: 0, acneSafe: true, vegan: false, crueltyFree: true,
    sensitiveSafe: true, pregnancySafe: true, hasParabens: false, hasSulfates: false,
    hasAlcohol: false, hasFragrance: false, hasSilicone: false
  }
];

const herbsData = [
  {
    name: "Turmeric", emoji: "🌾",
    description: "A golden spice with powerful anti-inflammatory and antioxidant properties, used in skincare for centuries.",
    benefits: ["Anti-inflammatory", "Brightening", "Anti-acne", "Antioxidant", "Even skin tone"],
    suitableSkinTypes: ["oily", "combination", "dry"],
    usageMethod: "Mix 1 tsp turmeric with honey or yogurt into a paste. Apply for 15 minutes, then rinse. Use 2-3x per week.",
    sideEffects: ["May stain skin yellow temporarily", "Can cause sensitivity in some people"],
    precautions: ["Patch test first", "Avoid contact with eyes", "May stain clothes"]
  },
  {
    name: "Aloe Vera", emoji: "🌵",
    description: "A succulent plant known for its soothing, healing, and deeply moisturizing properties.",
    benefits: ["Deep hydration", "Soothing", "Healing", "Anti-inflammatory", "Sunburn relief"],
    suitableSkinTypes: ["dry", "sensitive", "combination", "oily"],
    usageMethod: "Apply fresh aloe vera gel directly from the leaf to clean skin. Leave for 20 minutes or overnight.",
    sideEffects: ["Rarely: allergic reactions in latex-sensitive individuals"],
    precautions: ["Test for latex allergy", "Use fresh gel for best results"]
  },
  {
    name: "Neem", emoji: "🍃",
    description: "A powerful medicinal herb with antibacterial, antifungal, and acne-fighting properties.",
    benefits: ["Antibacterial", "Anti-acne", "Antifungal", "Purifying", "Controls oil"],
    suitableSkinTypes: ["oily", "combination"],
    usageMethod: "Boil neem leaves, cool, and use as a face rinse. Or mix neem powder with water for a paste mask.",
    sideEffects: ["Strong smell", "Can be drying with excessive use"],
    precautions: ["Avoid during pregnancy", "Not for dry/sensitive skin in large amounts"]
  },
  {
    name: "Rosehip", emoji: "🌹",
    description: "Extracted from rose bushes, rich in vitamins A and C, powerful for anti-aging and brightening.",
    benefits: ["Anti-aging", "Brightening", "Vitamin C rich", "Reduces scars", "Hydrating"],
    suitableSkinTypes: ["dry", "combination", "sensitive"],
    usageMethod: "Apply 2-3 drops of rosehip oil to face after serum, before moisturizer. Best used at night.",
    sideEffects: ["Slight comedogenic for some people"],
    precautions: ["Patch test first", "Start with small amounts", "Avoid with active breakouts"]
  },
  {
    name: "Chamomile", emoji: "🌼",
    description: "A gentle herb with anti-inflammatory properties, perfect for calming sensitive and irritated skin.",
    benefits: ["Calming", "Anti-inflammatory", "Soothes redness", "Antioxidant", "Gentle"],
    suitableSkinTypes: ["sensitive", "dry", "combination"],
    usageMethod: "Brew chamomile tea, cool, use as a toner or compress. Also available as chamomile essential oil (diluted).",
    sideEffects: ["Rare allergic reactions in ragweed-sensitive individuals"],
    precautions: ["Avoid if allergic to ragweed", "Use diluted essential oil only"]
  },
  {
    name: "Tea Tree", emoji: "🌲",
    description: "Powerful natural antiseptic and antimicrobial essential oil, excellent for acne-prone skin.",
    benefits: ["Antibacterial", "Antifungal", "Acne treatment", "Reduces pimples", "Oil control"],
    suitableSkinTypes: ["oily", "combination"],
    usageMethod: "Always dilute: mix 1-2 drops with a carrier oil or moisturizer. Apply spot treatment to blemishes.",
    sideEffects: ["Irritation if used undiluted", "Can be drying"],
    precautions: ["Always dilute with carrier oil", "Never ingest", "Keep away from eyes"]
  },
  {
    name: "Sandalwood", emoji: "🪵",
    description: "A precious aromatic wood with cooling, anti-inflammatory, and skin-brightening properties.",
    benefits: ["Brightening", "Anti-inflammatory", "Cooling effect", "Moisturizing", "Anti-aging"],
    suitableSkinTypes: ["dry", "sensitive", "combination"],
    usageMethod: "Mix sandalwood powder with rose water to form a paste. Apply as a mask for 15-20 minutes.",
    sideEffects: ["Rare allergic reactions"],
    precautions: ["Ensure authenticity of sandalwood", "Patch test recommended"]
  },
  {
    name: "Ashwagandha", emoji: "🌿",
    description: "An adaptogenic herb that fights skin aging caused by stress and reduces inflammation.",
    benefits: ["Anti-stress", "Anti-aging", "Reduces dark circles", "Brightening", "Antioxidant"],
    suitableSkinTypes: ["dry", "combination", "sensitive"],
    usageMethod: "Mix ashwagandha powder with milk or honey into a paste. Apply for 20 minutes, rinse.",
    sideEffects: ["Very rare: mild irritation"],
    precautions: ["Consult doctor if pregnant", "Avoid with autoimmune conditions"]
  }
];

const productsData = [
  {
    name: "Hydrating Cleanser", brand: "GlowLab", emoji: "🧴",
    vegan: true, crueltyFree: true,
    ingredients: ["Aloe Vera", "Hyaluronic Acid", "Glycerin", "Ceramides"],
    category: "Cleanser"
  },
  {
    name: "Niacinamide 10% Serum", brand: "DermEssence", emoji: "💧",
    vegan: true, crueltyFree: true,
    ingredients: ["Niacinamide", "Zinc PCA", "Hyaluronic Acid"],
    category: "Serum"
  },
  {
    name: "Retinol Night Cream", brand: "AgelessSkin", emoji: "🌙",
    vegan: false, crueltyFree: true,
    ingredients: ["Retinol 0.5%", "Peptides", "Ceramides", "Squalane"],
    category: "Moisturizer"
  },
  {
    name: "SPF 50+ Sunscreen", brand: "SunShield", emoji: "☀️",
    vegan: true, crueltyFree: true,
    ingredients: ["Zinc Oxide", "Titanium Dioxide", "Aloe Vera", "Green Tea"],
    category: "Sunscreen"
  },
  {
    name: "Salicylic Acid Toner", brand: "ClearSkin", emoji: "✨",
    vegan: true, crueltyFree: true,
    ingredients: ["Salicylic Acid 2%", "Witch Hazel", "Centella Asiatica"],
    category: "Toner"
  },
  {
    name: "Vitamin C Brightening Serum", brand: "LumiGlow", emoji: "🌟",
    vegan: true, crueltyFree: true,
    ingredients: ["Vitamin C 15%", "Ferulic Acid", "Hyaluronic Acid", "Niacinamide"],
    category: "Serum"
  },
  {
    name: "Ceramide Barrier Cream", brand: "SkinRepair", emoji: "🛡️",
    vegan: false, crueltyFree: true,
    ingredients: ["Ceramides", "Hyaluronic Acid", "Cholesterol", "Fatty Acids"],
    category: "Moisturizer"
  },
  {
    name: "Rosehip Facial Oil", brand: "NaturPure", emoji: "🌹",
    vegan: true, crueltyFree: true,
    ingredients: ["Rosehip Oil", "Vitamin E", "Squalane"],
    category: "Face Oil"
  },
  {
    name: "Charcoal Deep Cleanse Mask", brand: "PureDetox", emoji: "🖤",
    vegan: true, crueltyFree: false,
    ingredients: ["Activated Charcoal", "Kaolin Clay", "Tea Tree Oil", "Aloe Vera"],
    category: "Mask"
  },
  {
    name: "Glycolic Acid Exfoliator", brand: "SmoothSkin", emoji: "💎",
    vegan: true, crueltyFree: true,
    ingredients: ["Glycolic Acid 7%", "Aloe Vera", "Green Tea Extract"],
    category: "Exfoliator"
  }
];

// ===== SKIN SCAN =====
let skinImageData = null;
let currentFilter = 'all';

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    skinImageData = e.target.result;
    document.getElementById('previewImg').src = skinImageData;
    document.getElementById('uploadPlaceholder').style.display = 'none';
    document.getElementById('uploadedPreview').style.display = 'flex';
    document.getElementById('scanBtn').disabled = false;
  };
  reader.readAsDataURL(file);
}

function changeImage() {
  document.getElementById('skinImageInput').value = '';
  document.getElementById('uploadPlaceholder').style.display = 'block';
  document.getElementById('uploadedPreview').style.display = 'none';
  document.getElementById('scanBtn').disabled = true;
  document.getElementById('scanResults').style.display = 'none';
  skinImageData = null;
}

function analyzeSkin() {
  document.getElementById('scanBtn').style.display = 'none';
  document.getElementById('scanUploadArea').style.display = 'none';
  document.getElementById('scanLoading').style.display = 'block';
  document.getElementById('scanResults').style.display = 'none';

  const steps = ['ls1', 'ls2', 'ls3', 'ls4'];
  let current = 0;
  const interval = setInterval(() => {
    if (current > 0) document.getElementById(steps[current - 1]).classList.remove('active');
    if (current < steps.length) {
      document.getElementById(steps[current]).classList.add('active');
      current++;
    } else {
      clearInterval(interval);
      setTimeout(showResults, 700);
    }
  }, 900);
}

const skinProfiles = [
  {
    skinType: "Combination",
    score: 82,
    skinAge: 26,
    hydration: "58%",
    oilLevel: "Moderate",
    severity: "Mild",
    concerns: ["Mild Acne", "Enlarged Pores", "Slight Redness", "Uneven Tone"],
    recommendedIngredients: ["Niacinamide", "Salicylic Acid", "Hyaluronic Acid", "Green Tea Extract"],
    dailyRoutine: [
      "Gentle foaming cleanser (AM & PM)",
      "Niacinamide serum (AM)",
      "Lightweight oil-free moisturizer (AM & PM)",
      "SPF 50+ sunscreen (AM, reapply every 2h)",
      "Salicylic acid toner (PM only)",
      "Spot treatment on blemishes (PM)"
    ],
    weeklyRoutine: [
      "Gentle exfoliation with AHA/BHA (2x/week)",
      "Clay mask for pore purifying (1x/week)",
      "Hydrating sheet mask (1-2x/week)",
      "Scalp & face massage with gua sha (1x/week)"
    ],
    herbalRemedies: ["Neem", "Tea Tree", "Turmeric", "Aloe Vera", "Chamomile"]
  },
  {
    skinType: "Dry",
    score: 74,
    skinAge: 29,
    hydration: "38%",
    oilLevel: "Low",
    severity: "Moderate",
    concerns: ["Dryness & Flaking", "Fine Lines", "Dullness", "Tight Feeling"],
    recommendedIngredients: ["Ceramides", "Hyaluronic Acid", "Squalane", "Peptides"],
    dailyRoutine: [
      "Creamy non-foaming cleanser (AM & PM)",
      "Hyaluronic acid serum on damp skin (AM & PM)",
      "Rich ceramide moisturizer (AM & PM)",
      "Facial oil as final step (PM)",
      "SPF 50+ moisturizing sunscreen (AM)"
    ],
    weeklyRoutine: [
      "Mild enzyme exfoliation (1x/week)",
      "Overnight hydrating mask (2x/week)",
      "Facial massage with rosehip oil (2x/week)",
      "Steam facial for deep absorption (1x/week)"
    ],
    herbalRemedies: ["Aloe Vera", "Rosehip", "Sandalwood", "Chamomile", "Ashwagandha"]
  },
  {
    skinType: "Oily",
    score: 88,
    skinAge: 24,
    hydration: "72%",
    oilLevel: "High",
    severity: "Moderate",
    concerns: ["Excess Oil", "Acne Breakouts", "Blackheads", "Enlarged Pores"],
    recommendedIngredients: ["Salicylic Acid", "Niacinamide", "Benzoyl Peroxide", "Azelaic Acid"],
    dailyRoutine: [
      "Gel-based salicylic cleanser (AM & PM)",
      "Niacinamide serum (AM)",
      "Lightweight gel moisturizer (AM & PM)",
      "Mattifying SPF 50+ (AM)",
      "Salicylic acid toner (PM)",
      "Retinol (PM, 2-3x/week)"
    ],
    weeklyRoutine: [
      "BHA exfoliation (2-3x/week)",
      "Kaolin clay mask (2x/week)",
      "Purifying charcoal mask (1x/week)",
      "Light chemical peel (monthly)"
    ],
    herbalRemedies: ["Tea Tree", "Neem", "Turmeric", "Chamomile"]
  }
];

function showResults() {
  document.getElementById('scanLoading').style.display = 'none';
  document.getElementById('scanResults').style.display = 'block';

  const profile = skinProfiles[Math.floor(Math.random() * skinProfiles.length)];
  const score = profile.score;

  // Score circle
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (score / 100) * circumference;
  const scoreFill = document.getElementById('scoreFill');
  scoreFill.style.strokeDashoffset = circumference;
  setTimeout(() => { scoreFill.style.strokeDashoffset = offset; }, 100);

  // Add gradient definition
  const svg = scoreFill.closest('svg');
  if (!svg.querySelector('defs')) {
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = `<linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#c9956c"/>
      <stop offset="100%" stop-color="#9b6fd4"/>
    </linearGradient>`;
    svg.prepend(defs);
  }
  scoreFill.setAttribute('stroke', 'url(#scoreGrad)');

  document.getElementById('scoreValue').textContent = score;
  document.getElementById('scoreValue').style.background = 'linear-gradient(135deg,#c9956c,#9b6fd4)';
  document.getElementById('scoreValue').style.webkitBackgroundClip = 'text';
  document.getElementById('scoreValue').style.webkitTextFillColor = 'transparent';
  document.getElementById('scoreLabel').textContent = score >= 85 ? '✨ Excellent' : score >= 70 ? '👍 Good' : '⚠️ Needs Care';
  document.getElementById('resultsMeta').textContent = `Analysis for ${profile.skinType} Skin | Severity: ${profile.severity} | ${new Date().toLocaleDateString()}`;

  // Profile
  document.getElementById('profileItems').innerHTML = [
    { label: 'Skin Type', value: profile.skinType },
    { label: 'Skin Age', value: `${profile.skinAge} years` },
    { label: 'Hydration', value: profile.hydration },
    { label: 'Oil Level', value: profile.oilLevel },
  ].map(item => `
    <div class="profile-item">
      <span class="profile-label">${item.label}</span>
      <span class="profile-value">${item.value}</span>
    </div>
  `).join('');

  // Tags
  renderTags('concernsList', profile.concerns, '');
  renderTags('ingredientsList', profile.recommendedIngredients, 'green');
  renderTags('herbalList', profile.herbalRemedies, 'purple');

  // Routines
  renderRoutine('dailyRoutine', profile.dailyRoutine);
  renderRoutine('weeklyRoutine', profile.weeklyRoutine);
}

function renderTags(id, items, cls) {
  document.getElementById(id).className = 'tag-list ' + cls;
  document.getElementById(id).innerHTML = items.map(i => `<span class="tag">${i}</span>`).join('');
}

function renderRoutine(id, steps) {
  document.getElementById(id).innerHTML = steps.map((s, i) =>
    `<div class="routine-step"><div class="routine-step-num">${i + 1}</div><span>${s}</span></div>`
  ).join('');
}

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach((b, i) => b.classList.toggle('active', (i === 0) === (tab === 'daily')));
  document.getElementById('dailyRoutine').style.display = tab === 'daily' ? 'flex' : 'none';
  document.getElementById('weeklyRoutine').style.display = tab === 'weekly' ? 'flex' : 'none';
}

function resetScan() {
  changeImage();
  document.getElementById('scanBtn').style.display = 'block';
  document.getElementById('scanUploadArea').style.display = 'block';
  document.getElementById('scanResults').style.display = 'none';
  document.getElementById('ls1').classList.remove('active');
  document.getElementById('ls2').classList.remove('active');
  document.getElementById('ls3').classList.remove('active');
  document.getElementById('ls4').classList.remove('active');
}

// ===== INGREDIENTS =====
let ingCurrentFilter = 'all';
let ingCurrentSearch = '';

function renderIngredients(data) {
  const grid = document.getElementById('ingredientsGrid');
  if (data.length === 0) {
    grid.innerHTML = `<div class="no-results"><div class="no-icon">🔍</div><h3>No ingredients found</h3><p>Try a different search term or filter.</p></div>`;
    return;
  }
  grid.innerHTML = data.map(ing => {
    const safetyClass = ing.safetyRating >= 8 ? 'safety-safe' : ing.safetyRating >= 6 ? 'safety-moderate' : 'safety-caution';
    const safetyLabel = ing.safetyRating >= 8 ? 'Safe' : ing.safetyRating >= 6 ? 'Moderate' : 'Caution';
    const badges = [];
    if (ing.vegan) badges.push(['Vegan', 'good']);
    if (ing.crueltyFree) badges.push(['Cruelty Free', 'good']);
    if (ing.acneSafe) badges.push(['Acne-Safe', 'good']);
    if (ing.sensitiveSafe) badges.push(['Sensitive-Safe', 'good']);
    if (!ing.pregnancySafe) badges.push(['Avoid Pregnancy', 'bad']);
    if (ing.hasParabens) badges.push(['Contains Parabens', 'bad']);
    if (ing.hasSulfates) badges.push(['Contains Sulfates', 'bad']);
    if (ing.hasFragrance) badges.push(['Has Fragrance', 'bad']);

    return `
      <div class="ingredient-card">
        <div class="ingredient-header">
          <div class="ingredient-name">${ing.name}</div>
          <span class="safety-badge ${safetyClass}">${safetyLabel}</span>
        </div>
        <p class="ingredient-purpose">${ing.purpose}</p>
        <div style="margin-bottom:12px">
          <div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:5px;font-weight:600">Safety Rating</div>
          <div style="display:flex;align-items:center;gap:10px">
            <div class="rating-bar" style="flex:1"><div class="rating-fill" style="width:${ing.safetyRating * 10}%"></div></div>
            <span style="font-size:0.85rem;font-weight:700;color:var(--text-primary)">${ing.safetyRating}/10</span>
          </div>
        </div>
        <div class="ingredient-badges">
          ${badges.map(([label, cls]) => `<span class="mini-badge ${cls}">${label}</span>`).join('')}
        </div>
      </div>
    `;
  }).join('');
}

function searchIngredients() {
  ingCurrentSearch = document.getElementById('ingredientSearch').value.toLowerCase();
  applyIngredientFilters();
}

function filterIngredients(filter, btn) {
  ingCurrentFilter = filter;
  document.querySelectorAll('#page-ingredients .filter-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyIngredientFilters();
}

function applyIngredientFilters() {
  let filtered = ingredientsData.filter(i => {
    const matchSearch = i.name.toLowerCase().includes(ingCurrentSearch) || i.purpose.toLowerCase().includes(ingCurrentSearch);
    const matchFilter =
      ingCurrentFilter === 'all' ||
      (ingCurrentFilter === 'safe' && i.safetyRating >= 8) ||
      (ingCurrentFilter === 'acne' && i.acneSafe) ||
      (ingCurrentFilter === 'vegan' && i.vegan) ||
      (ingCurrentFilter === 'avoid' && i.safetyRating < 6);
    return matchSearch && matchFilter;
  });
  renderIngredients(filtered);
}

// ===== HERBS =====
let herbCurrentFilter = 'all';
let herbCurrentSearch = '';

function renderHerbs(data) {
  const grid = document.getElementById('herbsGrid');
  if (data.length === 0) {
    grid.innerHTML = `<div class="no-results" style="grid-column:1/-1"><div class="no-icon">🌿</div><h3>No herbs found</h3><p>Try a different search or filter.</p></div>`;
    return;
  }
  grid.innerHTML = data.map(herb => `
    <div class="herb-card">
      <div class="herb-card-header">
        <span class="herb-emoji">${herb.emoji}</span>
        <div>
          <div class="herb-name">${herb.name}</div>
          <div class="herb-skin-types">
            ${herb.suitableSkinTypes.map(t => `<span class="skin-type-tag">${capitalize(t)}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="herb-card-body">
        <p class="herb-desc">${herb.description}</p>
        <div class="herb-section-title">Benefits</div>
        <div class="herb-benefits">
          ${herb.benefits.map(b => `<span class="benefit-tag">${b}</span>`).join('')}
        </div>
        <div class="herb-section-title">How to Use</div>
        <div class="herb-usage">${herb.usageMethod}</div>
        ${herb.precautions && herb.precautions.length ? `
          <div class="herb-section-title" style="color:var(--rose-gold)">Precautions</div>
          <div style="font-size:0.82rem;color:var(--text-muted);line-height:1.6">
            ${herb.precautions.map(p => `• ${p}`).join('<br>')}
          </div>
        ` : ''}
      </div>
    </div>
  `).join('');
}

function searchHerbs() {
  herbCurrentSearch = document.getElementById('herbSearch').value.toLowerCase();
  applyHerbFilters();
}

function filterHerbs(filter, btn) {
  herbCurrentFilter = filter;
  document.querySelectorAll('#page-herbs .filter-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyHerbFilters();
}

function applyHerbFilters() {
  let filtered = herbsData.filter(h => {
    const matchSearch = h.name.toLowerCase().includes(herbCurrentSearch) ||
      h.description.toLowerCase().includes(herbCurrentSearch) ||
      h.benefits.some(b => b.toLowerCase().includes(herbCurrentSearch));
    const matchFilter = herbCurrentFilter === 'all' || h.suitableSkinTypes.includes(herbCurrentFilter);
    return matchSearch && matchFilter;
  });
  renderHerbs(filtered);
}

// ===== PRODUCTS =====
let prodCurrentFilter = 'all';
let prodCurrentSearch = '';

function renderProducts(data) {
  const grid = document.getElementById('productsGrid');
  if (data.length === 0) {
    grid.innerHTML = `<div class="no-results" style="grid-column:1/-1"><div class="no-icon">🛍️</div><h3>No products found</h3><p>Try a different search or filter.</p></div>`;
    return;
  }
  grid.innerHTML = data.map(prod => `
    <div class="product-card">
      <span class="product-icon">${prod.emoji}</span>
      <div class="product-brand">${prod.brand}</div>
      <div class="product-name">${prod.name}</div>
      <div class="product-badges">
        ${prod.vegan ? '<span class="product-badge-vegan">🌱 Vegan</span>' : ''}
        ${prod.crueltyFree ? '<span class="product-badge-cf">🐰 Cruelty Free</span>' : ''}
      </div>
      <div class="product-ingredients-label">Key Ingredients</div>
      <div class="product-ingredients">
        ${prod.ingredients.map(i => `<span class="product-ingredient-tag">${i}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

function searchProducts() {
  prodCurrentSearch = document.getElementById('productSearch').value.toLowerCase();
  applyProductFilters();
}

function filterProducts(filter, btn) {
  prodCurrentFilter = filter;
  document.querySelectorAll('#page-products .filter-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  applyProductFilters();
}

function applyProductFilters() {
  let filtered = productsData.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(prodCurrentSearch) ||
      p.brand.toLowerCase().includes(prodCurrentSearch) ||
      p.ingredients.some(i => i.toLowerCase().includes(prodCurrentSearch));
    const matchFilter =
      prodCurrentFilter === 'all' ||
      (prodCurrentFilter === 'vegan' && p.vegan) ||
      (prodCurrentFilter === 'crueltyfree' && p.crueltyFree) ||
      (prodCurrentFilter === 'both' && p.vegan && p.crueltyFree);
    return matchSearch && matchFilter;
  });
  renderProducts(filtered);
}

// ===== AI CHAT =====
const chatResponses = {
  acne: {
    keywords: ['acne', 'pimple', 'breakout', 'zit', 'spot'],
    reply: `For acne-prone skin, here's what really works:\n\n🧴 **Cleanse** twice daily with a gentle salicylic acid cleanser\n💧 **Moisturize** even oily skin — use oil-free, non-comedogenic formulas\n🎯 **Spot treat** with benzoyl peroxide 2.5% or niacinamide\n☀️ **Always wear SPF** — UV damage worsens acne scars\n🌿 **Natural help**: Tea tree oil (diluted) and neem are excellent antibacterials\n\nAvoid: heavy oils, fragrance, alcohol-based products, touching your face.`
  },
  dry: {
    keywords: ['dry', 'hydrat', 'flak', 'tight', 'rough', 'ashy'],
    reply: `Dry skin needs deep, lasting hydration! Here's your plan:\n\n💧 **Layer your hydration**: Toner → Serum (Hyaluronic Acid) → Moisturizer → Oil\n🛡️ **Ceramides** are your best friend — they repair the skin barrier\n🚿 **Avoid hot water** showers; use lukewarm water instead\n🌿 **Try**: Aloe vera, rosehip oil, and squalane for natural hydration\n🥛 **Diet**: Increase omega-3 fatty acids and water intake\n\nBest ingredients: Ceramides, Hyaluronic Acid, Squalane, Glycerin, Peptides.`
  },
  oily: {
    keywords: ['oily', 'shiny', 'greasy', 'pore', 'blackhead'],
    reply: `Oily skin is actually a blessing — it ages more slowly! Here's how to manage it:\n\n🧼 **Don't over-cleanse** — it makes oiliness worse. Twice daily max.\n💧 **Hydrate!** Dehydrated oily skin produces MORE oil\n🎯 **Niacinamide** is the #1 ingredient to control sebum\n🌿 **Neem and tea tree** are excellent natural oil controllers\n💨 **Use lightweight formulas**: gel moisturizers, non-comedogenic SPF\n\nKey ingredients: Niacinamide, Salicylic Acid, AHA/BHA, Azelaic Acid.`
  },
  sunscreen: {
    keywords: ['sun', 'spf', 'sunscreen', 'sunblock', 'uv'],
    reply: `Sun protection is the single most important skincare step! 🌞\n\n☀️ **SPF 30 minimum** for daily use; SPF 50+ for outdoor activities\n⏰ **Reapply every 2 hours** when outdoors (and after swimming/sweating)\n🌥️ **Apply even on cloudy days** — UV rays penetrate clouds\n🧴 **Apply as the LAST step** of your morning routine (after moisturizer)\n❄️ **Don't skip in winter** — UVA rays are constant year-round\n\nBest formula type: Broad-spectrum PA+++ or higher for UVA protection.`
  },
  sensitive: {
    keywords: ['sensitive', 'react', 'irritat', 'redness', 'sting', 'burn'],
    reply: `Sensitive skin needs extra gentleness! Here's how to care for it:\n\n🌸 **Patch test everything** before applying to full face\n🚫 **Avoid**: Fragrance, alcohol, harsh acids (high %), retinol (start slow)\n✅ **Best ingredients**: Centella Asiatica, Ceramides, Aloe Vera, Chamomile\n🌡️ **Avoid extreme temperatures** — hot water and cold wind both irritate\n🌿 **Natural calming herbs**: Chamomile tea as a toner, aloe vera gel\n\nMantra: Less is more. A simple 3-step routine beats a complicated one.`
  },
  aging: {
    keywords: ['aging', 'wrinkle', 'fine line', 'anti-age', 'aging', 'collagen', 'firmness'],
    reply: `Anti-aging is about prevention AND correction! Here's the science:\n\n⚗️ **Retinol** is the gold standard — proven to reduce fine lines\n💪 **Peptides** signal your skin to produce more collagen\n🌟 **Vitamin C** protects from daily damage and brightens\n☀️ **SPF** is the #1 anti-aging product — prevent before you cure\n🥤 **Hydration** makes skin look plumper and younger instantly\n\nOrder of introduction: SPF → Vitamin C → Peptides → Retinol (at night, slowly).`
  },
  routine: {
    keywords: ['routine', 'order', 'steps', 'morning', 'night', 'when to'],
    reply: `Here's the perfect skincare routine order:\n\n🌅 **MORNING:**\n1. Gentle Cleanser\n2. Toner (optional)\n3. Vitamin C Serum\n4. Moisturizer\n5. SPF 50+\n\n🌙 **EVENING:**\n1. Double Cleanse (oil then water-based)\n2. Toner\n3. Treatment Serum (Retinol/AHA/BHA)\n4. Eye Cream\n5. Moisturizer\n6. Facial Oil (optional)\n\n💡 **Rule**: Thinnest to thickest consistency. Actives go before moisturizer.`
  },
  ingredient: {
    keywords: ['ingredient', 'niacinamide', 'retinol', 'vitamin', 'acid', 'ceramide', 'hyaluronic', 'peptide'],
    reply: `Great question about ingredients! Here are the key facts:\n\n🏆 **Power Ingredients by Concern:**\n• Acne → Salicylic Acid, Niacinamide, Benzoyl Peroxide\n• Dryness → Ceramides, Hyaluronic Acid, Squalane\n• Aging → Retinol, Peptides, Vitamin C\n• Brightening → Vitamin C, Alpha-Arbutin, Niacinamide\n• Sensitive → Centella Asiatica, Ceramides, Aloe Vera\n\n⚠️ **Don't Mix:**\n• Retinol + Vitamin C (use at different times)\n• AHA/BHA + Retinol (can irritate)\n• Benzoyl Peroxide + Vitamin C\n\nCheck our Ingredient Checker for detailed safety ratings!`
  }
};

const defaultReplies = [
  "That's a great question! For the best skincare results, always start with understanding your skin type first. A consistent routine with cleansing, moisturizing, and SPF is the foundation. Would you like specific advice for your skin type?",
  "Skincare is very personal! What works for one person may not work for another. I'd recommend doing a patch test before trying any new product, and introducing new actives slowly — one at a time.",
  "Based on dermatological research, the most impactful things you can do for your skin are: 1) Wear SPF daily, 2) Stay hydrated, 3) Get quality sleep, 4) Eat antioxidant-rich foods. Simple, but powerful! Want more specific advice?"
];

let isAiTyping = false;

function sendSuggestion(text) {
  document.getElementById('chatInput').value = text;
  sendMessage();
}

function handleChatKey(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendMessage();
  }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 150) + 'px';
}

function sendMessage() {
  if (isAiTyping) return;
  const input = document.getElementById('chatInput');
  const message = input.value.trim();
  if (!message) return;

  // Append user message
  appendMsg(message, 'user');
  input.value = '';
  input.style.height = 'auto';

  // Hide suggestions
  document.getElementById('chatSuggestions').style.display = 'none';

  // Show typing
  isAiTyping = true;
  const typingId = 'typing-' + Date.now();
  const messagesEl = document.getElementById('chatMessages');
  messagesEl.innerHTML += `
    <div class="chat-msg ai-msg" id="${typingId}">
      <div class="msg-avatar">✦</div>
      <div class="msg-bubble">
        <div class="typing-indicator">
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
          <div class="typing-dot"></div>
        </div>
      </div>
    </div>
  `;
  messagesEl.scrollTop = messagesEl.scrollHeight;

  // Generate AI response
  const delay = 1000 + Math.random() * 1500;
  setTimeout(() => {
    document.getElementById(typingId)?.remove();
    const reply = getAIResponse(message);
    appendMsg(reply, 'ai');
    isAiTyping = false;
  }, delay);
}

function getAIResponse(message) {
  const lower = message.toLowerCase();
  for (const [key, data] of Object.entries(chatResponses)) {
    if (data.keywords.some(k => lower.includes(k))) {
      return data.reply;
    }
  }
  return defaultReplies[Math.floor(Math.random() * defaultReplies.length)];
}

function appendMsg(text, type) {
  const messagesEl = document.getElementById('chatMessages');
  const isAi = type === 'ai';
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
  messagesEl.innerHTML += `
    <div class="chat-msg ${isAi ? 'ai-msg' : 'user-msg'}">
      <div class="msg-avatar">${isAi ? '✦' : '👤'}</div>
      <div class="msg-bubble"><p>${formatted}</p></div>
    </div>
  `;
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

// ===== UTILS =====
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// ===== INIT =====
renderIngredients(ingredientsData);
renderHerbs(herbsData);
renderProducts(productsData);
