// Contact Manager using localStorage
const STORAGE_KEY = 'contacts_v1';
let contacts = [];
let editModal;

document.addEventListener('DOMContentLoaded', () => {
  editModal = new bootstrap.Modal(document.getElementById('editModal'));
  loadContacts();
  document.getElementById('contact-form').addEventListener('submit', onAdd);
  document.getElementById('edit-form').addEventListener('submit', onEditSave);
});

function loadContacts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    contacts = raw ? JSON.parse(raw) : [];
  } catch (e) {
    contacts = [];
  }
  renderContacts();
}

function saveContacts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
}

function onAdd(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const notes = document.getElementById('notes').value.trim();
  if (!name || !email) return;
  const id = Date.now().toString();
  contacts.push({ id, name, email, phone, notes });
  saveContacts();
  renderContacts();
  e.target.reset();
}

function renderContacts() {
  const tbody = document.getElementById('contacts-body');
  tbody.innerHTML = '';
  contacts.forEach(c => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${escapeHtml(c.name)}</td>
      <td><a href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a></td>
      <td>${escapeHtml(c.phone || '')}</td>
      <td>
        <div class="btn-group" role="group">
          <button class="btn btn-sm btn-outline-secondary btn-icon" title="Edit" onclick="openEdit('${c.id}')">✏️</button>
          <button class="btn btn-sm btn-outline-danger btn-icon" title="Delete" onclick="onDelete('${c.id}')">🗑️</button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });
  document.getElementById('count').textContent = contacts.length;
}

function openEdit(id) {
  const c = contacts.find(x => x.id === id);
  if (!c) return;
  document.getElementById('edit-id').value = c.id;
  document.getElementById('edit-name').value = c.name;
  document.getElementById('edit-email').value = c.email;
  document.getElementById('edit-phone').value = c.phone || '';
  document.getElementById('edit-notes').value = c.notes || '';
  editModal.show();
}

function onEditSave(e) {
  e.preventDefault();
  const id = document.getElementById('edit-id').value;
  const name = document.getElementById('edit-name').value.trim();
  const email = document.getElementById('edit-email').value.trim();
  const phone = document.getElementById('edit-phone').value.trim();
  const notes = document.getElementById('edit-notes').value.trim();
  const idx = contacts.findIndex(x => x.id === id);
  if (idx === -1) return;
  contacts[idx] = { id, name, email, phone, notes };
  saveContacts();
  renderContacts();
  editModal.hide();
}

function onDelete(id) {
  if (!confirm('Delete this contact?')) return;
  contacts = contacts.filter(x => x.id !== id);
  saveContacts();
  renderContacts();
}

function escapeHtml(unsafe) {
  return unsafe
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
