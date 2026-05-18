// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";

import {
  getDatabase,
  ref,
  push,
  onValue,
  remove,
  update,
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-database.js";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyCOXjDkpsOSw0TEk85smsNMSWognWu831g",
  authDomain: "live-server-85201.firebaseapp.com",
  databaseURL:
    "https://live-server-85201-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "live-server-85201",
  storageBucket: "live-server-85201.firebasestorage.app",
  messagingSenderId: "987613256973",
  appId: "1:987613256973:web:da286bc18be7eebc1ea444",
};

// Start Firebase
const app = initializeApp(firebaseConfig);

// Realtime Database
const db = getDatabase(app);

// Reference til "messages"
const messagesRef = ref(db, "messages");

// LEGG TIL MELDING
window.saveMessage = function () {
  const title = document.getElementById("title").value;

  const content = document.getElementById("content").value;

  const date = document.getElementById("date").value;

  // Sjekk felter
  if (!title || !content || !date) {
    alert("Fyll inn alle feltene");

    return;
  }

  // Lagre i Firebase
  push(messagesRef, {
    title: title,
    content: content,
    date: date,
  });

  // Tøm input
  document.getElementById("title").value = "";

  document.getElementById("content").value = "";

  document.getElementById("date").value = "";
};

// VIS MELDINGER
onValue(messagesRef, (snapshot) => {
  const data = snapshot.val();

  const messagesDiv = document.getElementById("messages");

  messagesDiv.innerHTML = "";

  // Ingen meldinger
  if (!data) {
    messagesDiv.innerHTML = "<p>Ingen meldinger enda.</p>";

    return;
  }

  // Vis alle meldinger
  Object.entries(data).forEach(([id, message]) => {
    const div = document.createElement("div");

    div.classList.add("message");

    div.innerHTML = `
      <h3> ${message.title}</h3>

      <p>${message.content}</p>

      <small>${message.date}</small>

      <div class="actions">

        <button 
          class="edit-btn"
          onclick="
            editMessage(
              '${id}',
              '${message.title}',
              '${message.content}',
              '${message.date}'
            )
          "
        >
          Rediger
        </button>

        <button
          class="delete-btn"
          onclick="deleteMessage('${id}')"
        >
          Slett
        </button>

      </div>
    `;

    messagesDiv.appendChild(div);
  });
});

// SLETT MELDING
window.deleteMessage = function (id) {
  const confirmDelete = confirm("Vil du slette meldingen?");

  if (!confirmDelete) return;

  const messageRef = ref(db, `messages/${id}`);

  remove(messageRef);
};

// REDIGER MELDING
window.editMessage = function (id, oldTitle, oldContent, oldDate) {
  const newTitle = prompt("Ny tittel:", oldTitle);

  const newContent = prompt("Ny melding:", oldContent);

  const newDate = prompt("Ny dato:", oldDate);

  // Hvis bruker trykker cancel
  if (!newTitle || !newContent || !newDate) {
    return;
  }

  const messageRef = ref(db, `messages/${id}`);

  update(messageRef, {
    title: newTitle,
    content: newContent,
    date: newDate,
  });
};
