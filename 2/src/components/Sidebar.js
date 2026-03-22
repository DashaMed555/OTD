import { Link, useLocation } from 'react-router-dom';

function Sidebar() {
    const pathname = useLocation().pathname;

    const isActive = (path) => {
        return pathname === path;
    }

    return (
        <div className="static-panel">
            <div>
                <Link to="/introduction"><button className={`nav-button ${isActive("/introduction") || isActive("/") ? "active" : ""}`}>Введение</button></Link>
                <Link to="/description"><button className={`nav-button ${isActive("/description") ? "active" : ""}`}>Описание</button></Link>
                <Link to="/conclusion"><button className={`nav-button ${isActive("/conclusion") ? "active" : ""}`}>Заключение</button></Link>
            </div>

            <div>
                <img src="/images/octopus.svg" alt=""/>
            </div>
        </div>
    );
}

export default Sidebar;
