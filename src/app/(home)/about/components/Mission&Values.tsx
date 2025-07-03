/* eslint-disable react/no-unescaped-entities */
import React from 'react'
import { Card } from "@/components/ui/card"
import { Heart, Shield, TrendingUp, Users } from 'lucide-react'

const MissionAndValues = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="grid gap-12 md:grid-cols-2 items-center mb-20">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
                        <p className="text-lg text-muted-foreground mb-6">
                            To empower individuals and families to take control of their financial future through intelligent,
                            accessible, and secure budgeting tools.
                        </p>
                        <p className="text-lg text-muted-foreground">
                            We believe that financial literacy and smart money management shouldn't be privileges reserved for the
                            wealthy. That's why we've built Budgetee to be intuitive, comprehensive, and affordable for everyone.
                        </p>
                    </div>
                    <div className="bg-gradient-to-br from-green-100 to-blue-100 p-8 rounded-2xl">
                        <div className="grid grid-cols-2 gap-6 text-center">
                            <div>
                                <div className="text-3xl font-bold text-green-600 mb-2">50K+</div>
                                <div className="text-sm text-muted-foreground">Active Users</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-blue-600 mb-2">$2M+</div>
                                <div className="text-sm text-muted-foreground">Money Saved</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-purple-600 mb-2">99.9%</div>
                                <div className="text-sm text-muted-foreground">Uptime</div>
                            </div>
                            <div>
                                <div className="text-3xl font-bold text-orange-600 mb-2">4.8★</div>
                                <div className="text-sm text-muted-foreground">User Rating</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Values */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        These principles guide everything we do, from product development to customer support.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Shield className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Security First</h3>
                        <p className="text-muted-foreground text-sm">
                            Your financial data is sacred. We use bank-level encryption and never compromise on security.
                        </p>
                    </Card>

                    <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Heart className="h-8 w-8 text-blue-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">User-Centric</h3>
                        <p className="text-muted-foreground text-sm">
                            Every feature we build starts with understanding our users' real needs and challenges.
                        </p>
                    </Card>

                    <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <TrendingUp className="h-8 w-8 text-purple-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Innovation</h3>
                        <p className="text-muted-foreground text-sm">
                            We constantly push boundaries with AI and technology to make financial management effortless.
                        </p>
                    </Card>

                    <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                        <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Users className="h-8 w-8 text-orange-600" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Accessibility</h3>
                        <p className="text-muted-foreground text-sm">
                            Financial wellness should be available to everyone, regardless of their technical or financial
                            background.
                        </p>
                    </Card>
                </div>
            </div>
        </section>
    )
}

export default MissionAndValues