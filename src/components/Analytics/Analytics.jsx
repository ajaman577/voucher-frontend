import { useEffect, useState } from 'react';
import { useDraggable } from '../../utils/windowManager';
import './Analytics.css';

const Analytics = () => {
  const [points, setPoints] = useState([40, 60, 45, 70, 55, 80, 40, 50, 65, 45]);
  
  // Initialized to the bottom-left quadrant
  const { position, onMouseDown } = useDraggable({ x: 100, y: 550 });

  useEffect(() => {
    const interval = setInterval(() => {
      setPoints(prev => [...prev.slice(1), Math.floor(Math.random() * 50) + 30]);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Map points to SVG coordinates
  const pathData = points.map((p, i) => `${i * 30},${100 - p}`).join(' L ');

  return (
    <section 
      className="window-node analytics-container"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`
      }}
      onMouseDown={onMouseDown}
    >
      <div className="window-header analytics-header">
        <span className="analytics-title">LATENCY_GRAPH_SVG</span>
        <div className="status-badge">
          <span className="blinker"></span> LIVE_DATA
        </div>
      </div>
      
      <div className="analytics-body">
        <div className="graph-wrapper">
          <svg viewBox="0 0 270 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--cyan-bright)" stopOpacity="0.3" />
                <stop offset="100%" stopColor="var(--cyan-bright)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d={`M 0,100 L ${pathData} L 270,100 Z`}
              fill="url(#areaGradient)"
              className="smooth-transition"
            />
            <path
              d={`M 0,${100 - points[0]} L ${pathData}`}
              className="graph-stroke smooth-transition"
            />
          </svg>
        </div>
        
        <div className="analytics-metrics">
          <div className="metric">
            <span className="m-label">PEAK</span>
            <span className="m-value">{Math.max(...points)}ms</span>
          </div>
          <div className="metric">
            <span className="m-label">FLOOR</span>
            <span className="m-value">{Math.min(...points)}ms</span>
          </div>
          <div className="metric">
            <span className="m-label">STABILITY</span>
            <span className="m-value">98.2%</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Analytics;