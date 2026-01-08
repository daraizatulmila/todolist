const taskList = document.getElementById("taskList");
const currentUser = JSON.parse(localStorage.getItem("currentUser")); // pastikan key sama

// redirect kalau belum login
if (!currentUser) window.location.href = "index.html";

// ambil task dari localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// render task
function renderTasks() {
  // filter task hanya untuk currentUser
  const myTasks = tasks.filter(t => t.assigned === currentUser.email);

  if (myTasks.length === 0) {
    taskList.innerHTML = "<p>No tasks assigned yet.</p>";
    return;
  }

  taskList.innerHTML = myTasks
    .map(
      t => `
      <div class="task-card">

        <div class="task-header">
          <h3 class="task-title"><i class="fa-solid fa-circle-check"></i> ${t.name}</h3>
          <span class="status-badge ${t.status.toLowerCase().replace(" ", "-")}">
            ${
              t.status.toLowerCase() === "pending" ? '<i class="fa-solid fa-hourglass-half"></i>' :
              t.status.toLowerCase() === "on progress" ? '<i class="fa-solid fa-spinner fa-spin"></i>' :
              '<i class="fa-solid fa-check"></i>'
            } ${t.status}
          </span>
        </div>

        <p class="task-desc">${t.description || ""}</p>

        <div class="task-actions">
          <select class="status-select" data-id="${t.id}">
            <option value="Pending" ${t.status.toLowerCase() === "pending" ? "selected" : ""}>Pending</option>
            <option value="On Progress" ${t.status.toLowerCase() === "on progress" ? "selected" : ""}>On Progress</option>
            <option value="Done" ${t.status.toLowerCase() === "done" ? "selected" : ""}>Done</option>
          </select>
        </div>

      </div>
      `
    )
    .join("");

  // attach event listener ke dropdown
  document.querySelectorAll(".status-select").forEach(select => {
    select.addEventListener("change", () => {
      const id = parseInt(select.dataset.id);
      const task = tasks.find(t => t.id === id);
      if (!task) return;

      task.status = select.value;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks(); // re-render untuk update tampilan
    });
  });
}

// initial render
renderTasks();

// logout
function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}
