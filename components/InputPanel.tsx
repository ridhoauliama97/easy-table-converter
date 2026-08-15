"use client"

import type React from "react"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Upload, Sparkles, Trash2 } from "lucide-react"
import { formats } from "@/lib/constants/formats"
import { useLanguage } from "@/hooks/useLanguage"

interface InputPanelProps {
  selectedFormat: string
  setSelectedFormat: (format: string) => void
  inputData: string
  onInputChange: (value: string) => void
  onSampleData: () => void
  onClear: () => void
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void
}

export const InputPanel = ({
  selectedFormat,
  setSelectedFormat,
  inputData,
  onInputChange,
  onSampleData,
  onClear,
  onFileUpload,
}: InputPanelProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { t } = useLanguage()

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Select value={selectedFormat} onValueChange={setSelectedFormat}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder={t("buttons.format")} />
          </SelectTrigger>
          <SelectContent className="max-h-60">
            {formats.map((format) => (
              <SelectItem key={format.value} value={format.value}>
                <span className="flex items-center gap-2">
                  <span>{format.icon}</span>
                  {format.label}
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button variant="default" onClick={onSampleData} className="shadow-sm">
          <Sparkles className="w-4 h-4" />
          {t("buttons.sample")}
        </Button>

        <Button variant="default" onClick={() => fileInputRef.current?.click()} className="shadow-sm">
          <Upload className="w-4 h-4" />
          {t("buttons.fileSelect")}
        </Button>

        <Button variant="outline" onClick={onClear} className="text-destructive hover:bg-destructive/10">
          <Trash2 className="w-4 h-4" />
          {t("buttons.clear")}
        </Button>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".csv,.tsv,.txt,.html,.md,.tex,.sql,.json,.yml,.yaml,.xml"
        onChange={onFileUpload}
      />

      <Textarea
        placeholder={`${formats.find((f) => f.value === selectedFormat)?.label}${t("placeholders.inputData")}`}
        value={inputData}
        onChange={(e) => onInputChange(e.target.value)}
        className="min-h-[400px] font-mono text-sm bg-muted/50 resize-none"
      />
    </div>
  )
}
