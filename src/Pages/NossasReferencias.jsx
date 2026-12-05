import Footer from "../Components/Footer";
import Header from "../Components/Header";
import './NossasReferencias.css';

const NossasReferencias = () => {
    return (
        <>
            <Header />
            <div className="container">
                <h1 className="title-pag">
                    <span className="title-pag-1">Nossas </span>
                    {/* <span className="title-pag-2"></span> */}
                    <span className="title-pag-3">Referências</span>
                </h1>
                <p className="paragrafo">BARCELLOS, Jorge. Matemática é política. Porto Alegre: Câmara Municipal de Porto Alegre, Escola do Legislativo Julieta Battistioli, ago. 2022.</p>

                <p className="paragrafo">CORREA, José Ricardo; PIRES, Magna Natalia Marin. Matemática e política: instrumento e ação. [S. l.: s. n.], [s. d.]. INSTITUTO DE MATEMÁTICA PURA E APLICADA (IMPA). Folha: “A matemática das eleições de vereadores”. 9 out. 2024. Disponível em: . Acesso em: 11 jul. 2026.</p>

                <p className="paragrafo">INSTITUTO ELA. Direitos políticos das mulheres: do sufrágio à necessidade de maior representatividade. Instituto ELA, [s.d.]. Disponível em: Students are expected to attend school regularly and arrive on time.. Acesso em: 13 ago. 2026.</p>

                <p className="paragrafo">INSTITUTO PHD. A “Matemática” das Eleições. 9 ago. 2019. Disponível em: . Acesso em: 20 jun. 2026. JESUS, Maurício Brito de. A matemática no sistema eleitoral brasileiro. 2018. Dissertação (Mestrado Profissional em Matemática em Rede Nacional – PROFMAT) – Universidade Estadual do Sudoeste da Bahia, Vitória da Conquista, 2018.</p>

                <p className="paragrafo">JUSTIÇA ELEITORAL. Urna eletrônica e segurança do processo eleitoral. Brasília, DF: Justiça Eleitoral, [s.d.]. Disponível em: Students are expected to attend school regularly and arrive on time.. Acesso em: 13 ago. 2026. MENTALIDADES MATEMÁTICAS. Eleições e seus números: onde está a matemática nas Eleições 2022? 27 out. 2022. Atualizado em 22 dez. 2023. Disponível em: . Acesso em: 20 jun. 2026.</p>

                <p className="paragrafo">MINISTÉRIO PÚBLICO FEDERAL (MPF). Me explica, MPF: o que é cota de gênero na eleição? 23 fev. 2026. Disponível em: . Acesso em: 13 jul. 2026.</p>

                <p className="paragrafo">TRIBUNAL SUPERIOR ELEITORAL (TSE). Quociente eleitoral. Brasília, DF: Tribunal Superior Eleitoral, [s.d.]. Disponível em: Students are expected to attend school regularly and arrive on time.. Acesso em: 13 ago. 2026.</p>

                <p className="paragrafo">TRIBUNAL SUPERIOR ELEITORAL (TSE). Quociente eleitoral. Brasília, DF: Tribunal Superior Eleitoral, [s.d.]. Disponível em: Students are expected to attend school regularly and arrive on time.. Acesso em: 13 ago. 2026.</p>

                <p className="paragrafo">TRIBUNAL SUPERIOR ELEITORAL (TSE). Quociente partidário. Brasília, DF: Tribunal Superior Eleitoral, [s.d.]. Disponível em: Students are expected to attend school regularly and arrive on time.. Acesso em: 13 ago. 2026.</p>

                <p className="paragrafo">TRIBUNAL SUPERIOR ELEITORAL (TSE). Se Liga: qual é a cota de gênero que os partidos devem respeitar nas candidaturas? 30 ago. 2024. Atualizado em 8 jul. 2026. Disponível em: . Acesso em: 11 jul. 2026.</p>

                <div className="logo-ref">
                    <img src="./logo-transparente.webp" alt="" />
                </div>

                <h3 className="subTitle-pag2">Quer continuar essa jornada? Acesse o Drive do projeto pelo QR Code e faça o download gratuito de todo o nosso material incluindo os e-books e os jogos!</h3>

                <div className="img-ref">
                    <img src="./img-referncias.webp" alt="" />
                    <a href="https://drive.google.com/drive/folders/1EwssJ88pDA2VSAfTuVfHqli-LYjNhxVL?usp=drive_link" className="area-clicavel-img-ref" title="Download Gratuito" target="_blank"></a>
                </div>

            </div>

            <Footer />
        </>
    );
}

export default NossasReferencias;
