'use client';

import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    contact: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-28">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-[14px] tracking-widest uppercase text-gold mb-2">
            Get in Touch
          </p>

          <h2 className="font-heading text-4xl mb-3">
            Contact Us
          </h2>

          <p className="text-[15px] text-gray-500 mb-10">
            The standard lorem ipsum passage has
          </p>

          {/* Address */}
          <div className="flex gap-4 mb-6">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.6654 8.33073C16.6654 12.4916 12.0495 16.8249 10.4995 18.1632C10.3551 18.2718 10.1794 18.3305 9.9987 18.3305C9.81803 18.3305 9.64226 18.2718 9.49786 18.1632C7.94786 16.8249 3.33203 12.4916 3.33203 8.33073C3.33203 6.56262 4.03441 4.86693 5.28465 3.61668C6.5349 2.36644 8.23059 1.66406 9.9987 1.66406C11.7668 1.66406 13.4625 2.36644 14.7127 3.61668C15.963 4.86693 16.6654 6.56262 16.6654 8.33073Z" stroke="#0D478B" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10 10.8359C11.3807 10.8359 12.5 9.71665 12.5 8.33594C12.5 6.95523 11.3807 5.83594 10 5.83594C8.61929 5.83594 7.5 6.95523 7.5 8.33594C7.5 9.71665 8.61929 10.8359 10 10.8359Z" stroke="#0D478B" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="text-[15px] text-gray-600 leading-relaxed">
              Management House, 14 Institutional Area, Lodhi Road, New Delhi – 110003
            </p>
          </div>

          {/* Phone */}
          <div className="flex gap-4 mb-8">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
              <svg width="19" height="19" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.4069 13.2669V15.7669C17.4079 15.999 17.3603 16.2287 17.2674 16.4414C17.1744 16.654 17.038 16.8449 16.867 17.0018C16.696 17.1587 16.4941 17.2781 16.2742 17.3525C16.0544 17.4269 15.8214 17.4545 15.5903 17.4336C13.026 17.1549 10.5628 16.2787 8.39859 14.8752C6.38512 13.5958 4.67804 11.8887 3.39859 9.87524C1.99024 7.70125 1.1138 5.22607 0.84026 2.65024C0.819435 2.4198 0.846822 2.18754 0.920677 1.96826C0.994532 1.74898 1.11324 1.54748 1.26923 1.37659C1.42523 1.2057 1.6151 1.06917 1.82675 0.975679C2.03841 0.882189 2.26721 0.833795 2.49859 0.833577H4.99859C5.40302 0.829597 5.79509 0.972809 6.10173 1.23652C6.40837 1.50023 6.60866 1.86645 6.66526 2.26691C6.77078 3.06697 6.96647 3.85252 7.24859 4.60858C7.36071 4.90685 7.38498 5.23101 7.31852 5.54264C7.25205 5.85428 7.09765 6.14034 6.87359 6.36691L5.81526 7.42524C7.00156 9.51153 8.72897 11.2389 10.8153 12.4252L11.8736 11.3669C12.1002 11.1429 12.3862 10.9885 12.6979 10.922C13.0095 10.8555 13.3337 10.8798 13.6319 10.9919C14.388 11.274 15.1735 11.4697 15.9736 11.5752C16.3784 11.6324 16.7481 11.8362 17.0124 12.1482C17.2766 12.4601 17.4171 12.8582 17.4069 13.2669Z" stroke="#0D478B" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="text-[15px] text-gray-600">
              011 – 24617354 | 011 – 24617354
            </p>
          </div>

          {/* Radio Buttons */}
          <div className="flex items-center gap-6 text-sm text-black">
            <label className="flex items-center gap-2">
              <input type="radio" name="office" className="accent-blue-700 h-5 w-5" />
              Head Office
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="office" className="accent-blue-900 h-5 w-5" />
              Nearest Local <br /> Management Association (LMA)
            </label>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-white rounded-xl shadow-lg px-11 py-5 border-2">
          <h3 className="font-medium mb-6 font-heading text-lg">Send us a Message</h3>

          <form onSubmit={handleSubmit} className="space-y-5 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={formData.firstName}
                onChange={handleChange}
                className="border rounded-md px-4 py-2 w-full"
              />
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={formData.lastName}
                onChange={handleChange}
                className="border rounded-md px-4 py-2 w-full"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="border rounded-md px-4 py-2 w-full"
              />
              <input
                type="text"
                name="contact"
                placeholder="Contact Number"
                value={formData.contact}
                onChange={handleChange}
                className="border rounded-md px-4 py-2 w-full"
              />
            </div>

            <textarea
              name="message"
              rows={3}
              placeholder="How can we help?"
              value={formData.message}
              onChange={handleChange}
              className="border rounded-md px-4 py-2 w-full"
            />

            <button
              type="submit"
              className="w-full bg-[#0D478B] text-white py-3 rounded-md text-sm"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
