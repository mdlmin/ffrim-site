export const assetPath = (path) => `${process.env.PUBLIC_URL || ""}${path}`;
export const imagePath = (file) => assetPath(`/img/${file}`);
