import { useEffect, useState, type FormEvent } from "react";
import { Clock, Mail, MapPin,  } from "lucide-react";
import { env } from "../../config/env";
import { SITE } from "../../config/site";
import PageShell from "../../components/PageShell";

const items = [
  // {
  //   icon: Phone,
  //   label: "Phone",
  //   value: SITE.supportPhone,
  //   href: `tel:${SITE.supportPhone.replace(/\s/g, "")}`,
  // },
  {
    icon: MapPin,
    label: "Registered address",
    value: `${SITE.legalName}, ${SITE.address}`,
  },
  {
    icon: Clock,
    label: "Support hours",
    value: SITE.supportHours,
  },
];

const inputClass =
  "f-body w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-white placeholder:text-white/30 focus:border-[#C6F135] focus:outline-none";

const ContactForm = () => {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus("Sending…");

    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: new FormData(form),
      });
      if (!r.ok) {
        throw new Error();
      }

      form.reset();
      setStatus("Message sent.");
    } catch {
      setStatus(`Message not sent. Email ${SITE.supportEmail} instead.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={send} className="space-y-3">
      <input type="hidden" name="access_key" value={env.web3formsAccessKey} />
      <input
        type="hidden"
        name="subject"
        value={`New contact message - ${SITE.brand}`}
      />
      {/* spam bots ke liye honeypot */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />

      <input
        name="name"
        placeholder="Your name"
        aria-label="Your name"
        className={inputClass}
        required
      />
      <input
        name="email"
        type="email"
        placeholder="Your registered email"
        aria-label="Your registered email"
        className={inputClass}
        required
      />
      <textarea
        name="message"
        rows={5}
        placeholder="Message (for payments, include the order id)"
        aria-label="Message"
        className={`${inputClass} resize-y`}
        required
      />
      <button
        type="submit"
        disabled={sending}
        className="f-body w-full rounded-lg bg-[#C6F135] px-4 py-2.5 font-semibold text-black transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        Send message
      </button>
      <p role="status" className="f-body text-sm text-white/60">
        {status}
      </p>
    </form>
  );
};

const Contact = () => {
  useEffect(() => {
    document.title = `Contact | ${SITE.brand}`;
  }, []);

  return (
    <PageShell>
      <section className="mx-auto max-w-3xl px-6 pb-24 sm:px-8">
        <h1 className="f-display text-3xl sm:text-4xl">
          CONTACT <span className="text-[#C6F135]">US</span>
        </h1>
        <p className="f-body mt-4 text-white/60">
          Questions about your account, a payment or a refund? Write to us and
          include your registered email and, for payments, the order id. We
          reply within 2 business days.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {/* Email card ki jagah form */}
          <div className="rounded-xl border border-white/10 bg-[#111] p-5 sm:row-span-3">
            <Mail className="h-6 w-6 text-[#C6F135]" />
            <p className="f-body mb-3 mt-3 text-xs uppercase tracking-wide text-white/40">
              Send us a message
            </p>

            {env.web3formsAccessKey ? (
              <ContactForm />
            ) : (
              <a
                href={`mailto:${SITE.supportEmail}`}
                className="f-body block break-words text-white transition-colors hover:text-[#C6F135]"
              >
                {SITE.supportEmail}
              </a>
            )}
          </div>

          {items.map(({ icon: Icon, label, value, }) => (
            <div
              key={label}
              className="rounded-xl border border-white/10 bg-[#111] p-5"
            >
              <Icon className="h-6 w-6 text-[#C6F135]" />
              <p className="f-body mt-3 text-xs uppercase tracking-wide text-white/40">
                {label}
              </p>

              {/* {href ? (
                <a
                  href={href}
                  className="f-body mt-1 block break-words text-white transition-colors hover:text-[#C6F135]"
                >
                  {value}
                </a>
              ) : ( */}
                <p className="f-body mt-1 break-words text-white">{value}</p>
            
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
};

export default Contact;
