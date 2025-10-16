document.addEventListener('DOMContentLoaded', () => {
  const notesContainer = document.getElementById('notes-container');
  const addNoteBtn = document.getElementById('addNoteBtn');
  const modal = document.getElementById('noteModal');
  const noteText = document.getElementById('noteText');
  const saveBtn = document.getElementById('saveNote');
  const cancelBtn = document.getElementById('cancelNote');
  const modalTitle = document.getElementById('modalTitle');

  let notes = JSON.parse(localStorage.getItem('studySphere_notes') || '[]');
  let editIndex = null;

  function saveToStorage() {
    localStorage.setItem('studySphere_notes', JSON.stringify(notes));
  }

  function renderNotes() {
    notesContainer.innerHTML = '';
    notes.forEach((note, index) => {
      const div = document.createElement('div');
      div.className = 'note';
      div.innerHTML = `
        <p>${note}</p>
        <div class="note-actions">
          <button onclick="editNote(${index})">Edit</button>
          <button onclick="deleteNote(${index})">Delete</button>
        </div>
      `;
      notesContainer.appendChild(div);
    });
  }

  // Add new note
  addNoteBtn.addEventListener('click', () => {
    modal.classList.remove('hidden');
    noteText.value = '';
    modalTitle.textContent = 'Add Note';
    editIndex = null;
  });

  // Save note
  saveBtn.addEventListener('click', () => {
    const text = noteText.value.trim();
    if (!text) return alert('Please write something!');
    if (editIndex !== null) {
      notes[editIndex] = text;
    } else {
      notes.push(text);
    }
    saveToStorage();
    renderNotes();
    modal.classList.add('hidden');
  });

  // Cancel modal
  cancelBtn.addEventListener('click', () => modal.classList.add('hidden'));

  // Delete note
  window.deleteNote = (index) => {
    notes.splice(index, 1);
    saveToStorage();
    renderNotes();
  };

  // Edit note
  window.editNote = (index) => {
    modal.classList.remove('hidden');
    noteText.value = notes[index];
    modalTitle.textContent = 'Edit Note';
    editIndex = index;
  };

  renderNotes();
});
