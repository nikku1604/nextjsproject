import Image from 'next/image';

export default function UpcomingEvents() {
  const events = [
    {
      date: '05–16, 2025',
      title: '52nd National Management Convention',
      location: 'Hotel Taj Palace, New Delhi'
    },
    {
      date: '05–16, 2025',
      title: '52nd National Management Convention',
      location: 'Hotel Taj Palace, New Delhi'
    },
    {
      date: '05–16, 2025',
      title: '52nd National Management Convention',
      location: 'Hotel Taj Palace, New Delhi'
    },
    {
      date: '05–16, 2025',
      title: '52nd National Management Convention',
      location: 'Hotel Taj Palace, New Delhi'
    }
  ];

  return (
    <section className="relative py-16 px-4">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/assets/upcoming_event.jpg"
          alt="Upcoming Events"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto text-center text-white">
        {/* Heading */}
        <h2 className="text-2xl md:text-3xl font-heading mb-12">
          Upcoming <span className="text-gold">Events</span>
        </h2>

        {/* Cards */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event, index) => (
            <div key={index} className="border border-white rounded-2xl p-6 bg-white/5 text-left">
              {/* Date */}
              <span className="inline-block px-3 py-1 mb-4 text-xs border border-white/40 rounded-full backdrop-blur-sm">
                {event.date}
              </span>

              {/* Title */}
              <h3 className="text-sm font-medium mb-4 leading-snug">
                {event.title}
              </h3>

              {/* Location */}
              <div className="flex items-center gap-2 text-xs text-white/80">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-4 h-4 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 11c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 21s8-4.5 8-10a8 8 0 10-16 0c0 5.5 8 10 8 10z"
                  />
                </svg>
                <span className="text-white">{event.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
