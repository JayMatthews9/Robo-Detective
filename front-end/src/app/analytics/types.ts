export interface ChildrenMobileUsageEntry {
  categoryType: string;
  categoryValue: string;
  year: number;
  activity: string;
  usagePercent: number;
}

export interface ChildrenScreenTimeEntry {
  ageGroup: string;
  screenTime: string;
  count: number;
}

export interface ChartSegment {
  name: string;
  value: number;
  color: string;
}

export interface ChartData {
  cyberBullying: Record<string, ChartSegment[]>;
  inappropriateMaterial: Record<string, ChartSegment[]>;
}

export type HouseholdEntry = {
  state: string;
  With_Internet: number;
  Total_Households: number;
  With_Internet_Percentage: number;
};

export type YearData = {
  year: string;
  data: HouseholdEntry[];
};

export interface ChildrenMobileAccessEntry {
  categoryId: number;
  categoryType: string;
  categoryValue: string;
  year: number;
  accessPercentage: number;
}

export type ChildrenInternetUsageData = Record<string, ChildrenScreenTimeEntry[]>;

export interface MobileAccessData {
  [categoryType: string]: {
    [year: number]: ChildrenMobileAccessEntry[];
  };
}