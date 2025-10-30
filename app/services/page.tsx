"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { services, categories } from "@/lib/data"
import { Clock, DollarSign } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredServices =
    selectedCategory === "All" ? services : services.filter((service) => service.category === selectedCategory)

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Discover our comprehensive range of professional hair care services, from classic cuts to advanced color
            treatments
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.services.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "bg-primary hover:bg-primary/90" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredServices.map((service) => (
            <Card key={service.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-muted overflow-hidden">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="text-sm text-primary font-medium mb-2">{service.category}</div>
                <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center gap-1 text-lg font-semibold text-primary">
                    <DollarSign className="h-5 w-5" />
                    <span>{service.price}</span>
                  </div>
                </div>

                <Link href={`/booking?service=${service.id}`}>
                  <Button className="w-full bg-primary hover:bg-primary/90">Book Now</Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-secondary rounded-lg p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Not Sure Which Service to Choose?</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed max-w-2xl mx-auto">
            Our expert stylists are here to help. Book a consultation to discuss your hair goals and find the perfect
            service for you.
          </p>
          <Link href="/booking">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Book a Consultation
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
