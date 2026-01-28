"use client";

import { useState, Suspense, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { verifyOtp } from "@/lib/api";
import { saveToken } from "@/utils/auth";
import Link from "next/link";

function VerifyOtpContent() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email") || "";

  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(-1); // Only take last char
    if (!/^[0-9]?$/.test(value)) return; // Only numbers

    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);

    // Auto-focus next input
    if (value !== "" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && otpValues[index] === "" && index > 0) {
      // Focus previous input on backspace if current is empty
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6).split("");
    const newOtpValues = [...otpValues];

    pastedData.forEach((char, i) => {
      if (i < 6 && /^[0-9]$/.test(char)) {
        newOtpValues[i] = char;
      }
    });

    setOtpValues(newOtpValues);
    const nextIndex = Math.min(pastedData.length, 5);
    inputRefs.current[nextIndex]?.focus();
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fullOtp = otpValues.join("");
    if (fullOtp.length < 6) return;

    setErr(null);
    setBusy(true);
    try {
      const data = await verifyOtp(email, fullOtp);
      saveToken(data.token);
      router.push("/dashboard");
    } catch (error: any) {
      setErr(error.message || "Verification failed. Please check your code.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="otp-container">
      <div className="otp-card">
        <div className="otp-icon-wrapper">
          <div className="otp-icon-inner">
            OTP
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-[#111827] mb-2">Verify OTP</h1>
        <p className="text-gray-500 max-w-[280px]">
          Enter the 6-digit code sent to <br />
          <span className="font-bold text-[#1e40af]">{email}</span>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="otp-input-group" onPaste={handlePaste}>
            {otpValues.map((val, i) => (
              <input
                key={i}
                ref={(el) => (inputRefs.current[i] = el)}
                type="text"
                className="otp-input-box"
                value={val}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                required
              />
            ))}
          </div>

          <div className="text-sm text-gray-500 mb-8">
            Didn't receive code?{" "}
            <button type="button" className="text-blue-600 font-bold hover:underline">
              Resend OTP
            </button>
          </div>

          <button type="submit" className="btn-verify" disabled={busy || otpValues.join("").length < 6}>
            {busy ? "VERIFYING..." : "Verify OTP"}
          </button>
        </form>

        {err && (
          <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100">
            {err}
          </div>
        )}

        <div className="mt-8">
          <button
            type="button"
            className="text-gray-400 font-medium hover:text-gray-600 transition-colors"
            onClick={() => router.back()}
          >
            ← Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}
