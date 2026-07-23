/* =========================================
   1. SOUND MANAGER (Using ALL your files)
   ========================================= */
const SoundManager = {
    // Paths are based on your folder structure: assets/assets/sounds/
    sounds: {
        // 1. Common Button Click (Requested)
        click: new Audio('assets/assets/sounds/ui-sound-374228.mp3'),

        // 2. Navigation / Page Switch (Making it vivid!)
        nav: new Audio('assets/assets/sounds/ui-interface-sound-14-299031.mp3'),

        // 3. Dropdown Interactions (Distinct sounds for vividness)
        moodPop: new Audio('assets/assets/sounds/bubble-pop-406640.mp3'),
        mbtiPop: new Audio('assets/assets/sounds/ui-pop-sound-316482.mp3'),

        // 4. Background Ambience
        bgm: new Audio('assets/assets/sounds/echo-hit-ambient-transition-cue-441989.mp3'),

        // 5. Constellation Elements
        Fire: new Audio('assets/assets/sounds/boom-swoosh-03-416169.mp3'),
        Water: new Audio('assets/assets/sounds/water-drop-85731.mp3'),
        Air: new Audio('assets/assets/sounds/windchime.mp3'),
        Earth: new Audio('assets/assets/sounds/short-corporate-logo-143926.mp3')
    },

    play(soundName) {
        const audio = this.sounds[soundName];
        if (audio) {
            audio.currentTime = 0;
            audio.volume = 0.5; // Default volume

            // Tweak volume for specific sounds
            if (soundName === 'bgm') audio.volume = 0.3; // Ambient softer
            if (soundName === 'nav') audio.volume = 0.4; 

            audio.play().catch(e => console.log("Sound blocked (interact first)"));
        }
    }
};

/* =========================================
   2. FOOD DATABASE
   ========================================= */
const foodDatabase = [
    // --- ORIGINAL ITEMS ---
    { 
        id: 1, name: "Chicken Soup", mood: "Healing", calories: 180, 
        image: "assets/assets/images/Chicken-Soup.png", 
        mbti: "INFJ", mbtiGroup: "Diplomat", constellation: "💧 Cancer", constelGroup: "Water" 
    },
    { 
        id: 2, name: "Curry Rice", mood: "Hearty", calories: 450, 
        image: "assets/assets/images/Curry-Rice.png", 
        mbti: "ESTP", mbtiGroup: "Explorer", constellation: "🔥 Leo", constelGroup: "Fire" 
    },
    { 
        id: 3, name: "Hot Pot", mood: "Social", calories: 600, 
        image: "assets/assets/images/Hot-Pot.png", 
        mbti: "ESFP", mbtiGroup: "Explorer", constellation: "🌬️ Gemini", constelGroup: "Air" 
    },
    { 
        id: 4, name: "Ramen", mood: "Comfort", calories: 400, 
        image: "assets/assets/images/Ramen.png", 
        mbti: "ISTP", mbtiGroup: "Explorer", constellation: "🌿 Virgo", constelGroup: "Earth" 
    },
    { 
        id: 5, name: "Club Sandwich", mood: "Practical", calories: 320, 
        image: "assets/assets/images/club-sandwich.290Z.png", 
        mbti: "ISTJ", mbtiGroup: "Sentinel", constellation: "🌿 Capricorn", constelGroup: "Earth" 
    },
    { 
        id: 6, name: "Berry Smoothie", mood: "Healthy", calories: 210, 
        image: "assets/assets/images/berrry-smoothie.845Z.png", 
        mbti: "INTJ", mbtiGroup: "Analyst", constellation: "🌬️ Aquarius", constelGroup: "Air" 
    },
    { 
        id: 7, name: "Avocado Toast", mood: "Healthy", calories: 260, 
        image: "assets/assets/images/avocado-toast.171Z.png", 
        mbti: "ENFP", mbtiGroup: "Diplomat", constellation: "🌬️ Libra", constelGroup: "Air" 
    },
    { 
        id: 8, name: "Bento Box", mood: "Balanced", calories: 450, 
        image: "assets/assets/images/bento-box.402Z.png", 
        mbti: "ISFJ", mbtiGroup: "Sentinel", constellation: "💧 Pisces", constelGroup: "Water" 
    },

    // --- JUICY FOODS ---
    { 
        id: 9, name: "Juicy Burger", mood: "Comfort", calories: 750, 
        image: "assets/assets/images/juicy-burger.888Z.png", 
        mbti: "ESTP", mbtiGroup: "Explorer", constellation: "🔥 Aries", constelGroup: "Fire" 
    },
    { 
        id: 10, name: "Spicy Steak", mood: "Fancy", calories: 850, 
        image: "assets/assets/images/spicy-steak.995Z.png", 
        mbti: "ENTJ", mbtiGroup: "Analyst", constellation: "🔥 Leo", constelGroup: "Fire" 
    },
    { 
        id: 11, name: "Spicy Tacos", mood: "Social", calories: 350, 
        image: "assets/assets/images/spicy-tacos.044Z.png", 
        mbti: "ESFP", mbtiGroup: "Explorer", constellation: "🔥 Sagittarius", constelGroup: "Fire" 
    },
    { 
        id: 12, name: "Poke Bowl", mood: "Healthy", calories: 420, 
        image: "assets/assets/images/poke-bowl.431Z.png", 
        mbti: "INFJ", mbtiGroup: "Diplomat", constellation: "💧 Scorpio", constelGroup: "Water" 
    },
    { 
        id: 13, name: "Pasta Carbonara", mood: "Comfort", calories: 600, 
        image: "assets/assets/images/carbonara.568Z.png", 
        mbti: "ISFP", mbtiGroup: "Explorer", constellation: "🌿 Taurus", constelGroup: "Earth" 
    },
    { 
        id: 14, name: "Dim Sum", mood: "Social", calories: 500, 
        image: "assets/assets/images/dim-sum.575Z.png", 
        mbti: "ESFJ", mbtiGroup: "Sentinel", constellation: "🌬️ Gemini", constelGroup: "Air" 
    },

    // --- ANALYST ITEMS ---
    { 
        id: 15, name: "Dark Choco Truffles", mood: "Indulgent", calories: 380, 
        image: "assets/assets/images/dark-choco.858Z.png", 
        mbti: "INTP", mbtiGroup: "Analyst", constellation: "🌬️ Aquarius", constelGroup: "Air" 
    },
    { 
        id: 16, name: "Espresso & Croissant", mood: "Practical", calories: 310, 
        image: "assets/assets/images/espresso.164Z.png", 
        mbti: "ENTP", mbtiGroup: "Analyst", constellation: "🔥 Sagittarius", constelGroup: "Fire" 
    }
];

