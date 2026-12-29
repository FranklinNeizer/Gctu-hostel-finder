let hostels = [];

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

async function loadHostels() {
  count.textContent = "Loading hostels...";
  const { data, error } = await db.from("hostels").select("*").order("id");

  if (error) {
    count.textContent = "Could not load hostels. Please try again later.";
    return;
  }

  hostels = data;
  showHostels();
}

search.addEventListener("input", showHostels);
maxPrice.addEventListener("input", showHostels);
loadHostels();