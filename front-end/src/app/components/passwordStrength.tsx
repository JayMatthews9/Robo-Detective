/**
 * @fileoverview Password strength input with live requirements checklist and progress bars.
 *
 * @remarks
 * - Wraps a Mantine {@link https://mantine.dev/core/password-input/ | PasswordInput} and shows:
 *   - A four-bar strength meter ({@link https://mantine.dev/core/progress/ | Progress}) derived from length + regex tests.
 *   - A checklist of requirements (numbers, lowercase, uppercase, special symbol) with pass/fail indicators.
 * - Intended for inline validation during sign-up or change-password flows.
 */

import { IconCheck, IconX } from '@tabler/icons-react';
import { Box, Center, Group, PasswordInput, Progress, Text } from '@mantine/core';

const requirements = [
  { re: /[0-9]/, label: 'Includes number' },
  { re: /[a-z]/, label: 'Includes lowercase letter' },
  { re: /[A-Z]/, label: 'Includes uppercase letter' },
  { re: /[$&+,:;=?@#|'<>.^*()%!-]/, label: 'Includes special symbol' },
];

/**
 * Compute a password strength percentage (0–100).
 *
 * @remarks
 * - Base penalty if `password.length < 8`.
 * - Adds 1 penalty for each unmet regex requirement in {@link requirements}.
 * - Final score = `max(100 - (100 / (requirements.length + 1)) * penalty, 0)`.
 *
 * @param password - Raw password string to evaluate.
 * @returns Strength score in the range 0–100 (higher is stronger).
 */
function getStrength(password: string) {
  let multiplier = password.length >= 8 ? 0 : 1;

  requirements.forEach((requirement) => {
    if (!requirement.re.test(password)) {
      multiplier += 1;
    }
  });

  return Math.max(100 - (100 / (requirements.length + 1)) * multiplier, 0);
}

/**
 * Single requirement row with pass/fail icon and label.
 *
 * @remarks
 * - Renders a green check or red cross using Tabler icons.
 * - Used by {@link PasswordStrength} to list policy requirements.
 *
 * @param props - Component props.
 * @param props.meets - Whether the requirement is currently satisfied.
 * @param props.label - Human-readable description of the requirement.
 * @returns A small, inline requirement indicator row.
 */
function PasswordRequirement({ meets, label }: { meets: boolean; label: string }) {
  return (
    <Text component="div" c={meets ? 'teal' : 'red'} mt={5} size="sm">
      <Center inline>
        {meets ? <IconCheck size={14} stroke={1.5} /> : <IconX size={14} stroke={1.5} />}
        <Box ml={7}>{label}</Box>
      </Center>
    </Text>
  );
}

/**
 * Password input with a dynamic strength meter and requirement checklist.
 *
 * @remarks
 * **UI**
 * - Uses Mantine {@link https://mantine.dev/core/password-input/ | PasswordInput} for masking and accessibility.
 * - Strength meter renders four bars; color transitions from red → yellow → teal based on computed strength.
 * - Checklist includes a minimum-length row plus regex-based rows from {@link requirements}.
 *
 * **Behavior**
 * - Calls `onChange` with the raw string value on every edit.
 * - Strength is recalculated on each keystroke via {@link getStrength}.
 *
 * **Customization**
 * - Modify {@link requirements} or the minimum length rule to change policy and scoring.
 * - Adjust the bar count or thresholds if you want finer granularity.
 *
 * @param props - Controlled input props.
 * @param props.value - Current password value (controlled).
 * @param props.onChange - Change handler receiving the new password string.
 * @returns A controlled password field with live strength and requirement feedback.
 *
 * @example
 * // Controlled usage inside a form:
 * // const [pwd, setPwd] = useState("");
 * // <PasswordStrength value={pwd} onChange={setPwd} />
 */
export function PasswordStrength({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const strength = getStrength(value);
  const checks = requirements.map((requirement, index) => (
    <PasswordRequirement key={index} label={requirement.label} meets={requirement.re.test(value)} />
  ));
  const bars = Array(4)
    .fill(0)
    .map((_, index) => (
      <Progress
        styles={{ section: { transitionDuration: '0ms' } }}
        value={
          value.length > 0 && index === 0 ? 100 : strength >= ((index + 1) / 4) * 100 ? 100 : 0
        }
        color={strength > 80 ? 'teal' : strength > 50 ? 'yellow' : 'red'}
        key={index}
        size={4}
      />
    ));

  return (
    <div>
      <PasswordInput
        value={value}
        onChange={(event) => onChange(event.currentTarget.value)}
        placeholder="Your password"
        label="Password"
        required
      />

      <Group gap={5} grow mt="xs" mb="md">
        {bars}
      </Group>

      <PasswordRequirement label="Has at least 8 characters" meets={value.length >= 8} />
      {checks}
    </div>
  );
}
