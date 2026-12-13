# Switching on sync (Firebase, free)

About 5 minutes, done once.

1. Go to https://console.firebase.google.com and sign in with your Google account.
2. **Create a project.** Name it something like `genki-study`. You can turn Google Analytics off. Wait for it to finish.
3. In the left menu open **Build → Firestore Database → Create database**.
   - Choose **Standard edition** if asked.
   - Location: pick one near you (for example `australia-southeast1`).
   - Start in **production mode**.
4. Open the **Rules** tab of Firestore, replace everything with the rules below, and press **Publish**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /families/{code} {
      allow get: if code.size() >= 20;
      allow create, update: if code.size() >= 20
        && request.resource.data.keys().hasOnly(['data'])
        && request.resource.data.data is string
        && request.resource.data.data.size() < 900000;
      allow list, delete: if false;
    }
  }
}
```

5. Click the **gear icon → Project settings**. Under **Your apps**, click the **web** icon (`</>`), give it any nickname, and register it (skip hosting).
6. Firebase shows a `firebaseConfig` block. Copy the **`apiKey`** and **`projectId`** values and send them to Claude.

These two values are not secret: they only identify your project, and the rules above control what anyone can do with it. Only people with your family code can read or change your family's progress.
