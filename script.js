
// ==========================================
// 1. RECIPES DATA
// ==========================================

const recipes = [

    // RECIPE 1
    {
        name: "Margherita Pizza",
        description: "Classic Italian pizza with fresh mozzarella and basil",
        category: "Italian",
        level: "Intermediate",
        rating: "4.9",
        reviews: "(512 reviews)",
        prep: "20 min",
        cook: "20 min",
        servings: "4 people",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900",

        ingredients: [
            "2 cups pizza flour",
            "1 cup warm water",
            "2 tablespoons olive oil",
            "200g mozzarella cheese",
            "Fresh basil leaves",
            "Tomato sauce"
        ],

        instructions: [
            "Prepare the pizza dough and let it rest.",
            "Preheat oven to maximum temperature.",
            "Spread tomato sauce over the dough.",
            "Add mozzarella cheese and fresh basil.",
            "Bake until the crust is golden brown."
        ],

        tips: [
            "Use a pizza stone for crispier crust",
            "Use fresh mozzarella for better flavor",
            "Do not overload the pizza with toppings"
        ],

        nutrition: {
            Calories: "580 kcal",
            Protein: "24g",
            Carbohydrates: "68g",
            Fat: "22g",
            Fiber: "4g",
            Sodium: "920mg"
        }
    },

    // RECIPE 2
    {
        name: "Classic Beef Burger",
        description: "Juicy homemade burger with all the fixings",
        category: "American",
        level: "Easy",
        rating: "4.8",
        reviews: "(427 reviews)",
        prep: "15 min",
        cook: "15 min",
        servings: "2 people",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",

        ingredients: [
            "300g ground beef",
            "2 burger buns",
            "2 slices cheddar cheese",
            "Lettuce and tomato",
            "Salt and black pepper",
            "Burger sauce"
        ],

        instructions: [
            "Season the ground beef.",
            "Shape the beef into burger patties.",
            "Cook patties in a hot pan.",
            "Add cheese and allow it to melt.",
            "Assemble burgers with fresh vegetables."
        ],

        tips: [
            "Don't press down on burgers while cooking",
            "Make indent in center to prevent burgers from puffing up",
            "Let patties rest before serving"
        ],

        nutrition: {
            Calories: "650 kcal",
            Protein: "35g",
            Carbohydrates: "42g",
            Fat: "32g",
            Fiber: "3g",
            Sodium: "850mg"
        }
    },

    // RECIPE 3
    {
        name: "French Onion Soup",
        description: "Rich beef broth with caramelized onions and melted cheese",
        category: "French",
        level: "Intermediate",
        rating: "4.7",
        reviews: "(267 reviews)",
        prep: "15 min",
        cook: "45 min",
        servings: "4 people",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=900",

        ingredients: [
            "4 large onions",
            "4 cups beef broth",
            "2 tablespoons butter",
            "Fresh thyme",
            "French bread",
            "Gruyere cheese"
        ],

        instructions: [
            "Melt butter in a large pot.",
            "Add onions and cook until caramelized.",
            "Pour in beef broth and add thyme.",
            "Simmer for 20 minutes.",
            "Serve with toasted bread and melted cheese."
        ],

        tips: [
            "Cook onions slowly for deeper flavor",
            "Use good quality beef broth",
            "Toast bread before adding cheese"
        ],

        nutrition: {
            Calories: "320 kcal",
            Protein: "12g",
            Carbohydrates: "38g",
            Fat: "14g",
            Fiber: "4g",
            Sodium: "680mg"
        }
    },

    // RECIPE 4
    {
        name: "Chicken Alfredo",
        description: "Creamy pasta with tender chicken and parmesan cheese",
        category: "Italian",
        level: "Intermediate",
        rating: "4.9",
        reviews: "(389 reviews)",
        prep: "15 min",
        cook: "25 min",
        servings: "3 people",
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900",

        ingredients: [
            "300g fettuccine pasta",
            "250g chicken breast",
            "1 cup heavy cream",
            "1/2 cup parmesan cheese",
            "2 tablespoons butter",
            "2 cloves garlic",
            "Salt and black pepper"
        ],

        instructions: [
            "Boil pasta in salted water until al dente.",
            "Cut chicken into small pieces and season.",
            "Cook chicken in butter until golden.",
            "Add garlic and heavy cream.",
            "Stir in parmesan cheese.",
            "Mix pasta with the sauce and serve."
        ],

        tips: [
            "Use freshly grated parmesan cheese",
            "Do not overcook the chicken",
            "Save some pasta water to adjust the sauce"
        ],

        nutrition: {
            Calories: "620 kcal",
            Protein: "38g",
            Carbohydrates: "55g",
            Fat: "28g",
            Fiber: "3g",
            Sodium: "710mg"
        }
    },

    // RECIPE 5
    {
        name: "Chicken Caesar Salad",
        description: "Fresh lettuce with grilled chicken and creamy Caesar dressing",
        category: "Healthy",
        level: "Easy",
        rating: "4.8",
        reviews: "(315 reviews)",
        prep: "15 min",
        cook: "15 min",
        servings: "2 people",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=900",

        ingredients: [
            "2 cups romaine lettuce",
            "200g grilled chicken breast",
            "1/2 cup croutons",
            "1/4 cup parmesan cheese",
            "3 tablespoons Caesar dressing",
            "Black pepper",
            "1 lemon"
        ],

        instructions: [
            "Wash and dry the lettuce.",
            "Season and grill the chicken breast.",
            "Cut chicken into thin slices.",
            "Add lettuce and croutons to a bowl.",
            "Add Caesar dressing and parmesan.",
            "Top with grilled chicken and serve."
        ],

        tips: [
            "Keep lettuce completely dry",
            "Grill chicken until fully cooked",
            "Add dressing just before serving"
        ],

        nutrition: {
            Calories: "390 kcal",
            Protein: "35g",
            Carbohydrates: "18g",
            Fat: "19g",
            Fiber: "4g",
            Sodium: "620mg"
        }
    },

    // RECIPE 6
    {
        name: "American Pancakes",
        description: "Soft and fluffy pancakes served with maple syrup and fresh berries",
        category: "Breakfast",
        level: "Easy",
        rating: "4.9",
        reviews: "(624 reviews)",
        prep: "10 min",
        cook: "15 min",
        servings: "4 people",
        image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=900",

        ingredients: [
            "1 cup all-purpose flour",
            "1 cup milk",
            "1 egg",
            "2 tablespoons sugar",
            "2 teaspoons baking powder",
            "2 tablespoons melted butter",
            "Maple syrup",
            "Fresh blueberries"
        ],

        instructions: [
            "Mix flour, sugar and baking powder.",
            "Add milk, egg and melted butter.",
            "Whisk until the batter is combined.",
            "Heat a non-stick pan.",
            "Pour batter into small circles.",
            "Flip when bubbles appear.",
            "Serve with maple syrup and berries."
        ],

        tips: [
            "Do not overmix the batter",
            "Cook over medium-low heat",
            "Wait for bubbles before flipping"
        ],

        nutrition: {
            Calories: "350 kcal",
            Protein: "10g",
            Carbohydrates: "52g",
            Fat: "12g",
            Fiber: "2g",
            Sodium: "480mg"
        }
    },

    // RECIPE 7
    {
        name: "Salmon Sushi Rolls",
        description: "Japanese sushi rolls filled with salmon, avocado and rice",
        category: "Japanese",
        level: "Advanced",
        rating: "4.9",
        reviews: "(278 reviews)",
        prep: "30 min",
        cook: "20 min",
        servings: "3 people",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=900",

        ingredients: [
            "2 cups sushi rice",
            "200g sushi-grade salmon",
            "2 sheets nori",
            "1 ripe avocado",
            "2 tablespoons rice vinegar",
            "Soy sauce",
            "Wasabi",
            "Pickled ginger"
        ],

        instructions: [
            "Wash and cook sushi rice.",
            "Season rice with rice vinegar.",
            "Slice salmon and avocado into strips.",
            "Place nori on a bamboo rolling mat.",
            "Spread rice evenly over the nori.",
            "Add salmon and avocado.",
            "Roll tightly and cut into pieces.",
            "Serve with soy sauce and wasabi."
        ],

        tips: [
            "Use properly handled sushi-grade fish",
            "Keep your hands slightly wet when handling rice",
            "Use a sharp knife to cut clean sushi rolls"
        ],

        nutrition: {
            Calories: "420 kcal",
            Protein: "25g",
            Carbohydrates: "58g",
            Fat: "12g",
            Fiber: "4g",
            Sodium: "520mg"
        }
    }

];


