"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Building, Calculator, FileText, User, CheckCircle } from "lucide-react"

export default function QuotationPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    projectType: "",
    plotSize: "",
    buildingArea: "",
    floors: "",
    budget: "",
    timeline: "",
    services: [] as string[],
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Quotation request:", formData)
    setIsSubmitted(true)
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleServiceChange = (service: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      services: checked ? [...prev.services, service] : prev.services.filter((s) => s !== service),
    }))
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center">
        <Card className="max-w-md mx-auto text-center">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-600">Quotation Request Sent!</CardTitle>
            <CardDescription>
              Thank you for your request. We'll prepare a detailed quotation and send it to you within 48 hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link href="/">Return to Home</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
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
      <nav className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 relative z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center space-x-2 group">
              <Building className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Bastu Naksha Associates
              </span>
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              {["Home", "Projects", "Services", "Book Appointment", "Get Quote", "Dashboard"].map((item) => (
                <Link
                  key={item}
                  href={
                    item === "Home"
                      ? "/"
                      : item === "Book Appointment"
                        ? "/appointments"
                        : item === "Get Quote"
                          ? "/quotation"
                          : `/${item.toLowerCase().replace(" ", "-")}`
                  }
                  className={`relative text-gray-600 hover:text-primary transition-all duration-300 hover:scale-105 ${
                    item === "Get Quote" ? "text-gray-900 font-medium" : ""
                  }`}
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 hover:w-full"></span>
                </Link>
              ))}
            </div>
            <Button className="relative overflow-hidden group" asChild>
              <Link href="/contact">
                <span className="relative z-10 transition-colors duration-300 group-hover:text-white">Contact Us</span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-r from-white via-blue-50 to-purple-50 py-16 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Get Free Quotation
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Provide your project details and receive a comprehensive quotation tailored to your requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Quotation Form */}
      <section className="py-16 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Calculator className="h-6 w-6 mr-2 text-primary" />
                  Project Quotation Request
                </CardTitle>
                <CardDescription>
                  Please provide detailed information about your project to receive an accurate quotation.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <User className="h-5 w-5 mr-2 text-primary" />
                      Personal Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter your phone number"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="location">Project Location</Label>
                        <Input
                          id="location"
                          placeholder="City, Area"
                          value={formData.location}
                          onChange={(e) => handleInputChange("location", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <Building className="h-5 w-5 mr-2 text-primary" />
                      Project Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="projectType">Project Type</Label>
                        <Select
                          value={formData.projectType}
                          onValueChange={(value) => handleInputChange("projectType", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select project type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="residential-house">Residential House</SelectItem>
                            <SelectItem value="apartment-building">Apartment Building</SelectItem>
                            <SelectItem value="commercial-building">Commercial Building</SelectItem>
                            <SelectItem value="office-building">Office Building</SelectItem>
                            <SelectItem value="renovation">Renovation</SelectItem>
                            <SelectItem value="interior-design">Interior Design</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="floors">Number of Floors</Label>
                        <Select value={formData.floors} onValueChange={(value) => handleInputChange("floors", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select floors" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">1 Floor</SelectItem>
                            <SelectItem value="2">2 Floors</SelectItem>
                            <SelectItem value="3">3 Floors</SelectItem>
                            <SelectItem value="4">4 Floors</SelectItem>
                            <SelectItem value="5+">5+ Floors</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="plotSize">Plot Size (sq ft)</Label>
                        <Input
                          id="plotSize"
                          placeholder="e.g., 2500"
                          value={formData.plotSize}
                          onChange={(e) => handleInputChange("plotSize", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="buildingArea">Building Area (sq ft)</Label>
                        <Input
                          id="buildingArea"
                          placeholder="e.g., 3000"
                          value={formData.buildingArea}
                          onChange={(e) => handleInputChange("buildingArea", e.target.value)}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Budget and Timeline */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <Calculator className="h-5 w-5 mr-2 text-primary" />
                      Budget & Timeline
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="budget">Budget Range (BDT)</Label>
                        <Select value={formData.budget} onValueChange={(value) => handleInputChange("budget", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select budget range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="10-25-lakh">10-25 Lakh</SelectItem>
                            <SelectItem value="25-50-lakh">25-50 Lakh</SelectItem>
                            <SelectItem value="50-1-crore">50 Lakh - 1 Crore</SelectItem>
                            <SelectItem value="1-2-crore">1-2 Crore</SelectItem>
                            <SelectItem value="2-crore-plus">2+ Crore</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="timeline">Project Timeline</Label>
                        <Select
                          value={formData.timeline}
                          onValueChange={(value) => handleInputChange("timeline", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="3-6-months">3-6 Months</SelectItem>
                            <SelectItem value="6-12-months">6-12 Months</SelectItem>
                            <SelectItem value="1-2-years">1-2 Years</SelectItem>
                            <SelectItem value="2-years-plus">2+ Years</SelectItem>
                            <SelectItem value="flexible">Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Services Required */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center">
                      <FileText className="h-5 w-5 mr-2 text-primary" />
                      Services Required
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        "Architectural Design",
                        "Structural Design",
                        "Interior Design",
                        "Project Management",
                        "Construction Supervision",
                        "3D Visualization",
                        "Landscape Design",
                        "MEP Design",
                      ].map((service) => (
                        <div key={service} className="flex items-center space-x-2">
                          <Checkbox
                            id={service}
                            checked={formData.services.includes(service)}
                            onCheckedChange={(checked) => handleServiceChange(service, checked as boolean)}
                          />
                          <Label htmlFor={service} className="text-sm">
                            {service}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Project Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your project requirements, special features, preferences, and any other details..."
                      value={formData.description}
                      onChange={(e) => handleInputChange("description", e.target.value)}
                      rows={4}
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300 transform hover:scale-105"
                  >
                    <Calculator className="h-4 w-4 mr-2" />
                    Request Quotation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
