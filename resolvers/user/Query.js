import userModel from "../../models/user.js";

const userQuery = {
  getAllUsers: () => userModel.find(),

  getUserById: (_, { _id }) => userModel.findOne({ _id }),
};

export default userQuery;
