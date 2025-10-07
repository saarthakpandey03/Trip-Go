"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  return (
    <section aria-labelledby="faq-title" className="w-full py-10 md:py-14">
      <div className="mx-auto w-full max-w-5xl px-4">
        <header className="mb-6 md:mb-8">
          <h2 id="faq-title" className="text-balance text-2xl font-semibold md:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground">Help section for travelers</p>
        </header>

        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="q1">
            <AccordionTrigger>How can I book a ride using TripGo?</AccordionTrigger>
            <AccordionContent>
              Choose your start and destination, select a date and transport mode, then tap “Find Rides.” Pick an option
              and proceed to payment to confirm your booking.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="q2">
            <AccordionTrigger>Can I book hotels through TripGo?</AccordionTrigger>
            <AccordionContent>
              Yes. Use “Search Hotels,” enter your city and dates, compare stays, and complete the booking securely.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="q3">
            <AccordionTrigger>How does payment work on TripGo?</AccordionTrigger>
            <AccordionContent>
              We support popular methods including UPI and cards. After selecting a ride or stay, you will be guided
              through a secure checkout to complete payment in INR.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="q4">
            <AccordionTrigger>Can I see my previous bookings?</AccordionTrigger>
            <AccordionContent>
              Yes. Your past rides and stays are available in your account’s bookings section for easy reference and
              re-booking.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="q5">
            <AccordionTrigger>Does TripGo show tourist attractions?</AccordionTrigger>
            <AccordionContent>
              We highlight popular routes and destinations. Upcoming updates will add curated attraction lists for major
              cities across India.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="q6">
            <AccordionTrigger>Can I share my ride with others?</AccordionTrigger>
            <AccordionContent>
              You can share your trip details with friends or family. Carpooling or shared options depend on
              availability for your selected route and date.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  )
}

export default FAQSection
