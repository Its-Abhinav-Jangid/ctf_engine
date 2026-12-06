"use client";

import { useState } from "react";
import { useDatabaseStorage } from "@/store/databaseStore";

export function FlagIcon(props) {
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

  const titleParts = title.split(" ");

  return (
    <>
      <header className="flex h-16 min-w-0 shrink-0 items-center justify-between gap-2 border-b border-ink bg-panel px-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.025)] sm:px-4">
        {/* Logo and title */}
        <div className="flex min-w-0 items-center">
          {showFlag && (
            <FlagIcon className="mr-2 h-6 w-6 shrink-0 sm:mr-3 sm:h-[29px] sm:w-[29px]" />
          )}

          {titleParts.length > 1 ? (
            <h1 className="truncate font-mono text-lg font-semibold tracking-[0.02em] text-slate-100 sm:text-[25px]">
              {titleParts[0]}{" "}
              <span className="text-teal">{titleParts.slice(1).join(" ")}</span>
            </h1>
          ) : (
            <h1 className="truncate font-mono text-lg font-semibold tracking-[0.02em] text-teal sm:text-[25px]">
              {title}
            </h1>
          )}
        </div>

        {/* User selector */}
        {setUserId && (
          <button
            onClick={() => setModalOpen(true)}
            className="flex shrink-0 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-2 transition hover:bg-white/[0.07] sm:gap-3 sm:px-3"
          >
            <div className="min-w-0 text-right">
              <p className="hidden text-[10px] uppercase tracking-wider text-slate-500 sm:block">
                Logged in as
              </p>
              <span className="block max-w-[72px] truncate text-xs font-medium text-slate-200 sm:max-w-none sm:text-sm">
                {selectedUser?.id ?? "Unknown"}
              </span>
            </div>

            <span className="shrink-0 text-slate-400">⌄</span>
          </button>
        )}
      </header>

      {/* User selection modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="user-modal-title"
            className="flex max-h-[85dvh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-white/10 bg-panel shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <h2
                  id="user-modal-title"
                  className="text-base font-semibold text-slate-100 sm:text-lg"
                >
                  Select User
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Choose an account to simulate authentication.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="ml-3 shrink-0 rounded-lg px-3 py-1 text-xl text-slate-400 hover:bg-white/10 hover:text-white"
                aria-label="Close modal"
              >
                ×
              </button>
            </div>

            {/* Table */}
            <div className="min-h-0 overflow-auto p-3 sm:p-5">
              {users.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  No users found in the database.
                </p>
              ) : (
                <div className="w-full overflow-x-auto">
                  <table className="w-full min-w-max text-left text-sm">
                    <thead>
                      <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
                        {columns.map((column) => (
                          <th
                            key={column}
                            className="whitespace-nowrap px-3 py-3 font-medium sm:px-4"
                          >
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
                          className={`cursor-pointer border-b border-white/5 transition hover:bg-white/[0.06] focus-visible:outline focus-visible:outline-1 focus-visible:outline-teal ${
                            userId === user.id
                              ? "bg-teal/10 text-teal"
                              : "text-slate-300"
                          }`}
                        >
                          {columns.map((column) => (
                            <td
                              key={column}
                              className="max-w-[240px] truncate px-3 py-3 sm:px-4"
                            >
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
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="shrink-0 border-t border-white/10 px-4 py-3 text-xs text-slate-500 sm:px-5">
              {users.length} users available
            </div>
          </div>
        </div>
      )}
    </>
  );
}
