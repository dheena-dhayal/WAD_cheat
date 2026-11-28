
// ===============================
// ITEM CRUD
// ===============================

// CREATE ITEM
async function addItem() {
    await fetch("/items", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            description: document.getElementById("description").value,
            price: document.getElementById("price").value
        })
    });

    loadItems();
}

// READ ITEMS
async function loadItems() {
    const res = await fetch("/items");
    const items = await res.json();

    document.getElementById("itemList").innerHTML = "";

    items.forEach(item => {
        document.getElementById("itemList").innerHTML += `
            <div>
                ${item.name} | ${item.description} | ${item.price}
                <button onclick="editItem('${item._id}')">Edit</button>
                <button onclick="deleteItem('${item._id}')">Delete</button>
            </div>
        `;
    });
}

// UPDATE ITEM
async function editItem(id) {
    const name = prompt("Enter new name:");
    const description = prompt("Enter new description:");
    const price = prompt("Enter new price:");

    if (name === null || description === null || price === null) return;

    await fetch("/items/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, description, price })
    });

    loadItems();
}

// DELETE ITEM
async function deleteItem(id) {
    await fetch("/items/" + id, {
        method: "DELETE"
    });

    loadItems();
}


// ===============================
// CATEGORY CRUD
// ===============================

// CREATE CATEGORY
async function addCategory() {
    await fetch("/categories", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            categoryName: document.getElementById("categoryName").value,
            details: document.getElementById("details").value
        })
    });

    loadCategories();
}

// READ CATEGORIES
async function loadCategories() {
    const res = await fetch("/categories");
    const categories = await res.json();

    document.getElementById("categoryList").innerHTML = "";

    categories.forEach(category => {
        document.getElementById("categoryList").innerHTML += `
            <div>
                ${category.categoryName} | ${category.details}
                <button onclick="editCategory('${category._id}')">Edit</button>
                <button onclick="deleteCategory('${category._id}')">Delete</button>
            </div>
        `;
    });
}

// UPDATE CATEGORY
async function editCategory(id) {
    const categoryName = prompt("Enter new category name:");
    const details = prompt("Enter new details:");

    if (categoryName === null || details === null) return;

    await fetch("/categories/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ categoryName, details })
    });

    loadCategories();
}

// DELETE CATEGORY
async function deleteCategory(id) {
    await fetch("/categories/" + id, {
        method: "DELETE"
    });

    loadCategories();
}


// LOAD DATA WHEN PAGE OPENS
loadItems();
loadCategories();
