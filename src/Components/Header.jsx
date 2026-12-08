import Logo from "./Logo";
import Menu from "./Menu";
import './Header.css';

const Header = () => {
    return (
        <div className="container-header">
            <header className="header">
                <Logo />
                <Menu />
            </header >
        </div>

    );
}

export default Header;