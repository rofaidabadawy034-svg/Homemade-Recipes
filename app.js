let language = localStorage.getItem("language") || "en";
let currentCategory = "All";
let currentRecipe = null;


/* =========================
   STORAGE
========================= */

function getUser() {
    return JSON.parse(localStorage.getItem("user")) || null;
}

function saveUser(user) {
    localStorage.setItem("user", JSON.stringify(user));
}

function getSaved() {
    return JSON.parse(localStorage.getItem("savedRecipes")) || [];
}

function saveSaved(list) {
    localStorage.setItem("savedRecipes", JSON.stringify(list));
}

function getShopping() {
    return JSON.parse(localStorage.getItem("shoppingList")) || [];
}

function saveShopping(list) {
    localStorage.setItem("shoppingList", JSON.stringify(list));
}


/* =========================
   TRANSLATIONS
========================= */

const translations = {

    en: {
        signIn: "Sign In",
        getStarted: "Get Started",
        back: "← Back",

        welcome: "Welcome!",
        createProfile: "Create your cooking profile",

        name: "Name",
        email: "Email",
        password: "Password",
        continue: "Continue",

        home: "Home",
        recipes: "Recipes",
        saved: "Saved",
        shopping: "Shopping List",
        profile: "Profile",

        welcomeBack: "WELCOME BACK",
        cookingToday: "What are you cooking today?",
        search: "Search for a recipe...",

        explore: "Explore Categories",
        popular: "Popular Recipes",
        viewAll: "View All",

        discover: "DISCOVER",
        findRecipe: "Find something delicious to make.",

        savedRecipes: "Saved Recipes ❤️",
        favorites: "YOUR FAVORITES",

        shoppingTitle: "Shopping List 🛒",
        shoppingSubtitle: "DON'T FORGET ANYTHING",

        profileTitle: "Profile",
        changePhoto: "Change Photo",
        photoAdded: "Profile photo updated",
        logout: "Log Out",

        ingredients: "Ingredients",
        addIngredients: "Add Missing Ingredients",
        howTo: "How to Make It",
        viewRecipe: "View Recipe",
        backRecipes: "← Back to Recipes",

        noSaved: "No saved recipes yet",
        noSavedText: "Save recipes you love and find them here.",

        emptyShopping: "Your shopping list is empty",
        emptyShoppingText: "Add missing ingredients from a recipe.",

        added: "Added to shopping list 🛒",
        savedMessage: "Recipe saved ❤️",
        removedMessage: "Recipe removed."
    },


    ar: {
        signIn: "تسجيل الدخول",
        getStarted: "ابدئ الآن",
        back: "← رجوع",

        welcome: "أهلًا بيك!",
        createProfile: "اعمل ملفك الشخصي للطبخ",

        name: "الاسم",
        email: "البريد الإلكتروني",
        password: "كلمة المرور",
        continue: "متابعة",

        home: "الرئيسية",
        recipes: "الوصفات",
        saved: "المحفوظات",
        shopping: "قائمة التسوق",
        profile: "الملف الشخصي",

        
        cookingToday: "هتطبخ إيه النهارده؟",
        search: "ابحث عن وصفة...",

        explore: "استكشف التصنيفات",
        popular: "وصفات مميزة",
        viewAll: "عرض الكل",

        discover: "اكتشف وصفات جديدة",
        findRecipe: "اختار وصفة لذيذة تعملها النهارده.",

        savedRecipes: "الوصفات المحفوظة ❤️",
        favorites: "وصفاتك المفضلة",

        shoppingTitle: "قائمة التسوق 🛒",
        shoppingSubtitle: "متنساش أي حاجة",

        profileTitle: "الملف الشخصي",
        changePhoto: "تغيير الصورة",
        photoAdded: "تم تحديث صورة البروفايل",
        logout: "تسجيل الخروج",

        ingredients: "المكونات",
        addIngredients: "إضافة المكونات الناقصة",
        howTo: "طريقة التحضير",
        viewRecipe: "عرض الوصفة",
        backRecipes: "← العودة للوصفات",

        noSaved: "مفيش وصفات محفوظة لسه",
        noSavedText: "احفظ الوصفات اللي بتحبها وهتلاقيها هنا.",

        emptyShopping: "قائمة التسوق فاضية",
        emptyShoppingText: "أضف المكونات الناقصة من أي وصفة.",

        added: "تمت الإضافة لقائمة التسوق 🛒",
        savedMessage: "تم حفظ الوصفة ❤️",
        removedMessage: "تم حذف الوصفة."
    }

};


