"use client"

import { useLanguage } from "@/hooks/useLanguage"

interface StepBarProps {
  currentStep: number
}

export const StepBar = ({ currentStep }: StepBarProps) => {
  const { t } = useLanguage()

  return (
    <div className="flex justify-center mb-8">
      <div className="flex items-center gap-3 bg-card border border-border p-3 rounded-lg shadow-sm">
        <div
          className={`flex items-center gap-2.5 px-4 py-2 rounded-md transition-colors ${
            currentStep >= 1 ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
          }`}
        >
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
              currentStep >= 1 ? "bg-primary-foreground/20" : "bg-muted"
            }`}
          >
            1
          </span>
          <span className="text-sm font-medium">{t("steps.step1")}</span>
        </div>

        <div className={`w-8 h-0.5 rounded-full ${currentStep >= 2 ? "bg-primary" : "bg-border"}`} />

        <div
          className={`flex items-center gap-2.5 px-4 py-2 rounded-md transition-colors ${
            currentStep >= 2 ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
          }`}
        >
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
              currentStep >= 2 ? "bg-primary-foreground/20" : "bg-muted"
            }`}
          >
            2
          </span>
          <span className="text-sm font-medium">{t("steps.step2")}</span>
        </div>

        <div className={`w-8 h-0.5 rounded-full ${currentStep >= 3 ? "bg-primary" : "bg-border"}`} />

        <div
          className={`flex items-center gap-2.5 px-4 py-2 rounded-md transition-colors ${
            currentStep >= 3 ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground"
          }`}
        >
          <span
            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${
              currentStep >= 3 ? "bg-primary-foreground/20" : "bg-muted"
            }`}
          >
            3
          </span>
          <span className="text-sm font-medium">{t("steps.step3")}</span>
        </div>
      </div>
    </div>
  )
}