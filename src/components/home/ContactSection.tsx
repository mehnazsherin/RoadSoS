"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Send, MapPin, Mail, Phone, Building2, MessageSquare, CheckCircle2 } from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  organization: z.string().min(2, "Organization name is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export const ContactSection: React.FC = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    toast.success("Message Sent Successfully!", {
      description: `Thank you ${data.name}. Our Smart City Solutions team will contact ${data.email} shortly.`,
      icon: <CheckCircle2 className="w-5 h-5 text-teal-600" />,
    });

    reset();
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200">
            <Mail className="w-3.5 h-3.5 text-teal-600" />
            <span>Get in Touch with Engineering Team</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Connect for <span className="gradient-text">Highway Deployment &amp; Pilots</span>
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Interested in deploying Smart RoadSOS on state expressways, municipal smart city corridors, or research collaborations?
          </p>
        </div>

        {/* Contact Container Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Side */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 border border-teal-200 shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-teal-600" />
              <span>Send Us a Message</span>
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name *</label>
                  <input
                    {...register("name")}
                    placeholder="e.g. Dr. Rajesh Kumar"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-teal-100 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                  />
                  {errors.name && <p className="text-xs text-rose-500 font-semibold mt-1">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Work Email *</label>
                  <input
                    {...register("email")}
                    placeholder="e.g. rajesh@nhai.gov.in"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-teal-100 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                  />
                  {errors.email && <p className="text-xs text-rose-500 font-semibold mt-1">{errors.email.message}</p>}
                </div>
              </div>

              {/* Organization */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Organization / Department *</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    {...register("organization")}
                    placeholder="e.g. National Highways Authority / Smart City Mission"
                    className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-teal-100 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all"
                  />
                </div>
                {errors.organization && <p className="text-xs text-rose-500 font-semibold mt-1">{errors.organization.message}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Message / Inquiry *</label>
                <textarea
                  {...register("message")}
                  rows={4}
                  placeholder="Tell us about your highway stretch, target length, or research collaboration requirements..."
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-teal-100 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all resize-none"
                />
                {errors.message && <p className="text-xs text-rose-500 font-semibold mt-1">{errors.message.message}</p>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-500 via-teal-600 to-cyan-500 text-white font-extrabold text-sm shadow-md hover:shadow-lg shadow-teal-500/20 flex items-center justify-center gap-2 hover:opacity-95 transition-all disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? "Sending Inquiry..." : "Send Message"}</span>
              </button>
            </form>
          </div>

          {/* Location & Contact Info Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-3xl p-8 border border-teal-200 space-y-6">
              <h3 className="text-lg font-bold text-slate-900">IoT Command Lab HQ</h3>

              <div className="space-y-4 text-xs font-medium text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-900">Smart City Innovation Center</p>
                    <p>Electronic City Phase 1, Silicon Corridor, Bengaluru, KA - 560100</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-teal-600 shrink-0" />
                  <span>contact@smartroadsos.org</span>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-teal-600 shrink-0" />
                  <span>+91 (080) 4920-8800 (Emergency Tech Support)</span>
                </div>
              </div>
            </div>

            {/* Google Maps Visual Placeholder */}
            <div className="glass-card rounded-3xl p-2 border border-teal-200 aspect-[16/10] overflow-hidden relative shadow-md">
              <iframe
                title="Smart RoadSOS HQ Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.0142921509176!2d77.6622!3d12.8444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUwJzM5LjggTiA3N8KwMzknNDMuOSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "1.25rem" }}
                allowFullScreen
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-teal-200 text-[10px] font-bold text-teal-800 shadow-sm flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Live Command Lab Location
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
