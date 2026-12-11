import Image from "next/image";
import Link from "next/link";

import { CtaRow } from "@/app/bloodsigil/_components/CtaRow";
import { heroTagline } from "@/app/bloodsigil/_content/bloodsigil-page";

export function BloodsigilHero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bloodsigil/Bloodsigil-barry-bck.png"
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-[#0d0708]" />
      </div>

      {/* Header is unchanged: it predates the edge language and stays as it
          was — icons, white labels, red hover. */}
      <div className="relative z-20 container mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/filaments-logo.png"
            alt="Filaments Logo"
            width={40}
            height={40}
            priority
          />
          <span className="text-xl font-bold text-white">Filaments</span>
        </Link>
        <nav>
          <ul className="flex gap-6 text-white">
            <li>
              <Link
                href="/about"
                className="group flex items-center gap-2 transition hover:text-red-400"
              >
                <svg
                  className="h-5 w-5 text-white transition group-hover:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                About
              </Link>
            </li>
            <li>
              <Link
                href="/#game-details"
                className="group flex items-center gap-2 transition hover:text-red-400"
              >
                <svg
                  className="h-5 w-5 text-white transition group-hover:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                  ></path>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  ></path>
                </svg>
                Games
              </Link>
            </li>
            <li>
              <Link
                href="/bloodsigil/wiki"
                className="group flex items-center gap-2 transition hover:text-red-400"
              >
                <svg
                  className="h-5 w-5 text-white transition group-hover:text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  ></path>
                </svg>
                Wiki
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-4 py-10 text-center">
        <h1 className="sr-only">Bloodsigil</h1>
        <Image
          src="/images/bloodsigil/Bloodsigil-logo.png"
          alt=""
          width={857}
          height={304}
          priority
          className="h-auto w-[290px] sm:w-[400px] lg:w-[540px]"
        />
        <p className="font-special text-wiki-parchment/80 mt-8 text-[14.5px] leading-relaxed tracking-[0.06em] sm:text-[16.5px]">
          {heroTagline}
        </p>
        <CtaRow className="mt-10" />
      </div>

      <div
        aria-hidden="true"
        className="relative z-20 flex justify-center pb-8"
      >
        <span className="edge-drip" />
      </div>
    </section>
  );
}
