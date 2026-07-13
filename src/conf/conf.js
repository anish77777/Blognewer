// folder can be also env importing here

const conf = {
    appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteTableId: String(import.meta.env.VITE_APPWRITE_TABLE_ID),
    appwriteBucketId: String(import.meta.env.VITE_APPWRITE_BUCKET_ID),
    appwriteStorageId: String(import.meta.env.VITE_APPWRITE_STORAGE_ID),
    tinymceApiKey: String(import.meta.env.VITE_TINYMCE_API_KEY || ""),
}
export default conf