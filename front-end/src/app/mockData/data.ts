export const RadarData = [
  { skill: 'Detecting AI Text', 'Initial Score': 30, 'Latest Score': 85 },
  { skill: 'Detecting AI Images', 'Initial Score': 60, 'Latest Score': 90 },
  { skill: 'Identifying Misinformation', 'Initial Score': 90, 'Latest Score': 78 },
  { skill: 'Password Strength', 'Initial Score': 70, 'Latest Score': 80 },
  { skill: 'Media Literacy', 'Initial Score': 65, 'Latest Score': 75 },
];



export const DonutData = [
  { name: 'AI Text Games', value: 40, color: 'blue.6' },
  { name: 'AI Image Games', value: 30, color: 'green.6' },
  { name: 'Password Strength Game', value: 20, color: 'orange.6' },
  { name: 'Other Activities', value: 10, color: 'gray.6' },
];


import { IconAlien, IconRobot, IconPacman, IconPuzzle } from '@tabler/icons-react';

export const GameData = [
  {
    title: "Alien Invasion",
    description: "Stop the alien invasion with your spaceship and protect Earth.",
    badge: "New",
    link: "/games/alien-invasion",
    Icon: IconAlien,
  },
  {
    title: "Robot Wars",
    description: "Control the ultimate robot in the arena and battle rivals.",
    badge: "Hot",
    link: "/games/robot-wars",
    Icon: IconRobot,
  },
  {
    title: "Arcade Classic",
    description: "Relive the golden era with this timeless arcade favorite.",
    badge: "Classic",
    link: "/games/arcade-classic",
    Icon: IconPacman,
  },
  {
    title: "Puzzle Quest",
    description: "Solve challenging puzzles to advance through the quest.",
    badge: "Popular",
    link: "/games/puzzle-quest",
    Icon: IconPuzzle,
  },
];