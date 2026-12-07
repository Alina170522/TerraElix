import FooterPanels from '@/components/FooterPanels';
import Hero from '@/components/Hero';
import Navbar from '@/components/Navbar';
import ProductCatalog from '@/components/ProductCatalog';

function App() {
  return (
    <div className="page-shell">
      <Navbar />
      <main>
        <Hero />
        <ProductCatalog />
        <FooterPanels />
      </main>
    </div>
  );
}

export default App;
