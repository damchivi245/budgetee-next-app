/* eslint-disable react/no-unescaped-entities */

import React from 'react'
import { Card } from "@/components/ui/card"
import { HelpCircle } from 'lucide-react'

const FAQSection = () => {
    return (
        <section className="py-20 bg-amber-500">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Everything you need to know about our pricing and plans.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                    <Card className="p-6">
                        <div className="flex items-start gap-3">
                            <HelpCircle className="h-5 w-5 text-blue-600 mt-1" />
                            <div>
                                <h3 className="font-semibold mb-2">Can I change plans anytime?</h3>
                                <p className="text-muted-foreground text-sm">
                                    Yes! You can upgrade, downgrade, or cancel your plan at any time. Changes take effect immediately,
                                    and we'll prorate any charges.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <div className="flex items-start gap-3">
                            <HelpCircle className="h-5 w-5 text-blue-600 mt-1" />
                            <div>
                                <h3 className="font-semibold mb-2">Is my financial data secure?</h3>
                                <p className="text-muted-foreground text-sm">
                                    Absolutely. We use bank-level 256-bit SSL encryption and are SOC 2 compliant. We never store your
                                    banking credentials.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <div className="flex items-start gap-3">
                            <HelpCircle className="h-5 w-5 text-blue-600 mt-1" />
                            <div>
                                <h3 className="font-semibold mb-2">What's included in the free trial?</h3>
                                <p className="text-muted-foreground text-sm">
                                    The free trial includes full access to all Pro or Premium features for 30 days. No credit card
                                    required to start.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <div className="flex items-start gap-3">
                            <HelpCircle className="h-5 w-5 text-blue-600 mt-1" />
                            <div>
                                <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
                                <p className="text-muted-foreground text-sm">
                                    Yes, we offer a 30-day money-back guarantee. If you're not satisfied, we'll refund your payment in
                                    full.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <div className="flex items-start gap-3">
                            <HelpCircle className="h-5 w-5 text-blue-600 mt-1" />
                            <div>
                                <h3 className="font-semibold mb-2">How does family sharing work?</h3>
                                <p className="text-muted-foreground text-sm">
                                    Premium plans allow up to 5 family members to share budgets and goals while maintaining individual
                                    privacy controls.
                                </p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <div className="flex items-start gap-3">
                            <HelpCircle className="h-5 w-5 text-blue-600 mt-1" />
                            <div>
                                <h3 className="font-semibold mb-2">Is there a student discount?</h3>
                                <p className="text-muted-foreground text-sm">
                                    Yes! Students get 50% off Pro and Premium plans with a valid .edu email address. Contact support to
                                    apply.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </section>
    )
}

export default FAQSection

