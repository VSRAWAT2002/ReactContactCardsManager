import { useState, useEffect } from 'react'
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import './App.css';

function App() {

  const [contacts, setContacts] = useState(() => {
    const savedData = localStorage.getItem('my-contacts');
    return savedData ? JSON.parse(savedData) : [];
  });

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('my-contacts', JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (newContact) => {
    const contactWithId = { ...newContact, id: Date.now() };
    setContacts([...contacts, contactWithId]);
  };

  const deleteContact = (id) => {
    const updatedContacts = contacts.filter(contact => contact.id !== id);
    setContacts(updatedContacts);
  };

  const filteredContacts = contacts.filter((contact) => {
    const target = searchTerm.toLowerCase();
    return (
      contact.name.toLowerCase().includes(target) ||
      contact.company.toLowerCase().includes(target)
    );
  });

  return (
    <>
      <div className="app-container">

        <header><h1>Contact Manager</h1></header>
        <main>

          <div className="search-section">
            <input
              type="text"
              placeholder="Search by name or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <ContactForm onAddContact={addContact} />
          <ContactList contacts={filteredContacts} onDelete={deleteContact} />
        </main>
      </div>
    </>
  )
}

export default App