function t(key) {
    return translations[language][key] || key;
}


/* =========================
   ELEMENTS
========================= */

const landingPage = document.getElementById("landingPage");
const loginPage = document.getElementById("loginPage");
const mainApp = document.getElementById("mainApp");

const getStarted = document.getElementById("getStarted");
const landingLogin = document.getElementById("landingLogin");
const backLanding = document.getElementById("backLanding");

const loginForm = document.getElementById("loginForm");

const welcomeName = document.getElementById("welcomeName");

const searchInput = document.getElementById("searchInput");

const languageBtn = document.getElementById("languageBtn");
const darkModeBtn = document.getElementById("darkModeBtn");


/* =========================
   CATEGORIES
   ONLY THE CATEGORIES
   THAT WE CURRENTLY HAVE
========================= */

const categories = [
    "All",
    "Desserts",
    "Pastries",
    "Pasta",
    "Main Dishes",
    "Breakfast",
    "Drinks",
    "Popular Egyptian Food"
];


const categoryNames = {

    All: {
        en: "All",
        ar: "الكل"
    },

    Desserts: {
        en: "Desserts",
        ar: "حلويات"
    },

    Pastries: {
        en: "Pastries",
        ar: "معجنات"
    },

    Pasta: {
        en: "Pasta",
        ar: "مكرونات"
    },

    "Main Dishes": {
        en: "Main Dishes",
        ar: "مأكولات"
    },

    Breakfast: {
        en: "Breakfast",
        ar: "فطار"
    },

    Drinks: {
        en: "Drinks",
        ar: "مشروبات"
    },

    "Popular Egyptian Food": {
        en: "Popular Egyptian Food",
        ar: "أكلات شعبية"
    }

};


/* =========================
   LOGIN
========================= */

function showLogin() {

    landingPage.classList.add("hidden");
    loginPage.classList.remove("hidden");

}

getStarted.addEventListener("click", showLogin);
landingLogin.addEventListener("click", showLogin);


backLanding.addEventListener("click", () => {

    loginPage.classList.add("hidden");
    landingPage.classList.remove("hidden");

});


loginForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name =
        document.getElementById("nameInput").value.trim();

    const email =
        document.getElementById("emailInput").value.trim();

    const password =
        document.getElementById("passwordInput").value.trim();


    const user = {
        name,
        email,
        password
    };


    saveUser(user);

    loginPage.classList.add("hidden");
    mainApp.classList.remove("hidden");

    updateUser();
    renderEverything();

    toast(`Welcome, ${name}! 👋`);

});


/* =========================
   USER
========================= */

function updateUser() {

    const user = getUser();

    if (!user) return;

    welcomeName.textContent = user.name;

    document.getElementById("profileName").textContent =
        user.name;

    document.getElementById("profileEmail").textContent =
        user.email;

    const profileInitial =
        document.getElementById("profileInitial");

    if (user.photo) {
        profileInitial.innerHTML = `<img src="${user.photo}" alt="${user.name}">`;
        profileInitial.classList.add("has-photo");
    } else {
        profileInitial.textContent =
            user.name.charAt(0).toUpperCase();
        profileInitial.classList.remove("has-photo");
    }

    updateStats();

}


/* =========================
   PROFILE PHOTO
========================= */

const profilePhotoInput =
    document.getElementById("profilePhotoInput");

if (profilePhotoInput) {
    profilePhotoInput.addEventListener("change", function () {
        const file = this.files?.[0];
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            this.value = "";
            return;
        }

        const reader = new FileReader();
        reader.onload = function () {
            const user = getUser();
            if (!user) return;

            user.photo = reader.result;
            saveUser(user);
            updateUser();
            toast(t("photoAdded"));
        };
        reader.readAsDataURL(file);
        this.value = "";
    });
}


/* =========================
   NAVIGATION
========================= */

document.querySelectorAll("[data-page]").forEach(button => {

    button.addEventListener("click", () => {

        openPage(button.dataset.page);

    });

});


function openPage(page) {

    document.querySelectorAll(".page").forEach(section => {

        section.classList.add("hidden");

    });


    const target =
        document.getElementById(page + "Page");


    if (target) {

        target.classList.remove("hidden");

    }


    if (page === "saved") {
        renderSaved();
    }

    if (page === "shopping") {
        renderShopping();
    }

    if (page === "profile") {
        updateStats();
    }

}


