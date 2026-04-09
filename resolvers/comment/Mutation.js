import { GraphQLError } from "graphql";
import commentModel from "../../models/comment.js";

const commentMutation = {
  addComment: async (_, { comment }, context) => {
    if (!context.user?.id) {
      throw new GraphQLError("You don't have access - Please login first", {
        extensions: { code: 'UNAUTHORIZED', http: { status: 401 } },
      });
    }
    comment.userId = context.user.id;
    return await commentModel.create(comment);
  },

  updateComment: async (_, { id, comment }, context) => {
    if (!context.user?.id) {
      throw new GraphQLError("You don't have access - Please login first", {
        extensions: { code: 'UNAUTHORIZED', http: { status: 401 } },
      });
    }
    return await commentModel.findByIdAndUpdate(id, comment, { new: true });
  },

  deleteComment: async (_, { id }, context) => {
    if (!context.user?.id) {
      throw new GraphQLError("You don't have access - Please login first", {
        extensions: { code: 'UNAUTHORIZED', http: { status: 401 } },
      });
    }
    await commentModel.findByIdAndDelete(id);
    return "Deleted Successfully";
  },
};

export default commentMutation;