import CrisisBar from './components/CrisisBar';
import Header from './components/Header';
import Hero from './components/Hero';
import Ways from './components/Ways';
import Impact from './components/Impact';
import Locations from './components/Locations';
import Stories from './components/Stories';
import WinterAppeal from './components/WinterAppeal';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <CrisisBar />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Ways />
        <Impact />
        <Locations />
        <Stories />
        <WinterAppeal />
      </main>
      <Footer />
    </>
  );
}
