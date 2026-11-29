# Enable account login and cloud progress

The site runs without Firebase and saves progress in the current browser. Cloud synchronization requires a Firebase project that you control.

1. Create a project at https://console.firebase.google.com/
2. Add a Web App and copy its Firebase configuration.
3. Open `js/firebase-config.js` and replace each `YOUR_...` value with the matching value from Firebase.
4. In **Authentication → Sign-in method**, enable **Email/Password**.
5. In **Firestore Database**, create a database.
6. Open the Firestore Rules tab and publish the contents of `firestore.rules`.
7. In Firebase Authentication → Settings → Authorized domains, add your GitHub Pages domain (for example `YOURNAME.github.io`).
8. Commit and push the updated files to GitHub.

## Data model

Each authenticated user stores progress at:

`users/{uid}/private/progress`

The rules permit only that authenticated user to read or write their own document. Do not weaken the rules to public read/write.

## Important notes

- Firebase web configuration is not a server secret, but Firestore Security Rules are essential.
- Set Firebase usage alerts and review quotas.
- This starter app syncs one progress document. It is suitable for a personal study profile, not a high-scale multi-user classroom leaderboard.
- If you change the progress schema in future, version and migrate it deliberately.
- Local progress is saved in browser localStorage. Clearing browser storage can remove unsynced progress.
- The first sign-in on a new device downloads the cloud progress document. Current implementation favors the more recently active history snapshot; it is not a conflict-free merge engine.
