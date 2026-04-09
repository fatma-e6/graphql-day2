import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import typeDefs from "./schema.js";
import resolvers from "./resolvers/index.js";
import { connectToDatabase } from "./db.connection.js";
import { checkAuth } from "./auth.js";

await connectToDatabase();

const server = new ApolloServer({
  typeDefs,
  resolvers,
  formatError: (err) => err.message,
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 },
  context: async ({ req, res }) => {
    const user = await checkAuth(req); 
    return { req, res, user };
  },
});

console.log(`🚀 Server ready at: ${url}`);