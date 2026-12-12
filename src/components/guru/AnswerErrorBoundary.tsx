"use client";

import React from "react";

/**
 * Error boundary untuk panel detail jawaban siswa. Satu bagian yang gagal
 * render tidak menjatuhkan seluruh halaman Panel Guru; pesan error
 * ditampilkan agar bisa dilaporkan.
 */
export class AnswerErrorBoundary extends React.Component<
  { children: React.ReactNode; label: string },
  { error: Error | null }
> {
  constructor(props: { children: React.ReactNode; label: string }) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[GuruDetailPanel] error:", error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="rounded-md border border-red-200 bg-red-50 p-3 text-xs text-red-800">
          <p className="font-bold">
            Bagian ini gagal dimuat ({this.props.label}).
          </p>
          <p className="mt-1 whitespace-pre-wrap break-words font-mono text-[11px] leading-snug">
            {String(this.state.error?.message ?? this.state.error)}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ error: null })}
            className="mt-2 rounded-md border border-red-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-red-700 hover:bg-red-100"
          >
            Coba lagi
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
