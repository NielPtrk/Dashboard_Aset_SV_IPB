import * as XLSX from "xlsx-js-style";

export function exportToExcel(
  data: Record<string, unknown>[],
  filename: string,
  sheetName = "Data",
) {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, `${filename}.xlsx`);
}

export interface DBRRoomMeta {
  year?: number | string;
  unitKerja?: string;
  departemen?: string;
  kodeRuang?: string;
  namaRuang?: string;
  kabagTUName?: string;
  kabagTUNip?: string;
  penanggungJawabName?: string;
}

export interface DBRExportRow {
  no?: number | string;
  kodeBarang?: string;
  namaBarang?: string;
  nup?: string;
  merekType?: string;
  tahunPerolehan?: string;
  hargaSatuan?: number | string;
  volume?: number | string;
  satuan?: string;
  jumlahHarga?: number | string;
  sumberDana?: string;
  kondisi?: string;
  penguasaan?: string;
  keterangan?: string;
}

const THIN_BLACK = { style: "thin", color: { rgb: "000000" } } as const;
const CELL_BORDER = {
  top: THIN_BLACK,
  bottom: THIN_BLACK,
  left: THIN_BLACK,
  right: THIN_BLACK,
};
const HEADER_FILL = {
  patternType: "solid",
  fgColor: { rgb: "FFF2CB" },
  bgColor: { rgb: "FFF2CB" },
};
const TITLE_STYLE = {
  font: { name: "Calibri", sz: 10, bold: true, color: { rgb: "000000" } },
  alignment: { horizontal: "center", vertical: "center" },
};
const META_STYLE = {
  font: { name: "Calibri", sz: 10, bold: false, color: { rgb: "000000" } },
  alignment: { horizontal: "left", vertical: "center" },
};
const TABLE_HEADER_STYLE = {
  font: { name: "Arial", sz: 10, bold: false, color: { rgb: "000000" } },
  fill: HEADER_FILL,
  border: CELL_BORDER,
  alignment: { horizontal: "center", vertical: "center", wrapText: true },
};
const SIGNATURE_STYLE = {
  font: { name: "Calibri", sz: 10, bold: false, color: { rgb: "000000" } },
  alignment: { horizontal: "left", vertical: "center" },
};

function makeCellStyle(
  colIdx: number,
): XLSX.CellStyle {
  const isLeftText = colIdx === 2 || colIdx === 4 || colIdx === 15;
  const isCurrency = colIdx === 6 || colIdx === 9;
  const isNumber = colIdx === 7;
  const wrapText = colIdx === 2 || colIdx === 4 || colIdx === 10 || colIdx === 14 || colIdx === 15;

  return {
    font: { name: "Arial", sz: 10, bold: false, color: { rgb: "000000" } },
    border: CELL_BORDER,
    alignment: {
      horizontal: isCurrency ? "right" : isLeftText ? "left" : "center",
      vertical: "center",
      wrapText,
    },
    ...(isCurrency || isNumber ? { numFmt: "#,##0" } : {}),
  };
}

function setCellStyle(ws: XLSX.WorkSheet, r: number, c: number, style: XLSX.CellStyle) {
  const addr = XLSX.utils.encode_cell({ r, c });
  if (!ws[addr]) {
    ws[addr] = { t: "s", v: "" };
  }
  ws[addr].s = style;
}

