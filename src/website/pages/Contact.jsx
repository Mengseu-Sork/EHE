import { useState } from "react";
import bg from "../../assets/images/contact.jpg";

const ACCENT = "#1a7a5e";
const ACCENT_SOFT = "#d4f0e6";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const CONTACT_INFO = [
  {
    label: "Our Office",
    value: (
      <>
        Kampong village, Sangkat Kampong Rotes,
        <br />
        Krong Stung Sen, Kampong Thom Province, Cambodia
      </>
    ),
    iconPaths: [
      "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
      "M15 11a3 3 0 11-6 0 3 3 0 016 0z",
    ],
  },
  {
    label: "Phone",
    value: "+855 12 673 634",
    iconPaths: [
      "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
    ],
  },
  {
    label: "Email",
    value: "eheo.kgthom@gmail.com",
    valueClassName: "break-all",
    iconPaths: [
      "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    ],
  },
  {
    label: "Office Hours",
    value: "Monday – Friday: 8:00 AM – 5:00 PM",
    iconPaths: ["M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"],
  },
];

const inputClass =
  "w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent";

function ContactIcon({ paths }) {
  return (
    <svg
      className="w-4 h-4 sm:w-5 sm:h-5"
      style={{ color: ACCENT }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      {paths.map((d) => (
        <path key={d} strokeLinecap="round" strokeLinejoin="round" d={d} />
      ))}
    </svg>
  );
}

function InfoRow({ label, value, valueClassName, iconPaths }) {
  return (
    <div className="flex items-start gap-4 mb-6 sm:mb-8">
      <div
        className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex-shrink-0"
        style={{ backgroundColor: ACCENT_SOFT }}
      >
        <ContactIcon paths={iconPaths} />
      </div>
      <div>
        <p className="font-semibold text-gray-900 mb-1 text-sm sm:text-base">
          {label}
        </p>
        <p className={`text-gray-500 text-sm leading-relaxed ${valueClassName || ""}`}>
          {value}
        </p>
      </div>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    alert("Message sent! We'll get back to you soon.");
    setForm(initialForm);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] flex items-center overflow-hidden">
        <img
          src={bg}
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 md:px-10 w-full">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Contact Us
          </h1>
          <p className="mt-3 md:mt-4 max-w-2xl text-base sm:text-lg text-emerald-50">
            We&apos;d love to hear from you. Whether you have questions, want
            to get involved, or need more information, our team is here to
            help.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
            {/* Left: Get in Touch */}
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">
                Get in Touch
              </h2>

              {CONTACT_INFO.map(({ label, value, valueClassName, iconPaths }) => (
                <InfoRow
                  key={label}
                  label={label}
                  value={value}
                  valueClassName={valueClassName}
                  iconPaths={iconPaths}
                />
              ))}
            </div>

            {/* Right: Send Us a Message */}
            <div className="bg-gray-50 rounded-2xl p-5 sm:p-6 md:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-5 sm:mb-6">
                Send Us a Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                <Field label="First Name" required>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className={inputClass}
                  />
                </Field>
                <Field label="Last Name" required>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className={inputClass}
                  />
                </Field>
              </div>

              <div className="mb-4">
                <Field label="Email" required>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john.doe@example.com"
                    className={inputClass}
                  />
                </Field>
              </div>

              <div className="mb-4">
                <Field label="Phone Number">
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+855 00 000 000"
                    className={inputClass}
                  />
                </Field>
              </div>

              <div className="mb-4">
                <Field label="Subject" required>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                    className={inputClass}
                  />
                </Field>
              </div>

              <div className="mb-6">
                <Field label="Message" required>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={5}
                    className={`${inputClass} resize-none`}
                  />
                </Field>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full py-3 rounded-lg text-white font-semibold text-sm transition-opacity hover:opacity-90 active:opacity-80 flex items-center justify-center gap-2"
                style={{ backgroundColor: ACCENT }}
              >
                Send Message
                <svg
                  className="w-4 h-4 rotate-45"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Map */}
          <div className="mt-10 md:mt-12 rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
            <iframe
              title="Office Location - Kampong Village, Krong Stung Sen"
              src="https://maps.google.com/maps?q=12.6539179,104.9260117(Kampong+Village,+Sangkat+Kampong+Rotes,+Krong+Stung+Sen,+Kampong+Thom+Province,+Cambodia)&z=15&output=embed"
              width="100%"
              height="300"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </div>
  );
}