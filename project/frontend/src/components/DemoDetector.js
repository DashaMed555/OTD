import React from "react";
import { apiService } from "../services/apiService";

function DemoDetector() {
    const selectedFile = React.useRef(null);
    const [selectedImageURL, setSelectedImageURL] = React.useState(null);
    const [processedImageURL, setProcessedImageURL] = React.useState(null);
    const [isLoading, setIsLoading] = React.useState(false);

    function ResetButton() {
        function handleResetButton() {
            if (selectedImageURL) {
                URL.revokeObjectURL(selectedImageURL);
            }
            if (processedImageURL) {
                URL.revokeObjectURL(processedImageURL);
            }
            selectedFile.current = null;
            setSelectedImageURL(null);
            setProcessedImageURL(null);
        }
        
        return (
            <button 
                className="reset-button"
                onClick={handleResetButton}
            >
                Сбросить
            </button>
        );
    }

    function handleFileSelect(event) {
        selectedFile.current = event.target.files[0];
        setSelectedImageURL(URL.createObjectURL(selectedFile.current));
    }

    async function handleProcessButton() {
        const formData = new FormData();
        formData.append('file', selectedFile.current);
        try {
            setIsLoading(true);
            const response = await apiService.processImage(formData);
            setProcessedImageURL(URL.createObjectURL(response.data));
        } catch (error) {
            alert(`Ошибка при обработке изображения: ${error}`)
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="processImage">
            <h2>
                Демо детектора дорожных знаков
            </h2>

            {!selectedFile.current && (
                <p>
                    Загрузите изображение дорожной сцены, чтобы увидеть работу детектора.
                </p>
            )}

            {selectedFile.current && !processedImageURL && !isLoading && (
                <p>
                    Запустите детектор и увидите результат.
                </p>
            )}

            {isLoading && (
                <p className="loading-text">
                    ⏳ Детектор анализирует изображение, пожалуйста, подождите...
                </p>
            )}

            {processedImageURL && (
                <p>
                    Прекрасный результат! Можно сбросить его и попробовать снова.
                </p>
            )}

            {!selectedFile.current && (
                <div>
                    <div className="upload-section">
                        <input 
                            type="file"
                            onChange={handleFileSelect}
                        />
                    </div>
                </div>
            )}

            {selectedFile.current && (
                <div className="images-section">
                    <div>
                        <div className="image-section">
                            <img src={selectedImageURL} alt="selected"/>
                            <h3>Выбранное изображение</h3>
                        </div>
                        
                        {!processedImageURL && (
                            <span>
                                <button 
                                    className="process-button"
                                    onClick={handleProcessButton}
                                    disabled={isLoading}
                                >
                                    {isLoading ? "Обработка изображения..." : "Запустить детектор"}
                                </button>
                                <ResetButton/>
                            </span>
                        )}
                    </div>
                    {processedImageURL && (
                        <div>
                            <div className="image-section">
                                <img src={processedImageURL} alt="processed"/>
                                <h3>Результат</h3>
                            </div>
                            <ResetButton/>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default DemoDetector;
