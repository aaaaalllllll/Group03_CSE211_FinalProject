/*
Group Number: 03
Team Members:
- Eyad Ahmed Seif    (223103525)
- Ali Shaaban        (223105443)
- Abdelrahman Khaled (223102298)
- Mazen Elkraf       (23106226)
*/

document.addEventListener("DOMContentLoaded", () => {

  /* ================= FETCH AVAILABLE TICKETS ================= */
  fetch("scripts/get-events.php")
    .then(response => response.json())
    .then(data => {
      const eventSelect = document.getElementById("event");
      const availableSpan = document.getElementById("available-tickets");

      eventSelect.addEventListener("change", () => {
        const selectedEvent = data.find(
          e => e.event_key === eventSelect.value
        );

        availableSpan.textContent = selectedEvent
          ? selectedEvent.available_tickets
          : "-";
      });
    });

  /* ========== EVENT PRICE MANAGER CLASS ========== */
  class EventPriceManager {
    constructor(eventSelectId, ticketInputId, totalPriceId) {
      this.eventSelect = document.getElementById(eventSelectId);
      this.ticketInput = document.getElementById(ticketInputId);
      this.totalPrice = document.getElementById(totalPriceId);

      this.prices = {
        "car-show": 1000,
        "esports": 0,
        "history": 200,
        "web-conf": 0
      };
    }

    calculateTotal() {
      const eventValue = this.eventSelect.value;
      const tickets = Number(this.ticketInput.value);

      if (eventValue && this.prices[eventValue] !== undefined) {
        const total = this.prices[eventValue] * tickets;
        this.totalPrice.textContent = `${total} EGP`;

        document.dispatchEvent(
          new CustomEvent("priceUpdated", { detail: total })
        );
      } else {
        this.totalPrice.textContent = "0 EGP";
      }
    }

    init() {
      this.eventSelect.addEventListener("change", () => this.calculateTotal());
      this.ticketInput.addEventListener("input", () => this.calculateTotal());
    }
  }

  /* ========== REGISTRATION FORM VALIDATOR CLASS ========== */
  class RegistrationValidator {
    constructor(formSelector) {
      this.form = document.querySelector(formSelector);
    }

    validate() {
      this.form.addEventListener("submit", (e) => {
        const fullname = this.form.querySelector("#fullname").value.trim();
        const email = this.form.querySelector("#email").value.trim();
        const phone = this.form.querySelector("#phone").value.trim();
        const event = this.form.querySelector("#event").value;
        const tickets = Number(this.form.querySelector("#tickets").value);

        const nameRegex = /^[A-Za-z\s]+$/;
        const phoneRegex = /^(010|011|012|015)[0-9]{8}$/;

        if (!nameRegex.test(fullname)) {
          e.preventDefault();
          alert("Full name must contain letters only.");
          return;
        }

        if (!phoneRegex.test(phone)) {
          e.preventDefault();
          alert(
            "Phone number must be 11 digits and start with 010, 011, 012, or 015."
          );
          return;
        }

        if (!email || !event || tickets < 1) {
          e.preventDefault();
          alert("Please fill in all required fields correctly.");
        }
      });
    }
  }

  /* ================= INITIALIZATION ================= */

  const priceManager = new EventPriceManager("event", "tickets", "total-price");
  priceManager.init();

  const validator = new RegistrationValidator("form");
  validator.validate();

  document.addEventListener("priceUpdated", (e) => {
    console.log("Total price updated:", e.detail);
  });

});