"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Undo, Redo, ZoomIn, ZoomOut, Maximize2 } from "lucide-react"
import { TableView } from "./TableView"
import type { useTableSelection } from "@/hooks/useTableSelection"
import { useLanguage } from "@/hooks/useLanguage"

interface PreviewPanelProps {
  tableData: string[][]
  setTableData: (data: string[][]) => void
  updateInputData: (data: string[][]) => string
  saveToHistory: (tableData: string[][], inputData: string) => void
  selection: ReturnType<typeof useTableSelection>
  handleUndo: () => void
  handleRedo: () => void
  historyIndex: number
  historyLength: number
  isTableExpanded: boolean
  onTableExpand: () => void
  inputData: string
  selectedFormat: string
  parseInputData: (data: string, format: string) => string[][]
}

export const PreviewPanel = ({
  tableData,
  setTableData,
  updateInputData,
  saveToHistory,
  selection,
  handleUndo,
  handleRedo,
  historyIndex,
  historyLength,
  isTableExpanded,
  onTableExpand,
  inputData,
  selectedFormat,
  parseInputData,
}: PreviewPanelProps) => {
  const [filterText, setFilterText] = useState("")
  const [tableScale, setTableScale] = useState(1)
  const { t } = useLanguage()

  const handleTableZoomIn = () => {
    setTableScale((prev) => Math.min(prev + 0.2, 2.0))
  }

  const handleTableZoomOut = () => {
    setTableScale((prev) => Math.max(prev - 0.2, 0.6))
  }

  const filteredData = tableData.filter((row) =>
    row.some((cell) => cell.toLowerCase().includes(filterText.toLowerCase())),
  )

  return (
    <>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder={t("placeholders.filter")}
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="pl-9"
        />
      </div>

      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <Button
            variant="outline"
onClick={handleUndo}
            disabled={historyIndex <= 0}
          >
            <Undo className="w-4 h-4" />
            {t("buttons.undo")}
          </Button>
          <Button
            variant="outline"
onClick={handleRedo}
            disabled={historyIndex >= historyLength - 1}
          >
            <Redo className="w-4 h-4" />
            {t("buttons.redo")}
          </Button>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs text-muted-foreground bg-muted px-3 py-1 rounded-full">{selection.getSelectedCellsInfo()}</div>

          <div className="flex gap-1">
            <Button
              variant="outline"
              className="px-2"
              onClick={handleTableZoomOut}
              disabled={tableScale <= 0.6}
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"
              className="px-2"
              onClick={handleTableZoomIn}
              disabled={tableScale >= 2.0}
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button
              variant="outline"

              className="px-2"
              onClick={onTableExpand}
            >
              <Maximize2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {filteredData.length > 0 && (
        <TableView
          filteredData={filteredData}
          tableData={tableData}
          setTableData={setTableData}
          updateInputData={updateInputData}
          saveToHistory={saveToHistory}
          selection={selection}
          tableScale={tableScale}
          isTableExpanded={isTableExpanded}
          inputData={inputData}
          selectedFormat={selectedFormat}
          parseInputData={parseInputData}
        />
      )}
    </>
  )
}
