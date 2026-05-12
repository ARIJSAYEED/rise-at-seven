import meta from "../../assets/Meta_Platforms-Logo.wine.png"
import amazon from "../../assets/Amazon_(company)-Logo.wine.png"


import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';

const companies = [
  { name: 'Meta', logo: meta },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  { name: 'Amazon', logo: amazon },
  // add more here
];

const SponsoredCompany = () => {
  return (
    <Swiper
      modules={[Autoplay, FreeMode]}
      loop={true}
      slidesPerView="6"
      spaceBetween={24}
      speed={6000}
      autoplay={{ delay: 0, disableOnInteraction: false }}
      freeMode={true}
      allowTouchMove={true}
    >
      {companies.map((c, i) => (
        <SwiperSlide key={i} style={{ width: 'auto' }}>
          <img
            src={c.logo}
            alt={c.name}
            className="h-20 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SponsoredCompany;