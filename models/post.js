import { posts } from "../data.js";

const postModel = {
  find: () => posts,

  findOne: ({ _id } = {}) => {
    if (_id) return posts.find((p) => p._id === _id) || null;
    return null;
  },

  findByUser: (userId) => posts.filter((p) => p.userId === userId),

  create: (data) => {
    const newPost = {
      _id: String(Date.now()),
      title: data.title || null,
      content: data.content || null,
      userId: data.userId,
    };
    posts.push(newPost);
    return newPost;
  },

  findOneAndUpdate: (_id, updates) => {
    const index = posts.findIndex((p) => p._id === _id);
    if (index === -1) return null;
    posts[index] = { ...posts[index], ...updates };
    return posts[index];
  },

  findOneAndDelete: (_id) => {
    const index = posts.findIndex((p) => p._id === _id);
    if (index === -1) return null;
    posts.splice(index, 1);
    return true;
  },
};

export default postModel;
