const flashcard = document.getElementById('flashcard');
const frontEl = document.getElementById('front');
const backEl = document.getElementById('back');
const folderSelect = document.getElementById('folderSelect');
const cardCounter = document.getElementById('cardCounter');
const popup = document.getElementById('popup');
const addCardBtn = document.getElementById('addCardBtn');
const saveBtn = document.getElementById('saveBtn');
const closePopup = document.getElementById('closePopup');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const flipBtn = document.getElementById('flipBtn');

let flashcardsData = JSON.parse(localStorage.getItem('flashcardsData')) || {};
let currentFolder = Object.keys(flashcardsData)[0] || 'General';
let currentIndex = 0;
let isFlipped = false;

function updateFolderSelect() {
  folderSelect.innerHTML = '';
  Object.keys(flashcardsData).forEach(folder => {
    const opt = document.createElement('option');
    opt.value = folder;
    opt.textContent = folder;
    folderSelect.appendChild(opt);
  });
  if (!flashcardsData[currentFolder]) {
    flashcardsData[currentFolder] = [];
  }
  folderSelect.value = currentFolder;
}

function updateCard() {
  const folderCards = flashcardsData[currentFolder];
  if (folderCards.length === 0) {
    frontEl.textContent = 'No cards';
    backEl.textContent = '';
    cardCounter.textContent = 'Card 0 of 0';
    return;
  }

  const card = folderCards[currentIndex];
  frontEl.textContent = card.front;
  backEl.textContent = card.back;
  cardCounter.textContent = `Card ${currentIndex + 1} of ${folderCards.length}`;
}

function saveToLocalStorage() {
  localStorage.setItem('flashcardsData', JSON.stringify(flashcardsData));
}

addCardBtn.addEventListener('click', () => popup.style.display = 'flex');
closePopup.addEventListener('click', () => popup.style.display = 'none');

saveBtn.addEventListener('click', () => {
  const front = document.getElementById('frontInput').value.trim();
  const back = document.getElementById('backInput').value.trim();
  const folder = document.getElementById('folderInput').value.trim() || 'General';

  if (!front || !back) return alert('Please fill both sides!');

  if (!flashcardsData[folder]) flashcardsData[folder] = [];
  flashcardsData[folder].push({ front, back });
  saveToLocalStorage();

  currentFolder = folder;
  updateFolderSelect();
  currentIndex = flashcardsData[folder].length - 1;
  updateCard();

  popup.style.display = 'none';
  document.getElementById('frontInput').value = '';
  document.getElementById('backInput').value = '';
  document.getElementById('folderInput').value = '';
});

flipBtn.addEventListener('click', () => {
  flashcard.classList.toggle('is-flipped');
  isFlipped = !isFlipped;
});

nextBtn.addEventListener('click', () => {
  const folderCards = flashcardsData[currentFolder];
  if (folderCards.length > 0) {
    currentIndex = (currentIndex + 1) % folderCards.length;
    updateCard();
  }
});

prevBtn.addEventListener('click', () => {
  const folderCards = flashcardsData[currentFolder];
  if (folderCards.length > 0) {
    currentIndex = (currentIndex - 1 + folderCards.length) % folderCards.length;
    updateCard();
  }
});

folderSelect.addEventListener('change', () => {
  currentFolder = folderSelect.value;
  currentIndex = 0;
  updateCard();
});

updateFolderSelect();
updateCard();