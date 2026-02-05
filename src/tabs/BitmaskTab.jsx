import { useState } from 'react';

const WIDTH_OPTIONS = [8, 16, 32];

function clampBit(bit, width) {
  if (bit < 0) return 0;
  if (bit >= width) return width - 1;
  return bit;
}

export default function BitmaskTab() {
  const [width, setWidth] = useState(8);
  const [value, setValue] = useState('0');
  const [bitIndex, setBitIndex] = useState(0);

  const dec = Number.parseInt(value || '0', 10);
  const safeDec = Number.isNaN(dec) ? 0 : dec >>> 0;
  const mask = (1n << BigInt(width)) - 1n;
  const masked = Number(BigInt(safeDec) & mask);

  const bits = masked.toString(2).padStart(width, '0');

  const handleOp = (type) => {
    const idx = clampBit(bitIndex, width);
    const bitMask = 1 << idx;
    let next = masked;
    if (type === 'set') next = masked | bitMask;
    if (type === 'clear') next = masked & ~bitMask;
    if (type === 'toggle') next = masked ^ bitMask;
    setValue(String(next >>> 0));
  };

  const cHex = '0x' + masked.toString(16).toUpperCase();
  const macro = `#define BIT(${bitIndex}) (1U << ${bitIndex})`;

  return (
    <div className="bitmask-tab">
      <div className="controls bitmask-controls">
        <div className="control-group">
          <label>Bit width</label>
          <select
            className="base-select full-width"
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
          >
            {WIDTH_OPTIONS.map((w) => (
              <option key={w} value={w}>
                {w} bit
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label>Giá trị (decimal)</label>
          <input
            type="number"
            className="input-field full-width"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
        </div>

        <div className="control-group">
          <label>Bit thao tác</label>
          <input
            type="number"
            className="input-field full-width"
            value={bitIndex}
            onChange={(e) => setBitIndex(Number(e.target.value) || 0)}
            min={0}
            max={width - 1}
          />
          <div className="bitmask-buttons">
            <button type="button" className="toggle-btn" onClick={() => handleOp('set')}>
              Set
            </button>
            <button type="button" className="toggle-btn" onClick={() => handleOp('clear')}>
              Clear
            </button>
            <button type="button" className="toggle-btn" onClick={() => handleOp('toggle')}>
              Toggle
            </button>
          </div>
        </div>
      </div>

      <div className="bitmask-results">
        <div className="code-block">
          <span className="code-label">Binary</span>
          <code className="code-value base-mono">{bits}</code>
        </div>
        <div className="code-block">
          <span className="code-label">Hex</span>
          <code className="code-value base-mono">{cHex}</code>
        </div>
        <div className="code-block">
          <span className="code-label">Decimal</span>
          <code className="code-value base-mono">{masked}</code>
        </div>
        <div className="code-block">
          <span className="code-label">Macro gợi ý</span>
          <code className="code-value base-mono">{macro}</code>
        </div>
      </div>
    </div>
  );
}

