/* eslint-disable react/no-unescaped-entities */
import { Linkedin, Twitter } from 'lucide-react'
import React from 'react'
import { Card } from "@/components/ui/card"
import { Button } from '@/components/ui/button'

const TeamSection = () => {
    return (
        <section className="py-20 bg-yellow-800">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        We're a diverse group of financial experts, engineers, and designers passionate about helping people
                        achieve financial freedom.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
                    <Card className="p-6 text-center">
                        <div className="w-24 h-24 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                            SJ
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Sarah Johnson</h3>
                        <p className="text-muted-foreground mb-3">CEO & Co-Founder</p>
                        <p className="text-sm text-muted-foreground mb-4">
                            Former Goldman Sachs analyst with 10+ years in fintech. Passionate about financial inclusion.
                        </p>
                        <div className="flex justify-center gap-2">
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Linkedin className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Twitter className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>

                    <Card className="p-6 text-center">
                        <div className="w-24 h-24 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                            MC
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Michael Chen</h3>
                        <p className="text-muted-foreground mb-3">CTO & Co-Founder</p>
                        <p className="text-sm text-muted-foreground mb-4">
                            Ex-Google engineer specializing in AI and machine learning. Built scalable systems for millions of
                            users.
                        </p>
                        <div className="flex justify-center gap-2">
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Linkedin className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Twitter className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>

                    <Card className="p-6 text-center">
                        <div className="w-24 h-24 bg-gradient-to-r from-pink-400 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                            ER
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Emily Rodriguez</h3>
                        <p className="text-muted-foreground mb-3">Head of Product</p>
                        <p className="text-sm text-muted-foreground mb-4">
                            Product leader with experience at Mint and Personal Capital. Expert in user experience and financial UX.
                        </p>
                        <div className="flex justify-center gap-2">
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Linkedin className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Twitter className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>

                    <Card className="p-6 text-center">
                        <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                            DK
                        </div>
                        <h3 className="text-xl font-semibold mb-2">David Kim</h3>
                        <p className="text-muted-foreground mb-3">Head of Security</p>
                        <p className="text-sm text-muted-foreground mb-4">
                            Cybersecurity expert with 15+ years protecting financial institutions. Ensures your data stays safe.
                        </p>
                        <div className="flex justify-center gap-2">
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Linkedin className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Twitter className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>

                    <Card className="p-6 text-center">
                        <div className="w-24 h-24 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                            AP
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Aisha Patel</h3>
                        <p className="text-muted-foreground mb-3">Head of Customer Success</p>
                        <p className="text-sm text-muted-foreground mb-4">
                            Customer advocate with a background in financial counseling. Helps users achieve their financial goals.
                        </p>
                        <div className="flex justify-center gap-2">
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Linkedin className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Twitter className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>

                    <Card className="p-6 text-center">
                        <div className="w-24 h-24 bg-gradient-to-r from-teal-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                            JW
                        </div>
                        <h3 className="text-xl font-semibold mb-2">James Wilson</h3>
                        <p className="text-muted-foreground mb-3">Lead Designer</p>
                        <p className="text-sm text-muted-foreground mb-4">
                            Design leader focused on making complex financial concepts simple and beautiful for everyday users.
                        </p>
                        <div className="flex justify-center gap-2">
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Linkedin className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline" className="p-2 bg-transparent">
                                <Twitter className="h-4 w-4" />
                            </Button>
                        </div>
                    </Card>
                </div>
            </div>
        </section>

    )
}

export default TeamSection