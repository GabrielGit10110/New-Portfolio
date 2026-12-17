import Navbar from './components/Navbar';
import './styles/global.css';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          Hero Section
        </section>
        <section id="about" style={{ minHeight: '100vh', padding: '96px 24px' }}>
          <h2>Sobre</h2>
        </section>
        <section id="skills" style={{ minHeight: '100vh', padding: '96px 24px' }}>
          <h2>Habilidades</h2>
        </section>
        <section id="projects" style={{ minHeight: '100vh', padding: '96px 24px' }}>
          <h2>Projetos</h2>
        </section>
        <section id="contact" style={{ minHeight: '100vh', padding: '96px 24px' }}>
          <h2>Contato</h2>
        </section>
      </main>
    </>
  );
}

export default App;
