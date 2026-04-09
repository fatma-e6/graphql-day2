import { comments } from "../data.js";

const commentModel = {
  find: () => comments,

  findOne: ({ _id } = {}) => {
    if (_id) return comments.find((c) => c._id === _id) || null;
    return null;
  },

  findByPost: (postId) => comments.filter((c) => c.postId === postId),

  create: (data) => {
    const newComment = {
      _id: String(Date.now()),
      body: data.body || null,
      postId: data.postId,
      userId: data.userId,
    };
    comments.push(newComment);
    return newComment;
  },

  findOneAndUpdate: (_id, updates) => {
    const index = comments.findIndex((c) => c._id === _id);
    if (index === -1) return null;
    comments[index] = { ...comments[index], ...updates };
    return comments[index];
  },

  findOneAndDelete: (_id) => {
    const index = comments.findIndex((c) => c._id === _id);
    if (index === -1) return null;
    comments.splice(index, 1);
    return true;
  },
};

export default commentModel;
