"use client";
import { Inter } from "next/font/google";
import "./globals.css";
import { defineDB } from "@/lib/db";
import { useEffect } from "react";
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export default function Layout({ children }) {
  useEffect(() => {
    defineDB({
      tables: {
        users: {
          data: [
            {
              id: 1,
              username: "root",
              email: "root@ctf.local",
              role: "admin",
              plan: "pro",
            },
            {
              id: 2,
              username: "shadow",
              email: "shadow@ctf.local",
              role: "user",
              plan: "free",
            },
            {
              id: 3,
              username: "cipher",
              email: "cipher@ctf.local",
              role: "user",
              plan: "free",
            },
            {
              id: 4,
              username: "ghost",
              email: "ghost@ctf.local",
              role: "moderator",
              plan: "pro",
            },
          ],
          rules: {
            ownership_check: true,
            owner_field: "id",
            id_field: "id",
            allowed_to_add_fields: ["username", "email"],
            allow_view_all_rows: true,
            immutable_fields: ["id", "role", "plan"],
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
            allowed_to_add_fields: [
              "title",
              "category",
              "difficulty",
              "points",
            ],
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
    });
  }, []);
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body
        // required styles
        className="min-h-screen"
      >
        {children}
      </body>
    </html>
  );
}
