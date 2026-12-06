"use client";
import { useEffect, useState } from "react";
export default function PrivacyNotice() {
 const [visible,setVisible] = useState(false);
 useEffect(() => { try { setVisible(localStorage.getItem("portfolio-privacy-notice") !== "dismissed"); } catch { setVisible(true); } }, []);
 if (!visible) return null;
 return <aside role="region" aria-label="Privacy notice" className="fixed inset-x-3 bottom-3 z-[250] mx-auto max-w-3xl rounded-xl border border-line bg-raised p-4 shadow-2xl sm:inset-x-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
  <div><p className="font-semibold text-ink">Privacy notice</p><p className="mt-1 text-sm leading-6 text-mist">This portfolio uses essential browser storage for site preferences. No advertising or analytics cookies are enabled.</p><p className="mt-1 text-xs"><a className="text-accent-ink underline" href="/privacy">Privacy policy</a></p></div>
  <button type="button" onClick={() => { try { localStorage.setItem("portfolio-privacy-notice","dismissed"); } finally { setVisible(false); } }} className="mt-3 min-h-10 shrink-0 rounded-lg bg-accent px-4 text-sm font-semibold text-black sm:mt-0">Got it</button>
 </aside>;
}