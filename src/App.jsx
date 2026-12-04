import Hero from './components/Hero.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  return (
    <div
      id="top"
      className="min-h-screen bg-polar-50 text-polar-900 dark:bg-polar-950 dark:text-polar-50"
    >
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  );
}

export default App;
