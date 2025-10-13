/**
 * @fileoverview Leaderboard component displaying player rankings and accuracy metrics.
 *
 * @remarks
 * Fetches and displays a dynamic leaderboard of children’s progress across learning modules.
 * Shows each player’s total points, accuracy (visualized via progress bars), and current rank.
 * Highlights the active child (from context) for personalized feedback.
 * Uses Mantine {@link https://mantine.dev/core/table/ | Table}, `Progress`, and `Text` components to ensure readability and visual clarity.
 */

"use client";

import { useEffect, useState } from "react";
import {
  Anchor,
  Group,
  Progress,
  Table,
  Text,
  Paper,
  Center,
} from "@mantine/core";
import classes from "../css/TableReviews.module.css";
import { useChild } from "../context/ChildContext";

interface LeaderboardRow {
  ChildID: number;
  TotalPoints: number;
  ChallengesPlayed: number;
  LastActivityAt: string;
  Rank: number;
  Accuracy: number; // % of correct answers
}

/**
 * Leaderboard table displaying player rankings, total points, and accuracy percentages.
 *
 * @remarks
 * - Fetches leaderboard data from the backend API endpoint `/dashboard/leaderboard`.  
 * - Integrates with global child context (`useChild`) to highlight the active player row.  
 * - Displays accuracy as both a percentage and a dual-color progress bar (green for correct, red for incorrect).  
 * - Renders a fallback message when no leaderboard data is available.  
 * - Automatically updates when the active `childId` changes.  
 * - Designed for dashboard views to motivate progress and encourage learning engagement.
 *
 * @returns A responsive leaderboard table visualizing player performance and accuracy.
 *
 * @example
 * ```tsx
 * <LeaderBoard />
 * ```
 */
export function LeaderBoard() {
  const [data, setData] = useState<LeaderboardRow[]>([]);
  const { childId } = useChild();

  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    if (!childId) return;

    fetch(`${API_URL}/dashboard/leaderboard?child_id=${childId}`)
      .then((res) => res.json())
      .then((json: LeaderboardRow[]) => setData(json ?? []))
      .catch((err) => console.error("Error fetching leaderboard:", err));
  }, [childId]);

  if (data.length === 0) {
    return (
      <Paper shadow="xs" p="md" radius="xl" style={{ marginTop: 20 }}>
        <Center>
          <Text c="red" ta="center">
            No leaderboard data available. Please complete a few modules.
          </Text>
        </Center>
      </Paper>
    );
  }

  const rows = data.map((row) => {
    const correct = row.Accuracy;
    const incorrect = 100 - row.Accuracy;

    return (
      <Table.Tr key={row.ChildID}>
        <Table.Td>
          <Anchor
            component="button"
            fz="sm"
            style={{
              color: row.ChildID === childId ? "red" : undefined,
              fontWeight: row.ChildID === childId ? "bold" : undefined,
            }}
          >
            {`Player ${row.ChildID} (Rank ${row.Rank})`}
          </Anchor>
        </Table.Td>
        <Table.Td>{row.TotalPoints}</Table.Td>
        <Table.Td>
          <Group justify="space-between">
            <Text fz="xs" c="green" fw={700}>
              {correct.toFixed(0)}% correct
            </Text>
            <Text fz="xs" c="red" fw={700}>
              {incorrect.toFixed(0)}% incorrect
            </Text>
          </Group>
          <Progress.Root>
            <Progress.Section
              className={classes.progressSection}
              value={correct}
              color="green"
            />
            <Progress.Section
              className={classes.progressSection}
              value={incorrect}
              color="red"
            />
          </Progress.Root>
        </Table.Td>
      </Table.Tr>
    );
  });

  return (
    <Table.ScrollContainer minWidth={200}>
      <Table verticalSpacing="xs">
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Player (Rank)</Table.Th>
            <Table.Th>Total Points</Table.Th>
            <Table.Th>Accuracy</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
}
