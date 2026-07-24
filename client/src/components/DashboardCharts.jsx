import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#f59e0b",
  "#10b981",
  "#6b7280",
];

export default function DashboardCharts({ candidates }) {

  const stageCounts = {
    Applied: 0,
    Screening: 0,
    Interview: 0,
    Offer: 0,
    Hired: 0,
  };

  candidates.forEach((candidate) => {
    if (stageCounts[candidate.stage] !== undefined) {
      stageCounts[candidate.stage]++;
    }
  });

  const data = Object.entries(stageCounts).map(
    ([stage, count]) => ({
      stage,
      count,
    })
  );

  return (
    <div className="grid lg:grid-cols-2 gap-6 mb-8">

      {/* Bar Chart */}

      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">

        <h2 className="text-xl font-bold mb-4">
          Candidates by Stage
        </h2>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="stage" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="count"
              fill="#2563eb"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* Pie Chart */}

      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-6">

        <h2 className="text-xl font-bold mb-4">
          Hiring Pipeline
        </h2>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <PieChart>

            <Pie
              data={data}
              dataKey="count"
              nameKey="stage"
              outerRadius={100}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.stage}
                  fill={
                    COLORS[index % COLORS.length]
                  }
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}