import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative h-screen pt-24 mt-[80px]">
      {/* Background Image */}
      <Image
        src="/assets/hero-bg.png"
        alt="AIMA Hero"
        fill
        className="object-cover md:h-[600px]"
        priority
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#0D478B3D] h-full md:h-[600px]"></div>

      {/* Hero Content */}
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <div className="max-w-4xl text-white">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2 border border-white/40 rounded-full text-sm mb-6 bg-[#FFFAEB33]">
            <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
            Established 1957 • India's Premier Management Body
          </div>

          {/* Heading */}
          <h1 className="font-heading text-4xl md:text-6xl leading-tight">
            All India Management
            <span className="block text-gold">Association</span>
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-lg font-medium">
            The National Apex Body of Management in India
          </p>

          {/* Description */}
          <p className="mt-4 text-sm md:text-base text-white/80 max-w-3xl mx-auto">
            The All India Management Association (AIMA) is the apex body of the
            management profession in India. It works closely with industry,
            government, academia, and students to advance management practices and
            leadership excellence.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <button className="bg-navy px-6 py-3 rounded-md font-medium">
              PGDM
            </button>
            <button className="border border-white px-6 py-3 rounded-md">
              MAT
            </button>
            <button className="border border-white px-6 py-3 rounded-md">
              Executive Education
            </button>
            <button className="border border-white px-6 py-3 rounded-md">
              Research & Publications
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Right Floating Search Icon */}
      <div className="absolute bottom-8 right-8 z-20">
        <button className="w-12 h-12 rounded-full bg-white text-navy flex items-center justify-center shadow-xl hover:bg-gold hover:text-black transition">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-4.35-4.35M10 18a8 8 0 100-16 8 8 0 000 16z"
            />
          </svg>
        </button>
      </div>
    </section>
  );
}
