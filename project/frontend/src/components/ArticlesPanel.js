function ArticlesPanel() {
    const articles = [
        [
            "https://normativ.kontur.ru/document?moduleId=9&documentId=490624",
            <span>
                ГОСТ Р 52290-2024. 
                Технические средства организации дорожного движения. Знаки дорожные. Общие технические требования. 
                — М.: Росстандарт, 2024.
            </span>
        ],
        [
            "https://cyberleninka.ru/article/n/analiz-osobennostey-algoritmov-mashinnogo-obucheniya-v-avtomatizirovannyh-sistemah-vozhdeniya/viewer", 
            <span>
                Акатьев Я. А., Латыпов А. Р. 
                Анализ особенностей алгоритмов машинного обучения в автоматизированных системах вождения 
                // E-Scio. 
                — 2022. 
                — № 1 (64). 
                — С. 641–655.
            </span>
        ],
        [
            "https://cyberleninka.ru/article/n/sistema-raspoznavaniya-dorozhnyh-znakov-1/viewer", 
            <span>
                Гильманов Т. А. 
                Система распознавания дорожных знаков 
                // Science Time.
                — 2014.
                — № 8 (8).
                — С. 80–85.
            </span>
        ],
        [
            "https://cyberleninka.ru/article/n/algoritm-raspoznavaniya-dorozhnyh-znakov/viewer", 
            <span>
                Енокаев Р. М. 
                Алгоритм распознавания дорожных знаков 
                // Прикладная математика: современные проблемы математики, информатики и моделирования.
                — 2020.
                — № 2.
                — С. 113–117.
            </span>
        ],
        [
            "https://cyberleninka.ru/article/n/detektirovanie-dorozhnyh-znakov-pri-pomoschi-kompyuternogo-zreniya/viewer", 
            <span>
                Медведев М. В., Кирпичников А. П., Синичкина Т. А. 
                Детектирование дорожных знаков при помощи компьютерного зрения 
                // Вестник Казанского технологического университета.
                — 2016.
                — Т. 19.
                — № 18.
                — С. 143–147.
            </span>
        ],
        [
            "https://cyberleninka.ru/article/n/detektirovanie-dorozhnyh-znakov-na-osnove-neyrosetevoy-modeli-yolo/viewer", 
            <span>
                Никитин Д. В., Тараненко И. С., Катаев А. В. 
                Детектирование дорожных знаков на основе нейросетевой модели YOLO // Инженерный вестник Дона.
                — 2023.
                — № 7 (103).
                — С. 91–99.
            </span>
        ],
        [
            "https://pdf.lib.vntu.edu.ua/books/2022/Nikolenko_2018_480.pdf",
            <span>
                Николенко С., Кадурин А., Архангельская Е.
                Глубокое обучение. Погружение в мир нейронных сетей.
                — СПб.: Питер, 2018.
                — 480 с.
            </span>
        ],
        [
            "https://scm.etu.ru/assets/files/2025/sbornik/537-540.pdf", 
            <span>
                Сечин В. О., Аверкин А. Н., Волков Е. Н. 
                Дообучение визуально-языковой модели с помощью метода LoRA для генерации структурированных клинических отчетов по рентгенограммам легких 
                // XXVIII Международная конференция по мягким вычислениям и измерениям (SCM'2025), 28–30 мая 2025, Санкт-Петербург, СПбГЭТУ «ЛЭТИ».
                — 2025.
                — С. 537–540.
            </span>
        ],
        [
            "https://science-engineering.ru/ru/article/view?id=1366", 
            <span>
                Смольянинов В. А., Белов Ю. С. 
                Проектирование программного комплекса обнаружения и распознавания дорожных знаков в потоковом видео 
                // Научное обозрение. Технические науки.
                — 2021.
                — № 4.
                — С. 16–21.
            </span>
        ],
        [
            "https://cyberleninka.ru/article/n/raspoznavanie-dorozhnyh-znakov-s-ispolzovaniem-svertochnoy-neyronnoy-seti/viewer", 
            <span>
                Стахеева А. А., Крайников А. Н., Вяткин Д. А. 
                Распознавание дорожных знаков с использованием сверточной нейронной сети 
                // Международный журнал прикладных наук и технологий «Integral».
                — 2023.
                — № 4.
                — С. 1277–1300.
            </span>
        ],
        [
            "https://cyberleninka.ru/article/n/ispolzovanie-ansamblya-svertochnyh-neyronnyh-setey-dlya-raspoznavaniya-dorozhnyh-znakov/viewer", 
            <span>
                Харченко И. К., Боровской И. Г., Шельмина Е. А. Использование ансамбля
                сверточных нейронных сетей для распознавания дорожных знаков // Вестник Томского государственного университета. Управление, вычислительная техника и информатика.
                — 2022.
                — № 61.
                — С. 88–96.
            </span>
        ],
        [
            "https://computeroptics.ru/KO/PDF/KO40-2/400221.pdf", 
            <span>
                Шахуро В. И., Конушин А. С. 
                Российская база изображений автодорожных знаков 
                // Компьютерная оптика.
                — 2016.
                — Т. 40.
                — № 2.
                — С. 294–300.
            </span>
        ],
        [
            "https://vestnik.astu.org/ru/nauka/article/82550/view", 
            <span>
                Шульга Т. Э., Солопекин Д. А. 
                Распознавание дорожных знаков российского образца с использованием нейронных сетей 
                // Вестник Астраханского государственного технического университета. Серия: Управление, вычислительная техника и информатика.
                — 2024.
                — № 2.
                — С. 85–95.
            </span>
        ],
        [
            "https://computeroptics.ru/KO/PDF/KO37-3/370316.pdf", 
            <span>
                Якимов П. Ю. 
                Предварительная обработка цифровых изображений в системах локализации и распознавания дорожных знаков 
                // Компьютерная оптика.
                — 2013.
                — Т. 37.
                — № 3.
                — С. 401–405.
            </span>
        ],
        [
            "https://www.ultralytics.com/ru/blog/understanding-vision-language-models-and-their-applications", 
            <span>
                Абирами Вина. 
                Понимание моделей vision language и их применения.
            </span>
        ],
        [
            "https://yandex.cloud/ru/blog/vlm-visual-language-models", 
            <span>
                Команда Yandex Cloud. 
                Визуально-лингвистические модели: архитектура, применение и перспективы.
            </span>
        ],
        [
            "https://graphics.cs.msu.ru/projects/traffic-sign-recognition.html", 
            <span>
                Конушин А. С. 
                Traffic sign recognition: набор данных RTSD.
            </span>
        ],
        [
            "https://llmstudio.ru/blog/vlm", 
            <span>
                LLM Studio. 
                Что такое VLM – visual language models (Модели языка и зрения).
            </span>
        ],
    ];

    return (
        <div>
            <h2>
                Научные статьи и обзоры
            </h2>
            <ul className="article-list">
                {articles.map((articleInfo, index) => (
                    <li className="article" key={index}>{index + 1}. <a href={articleInfo[0]} target="_blank" rel="noopener noreferrer">{articleInfo[1]}</a></li>
                ))}
            </ul>
        </div>
    );
}

export default ArticlesPanel;
