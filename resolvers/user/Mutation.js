import userModel from "../../models/user.js";
import { GraphQLError } from "graphql";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userMutation = {
  addUser: async (_, args) => {
    return await userModel.create(args.user);
  },

  register: async (_, args) => {
    const existing = await userModel.findOne({ email: args.user.email });
    if (existing) {
      throw new GraphQLError("Email already exists", {
        extensions: { http: { status: 400 } },
      });
    }
    const hashed = await bcrypt.hash(args.user.password, 10);
    return await userModel.create({ ...args.user, password: hashed });
  },

  login: async (_, { user }, { res }) => {
    const { email, password } = user;

    if (!email || !password) {
      throw new GraphQLError("Plz provide Email and Password", {
        extensions: { http: { status: 400 } },
      });
    }

    const foundUser = await userModel.findOne({ email });
    if (!foundUser) {
      throw new GraphQLError("Invalid Email or Password", {
        extensions: { http: { status: 401 } },
      });
    }

    const isValid = await bcrypt.compare(password, foundUser.password);
    if (!isValid) {
      throw new GraphQLError("Invalid Email or Password", {
        extensions: { http: { status: 401 } },
      });
    }

    const token = jwt.sign(
          { id: foundUser._id, name: foundUser.name },
          "secret_key"
        );

    res.setHeader("Set-Cookie", `token=${token}; HttpOnly; Path=/; Secure`);
    return { token, user: foundUser };
  },

  updateUser: async (_, { id, user }, context) => {
    if (!context.user?.id) {
      throw new GraphQLError("You don't have access - Please login first", {
        extensions: { code: 'UNAUTHORIZED', http: { status: 401 } },
      });
    }
    return await userModel.findByIdAndUpdate(id, user, { new: true });
  },

  deleteUser: async (_, { id }, context) => {
    if (!context.user?.id) {
      throw new GraphQLError("You don't have access - Please login first", {
        extensions: { code: 'UNAUTHORIZED', http: { status: 401 } },
      });
    }
    await userModel.findByIdAndDelete(id);
    return "Deleted Successfully";
  },
};

export default userMutation;