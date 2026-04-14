import { Link, Route, Routes } from 'react-router-dom';
import Home from './pages/Home/Home';
import Sobre from './pages/Sobre/Sobre';
import Contato from './pages/Contato/Contato';
import Servico from './pages/Servico/Servico';
import Formulario from './pages/Formulário/Formulario'; 
import CorpoDeBaile from './pages/CorpoDeBaile/CorpoDeBaile';
import Footer from './assets/components/footer';


function App() {
    return (
        <div className="app-shell">
          <header className=''>
            <h1><strong>CENTRO CULTURAL VICENTE MUSSELLI</strong></h1>
            <nav className='menu'>
              <Link to="/">Home</Link>
              <Link to="/sobre">Sobre</Link>
              <Link to="/contato">Contato</Link>
              <Link to="/servico">Servicos</Link>
              <Link to="/corpo-de-baile">Corpo de Baile</Link>

            </nav>
          </header>

          <main className='content'>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="/servico" element={<Servico />} />
              <Route path="/formulario" element={<Formulario />} />
              <Route path="/corpo-de-baile" element={<CorpoDeBaile />} />

            </Routes>
          </main>

          <Footer />

        </div>
    )
}

export default App