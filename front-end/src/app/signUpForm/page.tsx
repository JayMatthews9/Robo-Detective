"use client";

import {
  Button,
  Container,
  Paper,
  PasswordInput,
  TextInput,
  Title,
} from '@mantine/core';
import { useState } from 'react';
import classes from '../css/AuthenticationTitle.module.css';
import { HeaderMegaMenu } from '../components/navbar';
import { FooterCentered } from '../components/footer';
import { PasswordStrength } from '../components/passwordStrength';

export default function AuthenticationTitle() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Simple email validation regex
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const doPasswordsMatch = password === confirmPassword && password.length >= 8;

  // Form is valid only if email is valid AND passwords match
  const isFormValid = isEmailValid && doPasswordsMatch;

  const handleSubmit = () => {
    if (isFormValid) {
      console.log('Email:', email);
      console.log('Password:', password);
      console.log('Confirm Password:', confirmPassword);
      // Add your submit logic here
    }
  };

  return (
    <>
      <HeaderMegaMenu />

      <main style={{ flex: 1 }}>
        <Container size={420} my={40}>
          <Title ta="center" className={classes.title}>
            Create an Account!
          </Title>

          <Paper withBorder shadow="sm" p={22} mt={30} radius="md">
            <TextInput
              label="Email"
              placeholder="you@mantine.dev"
              required
              radius="md"
              value={email}
              onChange={(event) => setEmail(event.currentTarget.value)}
              error={email.length > 0 && !isEmailValid ? 'Invalid email' : null}
            />

            {/* PasswordStrength expects you to control password input in it or you can just pass password & onChange */}
            <PasswordStrength value={password} onChange={setPassword} />

            <PasswordInput
              label="Confirm Password"
              placeholder="Re-enter your password"
              required
              mt="md"
              radius="md"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.currentTarget.value)}
              error={
                confirmPassword.length > 0 && !doPasswordsMatch
                  ? 'Passwords do not match or are too short'
                  : null
              }
            />

            <Button
              fullWidth
              mt="xl"
              radius="md"
              disabled={!isFormValid}
              onClick={handleSubmit}
            >
              Sign Up
            </Button>
          </Paper>
        </Container>
      </main>

      <FooterCentered />
    </>
  );
}
