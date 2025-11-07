// Инициализация приложения
document.addEventListener('DOMContentLoaded', function() {
    const contactsApp = new ContactsApp();
    
    // Добавим несколько тестовых контактов для демонстрации
    contactsApp.add({
        name: 'Иван Иванов',
        email: 'ivan@example.com',
        phone: '+7 (999) 123-45-67',
        address: 'Москва, ул. Примерная, 123'
    });
    
    contactsApp.add({
        name: 'Мария Петрова',
        email: 'maria@example.com',
        phone: '+7 (999) 765-43-21',
        address: 'Санкт-Петербург, Невский пр., 456'
    });
    
    // Показываем контакты
    contactsApp.get();
});