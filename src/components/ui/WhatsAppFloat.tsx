"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-ping rounded-full bg-emerald-500/35 motion-reduce:hidden"
      />
      <Link
        href="https://wa.me/971502998347"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with GTCGlobal on WhatsApp"
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform duration-200 hover:scale-110 hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
      </Link>
    </div>
  );
}
