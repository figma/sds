import { Footer, Header } from "compositions";
import { AllProviders } from "data";
import { Demo } from "./examples/Demo";
import { FAQs } from "./examples/FAQs";
import { HomePage } from "./examples/HomePage";
import { usePath } from "./examples/navigation";
import { PanelSections } from "./examples/PanelSections";
import { PricingGrid } from "./examples/PricingGrid";
import { ProductDetailPage } from "./examples/ProductDetailPage";
import { ProductDetails } from "./examples/ProductDetails";
import { ProductGrid } from "./examples/ProductGrid";
import { Shop } from "./examples/Shop";
import { WelcomeHero } from "./examples/WelcomeHero";

function DemoPage() {
  return (
    <>
      <Header />
      <Demo />
      <WelcomeHero />
      <PanelSections />
      <PricingGrid />
      <FAQs />
      <ProductDetails />
      <ProductGrid />
      <Footer />
    </>
  );
}

// The example pages render their own header and footer, so each one is a
// route: /home, /shop and /product. Everything else shows the demo page.
function App() {
  const path = usePath();
  return (
    <AllProviders>
      {path === "/home" ? (
        <HomePage />
      ) : path === "/shop" ? (
        <Shop />
      ) : path === "/product" ? (
        <ProductDetailPage />
      ) : (
        <DemoPage />
      )}
    </AllProviders>
  );
}

export default App;
