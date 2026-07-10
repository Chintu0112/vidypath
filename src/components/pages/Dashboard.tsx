import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLocation } from "@/lib/wouter-compat";
import {
  LayoutDashboard,
  User,
  FileText,
  BookOpen,
  Briefcase,
  Settings,
  LogOut,
  Menu,
  X,
  Upload,
  Plus,
  Download,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  Award,
  Bell,
  Lock,
  Eye,
} from "lucide-react";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "profile", label: "Profile", icon: User },
    { id: "portfolio", label: "Portfolio", icon: FileText },
    { id: "resume", label: "Resume", icon: FileText },
    { id: "learning", label: "Learning", icon: BookOpen },
    { id: "jobs", label: "Applications", icon: Briefcase },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Mock user data
  const user = {
    name: "Alex Chen",
    role: "Product Designer",
    email: "alex@vidypath.com",
    avatar: "https://d2xsxph8kpxj0f.cloudfront.net/310519663462671136/c2EYT8h7YSxNXVDQEwuLR4/testimonial-avatar-1-K4RZ4gzLqxr6VUEpzwPAzj.webp",
    bio: "Passionate about creating beautiful user experiences",
    location: "Mumbai, India",
    portfolio: 12,
    followers: 342,
    following: 128,
  };

  const portfolioItems = [
    { id: 1, title: "E-Commerce Redesign", category: "UI/UX", status: "Published" },
    { id: 2, title: "Mobile App Design", category: "UI/UX", status: "Draft" },
    { id: 3, title: "Brand Identity", category: "Branding", status: "Published" },
  ];

  const enrolledCourses = [
    { id: 1, title: "Advanced UI Design", progress: 75, instructor: "Sarah Johnson" },
    { id: 2, title: "Motion Design Basics", progress: 45, instructor: "Lisa Wang" },
    { id: 3, title: "Design Systems", progress: 100, instructor: "Michael Chen" },
  ];

  const jobApplications = [
    { id: 1, company: "TechVision Studios", position: "Senior Designer", status: "Interview", date: "2 days ago" },
    { id: 2, company: "Creative Agency", position: "UI/UX Designer", status: "Applied", date: "5 days ago" },
    { id: 3, company: "StartUp Ventures", position: "Brand Designer", status: "Rejected", date: "1 week ago" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-slate-900 text-white transition-all duration-300 fixed h-screen left-0 top-0 overflow-y-auto z-40`}
      >
        <div className="p-6 flex items-center justify-between">
          <div className={`flex items-center gap-3 ${!sidebarOpen && "justify-center w-full"}`}>
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
              <span className="text-slate-900 font-bold">VP</span>
            </div>
            {sidebarOpen && <span className="font-bold text-lg">Vidypath</span>}
          </div>
        </div>

        <nav className="space-y-2 px-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === item.id
                    ? "bg-blue-600 text-white"
                    : "text-gray-300 hover:bg-slate-800"
                }`}
                title={item.label}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-6 left-4 right-4">
          <button
            onClick={() => setLocation("/")}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-slate-800 transition-all"
            title="Logout"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`${sidebarOpen ? "ml-64" : "ml-20"} flex-1 transition-all duration-300`}>
        {/* Top Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition relative">
              <Bell className="w-6 h-6 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
          </div>
        </div>

        {/* Content Area */}
        <div className="p-8">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl font-bold text-slate-900">Welcome back, {user.name}!</h1>
                <p className="text-gray-600 mt-2">Here's your creative career dashboard</p>
              </div>

              {/* Stats Grid */}
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  { label: "Portfolio Items", value: user.portfolio, icon: FileText },
                  { label: "Followers", value: user.followers, icon: User },
                  { label: "Following", value: user.following, icon: User },
                  { label: "Courses Completed", value: 3, icon: BookOpen },
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-gray-200">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-gray-600 text-sm">{stat.label}</p>
                          <p className="text-3xl font-bold text-slate-900 mt-2">{stat.value}</p>
                        </div>
                        <Icon className="w-12 h-12 text-blue-100" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Recent Activity */}
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Recent Portfolio */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200">
                  <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Portfolio</h2>
                  <div className="space-y-4">
                    {portfolioItems.slice(0, 2).map((item) => (
                      <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-slate-900">{item.title}</p>
                          <p className="text-sm text-gray-600">{item.category}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          item.status === "Published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Enrolled Courses */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200">
                  <h2 className="text-xl font-bold text-slate-900 mb-4">Enrolled Courses</h2>
                  <div className="space-y-4">
                    {enrolledCourses.map((course) => (
                      <div key={course.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-slate-900">{course.title}</p>
                          <p className="text-sm text-gray-600">{course.progress}%</p>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === "profile" && (
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-slate-900 mb-8">Profile Settings</h1>
              <div className="bg-white p-8 rounded-2xl border border-gray-200 space-y-6">
                {/* Avatar */}
                <div className="flex items-center gap-6">
                  <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-full" />
                  <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-lg">
                    Change Avatar
                  </Button>
                </div>

                {/* Form Fields */}
                {[
                  { label: "Full Name", value: user.name },
                  { label: "Email", value: user.email },
                  { label: "Role", value: user.role },
                  { label: "Location", value: user.location },
                  { label: "Bio", value: user.bio },
                ].map((field, idx) => (
                  <div key={idx}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">{field.label}</label>
                    <input
                      type="text"
                      defaultValue={field.value}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                ))}

                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3">
                  Save Changes
                </Button>
              </div>
            </div>
          )}

          {/* Portfolio Tab */}
          {activeTab === "portfolio" && (
            <div>
              <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-slate-900">My Portfolio</h1>
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2">
                  <Plus className="w-5 h-5" />
                  Add Project
                </Button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {portfolioItems.map((item) => (
                  <div key={item.id} className="bg-white p-6 rounded-2xl border border-gray-200 space-y-4">
                    <div className="h-40 bg-gray-200 rounded-lg"></div>
                    <div>
                      <h3 className="font-bold text-slate-900">{item.title}</h3>
                      <p className="text-sm text-gray-600">{item.category}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.status === "Published" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {item.status}
                      </span>
                      <div className="flex gap-2">
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Resume Tab */}
          {activeTab === "resume" && (
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-slate-900 mb-8">My Resume</h1>
              <div className="bg-white p-8 rounded-2xl border border-gray-200 space-y-6">
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <p className="text-blue-900 font-medium">Auto-Syncing Resume</p>
                  <p className="text-blue-700 text-sm mt-1">Your resume is automatically updated with your latest portfolio work and achievements.</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-900">Modern Resume</p>
                      <p className="text-sm text-gray-600">Last updated 2 days ago</p>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" className="rounded-lg flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download
                      </Button>
                      <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-lg">
                        Edit
                      </Button>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 flex items-center justify-center gap-2">
                  <Plus className="w-5 h-5" />
                  Create New Resume
                </Button>
              </div>
            </div>
          )}

          {/* Learning Tab */}
          {activeTab === "learning" && (
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-8">My Learning</h1>
              <div className="grid md:grid-cols-2 gap-6">
                {enrolledCourses.map((course) => (
                  <div key={course.id} className="bg-white p-6 rounded-2xl border border-gray-200 space-y-4">
                    <div className="h-40 bg-gray-200 rounded-lg"></div>
                    <div>
                      <h3 className="font-bold text-slate-900">{course.title}</h3>
                      <p className="text-sm text-gray-600">by {course.instructor}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-700">Progress</p>
                        <p className="text-sm font-bold text-slate-900">{course.progress}%</p>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full transition-all"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-lg">
                      Continue Learning
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Jobs Tab */}
          {activeTab === "jobs" && (
            <div>
              <h1 className="text-3xl font-bold text-slate-900 mb-8">Job Applications</h1>
              <div className="space-y-4">
                {jobApplications.map((app) => (
                  <div key={app.id} className="bg-white p-6 rounded-2xl border border-gray-200 flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-slate-900">{app.position}</h3>
                      <p className="text-sm text-gray-600">{app.company} • {app.date}</p>
                    </div>
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                      app.status === "Interview" ? "bg-green-100 text-green-700" :
                      app.status === "Applied" ? "bg-blue-100 text-blue-700" :
                      "bg-red-100 text-red-700"
                    }`}>
                      {app.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="max-w-2xl">
              <h1 className="text-3xl font-bold text-slate-900 mb-8">Settings</h1>
              <div className="space-y-6">
                {/* Notifications */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200">
                  <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Notifications
                  </h2>
                  <div className="space-y-4">
                    {["Email Notifications", "Job Alerts", "Course Updates", "Community Posts"].map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between">
                        <p className="text-gray-700">{item}</p>
                        <input type="checkbox" defaultChecked className="w-5 h-5" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Privacy */}
                <div className="bg-white p-6 rounded-2xl border border-gray-200">
                  <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Lock className="w-5 h-5" />
                    Privacy
                  </h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-gray-700">Public Profile</p>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-gray-700">Show Portfolio</p>
                      <input type="checkbox" defaultChecked className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Danger Zone */}
                <div className="bg-red-50 p-6 rounded-2xl border border-red-200">
                  <h2 className="text-xl font-bold text-red-900 mb-4">Danger Zone</h2>
                  <Button className="bg-red-600 hover:bg-red-700 text-white rounded-lg">
                    Delete Account
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
