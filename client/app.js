const form = document.querySelector("#note-form");
const input = document.querySelector("#note-input");
const notesList = document.querySelector("#notes");

async function loadNotes() {
  const response = await fetch("/api/notes");
  const notes = await response.json();

  notesList.innerHTML = "";
  notes.forEach((note) => {
    const item = document.createElement("li");
    item.innerHTML = `<span></span><button type="button" aria-label="Delete note">Delete</button>`;
    item.querySelector("span").textContent = note.text;
    item.querySelector("button").addEventListener("click", () => deleteNote(note.id));
    notesList.append(item);
  });
}

async function deleteNote(id) {
  await fetch(`/api/notes/${id}`, { method: "DELETE" });
  await loadNotes();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  await fetch("/api/notes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  input.value = "";
  await loadNotes();
});

loadNotes();
