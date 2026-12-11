import ImageKit from "imagekit";

export const uploadImage = async ({ buffer, filename, folder = "velmora" }) => {
  const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
  const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
  const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

  if (!publicKey || !privateKey || !urlEndpoint) {
    throw new Error(
      "ImageKit configuration is incomplete. Set IMAGEKIT_PUBLIC_KEY, IMAGEKIT_PRIVATE_KEY, and IMAGEKIT_URL_ENDPOINT.",
    );
  }

  const imagekit = new ImageKit({ publicKey, privateKey, urlEndpoint });

  const uploadResponse = await imagekit.upload({
    file: buffer.toString("base64"),
    fileName: filename,
    folder: folder,
  });
  return uploadResponse;
};
