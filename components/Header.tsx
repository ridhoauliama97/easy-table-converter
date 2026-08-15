"use client"

import { Table, Sparkles, ArrowUpDown, Search, Info, Globe } from "lucide-react"
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/hooks/useLanguage"

export const Header = () => {
  const { language, toggleLanguage, t } = useLanguage()

  return (
    <TooltipProvider>
      <div className="relative text-center mb-8">
        <Button
          onClick={toggleLanguage}
          variant="outline"
          size="sm"
          className="absolute top-0 right-0 rounded-full bg-card"
          aria-label={language === "en" ? "Beralih ke Bahasa Indonesia" : "Switch to English"}
        >
          <Globe className="w-4 h-4" />
          {language === "en" ? "ID" : "EN"}
        </Button>
        <div className="inline-flex items-center justify-center w-12 h-12 bg-primary rounded-xl shadow-sm">
          <Table className="w-6 h-6 text-primary-foreground" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground mt-4 mb-2">
          {t("title")}
        </h1>
        <p className="text-sm text-muted-foreground mb-6 max-w-xl mx-auto">{t("subtitle")}</p>

        <div className="flex flex-wrap justify-center gap-3 text-sm">
          <div className="flex items-center gap-2.5 bg-card border border-border px-4 py-2 rounded-full shadow-sm">
            <div className="flex items-center justify-center w-6 h-6 bg-primary/10 text-primary rounded-full">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <span className="font-medium text-foreground">{t("features.formats")}</span>
            <Tooltip>
              <TooltipTrigger>
                <Info className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
              </TooltipTrigger>
              <TooltipContent className="bg-foreground text-background border-border">
                <p>{t("features.formatsDesc")}</p>
              </TooltipContent>
            </Tooltip>
          </div>

          <div className="flex items-center gap-2.5 bg-card border border-border px-4 py-2 rounded-full shadow-sm">
            <div className="flex items-center justify-center w-6 h-6 bg-primary/10 text-primary rounded-full">
              <ArrowUpDown className="w-3.5 h-3.5" />
            </div>
            <span className="font-medium text-foreground">{t("features.sorting")}</span>
            <Tooltip>
              <TooltipTrigger>
                <Info className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
              </TooltipTrigger>
              <TooltipContent className="bg-foreground text-background border-border">
                <p>{t("features.sortingDesc")}</p>
              </TooltipContent>
            </Tooltip>
          </div>

          <div className="flex items-center gap-2.5 bg-card border border-border px-4 py-2 rounded-full shadow-sm">
            <div className="flex items-center justify-center w-6 h-6 bg-primary/10 text-primary rounded-full">
              <Search className="w-3.5 h-3.5" />
            </div>
            <span className="font-medium text-foreground">{t("features.search")}</span>
            <Tooltip>
              <TooltipTrigger>
                <Info className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
              </TooltipTrigger>
              <TooltipContent className="bg-foreground text-background border-border">
                <p>{t("features.searchDesc")}</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}