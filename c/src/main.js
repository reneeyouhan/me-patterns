document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('.menu-toggle').addEventListener('click', () => document.querySelector('nav').classList.toggle('open'));

const savedNotes = JSON.parse(localStorage.getItem('quiet-patterns-notes') || '[]');
const overrides = JSON.parse(localStorage.getItem('quiet-patterns-example-overrides') || '{}');
const grid = document.querySelector('#all-notes');
savedNotes.forEach((note) => { const card = document.createElement('article'); card.innerHTML = `<p class="tag">${note.category.toUpperCase()} · PERSONAL NOTE</p><h3></h3><p></p><a>Read note ↗</a>`; card.querySelector('h3').textContent = note.title; card.querySelector('p:not(.tag)').textContent = note.excerpt; card.querySelector('a').href = `note.html?id=${encodeURIComponent(note.id)}`; grid.prepend(card); });
Object.entries(overrides).forEach(([id, note]) => { const card = document.querySelector(`[data-note-id="${id}"]`); if (!card) return; card.querySelector('h3').textContent = note.title; const summary = card.querySelector('.feature-content > p:not(.tag), article > p:not(.tag)'); if (summary) summary.textContent = note.excerpt; const tag = card.querySelector('.tag'); if (tag) tag.textContent = `${note.category.toUpperCase()} · ${id === 'jealousy' ? '05 MIN READ' : 'PERSONAL NOTE'}`; if (note.image && id === 'jealousy') card.querySelector('img').src = note.image; });
const savedImages = JSON.parse(localStorage.getItem('quiet-patterns-images') || '{}');
Object.entries(savedImages).forEach(([key, source]) => { const image = document.querySelector(`[data-image-key="${key}"]`); if (image) image.src = source; });
