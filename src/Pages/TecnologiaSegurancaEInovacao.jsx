import Footer from "../Components/Footer";
import Header from "../Components/Header";

const TecnologiaSegurancaEInovacao = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">tecnologia, </span>
                    <span className="title-pag-2">segurança </span>
                    <span className="title-pag-3">e inovação</span>
                </h1>
                <h2 className="subTitle-pag">O sistema eleitoral brasileiro utiliza a urna eletrônica, uma inovação criada no Brasil e utilizada pela primeira vez nas eleições de 1996.</h2>
                {/* <h3 className="subTitle-pag2">Conquistas que fortalecem a democracia e a participação das mulheres na construção do país</h3> */}

                <p className="paragrafo">Desenvolvida para tornar a votação mais rápida, prática e confiável, ela contribuiu para reduzir erros na apuração e dificultar fraudes. O sistema brasileiro possui diversos mecanismos de segurança e é reconhecido pela utilização de tecnologias de proteção, fiscalização e auditoria.</p>
                <p className="paragrafo">A segurança da urna envolve criptografia, assinatura digital, testes públicos de segurança, lacração dos sistemas e diferentes etapas de fiscalização. No dia da eleição, cada voto é registrado de forma individual e sigilosa, sem permitir a identificação de quem votou em determinado candidato</p>
                <p className="paragrafo">Ao final da votação, os dados são totalizados e os resultados de cada seção eleitoral são transmitidos à Justiça Eleitoral. A partir dessas informações, são realizados os cálculos necessários para determinar os resultados.</p>

                <div>
                
                <img className="img-paragrafo-left" src="./meninas3.webp" alt="" style={{shapeOutside: `url('./meninas3.webp')`}}/>
                
                <p className="paragrafo">Incluindo a soma dos votos e, nas eleições proporcionais, o quociente eleitoral e o quociente partidário, que contribuem para definir a distribuição das vagas.</p>

                <p className="paragrafo"><span className="strong">Dessa forma, tecnologia, segurança e matemática trabalham juntas para transformar a participação dos cidadãos em resultados eleitorais.</span></p>
                </div>
            </div>
            <Footer />
        </>
    );
}

export default TecnologiaSegurancaEInovacao;
