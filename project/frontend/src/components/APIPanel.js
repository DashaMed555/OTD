import { API_CONFIG } from "../config/api";
import { buildUrl } from "../config/api";
import SwaggerUI from "swagger-ui-react"
import "swagger-ui-react/swagger-ui.css"

function APIPanel() {
    return (
        <div className="api">
            <p>
                На этой странице показаны все эндпоинты API системы. Здесь пользователи и 
                разработчики могут ознакомиться с доступными методами, параметрами и примерами запросов.
            </p>
            <SwaggerUI url={buildUrl(API_CONFIG.ENDPOINTS.GET_OPENAPI_JSON)} />
        </div>
    );
}

export default APIPanel;
