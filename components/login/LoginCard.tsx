"use client";

import { useState } from "react";
import Image from "next/image";

type LoginCardProps = {
  title: string;
  subtitle: string;
  buttonText?: string;
  mode?: "online" | "onsite";
};

export default function LoginCard({
  title,
  subtitle,
  buttonText = "تسجيل الدخول",
  mode = "online",
}: LoginCardProps) {
  const [showPassword, setShowPassword] = useState(false);

  const modeLabel =
    mode === "online" ? "نظام التعليم عن بعد" : "نظام التعليم الحضوري";

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl bg-white/95 shadow-2xl border border-emerald-100 p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <Image
              src="/logo.png"
              alt="Alrahma Logo"
              width={90}
              height={90}
              className="object-contain"
              priority
            />
          </div>

          <h2 className="text-sm font-semibold text-emerald-600 mb-1">
            Alrahma Reports
          </h2>

          <p className="text-xs text-gray-500 mb-3">{modeLabel}</p>

          <h1 className="text-3xl font-extrabold text-emerald-700 mb-2">
            {title}
          </h1>

          <p className="text-gray-500 text-sm">{subtitle}</p>
        </div>

        <form
  className="space-y-5"
  dir="rtl"
  onSubmit={(e) => {
    e.preventDefault();

    // تحويل تجريبي (مؤقت)
    if (mode === "online") {
      window.location.href = "/online/teacher/dashboard";
    } else {
      window.location.href = "/onsite/teacher/dashboard";
    }
  }}
>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              كلمة المرور
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="أدخل كلمة المرور"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 pl-20 text-right text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-emerald-700 hover:text-emerald-900"
              >
                {showPassword ? "إخفاء" : "إظهار"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-emerald-600 py-3 text-white font-bold text-base shadow-md hover:bg-emerald-700 transition"
          >
            {buttonText}
          </button>
        </form>
      </div>
    </div>
  );
}