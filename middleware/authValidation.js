import Joi from "joi";

export const signupValidation = (req, res, next) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(20).required().messages({
      "string.min": "min length of username is 3 characters",
      "string.max": "max characters for username is 20 characters",
      "string.empty": "username is required",
    }),
    email: Joi.string().email().required().messages({
      "string.email": "email is not valid",
      "string.empty": "email is required",
    }),
    password: Joi.string()
      .pattern(new RegExp("^(?=.*[A-Z])(?=.*[0-9])(?=.*[\\W_]).{6,}$"))
      .required()
      .messages({
        "string.pattern":
          "password must have at least one lowercase character, uppercase character, special character and min length is 6",
        "string.empty": "password is required",
      }),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return res
      .status(400)
      .json({
        errors: error.details.map((err) => err.message.replaceAll('"', "")),
      });
  }

  next();
};

export const loginValidation = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "email is not valid",
      "string.empty": "email is required",
    }),
    password: Joi.string()
      .pattern(
        new RegExp(
          "^(?=.*[\\W_])(?=.*[A-Z])(?=.*[0-9]).{6,}$"
        )
      )
      .required()
      .messages({
        "string.pattern":
          "password must have at least one lowercase character, uppercase character, special character and min length is 6",
        "string.empty": "password is required",
      }),
  });

  const { error } = schema.validate(req.body, { abortEarly: false });

  if (error) {
    return res
      .status(400)
      .json({
        errors: error.details.map((err) => err.message.replaceAll('"', "")),
      });
  }

  next();
};


export const updatePassValidation = (req,res,next)=>{
    
  const schema = Joi.object({
      currentPass: Joi.string().pattern(new RegExp("^(?=.*[\\W_])(?=.*[A-Z])(?=.*[0-9]).{6,}$")).required().messages({
          "string.pattern": "password must have at least one lowercase character, uppercase character, special character and min length is 6",
          "string.empty": "Current Password is required"
      }),
      newPass: Joi.string().pattern(new RegExp("^(?=.*[\\W_])(?=.*[A-Z])(?=.*[0-9]).{6,}$")).required().messages({
        "string.pattern": "password must have at least one lowercase character, uppercase character, special character and min length is 6",
        "string.empty": "Current Password is required"
      })
  });

  const {error} = schema.validate(req.body , {abortEarly: false});

  if (error) {
    return res
      .status(400)
      .json({
        errors: error.details.map((err) => err.message.replaceAll('"', "")),
      });
  }

  next();

}