import { Routes, Route } from 'react-router-dom';
import Header from "./Header";
import IntroText from "./IntroText";
import DescriptionText from "./DescriptionText";
import ConclusionText from "./ConclusionText";

function MainPanel() {
    return (
        <div className="main-content">
            <Header />
            <Routes>
                <Route path="*" element={<IntroText />} />
                <Route path="introduction" element={<IntroText />} />
                <Route path="description" element={<DescriptionText />} />
                <Route path="conclusion" element={<ConclusionText />} />
            </Routes>
        </div>
    );
}

export default MainPanel;
