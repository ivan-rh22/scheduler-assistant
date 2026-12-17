export type MinistrySubmissionStatus = "submitted" | "pending" | "not_submitted";

export type MinistryMonthReport = {
  monthLabel: string;
  year: number;
  totalHours: number | null;
  status: MinistrySubmissionStatus;
  isCurrentMonth?: boolean;
};

export type AssignmentCategory = "midweek" | "weekend" | "ministry";

export type UpcomingAssignment = {
  id: string;
  title: string;
  category: AssignmentCategory;
  categoryLabel: string;
  dateLabel: string;
  meetingInfo: string;
  isNext?: boolean;
};

export type UpcomingEvent = {
  id: string;
  name: string;
  dateLabel: string;
  timeLabel?: string;
  location?: string;
};

export type TerritoryAssignmentType = "personal" | "group";

export type AssignedTerritory = {
  id: string;
  number: string;
  assignmentType: TerritoryAssignmentType;
  assignmentTypeLabel: string;
  assignedDateLabel?: string;
};