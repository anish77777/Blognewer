// authservide.js
import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

// this way or
// const client = new Client()
//     .setProject('<PROJECT_ID>') // Your project ID
//     .setEndpoint('https://<REGION>.cloud.appwrite.io/v1');

// const account = new Account(client);

// try {
//     const user = await account.create({
//         userId: '[USER_ID]',
//         email: 'email@example.com',
//         password: '<Password>'
//     });
//     console.log(user)
// } catch (e){
//     console.error(e)
// }

// better code practices 
// here only make account when we call object or instance in that case constructor call 
export class AuthService {
    client ;
    account;
    constructor() {
        this.client = new Client()
            .setProject(conf.appwriteProjectId)
            .setEndpoint(conf.appwriteUrl);
        this.account = new Account(this.client);
    }

    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(
                ID.unique(),
                email,
                password,
                name
            );
            if(userAccount){
                return this.login({email, password})
            }
            return userAccount;
        } catch (error) {
            throw error;
        }
    }

    async login({email, password}){
        try {
            const userAccount = await this.account.createEmailPasswordSession(
                email,
                password
            );
            return userAccount;
        } catch (error) {
            throw error;
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get()
        } catch (error) {
            console.log("Appwrite service :: getCurrentUser :: error ", error);
        }
        return null;
    }
//   delete session
    async logout(){
        try {
            await this.account.deleteSessions()
        } catch (error) {
            console.log("Appwrite service :: logout :: error ", error);
        }
    }
}
// instance or obj
const authService = new AuthService()
export default authService
