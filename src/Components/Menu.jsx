
import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import './Menu.css';
import { Link } from 'react-router-dom';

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
            <header className="navbar">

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

                    <Link to="/" onClick={closeMenu}>Home</Link>
                    <Link to="/o-que-veremos-por-aqui" onClick={closeMenu}
                    >O que veremos por aqui</Link>
                    <Link to="/democracia-e-cidadania" onClick={closeMenu}
                    >Democracia e Cidadania</Link>
                    <Link to="/juventude-engajamento-e-voto" onClick={closeMenu}
                    >Juventude, Engajamento e Voto</Link>

                </nav>
            </header>


        </>
    );
};

export default Menu;
