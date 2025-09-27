import React, { useState } from "react";
import { motion } from "framer-motion";

// Single‑file, production‑ready landing page for a stealth‑mode deep‑tech company.
// TailwindCSS classes are used throughout. No external UI libs required.
// Drop this into a Next.js "app" or "pages" project (e.g., app/page.tsx) and add Tailwind.
// Replace all TODOs and placeholders before going live.

export default function GodquantumLanding() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire to your backend / HubSpot / Customer.io / Mailerlite / ConvertKit
    setSubmitted(true);
  }

  const navItems = [
    { id: "vision", label: "Vision" },
    { id: "product", label: "Quantum OS" },
    { id: "domains", label: "Domains" },
    { id: "story", label: "Stealth Story" },
    { id: "allies", label: "Allies" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-black text-gray-100 selection:bg-emerald-400/30 selection:text-white">
      {/* Top Notice */}
      <div className="bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-indigo-500/10 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 py-2 text-center text-sm">
          🇮🇳 <span className="font-medium">Made in India</span> — Building the world's first commercially available <span className="font-medium">Quantum Operating System</span>.
        </div>
      </div>

      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/50 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <div className="size-8 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-500/20" />
            <span className="font-semibold tracking-tight">Godquantum Systems</span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navItems.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="text-gray-300 hover:text-white transition">
                {n.label}
              </a>
            ))}
            <a href="#waitlist" className="rounded-xl bg-white text-black px-3 py-1.5 font-medium hover:bg-gray-200 transition">
              Join Waitlist
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.20),rgba(0,0,0,0)_50%)]" />
        <div className="mx-auto max-w-7xl px-4 py-24 md:py-36 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]"
            >
              Full‑Stack Fault‑Tolerant <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-indigo-400">Quantum Computing</span>
            </motion.h1>
            <p className="mt-5 text-gray-300 md:text-lg max-w-xl">
              We are building an IP‑led, research‑driven platform that bridges classical, graphical, and QPU‑based compute—
              culminating in the <span className="text-white font-medium">Quantum OS</span> for quantum internet, data centres, and smart power grids.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#waitlist" className="rounded-2xl bg-emerald-500 text-black px-5 py-3 font-semibold hover:bg-emerald-400 transition">Request Early Access</a>
              <a href="#story" className="rounded-2xl border border-white/20 px-5 py-3 font-semibold hover:border-white/40 transition">Read the Stealth Story</a>
            </div>
            <p className="mt-4 text-xs text-gray-400">Under India National Quantum Mission • Bengaluru, KA • Founder & CTO: Arun Singh</p>
          </div>

          {/* Right: Teaser card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative"
          >
            <div className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-white/0 p-6 md:p-8 shadow-2xl">
              <div className="text-xs uppercase tracking-widest text-gray-400">Quantum OS</div>
              <h3 className="mt-2 text-2xl font-semibold">Kernel • Scheduler • QPU Abstraction</h3>
              <p className="mt-3 text-gray-300 text-sm">
                A secure, composable runtime that orchestrates hybrid workloads across CPUs, GPUs, and QPUs. Deterministic control planes, verifiable execution, and FEC‑backed error pathways.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-gray-300">
                <li>• Fault‑tolerant primitives (surface codes, lattice surgery ready)</li>
                <li>• Graph‑native runtime for combinatorial optimization</li>
                <li>• Post‑quantum crypto & secure enclaves for data in‑motion/at‑rest</li>
                <li>• Observability: time‑correlated traces, shots, circuits, and qubit health</li>
              </ul>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
                {[
                  ["99.99%", "QoS target"],
                  ["<1 ms", "control latency"],
                  ["NDA", "design partner"],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-white/10 p-3">
                    <div className="text-lg font-semibold">{k}</div>
                    <div className="text-gray-400">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="border-t border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <h2 className="text-2xl md:text-4xl font-semibold">Mission & Vision</h2>
          <p className="mt-4 text-gray-300 max-w-3xl">
            We aim to redefine technological and economic sovereignty through a Full‑Stack Quantum stack—
            spanning Quantum Communication, Sensing, Devices, Networking, Cryptography & Security, and the Quantum OS.
            Built in India, for the world. Stealth now, global soon.
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {[
              {
                title: "Sovereign Compute",
                body: "Control planes and toolchains designed for national missions, defence‑grade hardening, and export‑ready commercial use.",
              },
              {
                title: "Industry at Depth",
                body: "Material science, chemicals, drug discovery, energy, telecom, finance, automotive, semicon, aerospace, logistics, maritime, avionics, cyber‑intel, bio‑life sciences.",
              },
              {
                title: "Fault‑Tolerance First",
                body: "Architected for error correction readiness, hybrid orchestration, and verifiable outcomes across qubits and classical fabric.",
              },
            ].map((c) => (
              <div key={c.title} className="rounded-3xl border border-white/10 p-6 bg-black/40">
                <div className="text-lg font-semibold">{c.title}</div>
                <p className="mt-2 text-gray-300 text-sm">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product */}
      <section id="product">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="md:flex md:items-end md:justify-between">
            <h2 className="text-2xl md:text-4xl font-semibold">Quantum OS — Sneak Peek</h2>
            <span className="mt-2 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">Design‑Partner Access</span>
          </div>
          <div className="mt-8 grid md:grid-cols-3 gap-5">
            {[
              ["Control Plane", "Deterministic timing, pulse‑level control, circuit schedulers, and routing across QPUs."],
              ["Kernel & Drivers", "Abstractions for qubits, couplers, resonators; vendor‑agnostic HAL and FFI."],
              ["Security", "Post‑quantum cryptography, HSM integration, and secure enclaves for workload isolation."],
              ["Networking", "Quantum repeaters, entanglement management, and classical back‑channels for orchestration."],
              ["Observability", "Shot‑level telemetry, qubit health, error syndromes, and correlated traces to classical spans."],
              ["SDK & Tooling", "Compilers, optimizers (Grover, QAOA, VQE), and domain templates for rapid prototyping."],
            ].map(([title, body]) => (
              <div key={title} className="rounded-3xl border border-white/10 p-6 bg-white/[0.02]">
                <div className="text-lg font-semibold">{title}</div>
                <p className="mt-2 text-gray-300 text-sm">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Domains */}
      <section id="domains" className="border-t border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <h2 className="text-2xl md:text-4xl font-semibold">Where it Matters</h2>
          <p className="mt-3 text-gray-300 max-w-3xl">We collaborate under NDA with enterprise, academia, and government partners across high‑impact verticals.</p>
          <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-sm">
            {[
              "Material Science","Chemicals","Drug Discovery","Energy Utilities","Telecom","Finance (Risk/Portfolio)","Industrial IoT","Automotive","Clean Tech","Semiconductor","Photonics","Aerospace","Defence","Space Tech","Logistics","Supply Chain","Maritime/Naval","Avionics","Cyberwarfare Intelligence","Bio‑Life Sciences",
            ].map((d) => (
              <div key={d} className="rounded-xl border border-white/10 px-4 py-3 bg-black/40">{d}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Stealth Narrative */}
      <section id="story">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <h2 className="text-2xl md:text-4xl font-semibold">Stealth, by Design</h2>
          <div className="mt-4 grid md:grid-cols-2 gap-8 items-start">
            <div>
              <p className="text-gray-300">
                The entrepreneurship journey is often solitary. We build quietly—prioritizing security, credible science, and
                industrial outcomes. The public story remains minimal while we validate fault‑tolerant primitives, compile IP,
                and co‑design with early partners.
              </p>
              <ul className="mt-4 space-y-3 text-gray-300 text-sm">
                <li>• 6–12 month stealth build with progressive disclosures</li>
                <li>• Co‑development MoUs with research labs & strategic customers</li>
                <li>• Patentable claims across control, error management & scheduling</li>
                <li>• India NQM alignment; export‑ready architecture</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-white/10 p-6 bg-white/[0.02]">
              <div className="text-sm text-gray-400">Founder Note</div>
              <blockquote className="mt-2 text-lg font-medium text-gray-100">
                “We seek mentors, partners, and believers. If you resonate with a sovereign Quantum OS—and a practical path to quantum advantage—
                let’s build together.”
              </blockquote>
              <div className="mt-4 text-sm text-gray-300">— Arun Singh, Founder & CTO</div>
            </div>
          </div>
        </div>
      </section>

      {/* Allies / Logos */}
      <section id="allies" className="border-t border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="md:flex md:items-end md:justify-between">
            <h2 className="text-2xl md:text-4xl font-semibold">Allies & Collaborations</h2>
            <span className="text-xs text-gray-400">(Logos under NDA; placeholders shown)</span>
          </div>
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="aspect-[3/2] rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 flex items-center justify-center text-xs text-gray-400">LOGO</div>
            ))}
          </div>
        </div>
      </section>

      {/* Waitlist / Lead capture */}
      <section id="waitlist">
        <div className="mx-auto max-w-3xl px-4 py-16 md:py-24 text-center">
          <h2 className="text-2xl md:text-4xl font-semibold">Join the Design‑Partner Waitlist</h2>
          <p className="mt-3 text-gray-300">
            For investors, researchers, and enterprise teams exploring pilots in 2025–2026. We’ll reach out under NDA.
          </p>
          {!submitted ? (
            <form onSubmit={onSubmit} className="mt-7 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
              <input
                required
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/50 px-4 py-3 outline-none focus:ring-2 focus:ring-emerald-400/50"
              />
              <button
                type="submit"
                className="rounded-2xl bg-white text-black px-5 py-3 font-semibold hover:bg-gray-200 transition"
              >
                Request Access
              </button>
              <p className="sm:col-span-2 text-xs text-gray-500">By submitting, you agree to our <a className="underline hover:text-gray-300" href="#legal">Privacy Notice</a>.</p>
            </form>
          ) : (
            <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-emerald-200">
              Thanks! We'll be in touch soon.
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-white/5 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <h2 className="text-2xl md:text-4xl font-semibold">FAQ</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-5">
            {[
              ["Are you a hardware or software company?", "Both. We build software that controls and composes quantum hardware, and collaborate with device makers for reference stacks."],
              ["When can we access the Quantum OS?", "We are granting pre‑GA access to select design partners in phases during stealth, followed by a broader preview."],
              ["Do you support post‑quantum security?", "Yes. PQC is a first‑class concern: signatures, key exchange, and secure enclaves integrated across control and data planes."],
              ["Can we collaborate under India NQM?", "Yes. We welcome academia/government programs aligned with national missions and export‑compliant collaboration models."],
            ].map(([q, a]) => (
              <div key={q as string} className="rounded-3xl border border-white/10 p-6 bg-black/40">
                <div className="font-semibold">{q}</div>
                <p className="mt-2 text-gray-300 text-sm">{a as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact">
        <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <h2 className="text-2xl md:text-4xl font-semibold">Contact</h2>
          <div className="mt-4 grid md:grid-cols-3 gap-5 text-sm">
            <div className="rounded-3xl border border-white/10 p-6 bg-white/[0.02]">
              <div className="text-gray-400">General</div>
              <div className="mt-1">aruns@godquantum.tech</div>
              <div className="mt-1">Bengaluru, Karnataka, India</div>
            </div>
            <div className="rounded-3xl border border-white/10 p-6 bg-white/[0.02]">
              <div className="text-gray-400">Investors</div>
              <div className="mt-1">Request deck & data room (NDA)</div>
              <a href="#waitlist" className="mt-3 inline-block rounded-xl border border-white/15 px-3 py-1.5 hover:border-white/40">Join Waitlist</a>
            </div>
            <div className="rounded-3xl border border-white/10 p-6 bg-white/[0.02]">
              <div className="text-gray-400">Careers</div>
              <div className="mt-1">Deep‑tech builders: control, compilers, firmware, cryo, RF, error‑correction, distributed systems.</div>
              <a href="#waitlist" className="mt-3 inline-block rounded-xl border border-white/15 px-3 py-1.5 hover:border-white/40">Express Interest</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Legal */}
      <footer id="legal" className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-gray-400">
          <div className="md:flex items-center justify-between gap-6">
            <div>
              © {new Date().getFullYear()} Godquantum Systems Tech Research Labs India Pvt Ltd — All rights reserved.
              <span className="ml-2 text-gray-500">Registration under process.</span>
            </div>
            <div className="flex gap-5 mt-3 md:mt-0">
              <a className="hover:text-gray-200" href="#">Privacy</a>
              <a className="hover:text-gray-200" href="#">Terms</a>
              <a className="hover:text-gray-200" href="#">Responsible Disclosure</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
