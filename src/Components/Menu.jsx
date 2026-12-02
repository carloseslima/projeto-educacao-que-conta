import React, { useState } from 'react';
import './Menu.css';
import { Link } from 'react-router-dom';

const Menu = () => {

    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <>
            <header className="navbar">


                {/* Botão Hambúrguer (visível apenas <= 700px) */}
                <button
                    className="menu-toggle"
                    onClick={toggleMenu}
                    aria-expanded={isOpen}
                    aria-label="Abrir menu de navegação"
                >
                    <span className={`hamburger ${isOpen ? 'open' : ''}`}></span>
                </button>

                {/* Lista de links */}
                <nav className={`nav-links ${isOpen ? 'active' : ''}`}>

                    <Link to="/" onClick={closeMenu}>Home</Link>
                    <Link to="/o-que-veremos-por-aqui" onClick={closeMenu}>O que veremos por aqui</Link>
                </nav>
            </header>
        </>
    );
}

export default Menu;