"use client";


import { useState } from "react";
import { Carousel } from '@mantine/carousel';
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';

import { Button, Paper, Text, Title, useMantineTheme, Group } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { TextGameCard } from './TextGameCard';
import classes from '../css/CarouselCard.module.css';

interface CardProps {
  textEntry: string;
}

const data = [
  {
    image:
      'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
    textEntry: 'Best forests to visit in North America',
    tags: ['nature'],
  },
  {
    image:
      'https://images.unsplash.com/photo-1559494007-9f5847c49d94?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
    textEntry: 'Hawaii beaches review: better than you think',
    tags: ['beach'],
  },
  {
    image:
      'https://images.unsplash.com/photo-1608481337062-4093bf3ed404?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
    textEntry: 'Mountains at night: 12 best locations to enjoy the view',
    tags: ['nature'],
  },
  {
    image:
      'https://images.unsplash.com/photo-1507272931001-fc06c17e4f43?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
    textEntry: 'Aurora in Norway: when to visit for best experience',
    tags: ['nature'],
  },
  {
    image:
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
    textEntry: 'Best places to visit this winter',
    tags: ['tourism'],
  },
  {
    image:
      'https://images.unsplash.com/photo-1582721478779-0ae163c05a60?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80',
    textEntry: 'Active volcanos reviews: travel at your own risk',
    tags: ['nature'],
  },
];

export function TextGamePanel() {
  const theme = useMantineTheme();
  const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  const [slidesData, setSlidesData] = useState<CardProps[]>([]);
  const [started, setStarted] = useState(false);

  const slides = slidesData.map((item) => (
    <Carousel.Slide key={item.textEntry}>
      <TextGameCard {...item} image =
      'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80'
      tags = {[ 'none' ]} />
    </Carousel.Slide>
  ));

  async function handleGuess(ai: boolean) {
    try {
      const res = await fetch('http://localhost:8080/api/textgame/guess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ai }),
      });

      const result = await res.json();
      console.log('Guess result:', result);
    } catch (err) {
      console.error(err);
    }
  }

  async function getTextGame(){
    try {
      const res = await fetch('http://localhost:8080/api/textgame', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });

      const result = await res.json();

      setSlidesData(result.message);
      setStarted(true);
      
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <Paper
      shadow="md"
      radius="md"
      p="xl"
      withBorder
    >
      {!started ? (
        <Group justify="center">
          <Button onClick={getTextGame} radius="md" size="lg">
            Start Game
          </Button>
        </Group>
      ) : (
        <>
          <Carousel
            slideSize="100%"
            slideGap="md"
            emblaOptions={{ align: "center", slidesToScroll: 1, loop: false }}
            withControls={false}
            withIndicators
          >
            {slides}
          </Carousel>

          <Group justify="space-around" className={classes.footer}>
            <Button
              className={classes.button}
              onClick={() => handleGuess(true)}
              color="red"
              radius="md"
            >
              AI
            </Button>
            <Button
              className={classes.button}
              onClick={() => handleGuess(false)}
              color="green"
              radius="md"
            >
              Not AI
            </Button>
          </Group>
        </>
      )}
    </Paper>
  );
}