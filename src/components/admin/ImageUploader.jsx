import { useRef, useState } from "react";
import { Upload, Loader2, X, Image as ImageIcon } from "lucide-react";
import { uploadImageFile } from "../../api/client";
import { useToast } from "../../context/ToastContext";

export default function ImageUploader({
  label = "Image",
  value = "",
  onChange,
  placeholder = "Paste image URL or upload a file",
}) {
  const inputRef = useRef(null);
  const toast = useToast();
  const [uploading, setUploading] = useState(false);

  const handleFile = async (file) => {
    if (!file) return;
    setUploading(true);
    try {
      const result = await uploadImageFile(file);
      onChange(result.url, result.publicId || "");
      toast.success(
        result.storage === "cloudinary"
          ? "Image uploaded to Cloudinary!"
          : "Image uploaded (inline mode). Configure Cloudinary for CDN hosting."
      );
    } catch (err) {
      toast.error(err.friendlyMessage || "Image upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-mono-tech uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row gap-3 items-start">
        <div className="w-24 h-20 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 shrink-0 flex items-center justify-center relative">
          {value ? (
            <>
              <img src={value} alt="Preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => onChange("", "")}
                className="absolute top-1 right-1 p-0.5 rounded-full bg-slate-950/80 text-white hover:bg-rose-500 transition"
                title="Clear image"
              >
                <X className="w-3 h-3" />
              </button>
            </>
          ) : (
            <ImageIcon className="w-6 h-6 text-slate-400" />
          )}
        </div>

        <div className="flex-1 w-full space-y-2">
          <input
            type="text"
            value={value?.startsWith("data:") ? "[Uploaded inline image]" : value}
            onChange={(e) => onChange(e.target.value, "")}
            placeholder={placeholder}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
          />

          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-300 border border-sky-500/30 text-xs font-semibold hover:bg-sky-500/25 transition disabled:opacity-60"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-3.5 h-3.5" />
                  Upload Image
                </>
              )}
            </button>
            <span className="text-[11px] text-slate-500">PNG, JPG, WebP, GIF (max 4 MB)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
