import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle } from 'lucide-react'
import React from 'react'

const HeroSection = () => {
    return (
        <section className="bg-gradient-to-tl from-background via-yellow-300 to-background py-20">
            <div className="container mx-auto px-4 text-center">
                <Badge variant="secondary" className="mb-4">
                    🎉 New: AI-Powered Budget Recommendations
                </Badge>
                <h1 className="text-5xl md:text-6xl font-bold mb-6 text-muted">
                    Welcome to Budgetee
                </h1>
                <p className="text-xl md:text-2xl text-muted mb-8 max-w-3xl mx-auto">
                    Your smart budgeting companion that helps you take control of your finances, achieve your goals, and build a
                    secure financial future.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                    <Button size="lg" className="text-lg px-8 py-3">
                        Start Free Trial
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>

                </div>
                <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Free 30-day trial
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        No credit card required
                    </div>
                    <div className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        Cancel anytime
                    </div>
                </div>
            </div>
        </section>

    )
}

export default HeroSection