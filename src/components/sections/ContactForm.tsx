"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TextInput } from "@/components/ui/text-input";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-canvas pt-section pb-section px-6 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-display-md lg:text-display-lg text-on-dark mb-4">
              Get in Touch
            </h2>
            <p className="text-body-md text-body max-w-[480px]">
              Tell us about your project. We&apos;ll respond within 24 hours with
              a technical assessment and ballpark timeline.
            </p>
          </div>

          {submitted ? (
            <div className="flex items-center">
              <p className="text-display-sm text-on-dark">
                Message received. We&apos;ll be in touch.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <TextInput placeholder="Name" required />
                <TextInput placeholder="Company" required />
              </div>
              <TextInput placeholder="Email" type="email" required />
              <TextInput
                placeholder="Project Type"
                list="project-types"
              />
              <datalist id="project-types">
                <option value="Custom Software" />
                <option value="Cloud & DevOps" />
                <option value="AI/ML" />
                <option value="Data Engineering" />
                <option value="Mobile" />
                <option value="QA & Testing" />
                <option value="Dedicated Team" />
              </datalist>
              <textarea
                placeholder="Tell us about your project..."
                rows={4}
                required
                className="h-32 px-4 py-3 bg-surface-card text-on-dark text-body-md border border-hairline outline-none transition-colors duration-200 focus:border-on-dark placeholder:text-muted resize-none"
              />
              <Button type="submit" variant="primary" className="self-start">
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
