"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/hooks/useLanguage"

export const HowToUse = () => {
  const { t } = useLanguage()

  return (
    <Card className="mt-10 bg-card border-border shadow-sm">
      <CardHeader className="border-b border-border">
        <CardTitle className="text-base font-semibold text-center text-foreground">{t("howToUse.title")}</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-4 font-semibold text-lg">
              1
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-2">{t("howToUse.step1Title")}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t("howToUse.step1Desc")}</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-4 font-semibold text-lg">
              2
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-2">{t("howToUse.step2Title")}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t("howToUse.step2Desc")}</p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-4 font-semibold text-lg">
              3
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-2">{t("howToUse.step3Title")}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t("howToUse.step3Desc")}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}