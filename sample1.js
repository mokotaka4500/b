const fab = document.querySelector(".fab");
const content = document.querySelector(".content");
const taskCount = document.querySelector(".task-count");
const searchInput = document.getElementById("search");
const completedArea = document.querySelector(".completed-area");
const completedToggle = document.querySelector(".toggle-completed");


let tasks = [];


// ===== タスク追加 =====
fab.addEventListener("click", () => {


  const title = prompt("タスク名を入力してください");
  if (!title) return;


  const deadline = prompt("締切日を入力してください（例：5/30）");
  const priority = prompt("優先度（高・中・低）");


  const isLong = confirm("長期タスクにしますか？");


  let remaining = "";
  if (isLong) {
    remaining = prompt("残り日数を入力してください");
  }


  const task = {
    title,
    deadline,
    priority,
    isLong,
    remaining,
    completed: false
  };


  tasks.push(task);
  renderTasks();
});


// ===== 描画 =====
function renderTasks() {


  document.querySelectorAll(".task-card").forEach(e => e.remove());


  tasks.forEach(task => {


    const card = document.createElement("div");
    card.classList.add("task-card");


    if (task.isLong) card.classList.add("long-task");


    // 優先度カラー
    if (task.priority === "高") card.classList.add("high");
    if (task.priority === "中") card.classList.add("mid");
    if (task.priority === "低") card.classList.add("low");


    card.innerHTML = `
      <input type="checkbox" ${task.completed ? "checked" : ""}>


      <div class="task-info">
        <div class="task-title">${task.title}</div>
        <div class="task-detail">締切：${task.deadline}</div>
        ${task.isLong ? `<div class="task-detail">残り${task.remaining}日</div>` : ""}
        <div class="priority">${task.priority}</div>
      </div>
    `;


    const checkbox = card.querySelector("input");


    checkbox.addEventListener("change", () => {


      task.completed = checkbox.checked;
      renderTasks();
      updateCount();


    });


    content.insertBefore(card, completedArea);
  });


  updateCount();
  setupSearch();
}


// ===== 件数更新 =====
function updateCount() {


  const active = tasks.filter(t => !t.completed).length;
  taskCount.textContent = `未完了タスク：${active}件`;


}


// ===== 検索 =====
function setupSearch() {


  searchInput.oninput = (e) => {


    const keyword = e.target.value.toLowerCase();


    document.querySelectorAll(".task-card").forEach(card => {


      const text = card.innerText.toLowerCase();
      card.style.display = text.includes(keyword) ? "flex" : "none";


    });


  };


}


// ===== 初期描画 =====
renderTasks();
