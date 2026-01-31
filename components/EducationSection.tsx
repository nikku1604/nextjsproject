import Image from 'next/image';

export default function EducationSection() {
  const programs = [
    {
      image: '/assets/Academic_pro.jpg',
      title: 'Academic Programmes',
      description: "The standard lorem ipsum passage has been a printer's friend."
    },
    {
      image: '/assets/Event4.jpg',
      title: 'Trainings & Workshops',
      description: "The standard lorem ipsum passage has been a printer's friend."
    },
    {
      image: '/assets/certificate.jpg',
      title: 'Professional Certifications',
      description: "The standard lorem ipsum passage has been a printer's friend."
    },
    {
      image: '/assets/reasearch.jpg',
      title: 'Research & Reports',
      description: "The standard lorem ipsum passage has been a printer's friend."
    }
  ];

  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex justify-between">
          <div>
            <p className="text-xs text-orange-400 uppercase mb-2">
              Building Strong Foundations
            </p>
            <h2 className="text-3xl md:text-4xl font-heading mb-12">
              Education & <span className="text-gold">Capacity <br />Building</span>
            </h2>
          </div>
          <div>
            <button className="bg-[#0D478B] text-white rounded px-3 py-2 mt-3">View All</button>
          </div>
        </div>

        {/* Layout */}
        <div className="grid gap-8 grid-cols-1 lg:grid-cols-4">
          {/* Cards */}
          <div className="lg:col-span-3 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {programs.slice(0, 3).map((program, index) => (
              <div key={index} className="border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
                <Image
                  src={program.image}
                  alt={program.title}
                  width={400}
                  height={265}
                  className="w-full h-[265px] object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl mb-2">{program.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {program.description}
                  </p>
                  <a href="#" className="text-sm flex items-center gap-2">
                    Learn More →
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* All Programs Box */}
          <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
            <Image
              src={programs[3].image}
              alt={programs[3].title}
              width={400}
              height={265}
              className="w-full h-[265px] object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl mb-2">{programs[3].title}</h3>
              <p className="text-sm text-gray-500 mb-4">
                {programs[3].description}
              </p>
              <a href="#" className="text-sm flex items-center gap-2">
                Learn More →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