// ==========================================
// 2. VARIABLES
// ==========================================

let currentRecipe = 0;

let currentTab = "ingredients";

let favorites =
    JSON.parse(localStorage.getItem("favorites")) || [];

let history =
    JSON.parse(localStorage.getItem("history")) || [];


// ==========================================
// 3. RENDER RECIPE
// ==========================================

function renderRecipe() {

    const recipe = recipes[currentRecipe];

    document.getElementById("recipeImage").src = recipe.image;

    document.getElementById("recipeName").textContent = recipe.name;

    document.getElementById("description").textContent = recipe.description;

    document.getElementById("category").textContent = recipe.category;

    document.getElementById("level").textContent = recipe.level;

    document.getElementById("rating").textContent = recipe.rating;

    document.getElementById("reviews").textContent = recipe.reviews;

    document.getElementById("prepTime").textContent = recipe.prep;

    document.getElementById("cookTime").textContent = recipe.cook;

    document.getElementById("servings").textContent = recipe.servings;


    // Show warning if total time exceeds 45 minutes

    const totalTime =
        parseInt(recipe.prep) + parseInt(recipe.cook);

    document.getElementById("warning").style.display =
        totalTime > 45 ? "flex" : "none";


    // Save current recipe in history

    history = history.filter(item => item !== recipe.name);

    history.unshift(recipe.name);

    history = history.slice(0, 10);

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );


    updateFavoriteIcon();

    renderTab();

}


