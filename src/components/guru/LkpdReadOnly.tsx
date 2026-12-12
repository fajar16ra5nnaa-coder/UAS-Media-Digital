"use client";

import React from "react";
import { Lks1Sheet } from "@/components/lkpd/Lks1Sheet";
import { Lks2Sheet } from "@/components/lkpd/Lks2Sheet";
import { Lks3Sheet } from "@/components/lkpd/Lks3Sheet";
import { LKPD_GROUPS } from "@/lib/content/lkpd-groups";

function sanitizeStringAnswers(
  answers: Record<string, unknown>,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(answers ?? {})) {
    if (typeof value === "string") {
      out[key] = value;
    } else if (value != null) {
      out[key] = String(value);
    }
  }
  return out;
}

/**
 * LKPD siswa ditampilkan persis seperti yang dilihat siswa, dalam mode
 * baca-saja, dengan jawaban siswa terisi pada kolom isiannya.
 * Lapisan .lkpd-readonly (globals.css) menonaktifkan interaksi pointer;
 * handler di sini sengaja no-op karena state jawaban dikendalikan dari data.
 */
export function LkpdReadOnly({
  lks,
  answers,
}: {
  lks: 1 | 2 | 3;
  answers: Record<string, unknown>;
}) {
  const stringAnswers = sanitizeStringAnswers(answers);
  const noopSetAnswer = () => {};
  const noopSubmit = async () => "";
  const noopSubmitGroup = async () => "";
  const noopUnlock = () => {};
  // Seluruh bagian dianggap sudah tersimpan (mengikuti status pengumpulan).
  const sentGroups: Record<string, boolean> = Object.fromEntries(
    (LKPD_GROUPS[lks] ?? []).map((group) => [group.id, true]),
  );

  return (
    <div>
      <div className="lkpd-readonly max-h-[42rem] overflow-y-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--canvas)] p-2">
        {lks === 1 && (
          <Lks1Sheet
            answers={stringAnswers}
            setAnswer={noopSetAnswer}
            onSubmitIntro={noopSubmit}
            onSubmitGroup={noopSubmitGroup}
            sentGroups={sentGroups}
            scaffLevel={3}
            onUnlockScaff={noopUnlock}
          />
        )}
        {lks === 2 && (
          <Lks2Sheet
            answers={stringAnswers}
            setAnswer={noopSetAnswer}
            onSubmitGroup={noopSubmitGroup}
            sentGroups={sentGroups}
          />
        )}
        {lks === 3 && (
          <Lks3Sheet
            answers={stringAnswers}
            setAnswer={noopSetAnswer}
            onSubmitGroup={noopSubmitGroup}
            sentGroups={sentGroups}
          />
        )}
      </div>
    </div>
  );
}
