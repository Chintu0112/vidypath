import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "@/lib/wouter-compat";

export default function About() {
  const [, setLocation] = useLocation();

  const team = [
    {
      name: "Priya Sharma",
      role: "Founder & CEO",
      bio: "Former design lead at a top creative agency. Passionate about democratizing opportunities for creative freshers.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
    },
    {
      name: "Arjun Patel",
      role: "CTO",
      bio: "Full-stack engineer with 8+ years of experience. Built platforms used by millions. Believes in elegant, scalable design.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
    },
    {
      name: "Maya Desai",
      role: "Head of Community",
      bio: "Community builder and mentor. Dedicated to fostering a supportive ecosystem for creative professionals.",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
    },
  ];

  const values = [
    {
      title: "Empower Creatives",
      description: "We believe every creative fresher deserves a platform to showcase their talent and launch their career.",
    },
    {
      title: "Community First",
      description: "Success is built on connections. We foster a supportive community where creatives help each other grow.",
    },
    {
      title: "Simplicity",
      description: "We remove friction from the career-building process. Your resume shouldn't require manual updates.",
    },
    {
      title: "Innovation",
      description: "We're constantly evolving to meet the needs of the creative industry and our users.",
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
            <h1 className="text-3xl font-bold text-slate-900">About Vidypath</h1>
            <p className="text-gray-600 mt-1">Our mission, values, and the team behind it</p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="container py-20">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-slate-900">Our Mission</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              We're on a mission to democratize creative career opportunities. Too many talented creatives struggle to get their work seen, learn the right skills, and land their first role. Vidypath changes that by providing a unified platform where creative professionals can showcase their talent, learn from experts, connect with peers, and discover opportunities.
            </p>
          </div>

          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-slate-900">Our Story</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Vidypath was born from frustration. Our founder, Priya Sharma, spent years in the creative industry watching talented creatives struggle with fragmented tools and limited opportunities. There was no single place where a creative could build a portfolio, learn new skills, connect with mentors, and find jobs—all in one place.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              In 2024, we decided to build the platform we wished existed. Today, Vidypath is home to thousands of creative professionals, and we're just getting started.
            </p>
          </div>

          {/* Values */}
          <div className="space-y-8">
            <h2 className="text-5xl font-bold text-slate-900">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {values.map((value, idx) => (
                <div key={idx} className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-900">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="space-y-8">
            <h2 className="text-5xl font-bold text-slate-900">Meet the Team</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {team.map((member, idx) => (
                <div key={idx} className="text-center space-y-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full mx-auto object-cover"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                    <p className="text-sm text-blue-600 font-medium mb-3">{member.role}</p>
                    <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="bg-gray-50 rounded-2xl p-12 grid md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-slate-900">10K+</p>
              <p className="text-gray-600 mt-2">Active Users</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-slate-900">500+</p>
              <p className="text-gray-600 mt-2">Job Listings</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-slate-900">50+</p>
              <p className="text-gray-600 mt-2">Partner Companies</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-slate-900">2024</p>
              <p className="text-gray-600 mt-2">Founded</p>
            </div>
          </div>

          {/* CTA */}
          <div className="bg-slate-900 text-white rounded-2xl p-12 text-center space-y-6">
            <h2 className="text-3xl font-bold">Join Vidypath</h2>
            <p className="text-gray-200 text-lg">
              Be part of a thriving community of creative professionals building their careers together on Vidypath.
            </p>
            <Button className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-6 rounded-lg">
              Get Started Free
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
