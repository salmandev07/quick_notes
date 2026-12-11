# Quick Notes
Live app: https://quick-notes-3l8z.onrender.com/
## What it does
Add, list, and delete notes asynchronously using a Node.js/Express REST API.

## API
GET    /notes       list all notes
POST   /notes       body: { "text": "Buy milk" }
DELETE /notes/:id   delete one note

## Run it on your computer
npm install
npm start