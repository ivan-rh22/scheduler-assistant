import { StyleSheet, Text } from "react-native";

import { typography } from "@/constants/theme";
import type { MeetingSong } from "@/features/schedule/types";

export function formatSong(song: MeetingSong): string {
  return `#${song.number} — ${song.title}`;
}

type MeetingSongRowProps = {
  label: string;
  song: MeetingSong;
};

export function MeetingSongRow({ label, song }: MeetingSongRowProps) {
  return (
    <>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{formatSong(song)}</Text>
    </>
  );
}

const styles = StyleSheet.create({
  label: {
    ...typography.caption,
    fontWeight: "600",
    color: typography.caption.color,
  },
  value: {
    ...typography.body,
    fontSize: 15,
    color: typography.cardTitle.color,
  },
});