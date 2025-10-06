import { useState, useEffect } from "react";
import { ChartData, ChildrenInternetUsageData, ChildrenMobileUsageEntry, MobileAccessData, YearData } from "../types";

const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export function useAnalyticsData() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Household data
  const [householdData, setHouseholdData] = useState<YearData[]>([]);
  const [allStates, setAllStates] = useState<string[]>([]);
  const [selectedAreaStates, setSelectedAreaStates] = useState<string[]>(["Victoria"]);
  const [appliedYearRange, setAppliedYearRange] = useState({ from: 2009, to: 2025 });

  // Online safety data
  const [chartData, setChartData] = useState<ChartData>({
    cyberBullying: {},
    inappropriateMaterial: {},
  });
  const [selectedRegion, setSelectedRegion] = useState("Victoria");

  // Children internet usage
  const [childrenInternetUsageData, setChildrenInternetUsageData] = useState<ChildrenInternetUsageData | null>(null);
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>("All");

  // Mobile usage data
  const [mobileUsageData, setMobileUsageData] = useState<ChildrenMobileUsageEntry[]>([]);
  const [selectedGender, setSelectedGender] = useState<string | null>(null);
  const [selectedMobileAgeGroup, setSelectedMobileAgeGroup] = useState<string | null>(null);
  const [selectedMobileState, setSelectedMobileState] = useState<string | null>(null);

  // Mobile access data
  const [mobileAccessData, setMobileAccessData] = useState<MobileAccessData | null>(null);
  const [radioValue, setRadioValue] = useState<string | null>("All");

  useEffect(() => {
    async function fetchAllData() {
      try {
        // Fetch online safety data
        const safetyRes = await fetch(`${API_URL}/analytics/online-safety`);
        if (safetyRes.ok) {
          const data: ChartData = await safetyRes.json();
          setChartData(data);
        }

        // Fetch children internet usage
        const usageRes = await fetch(`${API_URL}/analytics/children_internet_usage`);
        if (usageRes.ok) {
          const data: ChildrenInternetUsageData = await usageRes.json();
          setChildrenInternetUsageData(data);
        }

        // Fetch mobile usage data
        const mobileRes = await fetch(`${API_URL}/analytics/children_mobile_usage_by_category`);
        if (mobileRes.ok) {
          const rawData = await mobileRes.json();
          console.log("Mobile usage raw data:", rawData);
          const normalizedData: ChildrenMobileUsageEntry[] = rawData.map((entry: any) => ({
            categoryType: entry.categoryType,
            categoryValue: entry.categoryValue,
            year: entry.year,
            activity: entry.activity,
            usagePercent: entry.usagePercent,
          }));
          console.log("Mobile usage normalized:", normalizedData);
          setMobileUsageData(normalizedData);
        }

        // Fetch mobile access data
        const accessRes = await fetch(`${API_URL}/analytics/children_mobile_access_rates_by_category`);
        if (accessRes.ok) {
          const data: MobileAccessData = await accessRes.json();
          setMobileAccessData(data);
        }

        // Fetch initial household data
        const householdRes = await fetch(`${API_URL}/analytics/house-hould-internet?start_year=2009&end_year=2025`);
        if (householdRes.ok) {
          const data: YearData[] = await householdRes.json();
          setHouseholdData(data);
          
          const statesSet = new Set<string>();
          data.forEach((yearEntry) => {
            yearEntry.data.forEach((entry) => {
              statesSet.add(entry.state);
            });
          });
          setAllStates(Array.from(statesSet).sort());
        }

      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }

    fetchAllData();
  }, []);

  const fetchHouseholdData = async (from: number, to: number) => {
    try {
      const url = `${API_URL}/analytics/house-hould-internet?start_year=${from}&end_year=${to}`;
      const response = await fetch(url);
      if (!response.ok) return;

      const data: YearData[] = await response.json();
      setHouseholdData(data);

      const statesSet = new Set<string>();
      data.forEach((yearEntry) => {
        yearEntry.data.forEach((entry) => {
          statesSet.add(entry.state);
        });
      });
      setAllStates(Array.from(statesSet).sort());
      setSelectedAreaStates(["Victoria"]);
    } catch (error) {
      console.error("Error fetching household data:", error);
    }
  };

  return {
    loading,
    error,
    household: {
      householdData,
      allStates,
      selectedAreaStates,
      setSelectedAreaStates,
      appliedYearRange,
      setAppliedYearRange,
      fetchHouseholdData,
    },
    onlineSafety: {
      chartData,
      selectedRegion,
      setSelectedRegion,
    },
    weeklyUsage: {
      childrenInternetUsageData,
      selectedAgeGroup,
      setSelectedAgeGroup,
    },
    mobileUsage: {
      mobileUsageData,
      selectedGender,
      setSelectedGender,
      selectedMobileAgeGroup,
      setSelectedMobileAgeGroup,
      selectedMobileState,
      setSelectedMobileState,
    },
    mobileAccess: {
      mobileAccessData,
      radioValue,
      setRadioValue,
    },
  };
}