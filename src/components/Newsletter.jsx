const NewsletterSignup = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-primary to-accent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">📧 Stay Updated!</h2>
          <p className="text-primary-foreground/90 text-lg mb-8 max-w-2xl mx-auto">
            Get the latest articles, insights, and exclusive content delivered straight to your inbox. Join over 10,000
            readers who trust us for quality content.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg border-2 border-transparent focus:border-white focus:outline-none text-foreground"
            />
            <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg animate-pulse-glow">
              Subscribe
            </button>
          </div>

          <p className="text-primary-foreground/70 text-sm mt-4">
            No spam, unsubscribe at any time. We respect your privacy.
          </p>
        </div>
      </div>
    </section>
  )
}

export default NewsletterSignup