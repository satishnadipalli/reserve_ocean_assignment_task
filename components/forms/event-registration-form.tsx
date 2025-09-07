"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Loader2, UserPlus, CheckCircle } from "lucide-react"
import { eventRegistrationSchema, type EventRegistrationData } from "@/lib/validation"
import type { Event } from "@/lib/mock-data"

interface EventRegistrationFormProps {
  event: Event
  onClose?: () => void
}

export function EventRegistrationForm({ event, onClose }: EventRegistrationFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<EventRegistrationData>({
    resolver: zodResolver(eventRegistrationSchema),
    defaultValues: {
      ticketQuantity: 1,
      agreeToTerms: false,
      marketingConsent: false,
    },
  })

  const ticketQuantity = watch("ticketQuantity")
  const agreeToTerms = watch("agreeToTerms")
  const marketingConsent = watch("marketingConsent")

  const onSubmit = async (data: EventRegistrationData) => {
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      console.log("Event registration submitted:", { ...data, eventId: event.id })
      setIsSubmitted(true)

      // Close modal after success
      setTimeout(() => {
        if (onClose) onClose()
        setIsSubmitted(false)
        reset()
      }, 3000)
    } catch (error) {
      console.error("Error submitting registration:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const totalPrice = event.price * ticketQuantity

  if (isSubmitted) {
    return (
      <Card className="w-full">
        <CardContent className="p-8 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-foreground mb-2">Registration Successful!</h3>
          <p className="text-muted-foreground mb-4">
            You're all set for {event.title}. Check your email for confirmation details.
          </p>
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">
              Total: <span className="font-semibold text-foreground">${totalPrice}</span>
            </p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Register for {event.title}</CardTitle>
        <CardDescription>Fill out the form below to secure your spot at this event.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name *</Label>
              <Input
                id="firstName"
                {...register("firstName")}
                placeholder="Enter your first name"
                className={errors.firstName ? "border-red-500" : ""}
              />
              {errors.firstName && <p className="text-sm text-red-500">{errors.firstName.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name *</Label>
              <Input
                id="lastName"
                {...register("lastName")}
                placeholder="Enter your last name"
                className={errors.lastName ? "border-red-500" : ""}
              />
              {errors.lastName && <p className="text-sm text-red-500">{errors.lastName.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                {...register("email")}
                placeholder="Enter your email address"
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                {...register("phone")}
                placeholder="Enter your phone number"
                className={errors.phone ? "border-red-500" : ""}
              />
              {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" {...register("company")} placeholder="Enter your company name (optional)" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobTitle">Job Title</Label>
              <Input id="jobTitle" {...register("jobTitle")} placeholder="Enter your job title (optional)" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="ticketQuantity">Number of Tickets *</Label>
            <Select
              value={ticketQuantity.toString()}
              onValueChange={(value) => setValue("ticketQuantity", Number.parseInt(value))}
            >
              <SelectTrigger className={errors.ticketQuantity ? "border-red-500" : ""}>
                <SelectValue placeholder="Select number of tickets" />
              </SelectTrigger>
              <SelectContent>
                {[...Array(10)].map((_, i) => (
                  <SelectItem key={i + 1} value={(i + 1).toString()}>
                    {i + 1} {i + 1 === 1 ? "Ticket" : "Tickets"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.ticketQuantity && <p className="text-sm text-red-500">{errors.ticketQuantity.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="dietaryRestrictions">Dietary Restrictions</Label>
            <Input
              id="dietaryRestrictions"
              {...register("dietaryRestrictions")}
              placeholder="Any dietary restrictions or allergies? (optional)"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialRequests">Special Requests</Label>
            <Textarea
              id="specialRequests"
              {...register("specialRequests")}
              placeholder="Any special accommodations needed? (optional)"
              rows={3}
              className={errors.specialRequests ? "border-red-500" : ""}
            />
            {errors.specialRequests && <p className="text-sm text-red-500">{errors.specialRequests.message}</p>}
          </div>

          <div className="space-y-4">
            <div className="flex items-start space-x-2">
              <Checkbox
                id="agreeToTerms"
                checked={agreeToTerms}
                onCheckedChange={(checked) => setValue("agreeToTerms", checked as boolean)}
                className={errors.agreeToTerms ? "border-red-500" : ""}
              />
              <div className="space-y-1">
                <Label htmlFor="agreeToTerms" className="text-sm font-normal">
                  I agree to the{" "}
                  <a href="#" className="text-primary hover:underline">
                    Terms and Conditions
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-primary hover:underline">
                    Privacy Policy
                  </a>{" "}
                  *
                </Label>
                {errors.agreeToTerms && <p className="text-sm text-red-500">{errors.agreeToTerms.message}</p>}
              </div>
            </div>

            <div className="flex items-start space-x-2">
              <Checkbox
                id="marketingConsent"
                checked={marketingConsent}
                onCheckedChange={(checked) => setValue("marketingConsent", checked as boolean)}
              />
              <Label htmlFor="marketingConsent" className="text-sm font-normal">
                I would like to receive updates about future events and promotions
              </Label>
            </div>
          </div>

          <div className="bg-muted p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                {ticketQuantity} × ${event.price} ticket{ticketQuantity > 1 ? "s" : ""}
              </span>
              <span className="text-lg font-semibold text-foreground">Total: ${totalPrice}</span>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Processing Registration...
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4 mr-2" />
                Register for Event
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
