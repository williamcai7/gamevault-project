import React from "react";

export default function ContactUsPage() {
  return (
     <main className="contactus-page">
      <section className="contact-hero">
        <h1>Get in Touch</h1>
        <p>Have a question, feedback, or just want to talk games? We'd love to hear from you.</p>
      </section>

      <section className="contact-form container">
        <h2>Contact Form</h2>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input type="email" id="email" className="form-control" placeholder="name@example.com"/>
        </div>

        <div className="mb-3">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea id="message" className="form-control" rows="5" placeholder="Write your message here..."></textarea>
        </div>

        <button type="button" className="btn btn-primary">Send Message</button>
      </section>
    </main>
  );
}