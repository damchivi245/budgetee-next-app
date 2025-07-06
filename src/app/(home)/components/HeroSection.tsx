import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import React from "react";

const HeroSection = () => {
  return (
    <section className="py-12 bg-gradient-to-tl from-primary via-primary-foreground to-primary">
      <div className="container max-w-4xl px-6 mx-auto text-center">
        <Badge
          variant="secondary"
          className="inline-flex items-center gap-2 mb-6 text-lg font-semibold"
        >
          🎉 New: AI-Powered Budget Recommendations
        </Badge>
        <h1 className="mb-8 text-5xl font-extrabold md:text-7xl text-foreground">
          Welcome to <span className="text-primary">Budgetee</span>
        </h1>
        <p className="mb-12 text-lg leading-relaxed md:text-xl text-muted">
          Your smart budgeting companion that helps you take control of your
          finances, achieve your goals, and build a secure financial future.
        </p>

        <div className="flex flex-col justify-center gap-6 mb-16 sm:flex-row">
          <Button
            size="lg"
            className="px-10 py-4 text-lg font-semibold transition-shadow shadow-lg hover:shadow-xl"
          >
            Start Free Trial
            <ArrowRight className="w-6 h-6 ml-3" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-10 py-4 text-lg font-semibold"
          >
            Learn More
          </Button>
        </div>

        <div className="flex flex-col justify-center max-w-xl gap-10 mx-auto text-sm sm:flex-row text-muted">
          {[
            "Free 30-day trial",
            "No credit card required",
            "Cancel anytime",
          ].map((text) => (
            <div key={text} className="flex items-center gap-3">
              <CheckCircle className="flex-shrink-0 w-5 h-5 text-green-500" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
