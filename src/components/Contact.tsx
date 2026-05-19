import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Terminal, Send, CheckCircle2, ShieldAlert } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // Mock API submission lag for premium UX execution feel
    setTimeout(() => {
      if (formData.email && formData.message) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen flex items-center justify-center py-24 px-4 overflow-hidden"
    >
      {/* Top Separation Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      
      <div className="w-full max-w-2xl mx-auto space-y-12 z-10">
        {/* Section Header */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-cyan-400 uppercase">
            <Mail className="h-4 w-4" />
            <span>03 // Protocol Connection</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-text-primary">
            Initialize Contact
          </h2>
        </div>

        {/* Interactive Terminal Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-white/10 rounded-2xl bg-bg-secondary/60 backdrop-blur-xl shadow-2xl overflow-hidden font-mono"
        >
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/5 select-none">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/50" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <span className="w-3 h-3 rounded-full bg-green-500/50" />
              <span className="ml-2 text-text-secondary text-xs">secure_channel.sh</span>
            </div>
            <Terminal className="h-4 w-4 text-text-secondary/50" />
          </div>

          {/* Form / Terminal Shell Content */}
          <form onSubmit={handleSubmit} className="p-6 space-y-6 text-sm text-left">
            
            {/* Field 1: Name */}
            <div className="space-y-1">
              <label className="block text-accent-glow text-xs font-bold">
                guest@dev:~# <span className="text-text-primary">input_name --required</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter identity label..."
                className="w-full bg-transparent border-b border-white/5 focus:border-cyan-400/50 text-text-primary placeholder:text-text-secondary/30 outline-none py-1.5 transition-colors font-mono"
              />
            </div>

            {/* Field 2: Email */}
            <div className="space-y-1">
              <label className="block text-accent-glow text-xs font-bold">
                guest@dev:~# <span className="text-text-primary">input_email --validate</span>
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="user@domain.com"
                className="w-full bg-transparent border-b border-white/5 focus:border-cyan-400/50 text-text-primary placeholder:text-text-secondary/30 outline-none py-1.5 transition-colors font-mono"
              />
            </div>

            {/* Field 3: Message */}
            <div className="space-y-1">
              <label className="block text-accent-glow text-xs font-bold">
                guest@dev:~# <span className="text-text-primary">write_payload --buffer-stream</span>
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Type transmission payload details here..."
                className="w-full bg-transparent border-b border-white/5 focus:border-cyan-400/50 text-text-primary placeholder:text-text-secondary/30 outline-none py-1.5 resize-none transition-colors font-mono leading-relaxed"
              />
            </div>

            {/* Status Feedback Block */}
            {status !== "idle" && (
              <div className="text-xs p-3 rounded-lg bg-white/5 border border-white/5 flex items-center gap-2">
                {status === "sending" && (
                  <>
                    <div className="h-3 w-3 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-cyan-400">Executing sequence deployment...</span>
                  </>
                )}
                {status === "success" && (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-green-400" />
                    <span className="text-green-400">Transmission successful. Packet received safely.</span>
                  </>
                )}
                {status === "error" && (
                  <>
                    <ShieldAlert className="h-4 w-4 text-red-400" />
                    <span className="text-red-400">Error: Field verification structural breakdown.</span>
                  </>
                )}
              </div>
            )}

            {/* Action Submit Button */}
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-bg-primary font-bold text-xs transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 cursor-pointer"
              >
                <span>Execute Send</span>
                <Send className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>

          </form>
        </motion.div>
        
        {/* Subtle Minimal Footer Branding */}
        <p className="text-[10px] font-mono text-text-secondary/40 select-none">
          &copy; {new Date().getFullYear()} — Optimized for speed & high-end layouts. All rights reserved.
        </p>
      </div>
    </section>
  );
}