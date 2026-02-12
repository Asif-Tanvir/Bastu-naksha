"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Building,
  Clock,
  CheckCircle,
  AlertCircle,
  MessageSquare,
  FileText,
  Download,
  Upload,
  Bell,
  Calendar,
  User,
  Sparkles,
  Zap,
} from "lucide-react"

export default function ClientPortalPage() {
  const [selectedProject, setSelectedProject] = useState("1")
  const [newComment, setNewComment] = useState("")
  const [isVisible, setIsVisible] = useState(false)
  const [progressAnimation, setProgressAnimation] = useState(0)

  useEffect(() => {
    setIsVisible(true)
    // Animate progress bars
    setTimeout(() => setProgressAnimation(65), 500)
  }, [])

  // Mock client projects data
  const clientProjects = [
    {
      id: "1",
      name: "Modern Villa Residence",
      type: "Residential",
      startDate: "2024-01-15",
      expectedCompletion: "2024-08-15",
      currentPhase: "3D Visualization",
      progress: 65,
      status: "In Progress",
      budget: "$450,000",
      architect: "Architect Asif Mohammad Tanvir",
    },
    {
      id: "2",
      name: "Office Complex Renovation",
      type: "Commercial",
      startDate: "2024-02-01",
      expectedCompletion: "2024-06-30",
      currentPhase: "Structural Design",
      progress: 40,
      status: "In Progress",
      budget: "$280,000",
      architect: "Architect Asif Mohammad Tanvir",
    },
  ]

  const projectPhases = [
    {
      id: 1,
      name: "Initial Consultation",
      status: "completed",
      date: "2024-01-15",
      description: "Project requirements discussion and site visit",
    },
    {
      id: 2,
      name: "Concept Design",
      status: "completed",
      date: "2024-01-22",
      description: "Initial design concepts and layouts",
    },
    {
      id: 3,
      name: "Client Approval",
      status: "completed",
      date: "2024-02-05",
      description: "Design approval and modifications",
    },
    {
      id: 4,
      name: "Detailed Drawings",
      status: "completed",
      date: "2024-02-20",
      description: "Architectural drawings and floor plans",
    },
    {
      id: 5,
      name: "Structural Design",
      status: "completed",
      date: "2024-03-10",
      description: "Structural engineering and calculations",
    },
    {
      id: 6,
      name: "3D Visualization",
      status: "in-progress",
      date: "2024-03-25",
      description: "3D renderings and virtual walkthrough",
    },
    {
      id: 7,
      name: "Final Approval",
      status: "pending",
      date: "2024-04-10",
      description: "Final design approval before construction",
    },
    {
      id: 8,
      name: "Construction Documents",
      status: "pending",
      date: "2024-04-25",
      description: "Detailed construction drawings and specifications",
    },
    {
      id: 9,
      name: "Permit Submission",
      status: "pending",
      date: "2024-05-15",
      description: "Building permit application and approval",
    },
    {
      id: 10,
      name: "Construction Phase",
      status: "pending",
      date: "2024-06-01",
      description: "Construction supervision and quality control",
    },
  ]

  const projectFiles = [
    {
      id: 1,
      name: "Floor Plans - Rev 3.pdf",
      type: "PDF",
      size: "2.4 MB",
      uploadDate: "2024-03-20",
      category: "Drawings",
    },
    {
      id: 2,
      name: "3D Exterior Render.jpg",
      type: "Image",
      size: "8.1 MB",
      uploadDate: "2024-03-25",
      category: "Renderings",
    },
    {
      id: 3,
      name: "Material Specifications.docx",
      type: "Document",
      size: "1.2 MB",
      uploadDate: "2024-03-18",
      category: "Specifications",
    },
    {
      id: 4,
      name: "Structural Calculations.pdf",
      type: "PDF",
      size: "3.8 MB",
      uploadDate: "2024-03-15",
      category: "Engineering",
    },
  ]

  const projectComments = [
    {
      id: 1,
      author: "Architect Asif Mohammad Tanvir",
      role: "Architect",
      date: "2024-03-25",
      time: "10:30 AM",
      message:
        "3D visualization for the exterior is now complete. Please review and let us know if you'd like any modifications to the facade design.",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 2,
      author: "John Smith",
      role: "Client",
      date: "2024-03-24",
      time: "2:15 PM",
      message: "The structural design looks great! Could we explore adding a skylight in the main living area?",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    {
      id: 3,
      author: "Design Team",
      role: "Staff",
      date: "2024-03-22",
      time: "4:45 PM",
      message:
        "Structural engineering phase completed. All calculations have been verified and approved by our structural engineer.",
      avatar: "/placeholder.svg?height=40&width=40",
    },
  ]

  const currentProject = clientProjects.find((p) => p.id === selectedProject)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 border-green-200"
      case "in-progress":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "pending":
        return "bg-gray-100 text-gray-800 border-gray-200"
      case "needs-attention":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "in-progress":
        return <Clock className="h-4 w-4 text-blue-600 animate-spin" />
      case "needs-attention":
        return <AlertCircle className="h-4 w-4 text-red-600 animate-pulse" />
      default:
        return <Clock className="h-4 w-4 text-gray-600" />
    }
  }

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newComment.trim()) {
      console.log("New comment:", newComment)
      setNewComment("")
      // Add success animation
      const button = e.target as HTMLFormElement
      button.classList.add("animate-pulse")
      setTimeout(() => button.classList.remove("animate-pulse"), 1000)
      alert("Comment submitted successfully!")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Navigation */}
      <nav
        className={`border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 relative z-50 transition-all duration-500 ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <Building className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Bastu Naksha Associates
              </span>
            </Link>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Bell className="h-5 w-5 text-gray-600 hover:text-primary transition-colors duration-300 cursor-pointer" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </div>
              <Avatar className="ring-2 ring-primary/20 transition-all duration-300 hover:ring-primary/40">
                <AvatarImage src="/placeholder.svg?height=32&width=32" />
                <AvatarFallback className="bg-gradient-to-r from-primary to-blue-600 text-white">JS</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium bg-gradient-to-r from-slate-700 to-slate-500 bg-clip-text text-transparent">
                John Smith
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section
        className={`bg-gradient-to-r from-white via-blue-50 to-purple-50 py-8 border-b relative z-10 transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
                Client Portal
              </h1>
              <p className="text-gray-600 mt-2 flex items-center">
                <Sparkles className="h-4 w-4 mr-2 text-primary animate-pulse" />
                Track your project progress and communicate with our team
              </p>
            </div>
            <Button className="group relative overflow-hidden bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300 transform hover:scale-105">
              <MessageSquare className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
              <span className="relative z-10">Contact Architect</span>
              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </Button>
          </div>
        </div>
      </section>

      {/* Project Selection */}
      <section className="py-6 bg-white/80 backdrop-blur-sm border-b relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 overflow-x-auto">
            {clientProjects.map((project, index) => (
              <Card
                key={project.id}
                className={`min-w-80 cursor-pointer transition-all duration-500 transform hover:scale-105 hover:-translate-y-1 ${
                  selectedProject === project.id ? "ring-2 ring-primary shadow-lg shadow-primary/20" : "hover:shadow-xl"
                } ${isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
                style={{ transitionDelay: `${index * 200}ms` }}
                onClick={() => setSelectedProject(project.id)}
              >
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg group-hover:text-primary transition-colors duration-300">
                        {project.name}
                      </CardTitle>
                      <CardDescription className="flex items-center">
                        <Zap className="h-3 w-3 mr-1 text-primary" />
                        {project.type}
                      </CardDescription>
                    </div>
                    <Badge
                      className={`${getStatusColor(project.status.toLowerCase().replace(" ", "-"))} transition-all duration-300 hover:scale-110`}
                    >
                      {project.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-medium text-primary">{project.progress}%</span>
                    </div>
                    <Progress
                      value={selectedProject === project.id ? progressAnimation : project.progress}
                      className="h-3 transition-all duration-1000"
                    />
                    <div className="text-sm text-gray-600 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      Current Phase: <span className="font-medium ml-1">{project.currentPhase}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Details */}
      {currentProject && (
        <section className="py-8 relative z-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <Tabs defaultValue="timeline" className="space-y-6">
                  <TabsList className="grid w-full grid-cols-4 bg-white/80 backdrop-blur-sm">
                    {["timeline", "files", "comments", "details"].map((tab, index) => (
                      <TabsTrigger
                        key={tab}
                        value={tab}
                        className="transition-all duration-300 hover:scale-105 data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-blue-600 data-[state=active]:text-white"
                      >
                        {tab.charAt(0).toUpperCase() + tab.slice(1)}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  <TabsContent value="timeline">
                    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Calendar className="h-5 w-5 mr-2 text-primary" />
                          Project Timeline
                        </CardTitle>
                        <CardDescription>Track the progress of your project phases</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {projectPhases.map((phase, index) => (
                            <div
                              key={phase.id}
                              className={`flex items-start space-x-4 p-4 rounded-lg transition-all duration-500 hover:bg-gradient-to-r hover:from-primary/5 hover:to-blue-500/5 hover:scale-105 ${
                                isVisible ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
                              }`}
                              style={{ transitionDelay: `${index * 100}ms` }}
                            >
                              <div className="flex-shrink-0 relative">
                                {getStatusIcon(phase.status)}
                                {index < projectPhases.length - 1 && (
                                  <div className="absolute top-6 left-2 w-0.5 h-12 bg-gradient-to-b from-gray-300 to-transparent"></div>
                                )}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <h4 className="text-sm font-medium text-gray-900 hover:text-primary transition-colors duration-300">
                                    {phase.name}
                                  </h4>
                                  <Badge
                                    className={`${getStatusColor(phase.status)} transition-all duration-300 hover:scale-110`}
                                    variant="secondary"
                                  >
                                    {phase.status.replace("-", " ")}
                                  </Badge>
                                </div>
                                <p className="text-sm text-gray-600 mt-1">{phase.description}</p>
                                <p className="text-xs text-gray-500 mt-1 flex items-center">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {phase.status === "completed" ? "Completed on" : "Expected"}: {phase.date}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="files">
                    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <FileText className="h-5 w-5 mr-2 text-primary" />
                          Project Files
                        </CardTitle>
                        <CardDescription>Download drawings, renderings, and project documents</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {projectFiles.map((file, index) => (
                            <div
                              key={file.id}
                              className={`flex items-center justify-between p-4 border rounded-lg transition-all duration-500 hover:shadow-lg hover:scale-105 hover:bg-gradient-to-r hover:from-primary/5 hover:to-blue-500/5 ${
                                isVisible ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
                              }`}
                              style={{ transitionDelay: `${index * 150}ms` }}
                            >
                              <div className="flex items-center space-x-3">
                                <FileText className="h-8 w-8 text-primary transition-transform duration-300 hover:scale-110" />
                                <div>
                                  <h4 className="font-medium hover:text-primary transition-colors duration-300">
                                    {file.name}
                                  </h4>
                                  <p className="text-sm text-gray-600">
                                    {file.category} • {file.size} • {file.uploadDate}
                                  </p>
                                </div>
                              </div>
                              <Button
                                size="sm"
                                variant="outline"
                                className="group hover:bg-primary hover:text-white transition-all duration-300 bg-transparent"
                              >
                                <Download className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:translate-y-1" />
                                Download
                              </Button>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="comments">
                    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <MessageSquare className="h-5 w-5 mr-2 text-primary" />
                          Project Communication
                        </CardTitle>
                        <CardDescription>Communicate with your project team</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-6">
                          {/* Comment Form */}
                          <form
                            onSubmit={handleCommentSubmit}
                            className="space-y-4 p-4 bg-gradient-to-r from-primary/5 to-blue-500/5 rounded-lg"
                          >
                            <div>
                              <Label htmlFor="comment" className="flex items-center">
                                <Sparkles className="h-4 w-4 mr-2 text-primary" />
                                Add a comment or suggestion
                              </Label>
                              <Textarea
                                id="comment"
                                placeholder="Share your thoughts, questions, or modification requests..."
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                rows={3}
                                className="mt-2 transition-all duration-300 focus:ring-2 focus:ring-primary/50"
                              />
                            </div>
                            <Button
                              type="submit"
                              className="group relative overflow-hidden bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300 transform hover:scale-105"
                            >
                              <MessageSquare className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                              <span className="relative z-10">Post Comment</span>
                              <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                            </Button>
                          </form>

                          {/* Comments List */}
                          <div className="space-y-4">
                            {projectComments.map((comment, index) => (
                              <div
                                key={comment.id}
                                className={`flex space-x-3 transition-all duration-500 ${
                                  isVisible ? "translate-x-0 opacity-100" : "translate-x-5 opacity-0"
                                }`}
                                style={{ transitionDelay: `${index * 200}ms` }}
                              >
                                <Avatar className="ring-2 ring-primary/20 transition-all duration-300 hover:ring-primary/40">
                                  <AvatarImage src={comment.avatar || "/placeholder.svg"} />
                                  <AvatarFallback className="bg-gradient-to-r from-primary to-blue-600 text-white">
                                    {comment.author
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1">
                                  <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 transition-all duration-300 hover:shadow-lg hover:scale-105">
                                    <div className="flex items-center justify-between mb-2">
                                      <h4 className="font-medium text-primary">{comment.author}</h4>
                                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                                        <Badge
                                          variant="outline"
                                          className="transition-all duration-300 hover:scale-110"
                                        >
                                          {comment.role}
                                        </Badge>
                                        <span>{comment.date}</span>
                                        <span>{comment.time}</span>
                                      </div>
                                    </div>
                                    <p className="text-gray-700">{comment.message}</p>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="details">
                    <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                      <CardHeader>
                        <CardTitle className="flex items-center">
                          <Building className="h-5 w-5 mr-2 text-primary" />
                          Project Details
                        </CardTitle>
                        <CardDescription>Complete project information and specifications</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            {[
                              { label: "Project Name", value: currentProject.name },
                              { label: "Project Type", value: currentProject.type },
                              { label: "Lead Architect", value: currentProject.architect },
                              { label: "Budget", value: currentProject.budget, highlight: true },
                            ].map((item, index) => (
                              <div
                                key={index}
                                className={`p-3 rounded-lg transition-all duration-500 hover:bg-gradient-to-r hover:from-primary/5 hover:to-blue-500/5 hover:scale-105 ${
                                  isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                                }`}
                                style={{ transitionDelay: `${index * 100}ms` }}
                              >
                                <Label className="text-sm font-medium text-gray-600 flex items-center">
                                  <Sparkles className="h-3 w-3 mr-1 text-primary" />
                                  {item.label}
                                </Label>
                                <p
                                  className={`${item.highlight ? "text-lg font-semibold text-primary" : ""} transition-colors duration-300 hover:text-primary`}
                                >
                                  {item.value}
                                </p>
                              </div>
                            ))}
                          </div>
                          <div className="space-y-4">
                            {[
                              { label: "Start Date", value: currentProject.startDate },
                              { label: "Expected Completion", value: currentProject.expectedCompletion },
                              { label: "Current Phase", value: currentProject.currentPhase },
                              { label: "Overall Progress", value: null, progress: currentProject.progress },
                            ].map((item, index) => (
                              <div
                                key={index}
                                className={`p-3 rounded-lg transition-all duration-500 hover:bg-gradient-to-r hover:from-primary/5 hover:to-blue-500/5 hover:scale-105 ${
                                  isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                                }`}
                                style={{ transitionDelay: `${(index + 4) * 100}ms` }}
                              >
                                <Label className="text-sm font-medium text-gray-600 flex items-center">
                                  <Sparkles className="h-3 w-3 mr-1 text-primary" />
                                  {item.label}
                                </Label>
                                {item.progress !== undefined ? (
                                  <div className="flex items-center space-x-2 mt-2">
                                    <Progress value={progressAnimation} className="flex-1 h-3" />
                                    <span className="text-sm font-medium text-primary">{item.progress}%</span>
                                  </div>
                                ) : (
                                  <p className="transition-colors duration-300 hover:text-primary">{item.value}</p>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {[
                  {
                    title: "Upcoming Milestones",
                    icon: Calendar,
                    content: [
                      { label: "3D Visualization", status: "In Progress", badge: true },
                      { label: "Final Approval", date: "Apr 10" },
                      { label: "Construction Docs", date: "Apr 25" },
                    ],
                  },
                  {
                    title: "Project Team",
                    icon: User,
                    content: [
                      { name: "Asif Mohammad Tanvir", role: "Lead Architect", avatar: "AT" },
                      { name: "Design Team", role: "Interior Design", avatar: "DT" },
                      { name: "Structural Engineer", role: "Engineering", avatar: "SE" },
                    ],
                  },
                ].map((section, sectionIndex) => (
                  <Card
                    key={sectionIndex}
                    className={`bg-white/80 backdrop-blur-sm border-0 shadow-xl transition-all duration-500 hover:shadow-2xl hover:scale-105 ${
                      isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                    }`}
                    style={{ transitionDelay: `${sectionIndex * 300}ms` }}
                  >
                    <CardHeader>
                      <CardTitle className="flex items-center text-lg">
                        <section.icon className="h-5 w-5 mr-2 text-primary" />
                        {section.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {section.content.map((item: any, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between transition-all duration-300 hover:scale-105"
                          >
                            {item.name ? (
                              <div className="flex items-center space-x-3">
                                <Avatar className="h-8 w-8 ring-2 ring-primary/20">
                                  <AvatarFallback className="bg-gradient-to-r from-primary to-blue-600 text-white text-xs">
                                    {item.avatar}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="text-sm font-medium hover:text-primary transition-colors duration-300">
                                    {item.name}
                                  </p>
                                  <p className="text-xs text-gray-600">{item.role}</p>
                                </div>
                              </div>
                            ) : (
                              <>
                                <span className="text-sm hover:text-primary transition-colors duration-300">
                                  {item.label}
                                </span>
                                {item.badge ? (
                                  <Badge variant="outline" className="transition-all duration-300 hover:scale-110">
                                    In Progress
                                  </Badge>
                                ) : (
                                  <span className="text-xs text-gray-500">{item.date}</span>
                                )}
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}

                <Card className="bg-gradient-to-br from-primary/5 to-blue-500/5 border-0 shadow-xl transition-all duration-500 hover:shadow-2xl hover:scale-105">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Zap className="h-5 w-5 mr-2 text-primary" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { icon: Upload, label: "Upload Files" },
                      { icon: Calendar, label: "Schedule Meeting" },
                      { icon: MessageSquare, label: "Request Changes" },
                    ].map((action, index) => (
                      <Button
                        key={index}
                        className="w-full group relative overflow-hidden bg-white/80 text-gray-700 hover:bg-gradient-to-r hover:from-primary hover:to-blue-600 hover:text-white transition-all duration-300 transform hover:scale-105"
                        variant="outline"
                      >
                        <action.icon className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:rotate-12" />
                        <span className="relative z-10">{action.label}</span>
                        <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes grid-move {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
