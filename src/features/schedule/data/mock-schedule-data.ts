import type { MeetingDuties, WeeklySchedule } from "@/features/schedule/types";

const midweekZoom = {
  meetingId: "842 1963 4421",
  password: "LHall2026",
  joinUrl: "https://zoom.us/j/84219634421",
};

const weekendZoom = {
  meetingId: "915 8832 1098",
  password: "WeekendKH",
  joinUrl: "https://zoom.us/j/91588321098",
};

const dutiesMidweekDec14: MeetingDuties = {
  audio: "Daniel Ortiz",
  video: "Miguel Santos",
  microphones: ["Luis Ramírez", "Carlos Vélez"],
  platform: "Jorge Méndez",
  attendants: ["Ana Torres", "Pedro Gómez", "Sofía Ruiz"],
  door: "Elena Castillo",
  cleaningGroup: 2,
};

export const weeklySchedulesByWeekStart: Record<string, WeeklySchedule> = {
  "2026-12-07": {
    weekStart: "2026-12-07",
    midweek: {
      date: "2026-12-10",
      opening: {
        chairman: "Roberto Núñez",
        secondaryChairman: "Laura Méndez",
        openingSong: { number: 8, title: "Jehovah Is Our Refuge" },
        openingPrayer: "Felipe Herrera",
      },
      treasures: {
        firstAssignment: {
          title: "Treasures From God's Word",
          minutes: 10,
          assignee: "David Peña",
        },
        spiritualGems: { assignee: "Marta López" },
        bibleReading: { minutes: 4, assignee: "Andrés Reyes" },
      },
      fieldMinistry: [
        {
          number: 4,
          title: "Starting a Conversation",
          minutes: 3,
          assignee: "Camila Ruiz",
        },
        {
          number: 5,
          title: "Following Up",
          minutes: 4,
          assignee: "Tomás Rivera",
        },
        {
          number: 6,
          title: "Making Disciples",
          minutes: 5,
          assignee: "Isabel Castro",
        },
      ],
      livingAsChristians: {
        assignment7: {
          number: 7,
          title: "Blessings From Loyalty",
          minutes: 15,
          assignee: "Héctor Morales",
        },
        assignment8: {
          number: 8,
          title: "Congregation Needs",
          minutes: 5,
          assignee: "Patricia Vega",
        },
        congregationBibleStudy: {
          title: "Enjoy Life Forever! — Lesson 12",
          minutes: 30,
          conductor: "Roberto Núñez",
          reader: "Natalia Ortiz",
        },
      },
      closing: {
        closingSong: { number: 121, title: "We Must Have Faith" },
        closingPrayer: "Laura Méndez",
      },
      duties: dutiesMidweekDec14,
      zoom: midweekZoom,
    },
    weekend: {
      date: "2026-12-07",
      chairman: "Guillermo Salas",
      publicTalk: {
        title: "Keep Walking in Faith",
        speaker: "Mark Thompson",
        congregation: "Northside English",
      },
      watchtower: {
        openingSong: { number: 34, title: "Walking in Integrity" },
        reader: "Ricardo Domínguez",
      },
      outgoingSpeakers: [],
      duties: {
        audio: "Daniel Ortiz",
        microphones: ["Luis Ramírez"],
        attendants: ["Ana Torres", "Pedro Gómez"],
        door: "Elena Castillo",
        cleaningGroup: 1,
      },
      zoom: weekendZoom,
    },
    ministryActivities: [
      {
        id: "m-1",
        name: "Field Service",
        date: "2026-12-11",
        startTime: "9:30 AM",
        endTime: "11:30 AM",
        location: "Kingdom Hall — Main entrance",
        groupInfo: "Groups 1–3",
      },
    ],
  },
  "2026-12-14": {
    weekStart: "2026-12-14",
    midweek: {
      date: "2026-12-18",
      opening: {
        chairman: "Jorge Méndez",
        openingSong: { number: 44, title: "A Prayer of the Lowly One" },
        openingPrayer: "Miguel Santos",
      },
      treasures: {
        firstAssignment: {
          title: "Showing Respect for Authority",
          minutes: 10,
          assignee: "Sandra Jiménez",
        },
        spiritualGems: { assignee: "Felipe Herrera" },
        bibleReading: { minutes: 4, assignee: "Lucía Fernández" },
      },
      fieldMinistry: [
        {
          number: 4,
          title: "Starting a Conversation",
          minutes: 3,
          assignee: "Diego Castro",
        },
        {
          number: 5,
          title: "Following Up",
          minutes: 4,
          assignee: "Valentina Morales",
        },
        {
          number: 6,
          title: "Making Disciples",
          minutes: 5,
          assignee: "Emilio Ríos",
        },
      ],
      livingAsChristians: {
        assignment7: {
          number: 7,
          title: "Imitate Jesus' Humility",
          minutes: 15,
          assignee: "Claudia Paredes",
        },
        congregationBibleStudy: {
          title: "Enjoy Life Forever! — Lesson 13",
          minutes: 30,
          conductor: "Jorge Méndez",
          reader: "Andrés Reyes",
        },
      },
      closing: {
        closingSong: { number: 18, title: "Jehovah Is Our King" },
        closingPrayer: "Daniel Ortiz",
      },
      duties: dutiesMidweekDec14,
      zoom: midweekZoom,
    },
    weekend: {
      date: "2026-12-14",
      chairman: "Francisco Luna",
      publicTalk: {
        title: "How to Keep Your Hope Alive",
        speaker: "Jonathan Miller",
        congregation: "Riverside Congregation",
      },
      watchtower: {
        openingSong: { number: 67, title: "Life Depends on God's Word" },
        reader: "María Delgado",
      },
      outgoingSpeakers: [
        {
          id: "out-1",
          speakerName: "Aaron Brooks",
          congregationName: "Central English",
          city: "Austin",
          stateProvince: "TX",
          country: "United States",
          meetingDate: "December 14, 2026",
          meetingTime: "10:00 AM",
          talkTitle: "Strengthen Your Faith",
        },
        {
          id: "out-2",
          speakerName: "Paul Henderson",
          congregationName: "Westside",
          city: "San Antonio",
          stateProvince: "TX",
          country: "United States",
          meetingDate: "December 14, 2026",
          meetingTime: "2:00 PM",
          talkTitle: "Keep Serving With Joy",
        },
      ],
      duties: {
        audio: "Daniel Ortiz",
        video: "Miguel Santos",
        microphones: ["Carlos Vélez", "Luis Ramírez"],
        platform: "Francisco Luna",
        attendants: ["Pedro Gómez", "Sofía Ruiz"],
        door: "Elena Castillo",
        cleaningGroup: 3,
      },
      zoom: weekendZoom,
    },
    ministryActivities: [
      {
        id: "m-2",
        name: "Field Service",
        date: "2026-12-16",
        startTime: "6:30 PM",
        endTime: "8:00 PM",
        location: "Kingdom Hall — Rear parking lot",
        groupInfo: "Group 2",
        instructions: "Bring territory cards if available.",
      },
      {
        id: "m-3",
        name: "Field Service",
        date: "2026-12-20",
        startTime: "9:30 AM",
        endTime: "12:00 PM",
        location: "Kingdom Hall — Main entrance",
        groupInfo: "All groups",
      },
      {
        id: "m-4",
        name: "Return Visit Support",
        date: "2026-12-20",
        startTime: "1:30 PM",
        endTime: "3:00 PM",
        location: "Kingdom Hall — Library",
        instructions: "Coordinate with your service overseer before attending.",
      },
    ],
  },
  "2026-12-21": {
    weekStart: "2026-12-21",
    midweek: {
      date: "2026-12-24",
      opening: {
        chairman: "Laura Méndez",
        secondaryChairman: "Roberto Núñez",
        openingSong: { number: 55, title: "Grant Us Boldness" },
        openingPrayer: "Héctor Morales",
      },
      treasures: {
        firstAssignment: {
          title: "Encourage One Another",
          minutes: 10,
          assignee: "Natalia Ortiz",
        },
        spiritualGems: { assignee: "Patricia Vega" },
        bibleReading: { minutes: 4, assignee: "Tomás Rivera" },
      },
      fieldMinistry: [
        {
          number: 4,
          title: "Starting a Conversation",
          minutes: 3,
          assignee: "Camila Ruiz",
        },
        {
          number: 5,
          title: "Following Up",
          minutes: 4,
          assignee: "Isabel Castro",
        },
        {
          number: 6,
          title: "Making Disciples",
          minutes: 5,
          assignee: "Diego Castro",
        },
      ],
      livingAsChristians: {
        assignment7: {
          number: 7,
          title: "Demonstrate Kindness",
          minutes: 15,
          assignee: "David Peña",
        },
        assignment8: {
          number: 8,
          title: "Local Announcements",
          minutes: 5,
          assignee: "Marta López",
        },
        congregationBibleStudy: {
          title: "Enjoy Life Forever! — Lesson 14",
          minutes: 30,
          conductor: "Laura Méndez",
          reader: "Sandra Jiménez",
        },
      },
      closing: {
        closingSong: { number: 93, title: "Bless Our Meeting Together" },
        closingPrayer: "Roberto Núñez",
      },
      duties: {
        audio: "Felipe Herrera",
        microphones: ["Luis Ramírez"],
        attendants: ["Ana Torres"],
        cleaningGroup: 4,
      },
    },
    weekend: {
      date: "2026-12-21",
      chairman: "Guillermo Salas",
      publicTalk: {
        title: "Finding Comfort in God's Promises",
        speaker: "Edward Clark",
        congregation: "Downtown Congregation",
      },
      watchtower: {
        openingSong: { number: 88, title: "Make Me Know Your Ways" },
        reader: "Ricardo Domínguez",
      },
      outgoingSpeakers: [
        {
          id: "out-3",
          speakerName: "Steven Walsh",
          congregationName: "Lakeview",
          city: "Houston",
          stateProvince: "TX",
          country: "United States",
          meetingDate: "December 21, 2026",
          meetingTime: "10:00 AM",
          talkTitle: "Walk by Faith",
        },
      ],
      duties: {
        audio: "Daniel Ortiz",
        door: "Elena Castillo",
        cleaningGroup: 1,
      },
    },
    ministryActivities: [
      {
        id: "m-5",
        name: "Field Service",
        date: "2026-12-27",
        startTime: "9:30 AM",
        location: "Kingdom Hall — Main entrance",
      },
    ],
  },
};

export function getWeeklySchedule(weekStartKey: string): WeeklySchedule {
  const schedule = weeklySchedulesByWeekStart[weekStartKey];
  if (schedule) {
    return schedule;
  }

  return {
    weekStart: weekStartKey,
    midweek: null,
    weekend: null,
    ministryActivities: [],
  };
}