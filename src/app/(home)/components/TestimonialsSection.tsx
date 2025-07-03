import { Star } from 'lucide-react'
import React from 'react'
import { Card } from "@/components/ui/card"

const TestimonialsSection = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Loved by thousands of users</h2>
                    <p className="text-xl text-muted-foreground">
                        See what our users have to say about their experience with Budgetee.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    <Card className="p-6">
                        <div className="flex items-center gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>
                        <p className="text-muted-foreground mb-4">
                            &quot;Budgetee completely transformed how I manage my money. I&apos;`ve saved over $3,000 in just 6 months!&quot;
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                                S
                            </div>
                            <div>
                                <p className="font-semibold">Sarah Johnson</p>
                                <p className="text-sm text-muted-foreground">Marketing Manager</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <div className="flex items-center gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>
                        <p className="text-muted-foreground mb-4">
                            &quot;`The AI insights are incredible. It&apos;s like having a personal financial advisor in my pocket.&quot;`
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
                                M
                            </div>
                            <div>
                                <p className="font-semibold">Michael Chen</p>
                                <p className="text-sm text-muted-foreground">Software Engineer</p>
                            </div>
                        </div>
                    </Card>

                    <Card className="p-6">
                        <div className="flex items-center gap-1 mb-4">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            ))}
                        </div>
                        <p className="text-muted-foreground mb-4">
                            &quot;`Finally, a budgeting app that&apos;s actually easy to use. My whole family loves it!&quot;`
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-red-500 rounded-full flex items-center justify-center text-white font-semibold">
                                E
                            </div>
                            <div>
                                <p className="font-semibold">Emily Rodriguez</p>
                                <p className="text-sm text-muted-foreground">Teacher</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </section>

    )
}

export default TestimonialsSection