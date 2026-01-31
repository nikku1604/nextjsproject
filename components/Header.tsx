'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 border-b border-black/5">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* LEFT : Logo */}
          <div className="flex items-center gap-3">
            <Image
              src="/assets/AIMA-logo.png"
              alt="AIMA Logo"
              width={200}
              height={60}
              className="h-full sm:h-12 md:h-[60px] w-auto object-contain"
            />
          </div>

          {/* CENTER : Menu */}
          <nav className="hidden lg:flex text-sm max-w-3xl font-medium text-gray-800 text-center">
            <a href="#" className="hover:text-blue-700">About AIMA</a>
            <a href="#" className="hover:text-blue-700">Events & Conferences</a>
            <a href="#" className="hover:text-blue-700">Management Education</a>
            <a href="#" className="hover:text-blue-700">Testing & Assessment</a>
            <a href="#" className="hover:text-blue-700">Training & Workshop</a>
            <a href="#" className="hover:text-blue-700">Membership & Network</a>
            <a href="#" className="hover:text-blue-700">Knowledge Hub</a>
          </nav>

          {/* RIGHT : Icons */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <button className="p-2 rounded-md hover:bg-gray-100">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 21L17 17M19 11C19 13.1217 18.1571 15.1566 16.6569 16.6569C15.1566 18.1571 13.1217 19 11 19C8.87827 19 6.84344 18.1571 5.34315 16.6569C3.84285 15.1566 3 13.1217 3 11C3 8.87827 3.84285 6.84344 5.34315 5.34315C6.84344 3.84285 8.87827 3 11 3C13.1217 3 15.1566 3.84285 16.6569 5.34315C18.1571 6.84344 19 8.87827 19 11Z" stroke="black" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {/* Login */}
            <button className="hidden md:flex flex-col items-center justify-center bg-[#0D478B] text-white px-3 py-2 rounded-md leading-tight hover:bg-blue-600 transition h-[50px] w-[48px]">
              <span className="text-lg leading-none">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3.5 7C3.5 5.67392 4.02678 4.40215 4.96447 3.46447C5.90215 2.52678 7.17392 2 8.5 2C9.82608 2 11.0979 2.52678 12.0355 3.46447C12.9732 4.40215 13.5 5.67392 13.5 7C13.5 8.32608 12.9732 9.59785 12.0355 10.5355C11.0979 11.4732 9.82608 12 8.5 12C7.17392 12 5.90215 11.4732 4.96447 10.5355C4.02678 9.59785 3.5 8.32608 3.5 7ZM5 14C3.67392 14 2.40215 14.5268 1.46447 15.4645C0.526784 16.4021 0 17.6739 0 19L0 21H17V19C17 17.6739 16.4732 16.4021 15.5355 15.4645C14.5979 14.5268 13.3261 14 12 14H5ZM24 21H19V19C19 17.041 18.196 15.27 16.9 14H19C19.6566 14 20.3068 14.1293 20.9134 14.3806C21.52 14.6319 22.0712 15.0002 22.5355 15.4645C22.9998 15.9288 23.3681 16.48 23.6194 17.0866C23.8707 17.6932 24 18.3434 24 19V21ZM15.5 12C14.8896 12.0003 14.2843 11.8888 13.714 11.671C14.8666 10.3885 15.5029 8.72432 15.5 7C15.5027 5.27555 14.866 3.61133 13.713 2.329C14.398 2.0674 15.1322 1.95968 15.8636 2.01347C16.5949 2.06727 17.3054 2.28127 17.9448 2.6403C18.5842 2.99933 19.1368 3.49461 19.5634 4.09102C19.99 4.68744 20.2803 5.3704 20.4135 6.09148C20.5468 6.81257 20.5198 7.55414 20.3344 8.26364C20.1491 8.97313 19.81 9.63317 19.3411 10.197C18.8723 10.7608 18.2851 11.2146 17.6213 11.5262C16.9575 11.8378 16.2333 11.9995 15.5 12Z" fill="#F6F8FB"/>
                </svg>
              </span>
              <span className="mt-0.5 text-[6px]">FOR MEMBERS</span>
            </button>

            {/* Resources */}
            <button className="hidden md:flex flex-col items-center justify-center bg-[#0D478B] text-white px-3 py-2 rounded-md leading-tight hover:bg-blue-600 transition h-[50px] w-[48px]">
              <span className="text-lg leading-none">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21.2372 5.28845L12.2372 2.28845C12.0832 2.23712 11.9168 2.23712 11.7628 2.28845L2.76281 5.28845C2.61347 5.33823 2.48358 5.43374 2.39155 5.56145C2.29951 5.68916 2.24999 5.84259 2.25 6.00001V13.5C2.25 13.6989 2.32902 13.8897 2.46967 14.0303C2.61032 14.171 2.80109 14.25 3 14.25C3.19891 14.25 3.38968 14.171 3.53033 14.0303C3.67098 13.8897 3.75 13.6989 3.75 13.5V7.04064L6.89906 8.0897C6.0624 9.44139 5.79634 11.0699 6.15931 12.6175C6.52229 14.1652 7.48462 15.5056 8.835 16.3444C7.1475 17.0063 5.68875 18.2034 4.62187 19.8403C4.56639 19.9228 4.52785 20.0155 4.50849 20.113C4.48914 20.2104 4.48936 20.3108 4.50913 20.4082C4.52891 20.5056 4.56785 20.5981 4.62369 20.6804C4.67953 20.7626 4.75116 20.8329 4.83441 20.8872C4.91766 20.9415 5.01087 20.9787 5.10863 20.9967C5.20639 21.0146 5.30674 21.013 5.40386 20.9918C5.50097 20.9706 5.59291 20.9304 5.67433 20.8734C5.75575 20.8163 5.82502 20.7437 5.87813 20.6597C7.29094 18.4922 9.52219 17.25 12 17.25C14.4778 17.25 16.7091 18.4922 18.1219 20.6597C18.2319 20.8232 18.4018 20.9368 18.5949 20.976C18.788 21.0152 18.9888 20.9769 19.1539 20.8692C19.3189 20.7616 19.435 20.5933 19.4769 20.4007C19.5189 20.2082 19.4834 20.0069 19.3781 19.8403C18.3112 18.2034 16.8469 17.0063 15.165 16.3444C16.5141 15.5056 17.4755 14.1661 17.8384 12.6196C18.2013 11.073 17.9361 9.44568 17.1009 8.09438L21.2372 6.71626C21.3866 6.6665 21.5165 6.57101 21.6086 6.44329C21.7006 6.31558 21.7502 6.16214 21.7502 6.0047C21.7502 5.84726 21.7006 5.69381 21.6086 5.5661C21.5165 5.43839 21.3866 5.34289 21.2372 5.29313V5.28845ZM16.5 11.25C16.5002 11.9614 16.3317 12.6628 16.0084 13.2965C15.6851 13.9302 15.2161 14.4782 14.6399 14.8956C14.0638 15.3129 13.3969 15.5877 12.694 15.6975C11.9911 15.8072 11.2722 15.7487 10.5962 15.5267C9.92031 15.3048 9.30663 14.9258 8.80555 14.4208C8.30448 13.9157 7.93028 13.2991 7.71367 12.6214C7.49705 11.9438 7.44419 11.2244 7.55942 10.5224C7.67465 9.82038 7.95469 9.15567 8.37656 8.58282L11.7628 9.70782C11.9168 9.75915 12.0832 9.75915 12.2372 9.70782L15.6234 8.58282C16.1932 9.35535 16.5004 10.2901 16.5 11.25Z" fill="#F5F7FA"/>
                </svg>
              </span>
              <span className="mt-0.5 text-[6px]">FOR STUDENTS</span>
            </button>

            {/* Hamburger */}
            <button onClick={toggleMenu} className="p-2 rounded-md border hover:bg-gray-100">
              ☰
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div 
        className={`fixed top-[70px] left-0 w-full bg-white/95 backdrop-blur-md border-t border-black/10 z-40 ${mobileMenuOpen ? 'block' : 'hidden'}`}
      >
        <nav className="flex flex-col px-6 py-4 gap-4 text-sm font-medium text-gray-800">
          <a href="#" className="hover:text-blue-700">About AIMA</a>
          <a href="#" className="hover:text-blue-700">Events & Conferences</a>
          <a href="#" className="hover:text-blue-700">Management Education</a>
          <a href="#" className="hover:text-blue-700">Testing & Assessment</a>
          <a href="#" className="hover:text-blue-700">Training & Workshop</a>
          <a href="#" className="hover:text-blue-700">Membership & Network</a>
          <a href="#" className="hover:text-blue-700">Knowledge Hub</a>
        </nav>
      </div>
    </>
  );
}
