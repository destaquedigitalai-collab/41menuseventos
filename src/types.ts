/**
 * Types for the 41 Menus Premium Commercial Proposal App
 */

export interface FigmaSpec {
  layoutDescription: string;
  elementDistribution: string;
  titleSpecs: string;
  suggestedImages: string[];
  suggestedIcons: string[];
  colorsAndHighlights: string;
  visualHierarchy: string;
  canvaFigmaSteps: string[];
}

export interface ProposalPage {
  id: number;
  title: string;
  subtitle?: string;
  originalText: string[];
  highlights?: string[];
  sectionType: "home" | "structure" | "logistics" | "benefits" | "packages" | "payment";
  figmaSpec: FigmaSpec;
}

export interface GuestCount {
  adults: number;
  juniors: number; // 6 to 12 years (pays half in package libre)
  infants: number; // up to 5 years (free)
}

export interface QuoteSimulation {
  packageType: "pizza" | "libre";
  pizzaCount: number; // For package by pizza
  guests: GuestCount; // For package libre
  whatsappMessage: string;
  totalCost: number;
}
