var allRecipes = [
    {
        name: "Vegetable Curry",
        description: "Hearty vegetarian curry with coconut milk",
        image: "./img/photo-1585032226651-759b368d7246 (1).jpg",
        rating: "4.6",
        reviews: "289",
        prepTime: "20 min",
        cookTime: "30 min",
        servings: "4 people",

        ingredients: [
            "2 potatoes, cubed",
            "1 cauliflower, florets",
            "2 carrots, sliced",
            "1 can chickpeas",
            "400ml coconut milk",
            "3 tablespoons curry powder",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "Fresh spinach"
        ],

        instructions: [
            "Heat oil in a large pot. Saute onion and garlic.",
            "Add potatoes and carrots, cook for 5 minutes.",
            "Pour in coconut milk and 1 cup water.",
            "Add cauliflower and chickpeas.",
            "Stir in fresh spinach.",
            "Serve hot with rice or naan bread."
        ],

        nutrition: [
            { name: "Calories", value: "380 kcal", icon: "fa-fire-flame-curved", color: "bg-orange" },
            { name: "Protein", value: "14g", icon: "fa-dumbbell", color: "bg-blue" },
            { name: "Carbohydrates", value: "48g", icon: "fa-wheat-awn", color: "bg-yellow" },
            { name: "Fat", value: "16g", icon: "fa-droplet", color: "bg-red" },
            { name: "Fiber", value: "12g", icon: "fa-seedling", color: "bg-green" },
            { name: "Sodium", value: "480mg", icon: "fa-cube", color: "bg-pink" }
        ],

        tips: [
            "Add vegetables in order of cooking time needed",
            "Adjust curry powder amount to taste",
            "Use coconut milk for creamier curry",
            "Add tofu or paneer if desired"
        ]
    },

    {
        name: "Caesar Salad",
        description: "Classic salad with crispy romaine and creamy dressing",
        image: "./img/photo-1546793665-c74683f339c1.jpg",
        rating: "4.4",
        reviews: "198",
        prepTime: "15 min",
        cookTime: "0 min",
        servings: "2 people",

        ingredients: [
            "Romaine lettuce",
            "1 cup croutons",
            "Parmesan cheese",
            "2 tablespoons Caesar dressing",
            "1 tablespoon olive oil",
            "Salt and black pepper"
        ],

        instructions: [
            "Wash and dry the romaine lettuce.",
            "Cut lettuce into bite-sized pieces.",
            "Add croutons to the lettuce.",
            "Pour Caesar dressing over the salad.",
            "Add Parmesan cheese.",
            "Toss gently and serve fresh."
        ],

        nutrition: [
            { name: "Calories", value: "280 kcal", icon: "fa-fire-flame-curved", color: "bg-orange" },
            { name: "Protein", value: "10g", icon: "fa-dumbbell", color: "bg-blue" },
            { name: "Carbohydrates", value: "18g", icon: "fa-wheat-awn", color: "bg-yellow" },
            { name: "Fat", value: "19g", icon: "fa-droplet", color: "bg-red" },
            { name: "Fiber", value: "4g", icon: "fa-seedling", color: "bg-green" },
            { name: "Sodium", value: "520mg", icon: "fa-cube", color: "bg-pink" }
        ],

        tips: [
            "Use fresh and crispy romaine lettuce.",
            "Add dressing just before serving.",
            "Use freshly grated Parmesan cheese.",
            "Add extra croutons for crunch."
        ]
    }
];


var currentIndex = 0;


function displayRecipe(index) {

    var recipe = allRecipes[index];

    document.getElementById("recipeName").innerHTML = recipe.name;

    document.getElementById("recipeDescription").innerHTML = recipe.description;

    document.getElementById("img").src = recipe.image;

    document.getElementById("span").innerHTML =
        recipe.rating +
        ` <span class="text-muted fw-normal">(${recipe.reviews} reviews)</span>`;

    document.getElementById("time").innerHTML = recipe.prepTime;

    document.getElementById("cooktime").innerHTML = recipe.cookTime;

    document.getElementById("people").innerHTML = recipe.servings;


    var cartouna = "";

    for (var i = 0; i < recipe.ingredients.length; i++) {

        cartouna += `
            <li>
                <span class="num">${i + 1}</span>
                ${recipe.ingredients[i]}
            </li>
        `;

    }

    document.getElementById("ingredientsList").innerHTML = cartouna;


    var instructions = "";

    for (var i = 0; i < recipe.instructions.length; i++) {

        instructions += `
            <li>
                <span class="num">${i + 1}</span>
                ${recipe.instructions[i]}
            </li>
        `;

    }

    document.getElementById("instructionsList").innerHTML = instructions;


    var nutrition = "";

    for (var i = 0; i < recipe.nutrition.length; i++) {

        nutrition += `
            <div class="col-md-6">
                <div class="nutri-card">
                    <div class="nutri-icon ${recipe.nutrition[i].color}">
                        <i class="fa-solid ${recipe.nutrition[i].icon}"></i>
                    </div>
                    <span class="nutri-name">${recipe.nutrition[i].name}</span>
                    <strong class="nutri-value">${recipe.nutrition[i].value}</strong>
                </div>
            </div>
        `;

    }

    document.getElementById("nutritionList").innerHTML = nutrition;


    var tips = "";

    for (var i = 0; i < recipe.tips.length; i++) {

        tips += `
            <div class="tip-card">
                <i class="fa-solid fa-circle-check"></i>
                <span>${recipe.tips[i]}</span>
            </div>
        `;

    }

    document.getElementById("tipsList").innerHTML = tips;

}


var btn = document.getElementById("newRecipeBtn");

btn.addEventListener("click", function () {

    var randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * allRecipes.length);
    }

    while (randomIndex === currentIndex && allRecipes.length > 1);

    currentIndex = randomIndex;

    displayRecipe(currentIndex);

});


displayRecipe(currentIndex);
