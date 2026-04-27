import React from 'react';
import ContactCard from './ContactCard';

const ContactList = ({ contacts, onDelete }) => {
  // Added a small safety check here
  if (!contacts) return null;

  return (
    <div className="contact-list">
      {contacts.length === 0 ? (
        <p className="no-contacts">No contacts found.</p>
      ) : (
        contacts.map((item) => (
          <ContactCard 
            key={item.id} 
            contact={item} 
            onDelete={onDelete} 
          />
        ))
      )}
    </div>
  );
};

export default ContactList; 