import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Briefcase, DollarSign, Clock } from "lucide-react";
import { useLocation } from "@/lib/wouter-compat";
import { useState } from "react";

export default function JobListings() {
  const [, setLocation] = useLocation();
  const [selectedType, setSelectedType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const jobTypes = ["all", "Full-time", "Internship", "Freelance", "Contract"];

  const jobs = [
    {
      id: 1,
      title: "Senior UI/UX Designer",
      company: "TechVision Studios",
      type: "Full-time",
      location: "Mumbai, India",
      salary: "₹8-12 LPA",
      experience: "2-3 years",
      description: "Looking for an experienced UI/UX designer to lead our design team.",
      skills: ["Figma", "UI Design", "User Research", "Prototyping"],
      postedDays: 2,
    },
    {
      id: 2,
      title: "Graphic Design Intern",
      company: "Creative Agency Co.",
      type: "Internship",
      location: "Bangalore, India",
      salary: "₹15,000/month",
      experience: "Fresher",
      description: "Join our creative team as a graphic design intern and learn from industry experts.",
      skills: ["Adobe Creative Suite", "Branding", "Print Design"],
      postedDays: 1,
    },
    {
      id: 3,
      title: "Freelance Illustrator",
      company: "Digital Media House",
      type: "Freelance",
      location: "Remote",
      salary: "₹500-1000/hour",
      experience: "1+ years",
      description: "We're looking for talented illustrators for various projects.",
      skills: ["Digital Illustration", "Character Design", "Concept Art"],
      postedDays: 3,
    },
    {
      id: 4,
      title: "Brand Designer",
      company: "StartUp Ventures",
      type: "Full-time",
      location: "Delhi, India",
      salary: "₹6-9 LPA",
      experience: "1-2 years",
      description: "Create compelling brand identities for our diverse client portfolio.",
      skills: ["Branding", "Logo Design", "Brand Guidelines"],
      postedDays: 5,
    },
    {
      id: 5,
      title: "Motion Graphics Designer",
      company: "Video Production Studio",
      type: "Full-time",
      location: "Pune, India",
      salary: "₹7-10 LPA",
      experience: "2+ years",
      description: "Design and animate engaging motion graphics for video content.",
      skills: ["After Effects", "Animation", "Video Editing"],
      postedDays: 4,
    },
    {
      id: 6,
      title: "Photography Intern",
      company: "Fashion Magazine",
      type: "Internship",
      location: "Mumbai, India",
      salary: "₹12,000/month",
      experience: "Fresher",
      description: "Assist in photography shoots and learn professional photography techniques.",
      skills: ["Photography", "Photo Editing", "Lighting"],
      postedDays: 2,
    },
  ];

  const filteredJobs = jobs.filter((job) => {
    const matchesType = selectedType === "all" || job.type === selectedType;
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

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
            <h1 className="text-3xl font-bold text-slate-900">Job Listings</h1>
            <p className="text-gray-600 mt-1">Find your next creative opportunity</p>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="container py-8 space-y-6">
          {/* Search Bar */}
          <div>
            <input
              type="text"
              placeholder="Search by job title or company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:border-slate-900 transition"
            />
          </div>

          {/* Job Type Filters */}
          <div className="flex flex-wrap gap-3">
            {jobTypes.map((type) => (
              <Button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`capitalize rounded-full px-6 py-2 transition-all ${
                  selectedType === type
                    ? "bg-slate-900 text-white"
                    : "bg-white text-gray-700 border border-gray-300 hover:border-gray-400"
                }`}
              >
                {type}
              </Button>
            ))}
          </div>

          <p className="text-sm text-gray-600">
            Showing {filteredJobs.length} job{filteredJobs.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Job Listings */}
      <div className="container py-12">
        <div className="space-y-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="border border-gray-200 rounded-2xl p-8 hover:border-gray-300 hover:shadow-lg transition-all duration-300"
            >
              <div className="grid md:grid-cols-3 gap-8">
                {/* Job Details */}
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-2xl font-bold text-slate-900">{job.title}</h3>
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                        {job.type}
                      </span>
                    </div>
                    <p className="text-lg text-gray-600">{job.company}</p>
                  </div>

                  <p className="text-gray-700 leading-relaxed">{job.description}</p>

                  {/* Skills */}
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Required Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {job.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Job Info Sidebar */}
                <div className="space-y-6">
                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">LOCATION</p>
                      <p className="text-slate-900 font-medium">{job.location}</p>
                    </div>
                  </div>

                  {/* Salary */}
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">SALARY</p>
                      <p className="text-slate-900 font-medium">{job.salary}</p>
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="flex items-start gap-3">
                    <Briefcase className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">EXPERIENCE</p>
                      <p className="text-slate-900 font-medium">{job.experience}</p>
                    </div>
                  </div>

                  {/* Posted */}
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">POSTED</p>
                      <p className="text-slate-900 font-medium">{job.postedDays}d ago</p>
                    </div>
                  </div>

                  {/* Apply Button */}
                  <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-lg py-3">
                    Apply Now
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg">No jobs found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-slate-900 text-white py-16">
        <div className="container text-center space-y-6">
          <h2 className="text-4xl font-bold">Can't Find the Right Job?</h2>
          <p className="text-gray-300 text-lg">Set up job alerts and we'll notify you when new opportunities match your profile.</p>
          <Button className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-6 rounded-lg">
            Create Job Alert
          </Button>
        </div>
      </div>
    </div>
  );
}
