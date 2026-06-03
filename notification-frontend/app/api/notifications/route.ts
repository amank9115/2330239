import { NextRequest, NextResponse } from "next/server";
import { sampleNotifications } from "@/lib/notifications";

const REMOTE_URL = "http://4.224.186.213/evaluation-service/notification";

function getFallbackNotifications(searchParams: URLSearchParams) {
  const limit = Number(searchParams.get("limit") ?? "10");
  const page = Number(searchParams.get("page") ?? "1");
  const type = searchParams.get("notification_type")?.toLowerCase();

  const filtered = type
    ? sampleNotifications.filter(
        (notification) => notification.Type.toLowerCase() === type,
      )
    : sampleNotifications;

  const start = (Math.max(page, 1) - 1) * Math.max(limit, 1);
  return filtered.slice(start, start + Math.max(limit, 1));
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const forwardedParams = new URLSearchParams();

  for (const key of ["limit", "page", "notification_type"]) {
    const value = searchParams.get(key);
    if (value) {
      forwardedParams.set(key, value);
    }
  }

  try {
    const response = await fetch(`${REMOTE_URL}?${forwardedParams.toString()}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Remote API returned ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json({
      notifications: Array.isArray(data.notifications) ? data.notifications : [],
      source: "remote",
    });
  } catch (error) {
    return NextResponse.json(
      {
        notifications: getFallbackNotifications(searchParams),
        source: "fallback",
        error:
          error instanceof Error
            ? error.message
            : "Remote notification API is unavailable",
      },
      { status: 200 },
    );
  }
}
