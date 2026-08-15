"use client"

import { useState, useDeferredValue, useEffect, useRef } from "react"
import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TooltipProvider } from "@/components/ui/tooltip"
import { useToast } from "@/hooks/use-toast"
import { Zap, FileText, X } from "lucide-react"

import { Header } from "@/components/Header"
import { StepBar } from "@/components/StepBar"
import { InputPanel } from "@/components/InputPanel"
import { HowToUse } from "@/components/HowToUse"

import { useTableParsers } from "@/hooks/useTableParsers"
import { useTableHistory } from "@/hooks/useTableHistory"
import { useTableSelection } from "@/hooks/useTableSelection"
import { useLanguage } from "@/hooks/useLanguage"

import { sampleData } from "@/lib/constants/sampleData"
import { formats } from "@/lib/constants/formats"
import { generateOutput } from "@/lib/formatGenerators"

// 他のコンポーネントは後続のファイルで定義
import { PreviewPanel } from "@/components/PreviewPanel"
import { OutputPanel } from "@/components/OutputPanel"

export default function TableConverter() {
  const { t } = useLanguage()
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedFormat, setSelectedFormat] = useState("csv")
  const [inputData, setInputData] = useState("")
  const [activeTab, setActiveTab] = useState("input")
  const [outputFormat, setOutputFormat] = useState("csv")
  const [tableData, setTableData] = useState<string[][]>([])
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null)
  const { toast } = useToast()
  const [isTableExpanded, setIsTableExpanded] = useState(false)

  const { parseInputData } = useTableParsers()
  const { saveToHistory, handleUndo, handleRedo, clearHistory, historyIndex, history } = useTableHistory()
  const selection = useTableSelection()

  // キー入力ごとのパースを遅延させ、大きなデータでも入力操作を軽くする
  const deferredInputData = useDeferredValue(inputData)
  // アンドゥ/リドゥやクリア時はパース処理をスキップするフラグ
  const skipParseRef = useRef(false)
  // 関数の再生成を避けるため最新の参照を保持する
  const parseInputDataRef = useRef(parseInputData)
  parseInputDataRef.current = parseInputData
  const saveToHistoryRef = useRef(saveToHistory)
  saveToHistoryRef.current = saveToHistory

  useEffect(() => {
    if (skipParseRef.current) {
      skipParseRef.current = false
      return
    }
    const newTableData = deferredInputData
      ? parseInputDataRef.current(deferredInputData, selectedFormat)
      : []
    setTableData(newTableData)
    saveToHistoryRef.current(newTableData, deferredInputData)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deferredInputData])

  const updateInputData = (data: string[][]) => {
    // 選択中フォーマットのシリアライズに変換し、同じパーサーで再読込できるようにする
    const newInputData = generateOutput(selectedFormat, data)
    setInputData(newInputData)
    return newInputData
  }

  const handleSampleData = () => {
    const sample = sampleData[selectedFormat as keyof typeof sampleData] || sampleData.csv
    setInputData(sample)
    setCurrentStep(2)
  }

  const handleClear = () => {
    skipParseRef.current = true
    setInputData("")
    setTableData([])
    setCurrentStep(1)
    selection.clearSelection()
    clearHistory()
    setIsTableExpanded(false)
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const data = e.target?.result as string
        setInputData(data)
        setCurrentStep(2)
      }
      reader.readAsText(file)
    }
  }

  const handleTabChange = (value: string) => {
    setActiveTab(value)
    if (value === "preview" && inputData) {
      setCurrentStep(3)
    }
  }

  const handleInputChange = (value: string) => {
    setInputData(value)
    if (value) {
      setCurrentStep(2)
    } else {
      setTableData([])
      setCurrentStep(1)
    }
  }

  // コピー機能
  const handleCopy = async (format: string) => {
    const output = generateOutput(format, tableData)
    try {
      await navigator.clipboard.writeText(output)
      setCopiedFormat(format)
      toast({
        title: t("messages.copied"),
        description: `${formats.find((f) => f.value === format)?.label}${t("messages.copiedDesc")}`,
      })
      setTimeout(() => setCopiedFormat(null), 2000)
    } catch {
      toast({
        title: t("messages.copyFailed"),
        description: t("messages.copyFailedDesc"),
        variant: "destructive",
      })
    }
  }

  // ダウンロード機能
  const handleDownload = (format: string) => {
    const output = generateOutput(format, tableData)
    const formatInfo = formats.find((f) => f.value === format)
    if (!formatInfo) return

    const blob = new Blob([output], { type: formatInfo.mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `table_data.${formatInfo.extension}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)

    toast({
      title: t("messages.downloaded"),
      description: `${formatInfo.label}${t("messages.downloadedDesc")}`,
    })
  }

  const handleTableExpand = () => {
    setIsTableExpanded(!isTableExpanded)
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <div className="p-4">
          <div className="max-w-7xl mx-auto">
            {/* Header - 拡大時は隠す */}
            {!isTableExpanded && (
              <>
                <Header />
                <StepBar currentStep={currentStep} />
              </>
            )}

            {/* 拡大時は全画面レイアウト、通常時は2カラムレイアウト */}
            <div className={isTableExpanded ? "space-y-4" : "grid grid-cols-1 lg:grid-cols-2 gap-6"}>
              {/* Left Panel - Input/Preview */}
              <Card
                className={`bg-card border-border shadow-sm ${
                  isTableExpanded ? "h-[calc(100vh-2rem)]" : ""
                }`}
              >
                <CardHeader className="border-b border-border">
                  <CardTitle className="flex items-center gap-3 text-base font-semibold text-foreground">
                    <div className="w-9 h-9 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      <FileText className="w-4 h-4" />
                    </div>
                    {t("panels.input")}
                    {isTableExpanded && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleTableExpand}
                        className="ml-auto text-muted-foreground"
                      >
                        <X className="w-4 h-4" />
                        {t("buttons.close")}
                      </Button>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className={`p-6 ${isTableExpanded ? "h-[calc(100%-5rem)] overflow-hidden" : ""}`}>
                  <Tabs value={activeTab} onValueChange={handleTabChange}>
                    <TabsList className="grid w-full grid-cols-2 bg-muted p-1 rounded-lg">
                      <TabsTrigger
                        value="input"
                        className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm"
                      >
                        {t("panels.inputTab")}
                      </TabsTrigger>
                      <TabsTrigger
                        value="preview"
                        disabled={!inputData}
                        className="rounded-md data-[state=active]:bg-background data-[state=active]:shadow-sm disabled:opacity-50"
                      >
                        {t("panels.previewTab")}
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="input" className="space-y-4 mt-4">
                      <InputPanel
                        selectedFormat={selectedFormat}
                        setSelectedFormat={setSelectedFormat}
                        inputData={inputData}
                        onInputChange={handleInputChange}
                        onSampleData={handleSampleData}
                        onClear={handleClear}
                        onFileUpload={handleFileUpload}
                      />
                    </TabsContent>

                    <TabsContent
                      value="preview"
                      className={`space-y-4 mt-4 ${isTableExpanded ? "h-[calc(100%-4rem)]" : ""}`}
                    >
                      <PreviewPanel
                        tableData={tableData}
                        setTableData={setTableData}
                        updateInputData={updateInputData}
                        saveToHistory={saveToHistory}
                        selection={selection}
                        handleUndo={() => {
                          const prevState = handleUndo()
                          if (prevState) {
                            skipParseRef.current = true
                            setTableData(prevState.tableData)
                            setInputData(prevState.inputData)
                            selection.clearSelection()
                          }
                        }}
                        handleRedo={() => {
                          const nextState = handleRedo()
                          if (nextState) {
                            skipParseRef.current = true
                            setTableData(nextState.tableData)
                            setInputData(nextState.inputData)
                            selection.clearSelection()
                          }
                        }}
                        historyIndex={historyIndex}
                        historyLength={history.length}
                        isTableExpanded={isTableExpanded}
                        onTableExpand={handleTableExpand}
                        inputData={inputData}
                        selectedFormat={selectedFormat}
                        parseInputData={parseInputData}
                      />
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Right Panel - Output - 拡大時は隠す */}
              {!isTableExpanded && (
                <Card className="bg-card border-border shadow-sm">
                  <CardHeader className="border-b border-border">
                    <CardTitle className="flex items-center gap-3 text-base font-semibold text-foreground">
                      <div className="w-9 h-9 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                        <Zap className="w-4 h-4" />
                      </div>
                      {t("panels.output")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <OutputPanel
                      tableData={tableData}
                      outputFormat={outputFormat}
                      setOutputFormat={setOutputFormat}
                      generateOutput={generateOutput}
                      handleCopy={handleCopy}
                      handleDownload={handleDownload}
                      copiedFormat={copiedFormat}
                    />
                  </CardContent>
                </Card>
              )}
            </div>

            {/* How to Use - 拡大時は隠す */}
            {!isTableExpanded && <HowToUse />}
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
