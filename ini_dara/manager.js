// === Data ===
let employees = JSON.parse(localStorage.getItem("employees")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// === Sidebar toggle ===
const sidebar = document.querySelector(".sidebar");
document.getElementById("toggleBtn").addEventListener("click", () =>
  sidebar.classList.toggle("collapsed")
);

// === Auto Logout after 15 minutes ===
setTimeout(() => {
  alert("Session expired. Logging out...");
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}, 15 * 60 * 1000); // 15 menit

// === Logout Function ===
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// === Dashboard ===
function renderDashboard() {
  const content = document.getElementById("contentArea");

  const pending = tasks.filter((t) => t.status === "Pending").length;
  const progress = tasks.filter((t) => t.status === "On Progress").length;
  const done = tasks.filter((t) => t.status === "Done").length;
  const recentTasks = tasks.slice(-5).reverse();

  content.innerHTML = `
    <div class="dashboard-cards">
      <div class="card"><h3>Total Employees</h3><p>${employees.length}</p></div>
      <div class="card"><h3>Total Tasks</h3><p>${tasks.length}</p></div>
      <div class="card"><h3>Completed Tasks</h3><p>${done}</p></div>
    </div>

    <div class="task-overview">
      <div class="tov-item"><h4>Pending</h4><p class="tov-number tov-orange">${pending}</p></div>
      <div class="tov-item"><h4>On Progress</h4><p class="tov-number tov-blue">${progress}</p></div>
      <div class="tov-item"><h4>Done</h4><p class="tov-number tov-green">${done}</p></div>
    </div>

    <div class="recent-task-table">
      <h3>Recent Tasks</h3>
      <table>
        <thead>
          <tr><th>Title</th><th>Assigned</th><th>Status</th></tr>
        </thead>
        <tbody>
          ${recentTasks
            .map(
              (t) => `
            <tr>
              <td>${t.name}</td>
              <td>${t.assigned}</td>
              <td><span class="status ${t.status.toLowerCase().replace(" ", "-")}">${t.status}</span></td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
}

// === Employees Management ===
function renderEmployees() {
  const content = document.getElementById("contentArea");

  content.innerHTML = `
    <div class="card">
      <h3>Add New Employee</h3>
      <form id="addEmployeeForm">
        <input type="email" id="empEmail" placeholder="Employee Email" required />
        <input type="password" id="empPassword" placeholder="Password" required />
        <button type="submit">Add Employee</button>
      </form>
    </div>

    <div class="card" style="margin-top:20px;">
      <h3>Employee List</h3>
      <div class="list-container" id="employeeList">
        ${employees
          .map(
            (e) => `
          <div class="employee-card" data-id="${e.id}">
            <h4>${e.email}</h4>
            <p>Password: ${e.password}</p>
            <div class="actions">
              <button class="edit-emp">Edit</button>
              <button class="delete-emp">Delete</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  // Add Employee
  document
    .getElementById("addEmployeeForm")
    .addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("empEmail").value.trim();
      const password = document.getElementById("empPassword").value.trim();
      if (!email || !password) return alert("Fill all fields");

      employees.push({ id: Date.now(), email, password });
      localStorage.setItem("employees", JSON.stringify(employees));

      renderEmployees();
    });

  // Edit / Delete Employee
  document.querySelectorAll(".edit-emp").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".employee-card");
      const id = parseInt(card.dataset.id);
      const emp = employees.find((e) => e.id === id);

      const newEmail = prompt("Edit Email:", emp.email);
      if (!newEmail) return;
      const newPass = prompt("Edit Password:", emp.password);
      if (!newPass) return;

      emp.email = newEmail;
      emp.password = newPass;
      localStorage.setItem("employees", JSON.stringify(employees));
      renderEmployees();
    });
  });

  document.querySelectorAll(".delete-emp").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".employee-card");
      const id = parseInt(card.dataset.id);
      employees = employees.filter((e) => e.id !== id);
      localStorage.setItem("employees", JSON.stringify(employees));
      renderEmployees();
    });
  });
}

// // === Task Management ===
function renderTasks() {
  const content = document.getElementById("contentArea");

  content.innerHTML = `
    <div class="card">
      <h3>Add Task</h3>
      <form id="taskForm">
        <input type="text" id="taskName" placeholder="Task title..." required />
        <textarea id="taskDesc" placeholder="Task description..."></textarea>

        <!-- REMOVE deadline input completely -->
        
        <select id="assignUser" required>
          <option value="">Assign to employee</option>
          ${employees.map((emp) => `<option value="${emp.email}">${emp.email}</option>`).join("")}
        </select>

        <button type="submit">Add Task</button>
      </form>
    </div>

    <div class="card" style="margin-top:20px;">
      <h3>Task List</h3>
      <div id="taskList">
        ${tasks
          .map(
            (t) => `
          <div class="task-card">
            <strong>${t.name}</strong> - ${t.assigned} - 
            <span class="status ${t.status.toLowerCase().replace(" ", "-")}">${t.status}</span>

            <div class="actions">
            
              <button class="delete-task" data-id="${t.id}">🗑</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `;

  // Add Task (UPDATED)
  document.getElementById("taskForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("taskName").value.trim();
    const assigned = document.getElementById("assignUser").value;

    if (!name || !assigned) return alert("Fill all fields");

    tasks.push({
      id: Date.now(),
      name,
      assigned,
      status: "Pending", // Still default
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
  });

  // Edit Task
  document.querySelectorAll(".edit-task").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const task = tasks.find((t) => t.id === id);
      const newStatus = prompt("Update Status: Pending | On Progress | Done", task.status);
      if (!newStatus) return;
      task.status = newStatus;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    });
  });

  // Delete Task
  document.querySelectorAll(".delete-task").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      tasks = tasks.filter((t) => t.id !== id);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    });
  });
}

// === Menu Click ===
document.querySelectorAll(".menu-item").forEach((item) => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".menu-item").forEach((i) => i.classList.remove("active"));
    item.classList.add("active");
    const page = item.dataset.page;
    if (page === "dashboard") renderDashboard();
    else if (page === "employees") renderEmployees();
    else if (page === "tasks") renderTasks();
  });
});

// === Initial Load ===
renderDashboard();
