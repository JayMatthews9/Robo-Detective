"use client";

import {
  Container,
  Text,
  Card,
  Combobox,
  InputBase,
  useCombobox,
  Flex,
  Button,
  Input,
  Grid,
  Paper,
  Radio,
  Group,
  Title,
  Divider,
} from "@mantine/core";
import classes from "../css/HeroTitle.module.css";
import { SideBar } from "../components/sideMenu";
import { HouseHouldInterntChart } from "../components/LineGraph";
import { useEffect, useState } from "react";
import { PieChartMockdata } from "../mockData/data";
import { PieChart } from "@mantine/charts";
import { ChildInternetUsageBarChart } from "../components/Charts/ChildInternetUsageBarChart";
import { ChildMobileUsageLineChart } from "../components/Charts/ChildMobileUsageLineChart";
import { IconRestore } from "@tabler/icons-react";
import {
  ChildMobileAccessRatesByCategoryStackChart,
  MobileAccessData,
} from "../components/Charts/ChildMobileAccessRatesByCategory";
import { useChild } from "../context/ChildContext";

// Jua Font
import { Jua } from "next/font/google";
import Link from "next/link";
const jua = Jua({ subsets: ["latin"], weight: "400" });

const years = Array.from(
  { length: Math.floor((2025 - 2009) / 2) + 1 },
  (_, i) => (2009 + i * 2).toString()
);

// types.ts
export interface ChildrenMobileUsageEntry {
  categoryType: string; // e.g., "Age", "Gender", "State"
  categoryValue: string; // e.g., "10–11 y/o"
  year: number;
  activity: string;
  usagePercent: number;
}

interface ChildrenScreenTimeEntry {
  ageGroup: string;
  screenTime: string;
  count: number;
}

interface ChartSegment {
  name: string;
  value: number;
  color: string;
}

interface ChartData {
  cyberBullying: Record<string, ChartSegment[]>;
  inappropriateMaterial: Record<string, ChartSegment[]>;
}

type HouseholdEntry = {
  state: string;
  With_Internet: number;
  Total_Households: number;
  With_Internet_Percentage: number;
};

type YearData = {
  year: string;
  data: HouseholdEntry[];
};

interface ChildrenMobileAccessEntry {
  year: number;
  stateID: string;
  stateName: string;
  withInternet: number;
  totalHouseholds: number;
  withInternetPercentage: number;
}

type ChildrenInternetUsageData = Record<string, ChildrenScreenTimeEntry[]>;

