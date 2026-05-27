"use client";

const testimonial = {
  quote:
    "Genie delivered a platform that processes 2M transactions daily with 99.99% uptime. Their engineering rigor is unmatched — every code review, every deploy, every incident response handled with precision. They don't just build software. They build systems that last.",
  author: "Thomas Berg",
  role: "CTO, Paynova AG",
};

const clients = [
  "Paynova",
  "Medtic",
  "Voltx",
  "Streamline",
  "Arctis",
  "Deutsche Logistik",
  "Helios Health",
  "Corebank",
];

export function TestimonialsBand() {
  return (
    <section className="bg-canvas pt-section pb-section px-6 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="text-display-md lg:text-display-lg text-on-dark mb-16">What Clients Say</h2>

        {/* Quote */}
        <blockquote className="max-w-[900px] mb-12">
          <p className="text-display-md text-on-dark mb-8 leading-relaxed">
            &ldquo;{testimonial.quote}&rdquo;
          </p>
          <footer>
            <p className="text-label-uppercase text-on-dark">
              {testimonial.author}
            </p>
            <p className="text-body-sm text-muted">{testimonial.role}</p>
          </footer>
        </blockquote>

        {/* Client logo wall — monochrome text treatment */}
        <div className="border-t border-hairline pt-16">
          <p className="text-label-uppercase text-muted mb-8">
            Trusted by Industry Leaders
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {clients.map((client) => (
              <div
                key={client}
                className="flex items-center justify-center h-20 border border-hairline px-6"
              >
                <span className="text-body-sm text-muted tracking-widest uppercase">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
