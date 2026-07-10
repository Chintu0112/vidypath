import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useLocation } from "@/lib/wouter-compat";

/**
 * Skill Station Landing Page - Redesigned
 * Design: Sophisticated, Minimalist Aesthetic
 * Color Palette: Refined neutrals with subtle indigo accents
 * Typography: Poppins (headings), Inter (body)
 */

export default function Home() {
  const [, setLocation] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-foreground">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-sm border-b border-gray-100"
            : "bg-transparent"
        }`}
      >
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-slate-900 to-slate-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">VP</span>
            </div>
            <span className="font-bold text-xl text-slate-900">Vidypath</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-gray-700 hover:text-slate-900 transition">
              Features
            </a>
            <button
              onClick={() => setLocation("/portfolio")}
              className="text-sm font-medium text-gray-700 hover:text-slate-900 transition"
            >
              Portfolio
            </button>
            <button
              onClick={() => setLocation("/learning-hub")}
              className="text-sm font-medium text-gray-700 hover:text-slate-900 transition"
            >
              Learn
            </button>
            <button
              onClick={() => setLocation("/jobs")}
              className="text-sm font-medium text-gray-700 hover:text-slate-900 transition"
            >
              Jobs
            </button>
            <button
              onClick={() => setLocation("/community")}
              className="text-sm font-medium text-gray-700 hover:text-slate-900 transition"
            >
              Community
            </button>
          </div>
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setLocation("/dashboard")}
              className="bg-slate-900 hover:bg-slate-800 text-white rounded-lg"
            >
              Dashboard
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        {/* Subtle background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/hero-redesign-4BDEbzsKnak2uKb6dkvVr2.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.4,
          }}
        />

        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Text Content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                  <span className="w-2 h-2 bg-blue-600 rounded-full" />
                  Your Creative Career Platform
                </div>
                <h1 className="text-6xl md:text-7xl font-bold leading-tight text-slate-900">
                  Discover Your Creative{" "}
                  <span className="text-slate-400">Path Forward</span>
                </h1>
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                  Your complete creative career platform. Showcase your portfolio, learn from experts, connect with your community, and land your dream job—all in one place.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-6 text-base rounded-lg flex items-center gap-2 w-fit">
                  Start Free <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  className="px-8 py-6 text-base border border-gray-300 hover:bg-gray-50 rounded-lg w-fit"
                >
                  Watch Demo
                </Button>
              </div>

              {/* Stats */}
              <div className="flex gap-12 pt-8 border-t border-gray-200">
                <div>
                  <p className="text-4xl font-bold text-slate-900">10K+</p>
                  <p className="text-sm text-gray-600 mt-1">Creative Professionals</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-slate-900">500+</p>
                  <p className="text-sm text-gray-600 mt-1">Job Listings</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-slate-900">100%</p>
                  <p className="text-sm text-gray-600 mt-1">Auto-Synced</p>
                </div>
              </div>
            </div>

            {/* Right: Visual */}
            <div className="relative h-96 md:h-full flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-50 rounded-3xl" />
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-1-6KVk5wbcX9vRCQ6a4hsqE8.webp"
                alt="Portfolio Showcase"
                className="relative z-10 w-full h-full object-cover rounded-3xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="container space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-gray-600">
              Five powerful features designed specifically for creative freshers launching their careers.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Portfolio Showcase</h3>
              <p className="text-gray-600 leading-relaxed">
                Display your creative work beautifully. Upload designs, videos, illustrations, and photos in a professional gallery format.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Learning Hub</h3>
              <p className="text-gray-600 leading-relaxed">
                Curated skill-building content matched to your creative track. Learn from industry experts and level up your craft.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">💼</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Job Listings</h3>
              <p className="text-gray-600 leading-relaxed">
                Fresher-focused opportunities in creative industries. Filter by skill, location, and experience level to find your fit.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Community</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with fellow creatives. Share feedback, collaborate on projects, and find mentorship from experienced professionals.
              </p>
            </div>

            {/* Feature 5 - Flagship */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-2xl md:col-span-2 lg:col-span-1 relative overflow-hidden">
              <div className="absolute -top-4 -right-4 bg-amber-400 text-slate-900 px-4 py-1 rounded-full text-sm font-bold">
                ⭐ Flagship
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-6">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Auto-Syncing Resume</h3>
              <p className="text-gray-200 leading-relaxed">
                Your resume updates automatically whenever you add portfolio work, skills, or certifications. No manual editing needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Gallery Preview */}
      <section id="gallery" className="py-24 bg-white">
        <div className="container space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900">
              Showcase Your Best Work
            </h2>
            <p className="text-lg text-gray-600">
              See what creative professionals are building on Vidypath.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative overflow-hidden rounded-2xl bg-gray-200 h-80">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-1-6KVk5wbcX9vRCQ6a4hsqE8.webp"
                alt="UI/UX Design"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <div>
                  <p className="text-white font-bold text-lg">Mobile App Design</p>
                  <p className="text-gray-200 text-sm">UI/UX Design</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gray-200 h-80">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-2-P3VU2BsoC84v4eUQdRj53g.webp"
                alt="Brand Identity"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <div>
                  <p className="text-white font-bold text-lg">Brand Identity</p>
                  <p className="text-gray-200 text-sm">Branding</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-2xl bg-gray-200 h-80">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-3-nxqrqMBUfZ3cP9CUNJtd86.webp"
                alt="Digital Art"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                <div>
                  <p className="text-white font-bold text-lg">Digital Illustration</p>
                  <p className="text-gray-200 text-sm">Illustration</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button
              onClick={() => setLocation("/gallery")}
              className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-6 text-base rounded-lg"
            >
              Explore Gallery →
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="container space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900">
              Loved by Creative Professionals
            </h2>
            <p className="text-lg text-gray-600">
              Hear from creatives who've launched their careers on Vidypath.
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Priya Sharma",
                role: "UI/UX Designer",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
                text: "Vidypath helped me land my first design job within 3 months. The auto-syncing resume was a game-changer!",
              },
              {
                name: "Arjun Patel",
                role: "Illustrator",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
                text: "The community feedback on my portfolio pieces was invaluable. I've made connections that led to real freelance work on Vidypath.",
              },
              {
                name: "Maya Desai",
                role: "Motion Designer",
                image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
                text: "The learning resources on Vidypath are top-notch. I went from beginner to landing an internship at a top agency.",
              },
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-200">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-bold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-white">
        <div className="container space-y-16">
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <h2 className="text-5xl md:text-6xl font-bold text-slate-900">
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg text-gray-600">
              Choose the plan that fits your creative journey.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Starter",
                price: "Free",
                description: "Perfect for getting started",
                features: [
                  "Portfolio showcase",
                  "Up to 10 projects",
                  "Community access",
                  "Basic resume builder",
                ],
              },
              {
                name: "Pro",
                price: "$9",
                period: "/month",
                description: "For serious creatives",
                features: [
                  "Unlimited projects",
                  "Auto-syncing resume",
                  "Priority job listings",
                  "Advanced analytics",
                  "1-on-1 mentorship",
                ],
                highlighted: true,
              },
              {
                name: "Recruiter",
                price: "$99",
                period: "/month",
                description: "For hiring teams",
                features: [
                  "Post unlimited jobs",
                  "Candidate database",
                  "Advanced filtering",
                  "Team collaboration",
                  "Priority support",
                ],
              },
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-300 ${
                  plan.highlighted
                    ? "border-slate-900 bg-slate-900 text-white shadow-xl scale-105"
                    : "border-gray-200 bg-white"
                } p-8`}
              >
                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlighted ? "text-gray-200" : "text-gray-600"}`}>
                  {plan.description}
                </p>
                <div className="mb-6">
                  <span className={`text-4xl font-bold ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={plan.highlighted ? "text-gray-200" : "text-gray-600"}>
                      {plan.period}
                    </span>
                  )}
                </div>
                <Button
                  className={`w-full mb-8 ${
                    plan.highlighted
                      ? "bg-white text-slate-900 hover:bg-gray-100"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  } rounded-lg`}
                >
                  Get Started
                </Button>
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <Check className={`w-5 h-5 ${plan.highlighted ? "text-white" : "text-slate-900"}`} />
                      <span className={plan.highlighted ? "text-gray-100" : "text-gray-700"}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              onClick={() => setLocation("/pricing")}
              className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-6 text-base rounded-lg"
            >
              View All Plans →
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="container text-center space-y-8">
          <h2 className="text-5xl md:text-6xl font-bold">
            Ready to Launch Your Creative Career?
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Join thousands of creative professionals building their portfolios, landing jobs, and growing together on Vidypath.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-6 text-base rounded-lg">
              Get Started Free
            </Button>
            <Button
              variant="outline"
              className="px-8 py-6 text-base border border-white text-white hover:bg-white/10 rounded-lg"
            >
              Schedule a Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-gray-400 py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-slate-900 font-bold text-sm">VP</span>
                </div>
                <span className="font-bold text-white">Vidypath</span>
              </div>
              <p className="text-sm">Your creative career platform. Discover your path forward.</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-4">Product</p>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setLocation("/portfolio")} className="hover:text-white transition">Portfolio</button></li>
                <li><button onClick={() => setLocation("/learning-hub")} className="hover:text-white transition">Learning</button></li>
                <li><button onClick={() => setLocation("/jobs")} className="hover:text-white transition">Jobs</button></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white mb-4">Company</p>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setLocation("/about")} className="hover:text-white transition">About</button></li>
                <li><button onClick={() => setLocation("/resume")} className="hover:text-white transition">Resume</button></li>
                <li><button onClick={() => setLocation("/pricing")} className="hover:text-white transition">Pricing</button></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white mb-4">Legal</p>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><button onClick={() => setLocation("/contact")} className="hover:text-white transition">Contact</button></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 Vidypath. All rights reserved. Empowering creative professionals worldwide.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
