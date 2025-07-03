/* eslint-disable react/no-unescaped-entities */
import { Button } from '@/components/ui/button'
import { AwardIcon, MapPinIcon, Users } from 'lucide-react'
import React from 'react'
import { Card } from "@/components/ui/card"

const CompanyInfo = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="grid gap-12 md:grid-cols-2 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Journey</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-green-600 font-bold">2020</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">Founded</h3>
                                    <p className="text-muted-foreground text-sm">
                                        Started in a garage in San Francisco with a vision to democratize financial wellness.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-blue-600 font-bold">2021</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">Series A</h3>
                                    <p className="text-muted-foreground text-sm">
                                        Raised $5M Series A to expand our team and build advanced AI features.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-purple-600 font-bold">2022</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">10K Users</h3>
                                    <p className="text-muted-foreground text-sm">
                                        Reached 10,000 active users and launched our mobile apps.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-orange-600 font-bold">2023</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">AI Launch</h3>
                                    <p className="text-muted-foreground text-sm">
                                        Launched AI-powered insights and became the first budgeting app with predictive analytics.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                                    <span className="text-green-600 font-bold">2024</span>
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-1">50K Users</h3>
                                    <p className="text-muted-foreground text-sm">
                                        Celebrating 50,000+ users and $2M+ in collective savings achieved by our community.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <Card className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <MapPinIcon className="h-6 w-6 text-blue-600" />
                                <h3 className="text-xl font-semibold">Headquarters</h3>
                            </div>
                            <p className="text-muted-foreground">
                                123 Financial District
                                <br />
                                San Francisco, CA 94105
                                <br />
                                United States
                            </p>
                        </Card>

                        <Card className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <AwardIcon className="h-6 w-6 text-green-600" />
                                <h3 className="text-xl font-semibold">Recognition</h3>
                            </div>
                            <ul className="space-y-2 text-muted-foreground">
                                <li>• TechCrunch Disrupt Finalist 2023</li>
                                <li>• Best Fintech App - Product Hunt 2023</li>
                                <li>• Y Combinator Alumni</li>
                                <li>• SOC 2 Type II Certified</li>
                            </ul>
                        </Card>

                        <Card className="p-6">
                            <div className="flex items-center gap-3 mb-4">
                                <Users className="h-6 w-6 text-purple-600" />
                                <h3 className="text-xl font-semibold">Join Our Team</h3>
                            </div>
                            <p className="text-muted-foreground mb-4">
                                We're always looking for passionate people to join our mission.
                            </p>
                            <Button variant="outline">View Open Positions</Button>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CompanyInfo