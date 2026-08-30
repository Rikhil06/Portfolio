import { Noto_Serif_Display } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { FaPlaneDeparture } from "react-icons/fa";
import { IoArrowForward } from "react-icons/io5";
import TransitionLink from "@/components/utils/TransitionLink";
import Head from "./head";

const noto = Noto_Serif_Display({
  weight: ["400"],
  subsets: ["latin"],
});

const features = [
  {
    title: "One-click bug capture",
    desc: "Click the extension, click the bug. A screenshot is taken instantly with the cursor position marked — zero friction, zero context switching.",
  },
  {
    title: "Smart auto-annotation",
    desc: "Every capture includes the exact element clicked, its CSS path, viewport size, browser, and OS. No manual form-filling required.",
  },
  {
    title: "Visual Kanban boards",
    desc: "Issues land straight on the board. Drag between Backlog, In Progress, Review, and Done, keeping the whole team aligned in real-time.",
  },
  {
    title: "Team-first workflow",
    desc: "Invite unlimited members, assign issues, and leave comments with screenshots attached. Everyone sees the same source of truth.",
  },
  {
    title: "Reporting & analytics",
    desc: "Monitor issue velocity, resolution time, and team performance. Export to PDF or integrate with Jira and Trello.",
  },
  {
    title: "Enterprise ready",
    desc: "SSO, white-labelling, custom data retention, and granular board permissions for teams that need control.",
  },
];

const steps = [
  {
    title: "Install the extension",
    desc: "Add Annoture to Chrome. It works on any website, any URL — including localhost.",
  },
  {
    title: "Click the bug",
    desc: "Capture the viewport, scroll position, and element metadata automatically in a single click.",
  },
  {
    title: "Review & add context",
    desc: "The report pre-fills browser, OS, screen size, URL, and element XPath — add a note if you need to.",
  },
  {
    title: "Land on the board",
    desc: "The issue syncs in real-time to your Kanban board, ready for the whole team to action.",
  },
];

const stack = [
  { group: "Frontend", items: ["Next.js", "React", "TypeScript", "Tailwind", "Radix UI", "TanStack Query", "Recharts"] },
  { group: "Backend", items: ["Node.js", "Express", "Prisma", "PostgreSQL", "Socket.IO", "JWT Auth"] },
  { group: "Extension", items: ["Chrome Extension", "Manifest V3", "Service Workers"] },
  { group: "Infrastructure", items: ["Vercel", "Cloudflare", "AWS S3", "Stripe", "Sentry", "PostHog"] },
];

