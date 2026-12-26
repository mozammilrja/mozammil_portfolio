import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { LINKS } from "@/lib/data/links";

const Contact = () => (
  <section id="contact" className="border-t border-border py-16 sm:py-24">
    <div className="wrap">
      <h2 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
        Hiring, or have a project in mind?
      </h2>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
        I&apos;m available for full-time roles and select freelance projects, in{" "}
        {LINKS.location} or remote.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={LINKS.emailHref} className="btn btn-primary max-w-full">
          <Mail className="h-4 w-4 shrink-0" />
          <span className="min-w-0 break-all">{LINKS.email}</span>
        </a>
        <a href={LINKS.phoneHref} className="btn btn-outline">
          <Phone className="h-4 w-4" />
          {LINKS.phone}
        </a>
        <a
          href={LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline">
          <Linkedin className="h-4 w-4" />
          LinkedIn
        </a>
        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline">
          <Github className="h-4 w-4" />
          GitHub
        </a>
      </div>
    </div>
  </section>
);

export default Contact;
