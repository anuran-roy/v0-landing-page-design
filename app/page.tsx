"use client"

import { useState, useEffect, useRef } from "react"
import {
  ChevronDown,
  Cpu,
  Database,
  ShieldCheck,
  Zap,
  Code,
  Layers,
  ArrowRight,
  Menu,
  X,
  Globe,
  Sparkles,
  Search,
  Network,
  Mic,
  BarChart3,
  Users,
  GraduationCap,
  Briefcase,
  HeartPulse,
  Headphones,
} from "lucide-react"
import Image from "next/image"
import D3Graph from "@/components/d3graph"

const DiscordLogo = ({ className = "" }: { className?: string }) => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    height="22"
    width="22"
    className={`${className} transition-colors`}
  >
    <path
      fill="currentColor"
      d="M20.317 4.3698a19.7913 19.7913 0 0 0 -4.8851 -1.5152 0.0741 0.0741 0 0 0 -0.0785 0.0371c-0.211 0.3753 -0.4447 0.8648 -0.6083 1.2495 -1.8447 -0.2762 -3.68 -0.2762 -5.4868 0 -0.1636 -0.3933 -0.4058 -0.8742 -0.6177 -1.2495a0.077 0.077 0 0 0 -0.0785 -0.037 19.7363 19.7363 0 0 0 -4.8852 1.515 0.0699 0.0699 0 0 0 -0.0321 0.0277C0.5334 9.0458 -0.319 13.5799 0.0992 18.0578a0.0824 0.0824 0 0 0 0.0312 0.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a0.0777 0.0777 0 0 0 0.0842 -0.0276c0.4616 -0.6304 0.8731 -1.2952 1.226 -1.9942a0.076 0.076 0 0 0 -0.0416 -0.1057c-0.6528 -0.2476 -1.2743 -0.5495 -1.8722 -0.8923a0.077 0.077 0 0 1 -0.0076 -0.1277c0.1258 -0.0943 0.2517 -0.1923 0.3718 -0.2914a0.0743 0.0743 0 0 1 0.0776 -0.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a0.0739 0.0739 0 0 1 0.0785 0.0095c0.1202 0.099 0.246 0.1981 0.3728 0.2924a0.077 0.077 0 0 1 -0.0066 0.1276 12.2986 12.2986 0 0 1 -1.873 0.8914 0.0766 0.0766 0 0 0 -0.0407 0.1067c0.3604 0.698 0.7719 1.3628 1.225 1.9932a0.076 0.076 0 0 0 0.0842 0.0286c1.961 -0.6067 3.9495 -1.5219 6.0023 -3.0294a0.077 0.077 0 0 0 0.0313 -0.0552c0.5004 -5.177 -0.8382 -9.6739 -3.5485 -13.6604a0.061 0.061 0 0 0 -0.0312 -0.0286zM8.02 15.3312c-1.1825 0 -2.1569 -1.0857 -2.1569 -2.419 0 -1.3332 0.9555 -2.4189 2.157 -2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332 -0.9555 2.4189 -2.1569 2.4189zm7.9748 0c-1.1825 0 -2.1569 -1.0857 -2.1569 -2.419 0 -1.3332 0.9554 -2.4189 2.1569 -2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332 -0.946 2.4189 -2.1568 2.4189Z"
    />
  </svg>
)

