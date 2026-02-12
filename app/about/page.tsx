"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building, Target, Heart, Lightbulb } from "lucide-react"

export default function AboutPage() {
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
                  className="relative text-gray-600 hover:text-primary transition-all duration-300 hover:scale-105"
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
              About Us
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Creating exceptional architectural experiences with passion, innovation, and expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-3xl">Our Story</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Bastu Naksha Associates is a professional architectural firm committed to delivering innovative and
                  sustainable design solutions. Under the leadership of Architect Asif Mohammad Tanvir (B.Arch, CUET,
                  MIAB: AT-186), we have established ourselves as a trusted name in the architectural landscape of
                  Bangladesh and beyond.
                </p>
                <p>
                  With over 25 years of combined experience, our team has successfully completed more than 150 projects
                  ranging from residential homes to large-scale commercial developments. We pride ourselves on our
                  ability to transform client visions into reality while maintaining the highest standards of design
                  excellence and professional integrity.
                </p>
                <p>
                  Our approach combines traditional architectural principles with modern technology and sustainable
                  practices, ensuring that every project not only meets but exceeds expectations in terms of
                  functionality, aesthetics, and environmental responsibility.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-gray-600">The principles that guide our work</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: Target,
                title: "Excellence",
                description:
                  "We strive for excellence in every project, ensuring the highest quality in design and execution.",
              },
              {
                icon: Heart,
                title: "Client Focus",
                description:
                  "Our clients' needs and visions are at the heart of everything we do, driving us to exceed expectations.",
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description:
                  "We embrace innovative solutions and technologies to create spaces that are both beautiful and functional.",
              },
            ].map((value, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-sm text-center"
              >
                <CardHeader>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-primary to-blue-600 flex items-center justify-center mb-4 mx-auto transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-primary to-blue-600 text-white border-0 max-w-4xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl">Let's Build Something Amazing Together</CardTitle>
              <CardDescription className="text-white/90 text-lg">
                Ready to start your next project? Get in touch with us today.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/quotation">Get Free Quote</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 bg-transparent"
                asChild
              >
                <Link href="/appointments">Schedule Consultation</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
