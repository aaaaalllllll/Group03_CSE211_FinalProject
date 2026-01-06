/*
Group Number: 03
Team Members:
- Eyad Ahmed Seif    (223103525)
- Ali Shaaban        (223105443)
- Abdelrahman Khaled (223102298)
- Mazen Elkraf       (23106226)
*/

// ================= EVENTS DATA =================
const events = [
  // ===== Gaming =====
  {
    title: "Gaming Expo Cairo",
    location: "Cairo",
    date: "2026-01-15",
    category: "Gaming",
    price: 500,
    image: "images/event-capcom.jpeg"
  },
  {
    title: "Esports Tournament",
    location: "Alexandria",
    date: "2026-01-18",
    category: "Gaming",
    price: 250,
    image: "images/event-esportstournament.jpeg"
  },
  {
    title: "Retro Games Festival",
    location: "Giza",
    date: "2026-01-22",
    category: "Gaming",
    price: 800,
    image: "images/event-retro.jpeg"
  },
  {
    title: "VR Gaming Night",
    location: "Cairo",
    date: "2026-01-28",
    category: "Gaming",
    price: 1000,
    image: "images/event-vr.jpeg"
  },

  // ===== Car Show =====
  {
    title: "Classic Car Show",
    location: "Alexandria",
    date: "2026-02-05",
    category: "Car Show",
    price: 220,
    image: "images/event-classic-cars.jpeg"
  },
  {
    title: "Luxury Auto Expo",
    location: "Cairo",
    date: "2026-02-10",
    category: "Car Show",
    price: 280,
    image: "images/event-luxury-cars.jpeg"
  },
  {
    title: "Electric Cars Fair",
    location: "Giza",
    date: "2026-02-15",
    category: "Car Show",
    price: 200,
    image: "images/event-electric-cars.jpeg"
  },
  {
    title: "Super Cars Showcase",
    location: "Alexandria",
    date: "2026-02-18",
    category: "Car Show",
    price: 5000,
    image: "images/event-super-cars.jpeg"
  },

  // ===== Historic Tour =====
  {
    title: "Historic Cairo Tour",
    location: "Cairo",
    date: "2026-03-01",
    category: "Historic Tour",
    price: 150,
    image: "images/event-hct.jpeg"
  },
  {
    title: "Islamic Heritage Walk",
    location: "Cairo",
    date: "2026-03-05",
    category: "Historic Tour",
    price: 180,
    image: "images/event-ihw.jpeg"
  },
  {
    title: "Alexandria Ancient Tour",
    location: "Alexandria",
    date: "2026-03-10",
    category: "Historic Tour",
    price: 600,
    image: "images/event-aat.jpeg"
  },
  {
    title: "Giza Pyramids Visit",
    location: "Giza",
    date: "2026-03-15",
    category: "Historic Tour",
    price: 200,
    image: "images/event-gpv.jpeg"
  },

  // ===== Music Concert =====
  {
    title: "Live Music Concert",
    location: "Giza",
    date: "2026-04-01",
    category: "Music Concert",
    price: 400,
    image: "images/event-lmc.jpeg"
  },
  {
    title: "Rock Festival",
    location: "Cairo",
    date: "2026-04-05",
    category: "Music Concert",
    price: 450,
    image: "images/event-rf.jpeg"
  },
  {
    title: "Jazz Night",
    location: "Alexandria",
    date: "2026-04-10",
    category: "Music Concert",
    price: 320,
    image: "images/event-jn.jpeg"
  },
  {
    title: "Classical Orchestra",
    location: "Cairo",
    date: "2026-04-15",
    category: "Music Concert",
    price: 500,
    image: "images/event-co.jpeg"
  },

  // ===== Web Development =====
  {
    title: "Web Development Bootcamp",
    location: "Cairo",
    date: "2026-05-01",
    category: "Web Development",
    price: 600,
    image: "images/event-wdb.jpeg"
  },
  {
    title: "Frontend Workshop",
    location: "Giza",
    date: "2026-05-05",
    category: "Web Development",
    price: 450,
    image: "images/event-fw.jpeg"
  },
  {
    title: "JavaScript Masterclass",
    location: "Alexandria",
    date: "2026-05-10",
    category: "Web Development",
    price: 550,
    image: "images/event-jm.jpeg"
  },
  {
    title: "UI/UX Design Sprint",
    location: "Cairo",
    date: "2026-05-15",
    category: "Web Development",
    price: 480,
    image: "images/event-ui-ux.jpeg"
  }
];

// ================= DOM ELEMENTS =================
const eventsContainer = document.getElementById("events");
const categoryFilter = document.getElementById("categoryFilter");
const locationFilter = document.getElementById("locationFilter");
const fromDate = document.getElementById("fromDate");
const toDate = document.getElementById("toDate");

// ================= DISPLAY EVENTS =================
function displayEvents(list) {
  eventsContainer.innerHTML = "";

  if (list.length === 0) {
    eventsContainer.innerHTML = "<p>No events found.</p>";
    return;
  }

  list.forEach(event => {
    eventsContainer.innerHTML += `
      <div class="event-card">
        <img src="${event.image}" alt="${event.title}">

        <div class="event-content">
          <h3>${event.title}</h3>

          <p><strong>Location:</strong> ${event.location}</p>
          <p><strong>Date:</strong> ${event.date}</p>
          <p><strong>Category:</strong> ${event.category}</p>

          <div class="event-footer">
            <span class="event-price">${event.price} EGP</span>
            <a href="registration.html" class="event-btn">Register</a>
          </div>
        </div>
      </div>
    `;
  });
}

// ================= FILTERS =================
function applyFilters() {
  let filteredEvents = events;

  if (categoryFilter.value !== "All") {
    filteredEvents = filteredEvents.filter(
      e => e.category === categoryFilter.value
    );
  }

  if (locationFilter.value !== "All") {
    filteredEvents = filteredEvents.filter(
      e => e.location === locationFilter.value
    );
  }

  if (fromDate.value) {
    filteredEvents = filteredEvents.filter(
      e => new Date(e.date) >= new Date(fromDate.value)
    );
  }

  if (toDate.value) {
    filteredEvents = filteredEvents.filter(
      e => new Date(e.date) <= new Date(toDate.value)
    );
  }

  displayEvents(filteredEvents);
}

// ================= EVENTS LISTENERS =================
categoryFilter.addEventListener("change", applyFilters);
locationFilter.addEventListener("change", applyFilters);
fromDate.addEventListener("change", applyFilters);
toDate.addEventListener("change", applyFilters);

// ================= INIT =================
displayEvents(events);