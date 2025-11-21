const searchButton = document.getElementById("search-button");
const searchField = document.getElementById("search-field");
const displayCards = document.getElementById("display-cards");
const isFound = document.getElementById("is-found");
const detailsCard = document.querySelector(".modal-body");
const totCart = document.getElementById("tot-cart");
const tableBody = document.getElementById("t-body");

let total = 0;

const defaultDrinks = async () => {
    const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=all`);
    const data = await response.json();
    console.log(data.drinks[0]);

    loadCard(data.drinks);
}

defaultDrinks();

const loadCard = (drinks) => {
    drinks.forEach(drink => {
        const card = document.createElement("div");
        card.innerHTML = `
        <div class="card" style="width: 18rem;">
                <img src=${drink?.strDrinkThumb} class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title text-center fw-bolder">Name : ${drink?.strDrink}</h5>
                    <h5 class="card-title text-center fw-normal">Category : ${drink?.strCategory}</h5>
                    <p class="fw-normal">Instructions : ${drink?.strInstructions.slice(0, 15)}...</p>
                    <div class="d-flex justify-content-center gap-3">
                        <button class="add-to-cart rounded border border-danger text-danger fw-semibold bg-white px-3 py-1">
                            Add to Cart
                        </button>
                        <button type="button" class="detail-btn rounded border border-primary text-primary fw-semibold bg-white px-3 py-1" data-bs-toggle="modal"       data-bs-target="#exampleModal">
                            Details
                        </button>
                    </div>
                </div>
            </div>
        `;

        displayCards.appendChild(card);

        const detailBtn = card.querySelector(".detail-btn");
        detailBtn.addEventListener("click", () => showDrinkDetails(drink.idDrink));

        const addToCartBtn = card.querySelector(".add-to-cart");
        addToCartBtn.addEventListener("click", () => addToCart(drink.idDrink));
    });
}

const handleSearch = async () => {
    displayCards.innerHTML = "";
    detailsCard.innerHTML = "";
    const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${searchField.value}`);
    const data = await response.json();
    console.log(data.drinks);

    if (data.drinks == null) {
        isFound.classList.remove("d-none");
    } else {
        isFound.classList.add("d-none");

        loadCard(data.drinks);
    }
}


const showDrinkDetails = async (idDrink) => {
    detailsCard.innerHTML = "";

    const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${idDrink}`);
    const data = await response.json();
    const drink = data.drinks[0];
    console.log(drink);

    detailsCard.innerHTML = `
    <div class="p-3 border-0 rounded">

        <div class="text-center mb-3">
            <img src="${drink.strDrinkThumb}" 
                 class="img-fluid rounded" 
                 alt="${drink.strDrink}">
        </div>

        <h3 class="fw-bold text-center mb-3">${drink.strDrink}</h3>

        <div class="mb-3">
            <div class="d-flex justify-content-between border-bottom py-2">
                <strong>Category</strong>
                <span>${drink.strCategory}</span>
            </div>

            <div class="d-flex justify-content-between border-bottom py-2">
                <strong>Alcoholic</strong>
                <span>${drink.strAlcoholic}</span>
            </div>
        </div>

        <h5 class="fw-semibold">Instructions</h5>
        <p class="mt-2">${drink.strInstructions}</p>

    </div>
`;

};


const addToCart = async (idDrink) => {

    if (total == 7) {
        alert("You have reached max limit");
        return;
    }

    total += 1;

    const response = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i=${idDrink}`);
    const data = await response.json();
    const drink = data.drinks[0];
    console.log(drink);

    const row = document.createElement("tr");
    row.innerHTML = `
                    <tr>
                        <td>${total}</td>
                        <td>
                            <img src="${drink.strDrinkThumb}" 
                                class="img rounded" 
                                 alt="${drink.strDrink}">
                        </td>
                        <td>${drink.strDrink}</td>
                    </tr>
`;

    totCart.innerText = total;

    tableBody.appendChild(row);

};