import { ChevronDown, ChevronRight, Plus } from "lucide-react-native";
import { useMemo, useRef, useState } from "react";
import {
  Pressable,
  SectionList,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";

import { colors, radius, spacing, typography } from "@/constants/theme";
import { AddressListItem } from "@/features/territories/components/address-list-item";
import { TerritoryMap } from "@/features/territories/components/territory-map";
import { useTerritoriesStore } from "@/features/territories/context/territories-store";
import type { Territory } from "@/features/territories/types/territory";
import type { TerritoryAddress } from "@/features/territories/types/address";
import {
  isAddressNeedsVisit,
  isVisitWorkflowComplete,
  sortAddressesNeedingVisit,
} from "@/features/territories/utils/visit-workflow";

type AddressManagementScreenProps = {
  territory: Territory;
};

type AddressSection = {
  key: "todo" | "completed";
  title: string;
  data: TerritoryAddress[];
};

export function AddressManagementScreen({
  territory,
}: AddressManagementScreenProps) {
  const router = useRouter();
  const { getAddresses } = useTerritoriesStore();
  const addresses = getAddresses(territory.id);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(
    null,
  );
  const [completedExpanded, setCompletedExpanded] = useState(false);
  const listRef = useRef<SectionList<TerritoryAddress, AddressSection>>(null);

  const sections = useMemo((): AddressSection[] => {
    const toVisit = sortAddressesNeedingVisit(
      addresses.filter((address) => isAddressNeedsVisit(address)),
    );
    const completed = addresses.filter((address) =>
      isVisitWorkflowComplete(address),
    );

    return [
      { key: "todo", title: "Addresses to Visit", data: toVisit },
      {
        key: "completed",
        title: `Completed (${completed.length})`,
        data: completedExpanded ? completed : [],
      },
    ];
  }, [addresses, completedExpanded]);

  const scrollToAddress = (addressId: string) => {
    for (let sectionIndex = 0; sectionIndex < sections.length; sectionIndex++) {
      const itemIndex = sections[sectionIndex].data.findIndex(
        (address) => address.id === addressId,
      );
      if (itemIndex >= 0) {
        listRef.current?.scrollToLocation({
          sectionIndex,
          itemIndex,
          animated: true,
          viewPosition: 0.25,
        });
        return;
      }
    }
  };

  const handleSelect = (addressId: string) => {
    setSelectedAddressId(addressId);
    scrollToAddress(addressId);
  };

  const openAddress = (addressId: string) => {
    setSelectedAddressId(addressId);
    router.push({
      pathname: "/territories/[territoryId]/addresses/[addressId]",
      params: { territoryId: territory.id, addressId },
    });
  };

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Territory {territory.number}
          {territory.name ? ` · ${territory.name}` : ""}
        </Text>
        <Text style={styles.subtitle}>{territory.city}</Text>
      </View>

      <TerritoryMap
        region={territory.mapRegion}
        boundary={territory.boundary}
        addresses={addresses}
        selectedAddressId={selectedAddressId}
        height={300}
        onAddressPress={(addressId) => {
          handleSelect(addressId);
        }}
      />

      <View style={styles.listHeader}>
        <Text style={styles.listTitle}>Addresses ({addresses.length})</Text>
        <Pressable
          style={styles.addButton}
          onPress={() => {
            router.push({
              pathname: "/territories/[territoryId]/add-address",
              params: { territoryId: territory.id },
            });
          }}
        >
          <Plus color={colors.primaryForeground} size={18} strokeWidth={2} />
          <Text style={styles.addLabel}>Add address</Text>
        </Pressable>
      </View>

      <SectionList
        ref={listRef}
        sections={sections}
        keyExtractor={(item) => item.id}
        stickySectionHeadersEnabled={false}
        contentContainerStyle={styles.listContent}
        contentInsetAdjustmentBehavior="automatic"
        renderSectionHeader={({ section }) => {
          if (section.key === "completed") {
            return (
              <Pressable
                style={styles.completedHeader}
                onPress={() => {
                  setCompletedExpanded((value) => !value);
                }}
              >
                {completedExpanded ? (
                  <ChevronDown color={colors.textSecondary} size={18} />
                ) : (
                  <ChevronRight color={colors.textSecondary} size={18} />
                )}
                <Text style={styles.completedHeaderText}>{section.title}</Text>
              </Pressable>
            );
          }

          return (
            <Text style={styles.sectionHeader}>{section.title}</Text>
          );
        }}
        renderItem={({ item, section }) => (
          <AddressListItem
            territoryId={territory.id}
            address={item}
            selected={item.id === selectedAddressId}
            completedVariant={section.key === "completed"}
            letterSentHighlight={item.visitOutcome === "letter_sent"}
            onOpen={() => {
              openAddress(item.id);
            }}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  header: {
    marginBottom: spacing.md,
    gap: 2,
  },
  title: {
    ...typography.cardTitle,
    fontSize: 17,
  },
  subtitle: {
    ...typography.caption,
  },
  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    gap: spacing.sm,
  },
  listTitle: {
    ...typography.sectionTitle,
    fontSize: 16,
    flex: 1,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  addLabel: {
    ...typography.label,
    color: colors.primaryForeground,
    fontSize: 12,
  },
  sectionHeader: {
    ...typography.sectionTitle,
    fontSize: 16,
    marginBottom: spacing.sm,
    marginTop: spacing.xs,
  },
  completedHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  completedHeaderText: {
    ...typography.sectionTitle,
    fontSize: 15,
    color: colors.textSecondary,
  },
  listContent: {
    paddingBottom: spacing.xxl,
  },
});