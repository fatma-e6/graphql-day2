import commentModel from "../../models/comment.js";
import postModel from "../../models/post.js";

const commentQuery = {
  getAllComments: () => commentModel.find(),

  getCommentById: (_, { _id }) => commentModel.findOne({ _id }),

  getCommentsByPost: (_, { postId }) => commentModel.findByPost(postId),

  getPostByComment: (_, { commentId }) => {
    const comment = commentModel.findOne({ _id: commentId });
    if (!comment) return null;
    return postModel.findOne({ _id: comment.postId });
  },
};

export default commentQuery;
