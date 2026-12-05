
import React, { useState } from 'react';
import './Menu.css';
import { NavLink } from 'react-router-dom';

const Menu = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(prev => !prev);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <>
            <div id="navbar" className="navbar">

                {/* Botão Hambúrguer */}
                <button
                    className="menu-toggle"
                    onClick={toggleMenu}
                    aria-expanded={isOpen}
                    aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
                >
                    <span className={`hamburger ${isOpen ? 'open' : ''}`}></span>
                </button>

                {/* Lista de links */}
                <nav className={`nav-links ${isOpen ? 'active' : ''}`}>

                    <NavLink to="/" onClick={closeMenu}>Home</NavLink>
                    <NavLink to="/o-que-veremos-por-aqui" onClick={closeMenu}>O que veremos por aqui</NavLink>
                    <NavLink to="/democracia-e-cidadania" onClick={closeMenu}>Democracia e Cidadania</NavLink>
                    <NavLink to="/juventude-engajamento-e-voto" onClick={closeMenu}>Juventude, Engajamento e Voto</NavLink>
                    <NavLink to="/porque-votar-importa" onClick={closeMenu}>Por que Votar Importa?</NavLink>

                    <NavLink to="/a-matematica-das-eleicoes" onClick={closeMenu}>A Matemática Das Eleições</NavLink>
                    <NavLink to="/as-pesquisas-e-as-eleicoes" onClick={closeMenu}>As Pesquisas E As Eleições</NavLink>
                    <NavLink to="/as-estatisticas-e-as-eleicoes" onClick={closeMenu}>As Estatísticas E As Eleições</NavLink>
                    <NavLink to="/sistema-de-eleicao-majoritaria" onClick={closeMenu}>Sistema De Eleição Majoritária</NavLink>
                    <NavLink to="/sistema-de-eleicao-proporcional" onClick={closeMenu}>Sistema De Eleição Proporcional</NavLink>
                    <NavLink to="/entendendo-o-quociente-eleitoral" onClick={closeMenu}>Entendendo O Quociente Eleitoral</NavLink>
                    <NavLink to="/entendendo-o-quociente-partidario" onClick={closeMenu}>Entendendo O Quociente Partidário</NavLink>
                    <NavLink to="/mulheres-voto-e-cidadania" onClick={closeMenu}>Mulheres, Voto E Cidadania</NavLink>
                    <NavLink to="/mulheres-no-poder" onClick={closeMenu}>Mulheres No Poder!</NavLink>
                    <NavLink to="/linha-do-tempo" onClick={closeMenu}>Linha Do Tempo</NavLink>
                    <NavLink to="/tecnologia-seguranca-e-inovacao" onClick={closeMenu}>Tecnologia, Segurança E Inovação</NavLink>
                    <NavLink to="/votando-com-a-urna-eletronica" onClick={closeMenu}>Votando Com A Urna Eletrônica</NavLink>
                    <NavLink to="/relembrando-conceitos-matematicos" onClick={closeMenu}>Relembrando Conceitos Matemáticos</NavLink>
                    <NavLink to="/ate-a-proxima-aventura" onClick={closeMenu}>Até A Próxima Aventura</NavLink>
                    <NavLink to="/nossas-referencias" onClick={closeMenu}>Referências</NavLink>

                </nav>
            </div>


        </>
    );
};

export default Menu;
