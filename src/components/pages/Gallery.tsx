import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "@/lib/wouter-compat";

export default function Gallery() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "UI/UX", "Branding", "Illustration", "Photography", "Motion"];

  const portfolioItems = [
    {
      id: 1,
      title: "Mobile App Dashboard",
      category: "UI/UX",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-1-6KVk5wbcX9vRCQ6a4hsqE8.webp",
      creator: "Alex Chen",
      role: "Product Designer",
    },
    {
      id: 2,
      title: "Brand Identity System",
      category: "Branding",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-2-P3VU2BsoC84v4eUQdRj53g.webp",
      creator: "Maya Desai",
      role: "Brand Designer",
    },
    {
      id: 3,
      title: "Cyberpunk Illustration",
      category: "Illustration",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-3-nxqrqMBUfZ3cP9CUNJtd86.webp",
      creator: "Ravi Kumar",
      role: "Digital Artist",
    },
    {
      id: 4,
      title: "E-commerce Website",
      category: "UI/UX",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-1-6KVk5wbcX9vRCQ6a4hsqE8.webp",
      creator: "Priya Sharma",
      role: "UX Designer",
    },
    {
      id: 5,
      title: "Restaurant Branding",
      category: "Branding",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-2-P3VU2BsoC84v4eUQdRj53g.webp",
      creator: "Arjun Patel",
      role: "Brand Designer",
    },
    {
      id: 6,
      title: "Character Design",
      category: "Illustration",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-3-nxqrqMBUfZ3cP9CUNJtd86.webp",
      creator: "Zara Khan",
      role: "Character Artist",
    },
  ];

  const filteredItems =
    selectedCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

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
            <h1 className="text-3xl font-bold text-slate-900">Portfolio Gallery</h1>
            <p className="text-gray-600 mt-1">Explore creative work from the Vidypath community</p>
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
                className={`capitalize rounded-full px-6 py-2 ${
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

      {/* Gallery Grid */}
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-80 overflow-hidden bg-gray-200">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <p className="font-bold text-lg">{item.title}</p>
                    <p className="text-gray-200 text-sm">{item.category}</p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{item.category}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full" />
                  <div>
                    <p className="text-sm font-medium text-slate-900">{item.creator}</p>
                    <p className="text-xs text-gray-600">{item.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
