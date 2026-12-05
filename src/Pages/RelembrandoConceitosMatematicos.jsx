import Footer from "../Components/Footer";
import Header from "../Components/Header";

const RelembrandoConceitosMatematicos = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">Relembrando </span>
                    <span className="title-pag-2">conceitos </span>
                    <span className="title-pag-3">matemáticos</span></h1>
                {/* <h2 className="subTitle-pag">“Você sabia que a Estatística é uma das áreas da matemática mais importantes durante uma eleição?”</h2> */}
                {/* <h3 className="subTitle-pag2"></h3> */}
                <p className="paragrafo"><span className="strong">Porcentagem -</span> É a representação de uma parte de um total em relação a 100. No contexto eleitoral, é utilizada para calcular a participação dos eleitores, o percentual de votos recebidos por cada candidato ou partido e a distribuição do eleitorado.</p>

                <p className="paragrafo"><span className="strong">Estatística -</span> É a área da Matemática que coleta, organiza, analisa e interpreta dados. Nas eleições, está presente nas pesquisas eleitorais, na análise dos resultados, na identificação do perfil do eleitorado e na interpretação de informações sobre a votação.</p>

                <p className="paragrafo"><span className="strong">Probabilidade -</span> Estuda as possibilidades de ocorrência de determinados eventos. No contexto eleitoral, pode ser utilizada para interpretar pesquisas e estimativas sobre resultados, sempre considerando que uma pesquisa representa uma tendência e não garante o resultado da eleição.</p>


                <div>
                    <img className="img-paragrafo-left" src="./bea9.webp" alt="" style={{ shapeOutside: `url('./bea9.webp')` }} />
                    <img className="img-paragrafo-right" src="./bia9.webp" alt="" style={{ shapeOutside: `url('./bia9.webp')` }} />
                    <p className="paragrafo"><span className="strong">Aritmética -</span> É o ramo da Matemática que trabalha com operações básicas, como adição, subtração, multiplicação e divisão. Nas eleições, essas operações são utilizadas na contagem de votos, comparação de resultados e realização de diversos cálculos eleitorais.</p>

                    <p className="paragrafo"><span className="strong">Álgebra -</span> Utiliza números, letras, expressões e equações para representar relações matemáticas. No processo eleitoral brasileiro, pode ser aplicada na compreensão de cálculos como o quociente eleitoral e o quociente partidário, utilizados na distribuição de vagas nas eleições proporcionais. </p>

                </div>
            </div>
            <Footer />
        </>
    );
}

export default RelembrandoConceitosMatematicos;
