import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, CheckCircle2, Settings, Zap, Download, Lock, Smartphone } from "lucide-react";
import { Link } from "wouter";

/**
 * Features Page - Detailed feature descriptions with glassmorphic design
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

export default function Features() {
  const features = [
    {
      icon: Calendar,
      title: "Smart Calendar",
      description: "Intelligent task scheduling with your week, reduced to essentials.",
      details: "The calendar view organizes your tasks by day of the week in an intuitive accordion-style interface. Collapse and expand days as needed, with a clean, distraction-free layout that shows exactly what you need to accomplish each day. Perfect for weekly planning and task management at a glance."
    },
    {
      icon: CheckCircle2,
      title: "Task Management",
      description: "Organize your tasks with intuitive, distraction-free interface.",
      details: "Create, edit, and complete tasks with a minimal interface designed for pure productivity. Each task is tracked with completion status, and the interface provides instant visual feedback. No clutter, no unnecessary features—just your tasks and your focus."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Offline-first architecture means zero lag, pure speed.",
      details: "Built with performance in mind, Zenith responds instantly to every interaction. The offline-first architecture ensures that your app works smoothly whether you're connected to the internet or not. Experience zero lag and pure speed in every action."
    },
    {
      icon: Settings,
      title: "Customizable",
      description: "Dark mode, themes, and personalized settings for your workflow.",
      details: "Personalize your Zenith experience with multiple appearance options. Switch between light and dark modes, customize your theme colors, and adjust notification settings to match your workflow. Make Zenith truly yours."
    },
    {
      icon: Download,
      title: "Offline First",
      description: "Works perfectly without internet. Sync when you're connected.",
      details: "Zenith is designed to work seamlessly offline. All your tasks and data are stored locally on your device, so you can manage your tasks anywhere—on a plane, in a tunnel, or anywhere without internet. When you reconnect, your data syncs automatically."
    },
    {
      icon: Lock,
      title: "Privacy & Security",
      description: "Your data is yours. No tracking, no analytics, complete privacy.",
      details: "We respect your privacy completely. Zenith stores all your data locally on your device. No data is sent to external servers, no tracking, no analytics. Your tasks and personal information remain entirely under your control."
    },
    {
      icon: Smartphone,
      title: "Beautiful UI",
      description: "Minimalist design with glassmorphic effects and smooth animations.",
      details: "Every pixel is carefully crafted. The interface combines bold typography with glassmorphic elements, creating a premium, modern aesthetic. Smooth animations and transitions make every interaction feel natural and delightful."
    },
    {
      icon: Zap,
      title: "Pure Flow",
      description: "Designed for deep work and uninterrupted productivity.",
      details: "Zenith eliminates distractions and focuses on what matters—your tasks. The minimal interface, thoughtful interactions, and offline-first approach create the perfect environment for deep work and achieving your goals."
    },
  ];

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
            <Link href="/about">
              <a className="text-sm font-bold uppercase tracking-wide hover:text-primary transition-colors">About</a>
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
          className="absolute top-20 right-10 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-40"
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
              Powerful Features
              <span className="block text-primary">Built for You</span>
            </h1>
            <p className="text-xl text-gray-600 font-medium max-w-2xl">
              Discover everything Zenith offers to help you achieve pure productivity flow.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container max-w-6xl mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {features.map((feature, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                className="group"
              >
                <div className="bg-white/70 backdrop-blur-md border-2 border-white/30 rounded-2xl p-8 hover:bg-white/90 hover:border-primary/30 transition-all duration-300 shadow-lg hover:shadow-xl h-full">
                  <feature.icon className="w-12 h-12 mb-4 text-primary group-hover:scale-110 transition-transform" />
                  <h3 className="text-2xl font-black mb-3">{feature.title}</h3>
                  <p className="text-gray-600 font-medium mb-4">{feature.description}</p>
                  <p className="text-gray-700 leading-relaxed">{feature.details}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="container max-w-3xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
              Ready to Experience<br />
              <span className="text-primary">Pure Flow?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-12 font-medium">
              Download Zenith today and transform your productivity.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/Zenith.apk" download className="inline-flex">
                <Button size="lg" className="bg-primary hover:bg-orange-600 text-white font-bold uppercase tracking-wide gap-2 w-full sm:w-auto">
                  <Download className="w-5 h-5" />
                  Download APK
                </Button>
              </a>
              <Link href="/about">
                <a className="inline-flex">
                  <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto border-2 border-black font-bold uppercase tracking-wide hover:bg-black hover:text-white transition-all">
                    Learn About Us
                  </Button>
                </a>
              </Link>
            </div>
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
