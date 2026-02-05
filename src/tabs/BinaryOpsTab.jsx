import { useState } from 'react';

const OPS = [
  { value: 'add', label: 'Cộng (A + B)' },
  { value: 'sub', label: 'Trừ (A - B)' },
  { value: 'and', label: 'AND (A & B)' },
  { value: 'or', label: 'OR (A | B)' },
  { value: 'xor', label: 'XOR (A ^ B)' },
];

function parseBinary(str) {
  const s = str.trim();
  if (!s) return 0;
  if (!/^[01]+$/.test(s)) return NaN;
  return parseInt(s, 2);
}

export default function BinaryOpsTab() {
  const [a, setA] = useState('1010');
  const [b, setB] = useState('0011');
  const [op, setOp] = useState('add');

  const decA = parseBinary(a);
  const decB = parseBinary(b);

  let error = '';
  if (Number.isNaN(decA)) error = 'A chỉ được chứa 0 hoặc 1.';
  else if (Number.isNaN(decB)) error = 'B chỉ được chứa 0 hoặc 1.';

  let decRes = null;
  if (!error) {
    switch (op) {
      case 'add':
        decRes = decA + decB;
        break;
      case 'sub':
        decRes = decA - decB;
        break;
      case 'and':
        decRes = decA & decB;
        break;
      case 'or':
        decRes = decA | decB;
        break;
      case 'xor':
        decRes = decA ^ decB;
        break;
      default:
        decRes = decA + decB;
    }
  }

  let binRes = '';
  let hexRes = '';
  let decResStr = '';

  if (!error && decRes !== null) {
    if (decRes < 0) {
      const mag = Math.abs(decRes);
      binRes = '-' + mag.toString(2);
      hexRes = '-' + mag.toString(16).toUpperCase();
      decResStr = String(decRes);
    } else {
      binRes = decRes.toString(2);
      hexRes = decRes.toString(16).toUpperCase();
      decResStr = String(decRes);
    }
  }

  return (
    <div className="binary-tab">
      <div className="controls binary-controls">
        <div className="control-group">
          <label>Toán hạng A (nhị phân)</label>
          <input
            type="text"
            className="input-field full-width"
            value={a}
            onChange={(e) => setA(e.target.value.replace(/[^01]/g, ''))}
            placeholder="Ví dụ: 1010"
          />
        </div>
        <div className="control-group">
          <label>Toán hạng B (nhị phân)</label>
          <input
            type="text"
            className="input-field full-width"
            value={b}
            onChange={(e) => setB(e.target.value.replace(/[^01]/g, ''))}
            placeholder="Ví dụ: 0011"
          />
        </div>
        <div className="control-group">
          <label>Phép toán</label>
          <select
            className="base-select full-width"
            value={op}
            onChange={(e) => setOp(e.target.value)}
          >
            {OPS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
        {error && <p className="binary-error">{error}</p>}
      </div>

      <div className="binary-results">
        <div className="code-block">
          <span className="code-label">Kết quả (nhị phân)</span>
          <code className="code-value base-mono">{binRes || '—'}</code>
        </div>
        <div className="code-block">
          <span className="code-label">Decimal</span>
          <code className="code-value base-mono">{decResStr || '—'}</code>
        </div>
        <div className="code-block">
          <span className="code-label">Hex</span>
          <code className="code-value base-mono">{hexRes || '—'}</code>
        </div>
      </div>
    </div>
  );
}

