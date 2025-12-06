const API_URL = "https://jsonplaceholder.typicode.com/users";

// state
let users = [];          // danh sách user
let currentPage = 1;
const pageSize = 5;      // mỗi trang 5 user

// DOM
const tbody = document.querySelector("#users-table tbody");
const errorDiv = document.getElementById("error");
const searchInput = document.getElementById("searchInput");
const resetSearchBtn = document.getElementById("resetSearchBtn");
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");
const pageInfo = document.getElementById("pageInfo");

const formTitle = document.getElementById("formTitle");
const userForm = document.getElementById("userForm");
const userIdInput = document.getElementById("userId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const cancelEditBtn = document.getElementById("cancelEditBtn");

// ============ Helpers ============

function showError(message) {
  errorDiv.textContent = message || "";
}

function getFilteredUsers() {
  const term = searchInput.value.trim().toLowerCase();
  if (!term) return users;
  return users.filter((u) => u.name.toLowerCase().includes(term));
}

function getTotalPages(filtered) {
  return Math.max(1, Math.ceil(filtered.length / pageSize));
}

// Render bảng + phân trang
function renderTable() {
  const filtered = getFilteredUsers();
  const totalPages = getTotalPages(filtered);

  // nếu currentPage > totalPages (vd sau khi delete) thì lùi về
  if (currentPage > totalPages) currentPage = totalPages;

  const start = (currentPage - 1) * pageSize;
  const pageItems = filtered.slice(start, start + pageSize);

  tbody.innerHTML = "";

  if (pageItems.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = "No users";
    tr.appendChild(td);
    tbody.appendChild(tr);
  } else {
    pageItems.forEach((user) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.phone}</td>
        <td>
          <button data-id="${user.id}" class="edit-btn">Edit</button>
          <button data-id="${user.id}" class="delete-btn">Delete</button>
        </td>
      `;

      tbody.appendChild(tr);
    });
  }

  // cập nhật info phân trang
  pageInfo.textContent = `Page ${currentPage} / ${totalPages}`;
  prevPageBtn.disabled = currentPage === 1;
  nextPageBtn.disabled = currentPage === totalPages;
}

// ============ API calls (Fetch + async/await) ============

// Read
async function fetchUsers() {
  try {
    showError("");
    const res = await fetch(API_URL);

    if (!res.ok) {
      throw new Error("Failed to fetch users. Status: " + res.status);
    }

    users = await res.json();
    renderTable();
  } catch (err) {
    console.error(err);
    showError(err.message);
  }
}

// Create
async function createUser(newUser) {
  try {
    showError("");
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    });

    if (!res.ok) {
      throw new Error("Failed to create user. Status: " + res.status);
    }

    const created = await res.json();
    // jsonplaceholder không lưu thật, nhưng sẽ trả về object với id
    users.push(created); // cập nhật UI thủ công
    currentPage = getTotalPages(getFilteredUsers()); // nhảy về trang cuối
    renderTable();
  } catch (err) {
    console.error(err);
    showError(err.message);
  }
}

// Update (PUT)
async function updateUser(id, userData) {
  try {
    showError("");
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!res.ok) {
      throw new Error("Failed to update user. Status: " + res.status);
    }

    const updated = await res.json();

    // cập nhật trong mảng users
    users = users.map((u) => (u.id === id ? updated : u));
    renderTable();
  } catch (err) {
    console.error(err);
    showError(err.message);
  }
}

// Delete
async function deleteUser(id) {
  const confirmDelete = window.confirm("Delete user " + id + "?");
  if (!confirmDelete) return;

  try {
    showError("");
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      throw new Error("Failed to delete user. Status: " + res.status);
    }

    // xoá trong mảng users
    users = users.filter((u) => u.id !== id);
    renderTable();
  } catch (err) {
    console.error(err);
    showError(err.message);
  }
}

// ============ Form & Event handlers ============

function resetForm() {
  userIdInput.value = "";
  nameInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  formTitle.textContent = "Create user";
}

// submit form: tạo mới hoặc update
userForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = userIdInput.value;
  const userData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim(),
  };

  if (!userData.name || !userData.email || !userData.phone) {
    showError("Please fill all fields.");
    return;
  }

  if (id) {
    // edit
    await updateUser(Number(id), { ...userData, id: Number(id) });
  } else {
    // create
    await createUser(userData);
  }

  resetForm();
});

// cancel edit
cancelEditBtn.addEventListener("click", () => {
  resetForm();
});

// click Edit/Delete
tbody.addEventListener("click", (e) => {
  const editBtn = e.target.closest(".edit-btn");
  const delBtn = e.target.closest(".delete-btn");

  if (editBtn) {
    const id = Number(editBtn.dataset.id);
    const user = users.find((u) => u.id === id);
    if (!user) return;

    userIdInput.value = user.id;
    nameInput.value = user.name;
    emailInput.value = user.email;
    phoneInput.value = user.phone;
    formTitle.textContent = "Edit user";
  }

  if (delBtn) {
    const id = Number(delBtn.dataset.id);
    deleteUser(id);
  }
});

// search realtime
searchInput.addEventListener("input", () => {
  currentPage = 1;
  renderTable();
});

resetSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  currentPage = 1;
  renderTable();
});

// phân trang
prevPageBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    renderTable();
  }
});

nextPageBtn.addEventListener("click", () => {
  const totalPages = getTotalPages(getFilteredUsers());
  if (currentPage < totalPages) {
    currentPage++;
    renderTable();
  }
});

// load lần đầu
fetchUsers();
