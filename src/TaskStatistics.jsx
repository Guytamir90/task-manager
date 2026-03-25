import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

// קונטיינר של הגרף
// הגרף עצמו
// כל פרוסה בעוגה
// התאמת גרף לגודל מסך
// מקרא
// חלון שמופיע כשעוברים עם העכבר

import styled from "styled-components";

const ChartContainer = styled.div`
  width: 100%;
  height: 350px;
  margin: 20px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
`;
const COLORS = ["#f1aeb5", "#ffd166", "#9fd3a8"];

export default function TaskStatistics({ taskList }) {
  const data = [
    {
      name: "Planned",
      value: taskList.filter((t) => t.status === "planned").length,
    },
    {
      name: "In Progress",
      value: taskList.filter((t) => t.status === "in-progress").length,
    },
    { name: "Done", value: taskList.filter((t) => t.status === "done").length },
  ].filter((item) => item.value > 0);

  const total = taskList.length;

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    outerRadius,
    percent,
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 25;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    return (
      <text
        x={x}
        y={y}
        fill="#333"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
      >
        {(percent * 100).toFixed(0)}%{/* מעגל את האחוזים */}
      </text>
    );
  };

  // הפונקציה אחראית על מיקום הטקסט והכיתוב של הטקסט (אחוזים)

  if (total === 0) return null;

  return (
    <ChartContainer>
      <h3 style={{ color: "#764ba2", marginBottom: "10px" }}>Tasks Overview</h3>

      <ResponsiveContainer width="100%" height="100%">
        {/* מתאים לגודל מסך */}
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={true}
            // הקו שמחבר בין הפרוסה למספר
            label={renderCustomizedLabel}
            //  (המספר) התווית
            outerRadius={100}
            dataKey="value"
            // הערך של כמות המשימות משמש לבניית הגרף
            animationBegin={0}
            animationDuration={1500}
            // זמן שינוי אנימציית הגרף במידה ומשתנים הנתונים
          >
            {data.map((item, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
                stroke="#fff"
                strokeWidth={2}
                // קו בין כל פרוסה
              />
            ))}
          </Pie>
          <Tooltip />
          {/* כשעוברים עם העכבר מופיעים הנתונים */}
          <Legend verticalAlign="bottom" height={36} />
          {/* מקרא בחלק התחתון של העוגה */}
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
