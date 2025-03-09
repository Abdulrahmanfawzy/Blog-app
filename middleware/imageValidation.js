export const imageValidation = (req, res, next) => {
  if(req.imageError){
    return res.status(400).json({"message" : "file must be an image with png , jpg , jpeg and webp"});
  }
  next()
};
