/* =====================
   UTIL
===================== */
function generateId() {
  return Date.now().toString() + Math.random().toString(16).slice(2);
}

/* =====================
   DOM
===================== */
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("prioritySelect");
const categorySelect = document.getElementById("categorySelect");
const dueDateInput = document.getElementById("dueDateInput");
const taskList = document.getElementById("taskList");
const completedTaskList = document.getElementById("completedTaskList");

const habitInput = document.getElementById("habitInput");
const habitList = document.getElementById("habitList");

const weekTaskInput = document.getElementById("weekTaskInput");
const hoursInput = document.getElementById("hoursInput");
const daySelect = document.getElementById("daySelect");
const planner = document.getElementById("planner");

const insights = document.getElementById("insights");

/* =====================
   STATE
===================== */
let tasks = [];
let habits = [];
let weekly = {
  Monday: [], Tuesday: [], Wednesday: [], Thursday: [], Friday: []
};
let filter = "All";

let totalTasksAdded = 0;
let totalTasksCompleted = 0;

/* =====================
   TASKS (LEVEL 1–3)
===================== */
document.getElementById("addTaskBtn").onclick = () => {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    id: generateId(),
    text,
    completed: false,
    priority: prioritySelect.value,
    category: categorySelect.value,
    due: dueDateInput.value
  });

  totalTasksAdded++;
  taskInput.value = "";
  dueDateInput.value = "";
  renderTasks();
};

document.querySelectorAll(".filters button").forEach(btn => {
  btn.onclick = () => {
    filter = btn.dataset.filter;
    renderTasks();
  };
});

function renderTasks() {
  taskList.innerHTML = "";
  completedTaskList.innerHTML = "";

  tasks
    .filter(t => filter === "All" || t.category === filter)
    .forEach(task => {
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = task.text;
      span.classList.add(task.priority.toLowerCase());

      if (task.due) {
        const today = new Date();
        today.setHours(0,0,0,0);
        const diff = (new Date(task.due) - today) / (1000*60*60*24);
        if (diff < 0) li.classList.add("overdue");
        else if (diff <= 2) li.classList.add("due-soon");
      }

      if (!task.completed) {
        span.onclick = () => {
          task.completed = true;
          totalTasksCompleted++;
          renderTasks();
        };
        li.appendChild(span);
        taskList.appendChild(li);
      } else {
        span.classList.add("done");
        li.appendChild(span);
        completedTaskList.appendChild(li);
      }
    });

  renderInsights();
}

/* =====================
   HABITS (LEVEL 4)
===================== */
document.getElementById("addHabitBtn").onclick = () => {
  const name = habitInput.value.trim();
  if (!name) return;

  habits.push({ name, streak: 0, done: false });
  habitInput.value = "";
  renderHabits();
};

function renderHabits() {
  habitList.innerHTML = "";

  habits.forEach(h => {
    const li = document.createElement("li");
    li.textContent = `${h.name} (🔥 ${h.streak})`;

    const btn = document.createElement("button");
    btn.textContent = h.done ? "✔" : "Done";

    btn.onclick = () => {
      if (!h.done) {
        h.streak++;
        h.done = true;
        renderHabits();
      }
    };

    li.appendChild(btn);
    habitList.appendChild(li);
  });

  renderInsights();
}

/* =====================
   WEEKLY PLANNER (LEVEL 5) 
===================== */
document.getElementById("addWeekTask").onclick = () => {
  const t = weekTaskInput.value.trim();
  const h = Number(hoursInput.value);
  if (!t || !h) return;

  weekly[daySelect.value].push({ t, h });
  weekTaskInput.value = "";
  hoursInput.value = "";
  renderWeekly();
};

function renderWeekly() {
  planner.innerHTML = "";

  for (let day in weekly) {
    const total = weekly[day].reduce((s,x)=>s+x.h,0);
    const div = document.createElement("div");
    div.className = "day";
    if (total > 8) div.classList.add("overload");

    div.innerHTML = `<strong>${day} (${total}h)</strong>`;
    weekly[day].forEach(x => {
      const p = document.createElement("p");
      p.textContent = `${x.t} – ${x.h}h`;
      div.appendChild(p);
    });

    planner.appendChild(div);
  }

  renderInsights();
}

/* =====================
   INSIGHTS (LEVEL 6)
===================== */
function renderInsights() {
  const active = tasks.filter(t => !t.completed).length;
  const habitScore = habits.reduce((s,h)=>s+h.streak,0);
  const weeklyHours = Object.values(weekly).flat().reduce((s,x)=>s+x.h,0);

  insights.innerHTML = `
    <div class="stat">📌 Tasks added: ${totalTasksAdded}</div>
    <div class="stat">✅ Tasks completed: ${totalTasksCompleted}</div>
    <div class="stat">📂 Active tasks: ${active}</div>
    <div class="stat">🔥 Habit score: ${habitScore}</div>
    <div class="stat">⏱️ Weekly hours: ${weeklyHours}</div>
  `;
}

renderInsights();








