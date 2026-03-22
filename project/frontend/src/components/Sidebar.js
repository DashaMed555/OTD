import SidebarButton from './SidebarButton';
import LoginButton from './LoginButton';
import LogoutButton from './LogoutButton';
import { useLocation } from "react-router-dom";
import { useAppContext } from "../context/AppContextProvider";

function Sidebar() {
    const pathname = useLocation().pathname;
    const { user } = useAppContext();

    const isActive = (path) => {
        return pathname === path;
    }

    const page_addresses_and_names = [
        ["/", "Главная", true],
        ["/description", "О системе", true],
        ["/demo", "Демо детектора", true],
        ["/articles", "Научные основы", true],
        ["/api", "API", true],
        ["/search", "Поиск", true],
        ["/statistics", "Статистика", user && user.is_superuser]
    ]

    return (
        <div className="static-panel">
            <div>
                {page_addresses_and_names.map((page_info) => (
                    page_info[2] && <SidebarButton to={page_info[0]} text={page_info[1]} isActive={isActive(page_info[0]) ? "active" : ""} />
                ))}
            </div>

            <div>
                <img src="/images/octopus.svg" alt=""/>
            </div>

            {!user && (
                <div>
                    <LoginButton />
                </div>
            )}

            {user && (
                <div>
                    <LogoutButton />
                </div>
            )}
        </div>
    );
}

export default Sidebar;