const Logo = () => (
  <div className="flex items-center gap-2.5 group cursor-pointer" onClick={() => (window.location.href = "/")}>
    <div className="relative">
      <div className="absolute -inset-1.5 bg-primary rounded-full blur-md opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
      <Image
        src="/image_74a3b3.png"
        alt="Alchemyst AI Logo"
        width={32}
        height={32}
        className="relative w-8 h-8 object-contain filter drop-shadow-sm transition-transform duration-500 group-hover:scale-110"
      />
    </div>
    <div className="flex flex-col">
      <span className="text-lg font-black tracking-tight text-white leading-none">
        Alchemyst <span className="text-primary">AI</span>
      </span>
      <span className="text-[8px] font-bold tracking-[0.2em] text-gray-500 uppercase mt-0.5">Neural Engine</span>
    </div>
  </div>
)

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("python")
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false)
  const [isUseCasesOpen, setIsUseCasesOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  const dropdownRef = useRef<HTMLDivElement>(null)
  const useCasesRef = useRef<HTMLDivElement>(null)
  const parallaxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      if (parallaxRef.current) {
        const element = parallaxRef.current
        const rect = element.getBoundingClientRect()
        const windowHeight = window.innerHeight

        if (rect.top < windowHeight && rect.bottom > 0) {
          const progress = Math.min(Math.max((windowHeight - rect.top) / windowHeight, 0), 1)
          setScrollProgress(progress)
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSolutionsOpen(false)
      }
      if (useCasesRef.current && !useCasesRef.current.contains(event.target as Node)) {
        setIsUseCasesOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const discordLink = "https://dub.sh/context-community"

  const codeSnippets = {
    python: `import alchemyst

# Initialize the context engine
client = alchemyst.Client(api_key="alc_...")

# Inject operational context
client.context.add(
    data="User is on the Enterprise plan",
    scope="session",
    context_type="operational"
)

# Retrieve grounded context for inference
context = client.context.get(query="Upgrade limits")`,
    typescript: `import { Alchemyst } from '@alchemyst/sdk';

// Add contextual data source
await Alchemyst.context.add({
  source: 'salesforce/opportunities',
  type: 'business_logic',
  data: { stage: 'negotiation', probability: 0.8 }
});

// Get context-aware completion
const response = await Alchemyst.generate({
  prompt: 'Draft follow-up email',
  include_context: true
});`,
  }

  return (
    <div className="min-h-screen bg-[#020202] text-white selection:bg-primary selection:text-black font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? "py-3" : "py-6"}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`flex justify-between items-center px-6 py-3 rounded-full border border-white/10 transition-all duration-500 ${isScrolled ? "glass backdrop-blur-xl shadow-2xl" : "bg-transparent"}`}
          >
            <Logo />

            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => {
                    setIsSolutionsOpen(!isSolutionsOpen)
                    setIsUseCasesOpen(false)
                  }}
                  className="flex items-center gap-1 hover:text-primary transition-colors focus:outline-none"
                >
                  Solutions{" "}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ${isSolutionsOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isSolutionsOpen && (
                  <div className="absolute top-full left-0 mt-4 w-56 p-2 rounded-2xl bg-[#0a0a0a] border border-white/10 shadow-2xl backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-200">
                    <a
                      href="/solutions/voice-agents"
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <Mic size={16} />
                      </div>
                      <span className="text-gray-300 group-hover:text-white">Voice Agents</span>
                    </a>
                  </div>
                )}
              </div>

              <div className="relative" ref={useCasesRef}>
                <button
                  onClick={() => {
                    setIsUseCasesOpen(!isUseCasesOpen)
                    setIsSolutionsOpen(false)
                  }}
                  className="flex items-center gap-1 hover:text-primary transition-colors focus:outline-none"
                >
                  Use Cases{" "}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ${isUseCasesOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isUseCasesOpen && (
                  <div className="absolute top-full left-0 mt-4 w-64 p-2 rounded-2xl bg-[#0a0a0a] border border-white/10 shadow-2xl backdrop-blur-2xl animate-in fade-in slide-in-from-top-2 duration-200 grid grid-cols-1 gap-1">
                    {[
                      { name: "Edtech", icon: <GraduationCap size={16} />, path: "/use-cases/edtech" },
                      { name: "Finance", icon: <Briefcase size={16} />, path: "/use-cases/finance" },
                      { name: "Healthcare", icon: <HeartPulse size={16} />, path: "/use-cases/healthcare" },
                      { name: "Customer Support", icon: <Headphones size={16} />, path: "/use-cases/customer-support" },
                    ].map((item) => (
                      <a
                        key={item.name}
                        href={item.path}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-all">
                          {item.icon}
                        </div>
                        <span className="text-gray-300 group-hover:text-white">{item.name}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a href="/pricing" className="hover:text-primary transition-colors">
                Pricing
              </a>
              <a href="/blog" className="hover:text-primary transition-colors">
                Blog
              </a>
              <a href="/careers" className="hover:text-primary transition-colors">
                Careers
              </a>
            </div>

            <div className="hidden md:flex items-center gap-6">
              <button className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Login</button>
              <button className="bg-white text-black hover:bg-primary hover:text-black px-5 py-2 rounded-full text-sm font-bold transition-all transform active:scale-95 shadow-xl shadow-white/5">
                Sign Up
              </button>
            </div>

            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-44 pb-24 md:pt-56 md:pb-40 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full -z-10 animate-pulse" />
        <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] bg-blue-600/5 blur-[100px] rounded-full -z-10" />

        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex flex-wrap justify-center items-center gap-3 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 glass-light backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-gray-300">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> Backed by{" "}
              <span className="text-white">Antler</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-[#00AA45]/10 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-[#00AA45]">
              <Globe size={12} /> Featured on <span className="font-black text-[#00AA45]">Peerlist</span>
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[1] text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">
            Beyond Memory. <br />
            <span className="italic font-serif text-primary">True Context.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12 leading-relaxed font-light">
            Alchemyst AI is the verifiable <strong>Context Engine</strong>. We give agents the full picture—user intent,
            business data, and operational state—so they act with certainty.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto h-[72px] bg-primary hover:bg-primary/90 text-black px-10 rounded-full text-xl font-black flex items-center justify-center gap-2 transition-all shadow-lg shadow-primary/20 group">
              Start Building <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href={discordLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-[72px] glass-light border border-white/10 hover:bg-white/10 backdrop-blur-lg text-white px-10 rounded-full text-xl font-bold flex items-center justify-center gap-3 transition-all group min-w-[240px]"
            >
              <DiscordLogo className="text-primary group-hover:scale-110 transition-transform" />
              Join Community
            </a>
          </div>

          <div className="mt-24 relative max-w-6xl mx-auto" ref={parallaxRef}>
            <div className="relative overflow-hidden">
              <div className="aspect-[9/16] md:aspect-[21/9] bg-[#050505] flex flex-col items-center justify-center relative group overflow-hidden">
                <div className="absolute inset-0 grid grid-cols-12 grid-rows-6 opacity-20 pointer-events-none">
                  {[...Array(72)].map((_, i) => (
                    <div key={i} className="border-[0.5px] border-white/5"></div>
                  ))}
                </div>

                <div
                  className="absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-500"
                  style={{ opacity: 1 - scrollProgress }}
                >
                  <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-700">
                    <Network size={32} className="text-primary animate-pulse" />
                  </div>
                  <h4 className="text-xs font-mono uppercase tracking-[0.4em] text-primary/80 mb-2">
                    Context Graph V2.5
                  </h4>
                  <div className="h-1 w-32 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-300"
                      style={{ width: `${scrollProgress * 100}%` }}
                    ></div>
                  </div>
                  <div className="mt-4 text-xs text-gray-500 font-mono">
                    {Math.round(scrollProgress * 100)}% Initialized
                  </div>
                </div>

                <div
                  className="absolute inset-0 z-20 transition-opacity duration-500"
                  style={{ opacity: scrollProgress > 0.7 ? scrollProgress : 0 }}
                >
                  <D3Graph opacity={scrollProgress > 0.7 ? scrollProgress : 0} />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none"></div>
                  <div className="absolute bottom-8 left-0 right-0 flex justify-center z-30">
                    <div className="glass-light border border-primary/30 rounded-full px-6 py-3 backdrop-blur-xl">
                      <p className="text-xs font-mono text-primary font-bold tracking-wider">
                        2.4M+ Active Context Nodes
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Retrieval Latency", val: "<12ms" },
            { label: "Active Contexts", val: "2.4M+" },
            { label: "Developer Uptime", val: "99.99%" },
            { label: "Verifiable Tasks", val: "400K+" },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-3xl font-black mb-1 group-hover:text-primary transition-colors">{stat.val}</div>
              <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section className="py-32 bg-[#030303] overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight italic font-serif text-primary">
              The Transformation.
            </h2>
            <p className="text-gray-400 text-lg">Memory is static. Context is dynamic.</p>
          </div>

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-y-1/2 hidden md:block"></div>

            {[
              { icon: <Search />, title: "Ingest", desc: "Absorb operational data, user history, and business logic." },
              {
                icon: <Sparkles />,
                title: "Contextualize",
                desc: "Map relationships and filter tokens for maximum relevance.",
              },
              { icon: <Zap />, title: "Act", desc: "Execute with verifiable intent and full situational awareness." },
            ].map((step, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center max-w-[280px] group">
                <div className="w-20 h-20 rounded-full bg-black border border-white/10 flex items-center justify-center mb-8 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(245,144,37,0.2)] transition-all duration-500">
                  <div className="text-gray-400 group-hover:text-primary transition-colors scale-125">{step.icon}</div>
                </div>
                <h4 className="text-xl font-bold mb-3">{step.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bento Grid */}
      <section id="features" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              {"The Alchemist's"} <span className="text-gray-500 italic font-serif">Toolkit.</span>
            </h2>
            <p className="text-gray-400 text-lg">Architectural primitives for context-aware agents.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 p-10 rounded-[2.5rem] glass-light border border-white/10 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-10 text-primary/5 group-hover:text-primary/10 transition-colors">
                <Database size={180} />
              </div>
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-8 border border-primary/20">
                    <Layers size={24} />
                  </div>
                  <h3 className="text-3xl font-bold mb-4">The Context Engine</h3>
                  <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                    {"Don't"} just store logs. Model relationships, intent, and state. We provide the perfect tokens at
                    runtime to prevent context rot.
                  </p>
                </div>
                <div className="mt-12 flex gap-4">
                  <span className="px-4 py-2 rounded-full glass-light border border-white/10 text-xs font-bold text-gray-300">
                    Semantic Graph
                  </span>
                  <span className="px-4 py-2 rounded-full glass-light border border-white/10 text-xs font-bold text-gray-300">
                    Token Optimization
                  </span>
                </div>
              </div>
            </div>

            <div className="p-10 rounded-[2.5rem] glass-light border border-white/10 backdrop-blur-xl group hover:bg-white/[0.05] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-400 mb-8 border border-blue-500/20">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Verifiable Context</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Trace exactly which piece of context influenced an {"agent's"} decision.
              </p>
            </div>

            <div className="p-10 rounded-[2.5rem] glass-light border border-white/10 backdrop-blur-xl group hover:bg-white/[0.05] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-8 border border-purple-500/20">
                <Cpu size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Neural Engine</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Ultra-low latency inference for high-stakes autonomous actions.
              </p>
            </div>

            <div className="p-10 rounded-[2.5rem] glass-light border border-white/10 backdrop-blur-xl group hover:bg-white/[0.05] transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#00AA45]/10 flex items-center justify-center text-[#00AA45] mb-8 border border-[#00AA45]/20">
                <Globe size={24} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Privacy & Scope</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                User-level, Org-level, and Session-level context scoping.
              </p>
            </div>

            <div className="md:col-span-3 p-10 rounded-[2.5rem] glass-light border border-white/5 relative overflow-hidden group">
              <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div className="max-w-md">
                  <h3 className="text-3xl font-bold mb-4 tracking-tight">The Global Context Fabric</h3>
                  <p className="text-gray-500 text-sm italic">
                    {"Unified Intelligence across your entire organization's data landscape."}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: <Mic />,
                    title: "Voice Intelligence",
                    desc: "Real-time contextual grounding for latency-sensitive voice agents.",
                  },
                  {
                    icon: <BarChart3 />,
                    title: "Business Logic",
                    desc: "Inherit org-wide policies and custom business constraints automatically.",
                  },
                  {
                    icon: <Users />,
                    title: "Collaborative Context",
                    desc: "Shared agent state for multi-agent coordination and handoffs.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="p-8 rounded-3xl border border-white/5 glass hover:bg-primary/5 hover:border-primary/20 transition-all group"
                  >
                    <div className="w-10 h-10 rounded-xl glass-light flex items-center justify-center mb-6 text-gray-400 group-hover:text-primary transition-colors">
                      {item.icon}
                    </div>
                    <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 mt-4 rounded-[2.5rem] border border-white/10 bg-[#050505] overflow-hidden group">
              <div className="flex flex-col md:flex-row">
                <div className="p-10 md:w-1/3 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400">
                      <Code size={20} />
                    </div>
                    <span className="font-mono text-xs uppercase tracking-widest text-gray-400">Developer Tools</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Access a suite of developer tools to streamline your integration process.
                  </p>
                </div>
                {/* Additional content can be added here */}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
