import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { MStripeDivider } from "./MStripeDivider";

const footerColumns = [
  {
    title: "Services",
    links: [
      { label: "Custom Software", href: "#" },
      { label: "Cloud & DevOps", href: "#" },
      { label: "AI & Machine Learning", href: "#" },
      { label: "Data Engineering", href: "#" },
      { label: "Mobile Development", href: "#" },
      { label: "Quality Assurance", href: "#" },
      { label: "Dedicated Teams", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Genie", href: "#" },
      { label: "Leadership", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press & Media", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Case Studies", href: "#" },
      { label: "Magazine", href: "#" },
      { label: "Tech Blog", href: "#" },
      { label: "Whitepapers", href: "#" },
      { label: "FAQ", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
      { label: "Cookie Settings", href: "#" },
      { label: "Imprint", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-canvas pt-16 pb-8 px-6 lg:px-12">
      <div className="mx-auto max-w-[1440px] mb-12">
        <BrandLogo />
      </div>

      <MStripeDivider className="mb-16" />

      <div className="mx-auto max-w-[1440px]">
        {/* 4-column grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h4 className="text-label-uppercase text-on-dark mb-4">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-body-sm text-muted hover:text-on-dark transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Legal bottom row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-hairline">
          <p className="text-caption">
            &copy; {new Date().getFullYear()} Genie Solution GmbH. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-caption hover:text-on-dark transition-colors">
              Legal
            </Link>
            <Link href="#" className="text-caption hover:text-on-dark transition-colors">
              Privacy
            </Link>
            <button className="inline-flex items-center gap-2 text-caption hover:text-on-dark transition-colors">
              <span className="size-4 rounded-full border border-hairline" />
              English
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
