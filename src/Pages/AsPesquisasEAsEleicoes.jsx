import Footer from "../Components/Footer";
import Header from "../Components/Header";

const AsPesquisasEAsEleicoes = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">As Pesquisa </span>
                    <span className="title-pag-2">e as </span>
                    <span className="title-pag-3">Eleições</span></h1>
                <h2 className="subTitle-pag">“Você já se perguntou como uma pesquisa consegue representar a opinião de milhões de pessoas entrevistando apenas algumas milhares?”</h2>
                <h3 className="subTitle-pag2">A resposta está na matemática, principalmente na Estatística.</h3>
                <div>
                    <img className="img-paragrafo-right" src="./bia3.webp" alt="" style={{ shapeOutside: `url('./bia3.webp')` }} />
                    <p className="paragrafo">Em vez de entrevistar todos os eleitores do país, o que seria praticamente
                        impossível, os institutos selecionam uma amostra da população.
                        Essa amostra precisa representar diferentes idades, regiões,
                        níveis de escolaridade e outros fatores importantes.</p>
                    <p className="paragrafo">Depois de coletar as respostas, entram em ação os cálculos
                        estatísticos. Eles permitem estimar como a população pode
                        estar pensando naquele momento.</p>
                    <p className="paragrafo">Outro conceito importante é a margem de erro.
                        Imagine que uma pesquisa mostre um
                        candidato com 40% das intenções de voto e a
                        margem de erro seja de dois pontos percentuais.
                        Isso significa que o resultado pode variar entre
                        38% e 42%. Também existe o nível de confiança,
                        que indica o grau de segurança dos resultados
                        obtidos pela pesquisa.”</p>
                    <p className="paragrafo strong">“Por isso, as pesquisas não são previsões do futuro.
                        Elas mostram um retrato do momento em que
                        foram realizadas, utilizando métodos
                        matemáticos e estatísticos para representar a
                        opinião dos eleitores.”</p>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default AsPesquisasEAsEleicoes;
