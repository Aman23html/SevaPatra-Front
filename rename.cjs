const fs = require("fs");

fs.readdirSync("./src/assets/Living").forEach((file) => {
  const newName = file.replace(".jpg.webp", ".webp");

  if (file !== newName) {
    fs.renameSync(
      `./src/assets/Living/${file}`,
      `./src/assets/Living/${newName}`
    );
  }
});