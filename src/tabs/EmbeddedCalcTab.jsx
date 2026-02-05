import { useState } from 'react';

function parseNumber(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function formatPercent(x) {
  if (!Number.isFinite(x)) return '—';
  return `${x.toFixed(2)}%`;
}

export default function EmbeddedCalcTab() {
  // UART
  const [uartClock, setUartClock] = useState('16000000');
  const [uartBaud, setUartBaud] = useState('9600');
  const [uartMode, setUartMode] = useState('16'); // oversampling: 16 or 8

  const fCpu = parseNumber(uartClock, 16000000);
  const baud = parseNumber(uartBaud, 9600);
  const over = parseNumber(uartMode, 16);

  const uartDiv = over * baud;
  const uartUbr = uartDiv ? Math.round(fCpu / uartDiv - 1) : 0;
  const actualBaud = uartUbr >= 0 ? fCpu / (over * (uartUbr + 1)) : NaN;
  const uartErr = actualBaud ? ((actualBaud - baud) / baud) * 100 : NaN;

  // PWM (simple timer)
  const [pwmClock, setPwmClock] = useState('16000000');
  const [pwmPrescaler, setPwmPrescaler] = useState('64');
  const [pwmFreq, setPwmFreq] = useState('1000');

  const fTimer = parseNumber(pwmClock, 16000000);
  const presc = parseNumber(pwmPrescaler, 64);
  const targetF = parseNumber(pwmFreq, 1000);

  const pwmTopFloat = presc && targetF ? fTimer / (presc * targetF) - 1 : NaN;
  const pwmTop = Number.isFinite(pwmTopFloat) ? Math.max(0, Math.round(pwmTopFloat)) : 0;
  const pwmActual = pwmTop >= 0 ? fTimer / (presc * (pwmTop + 1)) : NaN;
  const pwmErr = pwmActual ? ((pwmActual - targetF) / targetF) * 100 : NaN;

  // ADC
  const [adcBits, setAdcBits] = useState('12');
  const [adcVref, setAdcVref] = useState('3.3');
  const [adcCode, setAdcCode] = useState('2048');
  const [adcVoltage, setAdcVoltage] = useState('1.65');

  const bits = parseNumber(adcBits, 12);
  const vref = parseNumber(adcVref, 3.3);
  const maxCode = bits > 0 && bits <= 24 ? (1 << bits) - 1 : 4095;

  const codeVal = parseNumber(adcCode, 0);
  const clampedCode = Math.min(Math.max(codeVal, 0), maxCode);
  const codeToVolt = maxCode ? (clampedCode / maxCode) * vref : NaN;

  const voltVal = parseNumber(adcVoltage, 0);
  const clampedVolt = Math.min(Math.max(voltVal, 0), vref);
  const voltToCode = vref ? Math.round((clampedVolt / vref) * maxCode) : 0;

  return (
    <div className="embedded-tab">
      <section className="section-card">
        <h3>UART Baudrate (giả sử kiểu AVR)</h3>
        <div className="controls">
          <div className="control-group">
            <label>F_CPU (Hz)</label>
            <input
              type="number"
              className="input-field full-width"
              value={uartClock}
              onChange={(e) => setUartClock(e.target.value)}
            />
          </div>
          <div className="control-group">
            <label>Baud mong muốn</label>
            <input
              type="number"
              className="input-field full-width"
              value={uartBaud}
              onChange={(e) => setUartBaud(e.target.value)}
            />
          </div>
          <div className="control-group">
            <label>Oversampling</label>
            <select
              className="base-select full-width"
              value={uartMode}
              onChange={(e) => setUartMode(e.target.value)}
            >
              <option value="16">Chuẩn (x16)</option>
              <option value="8">Double speed (x8)</option>
            </select>
          </div>
        </div>
        <div className="embedded-results">
          <div className="code-block">
            <span className="code-label">UBRR</span>
            <code className="code-value base-mono">{Number.isFinite(uartUbr) ? uartUbr : '—'}</code>
          </div>
          <div className="code-block">
            <span className="code-label">Baud thực tế</span>
            <code className="code-value base-mono">
              {Number.isFinite(actualBaud) ? Math.round(actualBaud) : '—'}
            </code>
          </div>
          <div className="code-block">
            <span className="code-label">Sai số</span>
            <code className="code-value base-mono">{formatPercent(uartErr)}</code>
          </div>
        </div>
      </section>

      <section className="section-card">
        <h3>PWM / Timer frequency</h3>
        <div className="controls">
          <div className="control-group">
            <label>F_TIMER (Hz)</label>
            <input
              type="number"
              className="input-field full-width"
              value={pwmClock}
              onChange={(e) => setPwmClock(e.target.value)}
            />
          </div>
          <div className="control-group">
            <label>Prescaler</label>
            <input
              type="number"
              className="input-field full-width"
              value={pwmPrescaler}
              onChange={(e) => setPwmPrescaler(e.target.value)}
            />
          </div>
          <div className="control-group">
            <label>Tần số mong muốn (Hz)</label>
            <input
              type="number"
              className="input-field full-width"
              value={pwmFreq}
              onChange={(e) => setPwmFreq(e.target.value)}
            />
          </div>
        </div>
        <div className="embedded-results">
          <div className="code-block">
            <span className="code-label">TOP (ARR)</span>
            <code className="code-value base-mono">{Number.isFinite(pwmTop) ? pwmTop : '—'}</code>
          </div>
          <div className="code-block">
            <span className="code-label">F thực tế</span>
            <code className="code-value base-mono">
              {Number.isFinite(pwmActual) ? pwmActual.toFixed(1) : '—'}
            </code>
          </div>
          <div className="code-block">
            <span className="code-label">Sai số</span>
            <code className="code-value base-mono">{formatPercent(pwmErr)}</code>
          </div>
        </div>
      </section>

      <section className="section-card">
        <h3>ADC (Code ⇄ Voltage)</h3>
        <div className="controls embedded-adc-grid">
          <div className="control-group">
            <label>Độ phân giải (bit)</label>
            <input
              type="number"
              className="input-field full-width"
              value={adcBits}
              onChange={(e) => setAdcBits(e.target.value)}
            />
          </div>
          <div className="control-group">
            <label>Vref (V)</label>
            <input
              type="number"
              className="input-field full-width"
              value={adcVref}
              onChange={(e) => setAdcVref(e.target.value)}
            />
          </div>
        </div>

        <div className="embedded-adc-grid">
          <div className="control-group">
            <label>Code → Voltage</label>
            <input
              type="number"
              className="input-field full-width"
              value={adcCode}
              onChange={(e) => setAdcCode(e.target.value)}
            />
            <div className="code-block embedded-small-block">
              <span className="code-label">Vout</span>
              <code className="code-value base-mono">
                {Number.isFinite(codeToVolt) ? codeToVolt.toFixed(4) : '—'} V
              </code>
            </div>
          </div>

          <div className="control-group">
            <label>Voltage → Code</label>
            <input
              type="number"
              className="input-field full-width"
              value={adcVoltage}
              onChange={(e) => setAdcVoltage(e.target.value)}
            />
            <div className="code-block embedded-small-block">
              <span className="code-label">Code</span>
              <code className="code-value base-mono">{voltToCode}</code>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

