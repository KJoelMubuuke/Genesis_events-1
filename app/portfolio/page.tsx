import SectionTitle from '@/components/ui/SectionTitle';
import Image from 'next/image';

// Dummy data
const portfolioItems = [
  { id: 1, title: "MTN Marathon", category: "Corporate", image: "/images/portfolio/p1.jpg" },
  { id: 2, title: "Royal Wedding", category: "Wedding", image: "/images/portfolio/p2.jpg" },
  { id: 3, title: "Nyege Nyege", category: "Festival", image: "/images/portfolio/p3.jpg" },
  { id: 4, title: "Bank Conference", category: "Corporate", image: "/images/portfolio/p4.jpg" },
];

export default function PortfolioPage() {
  return (
    <main className="pt-24 min-h-screen pb-20">
      <div className="container mx-auto px-4">
        <SectionTitle title="Our Portfolio" subtitle="A showcase of our finest work across Uganda." center />

        {/* Filter Buttons (Static for now) */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {['All', 'Weddings', 'Corporate', 'Concerts'].map((filter) => (
            <button key={filter} className="px-6 py-2 rounded-full border border-gray-200 hover:border-gold-400 hover:text-gold-400 transition">
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item) => (
            <div key={item.id} className="group relative overflow-hidden rounded-lg cursor-pointer">
              <div className="relative h-64 w-full">
                <Image src={item.image} alt={item.title} fill className="object-cover transform group-hover:scale-110 transition duration-500" />
              </div>
              <div className="absolute inset-0 bg-navy-900/80 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-gold-400">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}