import * as DocumentPicker from "expo-document-picker";
import * as FileSystem from "expo-file-system/legacy";
import * as Sharing from "expo-sharing";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Card } from "@/components/ui/card";
import { colors, radius, spacing, typography } from "@/constants/theme";
import { useMinistryStore } from "@/features/ministry/context/ministry-store";
import {
  exportMinistryDataCsv,
  exportMinistryDataFilename,
  validateAndParseMinistryCsv,
  type MinistryCsvRecordCounts,
} from "@/features/ministry/persistence/ministry-csv";
import { PrimaryButton } from "@/features/territories/components/primary-button";

type ImportMode = "merge" | "replace";

export function MinistryDataManagementScreen() {
  const router = useRouter();
  const {
    hydrationError,
    getMinistryDataSnapshot,
    mergeMinistryData,
    replaceMinistryData,
  } = useMinistryStore();

  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [previewCounts, setPreviewCounts] = useState<MinistryCsvRecordCounts | null>(
    null,
  );
  const [previewErrors, setPreviewErrors] = useState<string[]>([]);
  const [pendingCsv, setPendingCsv] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState<ImportMode>("merge");

  const handleExport = async () => {
    setExporting(true);
    try {
      const csv = exportMinistryDataCsv(getMinistryDataSnapshot());
      const filename = exportMinistryDataFilename();
      const directory = FileSystem.cacheDirectory;
      if (!directory) {
        throw new Error("File storage is not available on this device.");
      }
      const uri = `${directory}${filename}`;
      await FileSystem.writeAsStringAsync(uri, csv, {
        encoding: FileSystem.EncodingType.UTF8,
      });
      const canShare = await Sharing.isAvailableAsync();
      if (!canShare) {
        Alert.alert(
          "Export complete",
          `Saved to app cache as ${filename}. Sharing is not available on this device.`,
        );
        return;
      }
      await Sharing.shareAsync(uri, {
        mimeType: "text/csv",
        dialogTitle: "Export ministry data",
        UTI: "public.comma-separated-values-text",
      });
    } catch (error) {
      Alert.alert(
        "Export failed",
        error instanceof Error ? error.message : "Could not export ministry data.",
      );
    } finally {
      setExporting(false);
    }
  };

  const resetPreview = () => {
    setPreviewCounts(null);
    setPreviewErrors([]);
    setPendingCsv(null);
  };

  const handlePickImport = async () => {
    resetPreview();
    setImporting(true);
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["text/csv", "text/comma-separated-values", "public.comma-separated-values-text"],
        copyToCacheDirectory: true,
      });
      if (result.canceled || !result.assets[0]) {
        return;
      }
      const uri = result.assets[0].uri;
      const content = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.UTF8,
      });
      const validation = validateAndParseMinistryCsv(content);
      if (!validation.ok) {
        setPreviewErrors(validation.errors);
        setPreviewCounts(validation.counts ?? null);
        setPendingCsv(null);
        return;
      }
      setPreviewErrors([]);
      setPreviewCounts(validation.counts ?? validation.preview?.counts ?? null);
      setPendingCsv(content);
    } catch (error) {
      Alert.alert(
        "Could not read file",
        error instanceof Error ? error.message : "Unknown error",
      );
    } finally {
      setImporting(false);
    }
  };

  const handleConfirmImport = () => {
    if (!pendingCsv) {
      return;
    }
    const validation = validateAndParseMinistryCsv(pendingCsv);
    if (!validation.ok || !validation.preview) {
      Alert.alert("Import blocked", validation.errors.join("\n"));
      return;
    }

    const runImport = async () => {
      setImporting(true);
      try {
        if (selectedMode === "replace") {
          await replaceMinistryData(validation.preview!.state);
        } else {
          await mergeMinistryData(validation.preview!.state);
        }
        resetPreview();
        Alert.alert(
          "Import complete",
          selectedMode === "replace"
            ? "Your ministry data was replaced with the imported file."
            : "New records from the file were merged into your ministry data.",
        );
        router.back();
      } catch (error) {
        Alert.alert(
          "Import failed",
          error instanceof Error
            ? error.message
            : "Your existing data was not changed.",
        );
      } finally {
        setImporting(false);
      }
    };

    if (selectedMode === "replace") {
      Alert.alert(
        "Replace all ministry data?",
        "This will remove your current personal ministry information on this device and replace it with the imported file. This cannot be undone.",
        [
          { text: "Cancel", style: "cancel" },
          { text: "Replace", style: "destructive", onPress: () => void runImport() },
        ],
      );
      return;
    }

    Alert.alert(
      "Merge imported data?",
      "Records with new IDs will be added. Existing records with the same ID will be kept.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Merge", onPress: () => void runImport() },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
      contentInsetAdjustmentBehavior="automatic"
    >
      <Text style={styles.lead}>
        Your ministry information is stored only on this device. Export creates a CSV
        backup you can move to another phone; import restores or merges that backup.
      </Text>

      {hydrationError ? (
        <Card style={styles.warningCard}>
          <Text style={styles.warningText}>{hydrationError}</Text>
        </Card>
      ) : null}

      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Export</Text>
        <Text style={styles.sectionBody}>
          Includes planned activities, hour records, return visit contacts and visits,
          and monthly Bible study counts.
        </Text>
        <PrimaryButton
          label={exporting ? "Preparing file…" : "Export ministry data"}
          onPress={() => {
            if (!exporting) {
              void handleExport();
            }
          }}
        />
      </Card>

      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Import</Text>
        <Text style={styles.sectionBody}>
          Choose a Scheduler Assistant CSV file. You can preview record counts before
          applying changes.
        </Text>
        <PrimaryButton
          label={importing ? "Reading file…" : "Choose import file"}
          onPress={() => {
            if (!importing) {
              void handlePickImport();
            }
          }}
        />

        {previewErrors.length > 0 ? (
          <View style={styles.previewBox}>
            <Text style={styles.previewTitle}>Validation issues</Text>
            {previewErrors.map((message) => (
              <Text key={message} style={styles.errorLine}>
                • {message}
              </Text>
            ))}
          </View>
        ) : null}

        {previewCounts && pendingCsv ? (
          <View style={styles.previewBox}>
            <Text style={styles.previewTitle}>Ready to import</Text>
            <CountRow label="Planned activities" value={previewCounts.plannedActivities} />
            <CountRow label="Hour records" value={previewCounts.hourRecords} />
            <CountRow label="Contacts" value={previewCounts.contacts} />
            <CountRow label="Visit history" value={previewCounts.visitEntries} />
            <CountRow
              label="Monthly Bible study reports"
              value={previewCounts.monthlyReports}
            />

            <Text style={styles.modeLabel}>Import mode</Text>
            <View style={styles.modeRow}>
              <ModeChip
                label="Merge"
                description="Add new IDs only"
                selected={selectedMode === "merge"}
                onPress={() => setSelectedMode("merge")}
              />
              <ModeChip
                label="Replace"
                description="Replace all local data"
                selected={selectedMode === "replace"}
                onPress={() => setSelectedMode("replace")}
              />
            </View>

            <PrimaryButton
              label={importing ? "Importing…" : "Confirm import"}
              onPress={() => {
                if (!importing) {
                  handleConfirmImport();
                }
              }}
            />
          </View>
        ) : null}
      </Card>
    </ScrollView>
  );
}

