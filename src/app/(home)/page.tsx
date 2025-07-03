
import Footer from "./components/Footer"
import CTASection from "./components/CTASection"
import TestimonialsSection from "./components/TestimonialsSection"
import HowItWorksSection from "./components/HowItWorksSection"
import FeaturesSection from "./components/FeaturesSection"
import HeroSection from "./components/HeroSection"

export default function Home() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <HeroSection />
            {/* Features Section */}
            <FeaturesSection />

            {/* How It Works Section */}
            <HowItWorksSection />

            {/* Testimonials Section */}
            <TestimonialsSection />

            {/* CTA Section */}
            <CTASection />
            {/* Footer */}
            <Footer />
        </div>
    )
}
