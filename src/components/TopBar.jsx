"use client";

import { useState } from "react";
import { useDatabaseStorage } from "@/store/databaseStore";

function Icon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 1024 1024"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M802.227463 198.333755c-0.554946 0.186347-57.300718 19.631977-147.033005 19.631977-45.72979 0-89.304302-9.292783-131.403395-18.276353-42.55677-9.047051-86.594077-18.465772-133.215671-18.465772-92.965716 0-124.477834 20.003648-127.801367 22.281792l-6.768906 4.676085v666.29747h31.512119V573.21196c12.553858-4.924888 43.265298-13.66375 103.059177-13.663749 43.297039 0 83.795799 8.678452 126.660758 17.784888 43.70045 9.356264 88.903963 18.957237 137.958309 18.957236 95.518262 0 155.002928-20.495113 157.495065-21.418657l10.524517-3.693154v-380.168621l-20.987601 7.323852z"
        fill="#EF4444"
      />
      <path
        d="M770.715344 166.821636c-0.554946 0.186347-57.300718 19.631977-147.033004 19.631977-45.72979 0-89.304302-9.292783-131.403395-18.276353-42.55677-9.047051-86.594077-18.465772-133.215672-18.465772-92.965716 0-124.477834 20.003648-127.801366 22.281793l-6.768906 4.676084V842.96786H256.005119V541.699842c12.553858-4.924888 43.265298-13.66375 103.059178-13.66375 43.297039 0 83.795799 8.678452 126.660758 17.784888 43.70045 9.356264 88.903963 18.957237 137.958308 18.957237 95.518262 0 155.002928-20.495113 157.495065-21.418657l10.524517-3.693155V159.498808l-20.987601 7.322828z"
        fill="#EF4444"
      />
      <path
        d="M326.749492 257.560388a28.350361 60.243365 55.515 1 0 99.314132-68.218437 28.350361 60.243365 55.515 1 0-99.314132 68.218437Z"
        fill="#EF4444"
      />
      <path
        d="M265.872647 356.701875a18.899899 33.074568 55.515 1 0 54.525042-37.453009 18.899899 33.074568 55.515 1 0-54.525042 37.453009Z"
        fill="#EF4444"
      />
    </svg>
  );
}

export default function TopBar({
  showFlag = false,
  title = "CTF Engine",
  userId,
  setUserId,
}) {
  const users = useDatabaseStorage((s) => s.tables.users?.data ?? []);

  const [modalOpen, setModalOpen] = useState(false);

  const selectedUser = users.find((user) => user.id === userId);

  const columns = Object.keys(users[0] ?? {});

  return (
    <>
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-ink bg-panel px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.025)]">
        <div className="flex items-center">
          {showFlag && <Icon className="mr-3 h-[29px] w-[29px]" />}
          {title && title.split(" ").length > 1 ? (
            <h1 className="font-mono text-[25px] font-semibold tracking-[0.02em] text-slate-100">
              {title.split(" ")[0]}{" "}
              <span className="text-teal">{title.split(" ")[1]}</span>
            </h1>
          ) : (
            <h1 className="font-mono text-[25px] font-semibold tracking-[0.02em] text-slate-100">
              <span className="text-teal">{title}</span>
            </h1>
          )}
        </div>
        {setUserId && (
          <button
            onClick={() => setModalOpen(true)}
            className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 transition hover:bg-white/[0.07]"
          >
            <div className="text-right">
              <p className="text-[10px] uppercase tracking-wider text-slate-500">
                Logged in as
              </p>
              <span className="text-sm font-medium text-slate-200">
                {selectedUser?.id || "Unknown"}
              </span>
            </div>

            <span className="text-slate-400">⌄</span>
          </button>
        )}
      </header>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="user-modal-title"
            className="w-full max-w-2xl overflow-hidden rounded-xl border border-white/10 bg-panel shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h2
                  id="user-modal-title"
                  className="text-lg font-semibold text-slate-100"
                >
                  Select User
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Choose an account to simulate authentication.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg px-3 py-1 text-xl text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            <div className="max-h-[60vh] overflow-auto p-5">
              {users.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No users found in the database.
                </p>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
                      {columns.map((column) => (
                        <th key={column} className="px-4 py-3 font-medium">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {users.map((user) => (
                      <tr
                        key={user.id}
                        onClick={() => {
                          setUserId(user.id);
                          setModalOpen(false);
                        }}
                        tabIndex={0}
                        role="button"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setUserId(user.id);
                            setModalOpen(false);
                          }
                        }}
                        className={`cursor-pointer border-b border-white/5 transition hover:bg-white/[0.06] ${
                          userId === user.id
                            ? "bg-teal/10 text-teal"
                            : "text-slate-300"
                        }`}
                      >
                        {columns.map((column) => (
                          <td key={column} className="px-4 py-3">
                            {typeof user[column] === "object" &&
                            user[column] !== null
                              ? JSON.stringify(user[column])
                              : String(user[column] ?? "null")}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="border-t border-white/10 px-5 py-3 text-xs text-slate-500">
              {users.length} users available
            </div>
          </div>
        </div>
      )}
    </>
  );
}
