import { useState, useRef } from 'react';
import { useDraggable } from '../../utils/windowManager';
import './ControlDeck.css';

const ControlDeck = ({ onLog, onFound }) => {
  const [params, setParams] = useState({
    threads: 4,
    delay: 500,
    complexity: 'AlphaNumeric'
  });
  const [isScanning, setIsScanning] = useState(false);
  const scanTimer = useRef(null);

  const { position, onMouseDown } = useDraggable({ x: 650, y: 50 });

  const toggleScan = () => {
    if (isScanning) {
      clearInterval(scanTimer.current);
      setIsScanning(false);
      onLog("HALT_SIGNAL_SENT: Scanning process terminated.");
    } else {
      setIsScanning(true);
      onLog(`INIT_SCAN: ${params.threads} threads deployed at ${params.delay}ms.`);
      
      scanTimer.current = setInterval(() => {
        // Logic simulation for finding a voucher
        const hit = Math.random() > 0.88; 
        if (hit) {
          const newID = Math.random().toString(36).substring(2, 6).toUpperCase();
          onLog(`HIT_DETECTED: Captured token [${newID}]`);
          onFound({
            id: newID,
            type: params.complexity,
            status: 'ACTIVE',
            time: new Date().toLocaleTimeString()
          });
        } else {
          onLog(`PROBING: Request sent via thread_${Math.floor(Math.random() * params.threads)}`);
        }
      }, params.delay);
    }
  };

  return (
    <section 
      className="window-node deck-container"
      style={{ left: `${position.x}px`, top: `${position.y}px` }}
      onMouseDown={onMouseDown}
    >
      <div className="window-header deck-header">
        <span className="deck-title">CNTRL_DECK_V2.0</span>
        <div className="system-led-group">
          <span className={`led ${isScanning ? 'pulse' : ''}`}></span>
          <span className="led-text">{isScanning ? 'RUNNING' : 'IDLE'}</span>
        </div>
      </div>

      <div className="deck-body">
        <div className="ctrl-input-group">
          <div className="label-bar">
            <label>PARALLEL_THREADS</label>
            <span className="val-display">{params.threads}</span>
          </div>
          <input 
            type="range" min="1" max="16" 
            value={params.threads}
            disabled={isScanning}
            onChange={(e) => setParams({...params, threads: e.target.value})}
            className="shell-range"
          />
        </div>

        <div className="ctrl-input-group">
          <div className="label-bar">
            <label>SCAN_DELAY_MS</label>
            <span className="val-display">{params.delay}</span>
          </div>
          <input 
            type="range" min="100" max="2000" step="100"
            value={params.delay}
            disabled={isScanning}
            onChange={(e) => setParams({...params, delay: e.target.value})}
            className="shell-range"
          />
        </div>

        <div className="pattern-selector">
          <label className="section-label">VOUCHER_PATTERN</label>
          <div className="pattern-grid">
            {['Numeric', 'Alpha', 'AlphaNumeric'].map(mode => (
              <button 
                key={mode}
                disabled={isScanning}
                className={`pattern-btn ${params.complexity === mode ? 'active' : ''}`}
                onClick={() => setParams({...params, complexity: mode})}
              >
                {mode.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="deck-footer">
        <button 
          className={`btn-exec ${isScanning ? 'active' : ''}`} 
          onClick={toggleScan}
        >
          {isScanning ? 'STOP_ENGINE' : 'START_ENGINE'}
        </button>
      </div>
    </section>
  );
};

export default ControlDeck;