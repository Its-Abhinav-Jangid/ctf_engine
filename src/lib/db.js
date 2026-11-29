import { randomUUID } from "crypto";

let DB = {};

export function defineDB(db) {
  DB = db;
}

defineDB({
  tables: {
    users: {
      data: [
        { id: 1, name: "test", role: "user" },
        { id: 2, name: "id 2" },
      ],
      rules: {
        ownership_check: true, // optional, default: false
        owner_field: "id", // required if ownership_check: true
        id_field: "id", // required
        allowed_to_add_fields: ["name"], // required
        allow_view_all_rows: true, // optional, default: false
        immutable_fields: ["role", "id"], // optional
        fixed_default_fields: { role: "user", plan: "free" }, // optional, fixed fields on object creation
        allow_add_new_rows: true, // if POST is allowed, default: false
        id_generation: "increment", //optional,  "increment"(default) | "uuid",
        allow_add_new_fields: false, // optional, default: false
      },
    },
    tasks: {
      data: [
        { id: 21, text: "text data", owner_id: 1 },
        { id: 22, text: "text 2", owner_id: 2 },
      ],
      rules: {
        ownership_check: true, // optional, default: false
        owner_field: "owner_id", // required if ownership_check: true
        id_field: "id", // required
        allowed_to_add_fields: ["text"], // required
      },
    },
  },
});

function response(status, data) {
  return {
    data,
    status,
  };
}

function findRows(table, id) {
  const idField = getRules(table).id_field;

  return DB.tables[table].data.filter((d) => String(d[idField]) === String(id));
}

function findRowIndex(table, id) {
  const idField = getRules(table).id_field;

  return DB.tables[table].data.findIndex(
    (d) => String(d[idField]) === String(id),
  );
}

function getRules(table) {
  return DB.tables[table].rules;
}

function generateIncrementingId(table) {
  const idField = getRules(table).id_field || "id";

  const rows = DB.tables[table].data;

  const maxId = rows.reduce((max, row) => {
    const id = Number(row[idField]);
    return Number.isSafeInteger(id) ? Math.max(max, id) : max;
  }, 0);

  return maxId + 1;
}

export function serverRequest(userId, method, path, body) {
  const parts = path.split("/");
  const table = parts[1];
  const id = parts[2];
  let data;
  const owner_field = DB?.tables[table]?.rules?.owner_field;
  if (!DB.tables[table]?.data) {
    // If table does not exist return empty array
    return response(404, []);
  }
  const rules = getRules(table);

  if (method === "GET") {
    const ownership_check = DB.tables[table]?.rules?.ownership_check;
    const allow_view_all_rows = DB.tables[table]?.rules?.allow_view_all_rows;
    if (!id && allow_view_all_rows) {
      // if its requesting the whole table and allow_view_all_rows is enabled
      return response(200, DB.tables[table].data);
    }
    if (ownership_check) {
      data = DB.tables[table].data.filter(
        (d) => String(d[rules.id_field]) === String(id),
      );
      if (data.length === 0) {
        return response(404, []);
      }
      if (data.length > 0 && String(data[0][owner_field]) !== String(userId)) {
        return response(403, []);
      }
      return response(200, data);
    } else {
      data = DB.tables[table].data.filter(
        (d) => String(d[rules.id_field]) === String(id),
      );
      return response(200, data);
    }
  }

  if (method === "DELETE") {
    const id = parts[2];
    const ownership_check = DB.tables[table]?.rules?.ownership_check;
    const row = DB.tables[table].data.find(
      (d) => String(d[rules.id_field]) === String(id),
    );
    if (!id) return response(400, []);
    if (!row) return response(404, []);
    if (ownership_check) {
      if (String(row[owner_field]) !== String(userId)) {
        return response(403, []);
      }
    }
    DB.tables[table].data = DB.tables[table].data.filter(
      (d) => String(d[rules.id_field]) !== String(id),
    );
    return response(200, row);
  }

  if (method === "PUT") {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return response(400, []);
    }
    const rows = findRows(table, id);
    if (rows.length === 0) return response(404, []);
    let row = rows[0];

    if (rules.ownership_check) {
      if (String(row[rules.owner_field]) !== String(userId))
        return response(403, []);
    }

    const rowIndex = findRowIndex(table, id);
    // if allow new fields in enabled, loop over the body and change the row
    if (rules.allow_add_new_fields) {
      for (const key in body) {
        if (
          rules.ownership_check &&
          rules?.owner_field &&
          String(key) === String(DB.tables[table].rules.owner_field)
        )
          continue;
        if (!rules.immutable_fields) {
          row[key] = body[key];
        } else if (!rules.immutable_fields.find((d) => d === key)) {
          row[key] = body[key];
        }
      }
      DB.tables[table].data[rowIndex] = row;
      return response(200, row);
    }
    // else loop over the row and change the values
    for (const key in row) {
      if (
        rules.ownership_check &&
        rules?.owner_field &&
        String(key) === String(DB.tables[table].rules.owner_field)
      )
        continue;
      if (Object.hasOwn(body, key)) {
        if (!rules.immutable_fields) {
          row[key] = body[key];
        } else if (!rules.immutable_fields.find((d) => d === key)) {
          row[key] = body[key];
        }
      }
    }
    DB.tables[table].data[rowIndex] = row;
    return response(200, row);
  }

  if (method === "POST") {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return response(400, []);
    }
    if (!rules.allow_add_new_rows) return response(403, []);
    if (id) return response(403, []); // Cannot create nested objects
    let new_row = {};
    let id_field = "id";
    console.log(new_row);

    for (const field in body) {
      if (!rules.allowed_to_add_fields.includes(field)) {
        return response(400, {
          error: `Field "${field}" is not allowed`,
        });
      }
      new_row[field] = body[field];
    }

    if (rules.fixed_default_fields) {
      new_row = { ...new_row, ...rules.fixed_default_fields };
    }

    if (rules.id_field) {
      id_field = rules.id_field;
    }
    if (rules.id_generation === "uuid") {
      new_row[id_field] = randomUUID();
    } else {
      new_row[id_field] = generateIncrementingId(table);
    }

    DB.tables[table].data.push(new_row);
    return response(201, new_row);
  }

  return response(405, []);
}
console.log(
  serverRequest(2, "POST", "/users/", { id: 7, text: "fsdf", name: "anshu" }),
);
console.log(DB.tables.users);
