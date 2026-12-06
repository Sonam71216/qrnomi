import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import Process from "../components/ProcessScan";
import FAQSection from "../components/FAQSection";
import FeatureSection from "../components/FeatureSection";
import usePageMeta from '../hooks/usePageMeta';
import bannerImg from '../assets/images/banner.jpg';

const SAMPLE_RESULTS = [
    {
        type: "Website URL",
        value: "https://qrnomi.com",
        actionLabel: "Open Link",
        href: "https://qrnomi.com"
    },
    {
        type: "Wi-Fi Network",
        value: "WIFI:T:WPA;S:NomiGuest_5G;P:Welcome2026;;",
        actionLabel: "Copy Password",
        copyText: "Welcome2026"
    }
];

function ScanQRPage() {
    const [activeTab, setActiveTab] = useState("image"); // "image" | "camera"
    const [isDragging, setIsDragging] = useState(false);
    const [scanResult, setScanResult] = useState(null);
    const [scanError, setScanError] = useState("");
    const [isScanning, setIsScanning] = useState(false);
    const [copied, setCopied] = useState(false);
    const [history, setHistory] = useState([]);
    const [showHistory, setShowHistory] = useState(false);
    const [sampleIndex, setSampleIndex] = useState(0);

    const fileInputRef = useRef(null);
    const scannerRef = useRef(null);

    const stopCamera = async () => {
        if (scannerRef.current && scannerRef.current.isScanning) {
            try {
                await scannerRef.current.stop();
                scannerRef.current.clear();
            } catch (err) {
                console.error("Camera stop error:", err);
            }
        }
        setIsScanning(false);
    };

    useEffect(() => {
        return () => {
            stopCamera();
        };
    }, []);

    // Clipboard paste support when on Scan Image tab
    useEffect(() => {
        const handlePaste = (event) => {
            if (activeTab !== "image") return;
            const items = event.clipboardData?.items || [];
            for (const item of items) {
                if (item.type.startsWith("image/")) {
                    const file = item.getAsFile();
                    if (file) {
                        processImageFile(file);
                    }
                    break;
                }
            }
        };

        window.addEventListener("paste", handlePaste);
        return () => window.removeEventListener("paste", handlePaste);
    }, [activeTab]);

    const recordResult = (rawText, sourceLabel = "QR Code") => {
        const isUrl = /^https?:\/\//i.test(rawText.trim());
        const parsed = {
            id: Date.now(),
            value: rawText,
            source: sourceLabel,
            isUrl,
            timestamp: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
            })
        };

        setScanResult(parsed);
        setScanError("");
        setHistory((prev) => [parsed, ...prev.slice(0, 9)]);
    };

    const processImageFile = async (file) => {
        if (!file) return;

        if (!file.type.startsWith("image/")) {
            setScanError("Please select a valid image file (PNG, JPG, WebP).");
            return;
        }

        const maxBytes = 25 * 1024 * 1024;
        if (file.size > maxBytes) {
            setScanError("File size must be 25 MB or less.");
            return;
        }

        setScanError("");
        setScanResult(null);

        try {
            const tempScanner = new Html5Qrcode("qr-file-decoder");
            const decodedText = await tempScanner.scanFile(file, true);
            recordResult(decodedText, file.name);
            tempScanner.clear();
        } catch {
            setScanError("No QR code could be detected in this image.");
        }
    };

    const handlePasteButton = async () => {
        setScanError("");
        try {
            if (!navigator.clipboard?.read) {
                setScanError("Press Ctrl+V (or Cmd+V) to paste a QR image directly.");
                return;
            }
            const clipboardItems = await navigator.clipboard.read();
            for (const item of clipboardItems) {
                const imageType = item.types.find((t) => t.startsWith("image/"));
                if (imageType) {
                    const blob = await item.getType(imageType);
                    const file = new File([blob], "pasted-qr.png", { type: imageType });
                    await processImageFile(file);
                    return;
                }
            }
            setScanError("No image found in clipboard. Copy an image first or use Ctrl+V.");
        } catch {
            setScanError("Clipboard permission blocked. Use Ctrl+V (or Cmd+V) to paste.");
        }
    };

    const startCamera = async () => {
        setScanError("");
        setScanResult(null);

        try {
            const html5QrCode = new Html5Qrcode("qr-camera-reader");
            scannerRef.current = html5QrCode;
            setIsScanning(true);

            await html5QrCode.start(
                { facingMode: "environment" },
                { fps: 10, qrbox: { width: 240, height: 240 } },
                (decodedText) => {
                    recordResult(decodedText, "Live Camera");
                    stopCamera();
                },
                () => { }
            );
        } catch {
            setIsScanning(false);
            setScanError("Unable to access camera. Please allow permission or switch to Scan Image.");
        }
    };

    const handleSampleResult = () => {
        const sample = SAMPLE_RESULTS[sampleIndex % SAMPLE_RESULTS.length];
        setSampleIndex((prev) => prev + 1);
        recordResult(sample.value, `Sample (${sample.type})`);
    };

    const handleCopy = (textToCopy) => {
        navigator.clipboard.writeText(textToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
    };

    return (
        <>
        <section className="qr-scanner-page" id="scanQR" style={{ backgroundImage: `url(${bannerImg})` }}>
            <div className="container">
                <div class="section-heading text-center">
                    <span class="eyebrow">QR GENERATOR</span>
                <h2>Create your QR code</h2>
                <p>Select a QR type, enter your information and generate a high-quality QR code in seconds.</p></div>
                <div className="scanner-shell border rounded-4 bg-white shadow-sm overflow-hidden mt-4">
                    {/* Top Bar: Tabs + Privacy Note */}
                    <div className="d-flex flex-wrap align-items-center justify-content-between border-bottom px-3 px-md-4 bg-light">
                        <div className="d-flex gap-4" role="tablist">
                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === "image"}
                                className={`scanner-tab py-3 px-1 border-0 bg-transparent fw-semibold d-flex align-items-center gap-2 ${activeTab === "image" ? "active-tab" : "text-secondary"
                                    }`}
                                onClick={() => {
                                    stopCamera();
                                    setActiveTab("image");
                                    setScanError("");
                                }}
                            >
                                <span>Scan Image</span>
                            </button>

                            <button
                                type="button"
                                role="tab"
                                aria-selected={activeTab === "camera"}
                                className={`scanner-tab py-3 px-1 border-0 bg-transparent fw-semibold d-flex align-items-center gap-2 ${activeTab === "camera" ? "active-tab" : "text-secondary"
                                    }`}
                                onClick={() => {
                                    setActiveTab("camera");
                                    setScanError("");
                                }}
                            >
                                <span>Camera</span>
                            </button>
                        </div>

                        <div className="py-2 small text-secondary d-flex align-items-center gap-1">
                            <span>100% private · runs in your browser</span>
                        </div>
                    </div>

                    {/* 2-Column Split Body */}
                    <div className="row g-0">
                        {/* Left Column: Dropzone / Camera */}
                        <div className="col-lg-6 p-3 p-md-4 border-end">
                            {activeTab === "image" ? (
                                <div
                                    className={`drop-zone rounded-3 p-4 p-md-5 text-center d-flex flex-column align-items-center justify-content-center ${isDragging ? "dragging" : ""
                                        }`}
                                    onDragOver={(e) => {
                                        e.preventDefault();
                                        setIsDragging(true);
                                    }}
                                    onDragLeave={() => setIsDragging(false)}
                                    onDrop={(e) => {
                                        e.preventDefault();
                                        setIsDragging(false);
                                        const file = e.dataTransfer.files?.[0];
                                        if (file) processImageFile(file);
                                    }}
                                >
                                    <div className="folder-badge mb-3" aria-hidden="true">
                                        📁
                                    </div>

                                    <h3 className="h5 fw-bold mb-1">Drop your QR code image here</h3>
                                    <p className="text-secondary small mb-4">
                                        One image at a time, up to 25 MB
                                    </p>

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        className="d-none"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) processImageFile(file);
                                            e.target.value = "";
                                        }}
                                    />

                                    <div className="d-flex align-items-center justify-content-center gap-2 flex-wrap">
                                        <button
                                            type="button"
                                            className="btn qr-primary-btn px-4 py-2 fw-semibold"
                                            onClick={() => fileInputRef.current?.click()}
                                        >
                                            Choose image
                                        </button>

                                        <button
                                            type="button"
                                            className="btn btn-outline-secondary px-3 py-2 fw-medium bg-white text-dark"
                                            onClick={handlePasteButton}
                                        >
                                            Paste
                                        </button>
                                    </div>

                                    <div id="qr-file-decoder" className="d-none" />
                                </div>
                            ) : (
                                <div className="camera-box rounded-3 p-4 text-center d-flex flex-column align-items-center justify-content-center h-100 bg-light">
                                    <div
                                        id="qr-camera-reader"
                                        className="w-100 rounded-3 overflow-hidden"
                                        style={{ maxWidth: "360px" }}
                                    />

                                    {!isScanning && (
                                        <div className="py-3">
                                            <h3 className="h5 fw-bold mb-2">Scan using your camera</h3>
                                            <p className="text-secondary small mb-3">
                                                Point your camera steadily at a QR code to decode it instantly.
                                            </p>
                                        </div>
                                    )}

                                    <div className="mt-3 d-flex gap-2">
                                        {!isScanning ? (
                                            <button
                                                type="button"
                                                className="btn qr-primary-btn px-4 py-2 fw-semibold"
                                                onClick={startCamera}
                                            >
                                                Start Camera
                                            </button>
                                        ) : (
                                            <button
                                                type="button"
                                                className="btn btn-dark px-4 py-2 fw-semibold"
                                                onClick={stopCamera}
                                            >
                                                Stop Camera
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}

                            {scanError && (
                                <div className="alert alert-danger mt-3 mb-0 small" role="alert">
                                    {scanError}
                                </div>
                            )}
                        </div>

                        {/* Right Column: Scan Result + History */}
                        <div className="col-lg-6 p-3 p-md-4 d-flex flex-column">
                            <div className="d-flex align-items-center justify-content-between mb-2">
                                <h2 className="h5 fw-bold mb-0">
                                    {showHistory ? "Scan history" : "Scan result"}
                                </h2>

                                <button
                                    type="button"
                                    className="btn btn-sm btn-light border rounded-pill px-3 fw-medium"
                                    onClick={() => setShowHistory((prev) => !prev)}
                                >
                                    {showHistory ? "Back to Result" : `History (${history.length})`}
                                </button>
                            </div>

                            {!showHistory ? (
                                <>
                                    <div className="d-flex align-items-center gap-2 small text-secondary mb-3">

                                        <span>
                                            {scanResult
                                                ? `Decoded from ${scanResult.source} · ${scanResult.timestamp}`
                                                : "Waiting for a QR code..."}
                                        </span>
                                    </div>

                                    {!scanResult ? (
                                        <div className="result-placeholder rounded-3 p-4 p-md-5 text-center d-flex flex-column align-items-center justify-content-center flex-grow-1 bg-light border">
                                            <div className="qr-glyph mb-3" aria-hidden="true">
                                                ▦
                                            </div>
                                            <h3 className="h6 fw-bold mb-1">
                                                Your scan result will appear here
                                            </h3>
                                            <p className="text-secondary small mb-3">
                                                Links, WiFi, contacts and more, each with the right action.
                                            </p>
                                            <button
                                                type="button"
                                                className="btn btn-link p-0 small fw-semibold qr-link-btn text-decoration-none"
                                                onClick={handleSampleResult}
                                            >
                                                See a sample result
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="result-card rounded-3 p-4 border bg-light flex-grow-1 d-flex flex-column justify-content-between">
                                            <div>
                                                <span className="badge text-bg-danger mb-2">
                                                    {scanResult.isUrl ? "URL / Link" : "Decoded Content"}
                                                </span>
                                                <div className="p-3 rounded-2 bg-white border text-break fw-medium mb-3">
                                                    {scanResult.value}
                                                </div>
                                            </div>

                                            <div className="d-flex flex-wrap gap-2">
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-dark px-3"
                                                    onClick={() => handleCopy(scanResult.value)}
                                                >
                                                    {copied ? "Copied!" : "Copy"}
                                                </button>

                                                {scanResult.isUrl && (
                                                    <a
                                                        href={scanResult.value}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="btn btn-sm qr-primary-btn px-3"
                                                    >
                                                        Open Link
                                                    </a>
                                                )}

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-secondary ms-auto"
                                                    onClick={() => setScanResult(null)}
                                                >
                                                    Clear
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="history-list flex-grow-1 overflow-auto">
                                    {history.length === 0 ? (
                                        <div className="result-placeholder rounded-3 p-4 text-center text-secondary small border bg-light h-100 d-flex align-items-center justify-content-center">
                                            No scans yet in this session.
                                        </div>
                                    ) : (
                                        <div className="d-flex flex-column gap-2">
                                            {history.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className="p-3 rounded-3 border bg-light d-flex align-items-start justify-content-between gap-2"
                                                >
                                                    <div className="text-break small">
                                                        <div className="fw-semibold">{item.value}</div>
                                                        <div className="text-secondary mt-1">
                                                            {item.source} · {item.timestamp}
                                                        </div>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-dark flex-shrink-0"
                                                        onClick={() => {
                                                            setScanResult(item);
                                                            setShowHistory(false);
                                                        }}
                                                    >
                                                        View
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
           <Process />
    <FeatureSection />
    <FAQSection />
        </>
    );
}

export default ScanQRPage;