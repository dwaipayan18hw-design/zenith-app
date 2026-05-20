import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Download, ArrowRight, Calendar, CheckCircle2, Settings, Zap, Lock, Smartphone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "wouter";

/**
 * Zenith Landing Page - Bold Minimalist Design with Glassmorphic Effects
 * High-contrast, typography-driven aesthetic with orange accents and "Z" branding
 * Inspired by modern task management showcase design
 */

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white text-black overflow-hidden">
      {/* Navigation */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/80 backdrop-blur-md border-b border-black/10" : "bg-white"
        }`}
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-lg">Z</span>
            </div>
            <span className="text-xl font-black tracking-tight">ZENITH</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/features">
              <a className="text-sm font-bold uppercase tracking-wide hover:text-primary transition-colors">Features</a>
            </Link>
            <Link href="/about">
              <a className="text-sm font-bold uppercase tracking-wide hover:text-primary transition-colors">About</a>
            </Link>
            <a href="#download" className="text-sm font-bold uppercase tracking-wide hover:text-primary transition-colors">Download</a>
          </div>
          <a href="#download" className="inline-block">
            <Button className="bg-primary hover:bg-orange-600 text-white font-bold uppercase tracking-wide">Download</Button>
          </a>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-white to-gray-50">
        {/* Floating background elements */}
        <motion.div
          className="absolute top-20 right-10 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-40"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-30"
          animate={{ y: [0, -30, 0], x: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Content */}
        <motion.div
          className="relative z-10 container max-w-5xl mx-auto px-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div variants={itemVariants}>
              <motion.div
                className="mb-8"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <span className="inline-block px-4 py-2 bg-white/70 backdrop-blur-md border border-white/30 rounded-full text-sm font-black uppercase tracking-widest text-primary mb-4 shadow-lg">
                  ✨ Task Management Reimagined
                </span>
              </motion.div>

              <motion.h1
                variants={itemVariants}
                className="text-6xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tighter mb-6"
              >
                ZENITH
                <span className="block text-primary">.</span>
              </motion.h1>

              <motion.p variants={itemVariants} className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed font-medium">
                Pure flow. Intelligent automation. Offline-first productivity. Experience the future of task management with Zenith's minimalist, powerful interface.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
                <a href="/Zenith.apk" download className="inline-flex">
                  <Button size="lg" className="bg-primary hover:bg-orange-600 text-white font-bold uppercase tracking-wide gap-2 w-full sm:w-auto">
                    <Download className="w-5 h-5" />
                    Download APK
                  </Button>
                </a>
                <Link href="/features">
                  <a className="inline-flex w-full sm:w-auto">
                    <Button size="lg" variant="outline" className="gap-2 w-full border-2 border-black font-bold uppercase tracking-wide hover:bg-black hover:text-white transition-all">
                      Learn More <ArrowRight className="w-5 h-5" />
                    </Button>
                  </a>
                </Link>
              </motion.div>
            </motion.div>

            {/* Right - Large Z Element with Orange Block */}
            <motion.div
              className="relative h-96 md:h-[500px] flex items-center justify-center"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Orange accent block */}
                <motion.div
                  className="absolute inset-0 bg-primary rounded-3xl"
                  animate={{ rotate: [0, 2, -2, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  style={{ clipPath: "polygon(30% 0%, 100% 0%, 70% 100%, 0% 100%)" }}
                />
                {/* Black Z */}
                <motion.div
                  className="relative z-10 text-9xl font-black text-black drop-shadow-2xl"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  Z
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-20 md:py-32 bg-white overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black leading-tight mb-4">
              Why Choose<br />
              <span className="text-primary">ZENITH?</span>
            </h2>
            <p className="text-lg text-gray-600 font-medium">Designed for pure productivity flow</p>
            <Link href="/features">
              <a className="inline-block mt-4">
                <Button variant="outline" className="border-2 border-black font-bold uppercase tracking-wide hover:bg-black hover:text-white transition-all">
                  Explore All Features <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </Link>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              {
                icon: Calendar,
                title: "Smart Calendar",
                description: "Intelligent task scheduling with your week, reduced to essentials."
              },
              {
                icon: CheckCircle2,
                title: "Task Management",
                description: "Organize your tasks with intuitive, distraction-free interface."
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Offline-first architecture means zero lag, pure speed."
              },
              {
                icon: Settings,
                title: "Customizable",
                description: "Dark mode, themes, and personalized settings for your workflow."
              },
              {
                icon: Download,
                title: "Offline First",
                description: "Works perfectly without internet. Sync when you're connected."
              },
              {
                icon: Lock,
                title: "Privacy First",
                description: "Your data is yours. No tracking, no analytics, complete privacy."
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-white/70 backdrop-blur-md border-2 border-white/30 rounded-2xl p-8 hover:bg-white/90 hover:border-primary/30 transition-all duration-300 group cursor-pointer shadow-lg hover:shadow-xl"
              >
                <feature.icon className="w-12 h-12 mb-4 text-primary group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-black mb-3">{feature.title}</h3>
                <p className="text-gray-600 font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* App Showcase Section */}
      <section id="showcase" className="relative py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black leading-tight mb-4">
              <span className="text-primary">PURE</span> FLOW
            </h2>
            <p className="text-lg text-gray-600 font-medium">See the app in action</p>
          </motion.div>

          {/* Phone Mockups */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Left Phone - Calendar */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="relative"
              >
                <div className="border-8 border-black rounded-3xl overflow-hidden bg-black w-64 h-96 flex flex-col items-center justify-center shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-b from-gray-900 to-black p-6 flex flex-col justify-between text-white">
                    <div>
                      <h3 className="text-2xl font-black mb-2">MONDAY</h3>
                      <p className="text-sm text-gray-400">May 16 2026 — 8:07am</p>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-gray-800 rounded-lg p-3">
                        <p className="text-sm font-medium">Add a new task...</p>
                      </div>
                    </div>
                    <div className="flex justify-center">
                      <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                        <ArrowRight className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Center - Feature Highlight */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col items-center justify-center text-center"
            >
              <motion.div
                className="bg-white/70 backdrop-blur-md border-2 border-white/30 rounded-2xl p-8 mb-8 w-full shadow-lg"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <h3 className="text-sm font-black uppercase tracking-widest mb-2 text-primary">Intuitive Accordion UI</h3>
                <p className="text-lg font-bold">Collapse, expand, and navigate your week with pure elegance.</p>
              </motion.div>
              <a href="/Zenith.apk" download className="inline-block">
                <Button className="bg-black hover:bg-gray-800 text-white font-bold uppercase tracking-wide gap-2">
                  Download Now <Download className="w-5 h-5" />
                </Button>
              </a>
            </motion.div>

            {/* Right Phone - Settings */}
            <motion.div
              variants={itemVariants}
              className="flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="relative"
              >
                <div className="border-8 border-black rounded-3xl overflow-hidden bg-black w-64 h-96 flex flex-col items-center justify-center shadow-2xl">
                  <div className="w-full h-full bg-gradient-to-b from-gray-900 to-black p-6 flex flex-col justify-between text-white">
                    <div>
                      <h3 className="text-2xl font-black mb-4">Settings</h3>
                      <div className="space-y-3 text-sm">
                        <div>
                          <p className="font-bold mb-1">APPEARANCE</p>
                          <div className="flex gap-2">
                            <button className="px-3 py-1 bg-gray-700 rounded text-xs font-bold">System</button>
                            <button className="px-3 py-1 bg-primary rounded text-xs font-bold">Dark</button>
                          </div>
                        </div>
                        <div>
                          <p className="font-bold mb-1">NOTIFICATIONS</p>
                          <p className="text-gray-400">Customize alerts</p>
                        </div>
                      </div>
                    </div>
                    <button className="w-full bg-gray-800 text-white rounded-lg py-2 font-bold text-sm">
                      Clear all tasks
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 md:py-32 bg-black text-white overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { number: "1M+", label: "Active Users" },
              { number: "99.9%", label: "Uptime" },
              { number: "4.9★", label: "App Rating" },
            ].map((stat, i) => (
              <motion.div key={i} variants={itemVariants}>
                <div className="text-6xl md:text-7xl font-black text-primary mb-2">{stat.number}</div>
                <div className="text-lg font-bold uppercase tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="relative py-20 md:py-32 overflow-hidden">
        <div className="container max-w-3xl mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
              Ready to<br />
              <span className="text-primary">ELEVATE?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 font-medium">
              Download Zenith today and experience pure productivity flow.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a href="/Zenith.apk" download className="inline-flex">
                <Button size="lg" className="bg-primary hover:bg-orange-600 text-white font-bold uppercase tracking-wide gap-2 w-full sm:w-auto">
                  <Download className="w-5 h-5" />
                  Download APK
                </Button>
              </a>
              <Link href="/about">
                <a className="inline-flex w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="gap-2 w-full border-2 border-black font-bold uppercase tracking-wide hover:bg-black hover:text-white transition-all">
                    About Us <ArrowRight className="w-5 h-5" />
                  </Button>
                </a>
              </Link>
            </div>

            <p className="text-sm text-gray-600 font-medium">
              Available on Android. Offline-first. Version 1.0 • Created by Asael(DG)
            </p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-black py-12 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                  <span className="text-white font-black">Z</span>
                </div>
                <span className="text-lg font-black">ZENITH</span>
              </div>
              <p className="text-sm text-gray-600 font-medium">Pure flow. Task management reimagined.</p>
            </div>
            {[
              { title: "Product", links: ["Features", "Download", "Offline Mode"] },
              { title: "Company", links: ["About", "Blog", "Contact"] },
              { title: "Legal", links: ["Privacy", "Terms", "License"] },
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-black uppercase tracking-wide mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="text-sm text-gray-600 hover:text-primary transition-colors font-medium">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t-2 border-black pt-8 text-center text-sm text-gray-600 font-medium">
            <p>&copy; 2026 Zenith. Offline. Version 1.0 • Created by Asael(DG)</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
