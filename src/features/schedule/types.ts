export type ScheduleViewType = "midweek" | "weekend" | "ministry";

export type MeetingSong = {
  number: number;
  title: string;
};

export type MeetingAssignment = {
  number?: number;
  title: string;
  minutes?: number;
  assignee: string;
};

export type CongregationBibleStudy = {
  title: string;
  minutes: number;
  conductor: string;
  reader: string;
};

export type MidweekOpening = {
  chairman: string;
  secondaryChairman?: string;
  openingSong: MeetingSong;
  openingPrayer: string;
};

export type MidweekTreasures = {
  firstAssignment: MeetingAssignment;
  spiritualGems: { assignee: string };
  bibleReading: { minutes: number; assignee: string };
};

export type MidweekFieldMinistry = MeetingAssignment;

export type MidweekLivingAsChristians = {
  assignment7: MeetingAssignment;
  assignment8?: MeetingAssignment;
  congregationBibleStudy: CongregationBibleStudy;
};

export type MidweekClosing = {
  closingSong: MeetingSong;
  closingPrayer: string;
};

export type MeetingDuties = {
  audio?: string;
  video?: string;
  microphones?: string[];
  platform?: string;
  attendants?: string[];
  door?: string;
  cleaningGroup?: number;
};

export type ZoomDetails = {
  meetingId: string;
  password: string;
  joinUrl?: string;
};

export type MidweekMeeting = {
  date: string;
  opening: MidweekOpening;
  treasures: MidweekTreasures;
  fieldMinistry: MidweekFieldMinistry[];
  livingAsChristians: MidweekLivingAsChristians;
  closing: MidweekClosing;
  duties: MeetingDuties;
  zoom?: ZoomDetails;
};

export type WeekendPublicTalk = {
  title: string;
  speaker: string;
  congregation: string;
};

export type WatchtowerStudy = {
  openingSong: MeetingSong;
  reader: string;
};

export type OutgoingSpeaker = {
  id: string;
  speakerName: string;
  congregationName: string;
  city: string;
  stateProvince: string;
  country: string;
  meetingDate: string;
  meetingTime: string;
  talkTitle: string;
};

export type WeekendMeeting = {
  date: string;
  chairman: string;
  publicTalk: WeekendPublicTalk;
  watchtower: WatchtowerStudy;
  outgoingSpeakers: OutgoingSpeaker[];
  duties: MeetingDuties;
  zoom?: ZoomDetails;
};

export type MinistryActivity = {
  id: string;
  name: string;
  date: string;
  startTime: string;
  endTime?: string;
  location: string;
  groupInfo?: string;
  instructions?: string;
};

/** Congregation schedule for a calendar week (keyed by week start, YYYY-MM-DD). */
export type WeeklySchedule = {
  weekStart: string;
  midweek: MidweekMeeting | null;
  weekend: WeekendMeeting | null;
  ministryActivities: MinistryActivity[];
};