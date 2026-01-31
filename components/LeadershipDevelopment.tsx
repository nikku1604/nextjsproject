import Image from 'next/image';

export default function LeadershipDevelopment() {
  const programs = [
    {
      title: 'International MDPs',
      description: "The standard lorem ipsum passage has been a printer's friend for like stock photos today, it."
    },
    {
      title: 'Domestic MDPs',
      description: "The standard lorem ipsum passage has been a printer's friend for like stock photos today, it."
    },
    {
      title: 'Case Study Contests',
      description: "The standard lorem ipsum passage has been a printer's friend for like stock photos today, it."
    },
    {
      title: 'Experiential Learning',
      description: "The standard lorem ipsum passage has been a printer's friend for like stock photos today, it."
    }
  ];

  return (
    <section className="relative py-24">
      {/* Background */}
      <Image
        src="/assets/Leadership_Deve.jpg"
        alt="Leadership Development"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white">
        <p className="text-xs tracking-widest uppercase text-gold font-body mb-2">
          From Managers to Leader
        </p>

        <h2 className="font-heading text-3xl md:text-4xl mb-14">
          Managerial & <span className="text-gold">Leadership</span><br />
          Development
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <div key={index} className="bg-white rounded-xl p-6 text-left text-gray-800 text-center">
              <Image
                src="/assets/icon.svg"
                alt="Icon"
                width={32}
                height={32}
                className="w-8 h-8 mb-4 m-auto"
              />
              <h3 className="font-medium text-lg mb-2">{program.title}</h3>
              <p className="font-body text-sm text-gray-600">
                {program.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
