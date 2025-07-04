import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle } from 'lucide-react'
import React from 'react'

const HeroSection = () => {
    return (
        <section className="bg-gradient-to-tl from-primary via-primary-foreground to-primary py-24">
            <div className="container mx-auto px-6 text-center max-w-4xl">
                <Badge variant="secondary" className="mb-6 inline-flex items-center gap-2 text-lg font-semibold">
                    🎉 New: AI-Powered Budget Recommendations
                </Badge>
                <h1 className="text-5xl md:text-7xl font-extrabold mb-8 text-foreground">
                    Welcome to <span className="text-primary">Budgetee</span>
                </h1>
                <p className="text-lg md:text-xl text-muted mb-12 leading-relaxed">
                    Your smart budgeting companion that helps you take control of your finances, achieve your goals, and build a
                    secure financial future.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-6 mb-16">
                    <Button size="lg" className="text-lg px-10 py-4 font-semibold shadow-lg hover:shadow-xl transition-shadow">
                        Start Free Trial
                        <ArrowRight className="ml-3 h-6 w-6" />
                    </Button>
                    <Button size="lg" variant="outline" className="text-lg px-10 py-4 font-semibold">
                        Learn More
                    </Button>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-10 text-sm text-muted-foreground max-w-xl mx-auto">
                    {[
                        'Free 30-day trial',
                        'No credit card required',
                        'Cancel anytime',
                    ].map((text) => (
                        <div key={text} className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <span>{text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HeroSection
