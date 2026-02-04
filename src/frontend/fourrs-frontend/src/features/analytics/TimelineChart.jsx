import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

/**
 * TimelineChart
 *
 * Props:
 * - data: [{ label: ISO_STRING, count: number }]
 * - range: "TODAY" | "WEEK" | "MONTH" | "YEAR"
 *
 * IMPORTANT:
 * - Backend is the single source of truth for time ranges & buckets
 * - Frontend does NOT re-slice or recompute intervals
 */
export default function TimelineChart({ data = [], range }) {

  /**
   * Prepare chart data WITHOUT changing bucket structure.
   * We only format labels for display.
   */
  const processedData = useMemo(() => {
    if (!Array.isArray(data)) return [];

    return data.map((item, index) => {
      const start = new Date(item.label);

      return {
        ...item,
        startDateTime: start,
        displayLabel: formatXAxisLabel(start, range, index, data.length)
      };
    });
  }, [data, range]);

  /**
   * Format X-axis labels based on range
   */
  function formatXAxisLabel(date, range, index, total) {

    if (range === "TODAY") {
      return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
      });
    }

    if (range === "WEEK") {
      return date.toLocaleDateString("en-US", { weekday: "short" });
    }

    if (range === "MONTH") {
      // 15 fixed buckets → show date
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }

    // YEAR → 12 fixed buckets
    return date.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
  }


  /**
   * Tooltip date formatting
   */
  function formatTooltipDate(start) {
    let end;

    if (range === "TODAY") {
      // 2-hour buckets
      end = new Date(start.getTime() + 2 * 60 * 60 * 1000);

      return `${start.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })} – ${end.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })}`;
    }

    if (range === "WEEK") {
      // 1-day buckets
      end = new Date(start);
      end.setDate(end.getDate() + 1);

      return `${start.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
      })} – ${end.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
      })}`;
    }

    if (range === "MONTH") {
      // 15 buckets ≈ 2 days each
      end = new Date(start);
      end.setDate(end.getDate() + 2);

      return `${start.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
      })} – ${end.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
      })}`;
    }

    // YEAR → 12 monthly buckets
    end = new Date(start);
    end.setMonth(end.getMonth() + 1);

    return `${start.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric"
    })} – ${end.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric"
    })}`;
  }


  return (
    <div style={{ height: 300, marginBottom: 32 }}>
      <h3>People Over Time</h3>

      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={processedData}
          margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} />

          <XAxis
            dataKey="displayLabel"
            tick={{ fontSize: 12 }}
          />

          <YAxis allowDecimals={false} />

          <Tooltip
            cursor={{ fill: "rgba(206, 206, 206, 0.2)" }}
            contentStyle={{
              background: "#fff",
              border: "1px solid #ccc",
              borderRadius: "4px"
            }}
            labelFormatter={(label, payload) => {
              if (payload && payload.length > 0) {
                const { startDateTime } = payload[0].payload;
                return formatTooltipDate(startDateTime);
              }
              return label;
            }}
          />

          <Bar
            dataKey="count"
            fill="#8884d8"
            barSize={30}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
