import Footer from "../Components/Footer";
import Header from "../Components/Header"

const PorqueVotarImporta = () => {
    return (
        <>
            <Header />
            <div className="container container-paragrafo">
                <h1 className="title-pag"><span className="title-pag-1">Porque</span> <span className="title-pag-2">Votar</span> <span className="title-pag-3">Importa?</span></h1>
                <h2 className="subTitle-pag">Votar não é apenas escolher candidatos: é participar das decisões que influenciam a vida de toda a sociedade.</h2>
                <p className="paragrafo">O voto é uma das principais formas de participação da população na vida política. Por meio dele, os cidadãos escolhem seus representantes e ajudam a definir os caminhos que o país, o estado e o município seguirão.</p>
                <div>
                    <img className="img-paragrafo-right" src="./bia2.webp" alt="" style={{shapeOutside: `url('./bia2.webp')`}}/>
                    <p className="paragrafo">Cidadania é o exercício dos direitos e deveres na sociedade. Votar é uma forma de exercer a cidadania e participar das decisões coletivas.</p>
                    <p className="paragrafo">Democracia é um sistema em que a população participa das decisões políticas, principalmente por meio das eleições. O voto permite escolher representantes.</p>
                    <p className="paragrafo">Políticas Públicas são ações e programas do poder público para atender às necessidades da população, como saúde, educação e segurança. O voto ajuda a escolher quem será responsável por essas ações.</p>
                    <p className="paragrafo">Recursos Públicos são valores e bens administrados pelo governo para financiar serviços de interesse coletivo. A escolha dos representantes influencia sua administração.</p>
                    <p className="paragrafo">Impostos Públicos são valores pagos pela população e pelas empresas ao Estado para financiar serviços públicos. Acompanhar sua utilização também faz parte da cidadania.</p>
                </div>

            </div>
            <Footer />
        </>
    );
}

export default PorqueVotarImporta;