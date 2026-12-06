"use client";
import { client } from "@/lib/db";

export const responseStatusText = {
  200: "OK",
  201: "Created",
  202: "Accepted",
  204: "No Content",
  400: "Bad Request",
  401: "Unauthorized",
  403: "Forbidden",
  404: "Not Found",
  405: "Method Not Allowed",
  409: "Conflict",
  422: "Unprocessable Entity",
  429: "Too Many Requests",
  500: "Internal Server Error",
  501: "Not Implemented",
  502: "Bad Gateway",
  503: "Service Unavailable",
};

export const databaseConfig = {
  tables: {
    users: {
      data: [
        { id: 1, username: "root", email: "root@ctf.local", role: "admin" },
        { id: 2, username: "shadow", email: "shadow@ctf.local", role: "user" },
        { id: 3, username: "cipher", email: "cipher@ctf.local", role: "user" },
        {
          id: 4,
          username: "ghost",
          email: "ghost@ctf.local",
          role: "moderator",
        },
      ],
      rules: {
        ownership_check: true,
        owner_field: "id",
        id_field: "id",
        allowed_to_add_fields: ["username", "email"],
        allow_view_all_rows: true,
        immutable_fields: ["id", "role"],
        fixed_default_fields: { role: "user", plan: "free" },
        allow_add_new_rows: true,
        id_generation: "increment",
        allow_add_new_fields: false,
      },
    },

    challenges: {
      data: [
        {
          id: 101,
          title: "SQL Injection 101",
          category: "web",
          difficulty: "easy",
          points: 100,
          active: true,
        },
        {
          id: 102,
          title: "Broken Authentication",
          category: "web",
          difficulty: "medium",
          points: 250,
          active: true,
        },
        {
          id: 103,
          title: "Memory Maze",
          category: "pwn",
          difficulty: "hard",
          points: 500,
          active: true,
        },
        {
          id: 104,
          title: "Hidden Signals",
          category: "forensics",
          difficulty: "medium",
          points: 300,
          active: false,
        },
      ],
      rules: {
        id_field: "id",
        allowed_to_add_fields: ["title", "category", "difficulty", "points"],
        immutable_fields: ["id"],
        allow_add_new_rows: false,
        id_generation: "increment",
      },
    },

    submissions: {
      data: [
        {
          id: 201,
          user_id: 2,
          challenge_id: 101,
          flag: "CTF{first_blood}",
          correct: true,
          submitted_at: "2026-12-01T10:30:00Z",
        },
        {
          id: 202,
          user_id: 3,
          challenge_id: 102,
          flag: "CTF{wrong_flag}",
          correct: false,
          submitted_at: "2026-12-01T11:15:00Z",
        },
        {
          id: 203,
          user_id: 2,
          challenge_id: 103,
          flag: "CTF{memory_master}",
          correct: true,
          submitted_at: "2026-12-02T09:20:00Z",
        },
      ],
      rules: {
        ownership_check: true,
        owner_field: "user_id",
        id_field: "id",
        allowed_to_add_fields: ["challenge_id", "flag"],
        immutable_fields: ["id", "user_id", "correct", "submitted_at"],
        fixed_default_fields: { correct: false },
        allow_add_new_rows: true,
        id_generation: "increment",
      },
    },

    profiles: {
      data: [
        {
          id: 1,
          user_id: 2,
          bio: "Learning web security.",
          country: "IN",
          reputation: 120,
        },
        {
          id: 2,
          user_id: 3,
          bio: "Interested in reverse engineering.",
          country: "US",
          reputation: 85,
        },
        {
          id: 3,
          user_id: 4,
          bio: "CTF moderator.",
          country: "GB",
          reputation: 450,
        },
      ],
      rules: {
        ownership_check: true,
        owner_field: "user_id",
        id_field: "id",
        allowed_to_add_fields: ["bio", "country"],
        immutable_fields: ["id", "user_id", "reputation"],
        allow_add_new_rows: false,
        allow_add_new_fields: false,
      },
    },

    announcements: {
      data: [
        {
          id: 301,
          title: "Season 4 is live",
          message: "New challenges are available.",
          author_id: 1,
          pinned: true,
        },
        {
          id: 302,
          title: "Scheduled maintenance",
          message: "The platform will be updated this weekend.",
          author_id: 4,
          pinned: false,
        },
      ],
      rules: {
        id_field: "id",
        owner_field: "author_id",
        allowed_to_add_fields: ["title", "message"],
        immutable_fields: ["id", "author_id"],
        allow_add_new_rows: true,
        id_generation: "uuid",
      },
    },
  },
};

export const initialRequests = [
  {
    id: "seed-1",
    method: "GET",
    url: "http://host.com/api/users/1",
    path: "/api/users/1",
    status: 200,
    statusText: "OK",
    requestText: "GET /api/users/1 HTTP/1.1\nHost: host.com",
    responseText: `[
  {
    "id": 1,
    "username": "root",
    "email": "root@ctf.local",
    "role": "admin",
    "plan": "pro"
  }
]`,
  },
  {
    id: "seed-2",
    method: "GET",
    url: "http://host.com/api/challenges/101",
    path: "/api/challenges/101",
    status: 200,
    statusText: "OK",
    requestText: "GET /api/challenges/101 HTTP/1.1\nHost: host.com",
    responseText: `[
  {
    "id": 101,
    "title": "SQL Injection 101",
    "category": "web",
    "difficulty": "easy",
    "points": 100,
    "active": true
  }
]`,
  },
];

export function createResponse(method, rawUrl, body = "", userId) {
  const DBclient = client();
  const serverRequest = DBclient.serverRequest;
  let parsedUrl;
  try {
    parsedUrl = new URL(rawUrl, "http://host.com");
  } catch {
    parsedUrl = new URL("http://host.com/");
  }

  const path = parsedUrl.pathname;
  const host = parsedUrl.host || "host.com";
  let status = 200;
  let statusText = "OK";
  let responseBody;

  const response = serverRequest(
    userId,
    method,
    path.includes("/api") ? `/${path.split("/api/")[1]}` : "",
    body && JSON.parse(body),
  );
  console.log(response);
  status = response.status;
  statusText = responseStatusText[status] || "Unknown Status";
  responseBody = response.data;

  const requestLine = `${method} ${path} HTTP/1.1\nHost: ${host}${body ? `\nContent-Type: application/json\n\n${body}` : ""}`;
  const responseText =
    responseBody === null ? "" : JSON.stringify(responseBody, null, 2);

  return {
    id: `request-${Date.now()}-${Math.random().toString(16).slice(2, 7)}`,
    method,
    url: rawUrl,
    path,
    status,
    statusText,
    requestText: requestLine,
    responseText,
  };
}

export function buildRawConfig(config) {
  return `defineDB(${JSON.stringify(config, null, 2)});`;
}
