import React from 'react'
import {
    CheckCircle,
    DollarSign,
    TrendingUp,
    Shield,
    PieChart,
    Target,
    Bell,
} from "lucide-react"
import { Card } from "@/components/ui/card"

const FeaturesSection = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to manage your money</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Powerful features designed to make budgeting simple, effective, and actually enjoyable.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
                    <Card className="p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-green-100 rounded-lg">
                                <DollarSign className="h-6 w-6 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Track Expenses</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Monitor your spending habits with automatic categorization and real-time updates from your bank
                            accounts.
                        </p>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Automatic transaction import
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Smart categorization
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Receipt scanning
                            </li>
                        </ul>
                    </Card>

                    <Card className="p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-blue-100 rounded-lg">
                                <Target className="h-6 w-6 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Set Goals</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Create and achieve your financial goals with personalized saving strategies and milestone tracking.
                        </p>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Custom goal creation
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Progress tracking
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Achievement rewards
                            </li>
                        </ul>
                    </Card>

                    <Card className="p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-purple-100 rounded-lg">
                                <TrendingUp className="h-6 w-6 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Smart Insights</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Get personalized financial recommendations powered by AI to optimize your spending and saving.
                        </p>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                AI-powered analysis
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Spending predictions
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Custom recommendations
                            </li>
                        </ul>
                    </Card>

                    <Card className="p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-orange-100 rounded-lg">
                                <PieChart className="h-6 w-6 text-orange-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Visual Reports</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Beautiful charts and graphs that make understanding your finances simple and intuitive.
                        </p>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Interactive dashboards
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Monthly/yearly reports
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Export capabilities
                            </li>
                        </ul>
                    </Card>

                    <Card className="p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-red-100 rounded-lg">
                                <Bell className="h-6 w-6 text-red-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Smart Alerts</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Stay on track with intelligent notifications about spending limits, bill due dates, and opportunities to
                            save.
                        </p>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Budget limit warnings
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Bill reminders
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Saving opportunities
                            </li>
                        </ul>
                    </Card>

                    <Card className="p-6 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-indigo-100 rounded-lg">
                                <Shield className="h-6 w-6 text-indigo-600" />
                            </div>
                            <h3 className="text-xl font-semibold">Bank-Level Security</h3>
                        </div>
                        <p className="text-muted-foreground mb-4">
                            Your financial data is protected with enterprise-grade security and encryption standards.
                        </p>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                256-bit encryption
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                Two-factor authentication
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                SOC 2 compliant
                            </li>
                        </ul>
                    </Card>
                </div>
            </div>
        </section>
    )
}

export default FeaturesSection