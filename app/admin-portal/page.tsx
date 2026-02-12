"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Building, Users, Clock, CheckCircle, Plus, Edit, FileText, Upload, Send, Settings } from "lucide-react"

export default function AdminPortalPage() {
  const [selectedProject, setSelectedProject] = useState("1")
  const [updateMessage, setUpdateMessage] = useState("")
  const [newPhaseStatus, setNewPhaseStatus] = useState("")

  // Mock projects data for admin
  const allProjects = [
    {
      id: "1",
      name: "Modern Villa Residence",
      client: "John Smith",
      type: "Residential",
      startDate: "2024-01-15",
      expectedCompletion: "2024-08-15",
      currentPhase: "3D Visualization",
      progress: 65,
      status: "In Progress",
      budget: "$450,000",
      assignedTo: "Architect Asif Mohammad Tanvir",
      priority: "High",
    },
    {
      id: "2",
      name: "Office Complex Renovation",
      client: "ABC Corporation",
      type: "Commercial",
      startDate: "2024-02-01",
      expectedCompletion: "2024-06-30",
      currentPhase: "Structural Design",
      progress: 40,
      status: "In Progress",
      budget: "$280,000",
      assignedTo: "Design Team",
      priority: "Medium",
    },
    {
      id: "3",
      name: "Residential Interior Design",
      client: "Sarah Johnson",
      type: "Interior",
      startDate: "2024-03-01",
      expectedCompletion: "2024-05-15",
      currentPhase: "Material Selection",
      progress: 25,
      status: "In Progress",
      budget: "$85,000",
      assignedTo: "Interior Team",
      priority: "Low",
    },
  ]

  const projectPhases = [
    {
      id: 1,
      name: "Initial Consultation",
      status: "completed",
      assignee: "Architect Asif Mohammad Tanvir",
      dueDate: "2024-01-15",
    },
    { id: 2, name: "Concept Design", status: "completed", assignee: "Design Team", dueDate: "2024-01-22" },
    { id: 3, name: "Client Approval", status: "completed", assignee: "Project Manager", dueDate: "2024-02-05" },
    { id: 4, name: "Detailed Drawings", status: "completed", assignee: "CAD Team", dueDate: "2024-02-20" },
    { id: 5, name: "Structural Design", status: "completed", assignee: "Structural Engineer", dueDate: "2024-03-10" },
    { id: 6, name: "3D Visualization", status: "in-progress", assignee: "3D Team", dueDate: "2024-03-25" },
    { id: 7, name: "Final Approval", status: "pending", assignee: "Project Manager", dueDate: "2024-04-10" },
    { id: 8, name: "Construction Documents", status: "pending", assignee: "Technical Team", dueDate: "2024-04-25" },
    { id: 9, name: "Permit Submission", status: "pending", assignee: "Legal Team", dueDate: "2024-05-15" },
    { id: 10, name: "Construction Phase", status: "pending", assignee: "Site Supervisor", dueDate: "2024-06-01" },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "pending":
        return "bg-gray-100 text-gray-800"
      case "needs-attention":
        return "bg-red-100 text-red-800"
      case "High":
        return "bg-red-100 text-red-800"
      case "Medium":
        return "bg-yellow-100 text-yellow-800"
      case "Low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handlePhaseUpdate = (phaseId: number, newStatus: string) => {
    // Here you would update the phase status in your backend
    console.log(`Updating phase ${phaseId} to ${newStatus}`)
    alert(`Phase updated to ${newStatus}`)
  }

  const handleSendUpdate = () => {
    if (updateMessage.trim()) {
      // Here you would send the update to the client
      console.log("Sending update:", updateMessage)
      alert("Update sent to client successfully!")
      setUpdateMessage("")
    }
  }

  const currentProject = allProjects.find((p) => p.id === selectedProject)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="border-b bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-2">
              <Building className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold">Bastu Naksha Associates</span>
            </Link>
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium">Admin Portal</span>
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-white py-8 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Project Management Dashboard</h1>
              <p className="text-gray-600 mt-2">Manage projects, update phases, and communicate with clients</p>
            </div>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Project
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Active Projects</p>
                    <p className="text-2xl font-bold">{allProjects.length}</p>
                  </div>
                  <Building className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Pending Approvals</p>
                    <p className="text-2xl font-bold">5</p>
                  </div>
                  <Clock className="h-8 w-8 text-yellow-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Completed This Month</p>
                    <p className="text-2xl font-bold">12</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Team Members</p>
                    <p className="text-2xl font-bold">24</p>
                  </div>
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="projects" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="projects">All Projects</TabsTrigger>
              <TabsTrigger value="phases">Phase Management</TabsTrigger>
              <TabsTrigger value="communication">Client Communication</TabsTrigger>
              <TabsTrigger value="files">File Management</TabsTrigger>
            </TabsList>

            <TabsContent value="projects">
              <Card>
                <CardHeader>
                  <CardTitle>Project Overview</CardTitle>
                  <CardDescription>Manage all active projects and their current status</CardDescription>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Project Name</TableHead>
                        <TableHead>Client</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Current Phase</TableHead>
                        <TableHead>Progress</TableHead>
                        <TableHead>Priority</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {allProjects.map((project) => (
                        <TableRow key={project.id}>
                          <TableCell className="font-medium">{project.name}</TableCell>
                          <TableCell>{project.client}</TableCell>
                          <TableCell>{project.type}</TableCell>
                          <TableCell>{project.currentPhase}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Progress value={project.progress} className="w-16" />
                              <span className="text-sm">{project.progress}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(project.priority)}>{project.priority}</Badge>
                          </TableCell>
                          <TableCell>{project.expectedCompletion}</TableCell>
                          <TableCell>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="phases">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Selection</CardTitle>
                    <CardDescription>Select a project to manage its phases</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Select value={selectedProject} onValueChange={setSelectedProject}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a project" />
                      </SelectTrigger>
                      <SelectContent>
                        {allProjects.map((project) => (
                          <SelectItem key={project.id} value={project.id}>
                            {project.name} - {project.client}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Update</CardTitle>
                    <CardDescription>Send an update to the client</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Textarea
                      placeholder="Enter project update message..."
                      value={updateMessage}
                      onChange={(e) => setUpdateMessage(e.target.value)}
                      rows={3}
                    />
                    <Button onClick={handleSendUpdate} className="w-full">
                      <Send className="h-4 w-4 mr-2" />
                      Send Update to Client
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {currentProject && (
                <Card className="mt-6">
                  <CardHeader>
                    <CardTitle>Phase Management - {currentProject.name}</CardTitle>
                    <CardDescription>Update project phases and notify clients of progress</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {projectPhases.map((phase) => (
                        <div key={phase.id} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex-1">
                            <h4 className="font-medium">{phase.name}</h4>
                            <p className="text-sm text-gray-600">
                              Assigned to: {phase.assignee} • Due: {phase.dueDate}
                            </p>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Badge className={getStatusColor(phase.status)}>{phase.status.replace("-", " ")}</Badge>
                            <Select value={phase.status} onValueChange={(value) => handlePhaseUpdate(phase.id, value)}>
                              <SelectTrigger className="w-40">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="in-progress">In Progress</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                                <SelectItem value="needs-attention">Needs Attention</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="communication">
              <Card>
                <CardHeader>
                  <CardTitle>Client Communication Center</CardTitle>
                  <CardDescription>Manage all client communications and notifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Send Notification</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div>
                            <Label>Select Project</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Choose project" />
                              </SelectTrigger>
                              <SelectContent>
                                {allProjects.map((project) => (
                                  <SelectItem key={project.id} value={project.id}>
                                    {project.name}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Notification Type</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select type" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="phase-update">Phase Update</SelectItem>
                                <SelectItem value="approval-needed">Approval Needed</SelectItem>
                                <SelectItem value="file-uploaded">New File Uploaded</SelectItem>
                                <SelectItem value="meeting-scheduled">Meeting Scheduled</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div>
                            <Label>Message</Label>
                            <Textarea placeholder="Enter notification message..." rows={3} />
                          </div>
                          <Button className="w-full">
                            <Send className="h-4 w-4 mr-2" />
                            Send Notification
                          </Button>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Recent Communications</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-3">
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <p className="text-sm font-medium">3D Visualization Complete</p>
                              <p className="text-xs text-gray-600">Sent to John Smith • 2 hours ago</p>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <p className="text-sm font-medium">Approval Required</p>
                              <p className="text-xs text-gray-600">Sent to ABC Corporation • 1 day ago</p>
                            </div>
                            <div className="p-3 bg-gray-50 rounded-lg">
                              <p className="text-sm font-medium">New Files Uploaded</p>
                              <p className="text-xs text-gray-600">Sent to Sarah Johnson • 2 days ago</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="files">
              <Card>
                <CardHeader>
                  <CardTitle>File Management</CardTitle>
                  <CardDescription>Upload and manage project files for client access</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium mb-2">Upload Project Files</h3>
                      <p className="text-gray-600 mb-4">Drag and drop files here or click to browse</p>
                      <Button>
                        <Upload className="h-4 w-4 mr-2" />
                        Choose Files
                      </Button>
                    </div>

                    <div>
                      <h4 className="font-medium mb-4">Recent Uploads</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <FileText className="h-6 w-6 text-primary" />
                            <div>
                              <p className="font-medium">Floor Plans - Rev 4.pdf</p>
                              <p className="text-sm text-gray-600">Modern Villa Residence • 3.2 MB</p>
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Uploaded</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center space-x-3">
                            <FileText className="h-6 w-6 text-primary" />
                            <div>
                              <p className="font-medium">3D Exterior View.jpg</p>
                              <p className="text-sm text-gray-600">Office Complex • 8.7 MB</p>
                            </div>
                          </div>
                          <Badge className="bg-blue-100 text-blue-800">Processing</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}
