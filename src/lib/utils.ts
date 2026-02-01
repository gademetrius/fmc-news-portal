import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { format, parse } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// The specific format our scraper outputs
const BRAZILIAN_DATE_FORMAT = "dd/MM/yyyy 'às' HH'h'mm";

/**
 * Parses a date string in the Brazilian format "dd/MM/yyyy 'às' HH'h'mm".
 * @param dateString - The date string to parse.
 * @returns A Date object.
 */
function parseBrazilianDate(dateString: string): Date {
  return parse(dateString, BRAZILIAN_DATE_FORMAT, new Date(), { locale: ptBR });
}

/**
 * Formats a given date into a more readable string.
 * It now correctly handles the custom Brazilian date format from the scraper.
 * E.g., "21/05/2024 às 14h30" becomes "21 de maio de 2024".
 * @param date - The date to format (string in Brazilian format or a Date object).
 * @returns A formatted date string.
 */
export function formatDate(date: string | Date): string {
  let dateObj: Date;

  if (typeof date === 'string') {
    // If it's a string, we assume it's in our custom format and parse it.
    dateObj = parseBrazilianDate(date);
  } else {
    // If it's already a Date object, we use it directly.
    dateObj = date;
  }

  // Check if the date is valid before formatting
  if (isNaN(dateObj.getTime())) {
    console.error("Invalid date provided to formatDate:", date);
    return "Data inválida";
  }

  return format(dateObj, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
}
