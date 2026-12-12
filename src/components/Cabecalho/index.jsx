import { Link, NavLink } from 'react-router-dom'
import './styles.css'

export default function Cabecalho() {
    return (
        <header>
            <Link to='/'>Anne Carvalho</Link>

            <nav>
                <NavLink to='/'>Sobre Mim</NavLink>
                <NavLink to='/catalogo'>Catálogo</NavLink>
                <NavLink to='/contato'>Contato</NavLink>
            </nav>
        </header>
    )
}