function DescriptionText() {
    return (
        <div className="description">
            <h2>
                Описание
            </h2>

            <p>
                <span>
                    <b>VLM (Vision-Language Model) </b>— это тип искусственного интеллекта, который понимает и связывает информацию из двух модальностей: 
                    зрения (визуальные данные) и языка (текст).
                </span>
            </p>

            <p>
                <span>
                    Проще говоря, это модель, которая "видит" изображения или видео и "понимает" их содержание на уровне, достаточном для осмысленного общения с 
                    человеком на естественном языке.
                </span>
            </p>

            <p>
                <span>
                    Если большие языковые модели (LLM), такие как GPT, работают только с текстом, то VLM — это "LLM с глазами и способностью к рассуждению" о том, 
                    что она видит.
                </span>
            </p>

            <div>
                <h2>
                    Визуальные языковые модели (VLM)
                </h2>
                <ul>
                    <li>PaliGemma2</li>
                    <li>Florence2</li>
                    <li>moondream2</li>
                    <li>Qwen</li>
                </ul>
            </div>
    
            <div>
                <h2>
                    Характеристики перечисленных VLM
                </h2>

                <table>
                    <thead>
                        <tr>
                            <th></th>
                            <th>PaliGemma2</th>
                            <th>Florence2</th>
                            <th>moondream2</th>
                            <th>Qwen</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th>ID модели на HF</th>
                            <td>google/paligemma2-3b-mix-224</td>
                            <td>microsoft/Florence-2-base</td>
                            <td>vikhyatk/moondream2</td>
                            <td>Qwen/Qwen2.5-VL-3B-Instruct</td>
                        </tr>
                        <tr>
                            <th>Параметры</th>
                            <td>3B</td>
                            <td>0.2B</td>
                            <td>2B</td>
                            <td>4B</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default DescriptionText;
