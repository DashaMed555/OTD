import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContextProvider";

function SearchPanel() {
    const [query, setQuery] = useState("");
    const { user } = useAppContext();
    const navigate = useNavigate();

    const PAGES = [
        { name: "Главная", path: "/" },
        { name: "О системе", path: "/description" },
        { name: "Демо детектора", path: "/demo" },
        { name: "Научные основы", path: "/articles" },
        { name: "Заключение", path: "/conclusion" },
        { name: "API", path: "/api" },
        ...(user?.is_superuser ? [{ name: "Статистика", path: "/statistics" }] : [])
    ];

    const filteredPages = PAGES.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Поиск по сайту..."
                value={query}
                onChange={e => setQuery(e.target.value)}
            />
            <ul>
                {filteredPages.map(p => (
                    <li key={p.path} onClick={() => navigate(p.path)}>
                        {p.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default SearchPanel;
