const addBox = document.querySelector(".add-box"),
  popupBox = document.querySelector(".popup-box"),
  popupTitle = popupBox.querySelector("header p"),
  closeIcon = popupBox.querySelector("header i"),
  titleTag = popupBox.querySelector("input"),
  descTag = popupBox.querySelector("textarea"),
  addBtn = popupBox.querySelector("button");

// 🔗 Backend API URL
const API_URL = "http://localhost:8080/api/notes";

let notes = [];
let isUpdate = false;
let updateId = null;

/* ---------------- OPEN / CLOSE POPUP ---------------- */
addBox.onclick = () => {
  popupTitle.innerText = "Add a new Note";
  addBtn.innerText = "Add Note";
  popupBox.classList.add("show");
  document.body.style.overflow = "hidden";
  titleTag.focus();
};

closeIcon.onclick = () => {
  isUpdate = false;
  updateId = null;
  titleTag.value = "";
  descTag.value = "";
  popupBox.classList.remove("show");
  document.body.style.overflow = "auto";
};

/* ---------------- LOAD NOTES ---------------- */
async function loadNotes() {
  const res = await fetch(API_URL);
  notes = await res.json();
  showNotes();
}
loadNotes();

/* ---------------- SHOW NOTES ---------------- */
function showNotes() {
  document.querySelectorAll(".note").forEach(n => n.remove());

  notes.forEach(note => {
    const contentHTML = (note.content || "").replaceAll("\n", "<br/>");
    const date = note.createdAt ? note.createdAt.split("T")[0] : "";

    const liTag = `
      <li class="note">
        <div class="details">
          <p>${note.title || ""}</p>
          <span>${contentHTML}</span>
        </div>
        <div class="bottom-content">
          <span>${date}</span>
          <div class="settings">
            <i onclick="showMenu(this)" class="uil uil-ellipsis-h"></i>
            <ul class="menu">
              <li onclick="editNote(${note.id})">
                <i class="uil uil-pen"></i>Edit
              </li>
              <li onclick="deleteNote(${note.id})">
                <i class="uil uil-trash"></i>Delete
              </li>
            </ul>
          </div>
        </div>
      </li>`;
    addBox.insertAdjacentHTML("afterend", liTag);
  });
}

/* ---------------- MENU ---------------- */
function showMenu(elem) {
  elem.parentElement.classList.add("show");
  document.addEventListener("click", e => {
    if (e.target.tagName !== "I") {
      elem.parentElement.classList.remove("show");
    }
  });
}

/* ---------------- DELETE NOTE ---------------- */
async function deleteNote(id) {
  if (!confirm("Are you sure you want to delete this note?")) return;
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadNotes();
}

/* ---------------- EDIT NOTE ---------------- */
function editNote(id) {
  const note = notes.find(n => n.id === id);
  if (!note) return;

  isUpdate = true;
  updateId = id;

  addBox.click();
  titleTag.value = note.title || "";
  descTag.value = note.content || "";

  popupTitle.innerText = "Update Note";
  addBtn.innerText = "Update Note";
}

/* ---------------- ADD / UPDATE NOTE ---------------- */
addBtn.onclick = async e => {
  e.preventDefault();

  const title = titleTag.value.trim();
  const content = descTag.value.trim();
  if (!title && !content) return;

  // ADD
  if (!isUpdate) {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content })
    });
  }
  // UPDATE (temporary delete+add)
  else {
    await fetch(`${API_URL}/${updateId}`, { method: "DELETE" });

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content })
    });

    isUpdate = false;
    updateId = null;
  }

  closeIcon.click();
  loadNotes();
};
