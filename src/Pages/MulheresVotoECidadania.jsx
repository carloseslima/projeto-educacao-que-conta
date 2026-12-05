import Footer from "../Components/Footer";
import Header from "../Components/Header";

const MulheresVotoECidadania = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">mulheres, </span>
                    <span className="title-pag-2">voto </span>
                    <span className="title-pag-3">e cidadania</span>
                </h1>
                <h2 className="subTitle-pag">Você sabia que as mulheres nem sempre tiveram o direito de votar no Brasil?</h2>
                <h3 className="subTitle-pag2">VOTO FEMININO</h3>

                <div>

                    <img className="img-paragrafo-right" src="./bea7.webp" alt="" style={{ shapeOutside: `url('./bea7.webp')` }} />

                    <p className="paragrafo"><span className="strong">O voto feminino foi conquistado em 1932, durante o governo de Getúlio Vargas. Foi uma conquista muito importante, mas a participação das mulheres na política ainda enfrenta desafios.</span></p>

                    <p className="paragrafo">Mesmo sendo maioria entre os eleitores brasileiros, (52,84%) mulheres continuam enfrentando dificuldades para ocupar espaços de poder e representação política. para ocupar espaços de poder e representação política.</p>

                    <p className="paragrafo">É nesse contexto que surge a cota de gênero. Em 1995, a Lei nº 9.100 criou a primeira política de cotas para ampliar a participação das mulheres na política, reservando 20% das vagas para candidaturas femininas nas eleições das vagas para candidaturas femininas nas eleições municipais de 1996. Em 1997, a Lei nº 9.504 ampliou essa medida para as eleições proporcionais, estabelecendo que cada partido ou coligação deveria reservar no mínimo 30% e no máximo 70% das vagas para candidaturas de cada gênero.</p>

                    <p className="paragrafo">A medida surgiu diante da baixa participação feminina na política e buscava promover maior igualdade de oportunidades. Inicialmente, os partidos apenas precisavam reservar as vagas; em 2009, a Lei nº 12.034 tornou obrigatório o preenchimento dos percentuais, fortalecendo a política de participação feminina nas eleições.</p>

                </div>
            </div>
            <Footer />
        </>
    );
}

export default MulheresVotoECidadania;
