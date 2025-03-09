import userModel from "../../DB/models/user.model.js";

export const addFollowerController = async (req, res) => {
  try {
    const { id } = req.params; // id of
    const { userId } = req; // my id
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(400).json({ status: "Invalid user id" });
    }

    const addFollower = await userModel
      .findByIdAndUpdate(
        userId,
        {
          $addToSet: { followers: id },
        },
        { new: true }
      )
      .select("followers");
    res.status(200).json({ status: "success", data: addFollower });
  } catch (err) {
    res.status(400).json({ status: "failed", err });
  }
};

export const deleteFollowerController = async (req, res) => {
  try {
    const { id } = req.params; // id of
    const { userId } = req; // my id
    const user = await userModel.findById(id);
    if (!user) {
      return res.status(400).json({ status: "Invalid user id" });
    }

    const deleteFollower = await userModel
      .findByIdAndUpdate(
        userId,
        {
          $pull: { followers: id },
        },
        { new: true }
      )
      .select("followers");
    res.status(200).json({ status: "success", deleteFollower });
  } catch (err) {
    res.status(400).json({ status: "failed", err });
  }
};

export const userProfileController = async (req, res) => {
  try {
    const { userId } = req;
    const { bio , facebook, youtube, twitter, insta, linkedin, github } = req.body;
    const addData = await userModel.create({ bio , socialLinks:{
      facebook, youtube, twitter, insta, linkedin, github 
    }});
    if(!addData){
      return res.status(400).json({status: "Failed" , error: "user profile data no added in you db"});
    }
    res.status(200).json({status: "success" , data: addData});
  } catch (err) {
    res.status(400).json({ status: "Failed", error: err });
  }
};



// Notification i need to add to this project 
// when add like on a post 
// when comment on a post
// all notifications based on Socket.io
// it's a good practise on socket.io
// after this step
// good practise on Redux toolkit for state management
// paginition for the first page and others