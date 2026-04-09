import { users } from "../data.js";

const userModel = {
  find: () => users,

  findOne: ({ _id, email } = {}) => {
    if (_id) return users.find((u) => u._id === _id) || null;
    if (email) return users.find((u) => u.email === email) || null;
    return null;
  },

  create: (data) => {
    const newUser = {
      _id: String(Date.now()),
      name: data.name || null,
      email: data.email,
      password: data.password,
    };
    users.push(newUser);
    return newUser;
  },

  findOneAndUpdate: (_id, updates) => {
    const index = users.findIndex((u) => u._id === _id);
    if (index === -1) return null;
    users[index] = { ...users[index], ...updates };
    return users[index];
  },

  findOneAndDelete: (_id) => {
    const index = users.findIndex((u) => u._id === _id);
    if (index === -1) return null;
    users.splice(index, 1);
    return true;
  },
};

export default userModel;
