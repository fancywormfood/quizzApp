let usersData = [];

function loadData() {
  let saved = localStorage.getItem("usersData");
  if (saved != null) {
    usersData = JSON.parse(saved);
  }
}

function saveData() {
  localStorage.setItem("usersData", JSON.stringify(usersData));
}