export default function AnnoturePage() {
  return (
    <>
      <Head />
      <main className="relative z-1">
        {/* Hero */}
        <section className="pt-32 bg-[#080808] md:px-0 px-4">
          <div className="max-w-[64rem] ml-auto mr-auto">
            <div className="flex items-center flex-col text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#8b5cf61a] border-1 border-[#8b5cf633] text-[#c4b5fd] text-xs font-semibold mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />
                Founder &amp; SaaS Product
              </div>
              <h1 className="md:text-[5rem] text-6xl font-medium md:leading-[5rem] leading-14 text-[#f8f8f8] pb-4">
                Annoture
              </h1>
              <p className={`${noto.className} text-lg !italic pb-4 text-[#cac9c9]`}>
                Visual QA bug capture, built for teams
              </p>
              <p className="max-w-[42rem]">
                The visual bug-capture tool built for QA teams. Click once and get an automatic bug
                report — screenshot, URL, browser, OS, and DOM element — already on your Kanban board.
                No manual write-up, no back-and-forth.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-8">
                <Link
                  href="https://annoture.com/"
                  target="_blank"
                  className="btn flex items-center justify-center border-2 border-[#004FB3] bg-[#004FB3] text-[#f8f8f8] rounded-[3rem] px-4 py-2 w-fit gap-1"
                >
                  Visit annoture.com <IoArrowForward className="-rotate-45" />
                </Link>
                <Link
                  href="https://chromewebstore.google.com/detail/annoture/bmamimdeecmfddopfkkcfphkddigpimc"
                  target="_blank"
                  className="btn flex items-center justify-center border-2 border-[#BFFFD1] bg-[#BFFFD1] text-[#080808] rounded-[3rem] px-4 py-2 w-fit gap-1"
                >
                  Add to Chrome
                </Link>
              </div>
            </div>

            <div className="pt-12">
              <div className="p-2 border-1 border-[#ffffff14] rounded-2xl bg-[#101010]">
                <div className="w-full md:h-[560px] h-[280px] relative">
                  <Image
                    src="/annoture.png"
                    fill
                    alt="Annoture — Visual QA Bug Capture"
                    className="object-cover rounded-xl border-2 border-[#ffffff14]"
                    loading="eager"
                    fetchPriority="high"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What it is */}
        <section className="pt-20 bg-[#080808] md:px-0 px-4">
          <div className="max-w-[64rem] ml-auto mr-auto border-t-1 pt-20 border-[#ffffff14]">
            <div>
              <p className={`${noto.className} text-sm text-center pb-2 !italic`}>The product</p>
              <h2 className="text-5xl text-center font-medium text-[#f8f8f8]">What Annoture is</h2>
            </div>
            <div className="flex pt-12 gap-2 md:flex-nowrap flex-wrap">
              <div className="md:w-2/4 w-full bg-[#101010] p-2 border-1 border-[#ffffff14] rounded-2xl">
                <div className="p-6">
                  <h3 className="text-2xl font-semibold pb-2 text-[#f8f8f8]">The problem</h3>
                  <p className="text-[#cac9c9]">
                    QA is slow when reporting a bug means screenshotting, describing steps, copying the
                    URL, noting the browser and OS, and pasting it all into a ticket. Details get lost,
                    developers ask for more context, and the loop drags on.
                  </p>
                </div>
              </div>
              <div className="md:w-2/4 w-full bg-[#101010] p-2 border-1 border-[#ffffff14] rounded-2xl">
                <div className="p-6">
                  <h3 className="text-2xl font-semibold pb-2 text-[#f8f8f8]">The solution</h3>
                  <p className="text-[#cac9c9]">
                    Annoture turns a bug into a complete, developer-ready report in a single click. A
                    Chrome extension captures the screenshot and every piece of technical context, then
                    syncs it straight onto a shared Kanban board in real-time.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-2 bg-[#101010] p-2 border-1 border-[#ffffff14] rounded-2xl">
              <div className="p-6">
                <h3 className="text-2xl font-semibold pb-2 text-[#f8f8f8]">
                  My role · <span className={`${noto.className} text-base italic`}>Founder &amp; Engineer</span>
                </h3>
                <p className="text-[#cac9c9]">
                  I founded Annoture and built the entire product end-to-end — the Chrome extension, the
                  real-time Kanban application, the Node.js API and database, billing, authentication, the
                  marketing site, and the infrastructure it all runs on. From product strategy and design
                  through to shipping and support, it&apos;s a solo full-stack build taken from idea to a
                  live SaaS on the Chrome Web Store.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="pt-20 bg-[#080808] md:px-0 px-4">
          <div className="max-w-[64rem] ml-auto mr-auto border-t-1 pt-20 border-[#ffffff14]">
            <div>
              <p className={`${noto.className} text-sm text-center pb-2 !italic`}>Capabilities</p>
              <h2 className="text-5xl text-center font-medium text-[#f8f8f8]">What it does</h2>
            </div>
            <div className="grid md:grid-cols-3 grid-cols-1 gap-2 pt-12">
              {features.map((f, i) => (
                <div key={f.title} className="bg-[#101010] p-2 border-1 border-[#ffffff14] rounded-2xl">
                  <div className="p-6">
                    <span className={`${noto.className} text-2xl italic text-[#8b5cf6] block pb-3`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-semibold pb-2 text-[#f8f8f8]">{f.title}</h3>
                    <p className="text-[#cac9c9]">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="pt-20 bg-[#080808] md:px-0 px-4">
          <div className="max-w-[64rem] ml-auto mr-auto border-t-1 pt-20 border-[#ffffff14]">
            <div>
              <p className={`${noto.className} text-sm text-center pb-2 !italic`}>The workflow</p>
              <h2 className="text-5xl text-center font-medium text-[#f8f8f8]">How it works</h2>
            </div>
            <div className="grid md:grid-cols-4 grid-cols-1 gap-2 pt-12">
              {steps.map((s, i) => (
                <div key={s.title} className="bg-[#101010] p-2 border-1 border-[#ffffff14] rounded-2xl">
                  <div className="p-6 h-full flex flex-col">
                    <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[#8b5cf61a] border-1 border-[#8b5cf633] text-[#c4b5fd] text-sm font-semibold mb-4">
                      {i + 1}
                    </span>
                    <h3 className="text-lg font-semibold pb-2 text-[#f8f8f8]">{s.title}</h3>
                    <p className="text-[#cac9c9]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Built with */}
        <section className="pt-20 bg-[#080808] md:px-0 px-4">
          <div className="max-w-[64rem] ml-auto mr-auto border-t-1 pt-20 border-[#ffffff14]">
            <div>
              <p className={`${noto.className} text-sm text-center pb-2 !italic`}>Under the hood</p>
              <h2 className="text-5xl text-center font-medium text-[#f8f8f8]">Built with</h2>
            </div>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-2 pt-12">
              {stack.map((s) => (
                <div key={s.group} className="bg-[#101010] p-2 border-1 border-[#ffffff14] rounded-2xl">
                  <div className="p-6">
                    <h3 className="text-2xl font-semibold pb-4 text-[#f8f8f8]">{s.group}</h3>
                    <div className="flex flex-wrap gap-2">
                      {s.items.map((item) => (
                        <span
                          key={item}
                          className="block border-1 border-[#ffffff14] rounded-3xl bg-[#ffffff14] py-1 px-3 text-[14px] font-semibold"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pt-20 pb-20 bg-[#080808] md:px-0 px-4">
          <div className="max-w-[64rem] ml-auto mr-auto border-t-1 pt-20 border-[#ffffff14]">
            <div className="p-2 border-1 border-[#ffffff14] rounded-2xl bg-[#101010]">
              <div className="p-8 text-center w-full inner-wrapper">
                <h2 className="text-[#f8f8f8] md:text-[4rem] text-5xl font-medium">Capture bugs in one click</h2>
                <p className="pt-4 max-w-[36rem] ml-auto mr-auto text-[#cac9c9]">
                  Try Annoture for free, or take a look back at the rest of my work.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-8">
                  <Link
                    href="https://app.annoture.com/register"
                    target="_blank"
                    className="btn flex items-center justify-center border-2 border-[#004FB3] bg-[#004FB3] text-[#f8f8f8] rounded-[3rem] px-4 py-2 w-fit gap-1"
                  >
                    Get started free <IoArrowForward className="-rotate-45" />
                  </Link>
                  <TransitionLink
                    href="/"
                    className="btn flex items-center justify-center border-2 border-[#ffffff14] bg-[#ffffff14] text-[#f8f8f8] rounded-[3rem] px-4 py-2 w-fit"
                  >
                    Back to projects
                  </TransitionLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#101010] sticky bottom-0">
        <div className="px-10 h-auto">
          <div className="max-w-[64rem] ml-auto mr-auto w-full">
            <div className="py-12 flex md:items-center md:justify-between border-b-1 border-[#ffffff14] md:flex-row flex-col">
              <div className="flex md:items-center gap-6 md:flex-row flex-col md:pb-0 pb-6">
                <Link href="https://www.linkedin.com/in/rikhil-makwana-93940a153/" target="_blank" className="text-[#cac9c9]">Linkedin</Link>
                <Link href="https://github.com/Rikhil06/" target="_blank" className="text-[#cac9c9]">Github</Link>
                <Link href="mailto:rikhilmakwana06@gmail.com?subject=Hello%20Rikhil!" target="_blank" className="text-[#cac9c9]">rikhilmakwana06@gmail.com</Link>
              </div>
              <div className="flex items-center gap-6">
                <p className="text-[#cac9c9]">🇬🇧 London, UK</p>
                <Link href="mailto:rikhilmakwana06@gmail.com?subject=Hello%20Rikhil!" className="text-white !text-[1rem] flex items-center gap-3">Available remotely <FaPlaneDeparture /></Link>
              </div>
            </div>
            <div className="flex justify-between items-center py-6">
              <p className="text-[#cac9c9]">© {new Date().getFullYear()}</p>
              <p className="text-[#cac9c9]">Rikhil Makwana</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
