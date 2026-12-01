import { useState, useEffect, type ReactNode } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileDock } from './components/layout/MobileDock';
import { getCurrentPath } from './utils/router';
import { business } from './config/business';

import { Home } from './pages/Home';
import { About } from './pages/About';
import { Catering } from './pages/Catering';
import { Weddings } from './pages/Weddings';
import { Corporate } from './pages/Corporate';
import { SocialEvents } from './pages/SocialEvents';
import { Menus } from './pages/Menus';
import { Gallery } from './pages/Gallery';
import { Process } from './pages/Process';
import { FAQs } from './pages/FAQs';
import { Contact } from './pages/Contact';
import { Quote } from './pages/Quote';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { NotFound } from './pages/NotFound';

import './styles/global.css';
import './styles/glass.css';
import './styles/layout.css';
import './App.css';

function getTitle(path: string): string {
  if (path === '/' || path === '') return `${business.name} | Premium Catering`;
  if (path === '/about') return `About | ${business.name}`;
  if (path === '/catering') return `Catering | ${business.name}`;
  if (path === '/weddings') return `Weddings | ${business.name}`;
  if (path === '/corporate') return `Corporate | ${business.name}`;
  if (path === '/social-events') return `Social Events | ${business.name}`;
  if (path === '/menus') return `Menus | ${business.name}`;
  if (path === '/gallery') return `Gallery | ${business.name}`;
  if (path === '/process') return `Process | ${business.name}`;
  if (path === '/faqs') return `FAQs | ${business.name}`;
  if (path === '/contact') return `Contact | ${business.name}`;
  if (path === '/request-quote') return `Request a Quote | ${business.name}`;
  if (path === '/privacy') return `Privacy | ${business.name}`;
  if (path === '/terms') return `Terms | ${business.name}`;
  return `Not found | ${business.name}`;
}

function renderRoute(path: string): ReactNode {
  if (path === '/' || path === '') return <Home />;
  if (path === '/about') return <About />;
  if (path === '/catering') return <Catering />;
  if (path === '/weddings') return <Weddings />;
  if (path === '/corporate') return <Corporate />;
  if (path === '/social-events') return <SocialEvents />;
  if (path === '/menus') return <Menus />;
  if (path === '/gallery') return <Gallery />;
  if (path === '/process') return <Process />;
  if (path === '/faqs') return <FAQs />;
  if (path === '/contact') return <Contact />;
  if (path === '/request-quote') return <Quote />;
  if (path === '/privacy') return <Privacy />;
  if (path === '/terms') return <Terms />;
  return <NotFound />;
}

export default function App() {
  const [path, setPath] = useState(getCurrentPath());

  useEffect(() => {
    const onPop = () => setPath(getCurrentPath());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = getTitle(path);
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      'content',
      `${business.name} — thoughtful catering for weddings, corporate and social events. Call ${business.phoneDisplay} or request a quote.`
    );
  }, [path]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to main content</a>
      <Header />
      <main id="main" className="main-content page-with-dock">
        {renderRoute(path)}
      </main>
      <Footer />
      <MobileDock />
    </>
  );
}
