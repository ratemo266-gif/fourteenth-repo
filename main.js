let items = [];

const listEl = document.getElementById("list");
const totalEl = document.getElementById("total");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");

addBtn.addEventListener("click", () => {
  const name = document.getElementById("itemName").value.trim();
  const price = document.getElementById("itemPrice").value;

  if (name === "" || price === "") {
    alert("Enter name and price");
    return;
  }

  items.push({
    name: name,
    price: Number(price),
    purchased: false
  });

  renderItems();

  document.getElementById("itemName").value = "";
  document.getElementById("itemPrice").value = "";
});

clearBtn.addEventListener("click", () => {
  items = [];
  renderItems();
});

function renderItems() {
  listEl.innerHTML = "";
  let total = 0;

  items.forEach((item, index) => {
    const li = document.createElement("li");

    if (item.purchased) {
      li.classList.add("done");
      total += item.price;
    }

    li.innerHTML = `
      <span>${item.name} - KSh ${item.price}</span>
      <div>
        <button onclick="togglePurchased(${index})">✔</button>
        <button onclick="editItem(${index})">Edit</button>
        <button onclick="deleteItem(${index})">X</button>
      </div>
    `;
    listEl.appendChild(li);
  });

  totalEl.textContent = total;
}

function togglePurchased(index) {
  items[index].purchased = !items[index].purchased;
  renderItems();
}

function deleteItem(index) {
  items.splice(index, 1);
  renderItems();
}

function editItem(index) {
  const newName = prompt("Edit name:", items[index].name);
  const newPrice = prompt("Edit price:", items[index].price);

  if (newName !== null && newPrice !== null) {
    items[index].name = newName;
    items[index].price = Number(newPrice);
    renderItems();
  }
}

renderItems();