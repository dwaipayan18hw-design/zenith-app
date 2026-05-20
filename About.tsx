import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Download, Github, Mail } from "lucide-react";
import { Link } from "wouter";

/**
 * About Page - Creator story and app information with glassmorphic design
 */

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <div className="min-h-screen bg-white text-black overflow-hidden">
      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container flex items-center justify-between h-16 md:h-20">
          <Link href="/">
            <a className="flex items-center gap-2 hover:opacity-70 transition-opacity">
              <div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-lg">Z</span>
              </div>
              <span className="text-xl font-black tracking-tight">ZENITH</span>
            </a>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/">
              <a className="text-sm font-bold uppercase tracking-wide hover:text-primary transition-colors">Home</a>
            </Link>
            <Link href="/features">
              <a className="text-sm font-bold uppercase tracking-wide hover:text-primary transition-colors">Features</a>
            </Link>
          </div>
          <Link href="/">
            <a className="inline-block">
              <Button className="bg-primary hover:bg-orange-600 text-white font-bold uppercase tracking-wide">Back</Button>
            </a>
          </Link>
        </div>
      </motion.nav>

      {/* Header */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-white to-gray-50">
        <motion.div
          className="absolute top-20 right-10 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-30"
          animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container max-w-4xl mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-black leading-tight tracking-tighter mb-6">
              About Zenith
              <span className="block text-primary">A Story of Pure Focus</span>
            </h1>
            <p className="text-xl text-gray-600 font-medium max-w-2xl">
              Discover the vision and journey behind Zenith's creation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Creator Story */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container max-w-4xl mx-auto px-4">
          <motion.div
            className="space-y-12"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            {/* Creator Section */}
            <motion.div
              variants={itemVariants}
              className="bg-white/70 backdrop-blur-md border-2 border-white/30 rounded-2xl p-12 shadow-lg"
            >
              <h2 className="text-4xl font-black mb-6">Created by Asael(DG)</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Zenith was created entirely by <strong>Asael(DG)</strong>, a solo developer passionate about building beautiful, functional applications. This is not a team project—it's a personal vision brought to life by one person's dedication to creating the perfect task management experience.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Built using <strong>Replete</strong>, a powerful development environment, Zenith represents a commitment to creating software that respects users' time, privacy, and focus. Every feature, every interaction, and every design decision was carefully considered to deliver pure productivity flow.
              </p>
            </motion.div>

            {/* Vision Section */}
            <motion.div
              variants={itemVariants}
              className="bg-white/70 backdrop-blur-md border-2 border-white/30 rounded-2xl p-12 shadow-lg"
            >
              <h2 className="text-4xl font-black mb-6">The Vision</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Zenith was created to solve a simple problem: <strong>too many task management apps are bloated, distracting, and disrespectful of users' time</strong>. The vision was to build something different—an app that gets out of your way and lets you focus on what matters.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                The result is a minimalist, offline-first task management app with a beautiful interface and zero distractions. Zenith is designed for people who want to work deep, achieve their goals, and maintain complete control over their data.
              </p>
            </motion.div>

            {/* Philosophy Section */}
            <motion.div
              variants={itemVariants}
              className="bg-white/70 backdrop-blur-md border-2 border-white/30 rounded-2xl p-12 shadow-lg"
            >
              <h2 className="text-4xl font-black mb-6">Design Philosophy</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-primary">Minimalism First</h3>
                  <p className="text-lg text-gray-700">Every feature must earn its place. Unnecessary complexity is removed ruthlessly.</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-primary">Offline-First</h3>
                  <p className="text-lg text-gray-700">Your data belongs to you. All tasks are stored locally, with optional sync when connected.</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-primary">Privacy by Default</h3>
                  <p className="text-lg text-gray-700">No tracking, no analytics, no data collection. Your privacy is sacred.</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-primary">Beautiful Design</h3>
                  <p className="text-lg text-gray-700">Form follows function, but beauty matters. Every pixel is intentional.</p>
                </div>
              </div>
            </motion.div>

            {/* Technology Section */}
            <motion.div
              variants={itemVariants}
              className="bg-white/70 backdrop-blur-md border-2 border-white/30 rounded-2xl p-12 shadow-lg"
            >
              <h2 className="text-4xl font-black mb-6">Built With</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Zenith was developed using <strong>Replete</strong>, a modern development environment that enables rapid, efficient app creation. This choice reflects the commitment to building quality software quickly without compromising on design or functionality.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-black/5 rounded-lg p-4">
                  <p className="font-bold text-black mb-2">Development Environment</p>
                  <p className="text-gray-700">Replete</p>
                </div>
                <div className="bg-black/5 rounded-lg p-4">
                  <p className="font-bold text-black mb-2">Platform</p>
                  <p className="text-gray-700">Android (iOS coming soon)</p>
                </div>
                <div className="bg-black/5 rounded-lg p-4">
                  <p className="font-bold text-black mb-2">Architecture</p>
                  <p className="text-gray-700">Offline-First</p>
                </div>
                <div className="bg-black/5 rounded-lg p-4">
                  <p className="font-bold text-black mb-2">Version</p>
                  <p className="text-gray-700">1.0</p>
                </div>
              </div>
            </motion.div>

            {/* License Section */}
            <motion.div
              variants={itemVariants}
              className="bg-white/70 backdrop-blur-md border-2 border-white/30 rounded-2xl p-12 shadow-lg"
            >
              <h2 className="text-4xl font-black mb-6">License & Legal</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Zenith is provided as-is for personal use. The app respects your privacy completely—all data is stored locally on your device and never transmitted to external servers.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                For detailed information about our privacy practices, terms of service, and licensing, please refer to the in-app settings or contact the developer directly.
              </p>
              <div className="bg-primary/10 border-2 border-primary rounded-lg p-6">
                <p className="text-sm text-gray-700 font-medium">
                  <strong>Privacy Commitment:</strong> Zenith collects zero personal data. No analytics, no tracking, no ads. Your tasks and preferences remain entirely on your device.
                </p>
              </div>
            </motion.div>

            {/* Contact Section */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-primary/10 to-orange-100/50 border-2 border-primary/30 rounded-2xl p-12 shadow-lg text-center"
            >
              <h2 className="text-4xl font-black mb-6">Get in Touch</h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Have questions, feedback, or ideas? I'd love to hear from you. As a solo developer, I'm committed to building Zenith based on user feedback and real-world needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:contact@zenith.app" className="inline-flex">
                  <Button className="bg-primary hover:bg-orange-600 text-white font-bold uppercase tracking-wide gap-2 w-full sm:w-auto">
                    <Mail className="w-5 h-5" />
                    Send Email
                  </Button>
                </a>
                <a href="/Zenith.apk" download className="inline-flex">
                  <Button variant="outline" className="gap-2 w-full sm:w-auto border-2 border-black font-bold uppercase tracking-wide hover:bg-black hover:text-white transition-all">
                    <Download className="w-5 h-5" />
                    Download APK
                  </Button>
                </a>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-black py-12 bg-white">
        <div className="container max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <span className="text-white font-black">Z</span>
            </div>
            <span className="text-lg font-black">ZENITH</span>
          </div>
          <p className="text-sm text-gray-600 font-medium">
            &copy; 2026 Zenith. Offline. Version 1.0 • Created by Asael(DG)
          </p>
        </div>
      </footer>
    </div>
  );
}
