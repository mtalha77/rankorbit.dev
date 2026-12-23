"use client";

import { createContext, useContext, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { BuildType, Feature, Platform } from "./logic";

/** Which phone shell to draw. "both" draws iPhone frames unless a phone asks for Android. */
const PlatformContext = createContext<Platform>("both");

/**
 * Live sketch for the scope studio. Each product type gets its own layout, so a marketplace
 * looks like a marketplace and a mobile app looks like an app. Every picked feature adds a
 * visible piece. Drawn in em units scaled to the container, so it stays sharp at any width.
 */

const G = "#05FF85";
const TILE = ["from-[#C9F7DF] to-[#8FE9BE]", "from-[#DDE7FF] to-[#AFC3FF]", "from-[#FFE9C7] to-[#FFCB8A]", "from-[#F3DDFF] to-[#D4A8FF]", "from-[#D9F3F7] to-[#9ADBE6]", "from-[#FFE0E0] to-[#FFB3B3]"];

/** Fades a piece in when its feature is picked. */
function Show({ when, children, className = "" }: { when: boolean; children: ReactNode; className?: string }) {
  return (
    <AnimatePresence initial={false}>
      {when ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.28, ease: "easeOut" }}
          className={className}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

const Line = ({ w = "100%", dark = false, className = "" }: { w?: string; dark?: boolean; className?: string }) => (
  <span className={`block h-[0.45em] rounded-full ${dark ? "bg-white/20" : "bg-zinc-200"} ${className}`} style={{ width: w }} />
);

const Pill = ({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "green" | "dark" | "outline" }) => (
  <span
    className={`inline-flex shrink-0 items-center gap-[0.3em] rounded-full px-[0.7em] py-[0.25em] text-[0.68em] leading-none font-semibold whitespace-nowrap ${
      tone === "green"
        ? "bg-[#05FF85] text-[#0C1013]"
        : tone === "dark"
          ? "bg-[#0C1013] text-white"
          : tone === "outline"
            ? "border border-zinc-300 text-zinc-600"
            : "bg-zinc-100 text-zinc-600"
    }`}
  >
    {children}
  </span>
);

const T = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`block text-[0.72em] leading-tight font-semibold text-[#0C1013] ${className}`}>{children}</span>
);

const Sub = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <span className={`block text-[0.62em] leading-tight text-zinc-500 ${className}`}>{children}</span>
);

function Browser({ url, children, dark = false }: { url: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className="overflow-hidden rounded-[0.9em] border border-white/10 shadow-[0_2em_4em_-2em_rgba(0,0,0,0.9)]">
      <div className={`flex items-center gap-[0.4em] px-[0.8em] py-[0.5em] ${dark ? "bg-[#1B1F22]" : "bg-[#E7EAE9]"}`}>
        <span className="size-[0.55em] rounded-full bg-[#FF6058]" />
        <span className="size-[0.55em] rounded-full bg-[#FFBD2E]" />
        <span className="size-[0.55em] rounded-full bg-[#28C941]" />
        <span className={`ml-[0.6em] flex-1 truncate rounded-full px-[0.8em] py-[0.25em] text-[0.62em] ${dark ? "bg-white/10 text-white/60" : "bg-white text-zinc-500"}`}>
          {url}
        </span>
      </div>
      <div className={`relative aspect-[16/9.6] overflow-hidden ${dark ? "bg-[#0F1214]" : "bg-[#F6F8F7]"}`}>{children}</div>
    </div>
  );
}

function Phone({ children, className = "", os }: { children: ReactNode; className?: string; os?: "ios" | "android" }) {
  const platform = useContext(PlatformContext);
  const android = (os ?? (platform === "android" ? "android" : "ios")) === "android";
  return (
    <div
      className={`overflow-hidden border-[0.4em] border-[#22262A] bg-white shadow-[0_2em_3em_-1.5em_rgba(0,0,0,0.9)] ${android ? "rounded-[1.1em]" : "rounded-[1.7em]"} ${className}`}
    >
      <div className="relative flex aspect-[9/18.5] flex-col">
        {android ? (
          <span className="absolute top-[0.55em] left-1/2 size-[0.6em] -translate-x-1/2 rounded-full bg-[#22262A]" />
        ) : (
          <span className="absolute top-[0.5em] left-1/2 h-[0.7em] w-[3.2em] -translate-x-1/2 rounded-full bg-[#22262A]" />
        )}
        <div className="flex min-h-0 flex-1 flex-col px-[0.8em] pt-[1.9em] pb-[0.6em]">{children}</div>
        {android ? <span className="mx-auto mb-[0.35em] block h-[0.18em] w-[2.6em] rounded-full bg-zinc-300" /> : null}
      </div>
    </div>
  );
}

const TabBar = ({ active = 0, count = 4 }: { active?: number; count?: number }) => (
  <div className="mt-auto flex items-center justify-around border-t border-zinc-100 pt-[0.6em]">
    {Array.from({ length: count }, (_, i) => (
      <span key={i} className={`size-[0.8em] rounded-full ${i === active ? "bg-[#05C46C]" : "bg-zinc-200"}`} />
    ))}
  </div>
);

const Bars = ({ dark = false }: { dark?: boolean }) => (
  <div className="flex h-[3em] items-end gap-[0.35em]">
    {[40, 62, 48, 78, 58, 100, 70].map((h, i) => (
      <span key={i} className={`flex-1 rounded-t-[0.2em] ${i === 5 ? "bg-[#05C46C]" : dark ? "bg-white/15" : "bg-zinc-200"}`} style={{ height: `${h}%` }} />
    ))}
  </div>
);

const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`rounded-[0.7em] border border-zinc-200 bg-white p-[0.7em] ${className}`}>{children}</div>
);

const Avatar = ({ c = "bg-[#05C46C]" }: { c?: string }) => <span className={`block size-[1.3em] shrink-0 rounded-full ${c}`} />;

const Bubble = ({ mine = false, w = "60%" }: { mine?: boolean; w?: string }) => (
  <span className={`block h-[1.3em] rounded-[0.6em] ${mine ? "ml-auto bg-[#05FF85]/70" : "bg-zinc-100"}`} style={{ width: w }} />
);

