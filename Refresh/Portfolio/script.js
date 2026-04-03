function loadUsers() {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json())
    .then((data) => {
      const usersDiv = document.getElementById("users");
      usersDiv.innerHTML = "";

      data.forEach((user) => {
        const p = document.createElement("p");
        p.textContent = user.name;
        usersDiv.appendChild(p);
      });
    });
}

// DARK MODE
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}
