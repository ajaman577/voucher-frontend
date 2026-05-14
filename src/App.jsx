import { useState, useCallback } from 'react';
import BackgroundScene from './components/BackgroundScene/BackgroundScene';
import AuthForm from './components/AuthForm/AuthForm';
import Terminal from './components/Terminal/Terminal';
import ControlDeck from './components/ControlDeck/ControlDeck';
import VoucherGrid from './components/VoucherGrid/VoucherGrid';
import Analytics from './components/Analytics/Analytics';
import PulseNode from './components/PulseNode/PulseNode';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [focusedId, setFocusedId] = useState('term');
  
  // System State Containers
  const [logs, setLogs] = useState(['[SYSTEM] Kernel 6.1.0-9 initialized.', '[SYSTEM] Ready for uplink.']);
  const [vouchers, setVouchers] = useState([]);

  const bringToFront = (id) => setFocusedId(id);

  // Logic: Adding logs from any component
  const addLog = useCallback((msg) => {
    setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  }, []);

  // Logic: Adding found vouchers to the grid
  const addVoucher = useCallback((token) => {
    setVouchers(prev => [token, ...prev]);
  }, []);

  return (
    <main className="workspace">
      <BackgroundScene />
      
      {!isAuthenticated ? (
        <AuthForm onLoginSuccess={() => setIsAuthenticated(true)} />
      ) : (
        <div className="active-session">
          <div 
            className="window-wrapper" 
            style={{ zIndex: focusedId === 'term' ? 1000 : 10 }}
            onMouseDown={() => bringToFront('term')}
          >
            {/* Pass logs state to Terminal */}
            <Terminal logs={logs} />
          </div>

          <div 
            className="window-wrapper" 
            style={{ zIndex: focusedId === 'deck' ? 1000 : 20 }}
            onMouseDown={() => bringToFront('deck')}
          >
            {/* Pass log triggers to ControlDeck */}
            <ControlDeck onLog={addLog} onFound={addVoucher} />
          </div>

          <div 
            className="window-wrapper" 
            style={{ zIndex: focusedId === 'grid' ? 1000 : 30 }}
            onMouseDown={() => bringToFront('grid')}
          >
            {/* Pass discovered tokens to VoucherGrid */}
            <VoucherGrid data={vouchers} />
          </div>

          <div 
            className="window-wrapper" 
            style={{ zIndex: focusedId === 'graph' ? 1000 : 40 }}
            onMouseDown={() => bringToFront('graph')}
          >
            <Analytics />
          </div>

          <footer className="system-status-bar">
            <div className="status-left">
              <PulseNode label="SYS_KERNEL" color="#00ff41" />
              <PulseNode label="NET_UPLINK" color="#00ffff" />
            </div>
            <div className="status-right">
              <span className="timestamp">{new Date().toLocaleTimeString()}</span>
              <span className="region">LOC_UGANDA_NODE</span>
            </div>
          </footer>
        </div>
      )}
    </main>
  );
}

export default App;