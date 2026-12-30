const $ = (id) => document.getElementById(id);
const fields = ["name", "price", "walk", "facilities"];
let editingId = null;

function showAdmin(loggedIn) {
  $("login-form").hidden = loggedIn;
  $("admin-area").hidden = !loggedIn;
  if (loggedIn) loadList();
}

function makeButton(label, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

async function loadList() {
  const { data, error } = await db.from("hostels").select("*").order("id");
  if (error) {
    $("status").textContent = "Could not load hostels.";
    return;
  }
  $("admin-list").textContent = "";
  data.forEach(function (hostel) {
    const item = document.createElement("li");
    item.textContent = hostel.name + " - GH₵" + hostel.price + " ";

    const edit = makeButton("Edit", function () {
      $("hostel-form").reset();
      editingId = hostel.id;
      fields.forEach((f) => $(f).value = hostel[f]);
      $("name").focus();
    });

    const remove = makeButton("Delete", async function () {
      if (!confirm("Delete " + hostel.name + "?")) return;
      const result = await db.from("hostels").delete().eq("id", hostel.id).select();
      const failed = result.error || result.data.length === 0;
      $("status").textContent = failed ? "Delete failed." : "Hostel deleted.";
      loadList();
    });

    item.append(edit, " ", remove);
    $("admin-list").append(item);
  });
}

$("login-form").addEventListener("submit", async function (event) {
  event.preventDefault();
  const { error } = await db.auth.signInWithPassword({
    email: $("email").value.trim(),
    password: $("password").value
  });
  $("status").textContent = error ? "Wrong email or password." : "Logged in.";
  if (!error) {
    $("login-form").reset();
    showAdmin(true);
  }
});

$("logout").addEventListener("click", async function () {
  await db.auth.signOut();
  $("status").textContent = "Logged out.";
  showAdmin(false);
});

$("hostel-form").addEventListener("reset", () => editingId = null);

$("hostel-form").addEventListener("submit", async function (event) {
  event.preventDefault();
  const id = editingId;
  const file = $("photo").files[0];
  const hostel = {
    name: $("name").value.trim(),
    price: Number($("price").value),
    walk: Number($("walk").value),
    facilities: $("facilities").value.split(",").map((f) => f.trim()).filter(Boolean)
  };
  if (!hostel.name || !Number.isInteger(hostel.price) || !Number.isInteger(hostel.walk)) {
    $("status").textContent = "Enter a name and whole numbers.";
    return;
  }
  if (!id && !file) {
    $("status").textContent = "Choose a photo for a new hostel.";
    return;
  }
  if (file) {
    const types = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
    if (!types[file.type] || file.size > 2 * 1024 * 1024) {
      $("status").textContent = "Use a JPG, PNG or WebP under 2 MB.";
      return;
    }
    const path = Date.now() + "." + types[file.type];
    const bucket = db.storage.from("hostel-images");
    const upload = await bucket.upload(path, file);
    if (upload.error) {
      $("status").textContent = "Photo upload failed.";
      return;
    }
    hostel.image = bucket.getPublicUrl(path).data.publicUrl;
  }
  const table = db.from("hostels");
  const request = id ? table.update(hostel).eq("id", id) : table.insert(hostel);
  const { data, error } = await request.select();
  if (error || data.length === 0) {
    $("status").textContent = "Save failed.";
    return;
  }
  $("status").textContent = "Hostel saved.";
  $("hostel-form").reset();
  loadList();
});

db.auth.getSession().then(({ data }) => showAdmin(Boolean(data.session)));