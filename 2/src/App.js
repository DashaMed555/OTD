import './styles.css';
import { BrowserRouter } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MainPanel from './components/MainPanel';

function App() {
  return (
    <BrowserRouter>
      <div className="main-panel">
        <Sidebar />
        <MainPanel />
      </div>
    </BrowserRouter>
  );
}

export default App;
