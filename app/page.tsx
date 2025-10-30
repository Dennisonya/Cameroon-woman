import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Scissors, Sparkles, Users, Clock } from "lucide-react"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-secondary py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-balance mb-6">
              Transform Your Look at <span className="text-primary">Cameroon Woman</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Experience premium hair care services from our expert stylists. Book your appointment today and discover
              your perfect style.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/booking">
                <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                  Book Appointment
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  View Services
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-none shadow-sm">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Scissors className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Expert Stylists</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Trained professionals with years of experience
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Premium Products</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  High-quality hair care products and treatments
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Multiple Locations</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Convenient branches across the city</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardContent className="pt-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Flexible Hours</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Open 7 days a week to fit your schedule</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Services Preview */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Popular Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              From classic cuts to modern styling, we offer a complete range of hair care services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                  <img
                    src="/haircut-styling-salon.png"
                    alt="Haircut & Styling"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-2">Haircut & Styling</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Professional cuts tailored to your face shape and style preferences
                </p>
                <p className="text-primary font-semibold">From $45</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                  <img src="/hair-coloring-salon.png" alt="Hair Coloring" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Hair Coloring</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Full color, highlights, balayage, and color correction services
                </p>
                <p className="text-primary font-semibold">From $85</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                  <img src="/hair-treatment-salon-spa.jpg" alt="Hair Treatments" className="w-full h-full object-cover" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Hair Treatments</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  Deep conditioning, keratin treatments, and scalp care
                </p>
                <p className="text-primary font-semibold">From $65</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-8">
            <Link href="/services">
              <Button variant="outline" size="lg">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-balance">Ready for Your Transformation?</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Book your appointment online in just a few clicks. Choose your preferred service, stylist, and time slot.
            </p>
            <Link href="/booking">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Book Your Appointment Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
