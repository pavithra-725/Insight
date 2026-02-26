import { useState } from "react";
import type { ParsedData } from "@/lib/statistics";
import FileUpload from "@/components/FileUpload";
import DataPreview from "@/components/DataPreview";
import StatisticsPanel from "@/components/StatisticsPanel";
import ChartPanel from "@/components/ChartPanel";
import { FlaskConical, Table2, BarChart3, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  const [data, setData] = useState<ParsedData | null>(null);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-6xl py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <FlaskConical className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-lg font-display font-bold text-foreground leading-none">
                Research ToolKit
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Statistical Analysis & Data Visualization
              </p>
            </div>
          </div>
          {data && <FileUpload onDataLoaded={setData} hasData={true} />}
        </div>
      </header>

      <main className="container max-w-6xl py-8">
        {!data ? (
          <div className="max-w-xl mx-auto mt-16">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-display font-bold text-foreground mb-3">
                Analyze Your Research Data
              </h2>
              <p className="text-muted-foreground leading-relaxed max-w-md mx-auto">
                Upload a CSV file to instantly compute descriptive & inferential statistics and generate publication-ready visualizations.
              </p>
            </div>
            <FileUpload onDataLoaded={setData} hasData={false} />

            <div className="grid grid-cols-3 gap-4 mt-12">
              {[
                { icon: Table2, label: "Data Preview", desc: "Inspect and clean your dataset" },
                { icon: TrendingUp, label: "Statistics", desc: "Mean, t-test, regression & more" },
                { icon: BarChart3, label: "Visualize", desc: "Charts, histograms, scatter plots" },
              ].map(({ icon: Icon, label, desc }) => (
                <div key={label} className="bg-card border rounded-xl p-5 text-center">
                  <Icon className="w-6 h-6 text-accent mx-auto mb-2" />
                  <p className="text-sm font-semibold text-foreground">{label}</p>
                  <p className="text-xs text-muted-foreground mt-1">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <Tabs defaultValue="data" className="space-y-6">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="data" className="gap-1.5">
                <Table2 className="w-3.5 h-3.5" />
                Data
              </TabsTrigger>
              <TabsTrigger value="statistics" className="gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                Statistics
              </TabsTrigger>
              <TabsTrigger value="visualize" className="gap-1.5">
                <BarChart3 className="w-3.5 h-3.5" />
                Visualize
              </TabsTrigger>
            </TabsList>

            <TabsContent value="data">
              <DataPreview data={data} />
            </TabsContent>
            <TabsContent value="statistics">
              <StatisticsPanel data={data} />
            </TabsContent>
            <TabsContent value="visualize">
              <ChartPanel data={data} />
            </TabsContent>
          </Tabs>
        )}
      </main>
    </div>
  );
};

export default Index;
