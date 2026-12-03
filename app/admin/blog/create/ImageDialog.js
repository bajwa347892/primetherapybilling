"use client";

import { useEffect, useRef, useState } from "react";

/* =========================================================
   INSERT / EDIT IMAGE DIALOG
   Native <dialog> (focus trap + Escape). Mounted only while
   open; uploading in progress blocks "Insert" and is aborted
   if the dialog closes.
========================================================= */

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 4 * 1024 * 1024;

const ALIGN_OPTIONS = [
  { value: "left", label: "Left" },
  { value: "center", label: "Center" },
  { value: "right", label: "Right" },
];

const inputClass =
  "w-full rounded-[12px] border border-[#e5dbe7] bg-white px-[14px] py-[11px] text-[16px] text-[#231F20] outline-none transition-colors placeholder:text-[#a99aac] focus:border-[#591e60]";

const labelClass =
  "mb-[7px] block font-heading text-[15px] font-bold leading-[1.2] text-[#591e60]";

const secondaryButton =
  "inline-flex min-h-[42px] items-center justify-center rounded-[10px] border border-[#591e60]/30 bg-white px-[16px] text-[15px] font-semibold text-[#591e60] transition-colors hover:border-[#591e60] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#591e60] disabled:cursor-not-allowed disabled:opacity-50";

const primaryButton =
  "inline-flex min-h-[42px] items-center justify-center rounded-[10px] bg-[#d95959] px-[20px] text-[15px] font-semibold text-white transition-colors hover:bg-[#c44848] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#591e60] disabled:cursor-not-allowed disabled:opacity-50";

function uploadWithProgress(file, xhrRef, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const body = new FormData();

    body.append("file", file);
    xhrRef.current = xhr;

    xhr.open("POST", "/api/blogposting/images");
    xhr.responseType = "json";
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(event.loaded / event.total);
    };
    xhr.onload = () => {
      const data = xhr.response || {};

      if (xhr.status >= 200 && xhr.status < 300 && data.image) resolve(data.image);
      else if (data.message) reject(new Error(data.message));
      else if (xhr.status === 413) reject(new Error("Image is too large for the server. Please compress or resize it."));
      else if (xhr.status === 401) reject(new Error("Your admin session expired. Sign in again, then retry."));
      else reject(new Error(`Upload failed (${xhr.status}).`));
    };
    xhr.onerror = () => reject(new Error("Network error while uploading."));
    xhr.onabort = () => reject(new Error("Upload cancelled."));
    xhr.send(body);
  });
}

