let DB = {};

export function defineDB(db) {
  DB = db;
}

defineDB({
  tables: {
    users: {
      data: [
        { id: 1, name: "test" },
        { id: 2, name: "id 2" },
      ],
      rules: {
        ownership_check: true,
        owner_field: "id",
        allow_view_all_rows: true,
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

export function serverRequest(userId, method, path) {
  const parts = path.split("/");
  const table = parts[1];

  let data;
  const owner_field = DB?.tables[table]?.rules?.owner_field;
  if (!DB.tables[table]?.data) {
    // If table does not exist return empty array
    return response(404, []);
  }

  if (method === "GET") {
    const id = parts[2];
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

  return response(405, []);
}
console.log(serverRequest(2, "DELETE", "/tasks/21"));
console.log(DB.tables.tasks);
