import Footer from "../Components/Footer";
import Header from "../Components/Header";

const MulheresNoPoder = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">mulheres </span>
                    <span className="title-pag-2">no </span>
                    <span className="title-pag-3">poder</span></h1>
                <h2 className="subTitle-pag">Apesar de serem maioria entre a população e o eleitorado,
                    as mulheres continuam sendo minoria nos espaços onde
                    as principais decisões políticas são tomadas.</h2>
                {/* <h3 className="subTitle-pag2">VOTO FEMININO</h3> */}

                <div>

                    <img className="img-paragrafo-left" src="./bia7.webp" alt="" style={{ shapeOutside: `url('./bia7.webp')` }} />

                    <p className="paragrafo">A participação das mulheres na política brasileira avançou ao longo das últimas décadas, mas ainda está muito abaixo da presença feminina na sociedade. Segundo levantamento feito pelo site do Congresso em Foco, após as eleições de 2022, as mulheres ocupavam 107 das 594 cadeiras do Congresso Nacional, sendo 91 deputadas e 16 senadoras. Isso representa menos de um quinto do total de parlamentares, apesar de as mulheres serem mais de 51% da população brasileira e 52,47% do eleitorado.</p>

                    <p className="paragrafo">Apesar dos avanços conseguidos ao longo dos anos, o crescimento da representação feminina tem sido lento. Em 2018, a proporção de deputadas federais passou de 9,9% para 15%, chegando atualmente a cerca de 17,7% na Câmara dos Deputados. No Senado, a participação feminina alcançou aproximadamente 20% das cadeiras, o maior percentual da história da Casa.</p>

                    <p className="paragrafo">Mesmo com essa evolução, o Brasil ainda apresenta baixa participação feminina quando comparado a outros países. Em 2025, ocupava a 133ª posição mundial em representação feminina no Parlamento e tinha a segunda menor participação entre os países do G20, ficando à frente apenas do Japão.
                    </p>

                </div>
            </div>
            <Footer />
        </>
    );
}

export default MulheresNoPoder;
