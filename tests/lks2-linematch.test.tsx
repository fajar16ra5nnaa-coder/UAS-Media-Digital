// @vitest-environment jsdom
import React, { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { Lks2Sheet } from "../src/components/lkpd/Lks2Sheet";
import { LKS2_CONTENT } from "../src/lib/content/lkpd-user-content";

afterEach(() => {
  cleanup();
});

function Harness() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const setAnswer = (key: string, val: string) =>
    setAnswers((prev) => ({ ...prev, [key]: val }));
  const onSubmitGroup = async () => "ok";
  return (
    <Lks2Sheet
      answers={answers}
      setAnswer={setAnswer}
      onSubmitGroup={onSubmitGroup}
      sentGroups={{}}
    />
  );
}

describe("LKS 2 — interaksi tarik garis (Ayo Mencari Tahu, alif)", () => {
  it("render tanpa crash (regresi: infinite loop useLayoutEffect)", () => {
    const { unmount } = render(<Harness />);
    unmount();
  });

  it("menghubungkan kalimat ↔ simbol dan mengisi kolom PtLSV di tabel HP", () => {
    const { getByLabelText, getByText, unmount } = render(<Harness />);
    const first = LKS2_CONTENT.alifMatching[0];
    const left = getByLabelText(`Titik pasangan untuk: ${first.sentence}`);
    const right = getByLabelText(
      `Titik pasangan untuk simbol ${first.expectedSymbol}`,
    );
    fireEvent.click(left);
    fireEvent.click(right);
    // simbol kini tampil di kartu simbol DAN di kolom PtLSV tabel HP
    expect(getByText(first.expectedSymbol, { selector: "td" })).toBeTruthy();
    unmount();
  });

  it("klik pasangan yang sama lagi memutus garis (kembali kosong)", () => {
    const { getByLabelText, queryByText, unmount } = render(<Harness />);
    const first = LKS2_CONTENT.alifMatching[0];
    const left = getByLabelText(`Titik pasangan untuk: ${first.sentence}`);
    const right = getByLabelText(
      `Titik pasangan untuk simbol ${first.expectedSymbol}`,
    );
    fireEvent.click(left);
    fireEvent.click(right);
    // lepas lagi: klik kiri, lalu simbol yang sama
    fireEvent.click(left);
    fireEvent.click(right);
    expect(
      queryByText(first.expectedSymbol, { selector: "td" }),
    ).toBeNull();
    unmount();
  });
});