type Has = (f: Feature) => boolean;

/* ---------- SaaS: the customer's dashboard ---------- */
function SaasSketch({ has }: { has: Has }) {
  return (
    <Browser url="app.yourproduct.com">
      <div className="flex h-full">
        <div className="flex w-[20%] flex-col gap-[0.55em] bg-[#0C1013] p-[0.8em]">
          <div className="mb-[0.3em] flex items-center gap-[0.4em]">
            <span className="size-[0.9em] rounded-[0.25em] bg-[#05FF85]" />
            <span className="truncate text-[0.72em] font-semibold text-white">{has("multitenant") ? "Acme Inc ▾" : "Your product"}</span>
          </div>
          {["Overview", "Customers", "Reports", "Settings"].map((n, i) => (
            <span key={n} className={`rounded-[0.4em] px-[0.5em] py-[0.35em] text-[0.64em] ${i === 0 ? "bg-white/10 text-white" : "text-white/55"}`}>
              {n}
            </span>
          ))}
          <Show when={has("integrations")}>
            <span className="block rounded-[0.4em] px-[0.5em] py-[0.35em] text-[0.64em] text-white/55">Integrations</span>
          </Show>
          <Show when={has("admin")}>
            <span className="block rounded-[0.4em] px-[0.5em] py-[0.35em] text-[0.64em] text-[#05FF85]">Admin</span>
          </Show>
          <Show when={has("auth")} className="mt-auto flex items-center gap-[0.4em]">
            <Avatar />
            <span className="text-[0.6em] text-white/70">Owner</span>
          </Show>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[0.7em] p-[0.9em]">
          <div className="flex items-center gap-[0.6em]">
            <T className="!text-[0.85em]">Overview</T>
            <Show when={has("search")} className="flex-1">
              <span className="block rounded-full border border-zinc-200 bg-white px-[0.8em] py-[0.3em] text-[0.6em] text-zinc-400">Search customers…</span>
            </Show>
            <span className="ml-auto flex items-center gap-[0.5em]">
              <Show when={has("realtime")}>
                <Pill tone="light">
                  <span className="size-[0.5em] rounded-full bg-[#05C46C]" /> Live
                </Pill>
              </Show>
              <Show when={has("notifications")}>
                <span className="relative block size-[1.2em] rounded-full bg-zinc-200">
                  <span className="absolute -top-[0.1em] -right-[0.1em] size-[0.5em] rounded-full bg-[#FF6058]" />
                </span>
              </Show>
            </span>
          </div>
          <div className="grid grid-cols-3 gap-[0.6em]">
            {[
              ["Active users", "1,284"],
              ["Monthly revenue", "$18.4k"],
              ["Churn", "2.1%"],
            ].map(([l, v]) => (
              <Card key={l}>
                <Sub>{l}</Sub>
                <T className="mt-[0.2em] !text-[1em]">{v}</T>
              </Card>
            ))}
          </div>
          <div className="grid min-h-0 flex-1 grid-cols-[1.5fr_1fr] gap-[0.6em]">
            <Card className="flex flex-col gap-[0.5em]">
              <T>{has("analytics") ? "Growth report" : "Recent customers"}</T>
              {has("analytics") ? <Bars /> : [80, 65, 72].map((w) => <Line key={w} w={`${w}%`} />)}
              <Show when={has("files")}>
                <Pill tone="outline">↑ Import CSV</Pill>
              </Show>
            </Card>
            <div className="flex flex-col gap-[0.6em]">
              <Show when={has("payments")}>
                <div className="rounded-[0.7em] bg-[#0C1013] p-[0.7em]">
                  <span className="block text-[0.6em] text-white/60">Plan</span>
                  <span className="block text-[0.8em] font-semibold text-white">Pro · $49/mo</span>
                  <span className="mt-[0.4em] inline-block rounded-full bg-[#05FF85] px-[0.7em] py-[0.2em] text-[0.6em] font-semibold text-[#0C1013]">Manage billing</span>
                </div>
              </Show>
              <Show when={has("ai_feat")}>
                <Card className="border-[#05C46C]/50">
                  <T>✦ AI summary</T>
                  <Line w="90%" className="mt-[0.4em]" />
                  <Line w="60%" className="mt-[0.3em]" />
                </Card>
              </Show>
              <Show when={has("chat")}>
                <Card className="flex flex-col gap-[0.3em]">
                  <Bubble w="70%" />
                  <Bubble mine w="50%" />
                </Card>
              </Show>
            </div>
          </div>
        </div>
      </div>
    </Browser>
  );
}

