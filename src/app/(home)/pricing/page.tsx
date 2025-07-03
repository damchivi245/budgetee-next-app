
import FAQSection from "./components/FAQSection"
import PricingCards from "./components/PricingCards"
import PricingCTASection from "./components/PricingCTASection"
import PricingHeader from "./components/PricingHeader"

export default function PricingPage() {
    return (
        <div className="min-h-screen">
            {/* Header */}
            <PricingHeader />
            {/* Pricing Cards */}
            <PricingCards />

            {/* FAQ Section */}
            <FAQSection />

            {/* CTA Section */}
            <PricingCTASection />
        </div>
    )
}
