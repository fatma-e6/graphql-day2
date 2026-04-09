import postModel from "../../models/post.js";
import userModel from "../../models/user.js";

const postQuery = {
  getAllPosts: () => postModel.find(),

  getPostById: (_, { _id }) => postModel.findOne({ _id }),

  getPostsByUser: (_, { userId }) => postModel.findByUser(userId),

  getUserByPost: (_, { postId }) => {
    const post = postModel.findOne({ _id: postId });
    if (!post) return null;
    return userModel.findOne({ _id: post.userId });
  },
};

export default postQuery;