export default function analytics() {
  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const { childId, displayName, setChild, resetChild } = useChild();

  const pieChartCombobox = useCombobox({
    onDropdownClose: () => pieChartCombobox.resetSelectedOption(),
  });

  const [chartData, setChartData] = useState<ChartData>({
    cyberBullying: {},
    inappropriateMaterial: {},
  });
  const [selectedRegion, setSelectedRegion] = useState("Victoria");

  const options = Object.keys(PieChartMockdata).map((state) => (
    <Combobox.Option value={state} key={state}>
      {state}
    </Combobox.Option>
  ));

  const StartYearDropDown = useCombobox({
    onDropdownClose: () => StartYearDropDown.resetSelectedOption(),
  });
  const EndYearDropDown = useCombobox({
    onDropdownClose: () => EndYearDropDown.resetSelectedOption(),
  });

  const [StartYearDropDownValue, setStartYearDropDownValue] = useState<
    string | null
  >("2009");
  const [EndYearDropDownValue, setEndYearDropDownValue] = useState<
    string | null
  >("2025");

  const [appliedYearRange, setAppliedYearRange] = useState({
    from: 2009,
    to: 2025,
  });

  const stateAreaCombobox = useCombobox({
    onDropdownClose: () => stateAreaCombobox.resetSelectedOption(),
    onDropdownOpen: () => stateAreaCombobox.updateSelectedOptionIndex("active"),
  });

  const childInternetCombobox = useCombobox({
    onDropdownClose: () => stateAreaCombobox.resetSelectedOption(),
    onDropdownOpen: () => stateAreaCombobox.updateSelectedOptionIndex("active"),
  });

  const [selectedAreaStates, setSelectedAreaStates] = useState<string[]>([
    "Victoria",
  ]);

  const [householdData, setHouseholdData] = useState<YearData[]>([]);
  const [allStates, setAllStates] = useState<string[]>([]);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await fetch(`${API_URL}/analytics/online-safety`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: ChartData = await response.json();
        setChartData(data);
      } catch (error) {
        console.error("Failed to fetch chart data:", error);
      }
    };

    fetchChartData();
  }, []);

  const handleSubmit = async () => {
    if (StartYearDropDownValue && EndYearDropDownValue) {
      let from = Number(StartYearDropDownValue);
      let to = Number(EndYearDropDownValue);

      // Swap if from is greater than to
      if (from > to) {
        [from, to] = [to, from];
      }

      setAppliedYearRange({ from, to });

      try {
        const url = `${API_URL}/analytics/house-hould-internet?start_year=${from}&end_year=${to}`;
        const response = await fetch(url);

        if (!response.ok) {
          console.error("Fetch error, status:", response.status);
          return;
        }

        const data: YearData[] = await response.json();

        setHouseholdData(data);

        const statesSet = new Set<string>();
        data.forEach((yearEntry) => {
          yearEntry.data.forEach((entry) => {
            statesSet.add(entry.state);
          });
        });

        const statesArray = Array.from(statesSet).sort();
        setAllStates(statesArray);

        setSelectedAreaStates(["Victoria"]);
      } catch (error) {
        console.error("Error fetching analytics:", error);
      }
    }
  };
  useEffect(() => {
    handleSubmit();
  }, []);

  const StartYearDropDownOptions = years.map((year, index) => (
    <Combobox.Option
      onMouseOver={() => StartYearDropDown.selectOption(index)}
      value={year}
      key={year}
    >
      {year}
    </Combobox.Option>
  ));
  const EndYearDropDownOptions = years.map((year, index) => (
    <Combobox.Option
      onMouseOver={() => EndYearDropDown.selectOption(index)}
      value={year}
      key={year}
    >
      {year}
    </Combobox.Option>
  ));

  // Child Internet Usage
  const AGE_GROUP_ORDER = ["All", "5–8", "9–11", "12–14"];

  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>("All");
  const [childrenInternetUsageData, setChildrenInternetUsageData] =
    useState<ChildrenInternetUsageData | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `${API_URL}/analytics/children_internet_usage`
        );
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data: ChildrenInternetUsageData = await response.json();
        setChildrenInternetUsageData(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Extract age groups dynamically from fetched data
  const ageGroups = childrenInternetUsageData
    ? Object.keys(childrenInternetUsageData)
    : [];

  function aggregateAllAgeGroups(
    data: ChildrenInternetUsageData
  ): ChildrenInternetUsageData {
    // Collect all unique screenTime values
    const allScreenTimes = Array.from(
      new Set(
        Object.values(data)
          .flat()
          .map((entry) => entry.screenTime)
      )
    );

    // For each screenTime, sum counts from all age groups
    const aggregatedEntries = allScreenTimes.map((screenTime) => {
      const totalCount = Object.values(data)
        .flat()
        .filter((entry) => entry.screenTime === screenTime)
        .reduce((sum, entry) => sum + entry.count, 0);

      return {
        ageGroup: "All",
        screenTime,
        count: totalCount,
      };
    });

    return { All: aggregatedEntries };
  }

  // Child Mobile Usage

  const [mobileUsageData, setMobileUsageData] = useState<
    ChildrenMobileUsageEntry[]
  >([]);
  const [selectedGender, setSelectedGender] = useState<string | null>(null);
  const [selectedMobileAgeGroup, setSelectedMobileAgeGroup] = useState<
    string | null
  >(null);
  const [selectedMobileState, setSelectedMobileState] = useState<string | null>(
    null
  );

  const genderCombobox = useCombobox({
    onDropdownClose: () => genderCombobox.resetSelectedOption(),
  });
  const ageGroupCombobox = useCombobox({
    onDropdownClose: () => ageGroupCombobox.resetSelectedOption(),
  });
  const stateCombobox = useCombobox({
    onDropdownClose: () => stateCombobox.resetSelectedOption(),
  });

  useEffect(() => {
    async function fetchMobileUsageData() {
      try {
        const res = await fetch(
          `${API_URL}/analytics/children_mobile_usage_by_category`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const rawData = await res.json();

        // Normalize keys to match the expected type interface
        const normalizedData: ChildrenMobileUsageEntry[] = rawData.map(
          (entry: any) => ({
            categoryType: entry.CategoryType,
            categoryValue: entry.CategoryValue,
            year: entry.Year,
            activity: entry.Activity,
            usagePercent: entry.UsagePercent,
          })
        );

        setMobileUsageData(normalizedData);
      } catch (error) {
        console.error("Failed to fetch mobile usage data:", error);
      }
    }

    fetchMobileUsageData();
  }, []);

  // Hardcoded options:
  const genderOptions = ["Boys", "Girls"];
  const ageGroupOptions = ["6–9 y/o", "10–11 y/o", "12–13 y/o"];
  const stateOptions = ["ALL", "NSW/ACT", "QLD", "SA/NT", "VIC/TAS", "WA"];

  // Children’s Mobile Access Rates by Category
  const [radioValue, setRadioValue] = useState<string | null>(null);

  const [mobileAccessData, setMobileAccessData] =
    useState<MobileAccessData | null>(null);

  useEffect(() => {
    async function fetchMobileAccessData() {
      try {
        const res = await fetch(
          `${API_URL}/analytics/children_mobile_access_rates_by_category`
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: MobileAccessData = await res.json();
        setMobileAccessData(data);
      } catch (error) {
        console.error("Failed to fetch mobile access data:", error);
      }
    }
    fetchMobileAccessData();
  }, []);

  if (loading) return <div>Loading data...</div>;
  if (error) return <div>Error loading data: {error}</div>;

  return (
    <>
      <div style={{ display: "flex" }}>
        <SideBar />
        <main style={{ flex: 1, minWidth: 0 }}>
          <div className={classes.wrapper}>
            <Container className={classes.inner}>
              <Title className={`${classes.title} ${jua.className}`}>
                Analytics
              </Title>
            </Container>
            <Divider size="4px" color="roboTurquoise.5"/>
            
            <div className={classes.subtitle}>
              <p>
                How does your family fit into broader trends in Australia for technology usage? 
                It’s a question that everyone can relate to as we increasingly rely on technology. 
                On this page, you can see how your kids compare to the national average and get 
                an idea for why addressing online safety concerns is important.
              </p>
            </div>
            <br/>
            <div className={classes.paragraph}>
              <p>
                Bearing in mind that the internet is still a recent invention in the grand scheme 
                of things, its usage has exploded in the 21st century. Between 2009 and 2017, 
                the number of households with internet increased from around 72% to 87% - a 15% 
                increase in only 8 years. Based on this data, it’s predicted that now the number 
                is edging closer to 89% in 2025. It is almost guaranteed that when raising a child 
                in the modern world, they will have access to the internet.
              </p>
            </div>

            <Flex
              gap={{ base: "md", sm: "xl" }}
              justify="center"
              align="center"
              direction={{ base: "column", sm: "row" }}
              wrap="wrap"
            >
              <h3>Filter by Year</h3>
            </Flex>

            <Flex
              gap={{ base: "md", sm: "xl" }}
              justify="center"
              align="center"
              direction={{ base: "column", sm: "row" }}
              wrap="wrap"
              className={classes.inner}
              w="100%" // let it fill the row
            >
              <Combobox
                store={StartYearDropDown}
                withinPortal={false}
                onOptionSubmit={(val) => {
                  setStartYearDropDownValue(val);
                  StartYearDropDown.closeDropdown();
                }}
              >
                <Combobox.Target>
                  <InputBase
                    component="button"
                    type="button"
                    pointer
                    rightSection={<Combobox.Chevron />}
                    onClick={() => StartYearDropDown.toggleDropdown()}
                    rightSectionPointerEvents="none"
                    className={classes.comboboxButton}
                  >
                    {StartYearDropDownValue || (
                      <Input.Placeholder>Pick value</Input.Placeholder>
                    )}
                  </InputBase>
                </Combobox.Target>

                <Combobox.Dropdown>
                  <Combobox.Options>
                    {StartYearDropDownOptions}
                  </Combobox.Options>
                </Combobox.Dropdown>
              </Combobox>

              <Combobox
                store={EndYearDropDown}
                withinPortal={false}
                onOptionSubmit={(val) => {
                  setEndYearDropDownValue(val);
                  EndYearDropDown.closeDropdown();
                }}
              >
                <Combobox.Target>
                  <InputBase
                    component="button"
                    type="button"
                    pointer
                    rightSection={<Combobox.Chevron />}
                    onClick={() => EndYearDropDown.toggleDropdown()}
                    rightSectionPointerEvents="none"
                    className={classes.comboboxButton}
                  >
                    {EndYearDropDownValue || (
                      <Input.Placeholder>Pick value</Input.Placeholder>
                    )}
                  </InputBase>
                </Combobox.Target>

                <Combobox.Dropdown>
                  <Combobox.Options>{EndYearDropDownOptions}</Combobox.Options>
                </Combobox.Dropdown>
              </Combobox>

              <Button mb={10} radius="xl" onClick={handleSubmit}>
                Submit
              </Button>
            </Flex>

            {/* House Hold Internet Activity Line Chart */}
            <Container fluid maw={1200} mx="auto" className={classes.inner}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                  }}
                >
                  <Text size="xl" fw={700} mb="lg">
                    House Hold internet Activity
                  </Text>
                  <Flex justify="space-between" align="center" mb={20}>
                    <Text px={10}>Filter by state </Text>

                    <Combobox
                      store={stateAreaCombobox}
                      onOptionSubmit={(val) => {
                        setSelectedAreaStates([val]); // single select: just wrap val in array
                        stateAreaCombobox.closeDropdown();
                      }}
                      withinPortal={false}
                      disabled={allStates.length === 0}
                    >
                      <Combobox.Target>
                        <InputBase
                          component="button"
                          type="button"
                          pointer
                          rightSection={<Combobox.Chevron />}
                          onClick={() => stateAreaCombobox.toggleDropdown()}
                          rightSectionPointerEvents="none"
                          style={{ width: 200 }}
                        >
                          {selectedAreaStates[0] || (
                            <Input.Placeholder>
                              {allStates.length === 0
                                ? "Load data first by selecting years & submit"
                                : "Pick a state"}
                            </Input.Placeholder>
                          )}
                        </InputBase>
                      </Combobox.Target>

                      <Combobox.Dropdown>
                        <Combobox.Options>
                          {allStates.map((state) => (
                            <Combobox.Option key={state} value={state}>
                              {state}
                            </Combobox.Option>
                          ))}
                        </Combobox.Options>
                      </Combobox.Dropdown>
                    </Combobox>
                  </Flex>
                </div>

                {/* Pass backend fetched data and filters to your chart */}
                <HouseHouldInterntChart
                  states={
                    selectedAreaStates.includes("All")
                      ? ["All"] // <-- only this line should be shown
                      : selectedAreaStates
                  }
                  yearRange={appliedYearRange}
                  backendData={householdData}
                />
              </Card>
            </Container>

            <div className={classes.paragraph}>
              <p>
                When I, the author of this page, used the internet as a child, 
                it was on the family desktop computer, which was the single point 
                \of access to that transient world. Phones were the LAN lines that 
                sat idly on the wall.
              </p>
              <p>
                Of course, accessing the internet is easier than ever now, and many 
                children in primary school already have access to a mobile device – 
                whether they own it or use their parents’. This is a trend that has 
                grown across the country, and as such it’s obvious that internet usage 
                in children is here to stay.
              </p>
            </div>
            {/* Children’s Mobile Access Rates by Category */}
            <Container size={1400} style={{ marginTop: 40 }}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                  }}
                >
                  <Text size="xl" fw={700} mb="lg">
                    Children’s Mobile Access Rates by Category (WIP)
                  </Text>

                  <Flex justify="space-between" align="center" mb={20}>
                    <Radio.Group
                      name="categoryType"
                      label="Category Type"
                      withAsterisk
                      value={radioValue}
                      onChange={setRadioValue}
                    >
                      <Group mt="xs">
                        <Radio value="age" label="Age" />
                        <Radio value="all" label="All" />
                        <Radio value="gender" label="Gender" />
                        <Radio
                          value="state/territory"
                          label="State/Territory"
                        />
                      </Group>
                    </Radio.Group>
                  </Flex>
                </div>

                <ChildMobileAccessRatesByCategoryStackChart
                  data={mobileAccessData}
                  categoryType={
                    radioValue as "all" | "state/territory" | "age" | "gender"
                  }
                />
              </Card>
            </Container>

            <div className={classes.paragraph}>
              <p>
                That said, it doesn’t mean it’s a bad thing. In 2020, 
                of children aged 6-9 years old, these are the most popular 
                categories children used phones for: 
              </p>
              <ul>
                <li>67% to play games, </li>
                <li>57% to take videos or photos,</li>
                <li>42% to call friends and family.</li>
              </ul>
              <p>
                Gaming is one of the riskier activities for these children to 
                undertake on their phones, but otherwise, there is little 
                inherit risk to the other popular categories.
              </p>
              <p>
                However, for 12-13 year olds, the usage of apps and the sending and 
                receiving of texts are some of the top categories. It is these 
                activities in particular where online safety comes to play and 
                education is pivotal. For actors with malicious intent, such as 
                scammers, these are where they target vulnerable people for personal gain. 
              </p>
            </div>
            {/* Children’s Mobile Usage Rates by Category MultiLine Chart */}
            <Container size={1400} className={classes.inner}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                  }}
                >
                  <Text size="xl" fw={700} mb="lg">
                    Children’s Mobile Usage Rates by Category (WIP)
                  </Text>

                  <Flex justify="space-between" align="center" mb={20}>
                    <Text px={10}>Filter by:</Text>

                    <Flex justify="space-between" align="center" gap={10}>
                      {/* Gender Filter */}
                      <Combobox
                        store={genderCombobox}
                        onOptionSubmit={(val) => {
                          setSelectedGender(val);
                          genderCombobox.closeDropdown();
                        }}
                        withinPortal={false}
                        disabled={!genderOptions.length}
                      >
                        <Combobox.Target>
                          <InputBase
                            component="button"
                            type="button"
                            pointer
                            rightSection={<Combobox.Chevron />}
                            onClick={() => genderCombobox.toggleDropdown()}
                            rightSectionPointerEvents="none"
                            style={{ width: 180 }}
                          >
                            {selectedGender || (
                              <Input.Placeholder>
                                Select gender
                              </Input.Placeholder>
                            )}
                          </InputBase>
                        </Combobox.Target>

                        <Combobox.Dropdown>
                          <Combobox.Options>
                            {genderOptions.map((gender) => (
                              <Combobox.Option key={gender} value={gender}>
                                {gender}
                              </Combobox.Option>
                            ))}
                          </Combobox.Options>
                        </Combobox.Dropdown>
                      </Combobox>

                      {/* Age Group Filter */}
                      <Combobox
                        store={ageGroupCombobox}
                        onOptionSubmit={(val) => {
                          setSelectedMobileAgeGroup(val);
                          ageGroupCombobox.closeDropdown();
                        }}
                        withinPortal={false}
                        disabled={!ageGroupOptions.length}
                      >
                        <Combobox.Target>
                          <InputBase
                            component="button"
                            type="button"
                            pointer
                            rightSection={<Combobox.Chevron />}
                            onClick={() => ageGroupCombobox.toggleDropdown()}
                            rightSectionPointerEvents="none"
                            style={{ width: 180 }}
                          >
                            {selectedMobileAgeGroup || (
                              <Input.Placeholder>
                                Select age group
                              </Input.Placeholder>
                            )}
                          </InputBase>
                        </Combobox.Target>

                        <Combobox.Dropdown>
                          <Combobox.Options>
                            {ageGroupOptions.map((ageGroup) => (
                              <Combobox.Option key={ageGroup} value={ageGroup}>
                                {ageGroup}
                              </Combobox.Option>
                            ))}
                          </Combobox.Options>
                        </Combobox.Dropdown>
                      </Combobox>

                      {/* State Filter */}
                      <Combobox
                        store={stateCombobox}
                        onOptionSubmit={(val) => {
                          setSelectedMobileState(val);
                          stateCombobox.closeDropdown();
                        }}
                        withinPortal={false}
                        disabled={!stateOptions.length}
                      >
                        <Combobox.Target>
                          <InputBase
                            component="button"
                            type="button"
                            pointer
                            rightSection={<Combobox.Chevron />}
                            onClick={() => stateCombobox.toggleDropdown()}
                            rightSectionPointerEvents="none"
                            style={{ width: 180 }}
                          >
                            {selectedMobileState || (
                              <Input.Placeholder>
                                Select state
                              </Input.Placeholder>
                            )}
                          </InputBase>
                        </Combobox.Target>

                        <Combobox.Dropdown>
                          <Combobox.Options>
                            {stateOptions.map((state) => (
                              <Combobox.Option key={state} value={state}>
                                {state}
                              </Combobox.Option>
                            ))}
                          </Combobox.Options>
                        </Combobox.Dropdown>
                      </Combobox>

                      {/* Reset Filters */}
                      <Button
                        justify="center"
                        variant="default"
                        size="xs"
                        onClick={() => {
                          setSelectedGender(null);
                          setSelectedMobileAgeGroup(null);
                          setSelectedMobileState(null);
                        }}
                        title="Reset filters"
                      >
                        <IconRestore size={14} />
                      </Button>
                    </Flex>
                  </Flex>
                </div>

                {/* Pass selected filters as props here */}
                <ChildMobileUsageLineChart
                  data={mobileUsageData}
                  selectedGender={selectedGender}
                  selectedAgeGroup={selectedMobileAgeGroup}
                  selectedState={selectedMobileState}
                />
              </Card>
            </Container>

            <div className={classes.paragraph}>
              <p>
                So, how does your child compare? Where do they spend most of their time?
              </p>
              <p>
                You can use the filter dropdown below to filter for the age group of your 
                child, and see where they fit in. If they spend considerable time on devices 
                – that’s okay. Regulating this digital time is now a part of growing up – 
                and this is where helping them understand that each hour spent online is 
                another where safety concerns come into consideration.
              </p>
            </div>

            {/* Children’s Weekly Mobile Use by Hours Bar Chart */}
            <Container size={1400} className={classes.inner}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                  }}
                >
                  <Text size="xl" fw={700} mb="lg">
                    Children’s Weekly Mobile Use by Hours
                  </Text>
                  <Flex justify="space-between" align="center" mb={20}>
                    <Text px={10}>Filter by age group </Text>

                    <Combobox
                      store={childInternetCombobox}
                      onOptionSubmit={(val) => {
                        setSelectedAgeGroup(val);
                        childInternetCombobox.closeDropdown();
                      }}
                      withinPortal={false}
                      disabled={!childrenInternetUsageData}
                    >
                      <Combobox.Target>
                        <InputBase
                          component="button"
                          type="button"
                          pointer
                          rightSection={<Combobox.Chevron />}
                          onClick={() => childInternetCombobox.toggleDropdown()}
                          rightSectionPointerEvents="none"
                          style={{ width: 200 }}
                        >
                          {selectedAgeGroup || (
                            <Input.Placeholder>
                              Pick an age group
                            </Input.Placeholder>
                          )}
                        </InputBase>
                      </Combobox.Target>

                      <Combobox.Dropdown>
                        <Combobox.Options>
                          {AGE_GROUP_ORDER.map((ageGroup) => (
                            <Combobox.Option key={ageGroup} value={ageGroup}>
                              {ageGroup}
                            </Combobox.Option>
                          ))}
                        </Combobox.Options>
                      </Combobox.Dropdown>
                    </Combobox>
                  </Flex>
                </div>

                {childrenInternetUsageData && selectedAgeGroup && (
                  <ChildInternetUsageBarChart
                    data={
                      selectedAgeGroup === "All"
                        ? aggregateAllAgeGroups(childrenInternetUsageData)
                        : {
                            [selectedAgeGroup]:
                              childrenInternetUsageData[selectedAgeGroup],
                          }
                    }
                  />
                )}
              </Card>
            </Container>

            <div className={classes.paragraph}>
              <p>
                Primarily, some of the biggest threats children are exposed to are 
                inappropriate content and cyberbullying. AI only accentuates this by 
                aiding the production of this content to some bad actor’s end. The 
                issue is that without education on online safety of all kinds, these 
                issues become more of a concern. That said, as you can see with the 
                pie graph below, most children don’t report any serious instances for 
                these kinds of concerns. Yet, the chance is there, and children need 
                to be aware.
              </p>
            </div>
            {/* Online Safety Concerns by Type Pie Chart */}
            <Container size={1400} className={classes.inner}>
              <Card shadow="sm" padding="lg" radius="md" withBorder>
                {/* Header */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 20,
                  }}
                >
                  <Text size="xl" fw={700} mb="lg">
                    Online Safety Concerns by Type
                  </Text>
                  <Flex justify="space-between" align="center" mb={20}>
                    <Text px={10}>Filter by state </Text>
                    <Combobox
                      store={pieChartCombobox}
                      withinPortal={false}
                      onOptionSubmit={(val) => {
                        setSelectedRegion(val);
                        pieChartCombobox.closeDropdown();
                      }}
                    >
                      <Combobox.Target>
                        <InputBase
                          component="button"
                          type="button"
                          pointer
                          rightSection={<Combobox.Chevron />}
                          onClick={() => pieChartCombobox.toggleDropdown()}
                          rightSectionPointerEvents="none"
                          style={{ width: 200 }}
                        >
                          {selectedRegion || (
                            <Input.Placeholder>Pick value</Input.Placeholder>
                          )}
                        </InputBase>
                      </Combobox.Target>

                      <Combobox.Dropdown>
                        <Combobox.Options>{options}</Combobox.Options>
                      </Combobox.Dropdown>
                    </Combobox>
                  </Flex>
                </div>

                {/* Two-column Grid layout */}
                <Grid gutter="md" grow>
                  {/* Left-hand side (Inappropriate content %) */}
                  <Grid.Col span={6}>
                    <Card shadow="sm" padding="lg" radius="md">
                      <Flex direction="column" align="center">
                        <Text
                          component="h3"
                          size="lg"
                          fw={700}
                          mb="md"
                          ta="center"
                        >
                          Inappropriate content %
                        </Text>

                        {chartData.inappropriateMaterial &&
                        chartData.inappropriateMaterial[selectedRegion] &&
                        chartData.inappropriateMaterial[selectedRegion].length >
                          0 ? (
                          <PieChart
                            size={300}
                            withTooltip
                            tooltipDataSource="segment"
                            mx="auto"
                            withLabelsLine={false}
                            labelsPosition="inside"
                            labelsType="percent"
                            withLabels
                            data={
                              chartData.inappropriateMaterial[selectedRegion]
                            }
                          />
                        ) : (
                          <Paper
                            p="lg"
                            radius="xl"
                            shadow="sm"
                            style={{
                              height: 300,
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            <Text c="red.4" size="lg" fw={500}>
                              No data available for the selected option.
                            </Text>
                          </Paper>
                        )}
                      </Flex>
                    </Card>
                  </Grid.Col>

                  {/* Right-hand side (Cyber Bullying %) */}
                  <Grid.Col span={6}>
                    <Card shadow="sm" padding="lg" radius="md">
                      <Flex direction="column" align="center">
                        <Text
                          component="h3"
                          size="lg"
                          fw={700}
                          mb="md"
                          ta="center"
                        >
                          Cyber Bullying %
                        </Text>

                        {chartData.cyberBullying &&
                        chartData.cyberBullying[selectedRegion] &&
                        chartData.cyberBullying[selectedRegion].length > 0 ? (
                          <PieChart
                            size={300}
                            withTooltip
                            tooltipDataSource="segment"
                            mx="auto"
                            withLabelsLine={false}
                            labelsPosition="inside"
                            labelsType="percent"
                            withLabels
                            data={chartData.cyberBullying[selectedRegion]}
                          />
                        ) : (
                          <Paper
                            p="lg"
                            radius="xl"
                            shadow="sm"
                            style={{
                              height: 300,
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                            }}
                          >
                            <Text c="red.4" size="lg" fw={500}>
                              No data available for the selected option.
                            </Text>
                          </Paper>
                        )}
                      </Flex>
                    </Card>
                  </Grid.Col>
                </Grid>
              </Card>
              <div className={classes.paragraph}>
                <p>
                  For parents, their awareness helps protect children and raise awareness. 
                  Good habits can be practiced, and we encourage trying Robo Detective’s 
                  lessons yourself before seeing how your children fare with the modules. 
                  General tips accompany questions so that you learn as you go, and slowly 
                  you can build up your awareness and skill at identifying these risks.
                </p>
              </div>
              <div className={classes.dashboardButton}>
                <Button
                  size="lg"
                  component={Link}
                  href="/dashBoard"
                  radius="md"
                  variant="filled"
                  color="roboBlue.5"
                >
                  To Dashboard
              </Button>
              </div>
            </Container>
          </div>
        </main>
      </div>
    </>
  );
}
