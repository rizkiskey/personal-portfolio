import { useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Code2,
  BriefcaseBusiness,
  Send,
  MapPin,
  CheckCircle2,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setIsSubmitting(true);
    setFeedback({ type: "", message: "" });

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to send message.");
      }

      setFeedback({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        message: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/rizkiskey",
      icon: Code2,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/rizkiskey",
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <section id="contact" className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <p className="mb-3 font-mono text-sm uppercase tracking-widest text-[var(--accent)]">
            04 / Get In Touch
          </p>

          <h2 className="text-4xl font-bold tracking-tight text-[var(--foreground)] md:text-5xl">
            Let's Work Together
            <span className="text-[var(--accent)]">.</span>
          </h2>

          <p className="mt-4 max-w-xl leading-relaxed text-[var(--muted)]">
            Have an interesting project or just want to say hello? I'd love to
            hear from you. Let's create something meaningful together.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <div>
              <span className="mb-6 inline-flex rounded-full bg-[var(--accent)]/10 p-4 text-[var(--accent)]">
                <Mail size={28} />
              </span>

              <h3 className="text-2xl font-bold text-[var(--foreground)]">
                Let's start a conversation.
              </h3>

              <p className="mt-4 leading-relaxed text-[var(--muted)]">
                I'm open to exciting opportunities, collaborations, freelance
                projects, and conversations about technology.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-center gap-4">
                  <span className="rounded-lg border border-[var(--border)] p-3 text-[var(--accent)]">
                    <Mail size={20} />
                  </span>

                  <div>
                    <p className="text-xs text-[var(--muted)]">Email</p>
                    <a
                      href="mailto:rizkiskey@gmail.com"
                      className="text-sm font-medium text-[var(--foreground)] transition hover:text-[var(--accent)]"
                    >
                      rizkiskey@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="rounded-lg border border-[var(--border)] p-3 text-[var(--accent)]">
                    <MapPin size={20} />
                  </span>

                  <div>
                    <p className="text-xs text-[var(--muted)]">Location</p>
                    <p className="text-sm font-medium text-[var(--foreground)]">
                      Indonesia
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <p className="mb-4 font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
                Find me on
              </p>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.name}
                      className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-3 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <Icon size={17} />
                      {social.name}
                      <ArrowUpRight size={14} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <h3 className="mb-7 text-xl font-bold text-[var(--foreground)]">
              Send me a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-[var(--foreground)]"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  className="w-full resize-none rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-black transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={16} />
              </button>

              {feedback.message && (
                <p
                  role="status"
                  aria-live="polite"
                  className={`flex items-center gap-2 text-sm ${
                    feedback.type === "success"
                      ? "text-green-500"
                      : "text-red-500"
                  }`}
                >
                  {feedback.type === "success" && <CheckCircle2 size={16} />}
                  {feedback.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
