// @vitest-environment jsdom
import React from "react";
import { afterEach, describe, it, expect } from "vitest";
import { cleanup, render, screen, fireEvent, within } from "@testing-library/react";
import { StudentDetailSections } from "@/components/guru/StudentDetailSections";
import type {
  DiagnosticAttemptRow,
  LkpdSubmissionRow,
  QuizAttemptRow,
} from "@/lib/supabase/types";

afterEach(() => {
  cleanup();
});

const creativeAttempt: DiagnosticAttemptRow = {
  id: "diag-creative-1",
  user_id: "siswa-1",
  answers: {
    mode: "creative_posttest",
    responses: { S1: "Ini jawaban uraian siswa." },
  },
  score: 0,
  correct_count: 0,
  total_questions: 4,
  misconception_summary: {
    mode: "creative_posttest",
    klasifikasional: 0,
    korelasional: 0,
    teoritikal: 0,
    answeredProblems: 1,
  },
  duration_seconds: 300,
  created_at: "2026-11-20T10:00:00.000Z",
};

const twoTierAttempt: DiagnosticAttemptRow = {
  id: "diag-twotier-1",
  user_id: "siswa-1",
  answers: {},
  score: 25,
  correct_count: 2,
  total_questions: 8,
  misconception_summary: {
    mode: "two_tier_diagnostic",
    klasifikasional: 1,
    korelasional: 0,
    teoritikal: 1,
    confidentWrong: 1,
    dominantType: "klasifikasional",
  },
  duration_seconds: 420,
  created_at: "2026-11-21T09:30:00.000Z",
};

const lkpdRows: LkpdSubmissionRow[] = [1, 2, 3].map((stage) => ({
  id: `lkpd-${stage}`,
  user_id: "siswa-1",
  stage_number: stage,
  answers: {},
  scaffolding_used: { level1: 1, level2: 0, level3: 0 },
  score: 80,
  is_completed: true,
  updated_at: "2026-11-22T08:00:00.000Z",
}));

const quizRows: QuizAttemptRow[] = [
  {
    id: "quiz-1",
    user_id: "siswa-1",
    mode: "kompetitif",
    score: 120,
    correct_count: 6,
    total_questions: 10,
    max_streak: 4,
    duration_seconds: 75,
    created_at: "2026-11-19T10:00:00.000Z",
  },
  {
    id: "quiz-2",
    user_id: "siswa-1",
    mode: "kompetitif",
    score: 150,
    correct_count: 8,
    total_questions: 10,
    max_streak: 6,
    duration_seconds: 90,
    created_at: "2026-11-21T12:00:00.000Z",
  },
  {
    id: "quiz-3",
    user_id: "siswa-1",
    mode: "latihan",
    score: 80,
    correct_count: 5,
    total_questions: 10,
    max_streak: 3,
    duration_seconds: 100,
    created_at: "2026-11-22T07:00:00.000Z",
  },
];

const leaderboard = [
  {
    user_id: "siswa-2",
    full_name: "Budi Santoso",
    class_name: "VII-B",
    best_score: 180,
    correct_count: 9,
    max_streak: 7,
  },
  {
    user_id: "siswa-1",
    full_name: "Nadia Putri (Demo)",
    class_name: "VII-A",
    best_score: 150,
    correct_count: 8,
    max_streak: 6,
  },
];

function renderPanel() {
  return render(
    <StudentDetailSections
      creativeAttempt={creativeAttempt}
      lkpdRows={lkpdRows}
      latestDiagnostic={twoTierAttempt}
      quizAttempts={quizRows}
      leaderboard={leaderboard}
      currentUserId="siswa-1"
    />,
  );
}

const SECTION_TITLES = [
  "Evaluasi Uraian",
  "Ringkasan LKPD",
  "LKPD LKS 1",
  "LKPD LKS 2",
  "LKPD LKS 3",
  "Hasil Diagnostik 2-Tier",
  "Kuis Mode Tantangan",
  "Kuis Mode Santai",
];

describe("StudentDetailSections (Panel Guru)", () => {
  it("merender 8 bagian accordion dan semuanya tertutup secara default", () => {
    renderPanel();
    for (const title of SECTION_TITLES) {
      expect(screen.getByText(title)).toBeTruthy();
    }
    // Konten belum dirender sebelum dibuka
    expect(screen.queryByText("Kunci & Pembahasan per Butir")).toBeNull();
    expect(screen.queryByText("Riwayat Semua Percobaan (2)")).toBeNull();
  });

  it("membuka accordion hanya saat diklik dan menampilkan riwayat kuis tantangan", () => {
    renderPanel();
    const quizButton = screen.getByText("Kuis Mode Tantangan").closest("button")!;
    fireEvent.click(quizButton);
    expect(screen.getByText("Riwayat Semua Percobaan (2)")).toBeTruthy();
    expect(screen.getByText("Papan Peringkat Mode Tantangan")).toBeTruthy();
    expect(screen.getByText("#2 dari 2")).toBeTruthy();
    // Santai tetap tertutup
    expect(screen.queryByText("Riwayat Semua Percobaan (1)")).toBeNull();
  });

  it("menampilkan detail diagnostik per butir setelah dibuka", () => {
    renderPanel();
    const diagButton = screen
      .getByText("Hasil Diagnostik 2-Tier")
      .closest("button")!;
    fireEvent.click(diagButton);
    expect(screen.getByText("Detail per Butir")).toBeTruthy();
    expect(screen.getAllByText(/Soal \d+\./).length).toBeGreaterThan(0);
  });

  it("menampilkan kunci & pembahasan LKPD per butir setelah LKS dibuka", () => {
    renderPanel();
    const lksButton = screen.getByText("LKPD LKS 1").closest("button")!;
    fireEvent.click(lksButton);
    expect(
      screen.getAllByText("Kunci & Pembahasan per Butir").length,
    ).toBeGreaterThan(0);
  });

  it("menampilkan jawaban uraian tersimpan setelah dibuka", () => {
    renderPanel();
    const uraianButton = screen
      .getByText("Evaluasi Uraian")
      .closest("button")!;
    fireEvent.click(uraianButton);
    expect(screen.getByText("Ini jawaban uraian siswa.")).toBeTruthy();
  });

  it("semua 8 bagian bisa dibuka tanpa crash (termasuk LKPD 1-3 utuh)", () => {
    renderPanel();
    for (const title of SECTION_TITLES) {
      const button = screen.getByText(title).closest("button")!;
      fireEvent.click(button);
      expect(button.getAttribute("aria-expanded")).toBe("true");
    }
    // LKPD utuh (baca-saja) tampil dengan jawaban siswa terisi
    expect(document.querySelectorAll(".lkpd-readonly").length).toBe(3);
  });

  it("badge jumlah Benar/Salah/Tinjau/Kosong ada di header LKS", () => {
    renderPanel();
    const lksButton = screen.getByText("LKPD LKS 2").closest("button");
    const scope = within(lksButton!);
    expect(scope.getByText(/Benar \d+/)).toBeTruthy();
    expect(scope.getByText(/Salah \d+/)).toBeTruthy();
    expect(scope.getByText(/Tinjau \d+/)).toBeTruthy();
    expect(scope.getByText(/Kosong \d+/)).toBeTruthy();
  });
});
