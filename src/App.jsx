import { useState } from 'react';
import SevenSegmentTab from './tabs/SevenSegmentTab';
import EncodingTab from './tabs/EncodingTab';
import BaseConvertTab from './tabs/BaseConvertTab';
import BinaryOpsTab from './tabs/BinaryOpsTab';
import BitmaskTab from './tabs/BitmaskTab';
import EmbeddedCalcTab from './tabs/EmbeddedCalcTab';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('seven');

  return (
    <div className="app">
      <header className="header">
        <h1>Bytra Convert 7 Segments</h1>
        <p className="subtitle">
          Công cụ LED 7 đoạn, sinh mã và chuyển đổi cơ số cho học viên Bytra Academy
        </p>
      </header>

      <nav className="tabs">
        <button
          className={`tab-btn ${activeTab === 'seven' ? 'active' : ''}`}
          onClick={() => setActiveTab('seven')}
        >
          LED 7 đoạn
        </button>
        <button
          className={`tab-btn ${activeTab === 'encoding' ? 'active' : ''}`}
          onClick={() => setActiveTab('encoding')}
        >
          Mã hoá / Code
        </button>
        <button
          className={`tab-btn ${activeTab === 'base' ? 'active' : ''}`}
          onClick={() => setActiveTab('base')}
        >
          Chuyển đổi cơ số
        </button>
        <button
          className={`tab-btn ${activeTab === 'binary' ? 'active' : ''}`}
          onClick={() => setActiveTab('binary')}
        >
          Phép tính nhị phân
        </button>
        <button
          className={`tab-btn ${activeTab === 'bitmask' ? 'active' : ''}`}
          onClick={() => setActiveTab('bitmask')}
        >
          Bitmask / Flag
        </button>
        <button
          className={`tab-btn ${activeTab === 'embedded' ? 'active' : ''}`}
          onClick={() => setActiveTab('embedded')}
        >
          UART / PWM / ADC
        </button>
      </nav>

      <main className="main">
        <div className="tab-content">
          {activeTab === 'seven' && <SevenSegmentTab />}
          {activeTab === 'encoding' && <EncodingTab />}
          {activeTab === 'base' && <BaseConvertTab />}
          {activeTab === 'binary' && <BinaryOpsTab />}
          {activeTab === 'bitmask' && <BitmaskTab />}
          {activeTab === 'embedded' && <EmbeddedCalcTab />}
        </div>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Bytra Academy • Kien Duong Trung • 096838463</p>
      </footer>
    </div>
  );
}

export default App;
