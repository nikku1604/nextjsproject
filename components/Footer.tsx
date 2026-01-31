import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-[#1f1f1f] text-white font-body">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* TOP GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-5">
          {/* LEFT */}
          <div>
            <Image
              src="/assets/footer-logo.png"
              alt="AIMA"
              width={160}
              height={40}
              className="h-10 mb-4"
            />
            <p className="text-sm text-gray-300 max-w-xs">
              A platform of young leaders to shape the management destiny of the country
            </p>

            <h3 className="mt-8 text-[28px] font-medium">Get In Touch</h3>

            <div className="mt-4 text-[16px] text-gray-300 space-y-3">
              <p className="font-normal text-white">Mansoor Hassan</p>
              <p>Assistant Director</p>

              <div className="flex items-center gap-2">
                <span>
                  <i className="fa-solid fa-phone-volume"></i>
                </span>
                <span>(+91) 9540060166</span>
              </div>

              <div className="flex items-center gap-2">
                <span>
                  <i className="fa-regular fa-envelope"></i>
                </span>
                <span>info@aima.in</span>
              </div>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xl font-medium mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>About</li>
              <li>Program & Events</li>
              <li>Membership</li>
              <li>Member Login</li>
              <li>Podcast</li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-xl font-medium mb-4">Newsletter</h3>
            <p className="text-sm text-gray-300 mb-4">
              Sign up for our newsletter to receive special offers.
            </p>

            <div className="flex items-center bg-white rounded-full overflow-hidden max-w-sm">
              <input
                type="email"
                placeholder="Enter Your Email"
                className="flex-1 px-4 py-2 text-sm text-black outline-none"
              />
              <button className="bg-[#0b4ea2] h-10 w-10 flex items-center justify-center rounded-full m-1">
                ➜
              </button>
            </div>

            <label className="flex items-center gap-2 mt-4 text-xs text-gray-400">
              <input type="checkbox" className="accent-white" />
              I agree with the terms & conditions
            </label>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="border-t border-gray-600 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-400">
          <p>© Copyrights 2025. All Rights Reserved.</p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-4 md:mt-0">
            <span className="bg-white text-black h-8 w-8 rounded-full flex items-center justify-center">
              <svg width="7" height="13" viewBox="0 0 7 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6.53811 7.03049L6.90071 4.76852H4.63242V3.30065C4.63242 2.68181 4.94928 2.07859 5.96525 2.07859H6.99656V0.152838C6.99656 0.152838 6.06061 0 5.16579 0C3.29762 0 2.07661 1.08331 2.07661 3.04452V4.76852H0V7.03049H2.07661V12.4987C2.49301 12.5612 2.91977 12.5938 3.35451 12.5938C3.78926 12.5938 4.21602 12.5612 4.63242 12.4987V7.03049H6.53811Z" fill="black"/>
              </svg>
            </span>
            <span className="bg-white text-black h-8 w-8 rounded-full flex items-center justify-center">
              <i className="fa-brands fa-instagram"></i>
            </span>
            <span className="bg-white text-black h-8 w-8 rounded-full flex items-center justify-center">
              <i className="fa-brands fa-tiktok"></i>
            </span>
            <span className="bg-white text-black h-8 w-8 rounded-full flex items-center justify-center">
              <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M7.60532 5.53L12.3626 0H11.2353L7.10453 4.80162L3.80529 0H0L4.9891 7.2609L0 13.06H1.1274L5.48961 7.98928L8.97385 13.06H12.7792L7.60532 5.53ZM6.06119 7.32487L5.5557 6.60185L1.53361 0.848687H3.26523L6.5111 5.49168L7.0166 6.21469L11.2359 12.2499H9.50427L6.06119 7.32487Z" fill="black"/>
              </svg>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
