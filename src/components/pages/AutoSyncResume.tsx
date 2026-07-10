import { Button } from "@/components/ui/button";
import { ArrowLeft, Check, Zap, Clock, BarChart3, Shield, RefreshCw } from "lucide-react";
import { useLocation } from "@/lib/wouter-compat";

export default function AutoSyncResume() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Instant Updates",
      description: "Your resume updates automatically whenever you add portfolio work, skills, or achievements.",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "Save Time",
      description: "No more manual resume editing. Focus on creating great work instead of updating documents.",
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Track Progress",
      description: "See your career growth visualized with detailed analytics and insights.",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Professional Quality",
      description: "Beautifully formatted resume that's ready to send to employers and recruiters.",
    },
    {
      icon: <RefreshCw className="w-8 h-8" />,
      title: "Version History",
      description: "Access previous versions of your resume and revert to any point in time.",
    },
    {
      icon: <Check className="w-8 h-8" />,
      title: "ATS Optimized",
      description: "Your resume is optimized for Applicant Tracking Systems used by recruiters.",
    },
  ];

  const steps = [
    {
      number: 1,
      title: "Add Your Work",
      description: "Upload portfolio projects, skills, and achievements to your Vidypath profile.",
    },
    {
      number: 2,
      title: "Auto-Sync Magic",
      description: "Our system automatically extracts relevant information and updates your resume.",
    },
    {
      number: 3,
      title: "Download & Share",
      description: "Download your updated resume in PDF or share a link with employers.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200">
        <div className="container py-6 flex items-center gap-4">
          <Button
            variant="ghost"
            className="p-2 hover:bg-gray-100"
            onClick={() => setLocation("/")}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Auto-Syncing Resume</h1>
            <p className="text-gray-600 mt-1">The flagship feature that keeps your resume always up-to-date</p>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
              <Zap className="w-5 h-5" />
              <span>Powered by AI</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight">
              Your Resume That Updates Itself
            </h2>
            <p className="text-xl text-gray-200">
              Stop manually updating your resume. Vidypath's auto-syncing technology keeps your resume fresh and ready to impress employers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-6 rounded-lg text-base">
                Get Started Free
              </Button>
              <Button
                variant="outline"
                className="px-8 py-6 border border-white text-white hover:bg-white/10 rounded-lg text-base"
              >
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-slate-900 mb-16 text-center">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {steps.map((step) => (
              <div key={step.number} className="space-y-4">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-full flex items-center justify-center text-2xl font-bold">
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-slate-900 mb-16 text-center">Powerful Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 space-y-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Templates */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-slate-900 mb-16 text-center">Professional Templates</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Modern", description: "Clean and contemporary design" },
              { name: "Creative", description: "Bold and artistic layout" },
              { name: "Executive", description: "Professional and formal style" },
            ].map((template, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-lg transition-all duration-300">
                <div className="h-64 bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <span className="text-gray-600 font-medium">{template.name} Template</span>
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-bold text-slate-900">{template.name}</h3>
                  <p className="text-gray-600">{template.description}</p>
                  <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-lg">
                    Use Template
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="container max-w-3xl">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Why Auto-Syncing Resume?</h2>
          <div className="space-y-6">
            {[
              {
                title: "Save 10+ Hours Per Year",
                description: "No more manual resume updates. Your resume stays current automatically.",
              },
              {
                title: "Never Miss an Update",
                description: "Every achievement, skill, and project is captured and reflected immediately.",
              },
              {
                title: "Stand Out to Recruiters",
                description: "Your resume is always fresh, showing your latest work and accomplishments.",
              },
              {
                title: "Multiple Export Formats",
                description: "Download as PDF, Word, or share a live link that updates automatically.",
              },
              {
                title: "AI-Powered Suggestions",
                description: "Get smart recommendations on how to improve your resume content.",
              },
              {
                title: "Secure & Private",
                description: "Your data is encrypted and you control exactly what appears on your resume.",
              },
            ].map((benefit, idx) => (
              <div key={idx} className="flex gap-4 p-6 bg-gray-50 rounded-xl border border-gray-200">
                <Check className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Included in Your Plan</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 space-y-4">
              <h3 className="text-2xl font-bold text-slate-900">Free Plan</h3>
              <p className="text-gray-600">Basic auto-syncing resume</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>1 resume template</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>Auto-sync updates</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-600" />
                  <span>PDF download</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-900 text-white p-8 rounded-2xl border-2 border-slate-900 space-y-4 relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-amber-400 text-slate-900 px-4 py-1 rounded-full text-sm font-bold">
                ⭐ Recommended
              </div>
              <h3 className="text-2xl font-bold">Pro Plan</h3>
              <p className="text-gray-200">Everything in Free, plus:</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span>All 3 templates</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span>Live resume link</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span>AI suggestions</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-400" />
                  <span>Version history</span>
                </li>
              </ul>
              <Button className="w-full bg-white text-slate-900 hover:bg-gray-100 rounded-lg mt-4">
                Upgrade to Pro
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container text-center space-y-8">
          <h2 className="text-5xl font-bold">Ready to Never Update Your Resume Again?</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Join thousands of creatives using Vidypath's auto-syncing resume to stay ahead in their careers.
          </p>
          <Button className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-6 rounded-lg text-base">
            Start Your Free Resume
          </Button>
        </div>
      </section>
    </div>
  );
}
