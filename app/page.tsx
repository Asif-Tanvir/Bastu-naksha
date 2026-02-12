"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Award, Users, Calendar, Building, Star, Zap } from "lucide-react"

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [statsVisible, setStatsVisible] = useState(false)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    setIsVisible(true)

    const handleScroll = () => {
      const statsSection = document.getElementById("stats-section")
      if (statsSection) {
        const rect = statsSection.getBoundingClientRect()
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          setStatsVisible(true)
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const featuredProjects = [
    {
      id: 15,
      title: "UN Park - Urban Landscape Rejuvenation Project",
      description:
        "Comprehensive urban park rejuvenation and landscape design project for Panchlaish Residential Area, Chattogram. Professional landscape architecture project featuring detailed site planning, extensive green spaces with tree planting, curved pathways, children's playground with colorful equipment, meditation zones, seating areas, and recreational spaces. The design transforms an abandoned area into a vibrant community park with natural elements, burial walls, and multiple activity zones. Complete architectural working drawings, documentation, and construction consultation provided in collaboration with Silver Bricks.",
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
        "Commemorative monument design honoring national martyrs, featuring striking white geometric portal frames with the iconic red circle symbolizing Bangladesh. The monument includes multiple design variations with vertical elements, symmetrical composition, and comprehensive landscape integration with tropical vegetation. Brick pathways and carefully planned public spaces create a dignified memorial environment for national remembrance and cultural significance.",
      images: [
        "/images/martyrs-memorial-1.jpg",
        "/images/martyrs-memorial-2.jpg",
        "/images/martyrs-memorial-3.jpg",
        "/images/martyrs-memorial-4.jpg",
        "/images/martyrs-memorial-5.jpg",
        "/images/martyrs-memorial-6.jpg",
      ],
      category: "Public",
      year: "2024",
      location: "Bangladesh",
      area: "Memorial Plaza",
    },
    {
      id: 13,
      title: "Contemporary High-Rise Residential Tower",
      description:
        "Modern multi-story residential building featuring distinctive red brick accent panels integrated with white tile cladding, large glass balconies with horizontal metal railings on each floor, and exposed architectural concrete staircases. Ground floor includes comprehensive landscaping with mature trees and flowering plants. A sophisticated urban living solution combining contemporary aesthetics with functional design.",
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
        "Comprehensive landscape architecture project featuring seasonal design elements, sensory experiences, water bodies, flowering trees, recreational spaces, and integrated site planning. A design studio project focused on creating engaging outdoor environments through various seasons with cherry blossoms, innovative paving patterns, and community gathering spaces.",
      images: ["/images/landscape-design-1.jpg", "/images/landscape-design-2.jpg"],
      category: "Landscape",
      year: "2020",
      location: "CUET Architecture Department, Raojan",
      area: "Campus Landscape",
    },
    {
      id: 11,
      title: "Yusuf Residence",
      description:
        "Multi-story residential complex featuring distinctive red brick exterior with white balconies, modern horizontal slat railings, and comprehensive landscaping. A perfect blend of traditional materials with contemporary design elements.",
      images: ["/images/yusuf-residence-1.jpg", "/images/yusuf-residence-2.jpg"],
      category: "Residential",
      year: "2024",
      location: "Dhaka, Bangladesh",
      area: "25,000 sq ft",
    },
    {
      id: 10,
      title: "Contemporary Interior Design",
      description:
        "Sophisticated interior design featuring warm wood paneling, custom millwork, modern furniture, and innovative lighting solutions. A perfect blend of contemporary aesthetics and functional living spaces.",
      images: [
        "/images/modern-interior-1.jpg",
        "/images/modern-interior-2.jpg",
        "/images/modern-interior-3.jpg",
        "/images/modern-interior-4.jpg",
        "/images/modern-interior-5.jpg",
      ],
      category: "Interior Design",
      year: "2024",
      location: "Dhaka, Bangladesh",
      area: "3,200 sq ft",
    },
    {
      id: 9,
      title: "Shahin Residence",
      description:
        "Contemporary single-story residential design featuring modern architectural elements with stone and white exterior finish, landscaped gardens, and clean geometric lines.",
      images: [
        "/images/shahin-residence-1.jpg",
        "/images/shahin-residence-2.jpg",
        "/images/shahin-residence-3.jpg",
        "/images/shahin-residence-4.jpg",
        "/images/shahin-residence-5.jpg",
        "/images/shahin-residence-6.jpg",
      ],
      category: "Residential",
      year: "2024",
      location: "Vatirtek, Noakhali",
      area: "2,800 sq ft",
    },
  ]

  // Auto-play slideshow
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => {
        const currentProject = featuredProjects[0]
        if (currentProject.images.length > 1) {
          return (prev + 1) % currentProject.images.length
        }
        return prev
      })
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, featuredProjects])

  const nextSlide = () => {
    const currentProject = featuredProjects[0]
    setCurrentSlide((prev) => (prev + 1) % currentProject.images.length)
  }

  const prevSlide = () => {
    const currentProject = featuredProjects[0]
    setCurrentSlide((prev) => (prev - 1 + currentProject.images.length) % currentProject.images.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const AnimatedCounter = ({
    end,
    duration = 2000,
    suffix = "",
  }: { end: number; duration?: number; suffix?: string }) => {
    const [count, setCount] = useState(0)

    useEffect(() => {
      if (!statsVisible) return

      let startTime: number
      const animate = (currentTime: number) => {
        if (!startTime) startTime = currentTime
        const progress = Math.min((currentTime - startTime) / duration, 1)
        setCount(Math.floor(progress * end))

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }

      requestAnimationFrame(animate)
    }, [statsVisible, end, duration])

    return (
      <span>
        {count}
        {suffix}
      </span>
    )
  }

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Navigation */}
      <nav
        className={`border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50 transition-all duration-500 ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2 group">
              <Building className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
                Bastu Naksha Associates
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              {["Home", "Projects", "Services", "Book Appointment", "Get Quote", "Dashboard"].map((item, index) => (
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
                    item === "Home" ? "text-gray-900 font-medium" : ""
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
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

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
              animation: "grid-move 20s linear infinite",
            }}
          ></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            ></div>
          ))}
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 relative z-10">
          <div
            className={`max-w-4xl transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="inline-block animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                Designing
              </span>{" "}
              <span
                className="inline-block animate-fade-in-up bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                style={{ animationDelay: "0.4s" }}
              >
                Dreams
              </span>{" "}
              <span className="inline-block animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
                into
              </span>{" "}
              <span className="inline-block animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
                Reality
              </span>
            </h1>
            <p
              className={`text-xl md:text-2xl mb-8 text-gray-300 transition-all duration-1000 delay-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
            >
              Award-winning architectural firm creating innovative spaces that inspire and endure.
              <br />
              <span className="text-blue-400 font-medium">Bangladesh and UK based.</span>
            </p>
            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-1200 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
            >
              <Button
                size="lg"
                className="group relative overflow-hidden bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300 transform hover:scale-105"
                asChild
              >
                <Link href="/projects">
                  <span className="relative z-10">View Our Work</span>
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="group border-white/30 text-white hover:bg-white hover:text-slate-900 transition-all duration-300 transform hover:scale-105 backdrop-blur-sm bg-transparent"
                asChild
              >
                <Link href="/appointments">
                  <Calendar className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                  Book Consultation
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats-section" className="py-16 bg-gradient-to-r from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-blue-500/20 transform rotate-12 scale-150"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: 150, suffix: "+", label: "Projects Completed", icon: Building, delay: 0 },
              { number: 25, suffix: "+", label: "Years Experience", icon: Award, delay: 200 },
              { number: 50, suffix: "+", label: "Team Members", icon: Users, delay: 400 },
              { number: 15, suffix: "", label: "Awards Won", icon: Star, delay: 600 },
            ].map((stat, index) => (
              <div
                key={index}
                className={`text-center group transition-all duration-700 ${statsVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                style={{ transitionDelay: `${stat.delay}ms` }}
              >
                <div className="relative">
                  <stat.icon className="h-12 w-12 text-primary mx-auto mb-4 transition-all duration-300 group-hover:scale-125 group-hover:rotate-12" />
                  <div className="absolute inset-0 bg-primary/10 rounded-full scale-0 group-hover:scale-150 transition-transform duration-500 blur-xl"></div>
                </div>
                <div className="text-4xl font-bold text-primary mb-2 transition-all duration-300 group-hover:scale-110">
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects with Slideshow */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore our latest architectural achievements that showcase innovation, sustainability, and design
              excellence.
            </p>
          </div>

          {/* Main Featured Project - UN Park */}
          <div className="mb-16">
            <Card className="group hover:shadow-2xl transition-all duration-700 overflow-hidden border-0 bg-white/80 backdrop-blur-sm">
              <div className="relative">
                {/* Single Image Display */}
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img
                    src={featuredProjects[0].images[0] || "/placeholder.svg"}
                    alt={featuredProjects[0].title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                  {/* Project Badge */}
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary/90 text-white backdrop-blur-sm border-0 shadow-lg">
                      <Zap className="h-3 w-3 mr-1" />
                      Featured Project
                    </Badge>
                  </div>
                </div>

                {/* Project Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                  <div className="flex justify-between items-end">
                    <div>
                      <h3 className="text-3xl font-bold mb-2">{featuredProjects[0].title}</h3>
                      <p className="text-lg text-gray-200 mb-4 max-w-2xl">{featuredProjects[0].description}</p>
                      <div className="flex items-center space-x-6 text-sm">
                        <span className="flex items-center">
                          <Building className="h-4 w-4 mr-2" />
                          {featuredProjects[0].location}
                        </span>
                        <span className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          {featuredProjects[0].year}
                        </span>
                        <span className="flex items-center">
                          <Zap className="h-4 w-4 mr-2" />
                          {featuredProjects[0].area}
                        </span>
                      </div>
                    </div>
                    <Badge className="bg-white/20 text-white backdrop-blur-sm border-white/30">
                      {featuredProjects[0].category}
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Other Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.slice(1, 5).map((project, index) => (
              <Card
                key={project.id}
                className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:rotate-1 overflow-hidden border-0 bg-white/80 backdrop-blur-sm"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={project.images[0] || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300">
                    <Badge className="bg-white/90 text-slate-900 backdrop-blur-sm">{project.category}</Badge>
                  </div>
                </div>
                <CardHeader className="relative">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm text-gray-500 font-medium">{project.year}</span>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors duration-300 text-xl">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed line-clamp-2">
                    {project.description}
                  </CardDescription>

                  {/* Hover Effect Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button
              size="lg"
              className="group relative overflow-hidden bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300 transform hover:scale-105"
              asChild
            >
              <Link href="/projects">
                <span className="relative z-10">View All Projects</span>
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                <div className="absolute inset-0 bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-32 h-32 bg-primary/5 rounded-full animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-blue-500/5 rounded-full animate-pulse delay-1000"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-600 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-xl text-gray-600">Comprehensive architectural solutions for every need</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Building,
                title: "Architectural Design",
                description: "Complete architectural design services from concept to construction documentation.",
                color: "from-blue-500 to-blue-600",
              },
              {
                icon: Users,
                title: "Project Management",
                description: "End-to-end project management ensuring timely delivery and quality execution.",
                color: "from-green-500 to-green-600",
              },
              {
                icon: Award,
                title: "Consultation",
                description: "Expert consultation services for design optimization and regulatory compliance.",
                color: "from-purple-500 to-purple-600",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-0 bg-white/80 backdrop-blur-sm overflow-hidden"
              >
                <CardHeader className="relative">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`}
                  >
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-3 group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 leading-relaxed">{service.description}</CardDescription>

                  {/* Animated Border */}
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/20 rounded-lg transition-all duration-300"></div>

                  {/* Hover Glow Effect */}
                  <div
                    className={`absolute -inset-1 bg-gradient-to-r ${service.color} rounded-lg blur opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                  ></div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-blue-600 to-purple-600 text-white relative overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black/20"></div>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 0%, transparent 50%)`,
              animation: "pulse 4s ease-in-out infinite",
            }}
          ></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-4 animate-fade-in-up">Ready to Start Your Project?</h2>
            <p className="text-xl mb-8 opacity-90 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Let's discuss your vision and bring it to life with our expertise.
            </p>
            <div
              className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Button
                size="lg"
                variant="secondary"
                className="group relative overflow-hidden bg-white text-primary hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
                asChild
              >
                <Link href="/appointments">
                  <Calendar className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                  <span className="relative z-10">Schedule Consultation</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-blue-600/10 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="group border-white/30 text-white hover:bg-white hover:text-primary transition-all duration-300 transform hover:scale-105 backdrop-blur-sm bg-transparent"
                asChild
              >
                <Link href="/quotation">
                  <Zap className="mr-2 h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                  Get Free Quote
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 relative overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: "30px 30px",
              animation: "grid-move 30s linear infinite reverse",
            }}
          ></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="group">
              <div className="flex items-center space-x-2 mb-4">
                <Building className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" />
                <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                  Bastu Naksha Associates
                </span>
              </div>
              <p className="text-gray-400 mb-2 transition-colors duration-300 group-hover:text-gray-300">
                Professional Architect - B.Arch (CUET), MIAB: AT-186
              </p>
              <p className="text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
                Managing Director: Architect Asif Mohammad Tanvir
              </p>
            </div>

            {[
              {
                title: "Services",
                links: ["Architectural Design", "Interior Design", "Project Management", "Consultation"],
              },
              {
                title: "Company",
                links: ["About Us", "Projects", "Careers", "Contact"],
              },
              {
                title: "Contact",
                links: ["Dhaka, Bangladesh", "+880 1819 623327", "bastu.naksha@gmail.com"],
              },
            ].map((section, index) => (
              <div key={index}>
                <h3 className="font-semibold mb-4 text-white">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <span className="text-gray-400 hover:text-white transition-all duration-300 cursor-pointer hover:translate-x-1 inline-block">
                        {link}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p className="transition-colors duration-300 hover:text-gray-300">
              &copy; 2025 Bastu Naksha Associates. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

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
            transform: translateY(-20px);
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

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}
