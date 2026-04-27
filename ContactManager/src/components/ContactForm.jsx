import React, { useState } from 'react';



const ContactForm = ({ onAddContact }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    bio: '',
    avatar: ''
  });

  const handleChange = (e) => {
    
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (!formData.name.trim()) return;
    onAddContact(formData); 
    setFormData({ name: '', company: '', phone: '', email: '', bio: '', avatar: '' }); 
  };

  return (
    <form onSubmit={handleSubmit} className="contact-form">
      <input 
        name="name" 
        placeholder="Full Name" 
        value={formData.name} 
        onChange={handleChange} 
        required 
      />
      
      <input 
        name="company" 
        placeholder="Company Name" 
        value={formData.company} 
        onChange={handleChange} 
        required 
      />
      <input 
        name="phone" 
        placeholder="Phone" 
        value={formData.phone} 
        onChange={handleChange} 
        required 
      />
      <input 
        name="email" 
        placeholder="Email" 
        value={formData.email} 
        onChange={handleChange} 
        required 
      />
    <input 
        name="bio" 
        placeholder="Bio" 
        value={formData.bio} 
        onChange={handleChange} 
        required 
      />
      <input 
        name="avatar" 
        placeholder="Avatar/Image" 
        value={formData.avatar} 
        onChange={handleChange}          
      />

      <button type="submit">Add Contact</button>
    </form>
  );
};

export default ContactForm;