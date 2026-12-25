"use client";

import { usePathname } from "next/navigation";
import { DemoChatbot, type DemoChatbotConfig } from "@/components/crm/chatbot";

const CONFIG: DemoChatbotConfig = {
  brand: "Marlowe Studio",
  basePath: "/salon-demo",
  assistantName: "Sloane",
  roleLabel: "Studio AI",
  launcherLabel: "Ask Sloane",
  headline: "Great hair starts with a good question.",
  greeting:
    "I'm Sloane, Marlowe's front-desk assistant. Ask about cuts, colour, pricing, deposits or hours, or hold a chair in the funnel.",
  placeholder: "Ask about cuts, colour, deposits or hours…",
  accent: "#7a614a",
  launcherBg: "#1f1c19",
  funnelCta: { label: "Hold my chair", href: "/funnel" },
  suggestions: [
    {
      prompt: "How much is balayage?",
      reply:
        "Balayage & Gloss starts at $240 and takes about 2 hours. A High-Shine Gloss Toner is $55 and a Bond Repair Treatment is $45 if you'd like to add them. Your colourist confirms the exact quote at the mirror consult before anything starts.",
      followUps: ["How do deposits work?", "How should I prep for colour?"],
      action: { label: "Estimate my visit", href: "/funnel" },
    },
    {
      prompt: "Do you cut curly and coily hair?",
      reply:
        "Yes. Every Marlowe stylist is texture-trained, and Imani leads dedicated 2C–4C dry sculpt blocks. The Curly & Coily Dry Sculpt is $140 for about 75 minutes, and pricing is gender-neutral, based on chair time and craft.",
      followUps: ["See the service menu", "Book a chair"],
      action: { label: "Pick my stylist", href: "/funnel" },
    },
    {
      prompt: "How do booking deposits work?",
      reply:
        "A live studio chair holds a refundable 25% deposit (minimum $35), applied to your total at checkout. You can reschedule free up to 24 hours before via SMS. This is a demo, so nothing is actually charged.",
      followUps: ["What are your hours?", "Can I call the studio?"],
      action: { label: "Reserve a chair", href: "/funnel" },
    },
  ],
  intents: [
    {
      id: "pricing",
      keywords: [
        "price", "pricing", "cost", "how much", "rates", "quote", "estimate",
        "budget", "afford", "package", "packages", "add-on", "addon", "gloss",
      ],
      reply:
        "Menu starting prices: Textured Crop & Skin Fade $78, Executive Cut & Beard Sculpt $105, Signature Tailored Cut $115, Curly & Coily Dry Sculpt $140, Balayage & Gloss $240, Botanical Keratin Smoothing $280 and Full Custom Colour $295. Add-ons run $35–$55.",
      followUps: ["How do deposits work?", "Tell me about colour"],
      action: { label: "Build my estimate", href: "/funnel" },
    },
    {
      id: "services",
      keywords: [
        "service", "services", "menu", "cut", "haircut", "colour", "color",
        "highlights", "keratin", "smoothing", "beard", "fade", "scalp", "bond",
        "toner", "treatment", "offer",
      ],
      reply:
        "We do precision dry cuts, textured crops and fades, beard sculpting, balayage, full custom colour, botanical keratin smoothing, and warm scalp & bond reset treatments. Colour is low-tox and ammonia-free, and each visit begins with a ten-minute mirror consult.",
      followUps: ["How much is balayage?", "Do you cut curly hair?"],
      action: { label: "Choose a service", href: "/funnel" },
    },
    {
      id: "booking",
      keywords: [
        "book", "booking", "appointment", "schedule", "availability", "available",
        "reserve", "chair", "slot", "opening", "stylist", "new client", "first visit",
        "this week", "weekend", "saturday",
      ],
      reply:
        "Booking takes about a minute: pick a service, a stylist and a time, and we'll text a colour-prep card with your deposit link. We're accepting new clients, and weekends fill first, so book early if you can.",
      followUps: ["How do deposits work?", "Where are you located?"],
      action: { label: "Hold my chair", href: "/funnel" },
    },
    {
      id: "location",
      keywords: [
        "where", "location", "locations", "address", "hours", "open", "close",
        "williamsburg", "brooklyn", "austin", "directions", "parking", "near",
      ],
      reply:
        "Two studios: 118 Wythe Ave, Suite 2B in Williamsburg, Brooklyn, and 1704 E. Cesar Chavez St in Austin. Hours are Tue–Sun, 9 AM – 8 PM.",
      followUps: ["How do I book?", "Can I call the studio?"],
    },
    {
      id: "faq",
      keywords: [
        "deposit", "cancel", "cancellation", "reschedule", "refund", "prep",
        "prepare", "arrive", "curly", "coily", "texture", "formula", "quiet",
        "balayage", "fine hair",
      ],
      reply:
        "Deposits are refundable, 25% with a $35 minimum, and rescheduling is free up to 24 hours ahead. For balayage, arrive with clean, dry hair styled as you normally wear it, and skip heavy oils and root sprays. We save a Formula Card for every client, and you can request a Quiet Chair when you book.",
      followUps: ["Do you cut curly hair?", "Book a chair"],
      action: { label: "Reserve with deposit", href: "/funnel" },
    },
    {
      id: "human",
      keywords: [
        "human", "person", "call", "phone", "number", "speak", "talk", "text",
        "email", "contact", "front desk", "real person", "staff", "agent",
      ],
      reply:
        "The front desk is at (718) 555-0164 or chair@marlowe-demo.example, open Tue–Sun 9 AM – 8 PM. This is a concept demo, so no real calls or texts go out.",
      followUps: ["How do I book?", "What are your hours?"],
    },
  ],
  fallbackReply:
    "I can help with the service menu, pricing, booking, deposits, colour prep, locations and hours. Try “How much is a cut and beard sculpt?” or “How should I prep for balayage?”, or hold a chair in the funnel.",
};

export function SiteChatbot() {
  const pathname = usePathname();
  return <DemoChatbot config={CONFIG} pathname={pathname} />;
}
