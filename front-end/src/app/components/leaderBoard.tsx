import { Anchor, Group, Progress, Table, Text } from "@mantine/core";
import classes from "../css/TableReviews.module.css";

const data = [
  {
    Player: "Isaac Asimov",

    reviews: { positive: 2223, negative: 259 },
  },
  {
    Player: "Mary Shelley",
    reviews: { positive: 5677, negative: 1265 },
  },
  {
    Player: "Stanislaw Lem",
    reviews: { positive: 3487, negative: 1845 },
  },
  {
    Player: "Frank Herbert",

    reviews: { positive: 8576, negative: 663 },
  },
  {
    Player: "Ursula K. Le Guin",

    reviews: { positive: 6631, negative: 993 },
  },
  {
    Player: "Philip K Dick",
    reviews: { positive: 8124, negative: 1847 },
  },
];

export function LeaderBoard() {
  const rows = data.map((row) => {
    const totalReviews = row.reviews.negative + row.reviews.positive;
    const positiveReviews = (row.reviews.positive / totalReviews) * 100;
    const negativeReviews = (row.reviews.negative / totalReviews) * 100;

    return (
      <Table.Tr key={row.Player} >
        <Table.Td>
          <Anchor component="button" fz="sm">
            {row.Player}
          </Anchor>
        </Table.Td>
        <Table.Td>{Intl.NumberFormat().format(totalReviews)}</Table.Td>
        <Table.Td>
          <Group justify="space-between">
            <Text fz="xs" c="teal" fw={700}>
              {positiveReviews.toFixed(0)}%
            </Text>
            <Text fz="xs" c="red" fw={700}>
              {negativeReviews.toFixed(0)}%
            </Text>
          </Group>
          <Progress.Root>
            <Progress.Section
              className={classes.progressSection}
              value={positiveReviews}
              color="teal"
            />

            <Progress.Section
              className={classes.progressSection}
              value={negativeReviews}
              color="red"
            />
          </Progress.Root>
        </Table.Td>
      </Table.Tr>
    );
  });

  return (
    <Table.ScrollContainer minWidth={800}>
      <Table verticalSpacing="xs">
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Player</Table.Th>
            <Table.Th>Reviews</Table.Th>
            <Table.Th>Reviews distribution</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
}
