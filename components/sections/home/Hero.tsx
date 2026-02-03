import Button from '@/components/ui/Button';
import Image from 'next/image';

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" style={{ minHeight: 600 }}>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-navy-900/70 z-10" /> {/* Dark Overlay */}
        <Image
          src="/images/hero-bg.jpg"
          alt="Concert Crowd"
          fill
          priority
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
          EXPERIENCE THE PULSE OF <br />
          <span className="text-gold-400">UGANDA&apos;S BIGGEST EVENTS</span>
        </h1>
        
        <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Event Production Kampala | Nationwide Coverage
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Button href="/contact" variant="primary">GET A FREE QUOTE</Button>
          <Button href="/portfolio" variant="outline">VIEW OUR WORK</Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;