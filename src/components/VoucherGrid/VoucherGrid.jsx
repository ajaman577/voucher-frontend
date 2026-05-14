import { useDraggable } from '../../utils/windowManager';
import './VoucherGrid.css';

const VoucherGrid = ({ data }) => {
  // Positioned in the bottom-right quadrant
  const { position, onMouseDown } = useDraggable({ x: 650, y: 480 });

  return (
    <section 
      className="window-node grid-container"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`
      }}
      onMouseDown={onMouseDown}
    >
      <div className="window-header grid-header">
        <span className="grid-title">DATA_HARVEST_LOG</span>
        <div className="grid-stats">
          <span className="count">CAPTURED: {data.length}</span>
        </div>
      </div>

      <div className="grid-body">
        {data.length === 0 ? (
          <div className="empty-state">NO_DATA_AVAILABLE: Start engine to scan...</div>
        ) : (
          <table className="shell-table">
            <thead>
              <tr>
                <th>TOKEN_ID</th>
                <th>PATTERN</th>
                <th>STATUS</th>
                <th>TIMESTAMP</th>
              </tr>
            </thead>
            <tbody>
              {data.map((token, index) => (
                <tr key={`${token.id}-${index}`} className="row-active">
                  <td className="token-id">{token.id}</td>
                  <td>{token.type}</td>
                  <td className="status-cell">
                    <span className="indicator"></span>
                    {token.status}
                  </td>
                  <td className="time-cell">{token.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
};

export default VoucherGrid;