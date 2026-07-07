'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const aboutText = sectionRef.current?.querySelectorAll('.about-text');
    if (aboutText) {
      aboutText.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              end: 'top 50%',
              scrub: 1,
            },
          }
        );
      });
    }
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 px-6 bg-primary-bg">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <div className="about-text">
          <h2 className="font-serif text-4xl md:text-5xl font-light mb-8">
            Amber Lounge
          </h2>
          <p className="font-serif text-xl md:text-2xl font-light leading-relaxed text-primary-gray">
            tạo ra những vật phẩm ánh sáng giúp không gian sống trở nên bình yên hơn.
          </p>
        </div>

        <div className="about-text space-y-8 mt-16">
          <p className="font-serif text-lg md:text-xl font-light">
            Chúng tôi tin rằng
          </p>
          <div className="space-y-4">
            <p className="font-serif text-4xl md:text-5xl font-light text-primary-gold">
              ánh sáng
            </p>
            <p className="font-serif text-2xl md:text-3xl font-light text-primary-gray">
              hương thơm
            </p>
            <p className="font-serif text-2xl md:text-3xl font-light text-primary-gold">
              và sự tĩnh lặng
            </p>
          </div>
          <p className="font-serif text-lg md:text-xl font-light">
            là những chất liệu tạo nên một cuộc sống đẹp.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
