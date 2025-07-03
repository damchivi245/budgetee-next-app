import React from 'react'
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"

const PricingHeader = () => {
    return (
        <section className="bg-gradient-to-br from-yellow-700 to-amber-600 py-20">
            <div className="container mx-auto px-4 text-center">
                <Badge variant="secondary" className="mb-4">
                    💰 Simple, Transparent Pricing
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold mb-6">Choose the perfect plan for your needs</h1>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                    Start free and upgrade as you grow. All plans include our core features with no hidden fees or surprises.
                </p>

                <Tabs defaultValue="monthly" className="w-fit mx-auto mb-8">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="monthly">Monthly</TabsTrigger>
                        <TabsTrigger value="yearly">
                            Yearly
                            <Badge variant="secondary" className="ml-2 text-xs">
                                Save 20%
                            </Badge>
                        </TabsTrigger>
                    </TabsList>
                </Tabs>
            </div>
        </section>

    )
}

export default PricingHeader