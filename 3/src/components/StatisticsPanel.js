import React from 'react';
import { apiService } from '../services/apiService';

function StatisticsPanel() {
    const [statistics, setStatistics] = React.useState([]);

    async function getStatistics() {
        try {
            const response = await apiService.getStatistics();
            setStatistics(response.data);
        } catch (error) {
            alert("Ошибка HTTP: " + error.message);
        }
    }

    React.useEffect(() => {
        getStatistics();
    }, [])

    return (
        <div className="statistics">
            <h2>
                Статистика
            </h2>

            <table>
                <thead>
                    <tr>
                        <th></th>
                        <th>Название страницы</th>
                        <th>Количество посещений</th>
                        <th>Время, проведённое на странице (в секундах)</th>
                    </tr>
                </thead>

                <tbody>
                    {statistics.map((statistic) => (
                        <tr key={statistic.page_id}>
                            <th>{statistic.page_id}</th>
                            <td>{statistic.page_name}</td>
                            <td>{statistic.kpi_counter}</td>
                            <td>{statistic.kpi_time.toFixed(2)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <button 
                className="process-button"
                onClick={getStatistics}>
                    Обновить
            </button>

            <button 
                className="reset-button"
                onClick={async () => {
                    await apiService.clearStatistics();
                    getStatistics();
                }}>
                    Сбросить
            </button>
        </div>
    );
}

export default StatisticsPanel;
