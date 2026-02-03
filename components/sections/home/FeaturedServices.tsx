import Link from 'next/link';
import Image from 'next/image';

const services = [
    {
    title: "Corporate Events",
    description: "Elegant solutions for galas, product launches, and conferences.",
    image: "/images/corporate.jpg",
  },
  {
    title: "Weddings & Socials",
    description: "Unforgettable moments crafted with precision and style.",
    image: "/images/wedding.jpg",
  },
  {
    title: "Festivals & Concerts",
    description: "High-energy production for large scale entertainment.",
    image: "/images/concert.jpg",
  }
];

const FeaturedServices = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">FEATURED SERVICES</h2>
          <div className="w-24 h-1 bg-gold-400 mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="h-64 overflow-hidden relative">
                <div className="absolute inset-0 bg-navy-900/20 group-hover:bg-transparent transition-colors z-10" />
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-xl font-bold text-navy-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                <Link href="/services" className="text-gold-400 font-semibold hover:text-navy-900 transition-colors flex items-center gap-2">
                  Learn More 
                  <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedServices;