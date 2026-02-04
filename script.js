// Load contacts from localStorage
let contacts = JSON.parse(localStorage.getItem('contacts')) || [];

// Function to render contacts
function renderContacts() {
    const contactsList = document.getElementById('contactsList');
    contactsList.innerHTML = '';
    
    contacts.forEach((contact, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>
                <button class="btn btn-sm btn-warning me-2" onclick="editContact(${index})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteContact(${index})">Delete</button>
            </td>
        `;
        contactsList.appendChild(row);
    });
}

// Add contact
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    
    contacts.push({ name, email, phone });
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    this.reset();
    renderContacts();
});

// Edit contact
function editContact(index) {
    const contact = contacts[index];
    document.getElementById('editIndex').value = index;
    document.getElementById('editName').value = contact.name;
    document.getElementById('editEmail').value = contact.email;
    document.getElementById('editPhone').value = contact.phone;
    
    const editModal = new bootstrap.Modal(document.getElementById('editModal'));
    editModal.show();
}

// Update contact
document.getElementById('editForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const index = document.getElementById('editIndex').value;
    const name = document.getElementById('editName').value;
    const email = document.getElementById('editEmail').value;
    const phone = document.getElementById('editPhone').value;
    
    contacts[index] = { name, email, phone };
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    const editModal = bootstrap.Modal.getInstance(document.getElementById('editModal'));
    editModal.hide();
    
    renderContacts();
});

// Delete contact
function deleteContact(index) {
    if (confirm('Are you sure you want to delete this contact?')) {
        contacts.splice(index, 1);
        localStorage.setItem('contacts', JSON.stringify(contacts));
        renderContacts();
    }
}

// Initial render
renderContacts();