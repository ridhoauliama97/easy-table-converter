"use client"

import { useState, useEffect } from "react"
import { translations, type Language } from "@/lib/i18n/translations"

export const useLanguage = () => {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    // サーバーレンダリング時の初期状態を英語に固定する
    setLanguage("en")
  }, [])

  const t = (key: string, ...args: string[]): string => {
    const keys = key.split(".")
    let value: Record<string, unknown> | undefined = translations[language] as Record<string, unknown>

    for (const k of keys) {
      value = value?.[k] as Record<string, unknown> | undefined
    }

    if (typeof value === "string") {
      // 引数がある場合は置換
      return args.reduce((str, arg, index) => {
        return str.replace(`{${index}}`, arg)
      }, value)
    }

    return key // キーが見つからない場合はキー自体を返す
  }

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "id" ? "en" : "id"))
  }

  return { language, setLanguage, t, toggleLanguage }
}
