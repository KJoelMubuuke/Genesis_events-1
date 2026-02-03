import Button from '@/components/ui/Button';
import Image from 'next/image';

interface ServiceCardProps {
  title: string;
  price: string;
  features: string[];
  image: string;
  reversed?: boolean;
}

const ServiceCard = ({ title, price, features, image, reversed = false }: ServiceCardProps) => {
  return (
    <div className={`flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-12 items-center mb-24`}>
      {/* Image Side */}
      <div className="w-full md:w-1/2">
        <div className="relative rounded-xl overflow-hidden shadow-2xl" style={{ height: 400 }}>
          <Image src={image} alt={title} fill className="object-cover" />
          <div className="absolute inset-0 bg-navy-900/10" />
        </div>
      </div>

      {/* Content Side */}
      <div className="w-full md:w-1/2">
        <h3 className="text-3xl font-bold text-navy-900 mb-4">{title}</h3>
        <p className="text-gray-600 mb-6 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-100 mb-8">
          <h4 className="font-bold text-navy-900 mb-4">Includes:</h4>
          <ul className="space-y-2 mb-6">
            {features.map((feature, idx) => (
              <li key={idx} className="flex items-center gap-2 text-gray-700">
                <span className="text-gold-400">✓</span> {feature}
              </li>
            ))}
          </ul>
          <p className="text-2xl font-bold text-gold-400 mb-2">{price}</p>
        </div>

        <Button variant="primary" href="/contact">Request This Service</Button>
      </div>
    </div>
  );
};

export default ServiceCard;