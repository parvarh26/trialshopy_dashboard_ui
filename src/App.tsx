import { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import ProjectsGrid from './components/ProjectsGrid';
import ClientsGrid from './components/ClientsGrid'; // We will create this

function App() {
  const [activePage, setActivePage] = useState('projects'); // 'projects' | 'clients'

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} onNavigate={setActivePage} />
      <div className="main-content">
        <Header activePage={activePage} />
        <main className="page-content">
          {activePage === 'projects' && <ProjectsGrid />}
          {activePage === 'clients' && <ClientsGrid />}
        </main>
      </div>
    </div>
  );
}

export default App;
