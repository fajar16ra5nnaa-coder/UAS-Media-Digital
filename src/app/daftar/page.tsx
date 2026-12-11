"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  GraduationCap,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

export default function DaftarPage() {
  const router = useRouter();
  const { refreshProfile, loginDemo } = useAuth();
  const [role, setRole] = useState<"siswa" | "guru">("siswa");
  const [fullName, setFullName] = useState("");
  const [className, setClassName] = useState("VII-A");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [teacherCode, setTeacherCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDemo, setShowDemo] = useState(false);
  const [demoCode, setDemoCode] = useState("");
  const [demoUnlocked, setDemoUnlocked] = useState(false);
  const [demoCodeError, setDemoCodeError] = useState<string | null>(null);
  const [demoLoading, setDemoLoading] = useState<"guru" | "siswa" | null>(null);

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          full_name: fullName,
          role,
          class_name: className,
          teacher_code: role === "guru" ? teacherCode : undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Pendaftaran gagal. Coba periksa isian Anda.");
        return;
      }

      await refreshProfile();
      router.push(role === "guru" ? "/guru" : "/sandbox");
      router.refresh();
    } catch {
      setError("Koneksi ke server terputus. Silakan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  function handleUnlockDemo(e: React.FormEvent) {
    e.preventDefault();
    setDemoCodeError(null);
    if (demoCode.trim() === "1234") {
      setDemoUnlocked(true);
      return;
    }
    setDemoCodeError("Kode salah. Periksa kembali kode akses demo.");
  }

  async function handleDemo(role: "guru" | "siswa") {
    setError(null);
    setDemoLoading(role);
    const result = await loginDemo(role);
    setDemoLoading(null);

    if (!result.ok) {
      setError(result.error || "Gagal masuk akun demo.");
      return;
    }

    router.push(role === "guru" ? "/guru" : "/sandbox");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)]">
          Buat Akun RuasSetara
        </h1>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-5 rounded-lg border border-[var(--vermilion)]/30 bg-[var(--vermilion-soft)] px-4 py-3 text-sm font-medium text-[var(--vermilion)]"
        >
          {error}
        </div>
      )}

      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xs">
        {/* Role Selector */}
        <div className="mb-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setRole("siswa");
              setClassName("VII-A");
            }}
            className={`flex items-center gap-3 rounded-lg border p-3.5 text-left transition ${
              role === "siswa"
                ? "border-[var(--cobalt)] bg-[var(--cobalt-soft)] text-[var(--ink)] ring-1 ring-[var(--cobalt)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            <GraduationCap
              className={`h-5 w-5 shrink-0 ${
                role === "siswa" ? "text-[var(--cobalt)]" : ""
              }`}
            />
            <div>
              <div className="text-sm font-semibold">Siswa SMP</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setRole("guru");
              setClassName("Guru Matematika");
            }}
            className={`flex items-center gap-3 rounded-lg border p-3.5 text-left transition ${
              role === "guru"
                ? "border-[var(--emerald)] bg-[var(--emerald-soft)] text-[var(--ink)] ring-1 ring-[var(--emerald)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            <UserCheck
              className={`h-5 w-5 shrink-0 ${
                role === "guru" ? "text-[var(--emerald)]" : ""
              }`}
            />
            <div>
              <div className="text-sm font-semibold">Guru / Pendidik</div>
            </div>
          </button>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-name"
                className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
              >
                Nama Lengkap
              </label>
              <input
                id="reg-name"
                type="text"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Contoh: Rahma Budiasti"
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--cobalt)] focus:outline-none focus:ring-2 focus:ring-[var(--cobalt)]/20"
              />
            </div>

            <div>
              <label
                htmlFor="reg-class"
                className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
              >
                {role === "guru" ? "Instansi / Jabatan" : "Kelas"}
              </label>
              <input
                id="reg-class"
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder={role === "guru" ? "SMPN 1 Yogyakarta" : "VII-A"}
                className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--cobalt)] focus:outline-none focus:ring-2 focus:ring-[var(--cobalt)]/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
            >
              Alamat Email
            </label>
            <input
              id="reg-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--cobalt)] focus:outline-none focus:ring-2 focus:ring-[var(--cobalt)]/20"
            />
          </div>

          <div>
            <label
              htmlFor="reg-password"
              className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
            >
              Kata Sandi
            </label>
            <input
              id="reg-password"
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--cobalt)] focus:outline-none focus:ring-2 focus:ring-[var(--cobalt)]/20"
            />
          </div>

          {role === "guru" && (
            <div className="rounded-lg border border-[var(--ochre-border)] bg-[var(--ochre-bg)] p-4">
              <label
                htmlFor="reg-teacher-code"
                className="mb-1.5 block text-xs font-medium text-[var(--ink)]"
              >
                Kode Akses Guru
              </label>
              <input
                id="reg-teacher-code"
                type="text"
                required
                value={teacherCode}
                onChange={(e) => setTeacherCode(e.target.value)}
                placeholder="Masukkan kode akses guru"
                className="w-full rounded-lg border border-[var(--ochre-border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-sm text-[var(--ink)] focus:border-[var(--emerald)] focus:outline-none"
              />
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition disabled:opacity-60 ${
              role === "guru"
                ? "bg-[var(--emerald)] hover:opacity-90"
                : "bg-[var(--cobalt)] hover:bg-[var(--cobalt-hover)]"
            }`}
          >
            <UserPlus className="h-4 w-4" />
            {submitting
              ? "Mendaftarkan Akun..."
              : role === "guru"
              ? "Daftar sebagai Guru"
              : "Daftar sebagai Siswa"}
          </button>
        </form>

        <div className="mt-5 border-t border-[var(--border-subtle)] pt-4 text-sm text-[var(--ink-muted)]">
          Sudah punya akun?{" "}
          <Link
            href="/masuk"
            className="font-semibold text-[var(--cobalt)] underline-offset-4 hover:underline"
          >
            Masuk di sini.
          </Link>
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-[var(--ink-muted)]">
        Untuk memudahkan proses penilaian, Bapak/Ibu dosen dapat menggunakan
        akun demo dengan mengeklik{" "}
        <button
          type="button"
          onClick={() => setShowDemo((v) => !v)}
          className="font-semibold text-[var(--cobalt)] underline-offset-4 hover:underline"
        >
          tautan ini
        </button>
        .
      </p>

      {showDemo &&
        (!demoUnlocked ? (
          <form
            onSubmit={handleUnlockDemo}
            className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <label
              htmlFor="demo-code"
              className="mb-1.5 block text-sm font-medium text-[var(--ink)]"
            >
              Kode Akses Demo
            </label>
            <div className="flex flex-wrap gap-2">
              <input
                id="demo-code"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                value={demoCode}
                onChange={(e) => setDemoCode(e.target.value)}
                placeholder="Masukkan kode akses demo"
                className="min-w-0 flex-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--cobalt)] focus:outline-none focus:ring-2 focus:ring-[var(--cobalt)]/20"
              />
              <button
                type="submit"
                className="rounded-lg bg-[var(--cobalt)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--cobalt-hover)]"
              >
                Buka Akses
              </button>
            </div>
            {demoCodeError && (
              <p role="alert" className="mt-2 text-xs font-medium text-[var(--vermilion)]">
                {demoCodeError}
              </p>
            )}
          </form>
        ) : (
          <div className="mt-4 space-y-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
            <button
              type="button"
              onClick={() => handleDemo("siswa")}
              disabled={demoLoading !== null}
              className="group flex w-full items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 text-left transition hover:border-[var(--cobalt)] hover:shadow-xs disabled:opacity-60"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--cobalt-soft)] text-[var(--cobalt)]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--ink)]">
                    {demoLoading === "siswa"
                      ? "Membuka Sesi Siswa..."
                      : "Masuk sebagai Siswa Demo"}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)]">
                    Nadia Putri · Kelas VII-A · Akses Sandbox, LKPD, Evaluasi,
                    Kuis & Diskusi
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-subtle)] transition group-hover:translate-x-0.5 group-hover:text-[var(--cobalt)]" />
            </button>

            <button
              type="button"
              onClick={() => handleDemo("guru")}
              disabled={demoLoading !== null}
              className="group flex w-full items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--surface)] p-3.5 text-left transition hover:border-[var(--emerald)] hover:shadow-xs disabled:opacity-60"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--emerald-soft)] text-[var(--emerald)]">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[var(--ink)]">
                    {demoLoading === "guru"
                      ? "Membuka Sesi Guru..."
                      : "Masuk sebagai Guru Demo"}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)]">
                    Ibu Sari Wulandari, M.Pd. · Panel Analitik Kelas &
                    Verifikasi Diskusi
                  </div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[var(--ink-subtle)] transition group-hover:translate-x-0.5 group-hover:text-[var(--emerald)]" />
            </button>
          </div>
        ))}
    </div>
  );
}