export default function ImageDialog({ initial, onCancel, onSave, onBusyChange }) {
  const dialogRef = useRef(null);
  const xhrRef = useRef(null);
  const fileInputRef = useRef(null);

  const [source, setSource] = useState(
    initial ? { src: initial.src, width: initial.width, height: initial.height } : null
  );
  const [alt, setAlt] = useState(initial?.alt || "");
  const [caption, setCaption] = useState(initial?.caption || "");
  const [align, setAlign] = useState(initial?.align || "center");
  const [decorative, setDecorative] = useState(Boolean(initial?.decorative));
  const [tab, setTab] = useState("upload");
  const [upload, setUpload] = useState({ status: "idle", progress: 0, error: "", file: null });
  const [library, setLibrary] = useState({ status: "idle", images: [], error: "" });
  const [formError, setFormError] = useState("");

  const uploading = upload.status === "uploading";

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog?.showModal();

    return () => {
      xhrRef.current?.abort();
      dialog?.close();
    };
  }, []);

  useEffect(() => {
    onBusyChange?.(uploading);
  }, [uploading, onBusyChange]);

  useEffect(() => () => onBusyChange?.(false), [onBusyChange]);

  async function loadLibrary() {
    setLibrary((current) => ({ ...current, status: "loading", error: "" }));

    try {
      const response = await fetch("/api/blogposting/images", { cache: "no-store" });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) throw new Error(data.message || "Unable to load images.");

      setLibrary({ status: "ready", images: data.images || [], error: "" });
    } catch (error) {
      setLibrary({ status: "error", images: [], error: error.message });
    }
  }

  function showTab(next) {
    setTab(next);
    if (next === "library" && library.status === "idle") loadLibrary();
  }

  async function startUpload(file) {
    if (!file) return;

    if (!ACCEPTED_TYPES.includes(file.type)) {
      setUpload({ status: "error", progress: 0, error: "Only JPEG, PNG and WebP images are allowed.", file: null });
      return;
    }

    if (file.size > MAX_BYTES) {
      setUpload({ status: "error", progress: 0, error: "Image is larger than 4 MB. Please compress or resize it.", file: null });
      return;
    }

    setFormError("");
    setUpload({ status: "uploading", progress: 0, error: "", file });

    try {
      const image = await uploadWithProgress(file, xhrRef, (progress) =>
        setUpload((current) => ({ ...current, progress }))
      );

      setSource({ src: image.src, width: image.width, height: image.height });
      setUpload({ status: "done", progress: 1, error: "", file: null });
      setLibrary((current) => (current.status === "ready" ? { ...current, status: "idle" } : current));
    } catch (error) {
      setUpload({ status: "error", progress: 0, error: error.message, file });
    } finally {
      xhrRef.current = null;
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  // Keep the real rendered size (covers images without stored dimensions).
  function handlePreviewLoad(event) {
    const { naturalWidth, naturalHeight } = event.currentTarget;

    if (naturalWidth && naturalHeight) {
      setSource((current) =>
        current && (current.width !== naturalWidth || current.height !== naturalHeight)
          ? { ...current, width: naturalWidth, height: naturalHeight }
          : current
      );
    }
  }

  function handleSave() {
    if (uploading) return setFormError("Wait for the upload to finish.");
    if (!source?.src) return setFormError("Upload or choose an image first.");
    if (!decorative && !alt.trim()) {
      return setFormError("Describe the image in the alt text, or mark it as decorative.");
    }

    onSave({
      src: source.src,
      width: source.width,
      height: source.height,
      alt: decorative ? "" : alt.trim(),
      caption: caption.trim(),
      align,
      decorative,
    });
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="image-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      className="m-auto w-[min(720px,calc(100vw-24px))] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[20px] border-0 bg-white p-0 shadow-[0_20px_60px_rgba(35,31,32,0.25)] backdrop:bg-[#231F20]/50"
    >
      <div className="p-[20px] sm:p-[28px]">
        <h2 id="image-dialog-title" className="m-0 font-heading text-[24px] font-extrabold text-[#591e60]">
          {initial ? "Edit image" : "Insert image"}
        </h2>

        {/* SOURCE TABS */}

        <div role="group" aria-label="Image source" className="mt-[18px] flex flex-wrap gap-[8px]">
          {[
            ["upload", initial ? "Upload replacement" : "Upload new"],
            ["library", "Choose uploaded image"],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={tab === value}
              onClick={() => showTab(value)}
              className={`${secondaryButton} ${tab === value ? "!border-[#591e60] !bg-[#591e60] !text-white" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === "upload" ? (
          <div className="mt-[16px] rounded-[14px] border border-dashed border-[#591e60]/30 bg-[#fbf6fa] p-[16px]">
            <label htmlFor="inline-image-file" className={labelClass}>
              Image file
            </label>
            <input
              ref={fileInputRef}
              id="inline-image-file"
              type="file"
              accept={ACCEPTED_TYPES.join(",")}
              disabled={uploading}
              onChange={(event) => startUpload(event.target.files?.[0])}
              aria-describedby="inline-image-file-help"
              className="block w-full text-[15px] text-[#231F20] file:mr-[12px] file:rounded-[8px] file:border-0 file:bg-[#591e60] file:px-[14px] file:py-[8px] file:font-semibold file:text-white"
            />
            <p id="inline-image-file-help" className="m-0 mt-[8px] text-[13px] text-[#6f6273]">
              JPEG, PNG or WebP, up to 4 MB.
            </p>

            {uploading && (
              <div className="mt-[12px] flex items-center gap-[10px]">
                <progress
                  value={upload.progress}
                  max={1}
                  aria-label="Upload progress"
                  className="h-[8px] flex-1 accent-[#d95959]"
                />
                <span className="text-[14px] text-[#4D4648]" aria-live="polite">
                  {Math.round(upload.progress * 100)}%
                </span>
                <button type="button" className={secondaryButton} onClick={() => xhrRef.current?.abort()}>
                  Cancel upload
                </button>
              </div>
            )}

            {upload.status === "error" && (
              <div role="alert" className="mt-[12px] flex flex-wrap items-center gap-[10px] rounded-[10px] bg-[#FFF0F0] px-[12px] py-[10px] text-[14px] text-[#A62828]">
                <span className="flex-1">{upload.error}</span>
                {upload.file && (
                  <button type="button" className={secondaryButton} onClick={() => startUpload(upload.file)}>
                    Retry upload
                  </button>
                )}
              </div>
            )}

            {upload.status === "done" && (
              <p className="m-0 mt-[10px] text-[14px] text-[#25613D]" role="status">
                Upload complete.
              </p>
            )}
          </div>
        ) : (
          <div className="mt-[16px] rounded-[14px] border border-[#e5dbe7] p-[12px]">
            {library.status === "loading" && (
              <p className="m-0 text-[14px] text-[#6f6273]" role="status">Loading images…</p>
            )}

            {library.status === "error" && (
              <div role="alert" className="flex flex-wrap items-center gap-[10px] text-[14px] text-[#A62828]">
                <span className="flex-1">{library.error}</span>
                <button type="button" className={secondaryButton} onClick={loadLibrary}>
                  Retry
                </button>
              </div>
            )}

            {library.status === "ready" && !library.images.length && (
              <p className="m-0 text-[14px] text-[#6f6273]">No uploaded images yet.</p>
            )}

            {library.images.length > 0 && (
              <ul className="m-0 grid max-h-[260px] list-none grid-cols-3 gap-[8px] overflow-y-auto p-0 sm:grid-cols-4">
                {library.images.map((image, index) => (
                  <li key={image.name}>
                    <button
                      type="button"
                      aria-pressed={source?.src === image.src}
                      aria-label={`Uploaded image ${index + 1}${image.width ? `, ${image.width} by ${image.height} pixels` : ""}`}
                      onClick={() => {
                        setFormError("");
                        setSource({ src: image.src, width: image.width, height: image.height });
                      }}
                      className={`block aspect-square w-full overflow-hidden rounded-[10px] border-2 bg-[#fbf6fa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#591e60] ${
                        source?.src === image.src ? "border-[#d95959]" : "border-transparent"
                      }`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image.src} alt="" loading="lazy" className="h-full w-full object-cover" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* PREVIEW */}

        <div className="mt-[18px]">
          <p className={labelClass}>Preview</p>
          <div className="flex min-h-[140px] items-center justify-center rounded-[14px] border border-[#e5dbe7] bg-[#fbf6fa] p-[10px]">
            {source?.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={source.src}
                alt={decorative ? "" : alt}
                onLoad={handlePreviewLoad}
                className="block h-auto max-h-[260px] max-w-full rounded-[10px] object-contain"
              />
            ) : (
              <span className="text-[14px] text-[#6f6273]">No image selected</span>
            )}
          </div>
          {source?.width && (
            <p className="m-0 mt-[6px] text-right text-[12px] text-[#8a7a8e]">
              {source.width} × {source.height} px
            </p>
          )}
        </div>

        {/* SETTINGS */}

        <div className="mt-[18px]">
          <label htmlFor="inline-image-alt" className={labelClass}>
            Alt text {!decorative && <span className="text-[#d95959]">(required)</span>}
          </label>
          <input
            id="inline-image-alt"
            type="text"
            value={decorative ? "" : alt}
            disabled={decorative}
            maxLength={300}
            onChange={(event) => setAlt(event.target.value)}
            aria-describedby="inline-image-alt-help"
            aria-required={!decorative}
            placeholder="e.g. Therapy claim form with a missing modifier highlighted"
            className={`${inputClass} disabled:bg-[#f8f4f9] disabled:text-[#8a7a8e]`}
          />
          <p id="inline-image-alt-help" className="m-0 mt-[6px] text-[13px] text-[#6f6273]">
            Describe what the image shows for screen-reader users and search engines.
          </p>
        </div>

        <div className="mt-[12px] flex items-start gap-[10px]">
          <input
            id="inline-image-decorative"
            type="checkbox"
            checked={decorative}
            onChange={(event) => setDecorative(event.target.checked)}
            aria-describedby="inline-image-decorative-help"
            className="mt-[4px] h-[18px] w-[18px] accent-[#591e60]"
          />
          <div>
            <label htmlFor="inline-image-decorative" className="text-[15px] font-semibold text-[#231F20]">
              Decorative image (no alt text)
            </label>
            <p id="inline-image-decorative-help" className="m-0 text-[13px] text-[#6f6273]">
              Only for purely visual images that add no information. Saves empty alt text so screen readers skip it.
            </p>
          </div>
        </div>

        <div className="mt-[16px]">
          <label htmlFor="inline-image-caption" className={labelClass}>
            Caption <span className="font-normal text-[#8a7a8e]">(optional)</span>
          </label>
          <input
            id="inline-image-caption"
            type="text"
            value={caption}
            maxLength={500}
            onChange={(event) => setCaption(event.target.value)}
            placeholder="Shown below the image"
            className={inputClass}
          />
        </div>

        <fieldset className="mt-[16px] border-0 p-0">
          <legend className={labelClass}>Alignment</legend>
          <div className="flex flex-wrap gap-[8px]">
            {ALIGN_OPTIONS.map((option) => (
              <label
                key={option.value}
                className={`inline-flex min-h-[42px] cursor-pointer items-center gap-[8px] rounded-[10px] border px-[14px] text-[15px] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#591e60] ${
                  align === option.value ? "border-[#591e60] bg-[#f6eef7] text-[#591e60]" : "border-[#e5dbe7] text-[#4D4648]"
                }`}
              >
                <input
                  type="radio"
                  name="inline-image-align"
                  value={option.value}
                  checked={align === option.value}
                  onChange={() => setAlign(option.value)}
                  className="accent-[#591e60]"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        {formError && (
          <p role="alert" className="m-0 mt-[16px] rounded-[10px] bg-[#FFF0F0] px-[12px] py-[10px] text-[14px] text-[#A62828]">
            {formError}
          </p>
        )}

        <div className="mt-[22px] flex flex-wrap justify-end gap-[10px]">
          <button type="button" className={secondaryButton} onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className={primaryButton} disabled={uploading} onClick={handleSave}>
            {uploading ? "Uploading…" : initial ? "Save image" : "Insert image"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
