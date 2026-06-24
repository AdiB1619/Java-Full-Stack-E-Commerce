import React from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const banners = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=2070&auto=format&fit=crop',
    title: 'Huge Electronics Sale',
    subtitle: 'Up to 40% off on premium devices'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop',
    title: 'Fashion Extravaganza',
    subtitle: 'Discover the latest trends'
  }
];

const HeroBanner = () => {
  const [current, setCurrent] = React.useState(0);

  const next = () => setCurrent((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  const prev = () => setCurrent((prev) => (prev === 0 ? banners.length - 1 : prev - 1));

  React.useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden bg-gray-100 group">
      {banners.map((banner, index) => (
        <div 
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === current ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
          <img src={banner.image} alt={banner.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 md:p-16 max-w-7xl mx-auto w-full">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">{banner.title}</h2>
            <p className="text-xl text-gray-200">{banner.subtitle}</p>
          </div>
        </div>
      ))}
      
      <button onClick={prev} className="absolute top-1/2 left-4 -translate-y-1/2 z-20 bg-white/50 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronLeft className="w-6 h-6 text-black" />
      </button>
      <button onClick={next} className="absolute top-1/2 right-4 -translate-y-1/2 z-20 bg-white/50 hover:bg-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight className="w-6 h-6 text-black" />
      </button>
      
      {/* Fade at bottom to blend with content */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-amazon-bg to-transparent z-10 pointer-events-none"></div>
    </div>
  );
};

export default HeroBanner;
