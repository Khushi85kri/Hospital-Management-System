import React from "react";

const Card = ({ title, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#fff",
        padding: "25px",
        width: "250px",
        borderRadius: "15px",
        boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
        cursor: "pointer"
      }}
    >
      <h3 style={{ color: "#6a11cb" }}>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default Card;