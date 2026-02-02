import React from 'react';

export default function SummaryCards({ data, onCardClick }) {
  const items = [
    { label: "Last 24 Hours", value: data.today, color: "#e3f2fd", textColor: "#1565c0", period: "24h" },
    { label: "This Week", value: data.week, color: "#e8f5e9", textColor: "#2e7d32", period: "week" },
    { label: "This Month", value: data.month, color: "#fff3e0", textColor: "#ef6c00", period: "month" },
    { label: "This Year", value: data.year, color: "#f3e5f5", textColor: "#7b1fa2", period: "year" },
    { label: "Total Donations", value: data.total, color: "#fafafa", textColor: "#424242" }
  ];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "16px", marginBottom: "24px" }}>
      {items.map(item => (
        <div
          key={item.label}
          style={{
            padding: "20px",
            backgroundColor: item.color,
            borderRadius: "12px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
            textAlign: "center",
            transition: "transform 0.2s",
            cursor: item.period ? "pointer" : "default"
          }}
          onClick={() => item.period && onCardClick(item.period)}
        >
          <div style={{ fontSize: "14px", color: "#666", marginBottom: "8px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
            {item.label}
          </div>
          <div style={{ fontSize: "28px", fontWeight: "bold", color: item.textColor }}>
            {item.value}
          </div>
        </div>
      ))}
    </div>
  );
}