export function exportDBRExcel(
  roomMeta: DBRRoomMeta,
  rows: DBRExportRow[],
  filename: string,
  sheetName = "Sheet 1"
) {
  const year = roomMeta.year || new Date().getFullYear();
  const unitKerja = roomMeta.unitKerja || "Sekolah Vokasi";
  const departemen = roomMeta.departemen || "";
  const kodeRuang = roomMeta.kodeRuang || "";
  const namaRuang = roomMeta.namaRuang || "";
  const kabagTUName = roomMeta.kabagTUName || "Imas Fatimah, S.Si.,M.M.";
  const kabagTUNip = roomMeta.kabagTUNip || "NIP. 198011012014092001";
  const penanggungJawabName = roomMeta.penanggungJawabName || "...................................";

  const sheetData: any[][] = [
    ["DAFTAR BARANG RUANGAN", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["INSTITUT PERTANIAN BOGOR", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["PERIODE TAHUN " + year, "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["Unit Kerja ", "", ": " + unitKerja, "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["Departemen/Bag ", "", ": " + departemen, "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["No. Kode Ruang ", "", ": " + kodeRuang, "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["Nama Ruang ", "", namaRuang ? ": " + namaRuang : ":", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
    ["No ", "Kode Barang ", "Nama Barang ", "NUP", "Identitas Barang", "", "Harga Satuan (Rp)", "Vol", "Satuan", "Jumlah Harga (Rp) ", "Sumber Dana ", "Kondisi Barang ", "", "", "Penguasaan", "Keterangan  \n(Nama Ruangan)"],
    ["", "", "", "", "Merek/Type ", "Tahun Perolehan ", "", "", "", "", "", "B", "RR", "RB", "", ""]
  ];

  // Minimal 28 baris data tabel (Row 13-40) sesuai Format Excel SIARA; otomatis bertambah jika data > 28
  const minTableRows = 28;
  const tableRowCount = Math.max(rows.length, minTableRows);

  for (let idx = 0; idx < tableRowCount; idx++) {
    const r = rows[idx];
    if (!r) {
      sheetData.push(["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]);
      continue;
    }

    const kLower = String(r.kondisi || "Baik").toLowerCase();
    const isRB = kLower.includes("rusak berat") || kLower === "rb";
    const isRR = kLower.includes("rusak ringan") || kLower === "rr";
    const isB = (!isRB && !isRR) || kLower.includes("baik") || kLower === "b";

    const hargaVal =
      r.hargaSatuan !== undefined && r.hargaSatuan !== ""
        ? (typeof r.hargaSatuan === "number" ? r.hargaSatuan : Number(r.hargaSatuan) || r.hargaSatuan)
        : "";
    const volVal =
      r.volume !== undefined && r.volume !== ""
        ? (typeof r.volume === "number" ? r.volume : Number(r.volume) || r.volume)
        : "";
    let jmlVal =
      r.jumlahHarga !== undefined && r.jumlahHarga !== ""
        ? (typeof r.jumlahHarga === "number" ? r.jumlahHarga : Number(r.jumlahHarga) || r.jumlahHarga)
        : "";
    if ((jmlVal === "" || jmlVal === 0) && typeof hargaVal === "number" && typeof volVal === "number") {
      jmlVal = hargaVal * volVal;
    }

    sheetData.push([
      r.no || idx + 1,
      r.kodeBarang || "",
      r.namaBarang || "",
      r.nup || "",
      r.merekType || "",
      r.tahunPerolehan || "",
      hargaVal,
      volVal,
      r.satuan || "",
      jmlVal,
      r.sumberDana || "",
      isB ? "✓" : "",
      isRR ? "✓" : "",
      isRB ? "✓" : "",
      r.penguasaan || "",
      r.keterangan || ""
    ]);
  }

  // 2 baris kosong pemisah + blok tanda tangan di bawah tabel (sesuai Format Excel SIARA)
  const emptySigRow = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
  sheetData.push([...emptySigRow]); // +1
  sheetData.push([...emptySigRow]); // +2
  const sigTitleRowIdx = sheetData.length; // Row 43 (index 42) bila 28 baris data
  sheetData.push(["", "", "Kepala Bagian Tata Usaha", "", "", "", "", "", "", "Penanggungjawab Ruangan", "", "", "", "", "", ""]);
  sheetData.push([...emptySigRow]);
  sheetData.push([...emptySigRow]);
  sheetData.push([...emptySigRow]);
  sheetData.push([...emptySigRow]);
  const sigNameRowIdx = sheetData.length; // Row 48 (index 47) bila 28 baris data
  sheetData.push(["", "", kabagTUName, "", "", "", "", "", "", penanggungJawabName, "", "", "", "", "", ""]);
  const sigNipRowIdx = sheetData.length; // Row 49 (index 48) bila 28 baris data
  sheetData.push(["", "", kabagTUNip, "", "", "", "", "", "", "", "", "", "", "", "", ""]);

  const ws = XLSX.utils.aoa_to_sheet(sheetData);

  // Terapkan style judul & metadata
  for (let r = 0; r <= 2; r++) {
    setCellStyle(ws, r, 0, TITLE_STYLE);
  }
  for (let r = 4; r <= 7; r++) {
    setCellStyle(ws, r, 0, META_STYLE);
    setCellStyle(ws, r, 2, META_STYLE);
  }

  // Terapkan style header tabel (Row 11-12, warna #FFF2CB + full border)
  for (let r = 10; r <= 11; r++) {
    for (let c = 0; c <= 15; c++) {
      setCellStyle(ws, r, c, TABLE_HEADER_STYLE);
    }
  }

  // Terapkan style & border penuh untuk semua baris isi tabel
  const dataStartRowIdx = 12;
  const dataEndRowIdx = dataStartRowIdx + tableRowCount - 1;
  for (let r = dataStartRowIdx; r <= dataEndRowIdx; r++) {
    for (let c = 0; c <= 15; c++) {
      setCellStyle(ws, r, c, makeCellStyle(c));
    }
  }

  // Terapkan style blok tanda tangan di bawah tabel
  setCellStyle(ws, sigTitleRowIdx, 2, SIGNATURE_STYLE);
  setCellStyle(ws, sigTitleRowIdx, 9, SIGNATURE_STYLE);
  setCellStyle(ws, sigNameRowIdx, 2, SIGNATURE_STYLE);
  setCellStyle(ws, sigNameRowIdx, 9, SIGNATURE_STYLE);
  setCellStyle(ws, sigNipRowIdx, 2, SIGNATURE_STYLE);

  ws["!merges"] = [
    { s: { r: 0, c: 0 }, e: { r: 0, c: 15 } },
    { s: { r: 1, c: 0 }, e: { r: 1, c: 15 } },
    { s: { r: 2, c: 0 }, e: { r: 2, c: 15 } },
    { s: { r: 10, c: 0 }, e: { r: 11, c: 0 } },
    { s: { r: 10, c: 1 }, e: { r: 11, c: 1 } },
    { s: { r: 10, c: 2 }, e: { r: 11, c: 2 } },
    { s: { r: 10, c: 3 }, e: { r: 11, c: 3 } },
    { s: { r: 10, c: 4 }, e: { r: 10, c: 5 } },
    { s: { r: 10, c: 6 }, e: { r: 11, c: 6 } },
    { s: { r: 10, c: 7 }, e: { r: 11, c: 7 } },
    { s: { r: 10, c: 8 }, e: { r: 11, c: 8 } },
    { s: { r: 10, c: 9 }, e: { r: 11, c: 9 } },
    { s: { r: 10, c: 10 }, e: { r: 11, c: 10 } },
    { s: { r: 10, c: 11 }, e: { r: 10, c: 13 } },
    { s: { r: 10, c: 14 }, e: { r: 11, c: 14 } },
    { s: { r: 10, c: 15 }, e: { r: 11, c: 15 } },
  ];

  ws["!cols"] = [
    { wch: 5 },
    { wch: 18 },
    { wch: 36 },
    { wch: 8 },
    { wch: 24 },
    { wch: 14 },
    { wch: 16 },
    { wch: 8 },
    { wch: 10 },
    { wch: 18 },
    { wch: 14 },
    { wch: 5 },
    { wch: 5 },
    { wch: 5 },
    { wch: 15 },
    { wch: 24 }
  ];

  const rowHeights: XLSX.RowInfo[] = [];
  for (let r = 0; r < sheetData.length; r++) {
    if (r >= 4 && r <= 7) {
      rowHeights.push({ hpt: 17.25 });
    } else if (r === 10) {
      rowHeights.push({ hpt: 26 });
    } else if (r === 11) {
      rowHeights.push({ hpt: 16 });
    } else if (r >= dataStartRowIdx && r <= dataEndRowIdx) {
      rowHeights.push({ hpt: 16 });
    } else {
      rowHeights.push({ hpt: 14 });
    }
  }
  ws["!rows"] = rowHeights;

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, filename.endsWith(".xlsx") ? filename : `${filename}.xlsx`);
}

export function importExcelMatrix(file: File): Promise<{
  matrix: any[][];
  sheetName: string;
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        if (!sheetName) {
          resolve({ matrix: [], sheetName: "" });
          return;
        }
        const firstSheet = workbook.Sheets[sheetName];
        const matrix = XLSX.utils.sheet_to_json(firstSheet, { header: 1, defval: "" }) as any[][];
        resolve({ matrix, sheetName });
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Gagal membaca file"));
    reader.readAsBinaryString(file);
  });
}

export function importFromExcel(file: File): Promise<Record<string, unknown>[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        if (!sheetName) {
          resolve([]);
          return;
        }
        const firstSheet = workbook.Sheets[sheetName];
        const rows = XLSX.utils.sheet_to_json(firstSheet, { defval: "" }) as Record<string, unknown>[];
        resolve(rows);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error("Gagal membaca file"));
    reader.readAsBinaryString(file);
  });
}

export function exportToCSV(data: Record<string, unknown>[], filename: string) {
  const ws = XLSX.utils.json_to_sheet(data);
  const csv = XLSX.utils.sheet_to_csv(ws);
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${filename}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadBlob(content: string, filename: string, mime = "text/plain") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

