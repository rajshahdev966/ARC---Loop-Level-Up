import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import { useNavigate } from "react-router";
import { useSelector } from "react-redux";
import {
  RiFlashlightFill,
  RiCheckLine,
  RiCloseLine,
  RiArrowRightLine,
  RiBookOpenLine,
  RiRefreshLine,
  RiPlayCircleLine,
  RiVolumeMuteLine,
  RiVolumeUpLine,
  RiRestartLine,
} from "@remixicon/react";
import Navbar from "../../../../shared/ui/components/Navbar";
import Footer from "../../../../shared/ui/components/Footer";
import TricolourDisplayButtons from "../../../../shared/ui/components/TricolourDisplayButtons";

const LearnPreviewSection = lazy(
  () => import("../components/LearnPreviewSection"),
);

const LandingPage = () => {
  const navigate = useNavigate();
  const { handle, archetype } = useSelector((state) => state.auth || {});

  // Hero Approach Studio state (synced with live Vision Board ProblemCard preview)
  const [heroEra, setHeroEra] = useState("mid-arc");
  // Scrapbook 3D Sticky Note state
  const [stickyFlipped, setStickyFlipped] = useState(false);
  // Lazy mount Learn section only when scrolled near viewport
  const [loadLearnPreview, setLoadLearnPreview] = useState(false);
  const learnAnchorRef = useRef(null);
  // Track if optional 9:16 walkthrough video file is present in /public
  const [videoMissing, setVideoMissing] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef(null);
  const videoBoxRef = useRef(null);

  useEffect(() => {
    const box = videoBoxRef.current;
    if (!box || videoMissing) return;
    if (typeof IntersectionObserver === "undefined") return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const video = videoRef.current;
        if (!video) return;
        const visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !prefersReduced) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(box);
    return () => observer.disconnect();
  }, [videoMissing]);

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      video.play().catch(() => {});
    }
  };

  const handleReplayVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  useEffect(() => {
    const el = learnAnchorRef.current;
    if (!el || loadLearnPreview) return;

    if (typeof IntersectionObserver === "undefined") {
      setLoadLearnPreview(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoadLearnPreview(true);
          observer.disconnect();
        }
      },
      { rootMargin: "250px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [loadLearnPreview]);

  const handleStartArc = (destination = "/main") => {
    if (handle && archetype) {
      navigate(destination);
    } else {
      navigate("/login");
    }
  };

  const eraData = {
    "villain-era": {
      tabLabel: "Approach 01 · Villain",
      approachTitle: "Brute Force Left/Right Scan",
      statusBadge: "VILLAIN",
      statusClass: "bg-[#111116] text-white",
      quoteBorder: "border-[#ff007f] bg-[#ffd9e1]/40",
      quote:
        "Scanning left and right max for every bar works on tiny tests, then dies with TLE on large inputs.",
      note: "O(N²) time · O(1) space — kept here so I remember why nested scans fail.",
      lines: [
        "def trap(height: list[int]) -> int:",
        "    ans = 0",
        "    for i in range(len(height)):",
        "        left_max = max(height[:i + 1])",
        "        right_max = max(height[i:])",
        "        ans += min(left_max, right_max) - height[i]",
        "    return ans",
      ],
    },
    "mid-arc": {
      tabLabel: "Approach 02 · Mid-Arc",
      approachTitle: "Two Pointers (Shrink Smaller Wall)",
      statusBadge: "MID",
      statusClass: "bg-[#FFE500] text-[#111116]",
      quoteBorder: "border-[#00daf3] bg-[#c3f5ff]/45",
      quote:
        "Whichever wall is shorter bottlenecks the water at that index—so move that pointer inward.",
      note: "O(N) time · O(1) space — invariant clicked after stepping through Learn.",
      lines: [
        "def trap(height: list[int]) -> int:",
        "    l, r = 0, len(height) - 1",
        "    l_max = r_max = water = 0",
        "    while l < r:",
        "        if height[l] < height[r]:",
        "            l_max = max(l_max, height[l])",
        "            water += l_max - height[l]; l += 1",
        "        else:",
        "            r_max = max(r_max, height[r])",
        "            water += r_max - height[r]; r -= 1",
        "    return water",
      ],
    },
    "final-form": {
      tabLabel: "Approach 03 · Final",
      approachTitle: "Monotonic Decreasing Stack",
      statusBadge: "FINAL",
      statusClass: "bg-[#D4FF00] text-[#111116]",
      quoteBorder: "border-[#506600] bg-[#D4FF00]/25",
      quote:
        "Pop valleys the moment a taller right wall shows up and add bounded water horizontally.",
      note: "O(N) time · O(N) space — clean follow-up variant for live interviews.",
      lines: [
        "def trap(height: list[int]) -> int:",
        "    stack, water = [], 0",
        "    for i, h in enumerate(height):",
        "        while stack and h > height[stack[-1]]:",
        "            valley = stack.pop()",
        "            if not stack: break",
        "            w = i - stack[-1] - 1",
        "            bounded = min(h, height[stack[-1]]) - height[valley]",
        "            water += w * bounded",
        "        stack.append(i)",
        "    return water",
      ],
    },
  };

  const activeEra = eraData[heroEra];

  return (
    <div className="min-h-screen overflow-x-hidden bg-canvas-bg desk-grid text-on-surface flex flex-col selection:bg-[#D4FF00] selection:text-[#111116]">
      {/* 1. PERSISTENT UNIVERSAL NAVBAR */}
      <Navbar />

      <main className="w-full flex-grow pt-24 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-gutter lg:px-gutter-desktop max-w-7xl mx-auto flex flex-col items-center">
        {/* ========================================================================= */}
        {/* 2. HERO SECTION                                                           */}
        {/* ========================================================================= */}
        <section className="w-full pt-2 sm:pt-8 pb-12 sm:pb-20 flex flex-col items-center text-center">
          <h1 className="font-display font-black text-[28px] sm:text-5xl lg:text-6xl tracking-tight leading-[1.14] sm:leading-[1.02] text-on-surface uppercase max-w-5xl">
            YOUR CODE HAS{" "}
            <span className="relative inline-block px-2.5 sm:px-4 py-0.5 bg-[#ff007f] text-white border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] sm:shadow-[4px_4px_0px_var(--color-on-surface)] -rotate-1 sm:-rotate-2">
              TRUST ISSUES.
            </span>
            <br className="hidden sm:block" /> WE TURN THEM INTO YOUR{" "}
            <span className="relative inline-block px-3 sm:px-5 py-0.5 bg-[#D4FF00] text-[#111116] border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] sm:shadow-[5px_5px_0px_var(--color-on-surface)] rotate-1 mt-1.5 sm:mt-1">
              ARC.
            </span>
          </h1>

          <p className="mt-5 sm:mt-7 font-body text-[15px] sm:text-xl text-on-surface-variant max-w-2xl font-medium leading-relaxed">
            LeetCode only tells you that you got TLE.{" "}
            <span className="text-on-surface font-bold underline decoration-[#D4FF00] decoration-4">
              Arc
            </span>{" "}
            tells you why, then makes sure it never happens twice. Watch
            algorithms move, log every attempt, and pin every red flag to sticky
            wall.
          </p>

          {/* Dual Action CTAs */}
          <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full max-w-lg">
            <button
              type="button"
              onClick={() => handleStartArc("/main")}
              className="btn-brutal w-full sm:flex-1 py-3.5 px-5 sm:px-6 bg-[#D4FF00] text-[#111116] border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] hover:bg-[#bce600] font-display font-black text-sm sm:text-base uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer"
            >
              <RiFlashlightFill className="w-4 h-5" />
              <span>Start Free</span>
            </button>

            <button
              type="button"
              onClick={() => navigate("/main/learn")}
              className="btn-brutal w-full sm:flex-1 py-3.5 px-5 sm:px-6 bg-surface-container-lowest text-on-surface border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] hover:bg-surface-container-high font-display font-bold text-sm sm:text-base uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer"
            >
              <RiBookOpenLine className="w-5 h-5" />
              <span>Explore Learn</span>
            </button>
          </div>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-5 gap-y-2 font-mono text-xs text-on-surface-variant font-bold">
            <span>✓ Free Forever</span>
            <span>✓ No Card Needed</span>
            <span>✓ 86+ Visual Lessons</span>
          </div>

          {/* ========================================================================= */}
          {/* 3. HERO WORKBENCH (ACCURATE VISION BOARD CARD + APPROACH STUDIO)          */}
          {/* ========================================================================= */}
          <div className="w-full mt-10 sm:mt-14 relative max-w-5xl">
            <div className="w-full bg-surface-container-lowest border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[6px_6px_0px_var(--color-on-surface)] p-2.5 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
                {/* Left (7 cols): Accurate ArcModal Multi-Approach Code Studio */}
                <div className="lg:col-span-7 flex flex-col bg-[#0f0f13] border-2 border-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] sm:shadow-[4px_4px_0px_var(--color-on-surface)] text-left overflow-hidden">
                  {/* Studio Top Bar */}
                  <div className="bg-[#18181f] border-b-2 border-on-surface px-3 sm:px-3.5 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 sm:gap-3">
                      <TricolourDisplayButtons />
                      <span className="font-mono text-xs font-bold text-zinc-300">
                        ARC STUDIO · PYTHON
                      </span>
                    </div>
                    <span className="px-2 py-0.5 bg-[#25252e] border border-zinc-700 font-mono text-xs font-bold text-[#D4FF00] truncate max-w-full">
                      {activeEra.approachTitle}
                    </span>
                  </div>

                  {/* Approach Selector Tabs */}
                  <div className="bg-[#14141a] border-b border-zinc-800 px-2.5 sm:px-3 py-2 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar">
                    {[
                      { id: "villain-era", label: "Villain Era 💀" },
                      { id: "mid-arc", label: "Mid-Arc ⚡" },
                      { id: "final-form", label: "Final Form 💎" },
                    ].map((tab) => {
                      const active = heroEra === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setHeroEra(tab.id)}
                          className={`px-2.5 sm:px-3 py-1.5 font-mono text-xs font-bold uppercase transition-colors shrink-0 cursor-pointer border ${
                            active
                              ? "bg-[#D4FF00] text-[#111116] border-[#111116]"
                              : "bg-[#1f1f28] text-zinc-300 border-zinc-700 hover:text-white"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Line-Numbered Code Pane */}
                  <div
                    key={heroEra}
                    className="animate-brutal-enter p-3 sm:p-5 font-mono text-[11px] sm:text-sm text-zinc-100 overflow-x-auto min-h-[210px] sm:min-h-[250px] flex-1 leading-relaxed"
                  >
                    <table className="w-full border-collapse">
                      <tbody>
                        {activeEra.lines.map((line, idx) => (
                          <tr key={idx}>
                            <td className="select-none pr-2.5 sm:pr-4 text-right text-zinc-500 w-5 sm:w-7 align-top">
                              {idx + 1}
                            </td>
                            <td className="whitespace-pre text-zinc-100">
                              {line}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Studio Footer: Honest Approach Note */}
                  <div className="bg-[#18181f] border-t-2 border-on-surface px-3 sm:px-4 py-2.5 sm:py-3 font-mono text-xs text-zinc-300 leading-relaxed">
                    {activeEra.note}
                  </div>
                </div>

                {/* Right (5 cols): Accurate Vision Board ProblemCard Preview */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-3 sm:gap-4 text-left mt-2 lg:mt-0">
                  <article className="relative bg-surface-container-lowest border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[5px_5px_0px_var(--color-on-surface)] p-4 sm:p-5 pt-6 sm:pt-7 flex-1 flex flex-col justify-between">
                    {/* Washi Tape */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 sm:w-36 h-6 bg-[#FFE500]/90 text-[#111116] border border-on-surface/40 shadow-sm flex items-center justify-center -rotate-1 pointer-events-none">
                      <span className="font-mono text-xs font-extrabold uppercase tracking-wider">
                        MONO STACK
                      </span>
                    </div>

                    <div>
                      <div className="flex items-start justify-between gap-3 pt-1">
                        <div>
                          <span className="font-mono text-xs font-bold text-on-surface-variant block">
                            LC #42
                          </span>
                          <h3 className="font-display font-bold text-lg sm:text-2xl text-on-surface leading-snug">
                            Trapping Rain Water
                          </h3>
                        </div>

                        <span
                          className={`shrink-0 px-2.5 py-1 border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] font-mono text-xs font-extrabold uppercase ${activeEra.statusClass}`}
                        >
                          {activeEra.statusBadge}
                        </span>
                      </div>

                      <div
                        className={`border-l-4 p-3 my-3.5 sm:my-4 text-on-surface ${activeEra.quoteBorder}`}
                      >
                        <p className="font-body text-sm italic font-medium leading-relaxed">
                          &ldquo;{activeEra.quote}&rdquo;
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                      {["Two Pointers", "Monotonic Stack", "Arrays"].map(
                        (tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 bg-surface-container border border-on-surface font-mono text-xs font-semibold text-on-surface"
                          >
                            {tag}
                          </span>
                        ),
                      )}
                    </div>
                  </article>

                  <button
                    type="button"
                    onClick={() => navigate("/main")}
                    className="btn-brutal w-full py-3 px-4 bg-surface-container border-2 border-on-surface text-on-surface shadow-[3px_3px_0px_var(--color-on-surface)] hover:bg-surface-container-high font-mono text-xs font-bold uppercase flex items-center justify-between cursor-pointer"
                  >
                    <span>Open Vision Board</span>
                    <RiArrowRightLine className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. PROBLEM SECTION: WHY MOST CS STUDENTS FAIL THE TECH SCREEN             */}
        {/* ========================================================================= */}
        <section className="w-full py-10 sm:py-16 border-t-2 border-on-surface/15 flex flex-col items-center">
          <h2 className="font-display font-black text-2xl sm:text-4xl text-center uppercase tracking-tight max-w-4xl mx-auto leading-tight">
            WHY MOST CS STUDENTS BOMB THE TECH SCREEN{" "}
            <span className="text-[#ff007f]">(NO OFFENSE, SAME)</span>
          </h2>

          <p className="mt-3 sm:mt-4 font-body text-[15px] sm:text-lg text-on-surface-variant text-center max-w-2xl leading-relaxed">
            Grinding 400 random problems isn't a relationship, it's a
            situationship. You forget the trick in four days. Interviewers want
            to see that you understand the pattern, not that you copy-paste
            fast.
          </p>

          <div className="mt-10 w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="card-brutal bg-surface-container-lowest border-2 border-on-surface p-6 shadow-[5px_5px_0px_var(--color-on-surface)] flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 bg-red-500 text-white flex items-center justify-center font-black border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] mb-4">
                  <RiCloseLine className="w-5 h-5" />
                </div>
                <h3 className="font-display font-black text-xl text-on-surface uppercase">
                  The Green-Check Spammer
                </h3>
                <p className="font-body text-sm text-on-surface-variant mt-2">
                  Collects streaks, remembers nothing. A situationship with 400
                  problems
                </p>
                <ul className="mt-4 space-y-2.5 font-body text-sm text-on-surface-variant border-t border-on-surface/10 pt-4">
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span>
                      Freezes when the interviewer asks &ldquo;what if the array
                      isn&apos;t sorted?&rdquo;
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span>Never documents why the naive solution failed.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✗</span>
                    <span>Confuses submission count with real intuition.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 bg-red-100 text-red-900 border border-red-400 px-3 py-2 font-mono text-xs font-bold uppercase text-center">
                Ghosted after the OA
              </div>
            </div>

            <div className="card-brutal bg-surface-container-lowest border-2 border-on-surface p-5 sm:p-6 shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[5px_5px_0px_var(--color-on-surface)] flex flex-col justify-between">
              <div>
                <div className="w-9 h-9 bg-amber-400 text-[#111116] flex items-center justify-center font-black border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] mb-4">
                  !
                </div>
                <h3 className="font-display font-black text-xl text-on-surface uppercase">
                  The 2x-Speed Video Watcher
                </h3>
                <p className="font-body text-sm text-on-surface-variant mt-2">
                  Watches walkthroughs like Netflix. Everything makes total
                  sense—until the blank editor stares back.
                </p>
                <ul className="mt-4 space-y-2.5 font-body text-sm text-on-surface-variant border-t border-on-surface/10 pt-4">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">!</span>
                    <span>
                      Passive nodding feels like learning, until it
                      doesn&apos;t.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">!</span>
                    <span>
                      Blank-screen panic on the first 5 lines of code.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">!</span>
                    <span>Can&apos;t explain Big-O trade-offs out loud.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 bg-amber-100 text-amber-900 border border-amber-400 px-3 py-2 font-mono text-xs font-bold uppercase text-center">
                STUCK WITH TUTORIALS FOREVER
              </div>
            </div>

            <div className="card-brutal bg-surface-container-lowest border-2 border-on-surface p-5 sm:p-6 shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[6px_6px_0px_var(--color-on-surface)] flex flex-col justify-between md:-translate-y-1.5">
              <div>
                <div className="w-9 h-9 bg-[#D4FF00] text-[#111116] flex items-center justify-center font-black border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] mb-4">
                  <RiCheckLine className="w-5 h-5" />
                </div>
                <h3 className="font-display font-black text-xl text-on-surface uppercase">
                  The Arc Builder
                </h3>
                <p className="font-body text-sm text-on-surface-variant mt-2">
                  Watches the algorithm move, logs every attempt, remembers why.
                  Green flag
                </p>
                <ul className="mt-4 space-y-2.5 font-body text-sm text-on-surface font-medium border-t border-on-surface/10 pt-4">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-black">✓</span>
                    <span>
                      Sees pointers, stacks, and trees move before coding.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-black">✓</span>
                    <span>
                      Explains brute force vs. optimal clearly out loud.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-500 font-black">✓</span>
                    <span>
                      Keeps every edge-case trap pinned on a 3D Sticky Wall.
                    </span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 bg-[#D4FF00] text-[#111116] border-2 border-on-surface px-3 py-2 font-mono text-xs font-black uppercase text-center shadow-[2px_2px_0px_var(--color-on-surface)]">
                Actually ready for follow-ups
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 5. HOW ARC WORKS (4-STAGE LOOP + 9:16 WALKTHROUGH + SCRAPBOOK)            */}
        {/* ========================================================================= */}
        <section className="w-full py-10 sm:py-16 border-t-2 border-on-surface/15 flex flex-col items-center">
          <h2 className="font-display font-black text-2xl sm:text-4xl text-center uppercase tracking-tight max-w-4xl leading-tight">
            HOW ARC TURNS CHAOS INTO{" "}
            <span className="bg-[#111116] text-[#D4FF00] px-2.5 py-0.5 inline-block mt-1 sm:mt-0">
              MUSCLE MEMORY
            </span>
          </h2>

          <p className="mt-3 sm:mt-4 font-body text-[15px] sm:text-lg text-on-surface-variant text-center max-w-2xl leading-relaxed">
            Most people learn, code, and forget in three disconnected tabs. ARC
            wires <strong>Learn</strong>, <strong>Vision Board</strong>, and{" "}
            <strong>3D Sticky Wall</strong> into one loop so every mistake
            becomes pattern recall.
          </p>

          {/* Integrated 2-Column Loop + 9:16 Motion Walkthrough */}
          <div className="mt-8 sm:mt-10 w-full bg-surface-container-lowest border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[6px_6px_0px_var(--color-on-surface)] p-4 sm:p-8 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
              {/* Left (7 cols): 4-Stage Problem-Solving Loop */}
              <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-on-surface/15">
                  <div>
                    <h3 className="font-display font-black text-xl sm:text-2xl text-on-surface uppercase">
                      LEARN IT. LOG IT. LOCK IN.
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant mt-1">
                      Watch the 60-second walkthrough or follow how all three
                      tools work together.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate("/main")}
                    className="btn-brutal px-4 py-2 bg-[#D4FF00] text-[#111116] border-2 border-on-surface font-mono text-xs font-black uppercase shadow-[3px_3px_0px_var(--color-on-surface)] hover:bg-[#b8e600] cursor-pointer shrink-0"
                  >
                    Open Vision Board &gt;
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-surface-container border border-on-surface/20">
                    <h4 className="font-display font-bold text-base text-on-surface uppercase">
                      1. WATCH IT MOVE
                    </h4>
                    <p className="font-body text-sm text-on-surface-variant mt-1.5">
                      Step through animated pointers, heaps and trees before you
                      code, so the invariant actually clicks.
                    </p>
                  </div>

                  <div className="p-4 bg-surface-container border border-on-surface/20">
                    <h4 className="font-display font-bold text-base text-on-surface uppercase">
                      2. OWN YOUR VILLAIN ERA 💀
                    </h4>
                    <p className="font-body text-sm text-on-surface-variant mt-1.5">
                      Drop your ugly O(n²) brute force on the Vision Board and
                      log why it got TLE&apos;d. No pretending it didn&apos;t
                      happen.
                    </p>
                  </div>

                  <div className="p-4 bg-surface-container border border-on-surface/20">
                    <h4 className="font-display font-bold text-base text-on-surface uppercase">
                      3. GLOW UP TO FINAL FORM 💎
                    </h4>
                    <p className="font-body text-sm text-on-surface-variant mt-1.5">
                      Add your Mid-Arc fix and the optimal solution as
                      side-by-side tabs. Same problem, three eras.
                    </p>
                  </div>

                  <div className="p-4 bg-surface-container border border-on-surface/20">
                    <h4 className="font-display font-bold text-base text-on-surface uppercase">
                      4. PIN THE RED FLAG
                    </h4>
                    <p className="font-body text-sm text-on-surface-variant mt-1.5">
                      Stick the edge case that cooked you on a sticky note, fix
                      on the back. Two-minute recall before any interview.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right (5 cols): 9:16 Portrait Autoplay Walkthrough */}
              <div className="lg:col-span-5 flex flex-col items-center">
                <div
                  ref={videoBoxRef}
                  className="relative w-full max-w-[245px] sm:max-w-[270px] aspect-[9/16] bg-[#111116] border-2 border-on-surface shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[6px_6px_0px_var(--color-on-surface)] overflow-hidden"
                >
                  <div className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 bg-[#D4FF00] text-[#111116] border border-[#111116] font-mono text-xs font-black uppercase pointer-events-none">
                    60S WALKTHROUGH
                  </div>

                  {!videoMissing ? (
                    <>
                      <video
                        ref={videoRef}
                        src="/arc-walkthrough.mp4"
                        muted={isMuted}
                        playsInline
                        loop
                        preload="metadata"
                        onError={() => setVideoMissing(true)}
                        className="w-full h-full object-cover"
                      />

                      {/* Floating Mute/Unmute & Replay Controls */}
                      <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleReplayVideo}
                          aria-label="Replay walkthrough video"
                          title="Replay"
                          className="btn-brutal w-9 h-9 grid place-items-center bg-white text-[#111116] border-2 border-[#111116] shadow-[2px_2px_0px_#111116] hover:bg-[#D4FF00] cursor-pointer"
                        >
                          <RiRestartLine className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={handleToggleMute}
                          aria-label={isMuted ? "Unmute video" : "Mute video"}
                          title={isMuted ? "Unmute" : "Mute"}
                          className="btn-brutal px-2.5 h-9 inline-flex items-center gap-1.5 bg-white text-[#111116] border-2 border-[#111116] shadow-[2px_2px_0px_#111116] hover:bg-[#00e5ff] font-mono text-xs font-bold uppercase cursor-pointer"
                        >
                          {isMuted ? (
                            <>
                              <RiVolumeMuteLine className="w-4 h-4" />
                              <span>Unmute</span>
                            </>
                          ) : (
                            <>
                              <RiVolumeUpLine className="w-4 h-4" />
                              <span>Mute</span>
                            </>
                          )}
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center text-zinc-200 gap-4">
                      <RiPlayCircleLine className="w-12 h-12 text-[#D4FF00]" />
                      <div className="space-y-2">
                        <p className="font-display font-bold text-lg text-white uppercase">
                          9:16 Product Reel Ready
                        </p>
                        <p className="font-mono text-xs text-zinc-400 leading-relaxed">
                          Drop your exported video at{" "}
                          <span className="text-[#D4FF00]">
                            public/arc-walkthrough.mp4
                          </span>{" "}
                          to autoplay muted on scroll with Unmute &amp; Replay
                          controls.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* ========================================================================= */}
        {/* 6. LEARN SECTION (LAZY-LOADED INTERACTIVE DSA VISUALIZER)                 */}
        {/* ========================================================================= */}
        <section
          ref={learnAnchorRef}
          className="w-full py-10 sm:py-16 border-t-2 border-on-surface/15 flex flex-col items-center"
        >
          <div className="w-full flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="text-left max-w-2xl">
              <span className="inline-block px-3 py-1 bg-[#00e5ff] text-[#111116] border-2 border-on-surface font-mono text-xs font-black uppercase shadow-[2px_2px_0px_var(--color-on-surface)] mb-2.5 sm:mb-3">
                INTERACTIVE LEARN ENGINE
              </span>
              <h2 className="font-display font-black text-2xl sm:text-4xl uppercase tracking-tight leading-tight">
                Try a real lesson from the Learn studio.
              </h2>
            </div>
            <p className="font-body text-[15px] sm:text-base text-on-surface-variant max-w-md text-left md:text-right">
              No login, no strings attached.
            </p>
          </div>

          {loadLearnPreview ? (
            <Suspense
              fallback={
                <div className="w-full min-h-[380px] bg-surface-container-lowest border-2 border-on-surface shadow-[6px_6px_0px_var(--color-on-surface)] grid place-items-center font-mono text-sm text-on-surface-variant">
                  Loading interactive DSA visualizer…
                </div>
              }
            >
              <LearnPreviewSection />
            </Suspense>
          ) : (
            <div className="w-full min-h-[380px] bg-surface-container-lowest border-2 border-on-surface shadow-[6px_6px_0px_var(--color-on-surface)] grid place-items-center font-mono text-sm text-on-surface-variant">
              Preparing interactive DSA preview…
            </div>
          )}
        </section>

        {/* ========================================================================= */}
        {/* 7. PRICING: BASIC (₹0) VS PREMIUM (₹49 / MONTH)                           */}
        {/* ========================================================================= */}
        <section className="w-full py-10 sm:py-16 border-t-2 border-on-surface/15 flex flex-col items-center">
          <h2 className="font-display font-black text-2xl sm:text-4xl text-center uppercase tracking-tight max-w-4xl leading-tight">
            FREE FOR THE TALKING STAGE.{" "}
            <span className="text-[#ff007f] underline decoration-on-surface">
              ₹49 WHEN YOU&apos;RE READY TO COMMIT.
            </span>
          </h2>

          <p className="mt-3 sm:mt-4 font-body text-[15px] sm:text-lg text-on-surface-variant text-center max-w-2xl leading-relaxed">
            Try everything free. Upgrade the day you hit the cap. ₹49 a month is
            under ₹2 a day.{" "}
            <span className="text-on-surface font-semibold">
              Chai se sasta. Seriously.
            </span>
          </p>

          <div className="mt-8 sm:mt-10 w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 text-left">
            <div className="bg-surface-container-lowest border-2 border-on-surface p-5 sm:p-8 shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[6px_6px_0px_var(--color-on-surface)] flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display font-black text-2xl text-on-surface uppercase">
                    Basic
                  </h3>
                  <span className="bg-[#D4FF00] text-[#111116] px-2.5 py-0.5 font-mono text-xs font-black border border-[#111116]">
                    THE TALKING STAGE
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display font-black text-5xl text-on-surface">
                    ₹0
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant font-bold uppercase">
                    / forever
                  </span>
                </div>

                <p className="font-body text-sm text-on-surface-variant mt-3">
                  See if Arc is your type. Free lessons, plus room for your
                  first 5 arcs.
                </p>

                <ul className="mt-6 space-y-3 font-body text-sm text-on-surface border-t border-on-surface/10 pt-6">
                  <li className="flex items-center gap-2.5">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Access to interactive Learn DSA lessons</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Store up to 5 Vision Board notes</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Store up to 5 Sticky Wall notes</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => handleStartArc("/main")}
                  className="btn-brutal w-full py-3.5 px-6 bg-[#D4FF00] text-[#111116] border-2 border-on-surface font-display font-black text-sm uppercase shadow-[4px_4px_0px_var(--color-on-surface)] hover:bg-[#bce600] cursor-pointer"
                >
                  START FREE
                </button>
              </div>
            </div>

            <div className="bg-surface-container-lowest border-2 border-on-surface p-5 sm:p-8 shadow-[4px_4px_0px_var(--color-on-surface)] sm:shadow-[6px_6px_0px_var(--color-on-surface)] flex flex-col justify-between relative">
              <div className="absolute -top-3.5 right-6 bg-[#ff007f] text-white px-3 py-0.5 font-mono text-xs font-black border-2 border-on-surface shadow-[2px_2px_0px_var(--color-on-surface)] rotate-1">
                LOCKED IN
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display font-black text-2xl text-on-surface uppercase">
                    Premium
                  </h3>
                  <span className="bg-[#00e5ff] text-[#111116] px-2.5 py-0.5 font-mono text-xs font-black border border-[#111116]">
                    PRO
                  </span>
                </div>

                <div className="mt-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display font-black text-5xl text-on-surface">
                      ₹49
                    </span>
                    <span className="font-mono text-xs text-on-surface-variant font-bold uppercase">
                      / month
                    </span>
                  </div>
                  <p className="font-mono text-xs font-bold text-on-surface-variant mt-1">
                    ≈ ₹1.6 a day
                  </p>
                </div>

                <p className="font-body text-sm text-on-surface-variant mt-3">
                  Your whole prep season, no rationing. Never delete an old note
                  to make room for a new one.
                </p>

                <ul className="mt-6 space-y-3 font-body text-sm text-on-surface border-t border-on-surface/10 pt-6">
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>
                      Unlimited Vision Board notes and approaches: log the
                      failures, not just the wins
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>Unlimited Sticky Wall notes: pin every red flag</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-emerald-500 font-bold">✓</span>
                    <span>
                      Unlimited Learn bookmarks and saved progress: pick up
                      exactly where you left off
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => handleStartArc("/register")}
                  className="btn-brutal w-full py-3.5 px-6 bg-[#111116] text-[#D4FF00] border-2 border-on-surface font-display font-black text-sm uppercase shadow-[4px_4px_0px_var(--color-on-surface)] hover:bg-zinc-800 cursor-pointer"
                >
                  JOIN THE ₹49 WAITLIST
                </button>
                <p className="mt-2.5 text-center font-mono text-xs text-on-surface-variant">
                  No payment today. We&apos;ll ping you the day it opens
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 8. UNIFIED CLOSING CTA BANNER + FOOTER (ORIGINAL COLOR SYSTEMS KEPT)      */}
        {/* ========================================================================= */}
        <section className="w-full mt-4 sm:mt-8">
          <div className="w-full border-2 sm:border-3 border-on-surface shadow-[5px_5px_0px_var(--color-on-surface)] sm:shadow-[8px_8px_0px_var(--color-on-surface)] overflow-hidden">
            {/* Top Half: Original Acid-Lime CTA Banner */}
            <div className="w-full bg-[#D4FF00] p-5 sm:p-12 text-left flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
              <div className="max-w-2xl">
                <h2 className="font-display font-black text-2xl sm:text-4xl text-[#111116] uppercase tracking-tight leading-[1.14] sm:leading-tight">
                  STOP SITUATIONSHIP WITH DSA.
                  <br />
                  <span className="bg-white px-2.5 sm:px-3 py-0.5 border-2 border-[#111116] shadow-[3px_3px_0px_#111116] sm:shadow-[4px_4px_0px_#111116] inline-block mt-2.5 sm:mt-3">
                    COMMIT TO THE ARC.
                  </span>
                </h2>

                <p className="mt-5 font-body text-base sm:text-lg font-semibold text-zinc-900 leading-relaxed">
                  Start with interactive DSA lessons, log your Villain Era
                  attempts honestly, and build a workspace future-you can
                  actually review.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStartArc("/main")}
                  className="btn-brutal py-4 px-7 bg-[#111116] text-[#D4FF00] border-2 border-[#111116] font-display font-black text-sm uppercase tracking-wider shadow-[4px_4px_0px_#111116] hover:bg-zinc-800 whitespace-nowrap cursor-pointer"
                >
                  Start Free &gt;
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/main/learn")}
                  className="btn-brutal py-3.5 px-7 bg-white text-[#111116] border-2 border-[#111116] font-display font-bold text-sm uppercase tracking-wider shadow-[4px_4px_0px_#111116] hover:bg-zinc-100 whitespace-nowrap cursor-pointer"
                >
                  Explore Learn
                </button>
              </div>
            </div>

            {/* Bottom Half: Original Surface-Container-Lowest Footer */}
            <Footer embedded />
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
