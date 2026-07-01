const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

let formData;

const signIn = document.getElementById("sign-in");
const modal = document.querySelector(".modal");
const closeBtn = document.getElementById("modal-close");
const formEl = document.querySelector("#form");
const submitBtn = document.getElementById("submit-btn");


signIn.addEventListener("click", function() {
    modal.classList.add("active");
    document.body.style.overflow = 'hidden';
});

closeBtn.addEventListener("click", function() {
    modal.classList.remove("active");
    document.body.style.overflow = 'auto';
    clearsignInForm();
});

window.addEventListener("click", function(e) {
    if (e.target === modal) {
        modal.classList.remove("active");
        document.body.style.overflow = 'auto';
        clearSignInForm();
    }
});

document.addEventListener("keydown", function(e) {
    if (e.key === 'Escape') {
        if (modal.classList.contains('active')) {
            modal.classList.remove("active");
            document.body.style.overflow = 'auto';
            clearSignInForm();
         }
    }     
});

function Validate(formObject) {
    if (!emailRegex.test(formObject.email)) {
        alert("Please enter a valid email address");
        return false;
    }

    if (!(formObject.password.length >= 8 && passwordRegex.test(formObject.password))) {
        alert("Password must contain:\n- At least 8 characters\n- One uppercase letter\n- One lowercase letter\n- One number\n- One special character (!@#$%^&*)");
        return false;
    }

    return true;
}

formEl.addEventListener("submit", function(e) {
    e.preventDefault();

    formData = new FormData(formEl);

    let formObj = {
        email: formData.get("contact"),
        password: formData.get("password"),
    };

    if (Validate(formObj)) {
        alert("✅ Account created successfully!\nWelcome, " + formObj.email + "!");
        modal.classList.remove("active");
        document.body.style.overflow = 'auto';
        clearSignInForm();
    }
    
});


function clearSignInForm() {
    formEl.reset();
    document.querySelectorAll('.error-message').forEach(el => {
        el.classList.remove('show');
    });
    document.querySelectorAll('input.error').forEach(el => {
        el.classList.remove('error');
    });
}


const items = [
    {name: "Apple", category: "Fruit"},
    {name: "Strawberry", category: "Fruit"},
    {name: "Orange", category: "Fruit"},
    {name: "Grape", category: "Fruit"},
    {name: "Cabbage", category: "Veggies"},
    {name: "Carrot", category: "Veggies"},
    {name: "Spring-onion", category: "Veggies"},
    {name: "Cucumber", category: "Veggies"},
    {name: "Lettuce", category: "Veggies"},
    {name: "Chicken", category: "Protein"},
    {name: "Soya-beans", category: "Protein"},
    {name: "Egg", category: "Protein"},
]

const categoryFilter = document.getElementById("category-filter");
const searchInput = document.getElementById("search-input");
const itemContainer = document.getElementById("item-container");


// function applyFilter() {
//     const query = searchInput.toLowerCase();
//     const category = categoryFilter.ariaValueMax;

//     const result = items.filter(item=>{
//         const matchSearch = item.name.toLowerCase().includes(query);
//         const matchesCategory = category = "all"||item.category===category;
//         return matchSearch && matchesCategory;
//  });
// renderitems(result);
// }

// function redenerItems(list){
//     itemContainer.innerHTML = "";

//     if(list.lenght===0){
//         itemContainer.innerHTML = "<P>No items found</p>";
//         return;
//     }

//     list.forEach(item=>{
//         const card = document.createElement("div");
//         card.classList.add("item-card");
//         card.innerHTML =`<h3>${item.name}</h3>
//         <p>Category: ${item.category}</p>`;
//         itemContainer.appendChild(card);
//     });
// }

// searchInput.addEventListener("input", applyFilter);
// categoryFilter.addEventListener("change", applyFilter);

// renderitems(items);


// Replace your existing category click handlers with these:
const allEl = document.getElementById("all");
const fruitEl = document.getElementById("fruit");
const veggieEl = document.getElementById("veggie");
const proteinEl = document.getElementById("protein");

// Current state
let currentCategory = "all";

// Category click handlers
allEl.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelectorAll('.category-link').forEach(link => link.classList.remove('active'));
    allEl.classList.add('active');
    currentCategory = "all";
    applyFilter();
});

fruitEl.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelectorAll('.category-link').forEach(link => link.classList.remove('active'));
    fruitEl.classList.add('active');
    currentCategory = "Fruit";
    applyFilter();
});

veggieEl.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelectorAll('.category-link').forEach(link => link.classList.remove('active'));
    veggieEl.classList.add('active');
    currentCategory = "Veggies";
    applyFilter();
});

proteinEl.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelectorAll('.category-link').forEach(link => link.classList.remove('active'));
    proteinEl.classList.add('active');
    currentCategory = "Protein";
    applyFilter();
});

// Replace your applyFilter function with this:
function applyFilter() {
    const query = searchInput.value.toLowerCase();
    const category = currentCategory;

    const results = items.filter(item => {
        const matchSearch = item.name.toLowerCase().includes(query);
        const matchesCategory = category === "all" || item.category === category;
        return matchSearch && matchesCategory;
    });
    renderItems(results);
}

// Replace your renderItems function with this (fix spelling):
function renderItems(list) {
    itemContainer.innerHTML = "";

    if (list.length === 0) {
        itemContainer.innerHTML = "<p style='text-align: center; padding: 40px; color: #5f6871;'>No items found</p>";
        return;
    }

    list.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("item-card");
        card.innerHTML = `<h3>${item.name}</h3><p>Category: ${item.category}</p>`;
        itemContainer.appendChild(card);
    });
}

// Fix the search input handler
searchInput.addEventListener("input", applyFilter);

// Initial render
renderItems(items);