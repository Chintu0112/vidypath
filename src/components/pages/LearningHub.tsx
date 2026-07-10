import { Button } from "@/components/ui/button";
import { ArrowLeft, Clock, Users, Star, BookOpen } from "lucide-react";
import { useLocation } from "@/lib/wouter-compat";
import { useState } from "react";

export default function LearningHub() {
  const [, setLocation] = useLocation();
  const [selectedTrack, setSelectedTrack] = useState("all");

  const tracks = ["all", "UI/UX Design", "Illustration", "Branding", "Photography", "Motion Design"];

  const courses = [
    {
      id: 1,
      title: "Fundamentals of UI/UX Design",
      track: "UI/UX Design",
      instructor: "Sarah Johnson",
      level: "Beginner",
      duration: "8 weeks",
      students: 2400,
      rating: 4.8,
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-1-6KVk5wbcX9vRCQ6a4hsqE8.webp",
      description: "Learn the core principles of user interface and user experience design.",
    },
    {
      id: 2,
      title: "Advanced Branding Strategies",
      track: "Branding",
      instructor: "Michael Chen",
      level: "Advanced",
      duration: "10 weeks",
      students: 1200,
      rating: 4.9,
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-2-P3VU2BsoC84v4eUQdRj53g.webp",
      description: "Master the art of creating powerful brand identities and strategies.",
    },
    {
      id: 3,
      title: "Digital Illustration Masterclass",
      track: "Illustration",
      instructor: "Emma Rodriguez",
      level: "Intermediate",
      duration: "6 weeks",
      students: 1800,
      rating: 4.7,
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-3-nxqrqMBUfZ3cP9CUNJtd86.webp",
      description: "Create stunning digital illustrations using industry-standard tools.",
    },
    {
      id: 4,
      title: "Photography Essentials",
      track: "Photography",
      instructor: "David Park",
      level: "Beginner",
      duration: "5 weeks",
      students: 3100,
      rating: 4.6,
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-1-6KVk5wbcX9vRCQ6a4hsqE8.webp",
      description: "Master the fundamentals of photography and composition.",
    },
    {
      id: 5,
      title: "Motion Design for Beginners",
      track: "Motion Design",
      instructor: "Lisa Wang",
      level: "Beginner",
      duration: "7 weeks",
      students: 950,
      rating: 4.8,
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-2-P3VU2BsoC84v4eUQdRj53g.webp",
      description: "Bring your designs to life with motion and animation.",
    },
    {
      id: 6,
      title: "Web Design Fundamentals",
      track: "UI/UX Design",
      instructor: "James Miller",
      level: "Beginner",
      duration: "9 weeks",
      students: 2700,
      rating: 4.7,
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/portfolio-sample-3-nxqrqMBUfZ3cP9CUNJtd86.webp",
      description: "Learn to design beautiful and functional websites.",
    },
  ];

  const filteredCourses =
    selectedTrack === "all"
      ? courses
      : courses.filter((course) => course.track === selectedTrack);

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
            <h1 className="text-3xl font-bold text-slate-900">Learning Hub</h1>
            <p className="text-gray-600 mt-1">Master your creative skills with expert-led courses</p>
          </div>
        </div>
      </div>

      {/* Track Filters */}
      <div className="border-b border-gray-200">
        <div className="container py-8">
          <div className="flex flex-wrap gap-3">
            {tracks.map((track) => (
              <Button
                key={track}
                onClick={() => setSelectedTrack(track)}
                className={`capitalize rounded-full px-6 py-2 transition-all ${
                  selectedTrack === track
                    ? "bg-slate-900 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {track}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="container py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="rounded-2xl overflow-hidden bg-white border border-gray-200 hover:border-gray-300 hover:shadow-xl transition-all duration-300"
            >
              {/* Course Image */}
              <div className="relative h-48 overflow-hidden bg-gray-200">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-medium text-slate-900">
                  {course.level}
                </div>
              </div>

              {/* Course Info */}
              <div className="p-6 space-y-4">
                <div>
                  <p className="text-xs text-blue-600 font-medium mb-2">{course.track}</p>
                  <h3 className="font-bold text-slate-900 mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{course.description}</p>
                </div>

                {/* Instructor */}
                <div className="pt-2 border-t border-gray-200">
                  <p className="text-sm font-medium text-slate-900">By {course.instructor}</p>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-xs text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span>{course.rating}</span>
                  </div>
                </div>

                {/* CTA */}
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-lg">
                  Enroll Now
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">No courses found in this track.</p>
          </div>
        )}
      </div>

      {/* Resources Section */}
      <div className="bg-gray-50 py-16">
        <div className="container">
          <h2 className="text-4xl font-bold text-slate-900 mb-12 text-center">Additional Resources</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "📚",
                title: "Design Books",
                description: "Curated list of must-read books on design, creativity, and career development.",
              },
              {
                icon: "🎨",
                title: "Design Tools",
                description: "Recommended software and tools used by professional designers.",
              },
              {
                icon: "🎯",
                title: "Career Guides",
                description: "Step-by-step guides to land your first design job and grow your career.",
              },
            ].map((resource, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-200 text-center space-y-4">
                <p className="text-5xl">{resource.icon}</p>
                <h3 className="text-xl font-bold text-slate-900">{resource.title}</h3>
                <p className="text-gray-600">{resource.description}</p>
                <Button variant="outline" className="w-full rounded-lg">
                  Explore
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-slate-900 text-white py-16">
        <div className="container text-center space-y-6">
          <h2 className="text-4xl font-bold">Start Learning Today</h2>
          <p className="text-gray-300 text-lg">Invest in your creative skills and accelerate your career growth.</p>
          <Button className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-6 rounded-lg">
            Browse All Courses
          </Button>
        </div>
      </div>
    </div>
  );
}
