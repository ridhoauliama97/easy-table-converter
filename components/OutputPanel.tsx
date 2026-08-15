"use client"
import { useCallback, useEffect, useRef, useState } from "react"
import type React from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Copy, Download, Check, ChevronLeft, ChevronRight } from "lucide-react"
import { useLanguage } from "@/hooks/useLanguage"
import { formats } from "@/lib/constants/formats"

interface OutputPanelProps {
  tableData: string[][]
  outputFormat: string
  setOutputFormat: (format: string) => void
  generateOutput: (format: string, data: string[][]) => string
  handleCopy: (format: string) => void
  handleDownload: (format: string) => void
  copiedFormat: string | null
}

export const OutputPanel = ({
  tableData,
  outputFormat,
  setOutputFormat,
  generateOutput,
  handleCopy,
  handleDownload,
  copiedFormat,
}: OutputPanelProps) => {
  const { t } = useLanguage()

  const tabsRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const isDraggingRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragStartScrollRef = useRef(0)
  const suppressClickRef = useRef(false)

  const updateScrollState = useCallback(() => {
    const el = tabsRef.current
    if (!el) return
    setCanScrollLeft(el.scrollLeft > 1)
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
  }, [])

  useEffect(() => {
    const el = tabsRef.current
    if (!el) return
    updateScrollState()
    const observer = new ResizeObserver(updateScrollState)
    observer.observe(el)
    return () => observer.disconnect()
  }, [updateScrollState])

  const scrollTabs = (direction: number) => {
    tabsRef.current?.scrollBy({ left: direction * 180, behavior: "smooth" })
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true
    dragStartXRef.current = e.clientX
    dragStartScrollRef.current = tabsRef.current?.scrollLeft ?? 0
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !tabsRef.current) return
    const delta = e.clientX - dragStartXRef.current
    tabsRef.current.scrollLeft = dragStartScrollRef.current - delta
    if (Math.abs(delta) > 5) suppressClickRef.current = true
  }

  const handlePointerEnd = () => {
    isDraggingRef.current = false
  }

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.preventDefault()
      e.stopPropagation()
      suppressClickRef.current = false
    }
  }

  return (
    <Tabs value={outputFormat} onValueChange={setOutputFormat}>
      <div className="relative" onClickCapture={handleClickCapture}>
        <TabsList
          ref={tabsRef}
          onScroll={updateScrollState}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="flex h-10 !justify-start gap-1 p-1 bg-muted rounded-lg overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden select-none cursor-grab active:cursor-grabbing"
        >
          {formats.map((format) => (
            <TabsTrigger
              key={format.value}
              value={format.value}
              className="shrink-0 h-full px-3 rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm flex items-center gap-1.5"
            >
              <span className="text-sm leading-none">{format.icon}</span>
              <span className="text-xs font-medium">{format.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {canScrollLeft && (
          <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-muted to-transparent pointer-events-none rounded-l-lg" />
        )}
        {canScrollRight && (
          <div className="absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-muted to-transparent pointer-events-none rounded-r-lg" />
        )}

        <button
          type="button"
          onClick={() => scrollTabs(-1)}
          aria-label={t("buttons.scrollLeft")}
          className={`absolute top-1/2 -translate-y-1/2 left-1 z-10 w-6 h-6 rounded-full bg-card border border-border shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground transition-opacity ${
            canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollTabs(1)}
          aria-label={t("buttons.scrollRight")}
          className={`absolute top-1/2 -translate-y-1/2 right-1 z-10 w-6 h-6 rounded-full bg-card border border-border shadow-sm flex items-center justify-center text-muted-foreground hover:text-foreground transition-opacity ${
            canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {formats.map((format) => (
        <TabsContent key={format.value} value={format.value} className="space-y-4 mt-4">
          <div className="flex gap-3">
            <Button
              variant="default"
              onClick={() => handleCopy(format.value)}
              disabled={tableData.length === 0}
              className={`shadow-sm ${
                copiedFormat === format.value ? "!bg-green-600 hover:!bg-green-700" : ""
              }`}
            >
              {copiedFormat === format.value ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedFormat === format.value ? t("buttons.copied") : t("buttons.copy")}
            </Button>
            <Button
              variant="outline"
              onClick={() => handleDownload(format.value)}
              disabled={tableData.length === 0}
            >
              <Download className="w-4 h-4" />
              {t("buttons.download")}
            </Button>
          </div>

          <Textarea
            value={tableData.length > 0 ? generateOutput(format.value, tableData) : ""}
            readOnly
            className="min-h-[400px] font-mono text-sm bg-muted/50 resize-none"
            placeholder={`${format.label}${t("placeholders.output")}`}
          />
        </TabsContent>
      ))}
    </Tabs>
  )
}
