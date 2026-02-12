"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building, Palette, ClipboardList, Users, Lightbulb, Trees, CheckCircle, ArrowRight } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Building,
      title: "Architectural Design",
      description: "Complete architectural design services from concept development to construction documentation.",
      features: [
        "Conceptual Design",
        "3D Visualization & Rendering",
        "Construction Drawings",
        "Building Code Compliance",
        "Site Planning",
      ],
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: Palette,
      title: "Interior Design",
      description: "Creating beautiful, functional interior spaces that reflect your style and meet your needs.",
      features: [
        "Space Planning",
        "Material & Finish Selection",
        "Custom Furniture Design",
        "Lighting Design",
        "Color Consultation",
      ],
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: ClipboardList,
      title: "Project Management",
      description: "End-to-end project management ensuring timely delivery and quality execution.",
      features: [
        "Budget Planning",
        "Schedule Management",
        "Quality Control",
        "Contractor Coordination",
        "Progress Monitoring",
      ],
      color: "from-green-500 to-green-600",
    },
    {
      icon: Users,
      title: "Consultation Services",
      description: "Expert consultation for design optimization, regulatory compliance, and project feasibility.",
      features: ["Design Review", "Code Compliance", "Feasibility Studies", "Value Engineering", "Technical Guidance"],
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: Trees,
      title: "Landscape Design",
      description: "Creating harmonious outdoor spaces that complement your architectural design.",
      features: ["Site Analysis", "Landscape Planning", "Planting Design", "Hardscape Design", "Irrigation Planning"],
      color: "from-teal-500 to-teal-600",
    },
    {
      icon: Lightbulb,
      title: "Renovation & Remodeling",
      description: "Transforming existing spaces with modern design while preserving structural integrity.",
      features: [
        "Space Reconfiguration",
        "Structural Assessment",
        "Modern Updates",
        "Historic Preservation",
        "Energy Efficiency",
      ],
      color: "from-pink-500 to-pink-600",
    },
  ]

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
                    item === "Services" ? "text-gray-900 font-medium" : ""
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
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural solutions tailored to bring your vision to life with excellence and
              innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-0 bg-white/80 backdrop-blur-sm overflow-hidden"
              >
                <CardHeader>
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`}
                  >
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed mb-4">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-white/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Process</h2>
            <p className="text-xl text-gray-600">A streamlined approach to deliver exceptional results</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Consultation",
                description: "Initial meeting to understand your vision and requirements",
              },
              { step: "02", title: "Design", description: "Creating detailed designs and 3D visualizations" },
              {
                step: "03",
                title: "Development",
                description: "Refining designs and preparing construction documents",
              },
              { step: "04", title: "Execution", description: "Project management and construction supervision" },
            ].map((phase, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl transition-all duration-300 group-hover:scale-110">
                  {phase.step}
                </div>
                <h3 className="text-xl font-semibold mb-2">{phase.title}</h3>
                <p className="text-gray-600">{phase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary via-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 opacity-90">Let's discuss how our services can bring your vision to life.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="group" asChild>
              <Link href="/appointments">
                Schedule Consultation
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white hover:text-primary bg-transparent"
              asChild
            >
              <Link href="/quotation">Get Free Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
