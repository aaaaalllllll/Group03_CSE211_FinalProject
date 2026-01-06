/*
Group Number: 03
Team Members:
- Eyad Ahmed Seif    (223103525)
- Ali Shaaban        (223105443)
- Abdelrahman Khaled (223102298)
- Mazen Elkraf       (23106226)
*/

/*********************************
 * EVENT TICKET BUDGET CALCULATOR
 *********************************/
let cartTotal = 0;

function addToCart() {
  const eventSelect = document.getElementById("eventSelect");
  const ticketInput = document.getElementById("ticketCount");

  if (!eventSelect.value) {
    alert("Please select an event");
    return;
  }

  const tickets = parseInt(ticketInput.value);
  const pricePerTicket =
    parseInt(eventSelect.options[eventSelect.selectedIndex].dataset.price);

  let addonsCost = 0;
  let addonsList = [];

  document.querySelectorAll(".addons input:checked").forEach(addon => {
    addonsCost += parseInt(addon.value);
    addonsList.push(addon.dataset.name);
    addon.checked = false;
  });

  let baseCost = (pricePerTicket + addonsCost) * tickets;

  let discount = 0;
  if (tickets >= 3 && tickets <= 5) discount = 0.10;
  else if (tickets >= 6) discount = 0.20;

  const finalCost = Math.round(baseCost - baseCost * discount);
  cartTotal += finalCost;

  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${eventSelect.value}</td>
    <td>${tickets}</td>
    <td>${addonsList.length ? addonsList.join(", ") : "None"}</td>
    <td>${finalCost} EGP</td>
    <td>
      <button class="remove-btn" onclick="removeItem(this, ${finalCost})">
        Remove
      </button>
    </td>
  `;

  document.querySelector("#cartTable tbody").appendChild(row);
  document.getElementById("totalCost").innerText = cartTotal;
}

function removeItem(button, price) {
  cartTotal -= price;
  button.closest("tr").remove();
  document.getElementById("totalCost").innerText = cartTotal;
}

/*********************************
 * CREATE YOUR OWN EVENT CALCULATOR
 *********************************/
function calculateEventCreation() {
  const location = document.getElementById("eventLocation");
  const seats = document.getElementById("seatCount");

  let total = 0;

  total += parseInt(location.value);
  total += parseInt(seats.value);

  document
    .querySelectorAll(".creation-addons input:checked")
    .forEach(addon => {
      total += parseInt(addon.value);
    });

  document.getElementById("creationTotal").innerText = total;
}