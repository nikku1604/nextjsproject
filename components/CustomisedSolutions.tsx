import Image from 'next/image';

export default function CustomisedSolutions() {
  const solutions = [
    {
      image: '/assets/solu1.jpg',
      title: 'Testing & Assessment',
      description: "The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today."
    },
    {
      image: '/assets/solu2.jpg',
      title: 'In Company Training',
      description: "The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today."
    },
    {
      image: '/assets/solu3.jpg',
      title: 'Consultancy Projects',
      description: "The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today."
    },
    {
      image: '/assets/solu4.jpg',
      title: 'Business Simulation / BizLab',
      description: "The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today."
    }
  ];

  return (
    <section className="relative min-h-[600px] px-4">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/assets/solu_bg.jpg"
          alt="Solutions Background"
          fill
          className="object-cover h-[450px]"
        />
        <div className="absolute inset-0 bg-black/80 h-[450px] backdrop-blur-md"></div>
      </div>

      {/* Content Wrapper */}
      <div className="relative max-w-7xl mx-auto h-full flex flex-col">
        {/* Heading (TOP) */}
        <div className="text-center pt-20 pb-10 text-white">
          <p className="text-[10px] tracking-widest uppercase text-gold mb-2">
            Smart Approaches for Unique Challenges
          </p>

          <h2 className="font-heading text-3xl md:text-4xl">
            Customised <span className="text-gold">Solutions</span>
          </h2>
        </div>

        {/* Cards (BOTTOM aligned) */}
        <div className="md:mt-[50px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutions.map((solution, index) => (
              <div key={index} className="bg-white text-black shadow-md text-left md:h-[420px]">
                <Image
                  src={solution.image}
                  alt={solution.title}
                  width={400}
                  height={192}
                  className="w-full h-48 object-cover"
                />

                <div className="p-5">
                  <h3 className="font-medium mb-2">{solution.title}</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    {solution.description}
                  </p>

                  <a href="#" className="inline-flex items-center gap-2 text-sm">
                    Learn More
                    <span className="border w-7 h-7 flex items-center justify-center">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
