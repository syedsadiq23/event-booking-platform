const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "admin123";

/* DEFAULT EVENTS */
let events = JSON.parse(localStorage.getItem("events")) || [
  {
    title: "Live Music Concert",
    location: "Bengaluru",
    date: "2026-02-20",
    price: 799,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4"
  },
  {
    title: "Tech Conference 2026",
    location: "Chennai",
    date: "2026-03-10",
    price: 1299,
    image: "https://images.unsplash.com/photo-1503424886307-b090341d25d1"
  },
  {
    title: "Art & Culture Expo",
    location: "Hyderabad",
    date: "2026-04-05",
    price: 499,
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620"
  }
];

let pending = JSON.parse(localStorage.getItem("pending")) || [];
let selectedPrice = 0;

function saveData() {
  localStorage.setItem("events", JSON.stringify(events));
  localStorage.setItem("pending", JSON.stringify(pending));
}

/* VIEW SWITCH */
function showView(view) {
  userView.classList.add("hidden");
  organizerView.classList.add("hidden");
  adminLoginSection.classList.add("hidden");
  adminView.classList.add("hidden");

  if (view === "user") userView.classList.remove("hidden");
  if (view === "organizer") organizerView.classList.remove("hidden");
  if (view === "admin") adminLoginSection.classList.remove("hidden");
}

/* RENDER EVENTS */
function renderEvents() {
  eventGrid.innerHTML = "";
  events.forEach((e, i) => {
    eventGrid.innerHTML += `
      <div class="card">
        <img src="${e.image}">
        <div class="info">
          <h3>${e.title}</h3>
          <p>${e.location || "Location TBA"} | ${e.date || "Date TBA"}</p>
          <p><strong>₹${e.price}</strong></p>
        </div>
        <button onclick="openModal(${i})">Book Tickets</button>
      </div>`;
  });
}

/* BOOKING */
function openModal(i) {
  selectedPrice = events[i].price;   // ✅ SET PRICE HERE
  document.getElementById("tickets").value = 1; // reset tickets
  document.getElementById("modalTitle").innerText = events[i].title;
  document.getElementById("modal").style.display = "block";
  updateTotal(); // ✅ calculate immediately
}


function closeModal() {
  modal.style.display = "none";
  bookMsg.innerText = "";
}

function updateTotal() {
  const ticketCount = Number(document.getElementById("tickets").value);
  document.getElementById("total").innerText = ticketCount * selectedPrice;
}


function confirmBooking() {
  const name = document.getElementById("custName").value.trim();
  const email = document.getElementById("custEmail").value.trim();
  const phone = document.getElementById("custPhone").value.trim();

  if (!name || !email || !phone) {
    bookMsg.style.color = "red";
    bookMsg.innerText = "Please fill all booking details.";
    return;
  }

  bookMsg.style.color = "green";
  bookMsg.innerText =
    "Booking confirmed! Ticket details sent to " + email;

  // Clear form after booking
  document.getElementById("custName").value = "";
  document.getElementById("custEmail").value = "";
  document.getElementById("custPhone").value = "";
}


/* ORGANIZER */
eventForm.addEventListener("submit", e => {
  e.preventDefault();
  pending.push({
    title: title.value,
    location: location.value,
    date: date.value,
    price: price.value,
    image: image.value
  });
  saveData();
  orgMsg.innerText = "Event submitted for admin approval";
  e.target.reset();
  renderAdmin();
});

/* ADMIN LOGIN */
function handleAdminLogin() {
  if (adminUser.value === ADMIN_USERNAME && adminPass.value === ADMIN_PASSWORD) {
    adminLoginSection.classList.add("hidden");
    adminView.classList.remove("hidden");
    renderAdmin();
  } else {
    loginMsg.innerText = "Invalid credentials";
  }
}

/* ADMIN PANEL */
function renderAdmin() {
  adminEvents.innerHTML = "";

  events.forEach((e, i) => {
    adminEvents.innerHTML += `
      <div class="admin-item">
        <span>${e.title}</span>
        <button onclick="removeEvent(${i})">Remove</button>
      </div>`;
  });

  pending.forEach((e, i) => {
    adminEvents.innerHTML += `
      <div class="admin-item">
        <span>${e.title} (Pending)</span>
        <div>
          <button onclick="approveEvent(${i})">Approve</button>
          <button onclick="rejectEvent(${i})">Reject</button>
        </div>
      </div>`;
  });
}

function approveEvent(i) {
  events.push(pending[i]);
  pending.splice(i, 1);
  saveData();
  renderEvents();
  renderAdmin();
}

function rejectEvent(i) {
  pending.splice(i, 1);
  saveData();
  renderAdmin();
}

function removeEvent(i) {
  events.splice(i, 1);
  saveData();
  renderEvents();
  renderAdmin();
}

/* INITIAL LOAD */
renderEvents();
showView("user");
