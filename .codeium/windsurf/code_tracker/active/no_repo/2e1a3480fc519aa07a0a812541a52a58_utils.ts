¦import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
¦2?file:///c:/Users/Ethan/CascadeProjects/gen-fei/src/lib/utils.ts