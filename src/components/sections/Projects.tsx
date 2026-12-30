import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scramble } from "../../utils/scramble";

gsap.registerPlugin(ScrollTrigger);

const GROUPS = [
  {
    label: "AI SYSTEMS",
    projects: [
      {
        index: "001",
        title: "AI AGENT MEMORY",
        category: "AI · Infrastructure",
        year: "2026",
        tag: "AI",
        desc: "A persistent, file-based memory system for autonomous AI coding agents — durable facts, project context, and audit trails that survive across sessions, with an index the agent loads on startup. The recall and orchestration layer that makes agents reliable instead of forgetful.",
        stack: ["Claude Code", "AI Agents", "Persistent Memory", "Audit Trails"],
        github: "https://github.com/emilbob/Emil-Dev-Vault",
      },
      {
        index: "002",
        title: "AUTOMATION GRAPH",
        category: "Obsidian Plugin · DevOps",
        year: "2026",
        tag: "OBSIDIAN",
        desc: "An Obsidian plugin that draws a repository's CI/CD automation as a directed graph — parsed fresh from the workflow files themselves on every open, so it can never drift from reality the way a hand-drawn diagram does. Published in Obsidian's community plugin directory with 100+ downloads.",
        stack: ["JavaScript", "Obsidian API", "GitHub Actions", "SVG", "Node.js"],
        github: "https://github.com/emilbob/obsidian-automation-graph",
        live: "https://community.obsidian.md/plugins/automation-graph",
        liveLabel: "Plugin listing",
      },
    ],
  },
  {
    label: "CRYPTOGRAPHY & ZK",
    projects: [
      {
        index: "003",
        title: "ZK-STANDOFF",
        category: "ZK · Game Theory",
        year: "2025",
        tag: "ZK",
        desc: "A three-move standoff (X / Y / Z) where each player commits their move as a zero-knowledge proof — strategies stay hidden until reveal, so no one can peek or cheat and outcomes are provably fair. Repeated-game tournament engine in Rust, born at the Polkadot Blockchain Academy.",
        stack: ["Rust", "ZK Proofs", "Game Theory", "React", "TypeScript"],
        github: "https://github.com/emilbob/Game-theory",
        live: "https://game-theory-tan.vercel.app/",
      },
      {
        index: "004",
        title: "PROOF OF ANCHOR",
        category: "ZK · Hackathon",
        year: "2025",
        tag: "SOLANA",
        desc: "Zero-knowledge proof verification system using Noir ZK circuits and Solana/Anchor for trustless on-chain attestation. Built for the Colosseum × Solana × Cypherpunk hackathon.",
        stack: ["Solana", "Anchor", "Noir", "Rust", "React", "TypeScript"],
        github: "https://github.com/emilbob/proof-of-anchor",
        live: "https://proofanchor.netlify.app/",
      },
      {
        index: "005",
        title: "INFINITE DECK POKER",
        category: "Rust · Cryptography",
        year: "2026",
        tag: "RUST",
        desc: "A dealer you don't have to trust: no player and no server controls the randomness. sr25519 VRFs — the schnorrkel primitive behind Polkadot — in a Rust engine compiled to WebAssembly, so dealing and verification both happen in your tab with no backend at all. Every hand emits a transcript anyone can re-verify. In the demo you tamper with a transcript and watch the verifier name the stage that rejected it, then play Catch the Cheat: ten rounds, some corrupted, and you learn which forgeries a human fundamentally cannot spot by eye.",
        stack: ["Rust", "schnorrkel", "VRF", "WebAssembly", "React", "TypeScript"],
        github: "https://github.com/emilbob/Infinite-deck-poker-using-VRFs",
        live: "https://infinite-deck-poker.onrender.com",
      },
    ],
  },
  {
    label: "BLOCKCHAIN",
    projects: [
      {
        index: "006",
        title: "HELD",
        category: "Solidity · Payments",
        year: "2026",
        tag: "TEMPO",
        desc: "Buyer protection for stablecoin payments on Tempo. The buyer pays with a plain transfer from their own wallet; the chain holds the money until delivery, and a per-merchant arbiter contract can only release it to the merchant or refund the buyer — nobody, including Held, can send it anywhere else. Every order gets its own virtual address, so payments match orders at zero cost. Built for the Colosseum Crypto World's Fair, Tempo track.",
        stack: ["Solidity", "Foundry", "Tempo", "TypeScript", "React", "viem"],
        github: "https://github.com/emilbob/held",
        live: "https://getheld.xyz",
      },
      {
        index: "007",
        title: "SUBSTRATE NODE PROBE",
        category: "Rust · Substrate",
        year: "2026",
        tag: "SUBSTRATE",
        desc: "Connects to a Substrate node over WebSocket and proves which chain it is actually serving by checking the genesis hash before it trusts anything else — then reports identity, peer count, sync state and block height as structured JSON. Failures carry a stable taxonomy, so a monitor can tell “I cannot reach the node” from “the node is up and unhealthy” without parsing prose.",
        stack: ["Rust", "Substrate", "Polkadot", "JSON-RPC", "WebSocket", "Docker"],
        github: "https://github.com/emilbob/substrate-node-probe",
        live: "https://emilbob.github.io/substrate-node-probe/",
      },
      {
        index: "008",
        title: "SOLANA DATA AGGREGATOR",
        category: "Rust · Blockchain",
        year: "2025",
        tag: "RUST",
        desc: "Real-time Solana transaction aggregator with in-memory storage, file persistence across restarts, and a RESTful API. Query transactions by public key and date with pagination.",
        stack: ["Rust", "Solana", "REST API", "WebSocket"],
        github: "https://github.com/emilbob/solana-data-aggregator",
        live: "https://solana-data-aggregator.onrender.com",
      },
      {
        index: "009",
        title: "CROWDFUNDING ICP",
        category: "Smart Contract · ICP",
        year: "2024",
        tag: "ICP",
        desc: "Kickstarter-like decentralised crowdfunding on the Internet Computer. Campaigns have owners, goal amounts, and deadlines — contributors fund campaigns and owners withdraw once the goal is reached.",
        stack: ["TypeScript", "ICP", "Azle", "DFX"],
        github: "https://github.com/emilbob/Crowdfunding-ICP",
        live: "https://crowdfunding-icp-beryl.vercel.app/",
      },
      {
        index: "010",
        title: "PICASO TOKEN",
        category: "Solidity · DeFi",
        year: "2026",
        tag: "SOLIDITY",
        desc: "An ERC-721 position backed by an ERC-20 deposit — mint an NFT that records what you deposited, burn it to redeem through Bancor at your own slippage floor. Live on Sepolia with a Next.js dapp: mint yourself demo collateral and run the full deposit → mint → redeem cycle. 24 hermetic tests, 100% line coverage, all contracts verified on Etherscan and Blockscout.",
        stack: ["Solidity", "Hardhat", "Bancor", "ERC-721", "Next.js", "wagmi", "viem"],
        github: "https://github.com/emilbob/Picaso-Token",
        live: "https://picaso-token.vercel.app",
      },
    ],
  },
  {
    label: "CREATIVE WEB",
    projects: [
      {
        index: "011",
        title: "OBSCURA",
        category: "WebGL · Experience",
        year: "2026",
        tag: "WEBGL",
        desc: "A cinematic, instrument-grade scroll experience — “Mapping the Unknown.” Void-black space with a single luminous accent, slow GSAP-driven chapters over a live Three.js scene with postprocessing bloom, smooth-scrolled with Lenis, telemetry chrome and a custom cursor throughout.",
        stack: ["React Three Fiber", "Three.js", "GSAP", "Lenis", "Postprocessing", "TypeScript"],
        github: "https://github.com/emilbob/Obscura",
        live: "https://obscura-emilbobs-projects.vercel.app",
      },
      {
        index: "012",
        title: "ABYSS",
        category: "WebGL · Experience",
        year: "2026",
        tag: "WEBGL",
        desc: "“Descent” — an immersive dark WebGL journey rendered with React Three Fiber and postprocessing, scored by slow GSAP motion and Lenis smooth-scroll. A premium cinematic experience built to be felt, not just read.",
        stack: ["React Three Fiber", "Three.js", "GSAP", "Lenis", "Postprocessing", "TypeScript"],
        github: "https://github.com/emilbob/Abyss",
        live: "https://abyss-omega-five.vercel.app",
      },
      {
        index: "013",
        title: "HUMAN IN THE LOOP",
        category: "Motion · Film",
        year: "2026",
        tag: "WEBGL",
        desc: "A storybook portfolio of films, motion design and creative coding. Each section is its own paper world, from a kraft pin-board of films to a night sky, joined by procedural torn edges and hand-drawn SVG doodles. A WebGL reel melts one film into the next, posters expand into the player, and the Lab runs a live Three.js piece.",
        stack: ["React", "Three.js", "GLSL", "GSAP", "Lenis", "TypeScript"],
        live: "https://www.humanindaloop.dev/",
      },
    ],
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const activeIdx = useRef<number | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const numEl = numRef.current;
    if (numEl) {
      const io = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          io.disconnect();
          gsap.to(numEl, { opacity: 0.35, duration: 0.6, ease: "expo.out" });
          scramble(numEl, "003", { duration: 500 });
        },
        { threshold: 0.5 },
      );
      io.observe(numEl);
    }

    gsap.fromTo(
      listRef.current?.querySelectorAll(".project-row") ?? [],
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: listRef.current, start: "top 80%" },
      },
    );

    panelRefs.current.forEach((panel, i) => {
      if (!panel) return;
      const row = listRef.current?.querySelectorAll(".project-row")[
        i
      ] as HTMLElement | null;
      if (!row) return;
      const wrapper = row.parentElement as HTMLElement | null;
      if (!wrapper) return;

      wrapper.addEventListener("mouseenter", () => {
        if (activeIdx.current !== null && activeIdx.current !== i) {
          gsap.to(panelRefs.current[activeIdx.current], {
            height: 0,
            duration: 0.4,
            ease: "expo.inOut",
          });
        }
        activeIdx.current = i;
        gsap.to(panel, { height: "auto", duration: 0.55, ease: "expo.out" });
        gsap.to(row.querySelector(".row-arrow"), {
          x: 6,
          duration: 0.3,
          ease: "expo.out",
        });
        gsap.to(row.querySelector(".row-title"), {
          color: "#ffffff",
          duration: 0.3,
        });
        gsap.to(row.querySelector(".row-index"), {
          color: "#ffffff",
          duration: 0.3,
        });
      });
      wrapper.addEventListener("mouseleave", () => {
        gsap.to(panel, { height: 0, duration: 0.45, ease: "expo.inOut" });
        gsap.to(row.querySelector(".row-arrow"), {
          x: 0,
          duration: 0.4,
          ease: "expo.out",
        });
        gsap.to(row.querySelector(".row-title"), {
          color: "#f5f5f5",
          duration: 0.3,
        });
        gsap.to(row.querySelector(".row-index"), {
          color: "#b0b0b0",
          duration: 0.3,
        });
        activeIdx.current = null;
      });
    });
  }, []);

  // Running index across groups so panelRefs stay aligned with DOM order.
  let panelIndex = 0;

  return (
    <section
      ref={sectionRef}
      id="work"
      className="bg-void border-t border-smoke px-gutter py-section"
    >
      <div className="max-w-[1600px] mx-auto">
        {/* Header */}
        <span
          ref={numRef}
          className="font-mono text-5xl text-mist/70 tabular-nums leading-none select-none block mb-6"
          style={{ opacity: 0 }}
        >
          ---
        </span>

        <div className="mb-16">
          <p className="font-mono text-xl md:text-3xl text-electric mb-3 md:tracking-[0.35em]">
            &gt; selected_work.rs
          </p>
        </div>

        {/* Project list — grouped by discipline */}
        <div ref={listRef} className="flex flex-col gap-14">
          {GROUPS.map((grp) => (
            <div key={grp.label}>
              {/* Group header */}
              <div className="flex items-baseline justify-between border-b border-smoke pb-3 mb-1">
                <span className="font-mono text-xl md:text-2xl text-electric tracking-[0.25em]">
                  {grp.label}
                </span>
                <span className="font-mono text-2xs text-mist tabular-nums">
                  [{String(grp.projects.length).padStart(2, "0")}]
                </span>
              </div>

              <div className="divide-y divide-smoke">
                {grp.projects.map((p) => {
                  const i = panelIndex++;
                  return (
                    <div key={p.index}>
                      {/* Row */}
                      <div
                        className="project-row group flex items-center justify-between py-7 cursor-default"
                        style={{ opacity: 0 }}
                      >
                        <div className="flex items-center gap-8">
                          <span className="row-index font-mono text-2xs text-mist w-10 tabular-nums">
                            {p.index}
                          </span>
                          <span className="row-title font-mono text-3xl md:text-5xl text-ivory tracking-tighter">
                            {p.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 md:gap-6">
                          <span className="hidden md:block font-mono text-2xs text-mist">
                            {p.category}
                          </span>
                          <span className="hidden md:block font-mono text-2xs text-mist">{p.year}</span>
                          <span className="hidden sm:block font-mono text-2xs border border-smoke px-2 py-0.5 text-mist group-hover:border-ivory group-hover:text-ivory transition-all duration-300">
                            {p.tag}
                          </span>
                          <span className="row-arrow font-mono text-xl text-mist group-hover:text-ivory transition-colors duration-300">
                            →
                          </span>
                        </div>
                      </div>

                      {/* Expandable info panel */}
                      <div
                        ref={(el) => {
                          panelRefs.current[i] = el;
                        }}
                        className="overflow-hidden w-full"
                        style={{ height: 0 }}
                      >
                        <div className="bg-ash border-t border-smoke px-16 py-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                            <p className="font-mono text-2xs text-mist mb-3 tracking-[0.3em]">
                              $ cat README.md
                            </p>
                            <p className="font-sans text-xl text-ivory leading-relaxed">
                              {p.desc}
                            </p>
                          </div>
                          <div className="flex flex-col gap-6">
                            <div>
                              <p className="font-mono text-2xs text-mist mb-3 tracking-[0.3em]">
                                $ ls stack/
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {p.stack.map((s) => (
                                  <span
                                    key={s}
                                    className="font-mono text-2xs text-mist border border-smoke px-3 py-1.5"
                                  >
                                    {s}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div className="flex items-center gap-4">
                              {"github" in p && (
                                <a
                                  href={(p as { github: string }).github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-mono text-2xs text-mist border border-smoke px-4 py-2 hover:border-ivory hover:text-ivory transition-all duration-200"
                                >
                                  GitHub ↗
                                </a>
                              )}
                              {"live" in p && (
                                <a
                                  href={(p as { live: string }).live}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-mono text-2xs text-ivory border border-ivory px-4 py-2 hover:bg-ivory hover:text-void transition-all duration-200"
                                >
                                  {(p as { liveLabel?: string }).liveLabel ?? "Live demo"} ↗
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
