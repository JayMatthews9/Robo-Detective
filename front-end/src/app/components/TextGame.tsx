"use client";


import { useState, useEffect } from "react";
import { Carousel } from '@mantine/carousel';
import type { EmblaCarouselType } from "embla-carousel";
import '@mantine/core/styles.css';
import '@mantine/carousel/styles.css';

import { Button, Paper, Text, Title, useMantineTheme, Group } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { TextGameCard } from './TextGameCard';
import classes from '../css/CarouselCard.module.css';

export function TextGamePanel() {
  const theme = useMantineTheme();
  const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  const [slidesData, setSlidesData] = useState<string[]>([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = slidesData.map((item) => (
    <Carousel.Slide key={item}>
      <TextGameCard text = {item} image =
      'https://images.unsplash.com/photo-1508193638397-1c4234db14d8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80'
      tags = {[ 'none' ]} />
    </Carousel.Slide>
  ));

  async function handleGuess(ai: boolean) {
    goNext();
    try {
      const res = await fetch('http://localhost:8080/api/textgame/guess', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ai }),
      });

      const result = await res.json();
      console.log('Guess result:', result);

      setScore(result.score)
      setFinished(result.finished)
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
      console.log('Text:', result);

      setSlidesData(result.message);
      setScore(result.score);
      setStarted(true);
      setFinished(result.finished);
      setCurrentSlide(result.slide);
      
      
    } catch (err) {
      console.error(err);
    }
  }

  async function returnToMenu(){
    try {
      const res = await fetch('http://localhost:8080/api/textgame/end', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });

      setStarted(false);
      setFinished(false);
      setCurrentSlide(0);
      
    } catch (err) {
      console.error(err);
    }
  }

  const goNext = () => {
    if (!embla || !embla.canScrollNext()) return;
    const nextIndex = currentSlide + 1;
    embla.scrollTo(nextIndex);
    setCurrentSlide(nextIndex);
  };

  useEffect(() => {
    if (embla) {
      embla.scrollTo(currentSlide);
    }
  });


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
        !finished ? (
        <>
          <Group justify="center">
            <h3>
              Score: {score}
            </h3>
          </Group>
          <Carousel
            getEmblaApi={setEmbla}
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
      ): (
        <>
          <Group justify="centre">
            <h3>
              Module Complete!
            </h3>
            <p>
              Well Done you scored: {score} points!
            </p>
            <Button
              className={classes.button}
              onClick={() => returnToMenu()}
              color="blue"
              radius="md"
              >
                Return To Game Selection
            </Button>
          </Group>
        </>
      ))}
    </Paper>
  );
}