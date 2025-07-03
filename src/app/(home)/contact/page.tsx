/* eslint-disable react/no-unescaped-entities */
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Mail, Phone, MapPin, Clock, MessageCircle, HelpCircle, Users, Shield, Send } from "lucide-react"

export default function ContactPage() {
    return (
        <div className="min-h-screen">
            {/* Header */}
            <section className="bg-gradient-to-br from-yellow-500 to-amber-800 py-20">
                <div className="container mx-auto px-4 text-center">
                    <Badge variant="secondary" className="mb-4">
                        Get In Touch
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">We're here to help</h1>
                    <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                        Have questions about Budgetee? Need support with your account? Want to share feedback? We'd love to hear
                        from you.
                    </p>
                </div>
            </section>

            {/* Contact Options */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-16">
                        <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Mail className="h-8 w-8 text-blue-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Email Support</h3>
                            <p className="text-muted-foreground text-sm mb-4">
                                Get help with your account, billing, or technical issues.
                            </p>
                            <p className="text-sm font-medium text-blue-600">support@budgetee.com</p>
                            <p className="text-xs text-muted-foreground mt-1">Response within 24 hours</p>
                        </Card>

                        <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <MessageCircle className="h-8 w-8 text-green-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
                            <p className="text-muted-foreground text-sm mb-4">
                                Chat with our support team in real-time for quick answers.
                            </p>
                            <Button size="sm" className="mb-2">
                                Start Chat
                            </Button>
                            <p className="text-xs text-muted-foreground">Available 9 AM - 6 PM PST</p>
                        </Card>

                        <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Phone className="h-8 w-8 text-purple-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Phone Support</h3>
                            <p className="text-muted-foreground text-sm mb-4">
                                Speak directly with our support team for complex issues.
                            </p>
                            <p className="text-sm font-medium text-purple-600">1-800-BUDGETEE</p>
                            <p className="text-xs text-muted-foreground mt-1">Premium users only</p>
                        </Card>

                        <Card className="p-6 text-center hover:shadow-lg transition-shadow">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <HelpCircle className="h-8 w-8 text-orange-600" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">Help Center</h3>
                            <p className="text-muted-foreground text-sm mb-4">
                                Browse our comprehensive knowledge base and tutorials.
                            </p>
                            <Button variant="outline" size="sm" className="mb-2 bg-transparent">
                                Visit Help Center
                            </Button>
                            <p className="text-xs text-muted-foreground">Available 24/7</p>
                        </Card>
                    </div>

                    {/* Contact Form & Info */}
                    <div className="grid gap-12 lg:grid-cols-2">
                        {/* Contact Form */}
                        <Card className="p-8">
                            <CardHeader className="px-0 pt-0">
                                <CardTitle className="text-2xl">Send us a message</CardTitle>
                                <CardDescription>
                                    Fill out the form below and we'll get back to you as soon as possible.
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="px-0 pb-0">
                                <form className="space-y-6">
                                    <div className="grid gap-4 md:grid-cols-2">
                                        <div className="space-y-2">
                                            <Label htmlFor="firstName">First Name</Label>
                                            <Input id="firstName" placeholder="John" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="lastName">Last Name</Label>
                                            <Input id="lastName" placeholder="Doe" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <Input id="email" type="email" placeholder="john@example.com" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="subject">Subject</Label>
                                        <Input id="subject" placeholder="How can we help you?" />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="message">Message</Label>
                                        <Textarea
                                            id="message"
                                            placeholder="Tell us more about your question or feedback..."
                                            className="min-h-[120px]"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <Label htmlFor="category">Category</Label>
                                        <select
                                            id="category"
                                            className="w-full px-3 py-2 border border-input bg-background rounded-md text-sm ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                                        >
                                            <option value="">Select a category</option>
                                            <option value="support">Technical Support</option>
                                            <option value="billing">Billing & Payments</option>
                                            <option value="feature">Feature Request</option>
                                            <option value="bug">Bug Report</option>
                                            <option value="partnership">Partnership</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>

                                    <Button type="submit" className="w-full">
                                        Send Message
                                        <Send className="ml-2 h-4 w-4" />
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        {/* Contact Information */}
                        <div className="space-y-8">
                            <Card className="p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <MapPin className="h-6 w-6 text-blue-600" />
                                    <h3 className="text-xl font-semibold">Our Office</h3>
                                </div>
                                <div className="space-y-2 text-muted-foreground">
                                    <p>Budgetee Inc.</p>
                                    <p>123 Financial District</p>
                                    <p>San Francisco, CA 94105</p>
                                    <p>United States</p>
                                </div>
                            </Card>

                            <Card className="p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <Clock className="h-6 w-6 text-green-600" />
                                    <h3 className="text-xl font-semibold">Support Hours</h3>
                                </div>
                                <div className="space-y-2 text-muted-foreground">
                                    <div className="flex justify-between">
                                        <span>Monday - Friday</span>
                                        <span>9:00 AM - 6:00 PM PST</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday</span>
                                        <span>10:00 AM - 4:00 PM PST</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Sunday</span>
                                        <span>Closed</span>
                                    </div>
                                </div>
                            </Card>

                            <Card className="p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <Users className="h-6 w-6 text-purple-600" />
                                    <h3 className="text-xl font-semibold">Business Inquiries</h3>
                                </div>
                                <div className="space-y-3 text-muted-foreground">
                                    <div>
                                        <p className="font-medium text-foreground">Partnerships</p>
                                        <p>partnerships@budgetee.com</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-foreground">Press & Media</p>
                                        <p>press@budgetee.com</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-foreground">Careers</p>
                                        <p>careers@budgetee.com</p>
                                    </div>
                                </div>
                            </Card>

                            <Card className="p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <Shield className="h-6 w-6 text-orange-600" />
                                    <h3 className="text-xl font-semibold">Security & Privacy</h3>
                                </div>
                                <div className="space-y-3 text-muted-foreground">
                                    <p>
                                        For security-related concerns or to report vulnerabilities, please contact our security team
                                        directly.
                                    </p>
                                    <p className="font-medium text-foreground">security@budgetee.com</p>
                                    <Badge variant="outline" className="text-xs">
                                        PGP Key Available
                                    </Badge>
                                </div>
                            </Card>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-amber-800">
                <div className="container mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Frequently Asked Questions</h2>
                        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                            Quick answers to common questions. Can't find what you're looking for? Contact us directly.
                        </p>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
                        <Card className="p-6">
                            <h3 className="font-semibold mb-2">How quickly do you respond to support requests?</h3>
                            <p className="text-muted-foreground text-sm">
                                We typically respond to email inquiries within 24 hours during business days. Live chat and phone
                                support are available for immediate assistance during business hours.
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="font-semibold mb-2">Do you offer phone support for all users?</h3>
                            <p className="text-muted-foreground text-sm">
                                Phone support is available for Pro and Premium subscribers. Basic users can access email support and our
                                comprehensive help center.
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="font-semibold mb-2">Can I schedule a demo or consultation?</h3>
                            <p className="text-muted-foreground text-sm">
                                Yes! We offer personalized demos for potential customers and financial consultations for Premium users.
                                Contact us to schedule a session.
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="font-semibold mb-2">How do I report a bug or request a feature?</h3>
                            <p className="text-muted-foreground text-sm">
                                You can report bugs or request features through our contact form, email, or directly in the app. We
                                review all feedback and prioritize based on user needs.
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="font-semibold mb-2">Is there a community forum or user group?</h3>
                            <p className="text-muted-foreground text-sm">
                                We have an active community forum where users share tips, ask questions, and connect with other Budgetee
                                users. Join us at community.budgetee.com.
                            </p>
                        </Card>

                        <Card className="p-6">
                            <h3 className="font-semibold mb-2">Do you provide training or onboarding?</h3>
                            <p className="text-muted-foreground text-sm">
                                Yes! We offer free onboarding sessions for new users and advanced training for teams and families.
                                Premium users get priority access to personalized training.
                            </p>
                        </Card>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600 text-white">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Still have questions?</h2>
                    <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
                        Our support team is here to help you succeed with Budgetee. Don't hesitate to reach out!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="secondary" className="text-lg px-8 py-3">
                            Start Live Chat
                            <MessageCircle className="ml-2 h-5 w-5" />
                        </Button>
                        <Button
                            size="lg"
                            variant="outline"
                            className="text-lg px-8 py-3 border-white text-white hover:bg-white hover:text-amber-600 bg-transparent"
                        >
                            Browse Help Center
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}
