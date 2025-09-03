import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

export default function ContactForm() {
  const formRef = useRef();
  const [status, setStatus] = useState(null);

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      await emailjs.sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE,
        process.env.REACT_APP_EMAILJS_TEMPLATE,
        formRef.current,
        process.env.REACT_APP_EMAILJS_USER
      );
      setStatus("success");
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (
    <form ref={formRef} onSubmit={sendEmail} className="contact-form">
      <div className="form-group">
        <label>Full Name</label>
        <input name="from_name" required />
      </div>

      <div className="form-group">
        <label>Email</label>
        <input name="reply_to" type="email" required />
      </div>

      <div className="form-group">
        <label>Subject</label>
        <input name="subject" />
      </div>

      <div className="form-group">
        <label>Message</label>
        <textarea name="message" rows="5" required></textarea>
      </div>

      <button type="submit" className="submit-btn">
        Send Message 🚀
      </button>

      {status === "success" && (
        <div className="form-success">✅ Your message has been sent!</div>
      )}
      {status === "error" && (
        <div className="form-error">
          ❌ Something went wrong. Please try again.
        </div>
      )}
    </form>
  );
}
