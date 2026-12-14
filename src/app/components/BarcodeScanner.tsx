import React, { useEffect, useRef, useState, useCallback } from "react";
import { Html5Qrcode } from "html5-qrcode";
import JsBarcode from "jsbarcode";
import { Camera, CameraOff, QrCode, Download, X, RefreshCw, Copy, Check, Upload } from "lucide-react";

// ── Types ─────────────────────────────────────────────────────────────────────
export interface BarcodeScanResult {
  value: string;
  format: string;
  timestamp: Date;
}

interface BarcodeScannerProps {
  onScan: (result: BarcodeScanResult) => void;
  onClose?: () => void;
  active?: boolean;
}

// ── Barcode Scanner (camera + upload image via html5-qrcode) ─────────────────
export function BarcodeScanner({ onScan, onClose, active = true }: BarcodeScannerProps) {
  const scannerIdRef = useRef(`siara-barcode-reader-${Math.random().toString(36).slice(2, 9)}`);
  const html5QrRef = useRef<Html5Qrcode | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastScanRef = useRef<string>("");
  const lastScanTimeRef = useRef<number>(0);

  const [error, setError] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [lastScan, setLastScan] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const stopCamera = useCallback(async () => {
    const inst = html5QrRef.current;
    html5QrRef.current = null;
    if (inst) {
      try {
        if (inst.isScanning) {
          await inst.stop();
        }
        inst.clear();
      } catch {
        // ignore cleanup errors
      }
    }
    setScanning(false);
  }, []);

  const startCamera = useCallback(async () => {
    setError(null);
    await stopCamera();
    try {
      const container = document.getElementById(scannerIdRef.current);
      if (!container) return;

      const scanner = new Html5Qrcode(scannerIdRef.current);
      html5QrRef.current = scanner;

      await scanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: (viewfinderWidth: number, viewfinderHeight: number) => ({
            width: Math.min(320, Math.floor(viewfinderWidth * 0.85)),
            height: Math.min(180, Math.floor(viewfinderHeight * 0.65)),
          }),
        },
        (decodedText, decodedResult) => {
          const now = Date.now();
          if (decodedText === lastScanRef.current && now - lastScanTimeRef.current < 2000) {
            return;
          }
          lastScanRef.current = decodedText;
          lastScanTimeRef.current = now;
          setLastScan(decodedText);
          onScan({
            value: decodedText,
            format: decodedResult?.result?.format?.formatName || "BARCODE",
            timestamp: new Date(),
          });
        },
        () => {
          // frame decode miss — normal while aiming
        },
      );
      setScanning(true);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : String(e);
      if (msg.includes("Permission") || msg.includes("NotAllowed")) {
        setError("Izin kamera ditolak. Aktifkan izin kamera di pengaturan browser atau gunakan tombol Upload Gambar Barcode.");
      } else {
        setError("Tidak dapat mengakses kamera. Pastikan perangkat memiliki kamera atau gunakan tombol Upload Gambar Barcode.");
      }
    }
  }, [onScan, stopCamera]);

  useEffect(() => {
    if (!active) {
      stopCamera();
      return;
    }
    startCamera();
    return () => {
      stopCamera();
    };
  }, [active, startCamera, stopCamera]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setError(null);
    setUploading(true);
    try {
      const tempId = `${scannerIdRef.current}-file`;
      let tempEl = document.getElementById(tempId);
      if (!tempEl) {
        tempEl = document.createElement("div");
        tempEl.id = tempId;
        tempEl.style.display = "none";
        document.body.appendChild(tempEl);
      }
      const fileScanner = new Html5Qrcode(tempId);
      const decoded = await fileScanner.scanFile(file, false);
      fileScanner.clear();
      setLastScan(decoded);
      onScan({
        value: decoded,
        format: "IMAGE_SCAN",
        timestamp: new Date(),
      });
    } catch {
      setError("Barcode tidak terbaca dari gambar. Pastikan gambar jelas dan tidak terpotong.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
        <QrCode size={14} className="text-blue-600" />
        <span className="text-sm font-semibold text-gray-700">Barcode / QR Scanner</span>
        <div
          className={`ml-auto flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${
            scanning ? "bg-green-50 text-green-600" : "bg-gray-100 text-gray-500"
          }`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${scanning ? "bg-green-500 animate-pulse" : "bg-gray-400"}`} />
          {scanning ? "Aktif" : "Nonaktif"}
        </div>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg cursor-pointer disabled:opacity-50"
          title="Pilih file PNG/JPG barcode untuk diuji"
        >
          <Upload size={11} />
          {uploading ? "Membaca..." : "Upload Gambar"}
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        {onClose && (
          <button type="button" onClick={onClose} className="p-1 rounded hover:bg-gray-100 text-gray-400 cursor-pointer">
            <X size={14} />
          </button>
        )}
      </div>

      <div className="relative bg-gray-950 min-h-[220px] flex items-center justify-center overflow-hidden">
        <div id={scannerIdRef.current} className="w-full" />

        {!scanning && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-gray-300 pointer-events-none">
            <Camera size={28} className="opacity-60" />
            <p className="text-xs opacity-70">Memulai kamera…</p>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 bg-gray-950/95 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <CameraOff size={24} className="text-red-400" />
            <p className="text-xs text-gray-300 max-w-xs">{error}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={startCamera}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white text-gray-700 rounded-lg border border-gray-300 hover:bg-gray-50 cursor-pointer"
              >
                <RefreshCw size={11} /> Coba Lagi
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
              >
                <Upload size={11} /> Upload Gambar Barcode
              </button>
            </div>
          </div>
        )}
      </div>

      {lastScan && (
        <div className="px-4 py-2 bg-green-50 border-t border-green-100 flex items-center gap-2">
          <Check size={12} className="text-green-600 shrink-0" />
          <span className="text-xs text-green-700 font-mono truncate">Terbaca: {lastScan}</span>
        </div>
      )}
    </div>
  );
}

// ── Barcode Generator ─────────────────────────────────────────────────────────
interface BarcodeGeneratorProps {
  value: string;
  label?: string;
  width?: number;
  height?: number;
}

export function BarcodeGenerator({ value, label, width = 320, height = 84 }: BarcodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || !value) return;
    try {
      JsBarcode(canvasRef.current, value, {
        format: "CODE128",
        width: 2,
        height: Math.max(60, height - 14),
        margin: 16,
        displayValue: true,
        text: label || value,
        font: "monospace",
        fontSize: 12,
        textMargin: 6,
        background: "#ffffff",
        lineColor: "#000000",
      });
    } catch {
      // invalid value for CODE128 — leave canvas blank
    }
  }, [value, label, width, height]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable
    }
  };

  const handleDownload = () => {
    if (!canvasRef.current) return;
    const link = document.createElement("a");
    link.download = `barcode-${value.replace(/[^a-zA-Z0-9_-]/g, "_")}.png`;
    link.href = canvasRef.current.toDataURL("image/png");
    link.click();
  };

  const handlePrint = () => {
    if (!canvasRef.current) return;
    const dataUrl = canvasRef.current.toDataURL("image/png");
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`<html><body style="margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh">
      <div style="text-align:center">
        <img src="${dataUrl}" style="max-width:100%" />
        <p style="font-family:monospace;margin-top:8px">${value}</p>
      </div>
      <script>window.onload=()=>{ window.print(); window.close(); }<\/script>
    </body></html>`);
    win.document.close();
  };

  if (!value) return null;

  return (
    <div className="flex flex-col items-center gap-3 w-full">
      <div className="border border-gray-200 rounded-xl p-3 bg-white w-full flex items-center justify-center overflow-x-auto">
        <canvas ref={canvasRef} className="block max-w-full h-auto" />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
        >
          {copied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
          {copied ? "Disalin!" : "Salin Kode"}
        </button>
        <button
          type="button"
          onClick={handleDownload}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
        >
          <Download size={12} /> Unduh PNG
        </button>
        <button
          type="button"
          onClick={handlePrint}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-600 border border-blue-200 rounded-lg hover:bg-blue-50 cursor-pointer"
        >
          Cetak
        </button>
      </div>
    </div>
  );
}

// ── Barcode Generate Modal ────────────────────────────────────────────────────
interface BarcodeModalProps {
  assetCode: string;
  assetName: string;
  location?: string;
  onClose: () => void;
}

export function BarcodeModal({ assetCode, assetName, location, onClose }: BarcodeModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <QrCode size={16} className="text-blue-600" />
            <span className="text-sm font-semibold text-gray-800">Barcode Aset</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div className="text-center space-y-1">
            <p className="text-sm font-bold text-slate-800">{assetName}</p>
            <p className="text-xs font-mono font-semibold text-blue-700 bg-blue-50 inline-block px-2.5 py-0.5 rounded-md">
              {assetCode}
            </p>
            {location && (
              <p className="text-[11px] text-slate-500">{location}</p>
            )}
          </div>
          <BarcodeGenerator
            value={assetCode}
            label={assetCode}
            width={320}
            height={84}
          />
          <p className="text-[11px] text-gray-400 text-center leading-relaxed">
            Barcode Code128 valid — dapat langsung di-scan lewat kamera atau diunduh lalu di-upload di menu{" "}
            <strong className="text-slate-600">Stock Opname → Scan Barcode</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
