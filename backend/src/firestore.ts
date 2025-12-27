import { Firestore } from "@google-cloud/firestore";

const db = new Firestore();
// Locally this uses your gcloud auth (Application Default Credentials)
// On Cloud Run, it uses the service account attached to the service.

// OR, specify project ID explicitly:

// const db = new Firestore({
//   projectId: process.env.GOOGLE_CLOUD_PROJECT || process.env.GCLOUD_PROJECT,
// });

export default db;
