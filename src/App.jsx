import { useState, useCallback } from 'react';
import SevenSegmentDisplay from './components/SevenSegmentDisplay';
import {
  CATHODE_MAP,
  getAnodeValue,
  SEGMENT_NAMES,
} from './segmentData';
import './App.css';

const VALID_CHARS = Object.keys(CATHODE_MAP).filter((c) => c !== ' ');

function App() {
  const [inputChar, setInputChar] = useState('0');
  const [isAnode, setIsAnode] = useState(false);
  const [showDp, setShowDp] = useState(false);
  const [customValue, setCustomValue] = useState(null);

  const cathodeVal = customValue !== null ? customValue : (CATHODE_MAP[inputChar] ?? 0);
  const displayVal = isAnode ? getAnodeValue(cathodeVal) : cathodeVal;
  const effectiveVal = showDp ? (displayVal | 0x01) : displayVal; // dp is bit 0

  const binaryStr = effectiveVal.toString(2).padStart(8, '0').split('').reverse().join('');
  const hexStr = '0x' + effectiveVal.toString(16).toUpperCase().padStart(2, '0');

  const handleSegmentClick = useCallback(
    (index) => {
      const mask = 1 << index;
      const base = customValue ?? CATHODE_MAP[inputChar] ?? 0;
      const baseVal = isAnode ? getAnodeValue(base) : base;
      const newVal = baseVal ^ mask;
      const backToCathode = isAnode ? (0xFF ^ newVal) : newVal;
      setCustomValue(backToCathode & 0xFF);
    },
    [inputChar, isAnode, customValue]
  );

  const resetCustom = () => setCustomValue(null);

  return (
    <div className="app">
      <header className="header">
        <h1>Bytra Convert 7 Segments</h1>
        <p className="subtitle">Chuyển đổi mã LED 7 đoạn • Binary • Hex</p>
      </header>

      <main className="main">
        <div className="display-section">
          <SevenSegmentDisplay
            value={effectiveVal}
            isAnode={isAnode}
            showDp={showDp}
            onSegmentClick={handleSegmentClick}
          />
          {customValue !== null && (
            <button className="btn-reset" onClick={resetCustom}>
              Đặt lại
            </button>
          )}
        </div>

        <div className="controls">
          <div className="control-group">
            <label>Ký tự</label>
            <div className="char-grid">
              {VALID_CHARS.map((c) => (
                <button
                  key={c}
                  className={`char-btn ${inputChar === c ? 'active' : ''}`}
                  onClick={() => {
                    setInputChar(c);
                    setCustomValue(null);
                  }}
                >
                  {c === ' ' ? '∅' : c}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <label>Loại LED</label>
            <div className="toggle-group">
              <button
                className={`toggle-btn ${!isAnode ? 'active' : ''}`}
                onClick={() => {
                  setIsAnode(false);
                  setCustomValue(null);
                }}
              >
                Common Cathode
              </button>
              <button
                className={`toggle-btn ${isAnode ? 'active' : ''}`}
                onClick={() => {
                  setIsAnode(true);
                  setCustomValue(null);
                }}
              >
                Common Anode
              </button>
            </div>
            <p className="hint">
              {isAnode
                ? 'Anode: 0 = sáng, 1 = tắt (logic đảo)'
                : 'Cathode: 1 = sáng, 0 = tắt'}
            </p>
          </div>

          <div className="control-group">
            <label>
              <input
                type="checkbox"
                checked={showDp}
                onChange={(e) => setShowDp(e.target.checked)}
              />
              Bật dấu chấm (DP)
            </label>
          </div>
        </div>

        <div className="code-output">
          <div className="code-block">
            <span className="code-label">Binary (8-bit)</span>
            <code className="code-value binary">
              {binaryStr}
              <span className="bit-labels">
                {SEGMENT_NAMES.map((s) => (
                  <span key={s} className="bit-label">
                    {s}
                  </span>
                ))}
              </span>
            </code>
          </div>
          <div className="code-block">
            <span className="code-label">Hex</span>
            <code className="code-value hex">{hexStr}</code>
          </div>
          <div className="code-block">
            <span className="code-label">Decimal</span>
            <code className="code-value">{effectiveVal}</code>
          </div>
        </div>

        <div className="segment-table">
          <h3>Bảng ánh xạ đoạn</h3>
          <table>
            <thead>
              <tr>
                <th>Bit</th>
                <th>Đoạn</th>
                <th>Vị trí</th>
              </tr>
            </thead>
            <tbody>
              {SEGMENT_NAMES.map((name, i) => (
                <tr key={name}>
                  <td>{i}</td>
                  <td><strong>{name}</strong></td>
                  <td>
                    {name === 'a' && 'Ngang trên'}
                    {name === 'b' && 'Dọc phải trên'}
                    {name === 'c' && 'Dọc phải dưới'}
                    {name === 'd' && 'Ngang dưới'}
                    {name === 'e' && 'Dọc trái dưới'}
                    {name === 'f' && 'Dọc trái trên'}
                    {name === 'g' && 'Ngang giữa'}
                    {name === 'dp' && 'Dấu chấm'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} Bytra Academy • Kien Duong Trung • 096838463</p>
      </footer>
    </div>
  );
}

export default App;
