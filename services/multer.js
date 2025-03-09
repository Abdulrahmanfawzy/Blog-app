import multer from "multer";

export const multerFun = () => {
  const storage = multer.diskStorage({});  // use memoryStorage instead of diskStorage 
                                           // high performance
  const fileFilter = (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) { // for any extension png, jpg, jpeg , webp , svg
        req.imageError = true;
    }
    cb(null, true);
  };

  const upload = multer({ storage, fileFilter });
  return upload;
};
 