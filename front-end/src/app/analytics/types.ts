/**
 * @fileoverview Shared TypeScript interfaces and types for the Robo Detective
 * analytics module. These describe the data structures returned by the API
 * endpoints and consumed by visual components such as charts and tables.
 *
 * @remarks
 * These types are used across various hooks and visualization components,
 * including {@link useAnalyticsData}. They mirror the shape of JSON payloads
 * returned by the backend `/analytics` endpoints, ensuring consistent typing
 * and predictable transformations.
 */

/**
 * Represents a single data entry describing children’s mobile usage activity.
 */
export interface ChildrenMobileUsageEntry {
  categoryType: string;
  categoryValue: string;
  year: number;
  activity: string;
  usagePercent: number;
}

/**
 * Represents a single record of children’s screen time usage.
 */
export interface ChildrenScreenTimeEntry {
  ageGroup: string;
  screenTime: string;
  count: number;
}

/**
 * Represents a segment of a chart (e.g., for a pie or bar chart).
 */
export interface ChartSegment {
  name: string;
  value: number;
  color: string;
}

/**
 * Aggregated chart data grouped by category (e.g., by state or year).
 */
export interface ChartData {
  cyberBullying: Record<string, ChartSegment[]>;
  inappropriateMaterial: Record<string, ChartSegment[]>;
}

/**
 * Represents household internet connectivity data for a single state and year.
 */
export type HouseholdEntry = {
  state: string;
  With_Internet: number;
  Total_Households: number;
  With_Internet_Percentage: number;
};

/**
 * Represents all household connectivity data for a given year.
 */
export type YearData = {
  year: string;
  data: HouseholdEntry[];
};

/**
 * Represents a single record of children’s mobile access rate by category.
 */
export interface ChildrenMobileAccessEntry {
  categoryId: number;
  categoryType: string;
  categoryValue: string;
  year: number;
  accessPercentage: number;
}

/**
 * Data structure for children’s internet usage, grouped by state or age range.
 *
 * @example
 * ```ts
 * {
 *   "Victoria": [
 *     { ageGroup: "8–11", screenTime: "1–2 hours", count: 200 },
 *     { ageGroup: "12–14", screenTime: "3–4 hours", count: 150 }
 *   ]
 * }
 * ```
 */
export type ChildrenInternetUsageData = Record<string, ChildrenScreenTimeEntry[]>;

/**
 * Represents mobile access data organized by category and year.
 *
 * @example
 * ```ts
 * {
 *   "Gender": {
 *     2021: [
 *       { categoryType: "Gender", categoryValue: "Male", accessPercentage: 85 },
 *       { categoryType: "Gender", categoryValue: "Female", accessPercentage: 82 }
 *     ]
 *   }
 * }
 * ```
 */
export interface MobileAccessData {
  [categoryType: string]: {
    [year: number]: ChildrenMobileAccessEntry[];
  };
}