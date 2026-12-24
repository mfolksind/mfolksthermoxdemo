"use client";

import * as React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Clock,
  ExternalLink,
} from "lucide-react";
import { Footer } from "@/components/sections/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getStoredUser, submitLead } from "@/lib/api";

export default function ContactPage() {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [city, setCity] = React.useState("");
  const [company, setCompany] = React.useState("");
  const [subject, setSubject] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [status, setStatus] = React.useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  React.useEffect(() => {
    const user = getStoredUser();
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      await submitLead({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        city: city.trim(),
        company: company.trim() || undefined,
        subject: subject.trim() || "General Contact Query",
        message: message.trim(),
      });
      setMessage("");
      setSubject("");
      setStatus({
        type: "success",
        text: "Your query has been submitted! Our engineering & sales team will get back to you shortly.",
      });
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err instanceof Error
            ? err.message
            : "Failed to submit your query. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] text-[#0B1221]">
      <main className="flex-1 pt-28 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center rounded-full bg-[#189947]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#189947] mb-4">
              Contact Us
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1221]">
              Get in touch with our team
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
              Have a question about thermal spray materials, HVOF equipment,
              custom coating plants, or bulk pricing? Send us a message and our
              specialists will respond promptly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-[#0B1221] text-white p-8 shadow-xl space-y-6">
                <h2 className="font-heading text-xl font-bold">
                  Direct Contact Information
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Reach out directly for technical consultations, sample
                  requests, or turnkey plant inquiries.
                </p>

                <div className="space-y-5 pt-2">
                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-full bg-[#189947]/20 text-[#189947] flex items-center justify-center shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <a
                        href="mailto:info@mfolks.com"
                        className="text-sm font-medium text-white hover:text-[#189947] transition-colors"
                      >
                        info@mfolks.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-full bg-[#189947]/20 text-[#189947] flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Phone / WhatsApp
                      </p>
                      <a
                        href="tel:+919711826427"
                        className="text-sm font-medium text-white hover:text-[#189947] transition-colors"
                      >
                        +91-9711826427
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-full bg-[#189947]/20 text-[#189947] flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Headquarters
                      </p>
                      <p className="text-sm font-medium text-slate-200 leading-relaxed">
                        801-802, KLJ Tower Pitampura, New Delhi-110034, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="h-10 w-10 rounded-full bg-[#189947]/20 text-[#189947] flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Business Hours
                      </p>
                      <p className="text-sm font-medium text-slate-200">
                        Mon – Sat: 10:00 AM – 6:30 PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Office Location Map */}
              <div className="rounded-3xl bg-white p-3 shadow-sm border border-slate-200/80 overflow-hidden">
                <div className="flex items-center justify-between px-3 pt-2 pb-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#189947]">
                      Our Office
                    </p>
                    <p className="text-sm font-semibold text-[#0B1221]">
                      KLJ Tower, Pitampura, New Delhi
                    </p>
                  </div>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=KLJ+Tower+Pitampura+New+Delhi+110034"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#000080] hover:underline"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-100">
                  <iframe
                    title="MFOLKS THERMOX Office Location"
                    src="https://maps.google.com/maps?q=KLJ%20Tower%20Pitampura%20New%20Delhi%20110034&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-64 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-sm border border-slate-200/80">
                <h2 className="font-heading text-2xl font-bold text-[#0B1221] mb-2">
                  Send us a Query
                </h2>
                <p className="text-sm text-slate-600 mb-6">
                  Fill out the form below and your inquiry will be routed
                  directly to our team.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="h-11 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        Work Email *
                      </label>
                      <Input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="h-11 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        Phone / WhatsApp
                      </label>
                      <Input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="h-11 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        City / Location
                      </label>
                      <Input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. New Delhi, India"
                        className="h-11 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        Company
                      </label>
                      <Input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company name"
                        className="h-11 rounded-xl"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        Subject
                      </label>
                      <Input
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g. Request for Quote / Technical Support"
                        className="h-11 rounded-xl"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">
                      Message / Query *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your application, required materials, equipment, or quantity..."
                      className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    />
                  </div>

                  {status && (
                    <div
                      className={`flex items-start gap-2.5 rounded-xl p-3.5 text-sm ${status.type === "success"
                          ? "bg-[#189947]/10 text-[#189947]"
                          : "bg-red-50 text-red-600"
                        }`}
                    >
                      {status.type === "success" && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
                      )}
                      <span>{status.text}</span>
                    </div>
                  )}

                  <Button
                    type="submit"
                    disabled={sending}
                    className="w-full sm:w-auto rounded-full bg-[#000080] hover:bg-[#000080]/90 text-white px-8 h-12 font-semibold inline-flex items-center gap-2"
                  >
                    <Send className="h-4 w-4" />
                    <span>{sending ? "Sending..." : "Submit Query"}</span>
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
