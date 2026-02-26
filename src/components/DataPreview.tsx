import type { ParsedData } from "@/lib/statistics";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Database } from "lucide-react";

interface DataPreviewProps {
  data: ParsedData;
}

const DataPreview = ({ data }: DataPreviewProps) => {
  const previewRows = data.rows.slice(0, 50);

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <Database className="w-4 h-4 text-accent" />
        <h3 className="font-semibold text-foreground">
          Data Preview
        </h3>
        <span className="text-xs text-muted-foreground font-mono-code bg-secondary px-2 py-0.5 rounded">
          {data.rowCount} rows × {data.headers.length} cols
        </span>
      </div>
      <div className="border rounded-lg overflow-auto max-h-[360px]">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50">
              {data.headers.map((h) => (
                <TableHead key={h} className="text-xs font-semibold whitespace-nowrap">
                  {h}
                  <span className="ml-1 text-muted-foreground font-normal">
                    ({data.columns.find((c) => c.name === h)?.type === "number" ? "#" : "Aa"})
                  </span>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {previewRows.map((row, i) => (
              <TableRow key={i} className="hover:bg-muted/50">
                {data.headers.map((h) => (
                  <TableCell key={h} className="text-sm font-mono-code whitespace-nowrap py-1.5">
                    {row[h] != null ? String(row[h]) : <span className="text-muted-foreground italic">null</span>}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      {data.rowCount > 50 && (
        <p className="text-xs text-muted-foreground mt-2">
          Showing first 50 of {data.rowCount} rows
        </p>
      )}
    </div>
  );
};

export default DataPreview;
