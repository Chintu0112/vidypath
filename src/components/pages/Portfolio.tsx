import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart, MessageCircle, Eye } from "lucide-react";
import { useLocation } from "@/lib/wouter-compat";
import { useState } from "react";

export default function Portfolio() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "UI/UX", "Branding", "Illustration", "Photography", "Animation", "Web Design"];

  const portfolioProjects = [
    {
      id: 1,
      title: "E-Commerce Platform Redesign",
      category: "UI/UX",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-1-6KVk5wbcX9vRCQ6a4hsqE8.webp",
      creator: "Alex Chen",
      role: "Product Designer",
      description: "Complete redesign of an e-commerce platform focusing on user experience and conversion optimization.",
      views: 2400,
      likes: 340,
      comments: 28,
    },
    {
      id: 2,
      title: "Tech Startup Brand Identity",
      category: "Branding",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-2-P3VU2BsoC84v4eUQdRj53g.webp",
      creator: "Maya Desai",
      role: "Brand Designer",
      description: "Complete brand identity system including logo, color palette, and brand guidelines.",
      views: 1800,
      likes: 245,
      comments: 18,
    },
    {
      id: 3,
      title: "Cyberpunk Character Series",
      category: "Illustration",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-3-nxqrqMBUfZ3cP9CUNJtd86.webp",
      creator: "Ravi Kumar",
      role: "Digital Artist",
      description: "A series of cyberpunk-inspired character illustrations exploring futuristic aesthetics.",
      views: 3200,
      likes: 512,
      comments: 45,
    },
    {
      id: 4,
      title: "Mobile Banking App",
      category: "UI/UX",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-1-6KVk5wbcX9vRCQ6a4hsqE8.webp",
      creator: "Priya Sharma",
      role: "UX Designer",
      description: "Intuitive mobile banking interface with focus on security and accessibility.",
      views: 2100,
      likes: 380,
      comments: 32,
    },
    {
      id: 5,
      title: "Restaurant Branding Package",
      category: "Branding",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-2-P3VU2BsoC84v4eUQdRj53g.webp",
      creator: "Arjun Patel",
      role: "Brand Designer",
      description: "Full branding package for a premium restaurant including logo, menu design, and signage.",
      views: 1500,
      likes: 210,
      comments: 15,
    },
    {
      id: 6,
      title: "Nature Photography Collection",
      category: "Photography",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-3-nxqrqMBUfZ3cP9CUNJtd86.webp",
      creator: "Zara Khan",
      role: "Photographer",
      description: "Stunning collection of landscape and wildlife photography from around the world.",
      views: 4100,
      likes: 680,
      comments: 62,
    },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? portfolioProjects
      : portfolioProjects.filter((project) => project.category === selectedCategory);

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
            <h1 className="text-3xl font-bold text-slate-900">Portfolio Showcase</h1>
            <p className="text-gray-600 mt-1">Explore amazing creative work from Vidypath members</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="border-b border-gray-200">
        <div className="container py-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`capitalize rounded-full px-6 py-2 transition-all ${
                  selectedCategory === category
                    ? "bg-slate-900 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Portfolio Grid */}
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl overflow-hidden bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="text-white">
                    <p className="font-bold text-lg">{project.title}</p>
                    <p className="text-gray-200 text-sm">{project.category}</p>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-bold text-slate-900 mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
                </div>

                {/* Creator Info */}
                <div className="flex items-center gap-3 pt-2 border-t border-gray-200">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{project.creator}</p>
                    <p className="text-xs text-gray-600">{project.role}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-2 text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{project.views}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span>{project.likes}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>{project.comments}</span>
                  </div>
                </div>

                {/* View Button */}
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-lg mt-2">
                  View Project
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="bg-slate-900 text-white py-16">
        <div className="container text-center space-y-6">
          <h2 className="text-4xl font-bold">Ready to Showcase Your Work?</h2>
          <p className="text-gray-300 text-lg">Upload your portfolio and get discovered by potential employers and collaborators.</p>
          <Button className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-6 rounded-lg">
            Start Your Portfolio
          </Button>
        </div>
      </div>
    </div>
  );
}
