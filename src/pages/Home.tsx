import { useNavigate } from "react-router-dom";
import {
  FlaskConical,
  ArrowRight,
  Zap,
  Shield,
  BarChart3,
  TrendingUp,
  Table2,
  CheckCircle2,
  XCircle,
  Brain,
  Clock,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Zap,
    title: "Instant Analysis",
    desc: "Upload your CSV and get descriptive & inferential statistics computed in seconds — no coding required.",
  },
  {
    icon: BarChart3,
    title: "Rich Visualizations",
    desc: "Generate bar charts, scatter plots, histograms, pie charts, and line graphs from your data instantly.",
  },
  {
    icon: Brain,
    title: "Smart Detection",
    desc: "Automatic column type detection differentiates numeric and categorical data for accurate analysis.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    desc: "All processing happens in your browser. Your research data never leaves your device.",
  },
  {
    icon: Clock,
    title: "Zero Setup",
    desc: "No installation, no accounts, no configuration. Open the app and start analyzing immediately.",
  },
  {
    icon: DollarSign,
    title: "Completely Free",
    desc: "Full-featured statistical toolkit with no subscriptions, no paywalls, and no hidden costs.",
  },
];

const comparisonRows = [
  { feature: "No Installation Required", us: true, spss: false, excel: false, r: false },
  { feature: "Free to Use", us: true, spss: false, excel: false, r: true },
  { feature: "Privacy (Client-Side)", us: true, spss: true, excel: true, r: true },
  { feature: "Automatic Type Detection", us: true, spss: false, excel: false, r: false },
  { feature: "Instant Visualizations", us: true, spss: true, excel: true, r: true },
  { feature: "No Coding Needed", us: true, spss: true, excel: true, r: false },
  { feature: "Works in Browser", us: true, spss: false, excel: false, r: false },
  { feature: "Descriptive Statistics", us: true, spss: true, excel: true, r: true },
  { feature: "Inferential Statistics", us: true, spss: true, excel: false, r: true },
  { feature: "Beginner Friendly", us: true, spss: false, excel: true, r: false },
];

const Cell = ({ value }: { value: boolean }) =>
  value ? (
    <CheckCircle2 className="w-5 h-5 text-success mx-auto" />
  ) : (
    <XCircle className="w-5 h-5 text-destructive/60 mx-auto" />
  );

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container max-w-6xl py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <FlaskConical className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-lg font-display font-bold text-foreground leading-none">
              Research ToolKit
            </h1>
          </div>
          <Button onClick={() => navigate("/analyze")} className="gap-2">
            Analyze Data
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="container max-w-6xl py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-accent text-accent-foreground text-xs font-semibold px-4 py-1.5 rounded-full mb-6">
          <Zap className="w-3.5 h-3.5" />
          100% Free &amp; Client-Side
        </div>
        <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground max-w-3xl mx-auto leading-tight mb-5">
          Statistical Analysis Made Simple for Researchers
        </h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed mb-10">
          Upload your CSV, instantly compute descriptive &amp; inferential statistics, and generate publication-ready visualizations — all in your browser, no sign-up needed.
        </p>
        <Button
          size="lg"
          onClick={() => navigate("/analyze")}
          className="gap-2 text-base px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
        >
          Start Analyzing
          <ArrowRight className="w-5 h-5" />
        </Button>

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto mt-16">
          {[
            { icon: Table2, label: "Data Preview", desc: "Inspect & clean" },
            { icon: TrendingUp, label: "Statistics", desc: "t-test, regression" },
            { icon: BarChart3, label: "Visualize", desc: "Charts & graphs" },
          ].map(({ icon: Icon, label, desc }) => (
            <div key={label} className="bg-card border rounded-xl p-5 text-center">
              <Icon className="w-6 h-6 text-accent-foreground mx-auto mb-2" />
              <p className="text-sm font-semibold text-foreground">{label}</p>
              <p className="text-xs text-muted-foreground mt-1">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-card border-y">
        <div className="container max-w-6xl py-20">
          <h3 className="text-3xl font-display font-bold text-foreground text-center mb-3">
            Why Research ToolKit?
          </h3>
          <p className="text-muted-foreground text-center mb-12 max-w-lg mx-auto">
            Built specifically for students, researchers, and faculty who need fast, reliable data analysis without the learning curve.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-background border rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-accent-foreground" />
                </div>
                <h4 className="font-semibold text-foreground mb-1">{title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="container max-w-4xl py-20">
        <h3 className="text-3xl font-display font-bold text-foreground text-center mb-3">
          How We Compare
        </h3>
        <p className="text-muted-foreground text-center mb-10 max-w-lg mx-auto">
          See how Research ToolKit stacks up against traditional research tools.
        </p>
        <div className="border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-secondary text-secondary-foreground">
                  <th className="text-left px-5 py-3 font-semibold">Feature</th>
                  <th className="px-5 py-3 font-semibold text-center">Research ToolKit</th>
                  <th className="px-5 py-3 font-semibold text-center">SPSS</th>
                  <th className="px-5 py-3 font-semibold text-center">Excel</th>
                  <th className="px-5 py-3 font-semibold text-center">R / Python</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row, i) => (
                  <tr key={row.feature} className={i % 2 === 0 ? "bg-card" : "bg-background"}>
                    <td className="px-5 py-3 font-medium text-foreground">{row.feature}</td>
                    <td className="px-5 py-3"><Cell value={row.us} /></td>
                    <td className="px-5 py-3"><Cell value={row.spss} /></td>
                    <td className="px-5 py-3"><Cell value={row.excel} /></td>
                    <td className="px-5 py-3"><Cell value={row.r} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="container max-w-3xl py-16 text-center">
          <h3 className="text-3xl font-display font-bold mb-4">
            Ready to Analyze Your Data?
          </h3>
          <p className="opacity-90 mb-8 max-w-lg mx-auto">
            No sign-up, no downloads. Just upload your CSV and get instant results.
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate("/analyze")}
            className="gap-2 text-base px-8"
          >
            Start Analyzing Now
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-card">
        <div className="container max-w-6xl py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Research ToolKit — Academic Statistical Analysis &amp; Data Visualization
        </div>
      </footer>
    </div>
  );
};

export default Home;
