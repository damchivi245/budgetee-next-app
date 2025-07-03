import React from 'react'

const HowItWorksSection = () => {
    return (
        <section className="py-20 bg-yellow-600/60">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">How Budgetee Works</h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        Get started in minutes and take control of your finances in three simple steps.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold text-green-600">1</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Connect Your Accounts</h3>
                        <p className="text-muted-foreground">
                            Securely link your bank accounts, credit cards, and other financial accounts in seconds.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold text-blue-600">2</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Set Your Budget</h3>
                        <p className="text-muted-foreground">
                            Create personalized budgets based on your income, expenses, and financial goals.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="text-2xl font-bold text-purple-600">3</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-3">Track & Optimize</h3>
                        <p className="text-muted-foreground">
                            Monitor your progress and get AI-powered insights to optimize your financial health.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HowItWorksSection