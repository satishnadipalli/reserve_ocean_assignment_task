"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar, MapPin, CreditCard, Shield, CheckCircle, Loader2 } from "lucide-react"
import type { Event } from "@/lib/mock-data"
import { useState } from "react"
import { useAuth } from "@/contexts/auth-context"

interface BookingModalProps {
  event: Event | null
  isOpen: boolean
  onClose: () => void
  onBookingComplete?: (eventId: string, bookingData: any) => void
}

export function BookingModal({ event, isOpen, onClose, onBookingComplete }: BookingModalProps) {
  const [step, setStep] = useState<"details" | "payment" | "confirmation">("details")
  const [isLoading, setIsLoading] = useState(false)
  const [ticketQuantity, setTicketQuantity] = useState(1)
  const [bookingData, setBookingData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    billingAddress: "",
  })
  const { user } = useAuth()

  if (!event) return null

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    if (!timeString) return "Time TBD"
    const [hours, minutes] = timeString.split(":")
    const date = new Date()
    date.setHours(Number.parseInt(hours), Number.parseInt(minutes))
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const totalPrice = event.price * ticketQuantity
  const serviceFee = totalPrice * 0.05 // 5% service fee
  const finalTotal = totalPrice + serviceFee

  const handleInputChange = (field: string, value: string) => {
    setBookingData((prev) => ({ ...prev, [field]: value }))
  }

  const handleNextStep = async () => {
    if (step === "details") {
      setStep("payment")
    } else if (step === "payment") {
      setIsLoading(true)
      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000))
      setIsLoading(false)
      setStep("confirmation")

      // Call booking complete callback
      if (onBookingComplete) {
        onBookingComplete(event.id, {
          ...bookingData,
          ticketQuantity,
          totalPrice: finalTotal,
          bookingId: `BK${Date.now()}`,
        })
      }
    }
  }

  const handleClose = () => {
    setStep("details")
    setTicketQuantity(1)
    setBookingData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      specialRequests: "",
      cardNumber: "",
      expiryDate: "",
      cvv: "",
      billingAddress: "",
    })
    onClose()
  }

  const isStepValid = () => {
    if (step === "details") {
      return bookingData.firstName && bookingData.lastName && bookingData.email
    }
    if (step === "payment") {
      return bookingData.cardNumber && bookingData.expiryDate && bookingData.cvv
    }
    return true
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {step === "details" && "Booking Details"}
            {step === "payment" && "Payment Information"}
            {step === "confirmation" && "Booking Confirmed"}
          </DialogTitle>
        </DialogHeader>

        {/* Event Summary */}
        <div className="bg-card p-4 rounded-lg mb-6">
          <div className="flex items-start gap-4">
            <img
              src={event.image || "/placeholder.svg"}
              alt={event.title}
              className="w-16 h-16 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">{event.title}</h3>
              <div className="space-y-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {formatDate(event.date)} at {formatTime(event.time)}
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {event.venue}, {event.location}
                </div>
              </div>
            </div>
            <Badge variant="secondary">{event.category}</Badge>
          </div>
        </div>

        {step === "details" && (
          <div className="space-y-6">
            {/* Ticket Quantity */}
            <div>
              <Label htmlFor="quantity">Number of Tickets</Label>
              <div className="flex items-center gap-3 mt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setTicketQuantity(Math.max(1, ticketQuantity - 1))}
                  disabled={ticketQuantity <= 1}
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium">{ticketQuantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setTicketQuantity(Math.min(5, ticketQuantity + 1))}
                  disabled={ticketQuantity >= 5}
                >
                  +
                </Button>
                <span className="text-sm text-muted-foreground ml-2">(Max 5 tickets per booking)</span>
              </div>
            </div>

            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={bookingData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  placeholder="Enter your first name"
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={bookingData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  placeholder="Enter your last name"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                value={bookingData.email}
                onChange={(e) => handleInputChange("email", e.target.value)}
                placeholder="Enter your email address"
                required
              />
            </div>

            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                type="tel"
                value={bookingData.phone}
                onChange={(e) => handleInputChange("phone", e.target.value)}
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <Label htmlFor="specialRequests">Special Requests</Label>
              <Textarea
                id="specialRequests"
                value={bookingData.specialRequests}
                onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                placeholder="Any special requirements or dietary restrictions?"
                rows={3}
              />
            </div>

            {/* Price Summary */}
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-3">Booking Summary</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Tickets ({ticketQuantity}x)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Service Fee</span>
                  <span>${serviceFee.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === "payment" && (
          <div className="space-y-6">
            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>Your payment information is secure and encrypted.</AlertDescription>
            </Alert>

            <div>
              <Label htmlFor="cardNumber">Card Number *</Label>
              <Input
                id="cardNumber"
                value={bookingData.cardNumber}
                onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                placeholder="1234 5678 9012 3456"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiryDate">Expiry Date *</Label>
                <Input
                  id="expiryDate"
                  value={bookingData.expiryDate}
                  onChange={(e) => handleInputChange("expiryDate", e.target.value)}
                  placeholder="MM/YY"
                  required
                />
              </div>
              <div>
                <Label htmlFor="cvv">CVV *</Label>
                <Input
                  id="cvv"
                  value={bookingData.cvv}
                  onChange={(e) => handleInputChange("cvv", e.target.value)}
                  placeholder="123"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="billingAddress">Billing Address</Label>
              <Textarea
                id="billingAddress"
                value={bookingData.billingAddress}
                onChange={(e) => handleInputChange("billingAddress", e.target.value)}
                placeholder="Enter your billing address"
                rows={3}
              />
            </div>

            {/* Final Price Summary */}
            <div className="bg-muted p-4 rounded-lg">
              <h4 className="font-semibold mb-3">Final Total</h4>
              <div className="text-2xl font-bold text-primary">${finalTotal.toFixed(2)}</div>
              <p className="text-sm text-muted-foreground mt-1">
                For {ticketQuantity} ticket{ticketQuantity > 1 ? "s" : ""}
              </p>
            </div>
          </div>
        )}

        {step === "confirmation" && (
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-foreground mb-2">Booking Confirmed!</h3>
              <p className="text-muted-foreground">
                Your tickets have been booked successfully. You'll receive a confirmation email shortly.
              </p>
            </div>

            <div className="bg-muted p-4 rounded-lg text-left">
              <h4 className="font-semibold mb-3">Booking Details</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Booking ID:</span>
                  <span className="font-mono">BK{Date.now()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tickets:</span>
                  <span>{ticketQuantity}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Paid:</span>
                  <span className="font-semibold">${finalTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                Please save your booking ID for future reference. You can view your bookings in your profile.
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-between pt-6 border-t border-border">
          {step !== "confirmation" && (
            <Button variant="outline" onClick={handleClose}>
              Cancel
            </Button>
          )}

          {step === "details" && (
            <Button onClick={handleNextStep} disabled={!isStepValid()}>
              Continue to Payment
            </Button>
          )}

          {step === "payment" && (
            <Button onClick={handleNextStep} disabled={!isStepValid() || isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  <CreditCard className="mr-2 h-4 w-4" />
                  Complete Booking
                </>
              )}
            </Button>
          )}

          {step === "confirmation" && (
            <Button onClick={handleClose} className="w-full">
              Done
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
