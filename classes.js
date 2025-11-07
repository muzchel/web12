// Класс для отдельного контакта
class User {
    constructor(data) {
        this.data = {
            id: data.id || this.generateId(),
            name: data.name || '',
            email: data.email || '',
            address: data.address || '',
            phone: data.phone || ''
        };
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    edit(updatedData) {
        this.data = { ...this.data, ...updatedData };
    }

    get() {
        return { ...this.data };
    }
}

// Базовый класс для управления контактами
class Contacts {
    constructor() {
        this.data = [];
    }

    add(userData) {
        const user = new User(userData);
        this.data.push(user);
        return user.data.id;
    }

    edit(id, updatedData) {
        const user = this.data.find(user => user.data.id === id);
        if (user) {
            user.edit(updatedData);
            return true;
        }
        return false;
    }

    remove(id) {
        const index = this.data.findIndex(user => user.data.id === id);
        if (index !== -1) {
            this.data.splice(index, 1);
            return true;
        }
        return false;
    }

    get() {
        return this.data.map(user => user.get());
    }

    getById(id) {
        const user = this.data.find(user => user.data.id === id);
        return user ? user.get() : null;
    }
}

// Класс для интерфейса приложения
class ContactsApp extends Contacts {
    constructor() {
        super();
        this.currentEditId = null;
        this.app = this.createApp();
        this.renderInterface();
        this.attachEvents();
    }

    createApp() {
        const app = document.createElement('div');
        app.className = 'contacts';
        document.getElementById('app').appendChild(app);
        return app;
    }

    renderInterface() {
        this.app.innerHTML = `
            <div class="contacts-header">
                <h1>📒 Мои контакты</h1>
                <p>Управление вашими контактами</p>
            </div>
            
            <div class="contacts-form">
                <form id="contactForm">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="name">Имя *</label>
                            <input type="text" id="name" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" name="email">
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="phone">Телефон</label>
                            <input type="tel" id="phone" name="phone">
                        </div>
                        <div class="form-group">
                            <label for="address">Адрес</label>
                            <input type="text" id="address" name="address">
                        </div>
                    </div>
                    
                    <div class="form-buttons">
                        <button type="submit" class="btn-primary" id="addBtn">Добавить контакт</button>
                        <button type="button" class="btn-secondary hidden" id="cancelBtn">Отмена</button>
                    </div>
                </form>
            </div>
            
            <div class="contacts-list" id="contactsList">
                <div class="empty-state">Нет контактов. Добавьте первый контакт!</div>
            </div>
        `;
    }

    attachEvents() {
        document.getElementById('contactForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.onAdd();
        });

        document.getElementById('cancelBtn').addEventListener('click', () => {
            this.cancelEdit();
        });

        // Делегирование событий для кнопок в списке контактов
        document.getElementById('contactsList').addEventListener('click', (e) => {
            if (e.target.classList.contains('edit-btn')) {
                const id = e.target.closest('.contact-item').dataset.id;
                this.onEdit(id);
            } else if (e.target.classList.contains('delete-btn')) {
                const id = e.target.closest('.contact-item').dataset.id;
                this.onRemove(id);
            }
        });
    }

    onAdd() {
        const formData = this.getFormData();
        if (!formData.name) {
            alert('Поле "Имя" обязательно для заполнения');
            return;
        }

        if (this.currentEditId) {
            this.edit(this.currentEditId, formData);
            this.cancelEdit();
        } else {
            this.add(formData);
        }

        this.clearForm();
        this.get(); // Обновляем список
    }

    onEdit(id) {
        const contact = this.getById(id);
        if (contact) {
            this.currentEditId = id;
            this.fillForm(contact);
            document.getElementById('addBtn').textContent = 'Сохранить изменения';
            document.getElementById('cancelBtn').classList.remove('hidden');
        }
    }

    onRemove(id) {
        if (confirm('Вы уверены, что хотите удалить этот контакт?')) {
            this.remove(id);
            this.get(); // Обновляем список
        }
    }

    get() {
        const contacts = super.get();
        this.renderContacts(contacts);
        return contacts;
    }

    renderContacts(contacts) {
        const contactsList = document.getElementById('contactsList');
        
        if (contacts.length === 0) {
            contactsList.innerHTML = '<div class="empty-state">Нет контактов. Добавьте первый контакт!</div>';
            return;
        }

        contactsList.innerHTML = contacts.map(contact => `
            <div class="contact-item" data-id="${contact.id}">
                <div class="contact-header">
                    <div class="contact-name">${contact.name}</div>
                    <div class="contact-actions">
                        <button class="edit-btn btn-primary">✏️</button>
                        <button class="delete-btn btn-danger">🗑️</button>
                    </div>
                </div>
                <div class="contact-details">
                    ${contact.email ? `<div>📧 ${contact.email}</div>` : ''}
                    ${contact.phone ? `<div>📞 ${contact.phone}</div>` : ''}
                    ${contact.address ? `<div>🏠 ${contact.address}</div>` : ''}
                </div>
            </div>
        `).join('');
    }

    getFormData() {
        return {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value
        };
    }

    fillForm(contact) {
        document.getElementById('name').value = contact.name;
        document.getElementById('email').value = contact.email;
        document.getElementById('phone').value = contact.phone;
        document.getElementById('address').value = contact.address;
    }

    clearForm() {
        document.getElementById('contactForm').reset();
    }

    cancelEdit() {
        this.currentEditId = null;
        this.clearForm();
        document.getElementById('addBtn').textContent = 'Добавить контакт';
        document.getElementById('cancelBtn').classList.add('hidden');
    }
}