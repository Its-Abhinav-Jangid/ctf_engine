export const databaseConfig = {
  tables: {
    users: {
      data: [
        { id: 1, name: "John Doe", role: "user" },
        { id: 2, name: "Sally", role: "admin" },
      ],
      rules: {
        ownership_check: true,
        owner_field: "id",
        id_field: "id",
        allowed_to_add_fields: ["name"],
        allow_view_all_rows: true,
        immutable_fields: ["role", "id"],
        fixed_default_fields: { role: "user", plan: "free" },
        allow_add_new_rows: true,
        id_generation: "increment",
        allow_add_new_fields: false,
      },
    },
    tasks: {
      data: [
        { id: 21, text: "Finish API documentation", owner_id: 1 },
        { id: 22, text: "Review access controls", owner_id: 2 },
      ],
      rules: {
        ownership_check: true,
        owner_field: "owner_id",
        id_field: "id",
        allowed_to_add_fields: ["text"],
      },
    },
  },
};

export const initialRequests = [
  {
    id: "seed-1",
    method: "GET",
    url: "http://host.com/api/user/1",
    path: "/api/user/1",
    status: 200,
    statusText: "OK",
    requestText: "GET /api/user/1 HTTP/1.1\nHost: host.com",
    responseText: `{
  "data": [
    {
      "id": 56,
      "name": "Sally",
      "role": "admin"
    }
  ]
}`,
  },
  {
    id: "seed-2",
    method: "GET",
    url: "http://host.com/api/user/2",
    path: "/api/user/2",
    status: 403,
    statusText: "Forbidden",
    requestText: "GET /api/user/2 HTTP/1.1\nHost: host.com",
    responseText: `{
  "error": "Forbidden",
  "message": "Ownership check failed"
}`,
  },
];

export function createMockResponse(method, rawUrl, body = "") {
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

  if (method === "GET" && path === "/api/user/1") {
    responseBody = {
      data: [{ id: 56, name: "Sally", role: "admin" }],
    };
  } else if (method === "GET" && path === "/api/user/2") {
    status = 403;
    statusText = "Forbidden";
    responseBody = {
      error: "Forbidden",
      message: "Ownership check failed",
    };
  } else if (method === "GET" && path === "/api/users") {
    responseBody = { data: databaseConfig.tables.users.data };
  } else if (method === "POST" && path === "/api/user") {
    status = 201;
    statusText = "Created";
    let payload = {};
    try {
      payload = body ? JSON.parse(body) : {};
    } catch {
      status = 400;
      statusText = "Bad Request";
    }
    responseBody =
      status === 201
        ? { data: { id: 3, ...payload }, message: "User created in demo mode" }
        : { error: "Invalid JSON request body" };
  } else if (method === "DELETE" && path.startsWith("/api/user/")) {
    status = 204;
    statusText = "No Content";
    responseBody = null;
  } else {
    status = 404;
    statusText = "Not Found";
    responseBody = { error: "Not Found", path };
  }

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
