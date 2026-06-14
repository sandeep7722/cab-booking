import React from 'react';
import { Users, ChevronLeft, ChevronRight } from 'lucide-react';

const cars = [
  {
    id: 'toto-riksha',
    name: 'Toto / E-Riksha',
    seats: 3,
    image: 'https://images.unsplash.com/photo-1628624770721-5d2c063a64af?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 50%'
  },
  {
    id: 'e-riksha',
    name: 'E-Riksha',
    seats: 4,
    image: 'https://images.unsplash.com/photo-1628624770721-5d2c063a64af?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 50%'
  },
  {
    id: 'bike',
    name: 'Bike',
    seats: 2,
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 55%'
  },
  {
    id: 'thar',
    name: 'Thar',
    seats: 4,
    image: 'https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 50%'
  },
  {
    id: 'hatchback',
    name: 'Hatchback',
    seats: 4,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 55%'
  },
  {
    id: 'sedan',
    name: 'Sedan',
    seats: 4,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 60%'
  },
  {
    id: 'suv',
    name: 'SUV',
    seats: 6,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 70%'
  },
  {
    id: 'premium-sedan',
    name: 'Premium Sedan',
    seats: 4,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 55%'
  },
  {
    id: 'luxury-suv',
    name: 'Luxury SUV',
    seats: 6,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 50%'
  },
  {
    id: 'muv',
    name: 'MUV / Van',
    seats: 7,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 55%'
  },
  {
    id: 'mini',
    name: 'Mini / Electric',
    seats: 4,
    image: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 50%'
  },
  {
    id: 'luxury',
    name: 'Luxury Car',
    seats: 4,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80',
    bgPos: 'center 55%'
  }
];

export default function CarShowcase() {
  const scrollRef = React.useRef(null);

  function scroll(direction) {
    if (!scrollRef.current) return;
    const amount = 320;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth'
    });
  }

  return (
    <section className="showcase-section" id="cars">
      <div className="showcase-header">
        <p className="eyebrow">Our fleet</p>
        <h2>Choose the perfect cab for your trip</h2>
        <p className="showcase-subtitle">
          From compact hatchbacks to luxury sedans — browse our full range.
        </p>
      </div>

      <div className="showcase-scroll-wrap">
        <button
          className="showcase-scroll-btn left"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="showcase-scroll" ref={scrollRef}>
          {cars.map((car) => (
            <article className="showcase-card" key={car.id}>
              <div
                className="showcase-card-img"
                style={{
                  backgroundImage: `url(${car.image})`,
                  backgroundPosition: car.bgPos
                }}
              />
              <div className="showcase-card-body">
                <h3>{car.name}</h3>
                <div className="showcase-car-specs">
                  <span>
                    <Users size={16} />
                    {car.seats} seats
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <button
          className="showcase-scroll-btn right"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
  );
}
