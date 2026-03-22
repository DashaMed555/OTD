import SidebarButton from './SidebarButton';
import LogoutButton from './LogoutButton';
import { useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContextProvider";

function Sidebar() {
    const pathname = useLocation().pathname;
    const { user } = useAppContext();

    const isActive = (path) => {
        return pathname === path;
    }

    return (
        <div className="static-panel">
            <div>
                <SidebarButton to="/introduction" text="Введение" isActive={isActive("/introduction") || isActive("/") ? "active" : ""} />
                <SidebarButton to="/description" text="Описание" isActive={isActive("/description") ? "active" : ""} />
                <SidebarButton to="/posts" text="Посты" isActive={isActive("/posts") ? "active" : ""} />
                <SidebarButton to="/image" text="Картинка" isActive={isActive("/image") ? "active" : ""} />
                <SidebarButton to="/api" text="API" isActive={isActive("/api") ? "active" : ""} />
                {(user && user.is_superuser) && <SidebarButton to="/statistics" text="Статистика" isActive={isActive("/statistics") ? "active" : ""} />}
                <SidebarButton to="/conclusion" text="Заключение" isActive={isActive("/conclusion") ? "active" : ""} />
            </div>

            <div>
                <img src="/images/octopus.svg" alt=""/>
            </div>

            {user && (
                <div>
                    <LogoutButton />
                </div>
            )}
        </div>
    );
}

export default Sidebar;
