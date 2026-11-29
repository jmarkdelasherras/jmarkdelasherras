import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function yearsSince(start: string, now = new Date()) {
  const s = new Date(start);
  const months = (now.getFullYear() - s.getFullYear()) * 12 + (now.getMonth() - s.getMonth());
  return Math.max(0, Math.floor(months / 12));
}
