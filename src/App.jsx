import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import SobrePage from './pages/SobrePage'
import CatalogoPage from './pages/CatalogoPage'
import ContatoPage from './pages/ContatoPage'

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Cabecalho />
        <Routes>
          <Route path='/' element={<SobrePage />} />
          <Route path='/catalogo' element={<CatalogoPage />} />
          <Route path='/contato' element={<ContatoPage />} />
        </Routes>
        <Rodape />
      </div>
    </BrowserRouter>
  )
}

export default App