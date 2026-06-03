export type NotificationType = "placement" | "result" | "event" | "unknown";

export type CampusNotification = {
  ID: string;
  Type: string;
  Message: string;
  Timestamp: string;
};

export type NotificationResponse = {
  notifications: CampusNotification[];
  source: "remote" | "fallback";
  error?: string;
};

export const PRIORITY_WEIGHT: Record<NotificationType, number> = {
  placement: 3,
  result: 2,
  event: 1,
  unknown: 0,
};

export const sampleNotifications: CampusNotification[] = [
  {
    ID: "b283218f-ea5a-4b7c-93a9-1f2f240d64b0",
    Type: "Placement",
    Message: "CSX Corporation hiring registration closes tonight",
    Timestamp: "2026-05-31 18:30:00",
  },
  {
    ID: "63db2b52-e1a9-4e55-aa3c-8280ce04a7f1",
    Type: "Placement",
    Message: "Infosys internship shortlist released",
    Timestamp: "2026-05-30 09:15:00",
  },
  {
    ID: "a753e68e-463c-4477-970b-dcb01f0b7428",
    Type: "Placement",
    Message: "Campus drive aptitude round moved to Lab 4",
    Timestamp: "2026-05-27 11:00:00",
  },
  {
    ID: "6db44d6b-0e5d-4e70-a6a0-0112d4196c10",
    Type: "Placement",
    Message: "Resume review slot confirmation",
    Timestamp: "2026-05-20 14:20:00",
  },
  {
    ID: "d146095a-0d86-aa34-9e69-3f00a14576bc",
    Type: "Result",
    Message: "Mid-semester result published",
    Timestamp: "2026-05-31 17:51:30",
  },
  {
    ID: "0c2395b3-e56c-46a8-9f6f-eaf58761ad71",
    Type: "Result",
    Message: "Data Structures lab evaluation marks updated",
    Timestamp: "2026-05-29 16:10:00",
  },
  {
    ID: "c7ef9311-448d-401d-b2a7-ae6d2a63a7cb",
    Type: "Result",
    Message: "Revaluation request window is open",
    Timestamp: "2026-05-25 10:45:00",
  },
  {
    ID: "77383e42-5f31-4884-bfdc-fd55a3356055",
    Type: "Result",
    Message: "Quiz 2 result uploaded",
    Timestamp: "2026-05-18 12:00:00",
  },
  {
    ID: "81589ada-0ad3-4f77-9554-f52fb558e09d",
    Type: "Event",
    Message: "Farewell ceremony venue changed",
    Timestamp: "2026-05-31 19:00:00",
  },
  {
    ID: "e29571b1-4ca0-471f-99fd-c1d949128dc7",
    Type: "Event",
    Message: "Hackathon team registration opens",
    Timestamp: "2026-05-30 20:45:00",
  },
  {
    ID: "4ba70d76-0917-4375-b1f2-8da33bcb8961",
    Type: "Event",
    Message: "Library orientation session",
    Timestamp: "2026-05-28 13:30:00",
  },
  {
    ID: "29d66cb6-6e7a-4487-8d5b-ac7003a6c43b",
    Type: "Event",
    Message: "Sports meet volunteer briefing",
    Timestamp: "2026-05-24 09:00:00",
  },
];

export function normalizeType(type: string): NotificationType {
  const normalized = type.trim().toLowerCase();

  if (
    normalized === "placement" ||
    normalized === "result" ||
    normalized === "event"
  ) {
    return normalized;
  }

  return "unknown";
}

export function toTime(timestamp: string): number {
  return new Date(timestamp.replace(" ", "T")).getTime();
}

export function sortByPriority(
  notifications: CampusNotification[],
): CampusNotification[] {
  return [...notifications].sort((left, right) => {
    const leftWeight = PRIORITY_WEIGHT[normalizeType(left.Type)];
    const rightWeight = PRIORITY_WEIGHT[normalizeType(right.Type)];

    if (rightWeight !== leftWeight) {
      return rightWeight - leftWeight;
    }

    return toTime(right.Timestamp) - toTime(left.Timestamp);
  });
}
