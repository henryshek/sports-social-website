import { useState } from 'react'
import { Menu, X, Download, Star, Users, Calendar, MessageCircle, Trophy, Zap, Globe } from 'lucide-react'

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">⚽</span>
              </div>
              <span className="font-bold text-xl text-foreground hidden sm:inline">Sports Social</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-foreground hover:text-primary transition">Features</a>
              <a href="#how-it-works" className="text-foreground hover:text-primary transition">How It Works</a>
              <a href="#pricing" className="text-foreground hover:text-primary transition">Pricing</a>
              <a href="#download" className="bg-primary text-white px-6 py-2 rounded-lg hover:opacity-90 transition">Download</a>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 border-t border-border">
              <a href="#features" className="block px-4 py-2 text-foreground hover:bg-surface rounded">Features</a>
              <a href="#how-it-works" className="block px-4 py-2 text-foreground hover:bg-surface rounded">How It Works</a>
              <a href="#pricing" className="block px-4 py-2 text-foreground hover:bg-surface rounded">Pricing</a>
              <a href="#download" className="block px-4 py-2 bg-primary text-white rounded">Download</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6">
            Connect with Athletes Near You
          </h1>
          <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">
            Find sports events, join clubs, and build your athletic community. Whether you're a casual player or a serious competitor, Sports Social brings athletes together.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#download" className="btn-primary">
              Download Now
            </a>
            <button className="btn-secondary">
              Learn More
            </button>
          </div>
          <div className="mt-12">
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📱</div>
                <p className="text-muted">App Preview Coming Soon</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Powerful Features</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Calendar size={32} />,
                title: 'Discover Events',
                description: 'Find sports events happening near you with real-time updates and detailed information.'
              },
              {
                icon: <Users size={32} />,
                title: 'Join Clubs',
                description: 'Connect with sports enthusiasts and join communities based on your interests.'
              },
              {
                icon: <MessageCircle size={32} />,
                title: 'Direct Messaging',
                description: 'Chat with other athletes, coordinate games, and build lasting friendships.'
              },
              {
                icon: <Trophy size={32} />,
                title: 'Track Stats',
                description: 'Keep track of your sports achievements and build your athletic profile.'
              },
              {
                icon: <Zap size={32} />,
                title: 'Instant Notifications',
                description: 'Get real-time alerts for new events, messages, and club activities.'
              },
              {
                icon: <Globe size={32} />,
                title: 'Global Community',
                description: 'Connect with athletes from around the world and expand your network.'
              }
            ].map((feature, i) => (
              <div key={i} className="bg-surface rounded-xl p-8 border border-border hover:shadow-lg transition">
                <div className="text-primary mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: 1,
                title: 'Sign Up',
                description: 'Create your profile and tell us about your sports interests'
              },
              {
                step: 2,
                title: 'Explore',
                description: 'Browse events and clubs in your area'
              },
              {
                step: 3,
                title: 'Connect',
                description: 'Join events and chat with other athletes'
              },
              {
                step: 4,
                title: 'Play',
                description: 'Have fun and build your athletic community'
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">Simple Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Free',
                price: '$0',
                features: [
                  'Browse events',
                  'Join clubs',
                  'Basic messaging',
                  'Limited to 5 events/month'
                ],
                cta: 'Get Started'
              },
              {
                name: 'Pro',
                price: '$4.99',
                period: '/month',
                features: [
                  'Unlimited events',
                  'Create clubs',
                  'Advanced messaging',
                  'Event hosting',
                  'Priority support'
                ],
                cta: 'Start Free Trial',
                highlighted: true
              },
              {
                name: 'Team',
                price: '$9.99',
                period: '/month',
                features: [
                  'Everything in Pro',
                  'Team management',
                  'Analytics dashboard',
                  'Custom branding',
                  'API access'
                ],
                cta: 'Contact Sales'
              }
            ].map((plan, i) => (
              <div key={i} className={`rounded-xl p-8 border ${plan.highlighted ? 'bg-primary/5 border-primary shadow-lg' : 'bg-surface border-border'}`}>
                <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  {plan.period && <span className="text-muted">{plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-foreground">
                      <Star size={16} className="text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={plan.highlighted ? 'btn-primary w-full' : 'btn-secondary w-full'}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-surface">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-foreground mb-12 text-center">What Users Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sarah Chen',
                role: 'Basketball Player',
                quote: 'Sports Social helped me find amazing pickup games in my area. I\'ve made so many new friends!',
                avatar: '👩‍🦰'
              },
              {
                name: 'Mike Johnson',
                role: 'Tennis Enthusiast',
                quote: 'The club feature is fantastic. I started a tennis club and we now have 50+ members!',
                avatar: '👨‍💼'
              },
              {
                name: 'Lisa Park',
                role: 'Fitness Coach',
                quote: 'As a coach, I use Sports Social to organize group workouts. It\'s made managing events so easy.',
                avatar: '👩‍🏫'
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-background rounded-xl p-8 border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-foreground italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="download" className="py-20 px-4 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-foreground mb-6">Ready to Join?</h2>
          <p className="text-xl text-muted mb-8">Download Sports Social today and start connecting with athletes in your area.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#" className="btn-primary flex items-center gap-2">
              <Download size={20} />
              Download on iOS
            </a>
            <a href="#" className="btn-primary flex items-center gap-2">
              <Download size={20} />
              Download on Android
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="font-bold text-lg">⚽</span>
                </div>
                <span className="font-bold text-lg">Sports Social</span>
              </div>
              <p className="text-white/70">Connect with athletes near you</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Download</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/20 pt-8 text-center text-white/70">
            <p>&copy; 2026 Sports Social. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
