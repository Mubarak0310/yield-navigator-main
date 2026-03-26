import { useState, useRef } from "react";
import CropForm from "@/components/CropForm";
import ResultsDashboard from "@/components/ResultsDashboard";
import { getCropRecommendations, type CropInput, type Recommendation } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Sprout, Brain, Target, Leaf, Sparkles, ChevronDown } from "lucide-react";

const Index = () => {
  const [results, setResults] = useState<Recommendation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (input: CropInput) => {
    setIsLoading(true);
    setResults(null);
    try {
      const data = await getCropRecommendations(input);
      setResults(data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } catch (err: any) {
      toast({
        title: "Analysis Failed",
        description: err.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground dark selection:bg-primary/30">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-float" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow" />
        <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] bg-teal-500/10 rounded-full blur-[100px] mix-blend-screen" />
      </div>

      {/* Header */}
      <header className="fixed top-0 w-full z-50 glass border-b border-white/5 transition-all duration-300">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-6 py-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-teal-500 text-white shadow-lg shadow-primary/30 group cursor-pointer hover:scale-105 transition-transform">
              <Sprout className="h-6 w-6 z-10 group-hover:rotate-12 transition-transform duration-300" />
              <div className="absolute inset-0 bg-white/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white mb-0">Agronomist<span className="text-primary font-black">AI</span></h1>
              <p className="text-xs text-white/60 font-medium">Next-Gen Intelligence</p>
            </div>
          </div>
          <nav className="flex items-center gap-6 hidden md:flex">
            <a href="#features" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Features</a>
            <a href="#analysis" className="text-sm font-medium text-white/70 hover:text-white transition-colors">Analyzer</a>
            <button onClick={scrollToForm} className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium border border-white/10 transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
              Get Started
            </button>
          </nav>
        </div>
      </header>

      <main className="relative z-10 pt-32 pb-20">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-12 md:py-20 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-8 animate-fade-in-up">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Powered by Llama 3 API</span>
          </div>

          <h2 className="text-5xl md:text-7xl font-extrabold text-white max-w-4xl tracking-tight leading-[1.1] mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Elevate Your Yield with <br />
            <span className="text-gradient">Precision Agronomy</span>
          </h2>

          <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Transform soil data into actionable intelligence. Our elite AI analyzes your exact NPK levels and climate conditions to recommend the perfect crop and sustainability roadmap.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={scrollToForm}
              className="px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex items-center gap-2 hover:gap-4 transition-all shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)]"
            >
              Start Free Analysis <Target className="h-5 w-5" />
            </button>
            <a
              href="#features"
              className="px-8 py-4 rounded-full glass hover:bg-white/5 text-white font-semibold flex items-center justify-center transition-all border border-white/10"
            >
              Explore Features
            </a>
          </div>
        </section>

        {/* Features Preview */}
        <section id="features" className="container mx-auto px-6 py-20 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="glass-card p-6 rounded-3xl border border-white/10 hover:border-primary/50 transition-colors group">
              <div className="h-12 w-12 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform">
                <Brain className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Cognitive Analysis</h3>
              <p className="text-white/60 text-sm leading-relaxed">Deep-learning models process multiple soil variables simultaneously to prevent crop failure.</p>
            </div>
            <div className="glass-card p-6 rounded-3xl border border-white/10 hover:border-teal-500/50 transition-colors group">
              <div className="h-12 w-12 rounded-2xl bg-teal-500/20 flex items-center justify-center mb-6 text-teal-400 group-hover:scale-110 transition-transform">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Hyper-Precision</h3>
              <p className="text-white/60 text-sm leading-relaxed">Exact fertilizer adjustments tailor-made for your current soil deficiency profile.</p>
            </div>
            <div className="glass-card p-6 rounded-3xl border border-white/10 hover:border-emerald-500/50 transition-colors group">
              <div className="h-12 w-12 rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                <Leaf className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Eco-Sustainability</h3>
              <p className="text-white/60 text-sm leading-relaxed">Promotes regenerative agriculture practices to preserve long-term soil vitality.</p>
            </div>
          </div>
        </section>

        {/* Form Section */}
        <section id="analysis" ref={formRef} className="container mx-auto px-4 py-20 max-w-4xl relative">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Input Soil Parameters</h2>
            <p className="text-white/60">Enter your field data for precision AI processing.</p>
          </div>

          <div className="glass-card rounded-[2rem] p-6 md:p-10 border border-white/10 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-teal-400 to-emerald-600" />
            <CropForm onSubmit={handleSubmit} isLoading={isLoading} />
          </div>
        </section>

        {/* Results Section */}
        {results && (
          <section ref={resultsRef} className="container mx-auto px-4 py-12 max-w-5xl animate-fade-in-up">
            <div className="flex items-center justify-center gap-3 mb-10">
              <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent flex-1" />
              <h2 className="text-2xl md:text-3xl font-bold text-white text-center px-4">
                Analysis Complete
              </h2>
              <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent flex-1" />
            </div>

            <div className="glass-card rounded-[2rem] p-6 md:p-10 border border-white/10">
              <ResultsDashboard data={results} />
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 glass mt-20">
        <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-2 text-white/50 text-sm mb-4 md:mb-0">
            <Sprout className="h-4 w-4" /> Agronomist AI © 2026. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm font-medium text-white/50">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">API Details</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
