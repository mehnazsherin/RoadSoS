import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes without conflicts.
 * Usage: cn("text-sm", isActive && "font-bold", className)
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a date string to a readable short format.
 * e.g. "2026-07-31T14:42:01Z" → "14:42 IST"
 */
export function formatTime(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
}

/**
 * Map SeverityLevel to Tailwind color tokens.
 */
export function getSeverityColorClass(severity: string): string {
  switch (severity.toUpperCase()) {
    case "CRITICAL":
      return "bg-rose-100 text-rose-700 border-rose-200";
    case "HIGH":
      return "bg-amber-100 text-amber-700 border-amber-200";
    case "MODERATE":
      return "bg-yellow-100 text-yellow-700 border-yellow-200";
    case "LOW":
      return "bg-green-100 text-green-700 border-green-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

/**
 * Map incident status to badge color tokens.
 */
export function getStatusColorClass(status: string): string {
  switch (status.toUpperCase()) {
    case "DISPATCHED":
      return "bg-cyan-100 text-cyan-800 border-cyan-200";
    case "EN_ROUTE":
      return "bg-teal-100 text-teal-800 border-teal-200";
    case "ON_SCENE":
      return "bg-indigo-100 text-indigo-800 border-indigo-200";
    case "RESOLVED":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    default:
      return "bg-slate-100 text-slate-600 border-slate-200";
  }
}
