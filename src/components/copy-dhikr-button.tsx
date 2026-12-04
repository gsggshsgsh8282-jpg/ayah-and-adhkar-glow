import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyDhikrButton({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "error">("idle");

  useEffect(() => {
    if (status !== "copied" && status !== "error") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function handleCopy() {
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  return (
    <span className="copy-control">
      <Button
        variant="readingAction"
        size="icon"
        className="dhikr-action-button"
        aria-label={`نسخ الذكر: ${text}`}
        title={status === "copied" ? "تم النسخ" : "نسخ الذكر"}
        disabled={status === "copying"}
        data-copied={status === "copied"}
        onClick={handleCopy}
      >
        {status === "copied" ? <Check aria-hidden="true" strokeWidth={1.4} /> : <Copy aria-hidden="true" strokeWidth={1.4} />}
      </Button>
      <span className="copy-feedback" role="status">
        {status === "copied" ? "تم النسخ" : status === "error" ? "تعذّر النسخ" : ""}
      </span>
    </span>
  );
}