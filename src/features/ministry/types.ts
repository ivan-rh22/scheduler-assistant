export type MinistryActivityType =
  | "door_to_door"
  | "public_witnessing"
  | "letter_writing"
  | "return_visits"
  | "special_project"
  | "other";

export type PlannedActivity = {
  id: string;
  title: string;
  activityType: MinistryActivityType;
  date: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  notes?: string;
  createdAt: string;
  /** Reserved for future activity invitations (not used in Stage 2). */
  invitedParticipantIds?: string[];
};

export type MinistryHourClassification = "service" | "credit";

export type MinistryHourRecord = {
  id: string;
  date: string;
  classification: MinistryHourClassification;
  durationMinutes: number;
  ministryActivityType?: MinistryActivityType;
  description?: string;
  plannedActivityId?: string;
  createdAt: string;
  updatedAt: string;
};

export type ReturnVisitEntry = {
  id: string;
  contactId: string;
  visitedAt: string;
  durationMinutes?: number;
  discussionNotes?: string;
  nextFollowUpDate?: string;
  createdAt: string;
  updatedAt: string;
};

export type ReturnVisitContact = {
  id: string;
  name?: string;
  address?: string;
  locationDescription?: string;
  phoneNumber?: string;
  preferredLanguage?: string;
  notes?: string;
  isBibleStudy: boolean;
  /** Denormalized from visit records for upcoming follow-up UI. */
  nextFollowUpDate?: string;
  createdAt: string;
  updatedAt: string;
  visits: ReturnVisitEntry[];
};