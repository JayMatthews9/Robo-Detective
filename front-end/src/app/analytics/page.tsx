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
} from "@mantine/core";
import classes from "../css/HeroTitle.module.css";
import { SideBar } from "../components/sideMenu";
import { HouseHouldInterntChart } from "../components/LineGraph";
import { useState } from "react";
import { HouseHoldMockData } from "../mockData/data";

const years = Array.from({ length: 2025 - 2018 + 1 }, (_, i) =>
  (2018 + i).toString()
);

const ITEMS_LIMIT = 3;

export default function analytics() {
  // Extract unique states from HouseHoldMockData
  const allStates = Array.from(
    new Set(
      HouseHoldMockData.flatMap((entry) => entry.data.map((d) => d.state))
    )
  );

  // Add "All" option at the end
  const statesOptions = [...allStates, "All"];

  // Combobox hook for years selection (single select for start/end year)
  const StartYearDropDown = useCombobox({
    onDropdownClose: () => StartYearDropDown.resetSelectedOption(),
  });
  const EndYearDropDown = useCombobox({
    onDropdownClose: () => EndYearDropDown.resetSelectedOption(),
  });

  // State for years dropdown values
  const [StartYearDropDownValue, setStartYearDropDownValue] = useState<
    string | null
  >("2018");
  const [EndYearDropDownValue, setEndYearDropDownValue] = useState<
    string | null
  >("2025");

  const [appliedYearRange, setAppliedYearRange] = useState({
    from: 2020,
    to: 2022,
  });

  // Combobox hook for multi-select states combobox
  const statesCombobox = useCombobox({
    onDropdownClose: () => statesCombobox.resetSelectedOption(),
    onDropdownOpen: () => statesCombobox.updateSelectedOptionIndex("active"),
  });

  // Multi-select states with default ["All"]
  const [selectedStates, setSelectedStates] = useState<string[]>(["All"]);

  // Handle year submit with validation
  const handleSubmit = () => {
    if (StartYearDropDownValue && EndYearDropDownValue) {
      const from = Number(StartYearDropDownValue);
      const to = Number(EndYearDropDownValue);

      if (from <= to) {
        setAppliedYearRange({ from, to });
      } else {
        alert("Start year must be less than or equal to End year");
      }
    }
  };

  // Handle multi-select toggle logic with max limit & "All" special handling
  const handleValueSelect = (val: string) => {
    if (val === "All") {
      setSelectedStates(["All"]);
      return;
    }

    let newSelected = [...selectedStates];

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

    setSelectedStates(newSelected);
  };

  // Remove pill handler
  const handleValueRemove = (val: string) => {
    let newSelected = selectedStates.filter((v) => v !== val);
    if (newSelected.length === 0) newSelected = ["All"];
    setSelectedStates(newSelected);
  };

  // Pills for selected states
  const pills = selectedStates.map((item) => (
    <Pill key={item} withRemoveButton onRemove={() => handleValueRemove(item)}>
      {item}
    </Pill>
  ));

  // Year options JSX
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

  // State options JSX with disabled logic for max limit
  const stateOptions = statesOptions.map((state) => (
    <Combobox.Option
      value={state}
      key={state}
      active={selectedStates.includes(state)}
      disabled={
        selectedStates.length >= ITEMS_LIMIT &&
        !selectedStates.includes(state) &&
        state !== "All"
      }
    >
      <Group gap="sm">
        {selectedStates.includes(state) ? <CheckIcon size={12} /> : null}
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
            <Container size={1400}>
              <h1 className={classes.title}>
                Welcome to the{" "}
                <Text
                  component="span"
                  variant="gradient"
                  gradient={{ from: "red", to: "orange" }}
                  inherit
                >
                  Analytics Dashboard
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
                    Hold internet Activity
                  </Text>
                  <Flex justify="space-between" align="center" mb={20}>
                    <Text px={10}>Filter by state </Text>

                    {/* Multi-select States Combobox */}
                    <Combobox
                      store={statesCombobox}
                      onOptionSubmit={handleValueSelect}
                      withinPortal={false}
                    >
                      <Combobox.DropdownTarget>
                        <div className={classes.pillsInputWrapper}>
                          <PillsInput
                            pointer
                            onClick={() => statesCombobox.toggleDropdown()}
                            style={{ width: "100%" }}
                          >
                            <Pill.Group>
                              {pills.length > 0 ? (
                                pills
                              ) : (
                                <Input.Placeholder>
                                  Pick one or more states
                                </Input.Placeholder>
                              )}

                              <Combobox.EventsTarget>
                                <PillsInput.Field
                                  type="hidden"
                                  onBlur={() => statesCombobox.closeDropdown()}
                                  onKeyDown={(event) => {
                                    if (
                                      event.key === "Backspace" &&
                                      selectedStates.length > 0
                                    ) {
                                      event.preventDefault();
                                      handleValueRemove(
                                        selectedStates[
                                          selectedStates.length - 1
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
                          selected: {selectedStates.length}
                        </Combobox.Header>
                        <Combobox.Options>{stateOptions}</Combobox.Options>
                      </Combobox.Dropdown>
                    </Combobox>
                  </Flex>
                </div>

                <HouseHouldInterntChart
                  states={
                    selectedStates.includes("All") ? allStates : selectedStates
                  }
                  yearRange={appliedYearRange}
                />
              </Card>
            </Container>
          </div>
        </main>
      </div>
    </>
  );
}
