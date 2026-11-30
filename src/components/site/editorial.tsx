import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pillars, principles } from "@/lib/site";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow">{children}</div>;
}
export function PageHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <section className="page-heading site-width fade-in">
      <Eyebrow>{label}</Eyebrow>
      <h1>{title}</h1>
      <p className="section-intro">{description}</p>
    </section>
  );
}
export function TextLink({
  to,
  children,
}: {
  to: "/about" | "/contact" | "/dialogues" | "/insights";
  children: ReactNode;
}) {
  return (
    <Button variant="link" asChild className="px-0 text-xs">
      <Link to={to}>
        {children} <ArrowUpRight className="ml-2" />
      </Link>
    </Button>
  );
}
export function MailLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Button variant="link" asChild className="px-0 text-xs">
      <a href={href}>
        {children} <ArrowUpRight className="ml-2" />
      </a>
    </Button>
  );
}
export function Pillars() {
  return (
    <div className="pillar-grid">
      {pillars.map(([title, description], index) => (
        <article key={title} className="pillar">
          <span className="pillar-number">0{index + 1}</span>
          <div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Principles() {
  return (
    <div>
      {principles.map((text) => (
        <div className="principle" key={text}>
          {text}
        </div>
      ))}
    </div>
  );
}
export function ComingSoon({ title, description }: { title: string; description: string }) {
  return (
    <div className="coming-soon">
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
      <span className="status">Coming soon</span>
    </div>
  );
}
export function Closing() {
  return (
    <section className="closing">
      <div className="site-width">
        <h2 className="section-title">The future is worth understanding.</h2>
        <p className="section-intro">
          Join us as we explore the ideas, people and perspectives shaping what comes next.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button asChild className="editorial-button">
            <Link to="/dialogues">
              Explore Ideafluence Dialogues <ArrowRight />
            </Link>
          </Button>
          <Button variant="link" asChild className="editorial-button">
            <Link to="/contact">
              Get in Touch <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
