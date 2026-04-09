import { GraphQLError } from "graphql";
import postModel from "../../models/post.js";

const postMutation = {
  addPost: async (_, { post }, context) => {
    if (!context.user?.id) {
      throw new GraphQLError("You don't have access - Please login first", {
        extensions: { code: 'UNAUTHORIZED', http: { status: 401 } },
      });
    }

    post.userId = context.user.id;
    return await postModel.create(post);
  },

  updatePost: async (_, { id, post }, context) => {
    if (!context.user?.id) {
      throw new GraphQLError("You don't have access - Please login first", {
        extensions: { code: 'UNAUTHORIZED', http: { status: 401 } },
      });
    }
    return await postModel.findOneAndUpdate({ _id: id }, post, { new: true });
  },

  deletePost: async (_, { id }, context) => {
    if (!context.user?.id) {
      throw new GraphQLError("You don't have access - Please login first", {
        extensions: { code: 'UNAUTHORIZED', http: { status: 401 } },
      });
    }
    await postModel.findOneAndDelete({ _id: id });
    return "Deleted Successfully";
  },
};

export default postMutation;