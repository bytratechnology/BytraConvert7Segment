import { useState } from 'react';

const BASE_OPTIONS = [
  { value: 2, label: 'Binary (2)' },
  { value: 8, label: 'Octal (8)' },
  { value: 10, label: 'Decimal (10)' },
  { value: 16, label: 'Hex (16)' },
];

function sanitizeInput(str) {
  return str.trim().toUpperCase();
}

function validateAndParse(value, base) {
  const v = sanitizeInput(value);
  if (!v) {
    return { decimal: null, error: '' };
  }

  const digits = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.slice(0, base);
  for (const ch of v) {
    if (!digits.includes(ch)) {
      return {
        decimal: null,
        error: `Ký tự "${ch}" không hợp lệ cho cơ số ${base}`,
      };
    }
  }

  const decimal = parseInt(v, base);
  if (Number.isNaN(decimal)) {
    return { decimal: null, error: 'Giá trị không hợp lệ.' };
  }
  return { decimal, error: '' };
}

export default function BaseConvertTab() {
  const [fromBase, setFromBase] = useState(10);
  const [rawValue, setRawValue] = useState('12');

  const { decimal, error } = validateAndParse(rawValue, fromBase);

  const binary = decimal != null ? decimal.toString(2) : '';
  const octal = decimal != null ? decimal.toString(8) : '';
  const decStr = decimal != null ? String(decimal) : '';
  const hex = decimal != null ? decimal.toString(16).toUpperCase() : '';

  return (
    <div className="base-tab">
      <div className="controls base-controls">
        <div className="control-group">
          <label>Giá trị đầu vào</label>
          <input
            type="text"
            className="input-field full-width"
            value={rawValue}
            onChange={(e) => setRawValue(e.target.value)}
            placeholder="Nhập số cần chuyển đổi"
          />
        </div>

        <div className="control-group">
          <label>Cơ số nguồn</label>
          <select
            className="base-select full-width"
            value={fromBase}
            onChange={(e) => setFromBase(parseInt(e.target.value, 10))}
          >
            {BASE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {error && <p className="base-error">{error}</p>}
      </div>

      <div className="base-results">
        <div className="code-block">
          <span className="code-label">Binary (2)</span>
          <code className="code-value base-mono">
            {binary || '—'}
          </code>
        </div>
        <div className="code-block">
          <span className="code-label">Octal (8)</span>
          <code className="code-value base-mono">
            {octal || '—'}
          </code>
        </div>
        <div className="code-block">
          <span className="code-label">Decimal (10)</span>
          <code className="code-value base-mono">
            {decStr || '—'}
          </code>
        </div>
        <div className="code-block">
          <span className="code-label">Hex (16)</span>
          <code className="code-value base-mono">
            {hex || '—'}
          </code>
        </div>
      </div>
    </div>
  );
}

