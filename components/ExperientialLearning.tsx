import Image from 'next/image';

export default function ExperientialLearning() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* TOP ROW */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* LEFT: Heading */}
          <h2 className="font-heading text-3xl leading-snug">
            Experiential <span className="text-gold">Learning</span>
          </h2>

          {/* RIGHT: Paragraph */}
          <p className="font-body text-sm text-gray-500 leading-relaxed">
            <span className="font-medium text-black">
              Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              Lorem Ipsum has been the industry's ever since the 1500s,
            </span>{' '}
            when an unknown printer took a galley of type and scrambled it to make a type specimen book.
            when an unknown printer took a galley of type scrambled to make a type specimen book
          </p>
        </div>

        {/* BOTTOM ROW */}
        <div className="grid md:grid-cols-2 gap-10 items-center mt-10">
          {/* LEFT: Images */}
          <div className="flex items-center gap-4">
            <Image
              src="/assets/learn1.jpg"
              alt="Learning 1"
              width={192}
              height={80}
              className="w-48 h-20 rounded-full object-cover"
            />
            <Image
              src="/assets/leaen2.jpg"
              alt="Learning 2"
              width={192}
              height={80}
              className="w-48 h-20 rounded-full object-cover"
            />
            <Image
              src="/assets/learn3.jpg"
              alt="Learning 3"
              width={80}
              height={80}
              className="w-20 h-20 rounded-full object-cover"
            />
          </div>

          {/* RIGHT: Stats */}
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <h3 className="text-2xl">6,000+</h3>
              <p className="text-xs text-gray-500 mt-1">
                Corporate<br />Members
              </p>
            </div>

            <div>
              <h3 className="text-2xl">38,000+</h3>
              <p className="text-xs text-gray-500 mt-1">
                Members Across<br />India
              </p>
            </div>

            <div>
              <h3 className="text-2xl">68+</h3>
              <p className="text-xs text-gray-500 mt-1">
                Local Management<br />Associations
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
