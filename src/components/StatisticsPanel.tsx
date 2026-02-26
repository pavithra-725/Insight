import { useMemo, useState } from "react";
import type { ParsedData, DescriptiveStats } from "@/lib/statistics";
import { computeDescriptiveStats, getNumericValues, pearsonCorrelation, linearRegression, tTest } from "@/lib/statistics";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface StatisticsPanelProps {
  data: ParsedData;
}

const fmt = (n: number) => {
  if (Number.isInteger(n)) return n.toLocaleString();
  return n.toFixed(4);
};

const StatCard = ({ label, value }: { label: string; value: string }) => (
  <div className="bg-secondary/50 rounded-lg p-3">
    <p className="text-xs text-muted-foreground mb-0.5">{label}</p>
    <p className="text-sm font-semibold font-mono-code text-foreground">{value}</p>
  </div>
);

const StatisticsPanel = ({ data }: StatisticsPanelProps) => {
  const numericCols = data.columns.filter((c) => c.type === "number");
  const [selectedCol, setSelectedCol] = useState(numericCols[0]?.name || "");
  const [colX, setColX] = useState(numericCols[0]?.name || "");
  const [colY, setColY] = useState(numericCols[1]?.name || numericCols[0]?.name || "");

  const stats: DescriptiveStats | null = useMemo(() => {
    const col = data.columns.find((c) => c.name === selectedCol);
    if (!col) return null;
    return computeDescriptiveStats(getNumericValues(col.values));
  }, [selectedCol, data]);

  const inferential = useMemo(() => {
    const cx = data.columns.find((c) => c.name === colX);
    const cy = data.columns.find((c) => c.name === colY);
    if (!cx || !cy) return null;
    const xVals = getNumericValues(cx.values);
    const yVals = getNumericValues(cy.values);
    return {
      correlation: pearsonCorrelation(xVals, yVals),
      regression: linearRegression(xVals, yVals),
      tTest: tTest(xVals, yVals),
    };
  }, [colX, colY, data]);

  if (numericCols.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        No numeric columns found in your data.
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <Tabs defaultValue="descriptive">
        <div className="flex items-center gap-3 mb-4">
          <BarChart3 className="w-4 h-4 text-accent" />
          <h3 className="font-semibold text-foreground">Statistical Analysis</h3>
          <TabsList className="ml-auto">
            <TabsTrigger value="descriptive">Descriptive</TabsTrigger>
            <TabsTrigger value="inferential">Inferential</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="descriptive" className="mt-0">
          <div className="mb-4">
            <Select value={selectedCol} onValueChange={setSelectedCol}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select column" />
              </SelectTrigger>
              <SelectContent>
                {numericCols.map((c) => (
                  <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {stats && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              <StatCard label="Count" value={fmt(stats.count)} />
              <StatCard label="Mean" value={fmt(stats.mean)} />
              <StatCard label="Median" value={fmt(stats.median)} />
              <StatCard label="Mode" value={stats.mode.length > 0 ? stats.mode.map(fmt).join(", ") : "N/A"} />
              <StatCard label="Std Deviation" value={fmt(stats.stdDev)} />
              <StatCard label="Variance" value={fmt(stats.variance)} />
              <StatCard label="Min" value={fmt(stats.min)} />
              <StatCard label="Max" value={fmt(stats.max)} />
              <StatCard label="Range" value={fmt(stats.range)} />
              <StatCard label="Q1 (25th)" value={fmt(stats.q1)} />
              <StatCard label="Q3 (75th)" value={fmt(stats.q3)} />
            </div>
          )}
        </TabsContent>

        <TabsContent value="inferential" className="mt-0">
          <div className="flex gap-3 mb-4 flex-wrap">
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Variable X</label>
              <Select value={colX} onValueChange={setColX}>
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
            <div>
              <label className="text-xs text-muted-foreground mb-1 block">Variable Y</label>
              <Select value={colY} onValueChange={setColY}>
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
          </div>
          {inferential && (
            <div className="space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-3.5 h-3.5 text-accent" />
                  <span className="text-sm font-medium">Correlation & Regression</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <StatCard label="Pearson r" value={fmt(inferential.correlation)} />
                  <StatCard label="R²" value={fmt(inferential.regression.rSquared)} />
                  <StatCard label="Slope" value={fmt(inferential.regression.slope)} />
                  <StatCard label="Intercept" value={fmt(inferential.regression.intercept)} />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <BarChart3 className="w-3.5 h-3.5 text-accent" />
                  <span className="text-sm font-medium">Independent t-Test</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <StatCard label="t-Statistic" value={fmt(inferential.tTest.tStat)} />
                  <StatCard label="Degrees of Freedom" value={fmt(inferential.tTest.degreesOfFreedom)} />
                </div>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default StatisticsPanel;
