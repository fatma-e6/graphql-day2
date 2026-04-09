const typeDefs = `#graphql

  type Query {
    getAllUsers: [User]!
    getUserById(_id: ID): User

    getAllPosts: [Post]!
    getPostById(_id: ID): Post

    getAllComments: [Comment]!
    getCommentById(_id: ID): Comment

    getPostsByUser(userId: ID!): [Post]!
    getUserByPost(postId: ID!): User
    getCommentsByPost(postId: ID!): [Comment]!
    getPostByComment(commentId: ID!): Post
  }

  type User {
    _id: ID
    name: String
    email: String
    password: String
    posts: [Post]
  }

  type Post {
    _id: ID
    title: String
    content: String
    userId: ID
    user: User
    comments: [Comment]
  }

  type Comment {
    _id: ID
    body: String
    postId: ID
    userId: ID
    user: User
    post: Post
  }

  type AuthPayload {
    token: String
    user: User
  }

  type Mutation {
    addUser(user: UserInput): User
    updateUser(id: ID!, user: UserInput): User
    deleteUser(id: ID!): String
    register(user: UserInput): User
    login(user: UserInput): AuthPayload

    addPost(post: PostInput): Post
    updatePost(id: ID!, post: PostInput): Post
    deletePost(id: ID!): String

    addComment(comment: CommentInput): Comment
    updateComment(id: ID!, comment: CommentInput): Comment
    deleteComment(id: ID!): String
  }

  input UserInput {
    name: String
    email: String!
    password: String!
  }

  input PostInput {
    title: String
    content: String
  }

  input CommentInput {
    body: String
    postId: ID
  }
`;

export default typeDefs;
