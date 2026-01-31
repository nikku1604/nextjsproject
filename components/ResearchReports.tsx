import Image from 'next/image';

export default function ResearchReports() {
  return (
    <section className="bg-[#0F4C8A] py-20">
      <div className="max-w-7xl mx-auto px-4 text-center text-white">
        <h2 className="font-heading text-3xl md:text-4xl mb-12">
          Research & Reports
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Active */}
          <div className="bg-white text-[#0F4C8A] rounded-xl p-6 flex flex-col items-center">
            <Image
              src="/assets/icon.svg"
              alt="Icon"
              width={32}
              height={32}
              className="w-8 h-8 mb-3"
            />
            <p className="font-body text-sm font-medium">Case Catalogue</p>
          </div>

          {/* Cards */}
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="border border-white/60 rounded-xl p-6 flex flex-col items-center hover:bg-white hover:text-[#0F4C8A] font-medium transition"
            >
              <Image
                src="/assets/icon.svg"
                alt="Icon"
                width={32}
                height={32}
                className="w-8 h-8 mb-3"
              />
              <p className="font-body text-sm">Case Catalogue</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
