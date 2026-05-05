import React from "react";
import "./Toast.css";

export default function Toast({ message, type = "success", show }) {
  return (
    <div className={`toast ${show ? "show" : ""} ${type}`}>
      <span className="icon">
        {type === "success" ? "✔" : "⚠"}
      </span>
      <span>{message}</span>
    </div>
  );
}