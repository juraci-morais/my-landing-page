import React from "react";

function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{ padding: "10px 20px", background: "#4f46e5", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
    >
      {children}
    </button>
  );
}

export default Button;