import { Link } from 'react-router-dom';
import { ShoppingBag, Zap, Shield, DollarSign, ArrowRight, Quote } from 'lucide-react';

export default function Landing() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 py-20 md:py-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <Zap className="h-4 w-4" />
                Kenya's Student Marketplace
              </div>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground">
                ChuoMart — Buy & Sell on Campus
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Your trusted marketplace for students across Kenyan universities. From textbooks to
                electronics, buy and sell safely with fellow students.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  to="/marketplace"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-6 text-sm font-medium transition-colors"
                >
                  Browse Marketplace
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 px-6 text-sm font-medium transition-colors"
                >
                  Join Now — It's Free
                </Link>
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                <ShoppingBag className="h-32 w-32 text-primary/40" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">Why Choose ChuoMart?</h2>
            <p className="text-muted-foreground text-lg">Built by students, for students</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="border rounded-lg p-6 space-y-3 hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">100% Safe</h3>
              <p className="text-muted-foreground text-sm">
                Student-verified accounts only. Buy and sell with confidence knowing you're dealing
                with real students.
              </p>
            </div>

            <div className="border rounded-lg p-6 space-y-3 hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Super Fast</h3>
              <p className="text-muted-foreground text-sm">
                List items in seconds. Connect directly via WhatsApp. Meet on campus. It's that
                simple.
              </p>
            </div>

            <div className="border rounded-lg p-6 space-y-3 hover:shadow-md transition-shadow">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Zero Fees</h3>
              <p className="text-muted-foreground text-sm">
                Completely free to use. No hidden charges. No commissions. Keep 100% of what you
                earn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/50 border-t">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">What Our Students Say</h2>
            <p className="text-muted-foreground text-lg">
              Don't just take our word for it — hear from our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  'Sold my old textbooks in under an hour. The WhatsApp integration makes it so easy to connect with buyers on campus!',
                name: 'Sarah M.',
                campus: 'KCA University',
              },
              {
                quote:
                  'Great platform! Found a barely-used laptop at half the price. Met the seller at the campus library — super convenient.',
                name: 'John K.',
                campus: 'UoN',
              },
              {
                quote:
                  "As a student on a budget, ChuoMart is a lifesaver. I've bought furniture, books, and electronics all from fellow students.",
                name: 'Grace W.',
                campus: 'Strathmore',
              },
            ].map((t, i) => (
              <div key={i} className="border rounded-lg bg-card p-6 space-y-4">
                <Quote className="h-8 w-8 text-primary/30" />
                <p className="text-sm text-muted-foreground italic">"{t.quote}"</p>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.campus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold text-foreground">
              Stay Updated with Latest Deals
            </h2>
            <p className="text-muted-foreground">
              Join thousands of students already buying and selling on ChuoMart. Create your free
              account today.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 text-sm font-medium transition-colors"
              >
                Create Free Account
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground h-11 px-8 text-sm font-medium transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

