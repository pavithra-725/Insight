import { useCallback } from "react";
import Papa from "papaparse";
import { Upload, FileSpreadsheet } from "lucide-react";
import type { ParsedData, DataColumn } from "@/lib/statistics";

interface FileUploadProps {
  onDataLoaded: (data: ParsedData) => void;
  hasData: boolean;
}

const FileUpload = ({ onDataLoaded, hasData }: FileUploadProps) => {
  const handleFile = useCallback(
    (file: File) => {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        dynamicTyping: true,
        complete: (results) => {
          const headers = results.meta.fields || [];
          const rows = results.data as Record<string, string | number | null>[];

          const columns: DataColumn[] = headers.map((name) => {
            const values = rows.map((r) => r[name] ?? null);
            const numericCount = values.filter(
              (v) => v !== null && v !== "" && !isNaN(Number(v))
            ).length;
            return {
              name,
              type: numericCount > values.length * 0.5 ? "number" : "string",
              values,
            };
          });

          onDataLoaded({ columns, headers, rows, rowCount: rows.length });
        },
      });
    },
    [onDataLoaded]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  if (hasData) {
    return (
      <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-secondary-foreground cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors text-sm font-medium">
        <FileSpreadsheet className="w-4 h-4" />
        Load New File
        <input
          type="file"
          accept=".csv,.tsv,.txt"
          className="hidden"
          onChange={handleChange}
        />
      </label>
    );
  }

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="border-2 border-dashed border-border rounded-xl p-16 text-center hover:border-accent transition-colors cursor-pointer group"
    >
      <label className="cursor-pointer flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center group-hover:bg-accent/10 transition-colors">
          <Upload className="w-7 h-7 text-muted-foreground group-hover:text-accent transition-colors" />
        </div>
        <div>
          <p className="text-lg font-semibold text-foreground">
            Drop your CSV file here
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            or click to browse — supports .csv and .tsv files
          </p>
        </div>
        <input
          type="file"
          accept=".csv,.tsv,.txt"
          className="hidden"
          onChange={handleChange}
        />
      </label>
    </div>
  );
};

export default FileUpload;
