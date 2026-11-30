import admin from "firebase-admin";

function initializeFirebaseAdmin() {
  if (admin.apps.length) return admin;

  const serviceAccountText = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!serviceAccountText) {
    throw new Error("FIREBASE_SERVICE_ACCOUNT is missing in server/.env");
  }

  let serviceAccount;
  try {
    serviceAccount = JSON.parse(serviceAccountText);
  } catch {
    throw new Error("FIREBASE_SERVICE_ACCOUNT must be valid JSON on one line.");
  }

  admin.initializeApp({
    credential: admin.credential.cert({
      ...serviceAccount,
      private_key: serviceAccount.private_key?.replace(/\\\\n/g, "\n")
    })
  });

  return admin;
}

export default initializeFirebaseAdmin;
