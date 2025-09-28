import React, { useState } from "react";
import { Mail, Linkedin, Github, ChevronRight, Send } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { personalInfo } from "../../data/personalData.jsx";
import SectionTitle from "../common/SectionTitle";

const Contact = () => {
  const { themeClasses } = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Gmail compose link with prefilled subject & body
    const gmailURL = `https://mail.google.com/mail/?view=cm&fs=1&to=${
      personalInfo.email
    }&su=${encodeURIComponent(
      formData.subject || "Portfolio Contact"
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.open(gmailURL, "_blank");
  };

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Let's Connect"
          subtitle="Interested in working together or just want to say hello? Feel free to reach out."
          gradient="from-emerald-400 to-cyan-400"
        />

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Email */}
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${personalInfo.email}&su=Hello%20Mohamed`}
            target="_blank"
            rel="noopener noreferrer"
            className={`group text-center p-8 rounded-2xl ${themeClasses.cardBg} ${themeClasses.border} ${themeClasses.hover} transition-all duration-300 hover:scale-105 shadow-md hover:shadow-xl`}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white group-hover:rotate-6 transition-transform duration-300 shadow-lg">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className={`font-bold text-xl mb-3 ${themeClasses.textHeading}`}>
              Email
            </h3>
            <p className="text-purple-400 font-medium">Send me a message</p>
          </a>

          {/* LinkedIn */}
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`group text-center p-8 rounded-2xl ${themeClasses.cardBg} ${themeClasses.border} ${themeClasses.hover} transition-all duration-300 hover:scale-105 shadow-md hover:shadow-xl`}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white group-hover:rotate-6 transition-transform duration-300 shadow-lg">
              <Linkedin className="w-8 h-8" />
            </div>
            <h3 className={`font-bold text-xl mb-3 ${themeClasses.textHeading}`}>
              LinkedIn
            </h3>
            <p className="text-purple-400 font-medium">mohamed-ghazouan</p>
          </a>

          {/* GitHub */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`group text-center p-8 rounded-2xl ${themeClasses.cardBg} ${themeClasses.border} ${themeClasses.hover} transition-all duration-300 hover:scale-105 shadow-md hover:shadow-xl`}
          >
            <div className="w-16 h-16 bg-gradient-to-r from-gray-600 to-gray-800 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white group-hover:rotate-6 transition-transform duration-300 shadow-lg">
              <Github className="w-8 h-8" />
            </div>
            <h3 className={`font-bold text-xl mb-3 ${themeClasses.textHeading}`}>
              GitHub
            </h3>
            <p className="text-purple-400 font-medium">medghazouan</p>
          </a>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className={`${themeClasses.cardBg} rounded-2xl p-8 border ${themeClasses.border} shadow-lg space-y-4`}
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className={`w-full p-3 rounded-lg ${themeClasses.cardBg} ${themeClasses.border} ${themeClasses.text} focus:ring-2 focus:ring-purple-500 outline-none`}
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className={`w-full p-3 rounded-lg ${themeClasses.cardBg} ${themeClasses.border} ${themeClasses.text} focus:ring-2 focus:ring-purple-500 outline-none`}
            />
          </div>
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleInputChange}
            className={`w-full p-3 rounded-lg ${themeClasses.cardBg} ${themeClasses.border} ${themeClasses.text} focus:ring-2 focus:ring-purple-500 outline-none`}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleInputChange}
            required
            className={`w-full p-3 rounded-lg ${themeClasses.cardBg} ${themeClasses.border} ${themeClasses.text} focus:ring-2 focus:ring-purple-500 outline-none resize-none`}
          ></textarea>
          <button
            type="submit"
            className="w-full px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-[1.01] hover:shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2"
          >
            <Send className="w-5 h-5" />
            Send via Gmail
            <ChevronRight className="w-5 h-5" />
          </button>
          <p
            className={`text-sm text-center mt-2 ${themeClasses.textSecondary}`}
          >
            This will open Gmail with your message ready to send.
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
