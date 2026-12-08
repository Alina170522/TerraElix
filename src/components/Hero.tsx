import { ArrowUpRight } from 'lucide-react';

const heroBackground = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260624_110248_b62f758d-f68c-4045-a7b4-91771d6d0a0f.png&w=1280&q=85';
const blueProductImage = `${import.meta.env.BASE_URL}products/herbix-blue.webp`;
const pinkProductImage = `${import.meta.env.BASE_URL}products/herbix-pink.webp`;

function Hero() {
  return (
    <section id="top" className="hero" style={{ backgroundImage: `url("${heroBackground}")` }}>
      <div className="hero-content">
        <h1 className="hero-title" aria-label="Сила природы в каждой капсуле">
          <span className="hero-line hero-line--bright"><span className="word word--one">Сила</span> <span className="word word--two">природы</span></span>
          <span className="hero-line hero-line--muted"><span className="word word--three">в каждой</span></span>
          <span className="hero-line hero-line--bright"><span className="word word--four">капсуле</span></span>
        </h1>

        <div className="hero-cta-row">
          <a className="primary-button" href="#products">
            <span>Выбрать продукт</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
          <p className="hero-description">Растительные добавки для ежедневного баланса и чистой энергии.</p>
        </div>
      </div>
      <div className="hero-products" role="group" aria-label="Две банки TerraElix с капсулами">
        <img className="hero-product hero-product--blue" src={blueProductImage} alt="Банка TerraElix с голубыми капсулами" />
        <img className="hero-product hero-product--pink" src={pinkProductImage} alt="Банка TerraElix с розовыми капсулами" />
      </div>
    </section>
  );
}

export default Hero;
