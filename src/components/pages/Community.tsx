import { Button } from "@/components/ui/button";
import { ArrowLeft, MessageCircle, Heart, Users, TrendingUp } from "lucide-react";
import { useLocation } from "@/lib/wouter-compat";
import { useState } from "react";

export default function Community() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = ["all", "Feedback", "Collaboration", "Mentorship", "Showcase", "Questions"];

  const discussions = [
    {
      id: 1,
      title: "How to transition from graphic design to UI/UX?",
      category: "Mentorship",
      author: "Priya Sharma",
      role: "UI/UX Designer",
      avatar: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
      excerpt: "I'm currently a graphic designer with 2 years of experience. I want to transition into UI/UX design. What skills should I focus on?",
      replies: 24,
      likes: 145,
      views: 1200,
      postedDays: 1,
    },
    {
      id: 2,
      title: "Looking for collaborators for a personal project",
      category: "Collaboration",
      author: "Arjun Patel",
      role: "Illustrator",
      avatar: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
      excerpt: "I'm working on an indie game project and looking for UI/UX designers and developers to collaborate.",
      replies: 18,
      likes: 92,
      views: 850,
      postedDays: 2,
    },
    {
      id: 3,
      title: "Feedback on my portfolio redesign",
      category: "Feedback",
      author: "Maya Desai",
      role: "Brand Designer",
      avatar: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
      excerpt: "I've redesigned my portfolio website. Would love to get feedback from the community!",
      replies: 32,
      likes: 210,
      views: 1500,
      postedDays: 3,
    },
    {
      id: 4,
      title: "Best practices for remote design work",
      category: "Questions",
      author: "Ravi Kumar",
      role: "Motion Designer",
      avatar: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
      excerpt: "Just started my first remote design job. Any tips on staying productive and maintaining work-life balance?",
      replies: 28,
      likes: 156,
      views: 1100,
      postedDays: 1,
    },
    {
      id: 5,
      title: "Showcase: My first freelance project",
      category: "Showcase",
      author: "Zara Khan",
      role: "Photographer",
      avatar: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
      excerpt: "Excited to share my first freelance photography project! Would love your thoughts and suggestions.",
      replies: 15,
      likes: 187,
      views: 950,
      postedDays: 4,
    },
    {
      id: 6,
      title: "Design trends to watch in 2026",
      category: "Questions",
      author: "Alex Chen",
      role: "Product Designer",
      avatar: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
      excerpt: "What design trends are you all excited about for 2026? Share your predictions!",
      replies: 42,
      likes: 234,
      views: 2100,
      postedDays: 5,
    },
  ];

  const filteredDiscussions =
    selectedCategory === "all"
      ? discussions
      : discussions.filter((d) => d.category === selectedCategory);

  const topMembers = [
    { name: "Sarah Johnson", role: "Senior Designer", contributions: 342 },
    { name: "Michael Chen", role: "Brand Strategist", contributions: 298 },
    { name: "Emma Rodriguez", role: "Illustrator", contributions: 276 },
    { name: "David Park", role: "Photographer", contributions: 245 },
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
            <h1 className="text-3xl font-bold text-slate-900">Community</h1>
            <p className="text-gray-600 mt-1">Connect, collaborate, and grow with fellow creatives</p>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Category Filters */}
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

            {/* CTA to Start Discussion */}
            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg">
              Start a Discussion
            </Button>

            {/* Discussions List */}
            <div className="space-y-4">
              {filteredDiscussions.map((discussion) => (
                <div
                  key={discussion.id}
                  className="border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  <div className="flex gap-4">
                    {/* Avatar */}
                    <img
                      src={discussion.avatar}
                      alt={discussion.author}
                      className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                    />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 line-clamp-2">
                            {discussion.title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1">
                            by <span className="font-medium">{discussion.author}</span> • {discussion.postedDays}d ago
                          </p>
                        </div>
                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium flex-shrink-0">
                          {discussion.category}
                        </span>
                      </div>

                      <p className="text-gray-700 line-clamp-2 mb-4">{discussion.excerpt}</p>

                      {/* Stats */}
                      <div className="flex items-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <MessageCircle className="w-4 h-4" />
                          <span>{discussion.replies} replies</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          <span>{discussion.likes} likes</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="w-4 h-4" />
                          <span>{discussion.views} views</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredDiscussions.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-gray-600 text-lg">No discussions in this category yet.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Community Stats */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-8 space-y-6">
              <h3 className="text-xl font-bold">Community Stats</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-300 text-sm">Active Members</p>
                  <p className="text-4xl font-bold">10K+</p>
                </div>
                <div>
                  <p className="text-gray-300 text-sm">Discussions</p>
                  <p className="text-4xl font-bold">5.2K</p>
                </div>
                <div>
                  <p className="text-gray-300 text-sm">Daily Active Users</p>
                  <p className="text-4xl font-bold">1.2K</p>
                </div>
              </div>
            </div>

            {/* Top Contributors */}
            <div className="bg-gray-50 rounded-2xl p-8 space-y-6">
              <h3 className="text-xl font-bold text-slate-900">Top Contributors</h3>
              <div className="space-y-4">
                {topMembers.map((member, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-slate-900">{member.name}</p>
                      <p className="text-xs text-gray-600">{member.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-slate-900">{member.contributions}</p>
                      <p className="text-xs text-gray-600">contributions</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Community Guidelines */}
            <div className="bg-blue-50 rounded-2xl p-8 space-y-4 border border-blue-200">
              <h3 className="text-lg font-bold text-slate-900">Community Guidelines</h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>✓ Be respectful and constructive</li>
                <li>✓ Share knowledge freely</li>
                <li>✓ Support fellow creatives</li>
                <li>✓ No spam or self-promotion</li>
              </ul>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg mt-4">
                Read Full Guidelines
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
