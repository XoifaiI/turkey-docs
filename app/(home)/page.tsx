import {
  CodeBlockTab,
  CodeBlockTabs,
  CodeBlockTabsList,
  CodeBlockTabsTrigger,
} from "fumadocs-ui/components/codeblock";
import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc";
import Link from "next/link";
import { samples } from "@/lib/home-samples";
import { libraryUrl } from "@/lib/shared";

const facts = [
  "#![no_std], zero dependencies",
  "AVX-512, VAES, NEON and SVE2",
  "ct-trace, dudect and ASan fuzzed",
  "ML-KEM, ML-DSA, SLH-DSA, X-Wing",
];

const groups = [
  {
    title: "Authenticated encryption",
    links: [
      ["ChaCha20-Poly1305", "encrypt/chacha20-poly1305"],
      ["AES-256-GCM", "encrypt/aes-256-gcm"],
      ["AEGIS", "encrypt/aegis"],
    ],
  },
  {
    title: "Hash functions",
    links: [
      ["SHA-2, HMAC, HKDF", "hash/sha-2"],
      ["SHA-3, SHAKE", "hash/sha-3"],
      ["BLAKE3", "hash/blake3"],
    ],
  },
  {
    title: "Key exchange",
    links: [
      ["X-Wing", "keys/x-wing"],
      ["ML-KEM", "keys/ml-kem"],
      ["X25519", "keys/x25519"],
    ],
  },
  {
    title: "Signatures",
    links: [
      ["Ed25519", "keys/ed25519"],
      ["ML-DSA", "keys/ml-dsa"],
      ["SLH-DSA", "keys/slh-dsa"],
    ],
  },
  {
    title: "System",
    links: [
      ["Random number generation", "system/random"],
      ["Secret memory", "system/secret-memory"],
      ["CPU dispatch", "system/cpu-dispatch"],
    ],
  },
  {
    title: "Utilities",
    links: [
      ["Zeroization, constant-time", "util/constant-time"],
      ["Workspaces and buffers", "util/buffers"],
      ["Executors", "util/executors"],
      ["Self-test, fault detection", "util/fault-detection"],
    ],
  },
];

const themes = { light: "github-light", dark: "github-dark" } as const;

export default function HomePage() {
  return (
    <main className="flex flex-1 flex-col">
      <section className="mx-auto my-auto grid w-full max-w-(--fd-layout-width) grid-cols-1 gap-x-12 gap-y-8 px-4 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,43rem)]">
        <div className="flex flex-col justify-between gap-8">
          <div>
            <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
              turkey
            </h1>
            <p className="mt-4 max-w-xl text-lg text-fd-muted-foreground sm:text-xl">
              Small, fast Rust cryptography library for x86-64 and AArch64.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/docs"
                className="rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground transition-opacity hover:opacity-90"
              >
                Quickstart
              </Link>
              <a
                href={libraryUrl}
                className="rounded-lg border bg-fd-card px-5 py-2.5 font-medium transition-colors hover:bg-fd-accent"
              >
                GitHub
              </a>
            </div>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {facts.map((fact) => (
              <li
                key={fact}
                className="rounded-xl border bg-fd-card px-5 py-4 font-medium"
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <CodeBlockTabs defaultValue={samples[0].name} className="my-0 min-w-0">
          <CodeBlockTabsList>
            {samples.map(({ name }) => (
              <CodeBlockTabsTrigger key={name} value={name}>
                {name}
              </CodeBlockTabsTrigger>
            ))}
          </CodeBlockTabsList>
          {samples.map(({ name, code }) => (
            <CodeBlockTab key={name} value={name}>
              <ServerCodeBlock
                code={code}
                lang="rust"
                themes={themes}
                codeblock={{ className: "lg:min-h-[23rem]" }}
              />
            </CodeBlockTab>
          ))}
        </CodeBlockTabs>
      </section>

      <footer className="border-t">
        <div className="mx-auto w-full max-w-(--fd-layout-width) px-4 pt-10 pb-6">
          <nav
            aria-label="Algorithms"
            className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 xl:grid-cols-6"
          >
            {groups.map(({ title, links }) => (
              <div key={title}>
                <h2 className="font-semibold">{title}</h2>
                <ul className="mt-3 space-y-2 text-sm">
                  {links.map(([label, path]) => (
                    <li key={path}>
                      <Link
                        href={`/docs/${path}`}
                        className="text-fd-muted-foreground transition-colors hover:text-fd-foreground"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="mt-10 flex flex-wrap justify-between gap-x-6 gap-y-2 border-t pt-6 text-sm text-fd-muted-foreground">
            <p>MIT or Apache-2.0</p>
            <div className="flex gap-6">
              <a
                href={`${libraryUrl}/blob/main/SECURITY.md`}
                className="hover:text-fd-foreground"
              >
                Security
              </a>
              <a
                href={`${libraryUrl}/blob/main/CONTRIBUTING.md`}
                className="hover:text-fd-foreground"
              >
                Contributing
              </a>
              <a href={libraryUrl} className="hover:text-fd-foreground">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
