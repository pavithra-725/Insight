import { useState, useMemo } from "react";
import type { ParsedData } from "@/lib/statistics";
import { getNumericValues } from "@/lib/statistics";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, BarChart as ReBarChart, ScatterChart, Scatter, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { BarChart3 } from "lucide-react";

type ChartType = "bar" | "line" | "scatter" | "pie" | "histogram";

interface ChartPanelProps {
  data: ParsedData;
}

const CHART_COLORS = [
  "hsl(220, 60%, 50%)",
  "hsl(175, 55%, 40%)",
  "hsl(340, 65%, 55%)",
  "hsl(35, 85%, 55%)",
  "hsl(270, 50%, 55%)",
  "hsl(150, 50%, 45%)",
  "hsl(10, 70%, 55%)",
  "hsl(200, 70%, 50%)",
];

const ChartPanel = ({ data }: ChartPanelProps) => {
  const numericCols = data.columns.filter((c) => c.type === "number");
  const allCols = data.columns;

  const [chartType, setChartType] = useState<ChartType>("bar");
  const [xCol, setXCol] = useState(allCols[0]?.name || "");
  const [yCol, setYCol] = useState(numericCols[0]?.name || "");

  const chartData = useMemo(() => {
    if (chartType === "histogram") {
      const col = data.columns.find((c) => c.name === yCol);
      if (!col) return [];
      const vals = getNumericValues(col.values);
      if (vals.length === 0) return [];
      const min = Math.min(...vals);
      const max = Math.max(...vals);
      const binCount = Math.min(20, Math.ceil(Math.sqrt(vals.length)));
      const binWidth = (max - min) / binCount || 1;
      const bins = Array.from({ length: binCount }, (_, i) => ({
        range: `${(min + i * binWidth).toFixed(1)}`,
        count: 0,
      }));
      vals.forEach((v) => {
        const idx = Math.min(Math.floor((v - min) / binWidth), binCount - 1);
        bins[idx].count++;
      });
      return bins;
    }

    if (chartType === "pie") {
      const col = data.columns.find((c) => c.name === xCol);
      if (!col) return [];
      const freq = new Map<string, number>();
      col.values.forEach((v) => {
        const key = String(v ?? "null");
        freq.set(key, (freq.get(key) || 0) + 1);
      });
      return [...freq.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10)
        .map(([name, value]) => ({ name, value }));
    }

    return data.rows.slice(0, 200).map((row) => ({
      x: row[xCol],
      y: typeof row[yCol] === "number" ? row[yCol] : parseFloat(String(row[yCol])),
    }));
  }, [chartType, xCol, yCol, data]);

  const renderChart = () => {
    switch (chartType) {
      case "bar":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <ReBarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 25%, 89%)" />
              <XAxis dataKey="x" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(214, 25%, 89%)" }} />
              <Bar dataKey="y" fill={CHART_COLORS[0]} radius={[4, 4, 0, 0]} name={yCol} />
            </ReBarChart>
          </ResponsiveContainer>
        );
      case "line":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 25%, 89%)" />
              <XAxis dataKey="x" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(214, 25%, 89%)" }} />
              <Line type="monotone" dataKey="y" stroke={CHART_COLORS[1]} strokeWidth={2} dot={{ r: 3 }} name={yCol} />
            </LineChart>
          </ResponsiveContainer>
        );
      case "scatter":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 25%, 89%)" />
              <XAxis dataKey="x" name={xCol} tick={{ fontSize: 11 }} />
              <YAxis dataKey="y" name={yCol} tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(214, 25%, 89%)" }} />
              <Scatter data={chartData} fill={CHART_COLORS[2]} />
            </ScatterChart>
          </ResponsiveContainer>
        );
      case "pie":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} label>
                {chartData.map((_, i) => (
                  <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(214, 25%, 89%)" }} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );
      case "histogram":
        return (
          <ResponsiveContainer width="100%" height={350}>
            <ReBarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 25%, 89%)" />
              <XAxis dataKey="range" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid hsl(214, 25%, 89%)" }} />
              <Bar dataKey="count" fill={CHART_COLORS[4]} radius={[4, 4, 0, 0]} />
            </ReBarChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-4 h-4 text-accent" />
        <h3 className="font-semibold text-foreground">Data Visualization</h3>
      </div>

      <div className="flex gap-3 mb-6 flex-wrap">
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Chart Type</label>
          <Select value={chartType} onValueChange={(v) => setChartType(v as ChartType)}>
            <SelectTrigger className="w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bar">Bar Chart</SelectItem>
              <SelectItem value="line">Line Graph</SelectItem>
              <SelectItem value="scatter">Scatter Plot</SelectItem>
              <SelectItem value="pie">Pie Chart</SelectItem>
              <SelectItem value="histogram">Histogram</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {chartType !== "histogram" && (
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">
              {chartType === "pie" ? "Category" : "X Axis"}
            </label>
            <Select value={xCol} onValueChange={setXCol}>
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {allCols.map((c) => (
                  <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
        {chartType !== "pie" && (
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">
              {chartType === "histogram" ? "Column" : "Y Axis"}
            </label>
            <Select value={yCol} onValueChange={setYCol}>
              <SelectTrigger className="w-44">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {numericCols.map((c) => (
                  <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      <div className="bg-card rounded-lg border p-4">
        {renderChart()}
      </div>
    </div>
  );
};

export default ChartPanel;
