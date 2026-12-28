const hostels = [
  { name: "Blue Palm Hostel", image: "images/hostel1.jpg", price: 3500, walk: 5, facilities: ["Water", "Wi-Fi"] },
  { name: "Golden Gate Lodge", image: "images/hostel2.jpg", price: 4200, walk: 10, facilities: ["Water", "Security"] },
  { name: "Unity Court", image: "images/hostel3.jpg", price: 2800, walk: 20, facilities: ["Water"] },
  { name: "Scholars' Haven", image: "images/hostel4.jpg", price: 5000, walk: 3, facilities: ["Water", "Wi-Fi", "Security"] },
  { name: "Sunrise Residence", image: "images/hostel5.jpg", price: 3000, walk: 15, facilities: ["Wi-Fi"] },
  { name: "Cedar View Hostel", image: "images/hostel6.jpg", price: 4500, walk: 8, facilities: ["Water", "Security"] }
];

const list = document.getElementById("hostel-list");
const search = document.getElementById("search");
const maxPrice = document.getElementById("max-price");
const count = document.getElementById("result-count");

function showHostels() {
  const text = search.value.trim().toLowerCase();
  const limit = Number(maxPrice.value);

  const matches = hostels.filter(function (hostel) {
    const nameFits = hostel.name.toLowerCase().includes(text);
    const priceFits = maxPrice.value === "" || hostel.price <= limit;
    return nameFits && priceFits;
  });

  list.textContent = "";
  count.textContent = matches.length + " hostel(s) found";

  matches.forEach(function (hostel) {
    const card = document.createElement("article");

    const photo = document.createElement("img");
    photo.src = hostel.image;
    photo.alt = "Illustration photo for " + hostel.name;

    const title = document.createElement("h3");
    title.textContent = hostel.name;

    const info = document.createElement("p");
    info.textContent = "GH₵" + hostel.price + " per year, " + hostel.walk + " minutes' walk";

    const extras = document.createElement("p");
    extras.textContent = "Facilities: " + hostel.facilities.join(", ");

    card.append(photo, title, info, extras);
    list.append(card);
  });
}

search.addEventListener("input", showHostels);
maxPrice.addEventListener("input", showHostels);
showHostels();