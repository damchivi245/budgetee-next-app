/* eslint-disable react/no-unescaped-entities */
import { Badge } from '@/components/ui/badge'
import React from 'react'

const AboutHeroSection = () => {
    return (
        <section className="bg-amber-700 py-20">
            <div className="container mx-auto px-4 text-center">
                <Badge variant="secondary" className="mb-4">
                    🚀 Our Story
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">We're on a mission to democratize financial wellness</h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                    Founded in 2020, Budgetee was born from the simple belief that everyone deserves access to powerful
                    financial tools, regardless of their background or income level.
                </p>
            </div>
        </section>
    )
}

export default AboutHeroSection