import AboutHeroSection from "./components/AboutHeroSection"
import MissionAndValues from "./components/Mission&Values"
import TeamSection from "./components/TeamSection"
import CompanyInfo from "./components/CompanyInfo"
import AboutCTASection from "./components/AboutCTASection"

export default function AboutPage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <AboutHeroSection />

            {/* Mission & Values */}
            <MissionAndValues />

            {/* Team Section */}
            <TeamSection />

            {/* Company Info */}
            <CompanyInfo />

            {/* CTA Section */}
            <AboutCTASection />
        </div>
    )
}
