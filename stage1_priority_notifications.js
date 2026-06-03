const notifications = [
  {
    ID: "b283218f-ea5a-4b7c-93a9-1f2f240d64b0",
    Type: "Placement",
    Message: "CSX Corporation hiring registration closes tonight",
    Timestamp: "2026-05-31 18:30:00",
    read: false,
  },
  {
    ID: "63db2b52-e1a9-4e55-aa3c-8280ce04a7f1",
    Type: "Placement",
    Message: "Infosys internship shortlist released",
    Timestamp: "2026-05-30 09:15:00",
    read: false,
  },
  {
    ID: "a753e68e-463c-4477-970b-dcb01f0b7428",
    Type: "Placement",
    Message: "Campus drive aptitude round moved to Lab 4",
    Timestamp: "2026-05-27 11:00:00",
    read: false,
  },
  {
    ID: "6db44d6b-0e5d-4e70-a6a0-0112d4196c10",
    Type: "Placement",
    Message: "Resume review slot confirmation",
    Timestamp: "2026-05-20 14:20:00",
    read: false,
  },
  {
    ID: "d146095a-0d86-aa34-9e69-3f00a14576bc",
    Type: "Result",
    Message: "Mid-semester result published",
    Timestamp: "2026-05-31 17:51:30",
    read: false,
  },
  {
    ID: "0c2395b3-e56c-46a8-9f6f-eaf58761ad71",
    Type: "Result",
    Message: "Data Structures lab evaluation marks updated",
    Timestamp: "2026-05-29 16:10:00",
    read: false,
  },
  {
    ID: "c7ef9311-448d-401d-b2a7-ae6d2a63a7cb",
    Type: "Result",
    Message: "Revaluation request window is open",
    Timestamp: "2026-05-25 10:45:00",
    read: false,
  },
  {
    ID: "77383e42-5f31-4884-bfdc-fd55a3356055",
    Type: "Result",
    Message: "Quiz 2 result uploaded",
    Timestamp: "2026-05-18 12:00:00",
    read: false,
  },
  {
    ID: "81589ada-0ad3-4f77-9554-f52fb558e09d",
    Type: "Event",
    Message: "Farewell ceremony venue changed",
    Timestamp: "2026-05-31 19:00:00",
    read: false,
  },
  {
    ID: "e29571b1-4ca0-471f-99fd-c1d949128dc7",
    Type: "Event",
    Message: "Hackathon team registration opens",
    Timestamp: "2026-05-30 20:45:00",
    read: false,
  },
  {
    ID: "4ba70d76-0917-4375-b1f2-8da33bcb8961",
    Type: "Event",
    Message: "Library orientation session",
    Timestamp: "2026-05-28 13:30:00",
    read: false,
  },
  {
    ID: "f163f14d-b0fd-4993-8a91-ef1d20c672c9",
    Type: "Placement",
    Message: "Older placement policy reminder",
    Timestamp: "2026-05-12 09:00:00",
    read: true,
  },
  {
    ID: "88fffc13-6ebc-4d42-89ee-88177fbe381b",
    Type: "Result",
    Message: "Previous semester transcript available",
    Timestamp: "2026-05-10 15:25:00",
    read: true,
  },
];

const PRIORITY_WEIGHT = {
  placement: 3,
  result: 2,
  event: 1,
};

function toTime(timestamp) {
  return new Date(timestamp.replace(" ", "T")).getTime();
}

function getTopPriorityNotifications(items, limit = 10) {
  return items
    .filter((notification) => notification.read === false)
    .toSorted((left, right) => {
      const leftWeight = PRIORITY_WEIGHT[left.Type.toLowerCase()] ?? 0;
      const rightWeight = PRIORITY_WEIGHT[right.Type.toLowerCase()] ?? 0;

      if (rightWeight !== leftWeight) {
        return rightWeight - leftWeight;
      }

      return toTime(right.Timestamp) - toTime(left.Timestamp);
    })
    .slice(0, limit);
}

const topNotifications = getTopPriorityNotifications(notifications, 10);

console.log("STAGE1 - Top 10 Priority Unread Notifications");
console.log("Priority rule: Placement > Result > Event, then newest first");
console.table(
  topNotifications.map((notification, index) => ({
    Rank: index + 1,
    Type: notification.Type,
    Message: notification.Message,
    Timestamp: notification.Timestamp,
    ID: notification.ID,
  })),
);

module.exports = {
  PRIORITY_WEIGHT,
  getTopPriorityNotifications,
  notifications,
};
