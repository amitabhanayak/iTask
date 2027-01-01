import React, { useState } from "react";
import { useForm } from "react-hook-form";
import "../CSS/contactPage.css";
import { FaWhatsapp } from "react-icons/fa";

const Contact = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const encodedMessage = encodeURIComponent(
      [
        ["Name:", data.name].join(" "),
        ["Email:", data.email].join(" "),
        ["Subject:", data.subject].join(" "),
        ["Message:", data.message].join(" "),
      ].join("\n"),
    );
    const cleanPhone = "917432988721";
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <p className="contact-subtitle">
        Have a question? Send us a message below.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="contact-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            {...register("name", {
              required: true,
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters long",
              },
              pattern: {
                value: /^[A-Za-z\s]+$/,
                message: "Name can only contain letters and spaces",
              },
            })}
            placeholder="Your full name"
          />
          {errors.name && <span className="red">{errors.name.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="text"
            id="email"
            name="email"
            {...register("email", {
              required: true,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
            placeholder="you@example.com"
          />
          {errors.email && <span className="red">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="subject">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            {...register("subject", { required: true })}
            placeholder="What is this regarding?"
          />
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            rows="5"
            {...register("message", { required: true })}
            placeholder="Write your message here..."
            required
          />
        </div>

        <button type="submit" className="submit-btn">
          Send Message <FaWhatsapp size={20} />
        </button>
      </form>
    </div>
  );
};

export default Contact;