function CountRow({ label, value }: { label: string; value: number }) {
  return (
    <Text style={styles.countLine}>
      {label}: <Text style={styles.countValue}>{String(value)}</Text>
    </Text>
  );
}

function ModeChip({
  label,
  description,
  selected,
  onPress,
}: {
  label: string;
  description: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.modeChip, selected ? styles.modeChipSelected : undefined]}
      accessibilityRole="button"
      accessibilityState={{ selected }}
    >
      <Text style={[styles.modeChipLabel, selected ? styles.modeChipLabelSelected : undefined]}>
        {label}
      </Text>
      <Text style={styles.modeChipDescription}>{description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: spacing.xxl,
  },
  lead: {
    ...typography.body,
    fontSize: 14,
    color: colors.textSecondary,
  },
  warningCard: {
    backgroundColor: colors.warningBg,
  },
  warningText: {
    ...typography.body,
    fontSize: 14,
    color: colors.warningText,
  },
  section: {
    gap: spacing.md,
  },
  sectionTitle: {
    ...typography.sectionTitle,
    fontSize: 17,
  },
  sectionBody: {
    ...typography.body,
    fontSize: 14,
    color: colors.textSecondary,
  },
  previewBox: {
    marginTop: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    gap: spacing.sm,
  },
  previewTitle: {
    ...typography.cardTitle,
    fontSize: 15,
  },
  errorLine: {
    ...typography.body,
    fontSize: 13,
    color: colors.dangerText,
  },
  countLine: {
    ...typography.body,
    fontSize: 14,
  },
  countValue: {
    fontWeight: "700",
    color: colors.primary,
  },
  modeLabel: {
    ...typography.label,
    marginTop: spacing.sm,
    color: colors.textSecondary,
  },
  modeRow: {
    flexDirection: "row",
    gap: spacing.sm,
  },
  modeChip: {
    flex: 1,
    padding: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 2,
  },
  modeChipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  modeChipLabel: {
    ...typography.cardTitle,
    fontSize: 14,
  },
  modeChipLabelSelected: {
    color: colors.primary,
  },
  modeChipDescription: {
    ...typography.caption,
    fontSize: 11,
  },
});