/* ---------- Marketplace: search, listings, sellers ---------- */
function MarketplaceSketch({ has }: { has: Has }) {
  const map = has("maps");
  return (
    <Browser url="yourmarketplace.com">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-[0.7em] border-b border-zinc-200 bg-white px-[1em] py-[0.6em]">
          <span className="size-[1em] rounded-[0.3em] bg-[#05C46C]" />
          <span className={`flex flex-1 items-center gap-[0.5em] rounded-full border px-[0.8em] py-[0.35em] text-[0.62em] ${has("search") ? "border-[#05C46C] text-zinc-600" : "border-zinc-200 text-zinc-400"}`}>
            {has("search") ? "Photographers near Austin" : "Browse listings"}
            <Show when={has("search")} className="ml-auto flex gap-[0.3em]">
              <Pill>Price</Pill>
              <Pill>Rating</Pill>
            </Show>
          </span>
          <Show when={has("notifications")}>
            <span className="relative block size-[1.2em] rounded-full bg-zinc-200">
              <span className="absolute -top-[0.1em] -right-[0.1em] size-[0.5em] rounded-full bg-[#FF6058]" />
            </span>
          </Show>
          <Pill tone="outline">List your service</Pill>
          <Show when={has("auth")}>
            <Avatar />
          </Show>
        </div>
        <div className="flex min-h-0 flex-1 gap-[0.7em] p-[0.8em]">
          <div className={`grid min-w-0 flex-1 content-start gap-[0.6em] ${map ? "grid-cols-2" : "grid-cols-3"}`}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="overflow-hidden rounded-[0.6em] border border-zinc-200 bg-white">
                <div className={`relative h-[3.2em] bg-gradient-to-br ${TILE[i]}`}>
                  {i === 0 && has("ai_feat") ? (
                    <span className="absolute top-[0.3em] left-[0.3em]">
                      <Pill tone="dark">✦ Best match</Pill>
                    </span>
                  ) : null}
                </div>
                <div className="p-[0.5em]">
                  <div className="flex items-center justify-between">
                    <T>{["Studio shoot", "Event cover", "Portraits", "Product set", "Wedding", "Headshots"][i]}</T>
                    <Sub>★ 4.{9 - i}</Sub>
                  </div>
                  <div className="mt-[0.3em] flex items-center justify-between gap-[0.3em]">
                    <T className="text-[#049B56]">${120 + i * 35}</T>
                    <span className="flex gap-[0.25em]">
                      {has("chat") ? <Pill tone="outline">Message</Pill> : null}
                      {has("booking") ? <Pill tone="green">Book</Pill> : null}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Show when={map} className="w-[34%]">
            <div className="relative h-full overflow-hidden rounded-[0.6em] border border-zinc-200 bg-[#DDEBE4]">
              <span className="absolute inset-x-0 top-[40%] h-[0.5em] -rotate-6 bg-white/70" />
              <span className="absolute inset-y-0 left-[55%] w-[0.5em] rotate-12 bg-white/70" />
              {[
                ["22%", "30%"],
                ["60%", "20%"],
                ["45%", "62%"],
                ["75%", "70%"],
              ].map(([l, t]) => (
                <span key={l} className="absolute rounded-full bg-[#0C1013] px-[0.5em] py-[0.15em] text-[0.55em] font-semibold text-white" style={{ left: l, top: t }}>
                  $
                </span>
              ))}
            </div>
          </Show>
        </div>
        <div className="pointer-events-none absolute right-[0.8em] bottom-[0.8em] flex flex-col items-end gap-[0.4em]">
          <Show when={has("admin")}>
            <Pill tone="dark">Admin · 3 listings to review</Pill>
          </Show>
          <Show when={has("analytics")}>
            <Pill tone="dark">Seller dashboard · 42 views</Pill>
          </Show>
          <Show when={has("payments")}>
            <div className="rounded-[0.7em] bg-[#0C1013] p-[0.7em] shadow-xl">
              <span className="block text-[0.6em] text-white/60">Secure checkout</span>
              <span className="flex items-center gap-[0.8em]">
                <span className="text-[0.85em] font-semibold text-white">$120.00</span>
                <Pill tone="green">Pay</Pill>
              </span>
              <span className="mt-[0.2em] block text-[0.55em] text-white/50">Seller is paid out after the job</span>
            </div>
          </Show>
        </div>
      </div>
    </Browser>
  );
}

/* ---------- E-commerce: storefront, cart, checkout ---------- */
function EcomSketch({ has }: { has: Has }) {
  const cart = has("payments");
  return (
    <Browser url="yourstore.com">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-[0.8em] border-b border-zinc-200 bg-white px-[1em] py-[0.6em]">
          <T className="!text-[0.85em]">YOURSTORE</T>
          {["New", "Shop", "Sale"].map((n) => (
            <Sub key={n}>{n}</Sub>
          ))}
          <Show when={has("search")} className="flex-1">
            <span className="block rounded-full border border-zinc-200 px-[0.8em] py-[0.3em] text-[0.6em] text-zinc-400">Search 240 products…</span>
          </Show>
          <span className="ml-auto flex items-center gap-[0.6em]">
            <Show when={has("auth")}>
              <Sub>My account</Sub>
            </Show>
            <span className="relative block text-[0.7em]">
              🛒
              <span className="absolute -top-[0.4em] -right-[0.6em] rounded-full bg-[#05C46C] px-[0.3em] text-[0.7em] font-bold text-white">2</span>
            </span>
          </span>
        </div>
        <div className="flex min-h-0 flex-1">
          <div className="flex min-w-0 flex-1 flex-col gap-[0.6em] p-[0.8em]">
            <div className="flex items-center justify-between rounded-[0.6em] bg-gradient-to-r from-[#0C1013] to-[#1d3a2c] px-[1em] py-[0.8em]">
              <span>
                <span className="block text-[0.9em] font-bold text-white">New season</span>
                <span className="block text-[0.6em] text-white/60">Free shipping over $50</span>
              </span>
              <Pill tone="green">Shop now</Pill>
            </div>
            <div className={`grid gap-[0.6em] ${cart ? "grid-cols-3" : "grid-cols-4"}`}>
              {(cart ? [0, 1, 2] : [0, 1, 2, 3]).map((i) => (
                <div key={i} className="overflow-hidden rounded-[0.6em] border border-zinc-200 bg-white">
                  <div className={`h-[3.6em] bg-gradient-to-br ${TILE[i + 1]}`} />
                  <div className="p-[0.5em]">
                    <T>{["Linen shirt", "Canvas tote", "Wool cap", "Sneakers"][i]}</T>
                    <div className="mt-[0.25em] flex items-center justify-between">
                      <T className="text-[#049B56]">${[48, 32, 24, 89][i]}</T>
                      <Pill tone="dark">Add</Pill>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Show when={has("ai_feat")}>
              <div className="flex items-center gap-[0.5em]">
                <Pill tone="dark">✦ Picked for you</Pill>
                {[2, 4, 5].map((i) => (
                  <span key={i} className={`block h-[1.4em] w-[2.4em] rounded-[0.3em] bg-gradient-to-br ${TILE[i]}`} />
                ))}
              </div>
            </Show>
          </div>
          <Show when={cart} className="w-[30%]">
            <div className="flex h-full flex-col gap-[0.5em] border-l border-zinc-200 bg-white p-[0.8em]">
              <T>Your cart</T>
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center gap-[0.5em]">
                  <span className={`block size-[1.8em] rounded-[0.3em] bg-gradient-to-br ${TILE[i]}`} />
                  <span className="flex-1">
                    <Line w="80%" />
                  </span>
                  <Sub>${[48, 32][i - 1]}</Sub>
                </div>
              ))}
              <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-[0.5em]">
                <Sub>Total</Sub>
                <T>$80.00</T>
              </div>
              <span className="block rounded-full bg-[#05FF85] py-[0.45em] text-center text-[0.68em] font-bold text-[#0C1013]">Checkout</span>
            </div>
          </Show>
        </div>
        <div className="pointer-events-none absolute bottom-[0.8em] left-[0.8em] flex flex-col items-start gap-[0.4em]">
          <Show when={has("notifications")}>
            <Pill tone="dark">📦 Order #1042 shipped</Pill>
          </Show>
          <Show when={has("admin")}>
            <Pill tone="dark">Store admin · 12 new orders</Pill>
          </Show>
          <Show when={has("analytics")}>
            <Pill tone="dark">Sales today · $1,240</Pill>
          </Show>
          <Show when={has("integrations")}>
            <Pill tone="dark">Shipping and tax connected</Pill>
          </Show>
          <Show when={has("chat")}>
            <Pill tone="green">💬 Need help?</Pill>
          </Show>
        </div>
      </div>
    </Browser>
  );
}

