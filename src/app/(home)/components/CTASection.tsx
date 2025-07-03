import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import React from 'react'

const CTASection = () => {
    return (
        <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to take control of your finances?</h2>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                    Join thousands of users who have already transformed their financial lives with Budgetee.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                        Start Your Free Trial
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button
                        size="lg"
                        variant="outline"
                        className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-green-600 bg-transparent"
                    >
                        Schedule a Demo
                    </Button>
                </div>
                <p className="text-sm mt-4 opacity-75">30-day free trial • No credit card required • Cancel anytime</p>
            </div>
        </section>

    )
}

export default CTASection