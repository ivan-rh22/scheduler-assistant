import type {
  AssignedTerritory,
  MinistryMonthReport,
  UpcomingAssignment,
  UpcomingEvent,
} from "@/features/home/types";

export const ministryReports: MinistryMonthReport[] = [
  {
    monthLabel: "December",
    year: 2025,
    totalHours: 12,
    status: "pending",
    isCurrentMonth: true,
  },
  {
    monthLabel: "November",
    year: 2025,
    totalHours: 18,
    status: "submitted",
  },
  {
    monthLabel: "October",
    year: 2025,
    totalHours: 15,
    status: "submitted",
  },
  {
    monthLabel: "September",
    year: 2025,
    totalHours: null,
    status: "not_submitted",
  },
];

export const upcomingAssignments: UpcomingAssignment[] = [
  {
    id: "1",
    title: "Bible Reading",
    category: "midweek",
    categoryLabel: "Midweek meeting",
    dateLabel: "Thu, Dec 18",
    meetingInfo: "Life and Ministry — Treasures talk",
    isNext: true,
  },
  {
    id: "2",
    title: "Public Talk",
    category: "weekend",
    categoryLabel: "Weekend meeting",
    dateLabel: "Sun, Dec 21",
    meetingInfo: "Watchtower Study — Reader",
  },
  {
    id: "3",
    title: "Return Visit",
    category: "ministry",
    categoryLabel: "Ministry",
    dateLabel: "Sat, Dec 20",
    meetingInfo: "Field service — 9:30 AM",
  },
];

export const upcomingEvents: UpcomingEvent[] = [
  {
    id: "1",
    name: "Circuit Overseer Visit",
    dateLabel: "Jan 10–12, 2026",
    timeLabel: "Weekend meetings as scheduled",
    location: "Kingdom Hall",
  },
  {
    id: "2",
    name: "Pioneer Meeting",
    dateLabel: "Jan 15, 2026",
    timeLabel: "7:00 PM",
    location: "Kingdom Hall — Main hall",
  },
  {
    id: "3",
    name: "Assembly",
    dateLabel: "Feb 21, 2026",
    timeLabel: "9:20 AM",
    location: "Regional Assembly Hall",
  },
];

export const assignedTerritories: AssignedTerritory[] = [
  {
    id: "1",
    number: "42-A",
    assignmentType: "personal",
    assignmentTypeLabel: "Personal territory",
    assignedDateLabel: "Checked out Nov 3",
  },
  {
    id: "2",
    number: "18-C",
    assignmentType: "group",
    assignmentTypeLabel: "Group territory",
    assignedDateLabel: "Group 2 — Dec cycle",
  },
];