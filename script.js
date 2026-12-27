const hostels = [
  { name: "Hostel A", price: 3500, walk: 5, facilities: ["Water", "Wi-Fi"] },
  { name: "Hostel B", price: 4200, walk: 10, facilities: ["Water", "Security"] },
  { name: "Hostel C", price: 2800, walk: 20, facilities: ["Water"] },
  { name: "Hostel D", price: 5000, walk: 3, facilities: ["Water", "Wi-Fi", "Security"] },
  { name: "Hostel E", price: 3000, walk: 15, facilities: ["Wi-Fi"] },
  { name: "Hostel F", price: 4500, walk: 8, facilities: ["Water", "Security"] }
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

    const title = document.createElement("h3");
    title.textContent = hostel.name;

    const info = document.createElement("p");
    info.textContent = "GH₵" + hostel.price + " per year, " + hostel.walk + " minutes' walk";

    const extras = document.createElement("p");
    extras.textContent = "Facilities: " + hostel.facilities.join(", ");

    card.append(title, info, extras);
    list.append(card);
  });
}

search.addEventListener("input", showHostels);
maxPrice.addEventListener("input", showHostels);
showHostels();