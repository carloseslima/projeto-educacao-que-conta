import Footer from "../Components/Footer";
import Header from "../Components/Header";

const VotandoComAUrnaEletronica = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">votando </span>
                    <span className="title-pag-2">com a </span>
                    <span className="title-pag-3">urna eletrônica</span>
                </h1>
                <h2 className="subTitle-pag">A tecnologia que garante agilidade, segurança e transparência ao voto.</h2>
                {/* <h3 className="subTitle-pag2">Conquistas que fortalecem a democracia e a participação das mulheres na construção do país</h3> */}

                <div>
                    <ol>
                        <li className="paragrafo">Digite o número do candidato usando o teclado numérico.</li>
                        <li className="paragrafo">Confira a foto, o nome e o número que aparecem na tela.</li>
                        <li className="paragrafo">Se estiver correto, aperte a tecla verde “CONFIRMA”.</li>
                        <li className="paragrafo"> Se houver algum erro, aperte a tecla laranja “CORRIGE” e digite novamente.</li>
                        <li className="paragrafo">Ao finalizar todos os votos, a urna emitirá um sinal sonoro, indicando que a votação foi concluída. Dica: digite com calma e sempre confira as informações na tela antes de confirmar.</li>
                    </ol>

                    <img className="img-paragrafo-right-large" src="./urna.webp" alt="" style={{ shapeOutside: `url('./urna.webp')` }} />
                </div>
            </div>
            <Footer />
        </>
    );
}

export default VotandoComAUrnaEletronica;
