import { Button } from '@/components/ui/button'
import React from 'react'

const AboutCTASection = () => {
    return (
        <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to join our community?</h2>
                <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                    Be part of the financial wellness revolution. Start your journey with Budgetee today.
                </p>
                <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                    Get Started Free
                </Button>
            </div>
        </section>
    )
}

export default AboutCTASection