// ==========================================
// 4. CHANGE TABS
// ==========================================

function changeTab(tab, button) {

    currentTab = tab;

    document.querySelectorAll(".tab").forEach(item => {

        item.classList.remove("active");

    });

    button.classList.add("active");

    renderTab();

}


// ==========================================
// 5. RENDER TAB CONTENT
// ==========================================

function renderTab() {

    const recipe = recipes[currentRecipe];

    const content = document.getElementById("tabContent");


    // INGREDIENTS TAB

    if (currentTab === "ingredients") {

        content.innerHTML = recipe.ingredients.map(item => `

            <div class="ingredient">

                <i class="fa-solid fa-circle-check"></i>

                ${item}

            </div>

        `).join("");

    }


    // INSTRUCTIONS TAB

    else if (currentTab === "instructions") {

        content.innerHTML = recipe.instructions.map((item, index) => `

            <div class="instruction">

                <strong>${index + 1}.</strong>

                ${item}

            </div>

        `).join("");

    }


    // CHEF'S TIPS TAB

    else if (currentTab === "tips") {

        content.innerHTML = recipe.tips.map(item => `

            <div class="tip">

                <i class="fa-solid fa-lightbulb"></i>

                ${item}

            </div>

        `).join("");

    }


    // NUTRITION TAB

    else if (currentTab === "nutrition") {

        content.innerHTML = `

            <div class="nutrition-grid">

                ${Object.entries(recipe.nutrition).map(([name, value]) => `

                    <div class="nutrition-item">

                        <strong>${name}</strong>

                        <span>${value}</span>

                    </div>

                `).join("")}

            </div>

        `;

    }

}


// ==========================================
// 6. NEXT RECIPE
// ==========================================

function nextRecipe() {

    currentRecipe =
        (currentRecipe + 1) % recipes.length;

    currentTab = "ingredients";

    document.querySelectorAll(".tab").forEach(item => {

        item.classList.remove("active");

    });

    document.querySelector(".tab").classList.add("active");

    renderRecipe();

}


// ==========================================
// 7. TOGGLE FAVORITE
// ==========================================

function toggleFavorite() {

    const name = recipes[currentRecipe].name;

    if (favorites.includes(name)) {

        favorites = favorites.filter(item => item !== name);

    } else {

        favorites.push(name);

    }

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    updateFavoriteIcon();

}


// ==========================================
// 8. UPDATE FAVORITE ICON
// ==========================================

function updateFavoriteIcon() {

    const name = recipes[currentRecipe].name;

    const icon = document.getElementById("favoriteIcon");

    if (favorites.includes(name)) {

        icon.className = "fa-solid fa-bookmark";

    } else {

        icon.className = "fa-regular fa-bookmark";

    }

}


// ==========================================
// 9. SHARE RECIPE
// ==========================================

function shareRecipe() {

    const name = recipes[currentRecipe].name;

    if (navigator.share) {

        navigator.share({

            title: name,

            text: "Check out this delicious recipe!"

        }).catch(error => {

            console.log("Sharing cancelled or failed:", error);

        });

    } else {

        navigator.clipboard.writeText(name)

            .then(() => {

                alert("Recipe name copied!");

            })

            .catch(() => {

                alert("Unable to copy recipe name.");

            });

    }

}


// ==========================================
// 10. SHOW FAVORITES
// ==========================================

function showFavorites() {

    if (favorites.length > 0) {

        alert(
            "Your Favorite Recipes:\n\n" +
            favorites.join("\n")
        );

    } else {

        alert("No favorite recipes yet!");

    }

}


// ==========================================
// 11. SHOW HISTORY
// ==========================================

function showHistory() {

    if (history.length > 0) {

        alert(
            "Recently Viewed Recipes:\n\n" +
            history.join("\n")
        );

    } else {

        alert("No recipe history yet!");

    }

}


// ==========================================
// 12. SETTINGS
// ==========================================

function showSettings() {

    alert("What's For Dinner Settings");

}


// ==========================================
// 13. START APPLICATION
// ==========================================

renderRecipe();