/* ---------- Mobile app: phones first, admin only if picked ---------- */
function MobileSketch({ has }: { has: Has }) {
  const platform = useContext(PlatformContext);
  const main: Feature | "detail" =
    (["video", "chat", "booking", "maps"] as Feature[]).find((f) => has(f)) ?? "detail";
  return (
    <div style={{ fontSize: "0.86em" }}>
    <div className="flex items-end justify-center gap-[1.4em]">
      <Show when={has("admin")} className="w-[36%] self-center">
        <Browser url="admin.yourapp.com">
          <div className="flex h-full flex-col gap-[0.5em] p-[0.7em]">
            <T>Admin dashboard</T>
            <div className="grid grid-cols-2 gap-[0.4em]">
              <Card>
                <Sub>Users</Sub>
                <T>8,240</T>
              </Card>
              <Card>
                <Sub>Today</Sub>
                <T>+124</T>
              </Card>
            </div>
            {has("analytics") ? <Bars /> : [90, 70, 80].map((w) => <Line key={w} w={`${w}%`} />)}
          </div>
        </Browser>
      </Show>

      {/* Home */}
      <Phone className="w-[23%]">
        <Show when={has("notifications")}>
          <div className="mb-[0.5em] rounded-[0.6em] bg-[#0C1013] px-[0.6em] py-[0.4em]">
            <span className="block text-[0.58em] font-semibold text-white">Your order is on the way</span>
            <span className="block text-[0.5em] text-white/60">now</span>
          </div>
        </Show>
        <T className="!text-[0.85em]">Good morning</T>
        <Show when={has("search")} className="mt-[0.5em]">
          <span className="block rounded-full bg-zinc-100 px-[0.7em] py-[0.35em] text-[0.58em] text-zinc-400">Search…</span>
        </Show>
        <div className="mt-[0.6em] flex flex-col gap-[0.5em]">
          {[0, 3].map((i) => (
            <div key={i} className="overflow-hidden rounded-[0.6em] border border-zinc-200">
              <div className={`h-[2.8em] bg-gradient-to-br ${TILE[i]}`} />
              <div className="p-[0.45em]">
                <Line w="70%" />
                <Line w="40%" className="mt-[0.3em]" />
              </div>
            </div>
          ))}
        </div>
        <Show when={has("ai_feat")} className="mt-[0.5em]">
          <span className="block rounded-[0.6em] border border-[#05C46C]/60 px-[0.5em] py-[0.35em] text-[0.56em] font-semibold text-[#049B56]">✦ Ask the assistant</span>
        </Show>
        <TabBar active={0} />
      </Phone>

      {/* Main feature screen */}
      <Phone className="w-[26%]" os={platform === "both" ? "android" : undefined}>
        {main === "video" ? (
          <div className="relative -mx-[0.8em] -mt-[1.9em] flex flex-1 flex-col justify-end bg-gradient-to-b from-[#1d3a2c] to-[#0C1013] p-[0.8em]">
            <span className="absolute top-[2.4em] right-[0.8em] block h-[3.6em] w-[2.6em] rounded-[0.5em] bg-white/20" />
            <span className="mx-auto mb-[1em] block size-[3.4em] rounded-full bg-white/15" />
            <span className="flex justify-center gap-[0.6em]">
              <span className="size-[1.6em] rounded-full bg-white/20" />
              <span className="size-[1.6em] rounded-full bg-[#FF6058]" />
              <span className="size-[1.6em] rounded-full bg-white/20" />
            </span>
          </div>
        ) : main === "chat" ? (
          <>
            <div className="flex items-center gap-[0.4em] border-b border-zinc-100 pb-[0.5em]">
              <Avatar />
              <T>Support</T>
              {has("realtime") ? <Sub className="ml-auto text-[#049B56]">typing…</Sub> : null}
            </div>
            <div className="mt-[0.6em] flex flex-col gap-[0.4em]">
              <Bubble w="70%" />
              <Bubble mine w="55%" />
              <Bubble w="80%" />
              <Bubble mine w="40%" />
            </div>
            <span className="mt-auto block rounded-full bg-zinc-100 px-[0.7em] py-[0.4em] text-[0.58em] text-zinc-400">Message…</span>
          </>
        ) : main === "booking" ? (
          <>
            <T className="!text-[0.85em]">Pick a time</T>
            <div className="mt-[0.5em] grid grid-cols-7 gap-[0.25em]">
              {Array.from({ length: 21 }, (_, i) => (
                <span key={i} className={`block aspect-square rounded-[0.3em] ${i === 9 ? "bg-[#05C46C]" : "bg-zinc-100"}`} />
              ))}
            </div>
            <div className="mt-[0.6em] flex flex-wrap gap-[0.3em]">
              <Pill tone="outline">9:00</Pill>
              <Pill tone="dark">10:30</Pill>
              <Pill tone="outline">2:00</Pill>
            </div>
            <span className="mt-auto block rounded-full bg-[#05FF85] py-[0.5em] text-center text-[0.65em] font-bold text-[#0C1013]">Confirm booking</span>
          </>
        ) : main === "maps" ? (
          <div className="relative -mx-[0.8em] -mt-[1.9em] flex-1 bg-[#DDEBE4]">
            <span className="absolute inset-x-0 top-[45%] h-[0.5em] -rotate-12 bg-white/80" />
            <span className="absolute inset-y-0 left-[40%] w-[0.5em] rotate-6 bg-white/80" />
            <span className="absolute top-[38%] left-[52%] size-[1.1em] rounded-full border-[0.25em] border-white bg-[#05C46C]" />
            <div className="absolute inset-x-[0.6em] bottom-[0.6em] rounded-[0.6em] bg-white p-[0.6em]">
              <T>4 min away</T>
              <Line w="60%" className="mt-[0.3em]" />
            </div>
          </div>
        ) : (
          <>
            <div className={`-mx-[0.8em] -mt-[1.9em] h-[7em] bg-gradient-to-br ${TILE[1]}`} />
            <T className="mt-[0.6em] !text-[0.85em]">Item details</T>
            <Line w="90%" className="mt-[0.4em]" />
            <Line w="75%" className="mt-[0.3em]" />
            <Line w="50%" className="mt-[0.3em]" />
            <Show when={has("files")} className="mt-[0.5em]">
              <Pill tone="outline">📷 Add photo</Pill>
            </Show>
            <span className="mt-auto block rounded-full bg-[#0C1013] py-[0.5em] text-center text-[0.65em] font-bold text-white">Continue</span>
          </>
        )}
        {main === "video" || main === "maps" ? null : <TabBar active={1} />}
      </Phone>

      {/* Account */}
      <Phone className="w-[23%]">
        {has("auth") ? (
          <div className="flex items-center gap-[0.5em]">
            <Avatar />
            <span>
              <T>Alex Morgan</T>
              <Sub>Signed in</Sub>
            </span>
          </div>
        ) : (
          <T className="!text-[0.85em]">Settings</T>
        )}
        <Show when={has("payments")} className="mt-[0.6em]">
          <div className="rounded-[0.7em] bg-gradient-to-br from-[#0C1013] to-[#1d3a2c] p-[0.6em]">
            <span className="block text-[0.52em] text-white/60">Wallet</span>
            <span className="block text-[0.85em] font-bold text-white">$240.00</span>
            <span className="mt-[0.3em] block text-[0.52em] tracking-widest text-white/60">•••• 4242</span>
          </div>
        </Show>
        <div className="mt-[0.6em] flex flex-col gap-[0.5em]">
          {[
            ["Orders", true],
            ["Notifications", has("notifications")],
            ["Activity", has("analytics")],
            ["Help", true],
          ].map(([label, on]) =>
            on ? (
              <div key={String(label)} className="flex items-center justify-between border-b border-zinc-100 pb-[0.4em]">
                <Sub className="!text-zinc-700">{label}</Sub>
                <Sub>›</Sub>
              </div>
            ) : null,
          )}
        </div>
        <TabBar active={3} />
      </Phone>
    </div>
      <p className="mt-[1em] text-center text-[0.78em] font-semibold text-white/70">
        {platform === "ios" ? "Native iPhone app" : platform === "android" ? "Native Android app" : "One app for iPhone and Android"}
      </p>
    </div>
  );
}

