import React, { useState } from 'react';

// Choonkay aap pehlay say hi 'index.css' istemaal kar rahay hain,
// hum isay yahan import nahi kar rahay hain.
// ClassNames index.css walay styles say match honay chahiye.

const ContactForm = () => {
    // Form data ko store karnay kay liye state
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        message: ''
    });

    // Input fields mein changes handle karnay ka function
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Form submit karnay ka function
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data Submitted:', formData);
        alert('Form submitted! Check console for data.');
        // Yahan aap apna API submission logic shamil kar saktay hain.
    };

    return (
        // Section ko white background denay kay liye
        <section className="contact-form-section">
            <div className="contact-form-container">
                <h1 className="contact-form-title">Contact Us</h1>
                
                <form onSubmit={handleSubmit} className="contact-form-main">
                    
                    {/* First Name & Last Name (Saath Saath) */}
                    <div className="contact-form-name-row">
                        <div className="contact-form-group">
                            <label htmlFor="firstName">First Name</label>
                            <input
                                type="text"
                                id="firstName"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                className="contact-form-input-field"
                            />
                        </div>
                        
                        <div className="contact-form-group">
                            <label htmlFor="lastName">Last Name</label>
                            <input
                                type="text"
                                id="lastName"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                className="contact-form-input-field"
                            />
                        </div>
                    </div>

                    {/* Email (Poori Chaurai) */}
                    <div className="contact-form-group">
                        <label htmlFor="email">Email *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="contact-form-input-field"
                            required
                        />
                    </div>

                    {/* Message (Textarea) */}
                    <div className="contact-form-group">
                        <label htmlFor="message">Message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="5"
                            value={formData.message}
                            onChange={handleChange}
                            className="contact-form-input-field contact-form-textarea-field"
                        ></textarea>
                    </div>

                    {/* Send Button (Dain taraf) */}
                    <div className="contact-form-button-container">
                        <button type="submit" className="contact-form-submit-button">
                            Send
                        </button>
                    </div>

                </form>
            </div>
        </section>
    );
};

export default ContactForm;