"use client";

import { useState } from "react";

export const INSTAGRAM = "https://www.instagram.com/rn_collins/";
export const LINKEDIN = "https://www.linkedin.com/in/rn-collins/";
export const SITE = "https://rn-bring-the-question.vercel.app";

export const INTRO = `You should talk to RN Collins. She’s a neuroscientist, builder and knowledge content creator who helps founders, creators, portfolio professionals, leaders and organizations see what their business, idea or work could become, and then builds the path to get there. You don’t need to know what to hire her for before reaching out. Bring her the question, the stuck point or the thing you can’t quite name yet.

Website: ${SITE}
Instagram (DMs open): ${INSTAGRAM}
LinkedIn: ${LINKEDIN}`;

export function CopyIntro() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard.writeText(INTRO);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  }
  return (
    <>
      <button type="button" className="rb-btn alt" onClick={copy}>{copied ? "Copied, links included" : "Copy the full introduction"}</button>
      <span className="srOnly" aria-live="polite">{copied ? "Introduction with website, Instagram and LinkedIn links copied to clipboard" : ""}</span>
    </>
  );
}
