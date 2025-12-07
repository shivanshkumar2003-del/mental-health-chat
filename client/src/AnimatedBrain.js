import React from "react";

export default function AnimatedBrain() {
  return (
    <div className="brain-container">
      <svg
        viewBox="0 0 200 200"
        className="brain-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left hemisphere */}
        <g className="brain-hemisphere left">
          <path
            d="M 50 100 Q 50 60, 70 50 Q 75 45, 80 50 Q 85 40, 90 50 Q 95 45, 100 55 Q 95 70, 90 85 Q 80 95, 70 100 Q 60 95, 50 100"
            fill="none"
            stroke="rgba(255, 255, 255, 0.8)"
            strokeWidth="1.5"
            className="brain-path"
          />
          <path
            d="M 55 75 Q 60 65, 70 60"
            fill="none"
            stroke="rgba(255, 255, 255, 0.6)"
            strokeWidth="1"
            className="brain-detail"
          />
          <path
            d="M 60 85 Q 68 82, 75 85"
            fill="none"
            stroke="rgba(255, 255, 255, 0.6)"
            strokeWidth="1"
            className="brain-detail"
          />
        </g>

        {/* Right hemisphere */}
        <g className="brain-hemisphere right">
          <path
            d="M 150 100 Q 150 60, 130 50 Q 125 45, 120 50 Q 115 40, 110 50 Q 105 45, 100 55 Q 105 70, 110 85 Q 120 95, 130 100 Q 140 95, 150 100"
            fill="none"
            stroke="rgba(255, 255, 255, 0.8)"
            strokeWidth="1.5"
            className="brain-path"
          />
          <path
            d="M 145 75 Q 140 65, 130 60"
            fill="none"
            stroke="rgba(255, 255, 255, 0.6)"
            strokeWidth="1"
            className="brain-detail"
          />
          <path
            d="M 140 85 Q 132 82, 125 85"
            fill="none"
            stroke="rgba(255, 255, 255, 0.6)"
            strokeWidth="1"
            className="brain-detail"
          />
        </g>

        {/* Center connection */}
        <path
          d="M 95 70 L 105 70 M 95 85 L 105 85 M 95 100 L 105 100"
          stroke="rgba(255, 255, 255, 0.5)"
          strokeWidth="1"
          className="brain-connection"
        />

        {/* Bottom lobes */}
        <g className="brain-lobes">
          <path
            d="M 70 100 Q 65 115, 70 125 Q 75 130, 80 125"
            fill="none"
            stroke="rgba(255, 255, 255, 0.7)"
            strokeWidth="1.5"
            className="brain-path"
          />
          <path
            d="M 130 100 Q 135 115, 130 125 Q 125 130, 120 125"
            fill="none"
            stroke="rgba(255, 255, 255, 0.7)"
            strokeWidth="1.5"
            className="brain-path"
          />
        </g>

        {/* Glowing nodes */}
        <circle cx="75" cy="70" r="1.5" className="brain-node" fill="rgba(255, 255, 255, 0.8)" />
        <circle cx="125" cy="70" r="1.5" className="brain-node" fill="rgba(255, 255, 255, 0.8)" />
        <circle cx="70" cy="100" r="1.5" className="brain-node" fill="rgba(255, 255, 255, 0.8)" />
        <circle cx="130" cy="100" r="1.5" className="brain-node" fill="rgba(255, 255, 255, 0.8)" />
        <circle cx="100" cy="95" r="1.5" className="brain-node" fill="rgba(255, 255, 255, 0.8)" />
      </svg>
    </div>
  );
}
