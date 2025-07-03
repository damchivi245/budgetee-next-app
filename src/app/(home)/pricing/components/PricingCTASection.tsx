import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import React from 'react'

const PricingCTASection = () => {
    return (
        <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to start your financial journey?</h2>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                    Join thousands of users who have taken control of their finances with Budgetee.
                </p>
                <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                    Start Your Free Trial
                    <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <p className="text-sm mt-4 opacity-75">30-day free trial • No credit card required • Cancel anytime</p>
            </div>
        </section>
    )
}

export default PricingCTASection