/* =========================================
   3. DOM ELEMENTS
   ========================================= */
const screens = {
    home: document.getElementById('home-screen'),
    game: document.getElementById('game-screen'),
    collection: document.getElementById('collection-screen')
};

const selects = {
    mood: document.getElementById('select-mood'),
    mbti: document.getElementById('select-mbti'),
    constel: document.getElementById('select-constellation')
};

const display = {
    name: document.getElementById('display-name'),
    mood: document.getElementById('display-mood'),
    mbti: document.getElementById('display-mbti'),
    constel: document.getElementById('display-constellation'),
    cal: document.getElementById('display-calories'),
    img: document.getElementById('display-image'),
    list: document.getElementById('collection-list')
};

let currentFoodId = null;
let currentFilteredList = [];
let currentTab = 'liked'; 
const likedItems = new Set(JSON.parse(localStorage.getItem('likedFoods')) || []);
const savedItems = new Set(JSON.parse(localStorage.getItem('savedFoods')) || []);

// --- BGM LOGIC: Play Once on First Interaction ---
let bgmPlayed = false;
document.addEventListener('click', () => {
    if (!bgmPlayed) {
        SoundManager.play('bgm');
        bgmPlayed = true;
    }
}, { once: true });

/* =========================================
   4. FUNCTIONS
   ========================================= */

function navigateTo(screenName) {
    SoundManager.play('nav'); // Updated: Use new Interface Sound for page changes
    Object.values(screens).forEach(s => s.classList.remove('active-screen'));
    screens[screenName].classList.add('active-screen');
}

function getFilteredFoods() {
    const filters = {
        mood: selects.mood.value,
        mbti: selects.mbti.value,
        constel: selects.constel.value
    };
    return foodDatabase.filter(food => {
        const matchMood = (filters.mood === 'any') || (food.mood === filters.mood);
        const matchMbti = (filters.mbti === 'any') || (food.mbtiGroup === filters.mbti);
        const matchConstel = (filters.constel === 'any') || (food.constelGroup === filters.constel);
        return matchMood && matchMbti && matchConstel;
    });
}

function updateActionButtons(id) {
    const btnLike = document.getElementById('btn-like');
    const btnSave = document.getElementById('btn-save');
    if (likedItems.has(id)) btnLike.classList.add('liked'); else btnLike.classList.remove('liked');
    if (savedItems.has(id)) btnSave.classList.add('saved'); else btnSave.classList.remove('saved');
}

function generateRandomFood() {
    let list = currentFilteredList.length > 0 ? currentFilteredList : foodDatabase;
    const randomFood = list[Math.floor(Math.random() * list.length)];
    currentFoodId = randomFood.id;

    display.name.textContent = randomFood.name;
    display.mood.textContent = randomFood.mood;
    display.mbti.textContent = randomFood.mbti;
    display.constel.textContent = randomFood.constellation;
    display.cal.textContent = `${randomFood.calories} kcal`;
    display.img.src = randomFood.image;

    updateActionButtons(currentFoodId);
}

