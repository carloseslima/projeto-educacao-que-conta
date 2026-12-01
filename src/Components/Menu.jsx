import { Link } from "react-router-dom";

const Menu = () => {
    return (
        <nav className="menu">
            <Link to={"/"}>Home</Link>
            <Link to={"/quem-somos-nos"}>Quem Somos Nós</Link>
        </nav>



    );
}

export default Menu;