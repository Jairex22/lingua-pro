import React from "react";

interface Props {
  progress: number; // 0 - 100
}

const ProgressBar: React.FC<Props> = ({ progress }) => {
  return (
    <div style={{ width: "100%", background: "#eee", borderRadius: "8px" }}>
      <div
        style={{
          width: `${progress}%`,
          background: "#4facfe",
          height: "10px",
          borderRadius: "8px",
          transition: "0.3s"
        }}
      />
    </div>
  );
};

export default ProgressBar;