/* ---------- AI product: the assistant itself ---------- */
function AiSketch({ has }: { has: Has }) {
  return (
    <Browser url="yourai.app" dark>
      <div className="flex h-full text-white">
        <div className="flex w-[22%] flex-col gap-[0.5em] border-r border-white/10 p-[0.8em]">
          <span className="text-[0.72em] font-semibold">{has("multitenant") ? "Acme team ▾" : "✦ Your AI"}</span>
          <span className="rounded-[0.4em] bg-[#05FF85] px-[0.6em] py-[0.3em] text-center text-[0.62em] font-bold text-[#0C1013]">+ New chat</span>
          {["Contract review", "Q3 summary", "Onboarding plan"].map((c, i) => (
            <span key={c} className={`truncate rounded-[0.4em] px-[0.5em] py-[0.3em] text-[0.6em] ${i === 0 ? "bg-white/10" : "text-white/50"}`}>
              {c}
            </span>
          ))}
          <Show when={has("admin")}>
            <span className="block px-[0.5em] text-[0.6em] text-[#05FF85]">Admin & prompts</span>
          </Show>
          <div className="mt-auto flex flex-col gap-[0.4em]">
            <Show when={has("payments")}>
              <span className="block rounded-[0.4em] border border-white/15 px-[0.5em] py-[0.3em] text-[0.56em] text-white/70">72% of plan used · Upgrade</span>
            </Show>
            <Show when={has("auth")} className="flex items-center gap-[0.4em]">
              <Avatar />
              <span className="text-[0.6em] text-white/70">Alex</span>
            </Show>
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[0.6em] p-[0.9em]">
          <div className="ml-auto max-w-[70%] rounded-[0.7em] bg-white/10 px-[0.8em] py-[0.5em] text-[0.64em]">
            Summarize the risks in this contract
            <Show when={has("files")} className="mt-[0.3em]">
              <span className="inline-block rounded-[0.3em] bg-white/15 px-[0.5em] py-[0.15em] text-[0.9em]">📎 contract.pdf</span>
            </Show>
          </div>
          <div className="max-w-[82%] rounded-[0.7em] border border-[#05FF85]/30 bg-[#05FF85]/[0.07] p-[0.8em]">
            <span className="text-[0.64em] font-semibold" style={{ color: G }}>
              ✦ Answer
            </span>
            <Line dark w="95%" className="mt-[0.5em]" />
            <Line dark w="88%" className="mt-[0.35em]" />
            <span className="mt-[0.35em] flex items-center gap-[0.3em]">
              <Line dark w="45%" />
              {has("realtime") ? <span className="block h-[0.8em] w-[0.3em] animate-pulse bg-[#05FF85]" /> : null}
            </span>
            <Show when={has("search")} className="mt-[0.6em] flex gap-[0.3em]">
              <span className="rounded-full bg-white/10 px-[0.6em] py-[0.2em] text-[0.56em]">Source 1 · p.4</span>
              <span className="rounded-full bg-white/10 px-[0.6em] py-[0.2em] text-[0.56em]">Source 2 · p.11</span>
            </Show>
          </div>
          <Show when={has("integrations")} className="flex gap-[0.3em]">
            <span className="rounded-full border border-white/15 px-[0.6em] py-[0.2em] text-[0.56em] text-white/70">Connected: CRM</span>
            <span className="rounded-full border border-white/15 px-[0.6em] py-[0.2em] text-[0.56em] text-white/70">Docs</span>
            <span className="rounded-full border border-white/15 px-[0.6em] py-[0.2em] text-[0.56em] text-white/70">Email</span>
          </Show>
          <div className="mt-auto flex items-center gap-[0.5em] rounded-full border border-white/15 px-[0.9em] py-[0.45em]">
            <span className="flex-1 text-[0.62em] text-white/40">Ask anything…</span>
            <span className="size-[1.2em] rounded-full bg-[#05FF85]" />
          </div>
        </div>
        <Show when={has("analytics")} className="w-[22%]">
          <div className="flex h-full flex-col gap-[0.5em] border-l border-white/10 p-[0.8em]">
            <span className="text-[0.62em] text-white/60">Usage this week</span>
            <Bars dark />
            <span className="text-[0.8em] font-semibold">12,480</span>
            <span className="text-[0.56em] text-white/50">questions answered</span>
          </div>
        </Show>
      </div>
    </Browser>
  );
}

