import { useEffect, useState } from 'react';
import { Droplets, FlaskConical, Leaf, Sun } from 'lucide-react';

type Feature = {
  label: string;
  icon: typeof FlaskConical;
  color: string;
};

const features: Feature[] = [
  { label: 'Новая улучшенная формула для ежедневной заботы о себе', icon: FlaskConical, color: 'feature-icon--black' },
  { label: 'Чистые органические ингредиенты', icon: Leaf, color: 'feature-icon--green' },
  { label: 'Высокая биодоступность и эффективное усвоение', icon: Droplets, color: 'feature-icon--blue' },
  { label: 'Энергия и жизненный тонус каждый день', icon: Sun, color: 'feature-icon--amber' },
];

function FeatureCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % features.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="feature-panel" id="promotions" aria-label="Преимущества TerraElix">
      <div className="feature-stage">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div className={`feature-card ${activeIndex === index ? 'feature-card--active' : ''}`} key={feature.label} aria-hidden={activeIndex !== index}>
              <div className={`feature-icon ${feature.color}`}><Icon /></div>
              <p>{feature.label}</p>
            </div>
          );
        })}
      </div>
      <div className="carousel-dots" role="group" aria-label="Переключить преимущества">
        {features.map((feature, index) => (
          <button
            key={feature.label}
            type="button"
            aria-pressed={activeIndex === index}
            aria-label={`Показать преимущество ${index + 1}`}
            className={activeIndex === index ? 'carousel-dot carousel-dot--active' : 'carousel-dot'}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </section>
  );
}

export default FeatureCarousel;
