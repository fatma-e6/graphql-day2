export const users = [
  { _id: "1", name: "Ahmed Ali", email: "ahmed@example.com", password: "hashed_1234" },
  { _id: "2", name: "Sara Mohamed", email: "sara@example.com", password: "hashed_1234" },
];

export const posts = [
  { _id: "1", title: "GraphQL is awesome", content: "GraphQL makes APIs much easier.", userId: "1" },
  { _id: "2", title: "Node.js tips", content: "Some useful tips for Node.js developers.", userId: "1" },
  { _id: "3", title: "Learning MongoDB", content: "A guide to MongoDB aggregation pipelines.", userId: "2" },
];

export const comments = [
  { _id: "1", body: "Great post!", postId: "1", userId: "2" },
  { _id: "2", body: "Very helpful, thanks!", postId: "1", userId: "1" },
  { _id: "3", body: "Nice explanation!", postId: "2", userId: "2" },
];
