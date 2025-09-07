import { ContactForm } from "@/components/forms/contact-form"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have questions about our events or need assistance? We're here to help.
          </p>
        </div>

        <ContactForm />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <h3 className="font-semibold text-foreground mb-2">Email Us</h3>
            <p className="text-muted-foreground">support@eventmanager.com</p>
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-foreground mb-2">Call Us</h3>
            <p className="text-muted-foreground">+1 (555) 123-4567</p>
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-foreground mb-2">Office Hours</h3>
            <p className="text-muted-foreground">Mon-Fri: 9AM-6PM PST</p>
          </div>
        </div>
      </div>
    </div>
  )
}
