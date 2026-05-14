import './PulseNode.css';

const PulseNode = ({ label, color = '#00ff41' }) => {
  return (
    <div className="pulse-node" style={{ '--node-color': color }}>
      <div className="node-visual">
        <div className="node-ring"></div>
        <div className="node-core"></div>
      </div>
      <span className="node-label">{label}</span>
    </div>
  );
};

export default PulseNode;