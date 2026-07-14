import Header from '../components/Header';
import Slider from '../components/Slider';
import Work from '../components/Work';
import Skills from '../components/Skills';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="home-page">
      <Header />
      <main>
        <Slider />
        <Work />
        <Skills />
      </main>
      <Footer />
    </div>
  );
};

export default Home;

