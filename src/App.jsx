import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';
import OnTheIce from './components/OnTheIce.jsx';
import UnderTheIce from './components/UnderTheIce.jsx';

function App() {
  return (
    <div
      id="top"
      className="min-h-screen bg-polar-50 text-polar-900 transition-colors duration-300 **:transition-colors **:duration-300 dark:bg-polar-950 dark:text-polar-50"
    >
      <Navbar />
      <main>
        <Hero />
        <OnTheIce />
        <UnderTheIce />
      </main>
      <Footer />
    </div>
  );
}

export default App;
