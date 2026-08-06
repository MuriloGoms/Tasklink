import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const perfomanceData = [
  { day: "Segunda", value: 80 },
  { day: "Terça", value: 43 },
  { day: "Quarta", value: 79 },
  { day: "Quinta", value: 58 },
  { day: "Sexta", value: 79 },
  { day: "Sábado", value: 90 },
  { day: "Domingo", value: 70 },
];
export function PerformanceChart() {
  return (
    <div className=" h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={perfomanceData}
          margin={{ top: 10, right: 5, bottom: 0, left: -20 }}
        >
          <defs>
            <linearGradient
              id="performanceGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#0878ff" stopOpacity={0.65} />
              <stop offset="100%" stopColor="#0878ff" stopOpacity={0.65} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke="#23364d" strokeOpacity={0.45} vertical/>

          <XAxis dataKey={"day"} axisLine={false} tickLine={false} tick={{
            fill: "#cbd5e1",
            fontSize: 12,
          }}
          />

          <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} axisLine={false} tickLine={false} tick={{
            fill: "#94a3b8",
            fontSize: 11,
          }} 
          />

          <Tooltip cursor={{
            stroke: "#3b82f6",
            strokeDasharray: "4 4",
          }}
          contentStyle={{
            backgroundColor: "#08182d",
            border: "1px solid #1e3a5f",
            borderRadius: "8px",
            color: "#ffffff"
          }}
          labelStyle={{
            color: "#94a3b8"
          }}
          />

          <Area
          type="monotone"
          dataKey="value"
          stroke="#1685ff"
          strokeWidth={3}
          fill="url(#performanceGradient)"
          dot={{
            r: 4,
            fill: "#ffffff",
            stroke: "#1684ff",
            strokeWidth: 3,
          }}
          activeDot={{
            r: 6,
            fill: "#ffffff",
            stroke: "#1684ff",
            strokeWidth: 3,
          }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
