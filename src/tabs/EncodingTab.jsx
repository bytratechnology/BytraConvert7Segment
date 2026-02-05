import { useState } from 'react';
import { CATHODE_MAP, getAnodeValue } from '../segmentData';

export default function EncodingTab() {
  const [text, setText] = useState('123');
  const [isAnode, setIsAnode] = useState(false);
  const [format, setFormat] = useState('arduino');

  const chars = text.toUpperCase().split('').slice(0, 16);
  const values = chars.map((c) => {
    const cathodeVal = CATHODE_MAP[c] ?? CATHODE_MAP[' '] ?? 0;
    return isAnode ? getAnodeValue(cathodeVal) : cathodeVal;
  });

  const getCode = () => {
    const hexArr = values.map((v) => '0x' + v.toString(16).toUpperCase().padStart(2, '0'));
    switch (format) {
      case 'arduino':
        return `byte seg7[] = { ${hexArr.join(', ')} };`;
      case 'c':
        return `uint8_t seg7[] = { ${hexArr.join(', ')} };`;
      case 'python':
        return `seg7 = [${hexArr.join(', ')}]`;
      case 'raw':
        return hexArr.join(', ');
      default:
        return hexArr.join(', ');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(getCode());
  };

  return (
    <>
      <div className="controls">
        <div className="control-group">
          <label>Chuỗi cần mã hóa (tối đa 16 ký tự)</label>
          <input
            type="text"
            className="input-field full-width"
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 16))}
            placeholder="Nhập: 0-9, A-F..."
            maxLength={16}
          />
        </div>

        <div className="control-group">
          <label>Định dạng code</label>
          <select
            className="base-select full-width"
            value={format}
            onChange={(e) => setFormat(e.target.value)}
          >
            <option value="arduino">Arduino (byte[])</option>
            <option value="c">C (uint8_t[])</option>
            <option value="python">Python (list)</option>
            <option value="raw">Raw (hex, ngăn cách dấu phẩy)</option>
          </select>
        </div>

        <div className="control-group">
          <label>Loại LED</label>
          <div className="toggle-group">
            <button
              className={`toggle-btn ${!isAnode ? 'active' : ''}`}
              onClick={() => setIsAnode(false)}
            >
              Common Cathode
            </button>
            <button
              className={`toggle-btn ${isAnode ? 'active' : ''}`}
              onClick={() => setIsAnode(true)}
            >
              Common Anode
            </button>
          </div>
        </div>
      </div>

      <div className="encoding-output">
        <div className="encoding-header">
          <span className="code-label">Code sinh ra</span>
          <button className="btn-copy" onClick={copyToClipboard}>
            Sao chép
          </button>
        </div>
        <pre className="code-preview">{getCode()}</pre>
      </div>

      <div className="encoding-values">
        <h3>Giá trị từng ký tự</h3>
        <div className="value-grid">
          {chars.map((c, i) => {
            const v = values[i];
            return (
              <div key={i} className="value-item">
                <span className="value-char">{c === ' ' ? '∅' : c}</span>
                <span className="value-hex">0x{v.toString(16).toUpperCase().padStart(2, '0')}</span>
                <span className="value-dec">{v}</span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
