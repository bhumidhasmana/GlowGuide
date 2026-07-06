// Search Elements

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const recipeCards =
document.querySelectorAll(".recipe-card");

// Modal Elements

const modal =
document.getElementById("recipeModal");

const recipeTitle =
document.getElementById("recipeTitle");

const recipeInfo =
document.getElementById("recipeInfo");

const closeModal =
document.getElementById("closeModal");

// Recipe Details

const recipes = {

    "Avocado Toast":
    "A healthy breakfast made with avocado, toasted bread and fresh herbs. Toast 2 slices of bread. Mash 1 ripe avocado with salt and pepper. Spread on toast and top with cherry tomatoes. Serve fresh.",

    "Chicken Salad":
    "Fresh chicken salad packed with vegetables and protein. Mix grilled chicken, lettuce, cucumber, tomatoes and onions in a bowl. Add olive oil and lemon dressing. Toss well and serve chilled.",

    "Creamy Pasta":
    "Rich creamy pasta with cheese, herbs and delicious sauce. Cook pasta until tender. Prepare a creamy sauce using butter, garlic, milk and cheese. Mix pasta into the sauce and garnish with herbs.",

    "Chocolate Cake":
    "Soft and moist chocolate cake perfect for dessert lovers. Combine flour, cocoa powder, sugar, eggs and milk into a batter. Bake until soft and fluffy. Let cool and decorate with chocolate frosting.",

    "Pancakes":
    "Fluffy homemade pancakes served with maple syrup. Mix flour, milk, eggs and sugar into a smooth batter. Pour onto a hot pan and cook until golden brown. Serve with maple syrup or honey.",

    "Grilled Chicken":
    "Juicy grilled chicken seasoned with herbs and spices. Marinate chicken with yogurt, garlic, spices and lemon juice. Grill until fully cooked and juicy. Serve with vegetables or salad."
};

// -------------------------
// Search Function
// -------------------------

function searchRecipes() {

    const searchValue =
    searchInput.value.toLowerCase();

    recipeCards.forEach(card => {

        const recipeName =
        card.querySelector("h3")
        .textContent
        .toLowerCase();

        if(recipeName.includes(searchValue)){

            card.style.display = "block";

        }else{

            card.style.display = "none";

        }

    });

}

searchBtn.addEventListener(
    "click",
    searchRecipes
);

searchInput.addEventListener(
    "keyup",
    searchRecipes
);

// -------------------------
// Category Filter
// -------------------------

const categoryBtns =
document.querySelectorAll(".category-btn");

categoryBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        categoryBtns.forEach(button =>
            button.classList.remove("active")
        );

        btn.classList.add("active");

        const category =
        btn.dataset.category;

        recipeCards.forEach(card => {

            if(
                category === "all" ||
                card.dataset.category === category
            ){

                card.style.display = "block";

            }else{

                card.style.display = "none";
            }

        });

    });

});

// -------------------------
// Modal Functionality
// -------------------------

const viewBtns =
document.querySelectorAll(".view-btn");

viewBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const card =
        btn.closest(".recipe-card");

        const recipeName =
        card.querySelector("h3").textContent;

        recipeTitle.textContent =
        recipeName;

        recipeInfo.textContent =
        recipes[recipeName];

        modal.style.display = "block";

    });

});

// Close Modal

closeModal.addEventListener(
    "click",
    () => {

        modal.style.display = "none";

    }
);

// Close on Outside Click

window.addEventListener(
    "click",
    (e) => {

        if(e.target === modal){

            modal.style.display = "none";

        }

    }
);