import Image from 'next/image';

export default function EventsSection() {
  const events = [
    {
      image: '/assets/Event1.png',
      title: 'Flagship',
      description: "The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today,"
    },
    {
      image: '/assets/Event2.png',
      title: 'International',
      description: "The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today,"
    },
    {
      image: '/assets/Event3.png',
      title: 'National',
      description: "The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today,"
    },
    {
      image: '/assets/Event4.jpg',
      title: 'Event Calendar',
      description: "The standard lorem ipsum passage has been a printer's friend for centuries. Like stock photos today,"
    }
  ];

  return (
    <section className="bg-white py-16 px-4 md:mt-11">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex justify-between">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-widest text-orange-500 font-medium">
              Bringing People Together
            </p>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold mt-2">
              Explore our <span className="text-gold">Events</span>
            </h2>
          </div>
          <div>
            <button className="bg-[#0D478B] text-white rounded px-3 py-2">View All</button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event, index) => (
            <div key={index} className="border rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition">
              <Image
                src={event.image}
                alt={event.title}
                width={400}
                height={300}
                className="h-48 w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl mb-2">{event.title}</h3>
                <p className="text-sm text-gray-500 mb-4">
                  {event.description}
                </p>
                <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-navy hover:gap-3 transition-all">
                  Learn More
                  <span className="border rounded-full w-7 h-7 flex items-center justify-center">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
