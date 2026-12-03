import Footer from "../Components/Footer";
import Header from "../Components/Header"

const DemocraciaECidadania = () => {
    return (
        <>
            <Header />
            <div className="container container-paragrafo">
                <h1 className="title-pag"><span className="title-pag-1">Democracia</span> <span className="title-pag-2">e</span> <span className="title-pag-3">Cidadania</span></h1>
                <h2 className="subTitle-pag">Entender o processo eleitoral e a matemática envolvida nele é o primeiro passo para compreender melhor as escolhas e exercer a cidadania com consciência.</h2>
                <p className="paragrafo">O processo eleitoral brasileiro é organizado, regulado e fiscalizado por diferentes
                    instituições, que atuam desde o planejamento das eleições até a apuração dos
                    votos. O Tribunal Superior Eleitoral (TSE) coordena as eleições em âmbito
                    nacional, enquanto os Tribunais Regionais Eleitorais (TREs) atuam nos estados e
                    os juízes e promotores eleitorais acompanham o processo nos municípios e
                    zonas eleitorais. O Congresso Nacional estabelece as leis eleitorais, e o Ministério
                    Público Eleitoral fiscaliza o cumprimento dessas normas e pode atuar contra
                    irregularidades. Além disso, os partidos políticos, candidatos e a sociedade
                    participam da fiscalização, garantindo maior transparência, segurança e
                    legitimidade ao processo eleitoral, desde o registro das candidaturas até a
                    votação, apuração e diplomação dos eleitos.</p>
                <div className="img-paragrafo">
                    <img src="./bea2.webp" alt="" />
                    <p className="paragrafo">As eleições devem garantir <strong>visibilidade</strong> a diferentes
                        grupos da sociedade, ampliando sua presença e
                        participação nos espaçosde decisão política. Isso
                        contribui para que diferentes realidades, necessidades
                        e perspectivas sejam representadas.
                        A <strong>justiça social</strong> está relacionada à igualdade de
                        direitos e de oportunidades na participação política. O
                        processo eleitoral deve buscar reduzir desigualdades e
                        garantir que todos possam exercer sua cidadania de
                        forma democrática.
                        O <strong>protagonismo</strong> acontece quando os cidadãos
                        participam ativamente da democracia. Isso vai além
                        do voto: envolve conhecer os candidatos e propostas,
                        acompanhar as ações dos representantes, fiscalizar o
                        poder público e cobrar seus direitos.
                    </p>

                </div>

            </div>
            <Footer />
        </>
    );
}

export default DemocraciaECidadania;