import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, ExternalLink, Play, AlertTriangle, TrendingDown, Users, DollarSign, Shield, Zap } from 'lucide-react';

interface WhyThisMattersPageProps {
  onNavigateHome: () => void;
}

export function WhyThisMattersPage({ onNavigateHome }: WhyThisMattersPageProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button variant="ghost" onClick={onNavigateHome} className="flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
              </Button>
              <div className="w-px h-6 bg-border" />
              <h1 className="text-xl font-bold">Decimate</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive px-4 py-2 rounded-full mb-6">
            <AlertTriangle className="w-4 h-4" />
            <span>Economic Crisis</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Why This Matters
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Corporate monopolies are destroying the American economy, stifling innovation, 
            and leaving consumers with fewer choices and higher prices. Here's why we must act now.
          </p>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center gap-2">
                <Play className="w-5 h-5" />
                Understanding the Monopoly Crisis
              </CardTitle>
              <CardDescription>
                Learn how corporate consolidation is reshaping the American economy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center relative group">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 ml-1" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">
                    Click to watch on YouTube
                  </p>
                  <Button asChild>
                    <a 
                      href="https://youtu.be/jmbXS4QxGwg?si=ar7_PDt83comV5mf" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Watch Video
                    </a>
                  </Button>
                </div>
              </div>
              
              <div className="text-center">
                <Badge variant="secondary" className="mb-2">
                  Essential Viewing
                </Badge>
                <p className="text-sm text-muted-foreground">
                  This video explains how monopolistic practices in key industries are harming consumers, 
                  workers, and innovation across America. Understanding these trends is crucial to 
                  recognizing why supporting new competitors is so important for our economic future.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              The Monopoly Problem
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Corporate consolidation has reached dangerous levels across critical industries
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-destructive text-destructive-foreground rounded-lg flex items-center justify-center mb-2">
                  <TrendingDown className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg">Fewer Choices</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Market consolidation means consumers have fewer options and less competition to drive quality improvements.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-destructive text-destructive-foreground rounded-lg flex items-center justify-center mb-2">
                  <DollarSign className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg">Higher Prices</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Without competition, monopolistic companies can charge whatever they want, leading to price gouging.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-destructive text-destructive-foreground rounded-lg flex items-center justify-center mb-2">
                  <Zap className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg">Stifled Innovation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Dominant companies have little incentive to innovate when they face no real competitive pressure.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="w-12 h-12 bg-destructive text-destructive-foreground rounded-lg flex items-center justify-center mb-2">
                  <Users className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg">Worker Exploitation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Monopolistic employers can suppress wages and benefits when workers have nowhere else to go.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Solution: Coordinated Consumer Action
            </h2>
            <p className="text-lg text-muted-foreground">
              By demonstrating market demand, we can help new companies compete with established monopolies
            </p>
          </div>
          
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <CardTitle>Proven Market Demand</CardTitle>
                    <CardDescription>
                      1 million signups proves there's real consumer appetite for alternatives
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  When we reach our signup goals, it sends a clear signal to investors and entrepreneurs 
                  that there's a massive, ready-made customer base waiting for better alternatives to 
                  monopolistic incumbents.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <CardTitle>Instant Customer Base</CardTitle>
                    <CardDescription>
                      New companies get access to engaged customers from day one
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  The biggest challenge for startups competing with monopolies is customer acquisition. 
                  By pre-organizing consumers, we eliminate this barrier and give new companies the 
                  scale they need to compete effectively.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <CardTitle>Market-Driven Innovation</CardTitle>
                    <CardDescription>
                      Competition forces all companies to improve and innovate
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  When monopolistic companies face real competition, they're forced to improve their 
                  products, lower their prices, and treat their customers better. Everyone wins when 
                  markets are competitive and dynamic.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-primary text-primary-foreground py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            The Time to Act is Now
          </h2>
          <p className="text-primary-foreground/80 mb-8 text-lg max-w-2xl mx-auto">
            Every day we wait, monopolies grow stronger and alternatives become harder to build. 
            Your signup could be the catalyst that brings real competition to a broken industry.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={onNavigateHome} variant="secondary" size="lg" className="px-8">
              Join the Movement
            </Button>
            <Button 
              onClick={onNavigateHome} 
              variant="ghost" 
              className="text-primary-foreground hover:bg-primary-foreground/10"
            >
              View Industries
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}