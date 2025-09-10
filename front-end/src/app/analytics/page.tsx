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
  Pill,
  PillsInput,
  Group,
  CheckIcon,
  Input,
  Grid,
  Paper,
} from "@mantine/core";
import classes from "../css/HeroTitle.module.css";
import { SideBar } from "../components/sideMenu";
import { HouseHouldInterntChart } from "../components/LineGraph";
import { useEffect, useState } from "react";
import { PieChartMockdata } from "../mockData/data";
import { PieChart } from "@mantine/charts";

const years = Array.from(
  { length: Math.floor((2017 - 2009) / 2) + 1 },
  (_, i) => (2009 + i * 2).toString()
);

const ITEMS_LIMIT = 3;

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

export default function analytics() {
  const pieChartCombobox = useCombobox({
    onDropdownClose: () => pieChartCombobox.resetSelectedOption(),
  });

  const [chartData, setChartData] = useState<ChartData>({
    cyberBullying: {},
    inappropriateMaterial: {},
  });
  const [selectedRegion, setSelectedRegion] = useState("New South Wales");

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
  >("2015");

  const [appliedYearRange, setAppliedYearRange] = useState({
    from: 2020,
    to: 2022,
  });

  const stateAreaCombobox = useCombobox({
    onDropdownClose: () => stateAreaCombobox.resetSelectedOption(),
    onDropdownOpen: () => stateAreaCombobox.updateSelectedOptionIndex("active"),
  });

  const [selectedAreaStates, setSelectedAreaStates] = useState<string[]>([
    "All",
  ]);
  const [householdData, setHouseholdData] = useState<YearData[]>([]);
  const [allStates, setAllStates] = useState<string[]>([]);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await fetch(
          "https://api.robo-detective.me/api/analytics/online-safety"
        );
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
        const url = `https://api.robo-detective.me/api/analytics/house-hould-internet?start_year=${from}&end_year=${to}`;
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

        setSelectedAreaStates(["All"]);
      } catch (error) {
        console.error("Error fetching analytics:", error);
      }
    }
  };

  const handleValueAreaSelect = (val: string) => {
    if (val === "All") {
      setSelectedAreaStates(["All"]);
      return;
    }

    let newSelected = [...selectedAreaStates];
    if (newSelected.includes("All")) {
      newSelected = [];
    }

    if (newSelected.includes(val)) {
      newSelected = newSelected.filter((v) => v !== val);
    } else {
      if (newSelected.length < ITEMS_LIMIT) {
        newSelected.push(val);
      }
    }

    if (newSelected.length === 0) {
      newSelected.push("All");
    }

    setSelectedAreaStates(newSelected);
  };

  const handleValueAreaRemove = (val: string) => {
    let newSelected = selectedAreaStates.filter((v) => v !== val);
    if (newSelected.length === 0) newSelected = ["All"];
    setSelectedAreaStates(newSelected);
  };

  const areaPills = selectedAreaStates.map((item) => (
    <Pill
      key={item}
      withRemoveButton
      onRemove={() => handleValueAreaRemove(item)}
    >
      {item}
    </Pill>
  ));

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

  const statesOptions = [...allStates, "All"];

  const stateAreaOptions = statesOptions.map((state) => (
    <Combobox.Option
      value={state}
      key={state}
      active={selectedAreaStates.includes(state)}
      disabled={
        selectedAreaStates.length >= ITEMS_LIMIT &&
        !selectedAreaStates.includes(state) &&
        state !== "All"
      }
    >
      <Group gap="sm">
        {selectedAreaStates.includes(state) ? <CheckIcon size={12} /> : null}
        <span>{state}</span>
      </Group>
    </Combobox.Option>
  ));

  return (
    <>
      <div style={{ display: "flex", flex: 1 }}>
        <SideBar />
        <main style={{ flex: 1 }}>
          <div className={classes.wrapper}>
            <Container size={1400} className={classes.inner}>
              <h1 className={classes.title}>
                Welcome to{" "}
                <Text
                  component="span"
                  variant="gradient"
                  gradient={{ from: "red", to: "orange" }}
                  inherit
                >
                  Analytics
                </Text>{" "}
                — your central hub to explore data insights, track trends, and
                make informed decisions with real-time visualizations
              </h1>

              <Text
                style={{ marginTop: 50, marginBottom: -50 }}
                className={classes.description}
                c="dimmed"
              >
                Dive deep into comprehensive analytics featuring interactive
                charts, customizable filters, and actionable metrics designed to
                empower your data-driven journey.
              </Text>
            </Container>

            <Flex
              gap="xl"
              justify="center"
              align="center"
              direction="row"
              wrap="wrap"
              style={{ marginTop: 50, marginBottom: -50, marginLeft: -85 }}
            >
              <h3>Filter by Year</h3>
            </Flex>

            <Flex
              gap="xl"
              justify="center"
              align="center"
              direction="row"
              wrap="wrap"
              className={classes.inner}
              style={{ marginBottom: -50, marginLeft: 20 }}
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
                    House Hold internet Activity
                  </Text>
                  <Flex justify="space-between" align="center" mb={20}>
                    <Text px={10}>Filter by state </Text>

                    <Combobox
                      store={stateAreaCombobox}
                      onOptionSubmit={handleValueAreaSelect}
                      withinPortal={false}
                      disabled={allStates.length === 0} // disable if no data yet
                    >
                      <Combobox.DropdownTarget>
                        <div className={classes.pillsInputWrapper}>
                          <PillsInput
                            pointer
                            onClick={() => stateAreaCombobox.toggleDropdown()}
                            style={{ width: "100%" }}
                          >
                            <Pill.Group>
                              {areaPills.length > 0 ? (
                                areaPills
                              ) : (
                                <Input.Placeholder>
                                  {allStates.length === 0
                                    ? "Load data first by selecting years & submit"
                                    : "Pick one or more states"}
                                </Input.Placeholder>
                              )}

                              <Combobox.EventsTarget>
                                <PillsInput.Field
                                  type="hidden"
                                  onBlur={() =>
                                    stateAreaCombobox.closeDropdown()
                                  }
                                  onKeyDown={(event) => {
                                    if (
                                      event.key === "Backspace" &&
                                      selectedAreaStates.length > 0
                                    ) {
                                      event.preventDefault();
                                      handleValueAreaRemove(
                                        selectedAreaStates[
                                          selectedAreaStates.length - 1
                                        ]
                                      );
                                    }
                                  }}
                                />
                              </Combobox.EventsTarget>
                            </Pill.Group>
                          </PillsInput>
                        </div>
                      </Combobox.DropdownTarget>

                      <Combobox.Dropdown>
                        <Combobox.Header>
                          You can select up to {ITEMS_LIMIT} states, currently
                          selected: {selectedAreaStates.length}
                        </Combobox.Header>
                        <Combobox.Options>{stateAreaOptions}</Combobox.Options>
                      </Combobox.Dropdown>
                    </Combobox>
                  </Flex>
                </div>

                {/* Pass backend fetched data and filters to your chart */}
                <HouseHouldInterntChart
                  states={
                    selectedAreaStates.includes("All")
                      ? allStates
                      : selectedAreaStates
                  }
                  yearRange={appliedYearRange}
                  backendData={householdData}
                />
              </Card>
            </Container>

            <Container size={1400}>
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
            </Container>
          </div>
        </main>
      </div>
    </>
  );
}
