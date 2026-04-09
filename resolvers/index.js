import userModel from "../models/user.js";
import postModel from "../models/post.js";
import commentModel from "../models/comment.js";
import userQuery from "./user/Query.js";
import userMutation from "./user/Mutation.js";
import postQuery from "./post/Query.js";
import postMutation from "./post/Mutation.js";
import commentQuery from "./comment/Query.js";
import commentMutation from "./comment/Mutation.js";

const resolvers = {
  Query: {
    ...userQuery,
    ...postQuery,
    ...commentQuery,
  },
  Mutation: {
    ...userMutation,
    ...postMutation,
    ...commentMutation,
  },
  User: {
    posts: (parent) => postModel.findByUser(parent._id),
  },
  Post: {
    user: (parent) => userModel.findOne({ _id: parent.userId }),
    comments: (parent) => commentModel.findByPost(parent._id),
  },
  Comment: {
    user: (parent) => userModel.findOne({ _id: parent.userId }),
    post: (parent) => postModel.findOne({ _id: parent.postId }),
  },
};

export default resolvers;
