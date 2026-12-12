import './styles.css'
import { Link } from 'react-router-dom'
import principal from '../../assets/principal.jpg'

export default function SobrePage() {
    return (
        <main className="page page-sobre">
            <div className="page-content">
                <div className="sobre-texto">
                    <span className="eyebrow">Profissional de Eventos</span>
                    <h1>Seja bem-vindo(a)!</h1>

                    <p> Me chamo Anne Carvalho, sou profissional de eventos desde 2018, atuando nas frentes de produção, coordenação e promotoria.
                        Tenho uma sólida vivencia em ativações e projetos para grandes marcas como O Boticário, La Roche-Posay, e Google.
                        Experiência comprovada na operação de eventos corporativos de grande porte,
                        incluindo convenções anuais da Shell e congressos em Salvador, como OAB e o Index.</p>
                    <div className="hero-actions">
                        <Link className="button-primary" to="/catalogo">Ver Catálogo</Link>
                        <Link className="button-secondary" to="/contato">Entrar em Contato</Link>
                    </div>
                </div>

                <div className="sobre-imagem">
                    <img src={principal} alt="Anne Carvalho" />
                </div>
            </div>
        </main>
    )
}