"use client";

import { useDatabaseStorage } from "@/store/databaseStore";
import { useState } from "react";

const tabs = ["Raw", "Tables", "Rules"];

const inputClass =
  "w-full min-w-0 border border-line bg-ink px-3 py-[7px] font-mono text-[13px] text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-teal";
const labelClass =
  "mb-1.5 block font-mono text-xs font-semibold uppercase tracking-wide text-muted";

function TabButton({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-[39px] border-2 px-[18px] font-mono text-[16px] transition ${active ? "border-teal bg-panel text-slate-100" : "border-transparent bg-line text-slate-200 hover:border-teal/50 hover:bg-line/90"}`}
    >
      {label}
    </button>
  );
}

function RawEditor({ value, onChange, onBlur }) {
  return (
    <div className="relative flex min-h-0 flex-1 overflow-hidden bg-panel">
      <textarea
        aria-label="Raw database configuration"
        spellCheck="false"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        className="min-h-0 min-w-0 flex-1 resize-none overflow-auto bg-transparent px-[8px] py-[3px] font-mono text-[13px] leading-[1.55] text-slate-100 outline-none selection:bg-teal/30"
      />
    </div>
  );
}

function TablesView() {
  const tables = useDatabaseStorage((state) => state.tables);

  const tableEntries = Object.entries(tables);

  return (
    <div className="min-h-0 flex-1 space-y-5 overflow-auto p-3 sm:p-4">
      {tableEntries.length === 0 ? (
        <p className="font-mono text-sm text-muted">No tables configured.</p>
      ) : (
        tableEntries.map(([tableName, table]) => {
          const rows = Array.isArray(table?.data) ? table.data : [];
          const columns = [...new Set(rows.flatMap((row) => Object.keys(row)))];
          const ruleCount = Object.keys(table?.rules || {}).length;
          return (
            <section key={tableName} className="min-w-0">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 bg-teal" />
                  <h3 className="font-mono text-sm font-semibold text-teal">
                    {tableName}
                  </h3>
                </div>
                <span className="font-mono text-[11px] text-muted">
                  {rows.length} rows · {ruleCount} rules
                </span>
              </div>
              <div className="overflow-x-auto border border-line">
                <table className="w-full border-collapse text-left font-mono text-xs sm:text-sm">
                  <thead className="bg-ink/60 text-muted">
                    <tr>
                      {columns.map((column) => (
                        <th
                          key={column}
                          className="border-b border-line px-3 py-2 font-medium"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row, index) => (
                      <tr
                        key={`${tableName}-${index}`}
                        className="border-b border-line/70 last:border-0 hover:bg-line/15"
                      >
                        {columns.map((column) => (
                          <td
                            key={column}
                            className="whitespace-nowrap px-3 py-2 text-slate-200"
                          >
                            {String(row[column] ?? "")}
                          </td>
                        ))}
                      </tr>
                    ))}
                    {rows.length === 0 && (
                      <tr>
                        <td
                          colSpan={Math.max(columns.length, 1)}
                          className="px-3 py-3 text-muted"
                        >
                          This table is empty.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}

function RuleSection({ title, description, children }) {
  return (
    <section className="border border-line/80 bg-ink/20">
      <div className="border-b border-line/70 px-3 py-2">
        <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-teal">
          {title}
        </h4>
        {description && (
          <p className="mt-1 text-[11px] leading-4 text-muted">{description}</p>
        )}
      </div>
      <div className="space-y-3 p-3">{children}</div>
    </section>
  );
}

function TextRule({
  label,
  description,
  value,
  onChange,
  placeholder = "Enter field name",
}) {
  return (
    <label className="block">
      <span className={labelClass}>{label}</span>
      {description && (
        <span className="mb-1.5 block text-[11px] leading-4 text-muted">
          {description}
        </span>
      )}
      <input
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className={inputClass}
      />
    </label>
  );
}

function ToggleRule({ label, description, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 border-b border-line/50 pb-3 last:border-0 last:pb-0">
      <span className="min-w-0">
        <span className="block font-mono text-sm text-slate-100">{label}</span>
        <span className="mt-1 block text-[11px] leading-4 text-muted">
          {description}
        </span>
      </span>
      <input
        type="checkbox"
        checked={Boolean(checked)}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-teal"
      />
    </label>
  );
}

function StringArrayEditor({
  label,
  description,
  values = [],
  onChange,
  note,
}) {
  const [draft, setDraft] = useState("");

  function addValue(event) {
    event.preventDefault();
    const nextValue = draft.trim();
    if (!nextValue || values.includes(nextValue)) return;
    onChange([...values, nextValue]);
    setDraft("");
  }

  function removeValue(value) {
    onChange(values.filter((item) => item !== value));
  }

  return (
    <div>
      <span className={labelClass}>{label}</span>
      {description && (
        <p className="mb-2 text-[11px] leading-4 text-muted">{description}</p>
      )}
      <form onSubmit={addValue} className="flex gap-2">
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Add a field name"
          className={inputClass}
        />
        <button
          type="submit"
          className="shrink-0 border border-line bg-line px-3 font-mono text-xs text-slate-100 transition hover:border-teal hover:text-teal"
        >
          ADD
        </button>
      </form>
      <div className="mt-2 flex min-h-7 flex-wrap gap-2">
        {values.map((value) => (
          <span
            key={value}
            className="inline-flex items-center gap-2 border border-line bg-panel px-2 py-1 font-mono text-xs text-teal"
          >
            {value}
            <button
              type="button"
              onClick={() => removeValue(value)}
              aria-label={`Remove ${value}`}
              className="text-muted transition hover:text-white"
            >
              ×
            </button>
          </span>
        ))}
        {values.length === 0 && (
          <span className="text-[11px] italic text-slate-500">
            No fields configured
          </span>
        )}
      </div>
      {note && (
        <p className="mt-2 border-l-2 border-teal/70 pl-2 text-[11px] leading-4 text-muted">
          {note}
        </p>
      )}
    </div>
  );
}

function FixedDefaultsEditor({ value = {}, onChange }) {
  const [draft, setDraft] = useState(() => JSON.stringify(value, null, 2));
  const [error, setError] = useState("");

  function apply() {
    try {
      const parsed = JSON.parse(draft || "{}");
      if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") {
        throw new Error("Expected a JSON object.");
      }
      onChange(parsed);
      setError("");
    } catch {
      setError('Enter a valid JSON object, for example { "role": "user" }.');
    }
  }

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className={labelClass + " mb-0"}>Fixed default fields</span>
        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={apply}
          className="font-mono text-[10px] font-semibold text-teal hover:text-white"
        >
          APPLY JSON
        </button>
      </div>
      <p className="mb-2 text-[11px] leading-4 text-muted">
        Fields forced onto new objects during POST requests.
      </p>
      <textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={apply}
        rows={4}
        spellCheck="false"
        className="w-full resize-y border border-line bg-ink px-3 py-2 font-mono text-xs leading-5 text-slate-100 outline-none focus:border-teal"
      />
      {error && <p className="mt-1 text-[11px] text-rose-300">{error}</p>}
    </div>
  );
}

function RulesView({ config, onTableRulesChange }) {
  const tableNames = Object.keys(config?.tables || {});
  const [activeTable, setActiveTable] = useState(tableNames[0] || "");
  const selectedTable = tableNames.includes(activeTable)
    ? activeTable
    : tableNames[0] || "";

  if (!tableNames.length) {
    return (
      <div className="min-h-0 flex-1 p-4 font-mono text-sm text-muted">
        Create a table first to configure its rules.
      </div>
    );
  }

  const table = config.tables[selectedTable] || {};
  const rules = table.rules || {};
  const patchRules = (patch) =>
    onTableRulesChange(selectedTable, { ...rules, ...patch });
  const ownerFieldMissing =
    Boolean(rules.ownership_check) && !String(rules.owner_field || "").trim();

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
      <div className="shrink-0 border-b border-line bg-ink/30 px-3 py-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <label
            htmlFor="rules-table-select"
            className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted"
          >
            Configure table rules
          </label>
          <span className="font-mono text-[10px] text-muted">
            {tableNames.length} tables
          </span>
        </div>
        <select
          id="rules-table-select"
          value={selectedTable}
          onChange={(event) => setActiveTable(event.target.value)}
          className={inputClass}
        >
          {tableNames.map((name) => (
            <option key={name} value={name} className="bg-panel">
              {name}
            </option>
          ))}
        </select>
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted">
          <span className="h-1.5 w-1.5 bg-teal" />
          Editing{" "}
          <span className="font-mono font-semibold text-slate-100">
            {selectedTable}
          </span>{" "}
          only
          <span className="text-slate-500">·</span>
          <code className="text-slate-300">tables.{selectedTable}.rules</code>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-auto p-3">
        <RuleSection
          title="Mandatory rules"
          description="These rules must be defined for each table."
        >
          <TextRule
            label="id_field · string"
            description="Primary key used to target rows during CRUD operations."
            value={rules.id_field}
            onChange={(value) => patchRules({ id_field: value })}
            placeholder="e.g. id"
          />
          <div className="border-l-2 border-teal/70 bg-teal/5 p-2 text-[11px] leading-4 text-muted">
            <span className="font-semibold text-teal">Note:</span> It is highly
            recommended to also include this field in{" "}
            <code className="text-slate-100">immutable_fields</code>.
          </div>
          <StringArrayEditor
            label="allowed_to_add_fields · string[]"
            description="Fields users can create when adding or editing a row."
            values={rules.allowed_to_add_fields || []}
            key={`${selectedTable}-allowed-fields`}
            onChange={(values) => patchRules({ allowed_to_add_fields: values })}
          />
        </RuleSection>

        <RuleSection
          title="Ownership & access"
          description="Control row ownership and list access."
        >
          <ToggleRule
            label="ownership_check"
            description="Check ownership of the object during CRUD operations."
            checked={rules.ownership_check ?? false}
            onChange={(value) => patchRules({ ownership_check: value })}
          />
          <div>
            <TextRule
              label="owner_field · string"
              description="Field matched against loggedInUserId when checking ownership. Required when ownership_check is enabled."
              value={rules.owner_field}
              onChange={(value) => patchRules({ owner_field: value })}
              placeholder="e.g. owner_id"
            />
            {ownerFieldMissing && (
              <p className="mt-1 text-[11px] text-amber-300">
                Required while ownership_check is enabled.
              </p>
            )}
          </div>
          <ToggleRule
            label="allow_view_all_rows"
            description="Allow a full table GET request to return all rows."
            checked={rules.allow_view_all_rows ?? false}
            onChange={(value) => patchRules({ allow_view_all_rows: value })}
          />
        </RuleSection>

        <RuleSection
          title="Create & update"
          description="Configure which POST and PUT operations are permitted."
        >
          <ToggleRule
            label="allow_add_new_rows"
            description="Allow new rows to be created through POST requests."
            checked={rules.allow_add_new_rows ?? false}
            onChange={(value) => patchRules({ allow_add_new_rows: value })}
          />
          <ToggleRule
            label="allow_add_new_fields"
            description="Allow new fields that are not already present. This affects PUT requests only; POST uses allowed_to_add_fields."
            checked={rules.allow_add_new_fields ?? false}
            onChange={(value) => patchRules({ allow_add_new_fields: value })}
          />
          <FixedDefaultsEditor
            key={`${selectedTable}-${JSON.stringify(rules.fixed_default_fields || {})}`}
            value={rules.fixed_default_fields || {}}
            onChange={(value) => patchRules({ fixed_default_fields: value })}
          />
        </RuleSection>

        <RuleSection
          title="Field constraints"
          description="Protect server-managed fields and configure ID creation."
        >
          <StringArrayEditor
            label="immutable_fields · string[]"
            description="Fields users cannot change, such as id or role."
            values={rules.immutable_fields || []}
            key={`${selectedTable}-immutable-fields`}
            onChange={(values) => patchRules({ immutable_fields: values })}
            note="Recommended: include the id_field here to prevent primary-key changes."
          />
          <label className="block">
            <span className={labelClass}>id_generation</span>
            <span className="mb-1.5 block text-[11px] leading-4 text-muted">
              How the id_field is generated for new rows.
            </span>
            <select
              value={rules.id_generation || "increment"}
              onChange={(event) =>
                patchRules({ id_generation: event.target.value })
              }
              className={inputClass}
            >
              <option value="increment" className="bg-panel">
                increment (default)
              </option>
              <option value="uuid" className="bg-panel">
                uuid
              </option>
            </select>
          </label>
        </RuleSection>
      </div>
    </div>
  );
}

export default function DatabasePanel({
  config,
  rawConfig,
  setRawConfig,
  onConfigChange,
}) {
  const [activeTab, setActiveTab] = useState("Raw");
  const [rawError, setRawError] = useState("");

  function applyRawConfig() {
    try {
      const match = rawConfig.match(/^\s*defineDB\s*\(([\s\S]*)\)\s*;?\s*$/);
      const jsonSource = match ? match[1] : rawConfig;
      const parsed = JSON.parse(jsonSource);
      if (
        !parsed ||
        typeof parsed !== "object" ||
        !parsed.tables ||
        typeof parsed.tables !== "object"
      ) {
        throw new Error("The config must include a tables object.");
      }
      if (Object.prototype.hasOwnProperty.call(parsed, "rules")) {
        throw new Error("Rules must be defined inside each table.");
      }
      onConfigChange(parsed);
      setRawError("");
    } catch {
      setRawError(
        "Invalid config. Use defineDB({ tables: { ... } }) with valid JSON.",
      );
    }
  }

  function updateTableRules(tableName, nextRules) {
    const nextConfig = {
      ...config,
      tables: {
        ...config.tables,
        [tableName]: {
          ...config.tables[tableName],
          rules: nextRules,
        },
      },
    };
    onConfigChange(nextConfig);
  }

  return (
    <aside className="database-panel flex min-h-0 min-w-0 flex-col overflow-hidden border border-line bg-panel">
      <div className="flex h-[49px] shrink-0 items-center border-b-2 border-line px-[3px]">
        <h2 className="font-sans text-[20px] font-semibold tracking-tight text-teal">
          Database Configuration
        </h2>
      </div>
      <div className="flex h-[49px] shrink-0 items-start gap-[5px] px-[7px] pt-[8px]">
        {tabs.map((tab) => (
          <TabButton
            key={tab}
            label={tab}
            active={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          />
        ))}
      </div>
      {activeTab === "Raw" && (
        <>
          <RawEditor
            value={rawConfig}
            onChange={(value) => {
              setRawConfig(value);
              setRawError("");
            }}
            onBlur={applyRawConfig}
          />
          {rawError && (
            <div className="shrink-0 border-t border-line px-2 py-1 font-mono text-[10px] text-rose-300">
              {rawError}
            </div>
          )}
        </>
      )}
      {activeTab === "Tables" && <TablesView config={config} />}
      {activeTab === "Rules" && (
        <RulesView config={config} onTableRulesChange={updateTableRules} />
      )}
    </aside>
  );
}
