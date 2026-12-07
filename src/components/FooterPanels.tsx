import FeatureCarousel from './FeatureCarousel';

const panelImage = 'https://polo-pecan-73837341.figma.site/_assets/v11/6736cbe6e26afa2cd7c04a91892a79f7640785b5.png';
const packImage = 'https://polo-pecan-73837341.figma.site/_assets/v11/30e8f38d1f993c357a3be2721557fc899d5640fc.png';

function FooterPanels() {
  return (
    <section className="footer-panels">
      <article className="assessment-panel" id="about">
        <div className="panel-copy">
          <h2>Начните свой путь к<br className="desktop-break" /> природному балансу</h2>
          <a href="#contacts">Персональная оценка</a>
        </div>
        <img src={panelImage} alt="Растительные капсулы" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
      </article>

      <FeatureCarousel />

      <article className="community-panel" id="contacts">
        <img src={packImage} alt="Упаковка TerraElix" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
        <div>
          <strong>+14 тыс.</strong>
          <p>Людей уже заботятся<br className="desktop-break" /> о своём самочувствии.</p>
        </div>
      </article>
    </section>
  );
}

export default FooterPanels;
