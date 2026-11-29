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
        ownership_check: true,
        owner_field: "id",
        allow_view_all_rows: true,
        immutable_fields: ["role", "id"],
        // allow_add_new_fields: true,
      },
    },
    tasks: {
      data: [
        { id: 21, text: "text data", owner_id: 1 },
        { id: 22, text: "text 2", owner_id: 2 },
      ],
      rules: {
        ownership_check: true,
        allow_view_all_rows: true,
        owner_field: "owner_id",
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
  return DB.tables[table].data.filter((d) => String(d.id) === String(id));
}

function findRowIndex(table, id) {
  return DB.tables[table].data.findIndex((d) => String(d.id) === String(id));
}

function getRules(table) {
  return DB.tables[table].rules;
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

  if (method === "GET") {
    const ownership_check = DB.tables[table]?.rules?.ownership_check;
    const allow_view_all_rows = DB.tables[table]?.rules?.allow_view_all_rows;
    if (!id && allow_view_all_rows) {
      // if its requesting the whole table and allow_view_all_rows is enabled
      return response(200, DB.tables[table].data);
    }
    if (ownership_check) {
      data = DB.tables[table].data.filter((d) => String(d.id) === String(id));
      if (data.length === 0) {
        return response(404, []);
      }
      if (data.length > 0 && String(data[0][owner_field]) !== String(userId)) {
        return response(403, []);
      }
      return response(200, data);
    } else {
      data = DB.tables[table].data.filter((d) => String(d.id) === String(id));
      return response(200, data);
    }
  }

  if (method === "DELETE") {
    const id = parts[2];
    const ownership_check = DB.tables[table]?.rules?.ownership_check;
    const row = DB.tables[table].data.find((d) => String(d.id) === String(id));
    if (!id) return response(400, []);
    if (!row) return response(404, []);
    if (ownership_check) {
      if (String(row[owner_field]) !== String(userId)) {
        return response(403, []);
      }
    }
    DB.tables[table].data = DB.tables[table].data.filter(
      (d) => String(d.id) !== String(id),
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
    const rules = getRules(table);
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

  return response(405, []);
}
console.log(
  serverRequest(2, "PUT", "/users/2", { id: 7, text: "fsdf", name: "anshu" }),
);
console.log(DB.tables.users);