/* ---------- Automation: a workflow canvas ---------- */
function AutomationSketch({ has }: { has: Has }) {
  const nodes: { t: string; s: string; on: boolean; tone?: string }[] = [
    { t: "Trigger", s: has("realtime") ? "Instantly, on new order" : "Every hour", on: true, tone: "bg-[#05FF85] text-[#0C1013]" },
    { t: "Read file", s: "orders.csv", on: has("files") },
    { t: "Sync", s: "CRM and accounting", on: has("integrations") },
    { t: "AI step", s: "Classify and summarize", on: has("ai_feat") },
    { t: "Update", s: "Records saved", on: true },
    { t: "Alert", s: "Email and SMS", on: has("notifications") },
  ].filter((n) => n.on);
  return (
    <Browser url="workflows.yourcompany.com">
      <div className="flex h-full flex-col gap-[0.7em] p-[0.9em]" style={{ backgroundImage: "radial-gradient(#d4d8d6 0.06em, transparent 0.06em)", backgroundSize: "1.2em 1.2em" }}>
        <div className="flex items-center gap-[0.6em]">
          <T className="!text-[0.85em]">Order sync workflow</T>
          <Pill tone="green">● Running</Pill>
          <Show when={has("auth")} className="ml-auto flex -space-x-[0.4em]">
            <Avatar />
            <Avatar c="bg-[#AFC3FF]" />
            <Avatar c="bg-[#FFCB8A]" />
          </Show>
        </div>
        <div className="flex flex-1 flex-wrap content-center items-center gap-y-[0.8em]">
          {nodes.map((n, i) => (
            <motion.div key={n.t} layout className="flex items-center">
              {i > 0 ? <span className="block h-[0.12em] w-[1.2em] bg-[#0C1013]/40" /> : null}
              <div className="rounded-[0.6em] border border-zinc-300 bg-white p-[0.55em] shadow-sm">
                <span className={`inline-block rounded-full px-[0.5em] py-[0.12em] text-[0.56em] font-bold ${n.tone ?? "bg-[#0C1013] text-white"}`}>{n.t}</span>
                <Sub className="mt-[0.3em] !text-zinc-700">{n.s}</Sub>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-[1.6fr_1fr] gap-[0.6em]">
          <Card>
            <T>{has("admin") ? "Run history" : "Last run"}</T>
            {(has("admin") ? [0, 1, 2] : [0]).map((i) => (
              <div key={i} className="mt-[0.4em] flex items-center gap-[0.5em]">
                <span className={`size-[0.5em] rounded-full ${i === 1 ? "bg-[#FFBD2E]" : "bg-[#05C46C]"}`} />
                <Sub className="!text-zinc-700">{["Today 10:00 · 214 records", "Today 09:00 · retried once", "Today 08:00 · 187 records"][i]}</Sub>
              </div>
            ))}
          </Card>
          <Show when={has("analytics")}>
            <Card>
              <Sub>Success rate</Sub>
              <T className="!text-[1em]">99.2%</T>
              <Bars />
            </Card>
          </Show>
        </div>
      </div>
    </Browser>
  );
}

/* ---------- API / backend: docs and a live request ---------- */
function ApiSketch({ has }: { has: Has }) {
  return (
    <Browser url="docs.yourapi.com" dark>
      <div className="flex h-full font-mono text-white">
        <div className="flex w-[26%] flex-col gap-[0.45em] border-r border-white/10 p-[0.8em]">
          <span className="font-sans text-[0.7em] font-semibold">API reference</span>
          {[
            ["GET", "/v1/orders"],
            ["POST", "/v1/orders"],
            ["GET", "/v1/customers"],
            ...(has("files") ? [["POST", "/v1/files"]] : []),
            ...(has("search") ? [["GET", "/v1/search"]] : []),
            ...(has("integrations") ? [["POST", "/v1/webhooks"]] : []),
          ].map(([m, p], i) => (
            <span key={m + p} className={`flex items-center gap-[0.4em] rounded-[0.3em] px-[0.4em] py-[0.25em] text-[0.56em] ${i === 0 ? "bg-white/10" : ""}`}>
              <span className={m === "GET" ? "text-[#05FF85]" : "text-[#FFBD2E]"}>{m}</span>
              <span className="truncate text-white/75">{p}</span>
            </span>
          ))}
          <Show when={has("admin")} className="mt-auto">
            <span className="block font-sans text-[0.58em] text-[#05FF85]">Developer dashboard →</span>
          </Show>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-[0.6em] p-[0.9em]">
          <div className="flex items-center gap-[0.5em]">
            <span className="text-[0.66em] text-[#05FF85]">GET</span>
            <span className="text-[0.66em]">/v1/orders?limit=2</span>
            <span className="ml-auto rounded-full bg-[#05FF85]/15 px-[0.6em] py-[0.15em] font-sans text-[0.56em] text-[#05FF85]">200 OK · 84 ms</span>
          </div>
          <Show when={has("auth")}>
            <span className="block rounded-[0.4em] bg-white/[0.06] px-[0.6em] py-[0.3em] text-[0.56em] text-white/70">Authorization: Bearer sk_live_••••••4f2a</span>
          </Show>
          <pre className="min-h-0 flex-1 overflow-hidden rounded-[0.5em] bg-black/40 p-[0.7em] text-[0.58em] leading-[1.6] text-white/80">
            {`{\n  "data": [\n    { "id": "ord_1042", "total": 8000, "status": "paid" },\n    { "id": "ord_1041", "total": 2400, "status": "shipped" }\n  ],\n  "has_more": true\n}`}
          </pre>
          <div className="flex flex-wrap gap-[0.35em] font-sans">
            <Show when={has("realtime")}>
              <span className="block rounded-full border border-white/15 px-[0.6em] py-[0.2em] text-[0.56em] text-white/70">● Live event stream</span>
            </Show>
            <Show when={has("integrations")}>
              <span className="block rounded-full border border-white/15 px-[0.6em] py-[0.2em] text-[0.56em] text-white/70">Webhook delivered</span>
            </Show>
            <Show when={has("payments")}>
              <span className="block rounded-full border border-white/15 px-[0.6em] py-[0.2em] text-[0.56em] text-white/70">Billing: $0.002 per call</span>
            </Show>
          </div>
        </div>
        <Show when={has("analytics")} className="w-[22%]">
          <div className="flex h-full flex-col gap-[0.5em] border-l border-white/10 p-[0.8em] font-sans">
            <span className="text-[0.6em] text-white/60">Calls today</span>
            <span className="text-[0.85em] font-semibold">1.2M</span>
            <Bars dark />
            <span className="text-[0.56em] text-white/50">99.98% uptime</span>
          </div>
        </Show>
      </div>
    </Browser>
  );
}

/* ---------- Desktop app: a native window ---------- */
function DesktopSketch({ has }: { has: Has }) {
  return (
    <div className="relative overflow-hidden rounded-[0.9em] bg-gradient-to-br from-[#1d3a2c] via-[#16202a] to-[#0C1013] p-[1.4em] pb-[2.4em]">
      <div className="overflow-hidden rounded-[0.7em] border border-white/15 bg-white shadow-[0_2em_4em_-1.5em_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-[0.4em] bg-[#ECEEED] px-[0.8em] py-[0.45em]">
          <span className="size-[0.55em] rounded-full bg-[#FF6058]" />
          <span className="size-[0.55em] rounded-full bg-[#FFBD2E]" />
          <span className="size-[0.55em] rounded-full bg-[#28C941]" />
          <span className="ml-[0.8em] flex gap-[0.8em]">
            {["File", "Edit", "View", "Help"].map((m) => (
              <Sub key={m} className="!text-zinc-700">
                {m}
              </Sub>
            ))}
          </span>
          <Show when={has("auth")} className="ml-auto flex items-center gap-[0.3em]">
            <Avatar />
            <Sub>Licensed to Alex</Sub>
          </Show>
        </div>
        <div className="flex aspect-[16/8.4]">
          <div className="flex w-[22%] flex-col gap-[0.4em] border-r border-zinc-200 bg-[#F6F8F7] p-[0.7em]">
            <Sub>{has("files") ? "This computer" : "Projects"}</Sub>
            {["Q3 report", "Invoices", "Drafts", "Archive"].map((f, i) => (
              <span key={f} className={`rounded-[0.3em] px-[0.4em] py-[0.25em] text-[0.6em] ${i === 0 ? "bg-[#05FF85]/25 font-semibold text-[#0C1013]" : "text-zinc-600"}`}>
                {has("files") ? "📄 " : ""}
                {f}
              </span>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-[0.5em] p-[0.8em]">
            <div className="flex items-center gap-[0.4em]">
              {["B", "I", "≡"].map((b) => (
                <span key={b} className="flex size-[1.4em] items-center justify-center rounded-[0.3em] bg-zinc-100 text-[0.6em] font-bold text-zinc-600">
                  {b}
                </span>
              ))}
              <Show when={has("ai_feat")}>
                <Pill tone="dark">✦ Rewrite</Pill>
              </Show>
              <Show when={has("search")} className="ml-auto">
                <span className="block rounded-[0.4em] border border-zinc-200 px-[0.7em] py-[0.25em] text-[0.58em] text-zinc-400">Find in files ⌘F</span>
              </Show>
            </div>
            <T className="!text-[0.95em]">Q3 report</T>
            {[96, 90, 94, 60].map((w) => (
              <Line key={w} w={`${w}%`} />
            ))}
            <T className="mt-[0.3em]">Highlights</T>
            {[92, 85, 40].map((w) => (
              <Line key={w} w={`${w}%`} />
            ))}
            <Show when={has("analytics")}>
              <div className="w-[45%]">
                <Bars />
              </div>
            </Show>
          </div>
        </div>
        <div className="flex items-center gap-[0.8em] border-t border-zinc-200 bg-[#F6F8F7] px-[0.8em] py-[0.3em]">
          <Sub>Works offline</Sub>
          <Show when={has("integrations")}>
            <Sub className="!text-[#049B56]">☁ Synced to cloud</Sub>
          </Show>
          <Show when={has("payments")}>
            <Sub>Pro license active</Sub>
          </Show>
        </div>
      </div>
      <Show when={has("notifications")} className="absolute top-[0.8em] right-[0.8em]">
        <div className="rounded-[0.6em] bg-white/95 px-[0.7em] py-[0.45em] shadow-xl">
          <T>Export finished</T>
          <Sub>Q3 report.pdf saved</Sub>
        </div>
      </Show>
      <div className="absolute inset-x-0 bottom-[0.5em] flex justify-center gap-[0.4em]">
        {[TILE[0], TILE[1], TILE[2], TILE[3]].map((t) => (
          <span key={t} className={`block size-[1.3em] rounded-[0.35em] bg-gradient-to-br ${t}`} />
        ))}
      </div>
    </div>
  );
}

/* ---------- Portfolio site ---------- */
function PortfolioSketch({ has }: { has: Has }) {
  return (
    <Browser url="yourname.com">
      <div className="flex h-full flex-col bg-white">
        <div className="flex items-center gap-[1em] px-[1.2em] py-[0.7em]">
          <T className="!text-[0.85em]">Studio Name</T>
          <span className="ml-auto flex items-center gap-[0.9em]">
            {["Work", "About", "Contact"].map((n) => (
              <Sub key={n} className="!text-zinc-700">
                {n}
              </Sub>
            ))}
            <Show when={has("booking")}>
              <Pill tone="green">Book a call</Pill>
            </Show>
          </span>
        </div>
        <div className="px-[1.2em] pt-[0.4em]">
          <span className="block text-[1.5em] leading-[1.05] font-bold text-[#0C1013]">
            Design that <span className="text-[#049B56]">moves people.</span>
          </span>
          <Sub className="mt-[0.4em]">Selected work, 2024 to 2026</Sub>
          <Show when={has("search")} className="mt-[0.6em] flex gap-[0.3em]">
            <Pill tone="dark">All</Pill>
            <Pill tone="outline">Branding</Pill>
            <Pill tone="outline">Web</Pill>
            <Pill tone="outline">Motion</Pill>
          </Show>
        </div>
        <div className="mt-[0.7em] flex min-h-0 flex-1 gap-[0.6em] px-[1.2em] pb-[0.9em]">
          <div className="grid min-w-0 flex-1 grid-cols-3 gap-[0.6em]">
            {[0, 1, 3].map((i, n) => (
              <div key={i} className={`relative overflow-hidden rounded-[0.6em] bg-gradient-to-br ${TILE[i]}`}>
                <span className="absolute bottom-[0.5em] left-[0.5em] rounded-full bg-white/85 px-[0.6em] py-[0.15em] text-[0.58em] font-semibold text-[#0C1013]">
                  {["Brand refresh", "Web launch", "Campaign"][n]}
                </span>
                {n === 0 && has("payments") ? (
                  <span className="absolute top-[0.5em] right-[0.5em]">
                    <Pill tone="dark">Buy print · $40</Pill>
                  </span>
                ) : null}
              </div>
            ))}
          </div>
          <Show when={has("maps")} className="w-[22%]">
            <div className="relative h-full overflow-hidden rounded-[0.6em] bg-[#DDEBE4]">
              <span className="absolute inset-x-0 top-[45%] h-[0.4em] -rotate-12 bg-white/80" />
              <span className="absolute top-[36%] left-[46%] size-[0.9em] rounded-full border-[0.2em] border-white bg-[#05C46C]" />
              <span className="absolute bottom-[0.4em] left-[0.4em] rounded-full bg-white px-[0.5em] text-[0.56em] font-semibold">Studio</span>
            </div>
          </Show>
        </div>
        <div className="pointer-events-none absolute right-[0.8em] bottom-[0.8em] flex flex-col items-end gap-[0.4em]">
          <Show when={has("admin")}>
            <Pill tone="dark">✎ Edit this page</Pill>
          </Show>
          <Show when={has("analytics")}>
            <Pill tone="dark">1,240 visits this week</Pill>
          </Show>
          <Show when={has("chat")}>
            <Pill tone="green">💬 Chat with us</Pill>
          </Show>
        </div>
      </div>
    </Browser>
  );
}

/** Small companion phone for web products that also get a mobile app. */
function CompanionPhone({ type }: { type: BuildType }) {
  return (
    <Phone className="w-full [font-size:0.62em]">
      <T className="!text-[0.8em]">{type === "ecom" ? "YOURSTORE" : type === "ai" ? "✦ Your AI" : "Your app"}</T>
      <div className="mt-[0.5em] flex flex-col gap-[0.5em]">
        {[2, 4].map((i) => (
          <div key={i} className="overflow-hidden rounded-[0.6em] border border-zinc-200">
            <div className={`h-[2.4em] bg-gradient-to-br ${TILE[i]}`} />
            <div className="p-[0.4em]">
              <Line w="70%" />
            </div>
          </div>
        ))}
      </div>
      <TabBar />
    </Phone>
  );
}

const SKETCH: Record<BuildType, (props: { has: Has }) => ReactNode> = {
  saas: SaasSketch,
  marketplace: MarketplaceSketch,
  ecom: EcomSketch,
  mobile: MobileSketch,
  ai: AiSketch,
  automation: AutomationSketch,
  api: ApiSketch,
  desktop: DesktopSketch,
  portfolio: PortfolioSketch,
};

export function ScopeSketch({
  type,
  feats,
  platform = "both",
}: {
  type: BuildType | null;
  feats: readonly Feature[];
  platform?: Platform;
}) {
  const has: Has = (f) => feats.includes(f);
  const Sketch = type ? SKETCH[type] : null;
  const companion = type !== null && type !== "mobile" && has("mobile_feat");

  return (
    <PlatformContext.Provider value={platform}>
    <div data-light className="relative w-full" style={{ containerType: "inline-size" }} aria-hidden>
      <div style={{ fontSize: "2.3cqw" }}>
        {Sketch && type ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="relative"
            >
              <div className={companion ? "w-[80%]" : "w-full"}>
                <Sketch has={has} />
              </div>
              <Show when={companion} className="absolute right-0 bottom-[-0.8em] w-[18%]">
                <CompanionPhone type={type} />
              </Show>
            </motion.div>
          </AnimatePresence>
        ) : (
          <div className="flex aspect-[16/9] flex-col items-center justify-center rounded-[0.9em] border border-dashed border-white/20 text-center">
            <span className="text-[2em]" style={{ color: G }}>
              ✦
            </span>
            <span className="mt-[0.4em] text-[1em] font-semibold text-white">Pick a product type</span>
            <span className="mt-[0.2em] text-[0.8em] text-white/60">Your product is drawn here, piece by piece, as you choose.</span>
          </div>
        )}
      </div>
    </div>
    </PlatformContext.Provider>
  );
}
