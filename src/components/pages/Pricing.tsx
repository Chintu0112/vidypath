import { Button } from "@/components/ui/button";
import { Check, X, ArrowLeft } from "lucide-react";
import { useLocation } from "@/lib/wouter-compat";

export default function Pricing() {
  const [, setLocation] = useLocation();

  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "Perfect for getting started",
      cta: "Get Started",
      highlighted: false,
      features: [
        { name: "Portfolio showcase", included: true },
        { name: "Up to 10 projects", included: true },
        { name: "Community access", included: true },
        { name: "Basic resume builder", included: true },
        { name: "Auto-syncing resume", included: false },
        { name: "Priority job listings", included: false },
        { name: "Advanced analytics", included: false },
        { name: "Mentorship program", included: false },
      ],
    },
    {
      name: "Pro",
      price: "$9",
      period: "/month",
      description: "For serious creatives",
      cta: "Start Free Trial",
      highlighted: true,
      features: [
        { name: "Unlimited projects", included: true },
        { name: "Auto-syncing resume", included: true },
        { name: "Priority job listings", included: true },
        { name: "Advanced analytics", included: true },
        { name: "1-on-1 mentorship", included: true },
        { name: "Custom domain", included: true },
        { name: "Portfolio templates", included: true },
        { name: "24/7 support", included: true },
      ],
    },
    {
      name: "Recruiter",
      price: "$99",
      period: "/month",
      description: "For hiring teams",
      cta: "Contact Sales",
      highlighted: false,
      features: [
        { name: "Post unlimited jobs", included: true },
        { name: "Candidate database", included: true },
        { name: "Advanced filtering", included: true },
        { name: "Team collaboration", included: true },
        { name: "Priority support", included: true },
        { name: "Custom branding", included: true },
        { name: "API access", included: true },
        { name: "Dedicated account manager", included: true },
      ],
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
            <h1 className="text-3xl font-bold text-slate-900">Pricing Plans</h1>
            <p className="text-gray-600 mt-1">Choose the Vidypath plan that fits your creative journey</p>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="container py-20">
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-300 ${
                plan.highlighted
                  ? "border-slate-900 bg-slate-900 text-white shadow-2xl md:scale-105"
                  : "border-gray-200 bg-white"
              } p-8 flex flex-col`}
            >
              <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-8 ${plan.highlighted ? "text-gray-200" : "text-gray-600"}`}>
                {plan.description}
              </p>

              <div className="mb-8">
                <span className={`text-5xl font-bold ${plan.highlighted ? "text-white" : "text-slate-900"}`}>
                  {plan.price}
                </span>
                {plan.period && (
                  <span className={plan.highlighted ? "text-gray-200" : "text-gray-600"}>
                    {plan.period}
                  </span>
                )}
              </div>

              <Button
                className={`w-full mb-8 rounded-lg font-medium ${
                  plan.highlighted
                    ? "bg-white text-slate-900 hover:bg-gray-100"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {plan.cta}
              </Button>

              <ul className="space-y-4 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className={`w-5 h-5 flex-shrink-0 ${plan.highlighted ? "text-white" : "text-slate-900"}`} />
                    ) : (
                      <X className={`w-5 h-5 flex-shrink-0 ${plan.highlighted ? "text-gray-400" : "text-gray-300"}`} />
                    )}
                    <span
                      className={
                        feature.included
                          ? plan.highlighted
                            ? "text-gray-100"
                            : "text-gray-700"
                          : plan.highlighted
                            ? "text-gray-400"
                            : "text-gray-400"
                      }
                    >
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>

          <div className="space-y-6">
            {[
              {
                q: "Can I change my plan anytime?",
                a: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.",
              },
              {
                q: "Is there a free trial for Pro?",
                a: "Absolutely! We offer a 14-day free trial for the Pro plan. No credit card required.",
              },
              {
                q: "What payment methods do you accept?",
                a: "We accept all major credit cards, PayPal, and bank transfers for annual plans.",
              },
              {
                q: "Do you offer discounts for annual billing?",
                a: "Yes! Save 20% when you pay annually. Contact our sales team for custom enterprise pricing.",
              },
            ].map((faq, idx) => (
              <div key={idx} className="border border-gray-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-3">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-slate-900 text-white py-16">
        <div className="container text-center space-y-6">
          <h2 className="text-4xl font-bold">Still have questions?</h2>
          <p className="text-gray-300 text-lg">Our team is here to help. Reach out anytime.</p>
          <Button className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-6 rounded-lg">
            Contact Sales
          </Button>
        </div>
      </div>
    </div>
  );
}
