import { ApolloServer } from '@apollo/server';
import express from 'express';
import cors from 'cors';
import { expressMiddleware } from "@apollo/server/express4";
import { todos, users } from './controllers.js';

const PORT = 3000;
const app = express();

// const server = new ApolloServer({
//   typeDefs: `
//     type Todo {
//       id: ID!
//       title: String
//       userId: ID!
//       user: [User]
//     }

//     type Address {
//       street: String
//       city: String
//     }

//     type User {
//       id: ID!
//       name: String
//       username: String
//       email: String
//       address: Address
//       todos: [Todo]
//     }

//     type Query {
//       getTodos: [Todo]
//       getUsers: [User]
//       getUserById(id: ID!): User
//     }
//   `,

//   resolvers: {
//     Query: {
//       getTodos: async () => todos(),

//       getUsers: async () => users(),

//       getUserById: async (_, args) => {
//         const data = await users();
//         return data.find(user => user.id == args.id);
//       }
//     },

//     Todo:{
//       user: async(todo)=>{
//         const allusers = await users();
//         return  allusers.filter((u)=>(
//           todo.userId == u.id
//          ))
//       }
//     },

//     User: {
//       todos: async (parent) => {
//         const data = await todos();
//         return data.filter(todo => todo.userId == parent.id);
//       }
//     }
//   }
// });
const server = new ApolloServer({
      typeDefs:`
          type Todo{
          
          }
          type Address{
          
          }
          type User{
          
          }

          Query{
            fetchUser: [User],
            fetchTodos: [Todo]
          }
      `
      ,
      resolvers:{
          Query:{
            
          },
          User:{
            todo: async()=>{

            }
          }
      }
})


app.use(cors());
app.use(express.json());

await server.start();
app.use("/graphql", expressMiddleware(server));

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}/graphql`);
});




// async function startserver (){
//     const app = express();
//     const apollo = new ApolloServer({
//         typeDefs: `
//             type Todo {
//                 id: ID!
//                 userId: ID!
//                 title: String
//                 completed: Boolean
//             }

//             type Address {
//                 street: String
//                 suite: String
//                 city: String
//                 zipcode: String
//             }

//             type User {
//                 name: String
//                 username: String
//                 email: String
//                 id: ID!
//                 address: Address
//                 title: [Todo]
//             }

//             type Query {
//                 getTodos : [Todo]
//                 getUsers : [User]
//                 getUserById(id: ID!) : User
//             }
//         `,
//         resolvers:{
//             Query:{
//                 getTodos: ()=>todos(),
//                 getUsers: ()=>users(),
//                 getUserById: (id)=> async(_, arg)=>{
//                     const users = await users();
//                     users.filter((user)=>{
//                         return user.userId == arg.id
//                     })
//                 }
//             },
//             User:{
//                 title: async(parent)=>{
//                     const alltodos = await todos();
//                     return alltodos.filter(
//                         (u)=>u.userId == parent.id
//                     )
//                 }
//             }
//         }
//     })
    
//     app.use(cors());
//     await apollo.start();
//     app.use(express.json());
//     app.use("/graphql" , expressMiddleware(apollo));
//     app.listen(3000,()=>{
        
//         console.log("listening to 8000");
//     })
// }
// await startserver();