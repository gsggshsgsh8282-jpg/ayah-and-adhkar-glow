import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CopyDhikrButton } from "@/components/copy-dhikr-button";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("Copy dhikr", () => {
  it("copies the selected dhikr verbatim without adding other text", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const text = "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ.";
    render(<CopyDhikrButton text={text} />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(writeText).toHaveBeenCalledExactlyOnceWith(text));
    await waitFor(() => expect(screen.getByRole("button")).not.toBeDisabled());
  });

  it("allows retrying when clipboard access is denied", async () => {
    const writeText = vi.fn().mockRejectedValueOnce(new Error("Denied")).mockResolvedValueOnce(undefined);
    vi.stubGlobal("navigator", { clipboard: { writeText } });
    const text = "سُبْحَانَ اللَّهِ الْعَظِيمِ.";
    render(<CopyDhikrButton text={text} />);
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(screen.getByRole("button")).not.toBeDisabled());
    fireEvent.click(screen.getByRole("button"));
    await waitFor(() => expect(writeText).toHaveBeenCalledTimes(2));
    expect(writeText).toHaveBeenLastCalledWith(text);
  });
});