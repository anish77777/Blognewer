import conf from "../conf/conf";
import { Client, databases,Storage,ID,Query } from "appwrite";

// we have to create class so that we can make object 


export class Service {
    client ; 
    databases ;
    bucket ;
    constructor() {
        this.client = new Client()
            .setProject(conf.appwriteProjectId)
            .setEndpoint(conf.appwriteUrl);
        this.databases = new databases(this.client);
        this.bucket = new Storage(this.client);
    }
    // 1) Create POST
    async createPost({title, slug, content, featuredImage, status, userId}){
        try{
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,conf.appwriteTableId,slug,
                {
                    title,
                    slug,
                    content,
                    featuredImage,
                    status,
                    userId
                }
            )
        }catch(error){
            console.log("Appwrite service :: createPost :: error ", error);
        }
    }
    // 2) Update POST
    async updatePost(slug,{title, content, featuredImage, status}){
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,conf.appwriteTableId,slug,{
                    title,
                    content,
                    featuredImage,
                    status,
                }
            )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error ", error);
        }
    }
    // 3) Delete POST
    async deletePost(slug){
        try {
            return await this.databases.deleteDocument(
                conf.appwriteDatabaseId,conf.appwriteTableId,slug
            )
        } catch (error) {
            console.log("Appwrite service :: deletePost :: error ", error);
        }
    }
    // 4) Get POST
    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,conf.appwriteTableId,slug
            )
        } catch (error) {
            console.log("Appwrite service :: getPost :: error ", error);
        }
    }
    // 5) Get All POSTs
    async getAllPosts(){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,conf.appwriteTableId,
                [
                    Query.equal("status","active"),
                ]
            )
        } catch (error) {
            console.log("Appwrite service :: getAllPosts :: error ", error);
        }
    }

    // file upload service
    async fileUpload(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketId,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("Appwrite service :: fileUpload :: error ", error);
        }
    }
    // file delete service
    async fileDelete(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketId,
                fileId
            )
            return true;
        } catch (error) {
            console.log("Appwrite service :: fileDelete :: error ", error);
            return false;
        }
    }
    // file preview service
    getFilePreview(fileId){
        return this.bucket.getFilePreview(
            conf.appwriteBucketId,
            fileId
        )
    }
}

const service = new Service()
export default service
