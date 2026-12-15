import { createHash } from "node:crypto";

export function getCloudinaryCloudName(): string {
  return (
    process.env.CLOUDINARY_CLOUD_NAME?.trim() ||
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() ||
    "dlctskgzf"
  );
}

function sha1(value: string): string {
  return createHash("sha1").update(value).digest("hex");
}

/** Sign Cloudinary upload params (excludes file + api_key + resource_type). */
export function signCloudinaryParams(
  params: Record<string, string | number>,
  apiSecret: string,
): string {
  const toSign = Object.keys(params)
    .filter((key) => {
      const value = params[key];
      return value !== undefined && value !== null && String(value) !== "";
    })
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return sha1(`${toSign}${apiSecret}`);
}

export type CloudinaryUploadResult = {
  secure_url: string;
  public_id: string;
  width?: number;
  height?: number;
};

export async function uploadImageToCloudinary(
  file: File,
  folder = "rankorbit/blogs",
): Promise<CloudinaryUploadResult> {
  const cloudName = getCloudinaryCloudName();
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim();
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim();
  const unsignedPreset = process.env.CLOUDINARY_UPLOAD_PRESET?.trim()
    || process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET?.trim();

  const endpoint = `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`;
  const body = new FormData();
  body.append("file", file);
  body.append("folder", folder);

  if (apiKey && apiSecret) {
    const timestamp = Math.floor(Date.now() / 1000);
    const params = { folder, timestamp };
    const signature = signCloudinaryParams(params, apiSecret);
    body.append("api_key", apiKey);
    body.append("timestamp", String(timestamp));
    body.append("signature", signature);
  } else if (unsignedPreset) {
    body.append("upload_preset", unsignedPreset);
  } else {
    throw new Error(
      "Cloudinary is not configured. Add CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET to .env.local.",
    );
  }

  const response = await fetch(endpoint, { method: "POST", body });
  const data = (await response.json()) as {
    secure_url?: string;
    public_id?: string;
    width?: number;
    height?: number;
    error?: { message?: string };
  };

  if (!response.ok || !data.secure_url || !data.public_id) {
    throw new Error(
      data.error?.message || "Cloudinary upload failed. Check your API credentials.",
    );
  }

  return {
    secure_url: data.secure_url,
    public_id: data.public_id,
    width: data.width,
    height: data.height,
  };
}
