import React from "react";

const ApplyButton = () => {
  return (
    <a
      href="https://docs.google.com/forms/d/18-bRs3w5W55Y16Wf4fGfzAx89Wx_LtKu9dewgxsb_SQ/viewform"
      target="_blank"
      rel="noopener noreferrer"
      className="apply-button"
      aria-label="Apply to universities"
    >
      <div className="apply-icon">🏛️</div>
      <div className="apply-text">APPLY</div>
    </a>
  );
};

export default ApplyButton;
