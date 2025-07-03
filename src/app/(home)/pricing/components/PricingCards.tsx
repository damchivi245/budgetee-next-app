import React from 'react'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { CheckCircle, X, ArrowRight, Star } from "lucide-react"

const PricingCards = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <Tabs defaultValue="monthly" className="w-full">
                    <TabsContent value="monthly">
                        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
                            {/* Basic Plan */}
                            <Card className="p-8 relative">
                                <CardHeader className="text-center pb-8">
                                    <CardTitle className="text-2xl">Basic</CardTitle>
                                    <CardDescription>Perfect for getting started with budgeting</CardDescription>
                                    <div className="mt-4">
                                        <span className="text-4xl font-bold">Free</span>
                                        <span className="text-muted-foreground">/forever</span>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Connect up to 2 bank accounts
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Basic expense tracking
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Monthly budget reports
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Email support
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Mobile app access
                                        </li>
                                        <li className="flex items-center gap-2 text-muted-foreground">
                                            <X className="h-4 w-4" />
                                            AI-powered insights
                                        </li>
                                        <li className="flex items-center gap-2 text-muted-foreground">
                                            <X className="h-4 w-4" />
                                            Goal tracking
                                        </li>
                                    </ul>
                                    <Button className="w-full mt-8 bg-transparent" variant="outline">
                                        Get Started Free
                                    </Button>
                                    <p className="text-xs text-center text-muted-foreground">No credit card required</p>
                                </CardContent>
                            </Card>

                            {/* Pro Plan */}
                            <Card className="p-8 relative border-2 border-green-500 shadow-lg">
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                    <Badge className="bg-green-500">Most Popular</Badge>
                                </div>
                                <CardHeader className="text-center pb-8">
                                    <CardTitle className="text-2xl">Pro</CardTitle>
                                    <CardDescription>For serious budgeters and savers</CardDescription>
                                    <div className="mt-4">
                                        <span className="text-4xl font-bold">$9</span>
                                        <span className="text-muted-foreground">/month</span>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Everything in Basic
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Unlimited account connections
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            AI-powered insights & recommendations
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Advanced goal tracking & planning
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Smart alerts & notifications
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Priority email support
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Export reports (PDF, Excel)
                                        </li>
                                    </ul>
                                    <Button className="w-full mt-8">
                                        Start Free Trial
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                    <p className="text-xs text-center text-muted-foreground">30-day free trial included</p>
                                </CardContent>
                            </Card>

                            {/* Premium Plan */}
                            <Card className="p-8 relative">
                                <div className="absolute -top-3 right-4">
                                    <Badge variant="outline" className="bg-purple-50 text-purple-600 border-purple-200">
                                        <Star className="h-3 w-3 mr-1" />
                                        Premium
                                    </Badge>
                                </div>
                                <CardHeader className="text-center pb-8">
                                    <CardTitle className="text-2xl">Premium</CardTitle>
                                    <CardDescription>For families and power users</CardDescription>
                                    <div className="mt-4">
                                        <span className="text-4xl font-bold">$19</span>
                                        <span className="text-muted-foreground">/month</span>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Everything in Pro
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Family sharing (up to 5 users)
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Investment portfolio tracking
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Tax optimization tools
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Advanced analytics & forecasting
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            24/7 phone & chat support
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Personal finance coaching
                                        </li>
                                    </ul>
                                    <Button className="w-full mt-8 bg-transparent" variant="outline">
                                        Start Free Trial
                                    </Button>
                                    <p className="text-xs text-center text-muted-foreground">30-day free trial included</p>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="yearly">
                        <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
                            {/* Basic Plan - Yearly */}
                            <Card className="p-8 relative">
                                <CardHeader className="text-center pb-8">
                                    <CardTitle className="text-2xl">Basic</CardTitle>
                                    <CardDescription>Perfect for getting started with budgeting</CardDescription>
                                    <div className="mt-4">
                                        <span className="text-4xl font-bold">Free</span>
                                        <span className="text-muted-foreground">/forever</span>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Connect up to 2 bank accounts
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Basic expense tracking
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Monthly budget reports
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Email support
                                        </li>
                                    </ul>
                                    <Button className="w-full mt-8 bg-transparent" variant="outline">
                                        Get Started Free
                                    </Button>
                                </CardContent>
                            </Card>

                            {/* Pro Plan - Yearly */}
                            <Card className="p-8 relative border-2 border-green-500 shadow-lg">
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                                    <Badge className="bg-green-500">Most Popular</Badge>
                                </div>
                                <CardHeader className="text-center pb-8">
                                    <CardTitle className="text-2xl">Pro</CardTitle>
                                    <CardDescription>For serious budgeters and savers</CardDescription>
                                    <div className="mt-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <span className="text-2xl text-muted-foreground line-through">$108</span>
                                            <span className="text-4xl font-bold">$86</span>
                                        </div>
                                        <span className="text-muted-foreground">/year</span>
                                        <Badge variant="secondary" className="mt-2">
                                            Save $22
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Everything in Basic
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Unlimited account connections
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            AI-powered insights
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Advanced goal tracking
                                        </li>
                                    </ul>
                                    <Button className="w-full mt-8">
                                        Start Free Trial
                                        <ArrowRight className="ml-2 h-4 w-4" />
                                    </Button>
                                </CardContent>
                            </Card>

                            {/* Premium Plan - Yearly */}
                            <Card className="p-8 relative">
                                <CardHeader className="text-center pb-8">
                                    <CardTitle className="text-2xl">Premium</CardTitle>
                                    <CardDescription>For families and power users</CardDescription>
                                    <div className="mt-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <span className="text-2xl text-muted-foreground line-through">$228</span>
                                            <span className="text-4xl font-bold">$182</span>
                                        </div>
                                        <span className="text-muted-foreground">/year</span>
                                        <Badge variant="secondary" className="mt-2">
                                            Save $46
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <ul className="space-y-3">
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Everything in Pro
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Family sharing (5 users)
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            Investment tracking
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <CheckCircle className="h-4 w-4 text-green-500" />
                                            24/7 support
                                        </li>
                                    </ul>
                                    <Button className="w-full mt-8 bg-transparent" variant="outline">
                                        Start Free Trial
                                    </Button>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    )
}

export default PricingCards