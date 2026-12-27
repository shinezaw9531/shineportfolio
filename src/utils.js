const images = import.meta.glob("../assets/{projects,skills,history}/*.{png,jpg}", {
  eager: true,
  import: "default",
});

export const getImageUrl = (path) => {
  return images[`../assets/${path}`];
};
