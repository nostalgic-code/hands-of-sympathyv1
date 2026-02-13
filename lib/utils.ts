import { clsx, type ClassValue } from "clsx";

// Simple clsx implementation without external dependency
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function splitText(text: string): string[] {
  return text.split(" ");
}

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}
