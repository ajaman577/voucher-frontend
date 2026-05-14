import { useEffect, useRef } from 'react';
import { useDraggable } from '../../utils/windowManager';
import './Terminal.css';

const Terminal = ({ logs }) => {
  const scrollRef = useRef();
  const { position, onMouseDown } = useDraggable({ x: 50, y: 50 });

  // Auto-scroll logic: ensures the latest system activity is always visible
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <section 
      className="window-node terminal-container"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`
      }}
      onMouseDown={onMouseDown}
    >
      <div className="window-header terminal-header">
        <span className="terminal-title">BASH_VOUCHER_SCANNER</span>
        <div className="window-controls">
          <span className="dot exit"></span>
          <span className="dot min"></span>
          <span className="dot max"></span>
        </div>
      </div>
      
      <div className="terminal-body" ref={scrollRef}>
        <div className="system-banner">
          WISP_USER OS v1.0.4 (kernel-arm64)
          <br />
          Authorized access only.
        </div>
        
        {logs.map((log, i) => (
          <div key={i} className="log-entry">
            <span className="prompt">root@wisp:~#</span>
            <span className="text">{log}</span>
          </div>
        ))}
        
        <div className="log-entry current">
          <span className="prompt">root@wisp:~#</span>
          <span className="cursor">█</span>
        </div>
      </div>
    </section>
  );
};

export default Terminal;