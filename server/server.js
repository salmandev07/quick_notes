const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;
const notesFile = path.join(__dirname, "notes.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "client")));

function readNotes() {
  return JSON.parse(fs.readFileSync(notesFile, "utf8"));
}

function writeNotes(notes) {
  fs.writeFileSync(notesFile, JSON.stringify(notes, null, 2));
}

app.get("/api/notes", (_request, response) => {
  response.json(readNotes());
});

app.post("/api/notes", (request, response) => {
  const text = typeof request.body.text === "string" ? request.body.text.trim() : "";
  if (!text) {
    return response.status(400).json({ error: "Note text is required" });
  }

  const notes = readNotes();
  const note = { id: Date.now().toString(), text };
  notes.push(note);
  writeNotes(notes);
  response.status(201).json(note);
});

app.delete("/api/notes/:id", (request, response) => {
  const notes = readNotes();
  const remaining = notes.filter((note) => note.id !== request.params.id);
  writeNotes(remaining);
  response.status(204).end();
});

app.listen(port, () => {
  console.log(`Quick Notes running at http://localhost:${port}`);
});
