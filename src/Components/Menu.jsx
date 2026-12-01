import { Link } from "react-router-dom";

const Menu = () => {
    return (
        <nav className="menu">
            <Link to={"/"}>Home</Link>
            <Link to={"/o-que-veremos-por-aqui"}>O Que Veremos Por Aqui</Link>
        </nav>



    );
}

export default Menu;