/* =========================
   CATEGORY BUTTONS
========================= */

function renderCategories() {

    const containers = [

        document.getElementById("homeCategories"),
        document.getElementById("recipeCategories")

    ];


    containers.forEach(container => {

        if (!container) return;

        container.innerHTML = "";


        categories.forEach(category => {

            const button =
                document.createElement("button");


            button.className =
                "category-btn";


            if (category === currentCategory) {

                button.classList.add("active");

            }


            button.textContent =
                categoryNames[category][language];


            button.addEventListener("click", () => {

                currentCategory = category;


                /* مهم جدًا */

                renderCategories();

                renderHome();

                renderRecipes();

            });


            container.appendChild(button);

        });

    });

}


/* =========================
   GET FILTERED RECIPES
========================= */

function getFilteredRecipes() {

    if (currentCategory === "All") {

        return [...recipes].sort(() => Math.random() - 0.5);

    }

    return recipes.filter(recipe => {

        return recipe.category === currentCategory;

    });

}

/* =========================
   RELIABLE RECIPE IMAGE FALLBACK
========================= */

function getRecipeImage(recipe) {
    if (recipe.image && recipe.image.startsWith("data:")) {
        return recipe.image;
    }

    if (typeof localRecipeImage === "function") {
        return localRecipeImage(
            recipe.name?.en || "Recipe",
            "🍽️"
        );
    }

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700">
            <rect width="100%" height="100%" fill="#fffaf3"/>
            <text x="50%" y="48%" text-anchor="middle" font-size="120">🍽️</text>
            <text x="50%" y="65%" text-anchor="middle" font-family="Arial" font-size="36" fill="#70462b">Recipe</text>
        </svg>`);
}

function setImageFallback(img, recipe) {
    img.onerror = () => {
        img.onerror = null;
        img.src = getRecipeImage(recipe);
    };
}


/* =========================
   RECIPE CARD
========================= */

function recipeCard(recipe) {

    const saved =
        getSaved().includes(recipe.id);


    const card =
        document.createElement("article");


    card.className =
        "recipe-card";


    card.innerHTML = `

        <div class="recipe-img">

            <img
                src="${recipe.image}"
                alt="${recipe.name[language]}"
                loading="lazy"
            >

            <button
                class="save-btn"
                type="button"
            >
                ${saved ? "❤️" : "♡"}
            </button>

        </div>


        <div class="recipe-info">

            <small>
                ${
                    categoryNames[recipe.category]?.[language]
                    || recipe.category
                }
            </small>


            <h3>
                ${recipe.name[language]}
            </h3>


            <div class="meta">

                <span>
                    ⏱ ${recipe.time}
                </span>

                <span>
                    ${recipe.difficulty[language]}
                </span>

            </div>


            <button
                class="view-btn"
                type="button"
            >
                ${t("viewRecipe")}
            </button>

        </div>

    `;


    const cardImage = card.querySelector(".recipe-img img");
    setImageFallback(cardImage, recipe);

    card
        .querySelector(".save-btn")
        .addEventListener("click", () => {

            toggleSaved(recipe.id);

        });


    card
        .querySelector(".view-btn")
        .addEventListener("click", () => {

            openRecipe(recipe.id);

        });


    return card;

}


/* =========================
   HOME RECIPES
========================= */

function renderHome() {

    const container =
        document.getElementById("homeRecipes");


    if (!container) return;


    container.innerHTML = "";


    const filtered =
        getFilteredRecipes();


    /*
       Home shows maximum 6 recipes
       but they MUST respect the
       selected category.
    */

    filtered
        .slice(0, 40)
        .forEach(recipe => {

            container.appendChild(
                recipeCard(recipe)
            );

        });


    if (filtered.length === 0) {

        container.innerHTML = `

            <div class="empty">

                <div class="empty-icon">
                    🍽️
                </div>

                <h2>
                    ${
                        language === "ar"
                        ? "مفيش وصفات في التصنيف ده لسه"
                        : "No recipes in this category yet"
                    }
                </h2>

            </div>

        `;

    }

}


/* =========================
   RECIPES PAGE
========================= */

function renderRecipes() {

    const container =
        document.getElementById("recipesGrid");


    if (!container) return;


    container.innerHTML = "";


    const filtered =
        getFilteredRecipes();


    if (filtered.length === 0) {

        container.innerHTML = `

            <div class="empty">

                <div class="empty-icon">
                    🍽️
                </div>

                <h2>
                    ${
                        language === "ar"
                        ? "مفيش وصفات في التصنيف ده لسه"
                        : "No recipes in this category yet"
                    }
                </h2>

            </div>

        `;

        return;

    }


    filtered.forEach(recipe => {

        container.appendChild(
            recipeCard(recipe)
        );

    });

}


/* =========================
   SEARCH
========================= */

searchInput.addEventListener("input", function() {

    const value =
        this.value.toLowerCase().trim();


    const container =
        document.getElementById("homeRecipes");


    if (!container) return;


    container.innerHTML = "";


    const filtered =
        getFilteredRecipes();


    const result =
        filtered.filter(recipe => {

            return (

                recipe.name.en
                    .toLowerCase()
                    .includes(value)

                ||

                recipe.name.ar
                    .includes(value)

            );

        });


    result.forEach(recipe => {

        container.appendChild(
            recipeCard(recipe)
        );

    });

});


/* =========================
   SAVE
========================= */

function toggleSaved(id) {

    let saved =
        getSaved();


    if (saved.includes(id)) {

        saved =
            saved.filter(item =>
                item !== id
            );

        toast(t("removedMessage"));

    } else {

        saved.push(id);

        toast(t("savedMessage"));

    }


    saveSaved(saved);


    renderHome();
    renderRecipes();
    renderSaved();

    updateStats();

}


/* =========================
   SAVED PAGE
========================= */

function renderSaved() {

    const container =
        document.getElementById("savedGrid");


    if (!container) return;


    container.innerHTML = "";


    const saved =
        getSaved();


    const result =
        recipes.filter(recipe =>
            saved.includes(recipe.id)
        );


    if (result.length === 0) {

        container.innerHTML = `

            <div class="empty">

                <div class="empty-icon">
                    ♡
                </div>

                <h2>
                    ${t("noSaved")}
                </h2>

                <p>
                    ${t("noSavedText")}
                </p>

            </div>

        `;

        return;

    }


    result.forEach(recipe => {

        container.appendChild(
            recipeCard(recipe)
        );

    });

}


/* =========================
   OPEN RECIPE
========================= */

function openRecipe(id) {

    currentRecipe =
        recipes.find(recipe =>
            recipe.id === id
        );


    if (!currentRecipe) return;


    document.querySelectorAll(".page").forEach(page => {

        page.classList.add("hidden");

    });


    document
        .getElementById("recipeDetailsPage")
        .classList.remove("hidden");


    renderRecipeDetails();

}


/* =========================
   RECIPE DETAILS
========================= */

function renderRecipeDetails() {

    if (!currentRecipe) return;


    const recipe =
        currentRecipe;


    const container =
        document.getElementById("recipeDetails");


    if (!container) return;


    const ingredients =
        recipe.ingredients
            .map(ingredient => {

                return `

                    <label class="ingredient">

                        <input
                            type="checkbox"
                            data-ingredient="${
                                ingredient.name[language]
                            }"
                        >

                        <span>
                            ${
                                ingredient.name[language]
                            }
                        </span>

                        <span class="ingredient-quantity">
                            ${ingredient.quantity}
                        </span>

                    </label>

                `;

            })
            .join("");


    const steps =
        recipe.steps[language]
            .map((step, index) => {

                return `

                    <div class="step">

                        <div class="step-number">
                            ${index + 1}
                        </div>

                        <p>
                            ${step}
                        </p>

                    </div>

                `;

            })
            .join("");


    container.innerHTML = `

        <div class="detail-header">

            <img
                src="${recipe.image}"
                alt="${recipe.name[language]}"
            >

            <div>

                <span class="detail-category">

                    ${
                        categoryNames[
                            recipe.category
                        ]?.[language]
                        || recipe.category
                    }

                </span>


                <h1>
                    ${recipe.name[language]}
                </h1>


                <div class="meta">

                    <span>
                        ⏱ ${recipe.time}
                    </span>

                    <span>
                        ${recipe.difficulty[language]}
                    </span>

                </div>

            </div>

        </div>


        <div class="detail-content">

            <h2>
                ${t("ingredients")}
            </h2>


            <div class="ingredients">

                ${ingredients}

            </div>


            <button
                id="addIngredients"
                class="primary-btn"
                type="button"
            >
                ${t("addIngredients")}
            </button>


            <div class="steps">

                <h2>
                    ${t("howTo")}
                </h2>

                ${steps}

            </div>

        </div>

    `;

    const detailImage = container.querySelector(".detail-header img");
    if (detailImage) setImageFallback(detailImage, recipe);

    document
        .getElementById("addIngredients")
        .addEventListener(
            "click",
            addIngredients
        );

}


/* =========================
   SHOPPING LIST
========================= */

function addIngredients() {

    const checked =
        document.querySelectorAll(
            "[data-ingredient]:checked"
        );


    let list =
        getShopping();


    checked.forEach(checkbox => {

        const ingredient =
            checkbox.dataset.ingredient;


        if (!list.includes(ingredient)) {

            list.push(ingredient);

        }

    });


    saveShopping(list);

    updateStats();

    toast(t("added"));

}


function renderShopping() {

    const container =
        document.getElementById("shoppingList");


    if (!container) return;


    container.innerHTML = "";


    const list =
        getShopping();


    if (list.length === 0) {

        container.innerHTML = `

            <div class="empty">

                <div class="empty-icon">
                    🛒
                </div>

                <h2>
                    ${t("emptyShopping")}
                </h2>

                <p>
                    ${t("emptyShoppingText")}
                </p>

            </div>

        `;

        return;

    }


    list.forEach((item, index) => {

        const element =
            document.createElement("div");


        element.className =
            "shopping-item";


        element.innerHTML = `

            <label>

                <input type="checkbox">

                <span>
                    ${item}
                </span>

            </label>


            <button type="button">
                ×
            </button>

        `;


        element
            .querySelector("button")
            .addEventListener("click", () => {

                let list =
                    getShopping();

                list.splice(index, 1);

                saveShopping(list);

                renderShopping();

                updateStats();

            });


        container.appendChild(element);

    });

}


/* =========================
   PROFILE
========================= */

function updateStats() {

    const savedCount =
        document.getElementById("savedCount");

    const shoppingCount =
        document.getElementById("shoppingCount");


    if (savedCount) {

        savedCount.textContent =
            getSaved().length;

    }


    if (shoppingCount) {

        shoppingCount.textContent =
            getShopping().length;

    }

}


/* =========================
   DARK MODE
========================= */

darkModeBtn.addEventListener("click", () => {

    const dark =
        document.body.classList.toggle("dark");


    localStorage.setItem(
        "darkMode",
        dark
    );


    darkModeBtn.textContent =
        dark ? "☀️" : "🌙";

});


function loadDarkMode() {

    const dark =
        localStorage.getItem("darkMode") === "true";


    if (dark) {

        document.body.classList.add("dark");

        darkModeBtn.textContent =
            "☀️";

    }

}


/* =========================
   LANGUAGE
========================= */

languageBtn.addEventListener("click", () => {

    language =
        language === "en"
            ? "ar"
            : "en";


    localStorage.setItem(
        "language",
        language
    );


    applyLanguage();

});


function applyLanguage() {

    document.documentElement.lang =
        language;


    document.documentElement.dir =
        language === "ar"
            ? "rtl"
            : "ltr";


    document.body.classList.toggle(
        "rtl",
        language === "ar"
    );


    landingLogin.textContent =
        t("signIn");

    getStarted.textContent =
        t("getStarted");

    backLanding.textContent =
        t("back");


    const loginTitle =
        document.querySelector(".login-card h2");

    if (loginTitle) {
        loginTitle.textContent =
            t("welcome");
    }


    const loginSubtitle =
        document.querySelector(".login-subtitle");

    if (loginSubtitle) {
        loginSubtitle.textContent =
            t("createProfile");
    }


    const labels =
        document.querySelectorAll(
            ".login-card label"
        );


    if (labels.length >= 3) {

        labels[0].textContent =
            t("name");

        labels[1].textContent =
            t("email");

        labels[2].textContent =
            t("password");

    }


    const loginButton =
        document.querySelector(
            "#loginForm button"
        );

    if (loginButton) {

        loginButton.textContent =
            t("continue");

    }


    const navHome =
        document.querySelector(
            '[data-page="home"]'
        );

    const navRecipes =
        document.querySelector(
            '[data-page="recipes"]'
        );

    const navSaved =
        document.querySelector(
            '[data-page="saved"]'
        );

    const navShopping =
        document.querySelector(
            '[data-page="shopping"]'
        );

    const navProfile =
        document.querySelector(
            '[data-page="profile"]'
        );


    if (navHome)
        navHome.textContent = t("home");

    if (navRecipes)
        navRecipes.textContent = t("recipes");

    if (navSaved)
        navSaved.textContent = t("saved");

    if (navShopping)
        navShopping.textContent = t("shopping");

    if (navProfile)
        navProfile.textContent = t("profile");

    const changePhotoBtn = document.getElementById("changePhotoBtn");
    if (changePhotoBtn) changePhotoBtn.textContent = t("changePhoto");


    languageBtn.textContent =
        language === "en"
            ? "عربي"
            : "English";


    const welcomeEyebrow =
        document.querySelector(
            ".welcome .eyebrow"
        );

    if (welcomeEyebrow)
        welcomeEyebrow.textContent =
            t("welcomeBack");


    const welcomeText =
        document.querySelector(
            ".welcome p"
        );

    if (welcomeText)
        welcomeText.textContent =
            t("cookingToday");


    if (searchInput)
        searchInput.placeholder =
            t("search");


    const sectionTitle =
        document.querySelector(
            ".section-title h2"
        );

    if (sectionTitle)
        sectionTitle.textContent =
            t("explore");


    const popularTitle =
        document.querySelector(
            ".section-heading h2"
        );

    if (popularTitle)
        popularTitle.textContent =
            t("popular");


    const viewAll =
        document.querySelector(
            ".section-heading .text-btn"
        );

    if (viewAll)
        viewAll.textContent =
            t("viewAll");


    const recipesEyebrow =
        document.querySelector(
            "#recipesPage .eyebrow"
        );

    if (recipesEyebrow)
        recipesEyebrow.textContent =
            t("discover");


    const recipesTitle =
        document.querySelector(
            "#recipesPage h1"
        );

    if (recipesTitle)
        recipesTitle.textContent =
            t("recipes");


    const recipesText =
        document.querySelector(
            "#recipesPage p"
        );

    if (recipesText)
        recipesText.textContent =
            t("findRecipe");


    const savedEyebrow =
        document.querySelector(
            "#savedPage .eyebrow"
        );

    if (savedEyebrow)
        savedEyebrow.textContent =
            t("favorites");


    const savedTitle =
        document.querySelector(
            "#savedPage h1"
        );

    if (savedTitle)
        savedTitle.textContent =
            t("savedRecipes");


    const shoppingEyebrow =
        document.querySelector(
            "#shoppingPage .eyebrow"
        );

    if (shoppingEyebrow)
        shoppingEyebrow.textContent =
            t("shoppingSubtitle");


    const shoppingTitle =
        document.querySelector(
            "#shoppingPage h1"
        );

    if (shoppingTitle)
        shoppingTitle.textContent =
            t("shoppingTitle");


    const profileTitle =
        document.querySelector(
            "#profilePage h1"
        );

    if (profileTitle)
        profileTitle.textContent =
            t("profileTitle");


    const logoutBtn =
        document.getElementById(
            "logoutBtn"
        );

    if (logoutBtn)
        logoutBtn.textContent =
            t("logout");


    const backRecipes =
        document.getElementById(
            "backRecipes"
        );

    if (backRecipes)
        backRecipes.textContent =
            t("backRecipes");


    renderEverything();

}


/* =========================
   LOGOUT
========================= */

document
    .getElementById("logoutBtn")
    .addEventListener("click", () => {

        localStorage.removeItem("user");

        mainApp.classList.add("hidden");

        landingPage.classList.remove("hidden");

    });


/* =========================
   TOAST
========================= */

function toast(message) {

    const element =
        document.getElementById("toast");


    if (!element) return;


    element.textContent =
        message;


    element.classList.add("show");


    setTimeout(() => {

        element.classList.remove("show");

    }, 2500);

}


/* =========================
   RENDER EVERYTHING
========================= */

function renderEverything() {

    renderCategories();

    renderHome();

    renderRecipes();

    renderSaved();

    renderShopping();

    updateStats();


    if (currentRecipe) {

        renderRecipeDetails();

    }

}


/* =========================
   BACK TO RECIPES
========================= */

document
    .getElementById("backRecipes")
    .addEventListener("click", () => {

        openPage("recipes");

    });


/* =========================
   INIT
========================= */

function init() {

    loadDarkMode();


    const user =
        getUser();


    if (user) {

        landingPage.classList.add("hidden");

        loginPage.classList.add("hidden");

        mainApp.classList.remove("hidden");

        updateUser();

    }


    applyLanguage();

}


init();