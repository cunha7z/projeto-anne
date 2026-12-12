import './styles.css'

export default function ContatoPage() {
    const telefone = '71 98405-4537'
    const telefoneWhatsApp = '5571984054537'
    const mensagem = encodeURIComponent('Olá! Tenho interesse no seu serviço.')

    return (
        <div className="page page-contato ">
            <section className="contato-introdcucao">
                <p className="contato-etiqueta">Fale Comigo</p>
                <h1>Quer me contratar?</h1>
                <p>Entre em contato comigo pelos canais abaixo:</p>
            
            </section>

            <section className="contato-canais" aria-label="Canais de atendimento">
                <a
                    className="contato-cartao contato-whatsapp"
                    href={`https://wa.me/${telefoneWhatsApp}?text=${mensagem}`}
                    target="_blank"
                    rel="noreferrer"
                >
                    <span className="contato-icone contato-icone-whatsapp" aria-hidden="true">
                        <svg viewBox="0 0 32 32" role="img">
                            <path fill="currentColor" d="M16.04 3A12.95 12.95 0 0 0 4.8 22.53L3 29l6.63-1.74A13 13 0 1 0 16.04 3Zm0 23.25a10.22 10.22 0 0 1-5.21-1.43l-.37-.22-3.93 1.03 1.05-3.83-.24-.39A10.25 10.25 0 1 1 16.04 26.25Zm5.62-7.68c-.31-.16-1.82-.9-2.1-1-.28-.1-.49-.16-.7.16-.21.31-.8 1-.98 1.21-.18.21-.36.23-.67.08-.31-.16-1.3-.48-2.47-1.52a9.23 9.23 0 0 1-1.71-2.12c-.18-.31-.02-.48.14-.63.14-.14.31-.36.47-.54.15-.18.2-.31.31-.52.1-.21.05-.39-.03-.55-.08-.15-.7-1.69-.96-2.31-.25-.61-.51-.52-.7-.53h-.6c-.21 0-.54.08-.83.39-.28.31-1.09 1.06-1.09 2.59 0 1.54 1.12 3.02 1.27 3.23.16.21 2.2 3.36 5.33 4.71.75.32 1.33.51 1.78.65.75.24 1.43.21 1.97.13.6-.09 1.82-.74 2.08-1.46.26-.72.26-1.34.18-1.46-.08-.13-.28-.21-.59-.36Z"/>
                        </svg>
                    </span>
                    <span>
                        <strong>WhatsApp</strong>
                        <small>(71) 98405-4537</small>
                    </span>
                    <span className="contato-seta" aria-hidden="true">→</span>
                </a>

                <a
                    className="contato-cartao"
                    href="https://www.instagram.com/eventos_anne/"
                    target="_blank"
                    rel="noreferrer"
                >
                    <span className="contato-icone contato-icone-instagram" aria-hidden="true">
                        <svg viewBox="0 0 24 24" role="img">
                            <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/>
                            <circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="2"/>
                            <circle cx="17.4" cy="6.7" r="1.2" fill="currentColor"/>
                        </svg>
                    </span>
                    <span>
                        <strong>Instagram</strong>
                        <small>@eventos_anne</small>
                    </span>
                    <span className="contato-seta" aria-hidden="true">→</span>
                </a>

                <a className="contato-cartao" href="mailto:acvlh@gmail.com">
                    <span className="contato-icone contato-icone-gmail" aria-hidden="true">
                        <svg viewBox="0 0 24 24" role="img">
                            <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13Z" fill="#fff"/>
                            <path d="M5 18V6l7 5.2L19 6v12" fill="none" stroke="#EA4335" strokeWidth="2.2" strokeLinejoin="round"/>
                            <path d="m5 6 7 5.2L19 6" fill="none" stroke="#EA4335" strokeWidth="2.2" strokeLinejoin="round"/>
                            <path d="M5 18V7l7 5.2L19 7v11" fill="none" stroke="#34A853" strokeWidth="1.2" opacity=".5"/>
                        </svg>
                    </span>
                    <span>
                        <strong>E-mail</strong>
                        <small>acvlh@gmail.com</small>
                    </span>
                    <span className="contato-seta" aria-hidden="true">→</span>
                </a>
            </section>
        </div>

    )
}