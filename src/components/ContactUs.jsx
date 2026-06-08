import React, { useState } from "react";
import { getDatabase, ref, push } from "firebase/database";

export default function ContactUsPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState(null);

    const handleSubmit = async () => {
    if (!email || !message) return;
    try {
      const db = getDatabase();
      await push(ref(db, "contact us submissions"), {
        email,
        message,
        createdAt: Date.now(),
      });
      setStatus("success");
      setEmail("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };
  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  }

  const handleMessageChange = (event) => {
    setMessage(event.target.value);
  }

  return (
     <main className="contactus-page">
      <section className="contact-hero">
        <h1>Get in Touch</h1>
        <p>Have a question, feedback, or just want to talk games? We'd love to hear from you.</p>
      </section>

      <form className="contact-form container">
        <h2>Contact Form</h2>
        {status === "success" && <p style={{ color: "green" }}>Message sent!</p>}
        {status === "error" && <p style={{ color: "red" }}>Something went wrong, please try again.</p>}

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input type="email" id="email" className="form-control" placeholder="name@example.com"
          value={email} onChange={handleEmailChange}/>
        </div>

        <div className="mb-3">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea id="message" className="form-control" rows="5" placeholder="Write your message here..."
          value={message} onChange={handleMessageChange}></textarea>
        </div>

        <button type="button" className="btn btn-primary" onClick={handleSubmit}>Send Message</button>
      </form>
    </main>
  );
}