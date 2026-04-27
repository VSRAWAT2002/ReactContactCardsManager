import React from 'react';

const ContactCard = ({ contact, onDelete }) => {
  if (!contact) return null;

  const { id, name, company, phone, email, bio, avatar } = contact;

  const avatarUrl = avatar && avatar.includes('http')
    ? avatar
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'User')}&background=2563eb&color=fff`;

  return (
    <div className="contact-card">
      <img
        src={avatarUrl}
        alt={name}
        className="contact-avatar"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://ui-avatars.com/api/?name=${name}&background=random`;
        }}
      />

      <div className="contact-info">
        <h3>{name || "No Name"}</h3>
        <p className="company-tag">{company || "No Company"}</p>

        <div className="details">
          <p><strong>Phone:</strong> {phone}</p>
          <p><strong>Email:</strong> {email}</p>
        </div>

        <p className="bio-text">{bio}</p>

        <button
          className="delete-btn"
          onClick={() => onDelete(id)}
        >
          Delete Contact
        </button>
      </div>
    </div>
  );
};

export default ContactCard;