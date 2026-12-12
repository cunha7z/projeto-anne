import './styles.css'
import agu from '../../assets/agu.jpeg'
import oboticario from '../../assets/oboticario.jpeg'
import saudali from '../../assets/saudali.jpeg'
import nestle from '../../assets/nestle.jpeg'
import indexBahia from '../../assets/index.jpeg'
import gemini from '../../assets/gemini.jpeg'
import itaipava from '../../assets/itaipava.jpeg'

export default function CatalogoPage() {
    return (
        <main className="page page-catalogo">
            <div className="page-content">
                <span className="eyebrow"> O que faço</span>
                <h1> Meu Catálogo</h1>

                <p>Coordenação/Produção | Recepções | Ativações </p>

            <div className="service-cards">
                <article>
                    <div className="service-gallery" aria-label="Projetos de coordenação e produção">
                        <img src={agu} alt="Inauguração da nova sede da Agu" />
                        <img src={oboticario} alt="Panfletagem O Boticário" />
                        <img src={saudali} alt="Ativação da marca Saudali" />
                    </div>
                    <span>01</span>
                    <h2>Coordenação | Produção</h2>
                    <p>Produção - Cerimônia de inauguração da nova sede da Agu</p>
                    <p>Supervisão - Panfletagem O Boticário</p>
                    <p>Coordenação - Ativação da marca Saudali em bares</p>
                </article>

                <article>
                    <div className="service-gallery" aria-label="Projetos de receptivo">
                        <img src={nestle} alt="Receptivo Nestlé 20° GastroPed" />
                        <img src={indexBahia} alt="Receptivo na Feira INDEX Bahia" />
                    </div>
                    <span>02</span>
                    <h2>Receptivo</h2>
                    <p>Receptivo - Nestlé 20°GastroPed</p>
                    <p>Receptivo - Feira INDEX Bahia</p>
                </article>

                <article>
                    <div className="service-gallery" aria-label="Projetos de ativações">
                        <img src={gemini} alt="Ativação Google Gemini no Expresso 2222" />
                        <img src={itaipava} alt="Ativação Itaipava no Ivete Clareou" />
                    </div>
                    <span>03</span>
                    <h2>Ativações</h2>
                    <p>Ativação - Google Gemini no camarote Expresso 2222</p>
                    <p>Ativação - Itaipava no Ivete Clareou</p>
                </article>
            </div>

              </div>
            
        </main>
    )
}