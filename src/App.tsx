import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { Hero } from './components/Hero';
import { Portfolio } from './components/Portfolio';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-background blueprint-grid">
      <Sidebar />
      <div className="lg:pl-64 flex flex-col min-h-screen">
        <TopNav />
        <main className="flex-grow">
          <Hero />
          <Portfolio />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}
