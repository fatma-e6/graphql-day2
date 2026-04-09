import { users, posts, comments } from "./data.js";

const connectToDatabase = async () => {
  console.log("In-memory database ready");
  console.log(`Users: ${users.length}, Posts: ${posts.length}, Comments: ${comments.length}`);
};

export { connectToDatabase };
