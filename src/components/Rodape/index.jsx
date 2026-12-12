import './styles.css'

export default function Rodape() {
    return (
        <footer className="rodape">
            <p>&copy; {new Date().getFullYear()} - Anne Carvalho</p>
            <p> Todos os direitos reservados</p>
        </footer>
    )
}