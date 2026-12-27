const hostels = [
  { name: "Hostel A", price: 3500, walk: 5, facilities: ["Water", "Wi-Fi"] },
  { name: "Hostel B", price: 4200, walk: 10, facilities: ["Water", "Security"] },
  { name: "Hostel C", price: 2800, walk: 20, facilities: ["Water"] },
  { name: "Hostel D", price: 5000, walk: 3, facilities: ["Water", "Wi-Fi", "Security"] },
  { name: "Hostel E", price: 3000, walk: 15, facilities: ["Wi-Fi"] },
  { name: "Hostel F", price: 4500, walk: 8, facilities: ["Water", "Security"] }
];
const list = document.getElementById("hostel-list");

hostels.forEach(function (hostel) {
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