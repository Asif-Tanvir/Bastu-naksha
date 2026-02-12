"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Building, Search, Filter, ArrowRight } from "lucide-react"

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const projects = [
    {
      id: 15,
      title: "UN Park - Urban Landscape Rejuvenation Project",
      description:
        "Comprehensive urban park rejuvenation and landscape design project for Panchlaish Residential Area, Chattogram. Professional landscape architecture project featuring detailed site planning, extensive green spaces with tree planting, curved pathways, children's playground with colorful equipment, meditation zones, seating areas, and recreational spaces.",
      images: ["/images/un-park-landscape.png"],
      category: "Landscape",
      year: "2015-2020",
      location: "Panchlaish, Chattogram",
      area: "Urban Park Complex",
    },
    {
      id: 14,
      title: "Shaheed Minar - Martyrs' Memorial Monument",
      description:
        "Commemorative monument design honoring national martyrs, featuring striking white geometric portal frames with the iconic red circle symbolizing Bangladesh.",
      images: ["/images/martyrs-memorial-1.jpg"],
      category: "Public",
      year: "2024",
      location: "Bangladesh",
      area: "Memorial Plaza",
    },
    {
      id: 13,
      title: "Contemporary High-Rise Residential Tower",
      description:
        "Modern multi-story residential building featuring distinctive red brick accent panels integrated with white tile cladding, large glass balconies with horizontal metal railings.",
      images: ["/images/high-rise-residential.jpg"],
      category: "Residential",
      year: "2024",
      location: "Dhaka, Bangladesh",
      area: "65,000 sq ft",
    },
    {
      id: 12,
      title: "Experiencing Season: Landscape Architecture Design",
      description:
        "Comprehensive landscape architecture project featuring seasonal design elements, sensory experiences, water bodies, flowering trees, and recreational spaces.",
      images: ["/images/landscape-design-1.jpg"],
      category: "Landscape",
      year: "2020",
      location: "CUET Architecture Department",
      area: "Campus Landscape",
    },
    {
      id: 11,
      title: "Yusuf Residence",
      description:
        "Multi-story residential complex featuring distinctive red brick exterior with white balconies, modern horizontal slat railings, and comprehensive landscaping.",
      images: ["/images/yusuf-residence-1.jpg"],
      category: "Residential",
      year: "2024",
      location: "Dhaka, Bangladesh",
      area: "25,000 sq ft",
    },
    {
      id: 10,
      title: "Contemporary Interior Design",
      description:
        "Sophisticated interior design featuring warm wood paneling, custom millwork, modern furniture, and innovative lighting solutions.",
      images: ["/images/modern-interior-1.jpg"],
      category: "Interior Design",
      year: "2024",
      location: "Dhaka, Bangladesh",
      area: "3,200 sq ft",
    },
    {
      id: 9,
      title: "Shahin Residence",
      description:
        "Contemporary single-story residential design featuring modern architectural elements with stone and white exterior finish.",
      images: ["/images/shahin-residence-1.jpg"],
      category: "Residential",
      year: "2024",
      location: "Vatirtek, Noakhali",
      area: "2,800 sq ft",
    },
    {
      id: 8,
      title: "Modern Residential Building",
      description: "Contemporary apartment building with brick facade and modern amenities.",
      images: ["/images/residential-building-1.jpg"],
      category: "Residential",
      year: "2024",
      location: "Dhaka, Bangladesh",
      area: "45,000 sq ft",
    },
    {
      id: 7,
      title: "Luxury Interior Project",
      description: "High-end interior design for residential apartment with premium finishes.",
      images: ["/images/interior-project-2.jpg"],
      category: "Interior Design",
      year: "2023",
      location: "Gulshan, Dhaka",
      area: "2,500 sq ft",
    },
    {
      id: 6,
      title: "Commercial Interior Space",
      description: "Modern office interior with open floor plan and contemporary design.",
      images: ["/images/interior-project-3.jpg"],
      category: "Interior Design",
      year: "2023",
      location: "Banani, Dhaka",
      area: "5,000 sq ft",
    },
  ]

  const categories = ["all", "Residential", "Interior Design", "Landscape", "Public", "Commercial"]

  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Navigation */}
      <nav className="border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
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
                          : `/${item.toLowerCase()}`
                  }
                  className={`relative text-gray-600 hover:text-primary transition-all duration-300 hover:scale-105 ${
                    item === "Projects" ? "text-gray-900 font-medium" : ""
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
      <section className="bg-gradient-to-r from-white via-blue-50 to-purple-50 py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Our Projects
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our portfolio of innovative architectural designs and successful project deliveries.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-48">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Card
                key={project.id}
                className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 overflow-hidden border-0 bg-white/80 backdrop-blur-sm"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={project.images[0] || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                    <Badge className="bg-white/90 text-slate-900 backdrop-blur-sm">{project.category}</Badge>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm text-gray-500 font-medium">{project.year}</span>
                    <span className="text-sm text-gray-500">{project.area}</span>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed line-clamp-3">
                    {project.description}
                  </CardDescription>
                  <div className="flex items-center text-sm text-gray-500 mt-2">
                    <Building className="h-4 w-4 mr-2" />
                    {project.location}
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No projects found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Have a Project in Mind?</h2>
          <p className="text-xl mb-8 opacity-90">Let's discuss how we can bring your vision to life.</p>
          <Button size="lg" variant="secondary" className="group" asChild>
            <Link href="/quotation">
              Get Free Quote
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>

      <style jsx>{`
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}
