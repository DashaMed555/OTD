import React from "react";
import { apiService } from "../services/apiService";

function ImagePanel() {

    const selectedFile = React.useRef(null);
    const [selectedImageURL, setSelectedImageURL] = React.useState(null);
    const [invertedImageURL, setInvertedImageURL] = React.useState(null);

    function ResetButton() {
        function handleResetButton() {
            if (selectedImageURL) {
                URL.revokeObjectURL(selectedImageURL);
            }
            if (invertedImageURL) {
                URL.revokeObjectURL(invertedImageURL);
            }
            selectedFile.current = null;
            setSelectedImageURL(null);
            setInvertedImageURL(null);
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
            const response = await apiService.invertImage(formData);
            setInvertedImageURL(URL.createObjectURL(response.data));
        } catch (error) {
            alert(`Ошибка при обработке изображения: ${error}`)
        }
    }

    return (
        <div className="invertImage">
            <h2>
                Инвертирование картинки
            </h2>

            {!selectedFile.current && (
                <div className="upload-section">
                    <input 
                        type="file"
                        onChange={handleFileSelect}
                    />
                </div>
            )}

            {selectedFile.current && (
                <div className="images-section">
                    <div>
                        <div className="image-section">
                            <img src={selectedImageURL} alt="selected"/>
                            <h3>Выбранное изображение</h3>
                        </div>
                        
                        {!invertedImageURL && (
                            <div>
                                <button 
                                    className="process-button"
                                    onClick={handleProcessButton}
                                >
                                    Инвертировать картинку
                                </button>
                                <ResetButton/>
                            </div>
                        )}
                    </div>
                    {invertedImageURL && (
                        <div>
                            <div className="image-section">
                                <img src={invertedImageURL} alt="inverted"/>
                                <h3>Инвертированное изображение</h3>
                            </div>
                            <ResetButton/>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default ImagePanel;
