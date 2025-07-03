import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    DollarSign,
    TrendingUp,
    Shield,
    PieChart,
    Target,
    Bell,
    Smartphone,
    CreditCard,
    BarChart3,
    Users,
    Cloud,
    ArrowRight,
    CheckCircle,
} from "lucide-react"

export default function FeaturesPage() {
    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="bg-gradient-to-br from-yellow-800 to-amber-500 py-20">
                <div className="container mx-auto px-4 text-center">
                    <Badge variant="secondary" className="mb-4">
                        ✨ Comprehensive Feature Set
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-wider leading-tight">Everything you need to master your finances</h1>
                    <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                        Discover all the powerful features that make Budgetee the most comprehensive budgeting solution for
                        individuals and families.
                    </p>
                    <Button size="lg" className="text-lg px-8 py-3">
                        Start Free Trial
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </section>

            {/* Core Features */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Features</h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            The essential tools you need to take control of your financial life.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        <Card className="p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-green-100 rounded-lg">
                                    <DollarSign className="h-8 w-8 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold">Expense Tracking</h3>
                                    <Badge variant="secondary" className="text-xs">
                                        Most Popular
                                    </Badge>
                                </div>
                            </div>
                            <p className="text-muted-foreground mb-4">
                                Automatically categorize and track all your expenses with real-time updates from your connected
                                accounts.
                            </p>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Automatic transaction import
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Smart categorization with AI
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Receipt scanning & OCR
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Custom categories & tags
                                </li>
                            </ul>
                        </Card>

                        <Card className="p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-blue-100 rounded-lg">
                                    <Target className="h-8 w-8 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold">Goal Setting</h3>
                                    <Badge variant="outline" className="text-xs">
                                        New
                                    </Badge>
                                </div>
                            </div>
                            <p className="text-muted-foreground mb-4">
                                Set and achieve your financial goals with personalized strategies and milestone tracking.
                            </p>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Multiple goal types (savings, debt, etc.)
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Progress visualization
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Automated savings plans
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Achievement rewards
                                </li>
                            </ul>
                        </Card>

                        <Card className="p-6 hover:shadow-lg transition-shadow">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-purple-100 rounded-lg">
                                    <TrendingUp className="h-8 w-8 text-purple-600" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold">AI Insights</h3>
                                    <Badge variant="secondary" className="text-xs">
                                        AI Powered
                                    </Badge>
                                </div>
                            </div>
                            <p className="text-muted-foreground mb-4">
                                Get personalized financial recommendations and predictions powered by advanced AI algorithms.
                            </p>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Spending pattern analysis
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Future expense predictions
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Personalized recommendations
                                </li>
                                <li className="flex items-center gap-2">
                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                    Anomaly detection
                                </li>
                            </ul>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Advanced Features */}
            <section className="py-20 bg-yellow-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Advanced Features</h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Professional-grade tools for serious budgeters and financial planners.
                        </p>
                    </div>

                    <div className="grid gap-8 md:grid-cols-2">
                        <Card className="p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-orange-100 rounded-lg">
                                    <PieChart className="h-8 w-8 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold">Advanced Analytics</h3>
                                    <p className="text-muted-foreground">Deep insights into your financial patterns</p>
                                </div>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Interactive charts and graphs</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Trend analysis and forecasting</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Custom date range reports</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Export to PDF and Excel</span>
                                </li>
                            </ul>
                        </Card>

                        <Card className="p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-red-100 rounded-lg">
                                    <Bell className="h-8 w-8 text-red-600" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold">Smart Notifications</h3>
                                    <p className="text-muted-foreground">Stay informed with intelligent alerts</p>
                                </div>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Budget limit warnings</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Bill payment reminders</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Unusual spending alerts</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Goal milestone notifications</span>
                                </li>
                            </ul>
                        </Card>

                        <Card className="p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-indigo-100 rounded-lg">
                                    <Users className="h-8 w-8 text-indigo-600" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold">Family Sharing</h3>
                                    <p className="text-muted-foreground">Collaborate on family finances</p>
                                </div>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Multiple user accounts</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Shared budgets and goals</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Permission-based access</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Family spending insights</span>
                                </li>
                            </ul>
                        </Card>

                        <Card className="p-8">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-3 bg-green-100 rounded-lg">
                                    <Shield className="h-8 w-8 text-green-600" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-semibold">Enterprise Security</h3>
                                    <p className="text-muted-foreground">Bank-level security and compliance</p>
                                </div>
                            </div>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>256-bit SSL encryption</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Two-factor authentication</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>SOC 2 Type II compliant</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500" />
                                    <span>Regular security audits</span>
                                </li>
                            </ul>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Integration Features */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Integrations & Connectivity</h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Connect with all your financial accounts and favorite apps seamlessly.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        <Card className="p-6 text-center">
                            <CreditCard className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                            <h3 className="font-semibold mb-2">Bank Accounts</h3>
                            <p className="text-sm text-muted-foreground">Connect 10,000+ banks and credit unions</p>
                        </Card>

                        <Card className="p-6 text-center">
                            <BarChart3 className="h-12 w-12 mx-auto mb-4 text-green-600" />
                            <h3 className="font-semibold mb-2">Investment Accounts</h3>
                            <p className="text-sm text-muted-foreground">Track stocks, bonds, and retirement accounts</p>
                        </Card>

                        <Card className="p-6 text-center">
                            <Smartphone className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                            <h3 className="font-semibold mb-2">Mobile Apps</h3>
                            <p className="text-sm text-muted-foreground">iOS and Android apps with full sync</p>
                        </Card>

                        <Card className="p-6 text-center">
                            <Cloud className="h-12 w-12 mx-auto mb-4 text-orange-600" />
                            <h3 className="font-semibold mb-2">Cloud Sync</h3>
                            <p className="text-sm text-muted-foreground">Real-time sync across all devices</p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to experience all these features?</h2>
                    <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                        Start your free trial today and discover how Budgetee can transform your financial life.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                            Start Free Trial
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-green-600 bg-transparent"
                        >
                            View Pricing
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}
