import Footer from "../Components/Footer";
import Header from "../Components/Header";

const AMatematicaDasEleicoes = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">A MATEMÁTICA </span>
                    <span className="title-pag-2">DAS </span>
                    <span className="title-pag-3">ELEIÇÕES</span>
                </h1>
                <h2 className="subTitle-pag">“Você já ouviu alguém dizer que ‘a matemática decide uma eleição’? Mas será que isso é verdade?” </h2>

                <div>
                    <img className="img-paragrafo-left" src="./bea3.webp" alt="" style={{ shapeOutside: `url('./bea3.webp')` }} />
                    <p className="paragrafo">“Na realidade, quem decide uma eleição são os eleitores. A matemática não escolhe nenhum candidato. O papel dela é garantir que os votos sejam contados, organizados e transformados em resultados de forma correta.</p>

                    <p className="paragrafo">Imagine uma eleição com 10 mil eleitores. Depois da votação, cada voto precisa ser registrado e somado. É aí que entra a matemática, utilizando operações simples como adição e porcentagem.</p>

                    <p className="paragrafo">Por exemplo, se um candidato recebeu 5.800 votos e outro recebeu 4.200, a matemática mostra que o primeiro obteve 58% dos votos, enquanto o segundo ficou com 42%. Esses cálculos permitem apresentar os resultados de forma clara e transparente.</p>
                    <p className="paragrafo">Além disso, a matemática também está presente na organização dos dados, na criação de de gráficos, na divulgação dos resultados e até nos nos sistemas que ajudam a verificar se a contagem foi feita corretamente.”</p>
                    <p className="paragrafo strong">“Ou seja, a matemática não escolhe o vencedor de uma eleição. Quem faz essa escolha é a população. A matemática apenas garante que cada voto seja contado e representado corretamente.”</p>
                </div>

            </div>
            <Footer />
        </>
    );
}

export default AMatematicaDasEleicoes;
