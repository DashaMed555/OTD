import './styles.css';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import PageTracker from './components/PageTracker';
import Sidebar from './components/Sidebar';
import MainPanel from './components/MainPanel';

function App() {
  return (
    <BrowserRouter>
      <PageTracker />
        <div className="main-panel">
          <Sidebar />
          <MainPanel />
        </div>
    </BrowserRouter>
  );
}

export default App;
