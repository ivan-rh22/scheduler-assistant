import * as Clipboard from "expo-clipboard";

export async function copyText(label: string, value: string): Promise<void> {
  await Clipboard.setStringAsync(value);
}