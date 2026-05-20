import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import sharp from "sharp";

dotenv.config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const BASE_FOLDER = "spf-production";
const LOCAL_ASSETS = path.resolve("./src/assets");
const MAX_SIZE = 10 * 1024 * 1024; // 10MB

const isImageFile = (filePath) =>
  /\.(jpg|jpeg|png|webp)$/i.test(filePath);

const getPublicId = (filePath) => {
  const relativePath = path.relative(LOCAL_ASSETS, filePath);
  return `${BASE_FOLDER}/${relativePath
    .replace(/\\/g, "/")
    .replace(/\.[^/.]+$/, "")}`;
};

const compressIfNeeded = async (filePath) => {
  const stats = fs.statSync(filePath);

  if (stats.size <= MAX_SIZE) {
    return filePath; // no compression needed
  }

  console.log(`⚠ Compressing large file: ${filePath}`);

  const tempPath = filePath + "-compressed.jpg";

  await sharp(filePath)
    .resize({ width: 2000 }) // limit width
    .jpeg({ quality: 80 })   // compress
    .toFile(tempPath);

  return tempPath;
};

const uploadFolder = async (folderPath) => {
  const items = fs.readdirSync(folderPath);

  for (const item of items) {
    const fullPath = path.join(folderPath, item);
    const stats = fs.lstatSync(fullPath);

    if (stats.isDirectory()) {
      await uploadFolder(fullPath);
    } else if (stats.isFile() && isImageFile(fullPath)) {
      const publicId = getPublicId(fullPath);

      try {
        const fileToUpload = await compressIfNeeded(fullPath);

        const result = await cloudinary.uploader.upload(fileToUpload, {
          public_id: publicId,
          overwrite: true,
          unique_filename: false,
          resource_type: "image",
          invalidate: true,
          quality: "auto",
          fetch_format: "auto",
        });

        console.log(`✅ Uploaded: ${result.public_id}`);

        // delete temp file if created
        if (fileToUpload !== fullPath) {
          fs.unlinkSync(fileToUpload);
        }

      } catch (err) {
        console.error(`❌ Failed: ${publicId}`);
        console.error("Reason:", err.message);
      }
    }
  }
};

(async () => {
  console.log("🚀 Starting upload...\n");
  await uploadFolder(LOCAL_ASSETS);
  console.log("\n🎉 Upload complete!");
})();