function renderCollection() {
    display.list.innerHTML = '';
    const targetSet = currentTab === 'liked' ? likedItems : savedItems;

    if (targetSet.size === 0) {
        display.list.innerHTML = `<p style="text-align:center; color:#999; margin-top:20px;">No items here yet!</p>`;
        return;
    }

    const items = foodDatabase.filter(f => targetSet.has(f.id));

    items.forEach(food => {
        const div = document.createElement('div');
        div.className = 'mini-item';
        div.innerHTML = `
            <img src="${food.image}" class="mini-thumb">
            <div class="mini-data">
                <h4>${food.name}</h4>
                <p>${food.mood} • ${food.constellation}</p>
            </div>
            <button class="btn-delete" onclick="removeItem(${food.id})">✕</button>
        `;
        display.list.appendChild(div);
    });
}

window.removeItem = function(id) {
    SoundManager.play('click'); // Keep generic click for delete
    if (currentTab === 'liked') {
        likedItems.delete(id);
        localStorage.setItem('likedFoods', JSON.stringify([...likedItems]));
    } else {
        savedItems.delete(id);
        localStorage.setItem('savedFoods', JSON.stringify([...savedItems]));
    }
    renderCollection();
}

/* =========================================
   5. LISTENERS
   ========================================= */

// --- 1. MOOD SOUND (New!) ---
selects.mood.addEventListener('change', () => {
    SoundManager.play('moodPop'); // Cute bubble pop
});

// --- 2. CONSTELLATION SOUND ---
selects.constel.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val !== 'any') SoundManager.play(val);
    else SoundManager.play('click');
});

// --- 3. MBTI SOUND IS HANDLED IN FAIRY SECTION BELOW ---

// Navigation Buttons
document.getElementById('start-btn').addEventListener('click', () => {
    currentFilteredList = getFilteredFoods();
    if (currentFilteredList.length === 0) alert("No match found! Showing random foods.");
    navigateTo('game');
    generateRandomFood();
});

document.getElementById('collection-btn').addEventListener('click', () => {
    navigateTo('collection');
    renderCollection();
});

document.getElementById('back-home-btn').addEventListener('click', () => navigateTo('home'));
document.getElementById('back-home-from-collection').addEventListener('click', () => navigateTo('home'));

// Game Actions
document.getElementById('random-btn').addEventListener('click', () => { 
    SoundManager.play('click'); 
    generateRandomFood(); 
});

document.getElementById('btn-like').addEventListener('click', () => {
    SoundManager.play('click');
    if (!currentFoodId) return;
    likedItems.has(currentFoodId) ? likedItems.delete(currentFoodId) : likedItems.add(currentFoodId);
    localStorage.setItem('likedFoods', JSON.stringify([...likedItems]));
    updateActionButtons(currentFoodId);
});

document.getElementById('btn-save').addEventListener('click', () => {
    SoundManager.play('click');
    if (!currentFoodId) return;
    savedItems.has(currentFoodId) ? savedItems.delete(currentFoodId) : savedItems.add(currentFoodId);
    localStorage.setItem('savedFoods', JSON.stringify([...savedItems]));
    updateActionButtons(currentFoodId);
});

// Tabs
document.getElementById('tab-liked').addEventListener('click', function() {
    SoundManager.play('click');
    currentTab = 'liked';
    this.classList.add('active');
    document.getElementById('tab-saved').classList.remove('active');
    renderCollection();
});

document.getElementById('tab-saved').addEventListener('click', function() {
    SoundManager.play('click');
    currentTab = 'saved';
    this.classList.add('active');
    document.getElementById('tab-liked').classList.remove('active');
    renderCollection();
});

/* =========================================
   6. 🧚‍♀️ FAIRY DUST ANIMATION
   ========================================= */
const mbtiColors = {
    'Analyst': '#e0b0ff',   
    'Diplomat': '#98fb98',  
    'Sentinel': '#87cefa',  
    'Explorer': '#fff176'   
};

let currentFairyColor = null;

// MBTI Dropdown Listener
document.getElementById('select-mbti').addEventListener('change', (e) => {
    const selectedGroup = e.target.value;
    
    // Play the New MBTI Pop Sound
    SoundManager.play('mbtiPop'); 

    if (mbtiColors[selectedGroup]) {
        currentFairyColor = mbtiColors[selectedGroup];
    } else {
        currentFairyColor = null;
    }
});

document.addEventListener('mousemove', (e) => {
    if (!currentFairyColor) return;
    const homeScreen = document.getElementById('home-screen');
    if (!homeScreen.classList.contains('active-screen')) return;

    if (Math.random() > 0.3) return; 

    createFairyDust(e.clientX, e.clientY, currentFairyColor);
});

function createFairyDust(x, y, color) {
    const dust = document.createElement('div');
    dust.classList.add('fairy-dust');
    dust.style.left = `${x}px`;
    dust.style.top = `${y}px`;
    dust.style.backgroundColor = color;
    dust.style.color = color;
    document.body.appendChild(dust);
    setTimeout(() => { dust.remove(); }, 1000);
}