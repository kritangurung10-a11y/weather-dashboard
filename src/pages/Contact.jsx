import { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setSubmitted(true);

    setForm({
      name: '',
      email: '',
      address: '',
      message: ''
    });
  }

  return (
    <div className="page">
      <h1>Contact Us</h1>

      <p>Send us your feedback.</p>

      <form onSubmit={handleSubmit} className="contact-form">

        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="address">Address</label>
        <input
          id="address"
          name="address"
          value={form.address}
          onChange={handleChange}
          required
        />

        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Submit</button>

      </form>

      {submitted && (
        <p className="success">
          Thank you! Your message has been submitted.
        </p>
      )}
    </div>
  );
}

export default Contact;