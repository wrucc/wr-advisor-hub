[README.md](https://github.com/user-attachments/files/36246675/README.md)
# Western Region Advisor Hub

A home base for Western Region undergraduate chapter advisors of Sigma Gamma Rho Sorority, Inc.: the Advisor's Manual and documents, chapter oversight, Area Advisors and escalation, and SOP submissions.

This folder is the complete website. It runs for free on GitHub Pages and connects to Supabase (accounts) and Google Apps Script (forms, uploads and Google Docs). It works before anything is connected: forms save drafts, and accounts show a "not connected yet" note.

## What is in this folder

| Path | What it is |
| --- | --- |
| `src/content/site.js` | **All of the hub's words, sections, links and forms.** This is the file you edit. |
| `apps-script/Code.gs` | The Google Apps Script that receives forms (step 5) |
| `supabase/setup.sql` | The database setup for accounts and site text (step 4) |
| `.github/workflows/deploy.yml` | Publishes the site every time you save a change to GitHub |
| `src/` everything else | The app itself; you should not need to change it |

## Edit the content

Open `src/content/site.js` in any text editor (on GitHub you can click the file, then the pencil icon).

- The `LINKS` list at the top holds every Drive, Sheets and sign-up link. Paste each address between the quotes. An empty link shows "link coming soon".
- Each section has `items`. An item is a `guide`, `link`, `form` or `calendar`.
- `gated: true` asks for the access code first.

> **This file is public.** Anyone can read a GitHub Pages site's code, so the access code hides pages only from casual visitors. Never put ritual, membership intake details, member personal information or confidential documents in this file. Put them in Google Drive, share them only with the right people, and link to them here.

## Set it up

You need a regional Google account and a GitHub account that the region owns, so the hub stays with the office when officers change. Allow about an afternoon.

### 1. See it on your computer (optional)

Install [Node.js](https://nodejs.org) (LTS). In a terminal, inside this folder:

```bash
npm install
npm run dev
```

Open the address it prints, usually http://localhost:5173.

### 2. Put it on GitHub

1. On GitHub, create a **public** repository named `wr-advisor-hub`.
2. Upload this folder to it. The easiest way is [GitHub Desktop](https://desktop.github.com): **File > Add local repository**, choose this folder, publish it to `wr-advisor-hub`. Or, in a terminal:

   ```bash
   git init
   git add .
   git commit -m "First version of the hub"
   git branch -M main
   git remote add origin https://github.com/USERNAME/wr-advisor-hub.git
   git push -u origin main
   ```

   Do not upload `node_modules` or `.env`; the included `.gitignore` leaves them out.
3. In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. When "Publish the hub" shows a green check, the hub is live at `https://USERNAME.github.io/wr-advisor-hub/`.

### 3. Create the Supabase project (accounts and site text)

1. At [supabase.com](https://supabase.com), create a project. Save the database password somewhere safe.
2. Open **SQL Editor**, paste all of `supabase/setup.sql`, and click **Run**.
3. Open **Authentication > URL Configuration**:
   - **Site URL**: `https://USERNAME.github.io/wr-advisor-hub/`
   - **Redirect URLs**: add `https://USERNAME.github.io/wr-advisor-hub/my-hub` and `http://localhost:5173/**`
4. Open **Authentication > Emails > SMTP Settings** and connect the regional email account. The built-in sender only allows a few emails an hour.
5. Open **Project Settings > API Keys** and copy the **Project URL** and the **publishable (anon) key**. Never use the secret or service role key in the hub.
6. To let someone edit site text, copy their user id from **Authentication > Users** and add it as a row in the `admins` table (**Table Editor**).

Supabase's free plan allows two active projects per account. If the region already uses one for another hub, the Undergraduate and Advisor hubs can share one project: use the same URL and key for both.

### 4. Tell GitHub the connection details

In the repository, open **Settings > Secrets and variables > Actions > Variables** and add:

| Name | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Project URL from step 3 |
| `VITE_SUPABASE_ANON_KEY` | Publishable (anon) key from step 3 |
| `VITE_APPS_SCRIPT_URL` | Web app URL from step 5 (add it after step 5) |

To test on your computer, copy `.env.example` to `.env` and fill in the same three values.

### 5. Create the Google Apps Script (forms, uploads, Google Docs)

Signed in as the regional Google account:

1. In Google Drive, create a folder **Advisor Hub Uploads** and a folder **Advisor Hub Docs**. Each folder's ID is the long code after `/folders/` in its address.
2. Create a Google Sheet **Advisor Hub Submissions Log**. In row 1 type: Timestamp, Form, Name, Chapter, Email, All fields, Files folder, File count. Its ID is the code between `/d/` and `/edit`.
3. In that Sheet choose **Extensions > Apps Script**. Delete what is there and paste all of `apps-script/Code.gs`.
4. Click **Project Settings** (gear) > **Script Properties** and add:
   - `ACCESS_CODE`: the access code
   - `UPLOADS_FOLDER_ID`, `DOCS_FOLDER_ID`, `LOG_SHEET_ID`: the IDs from 1 and 2
   - `NOTIFY_EMAIL`: who should get an email for each submission
   - Optional: `SUPABASE_URL` and `SUPABASE_ANON_KEY`, then run `installWeeklyPing` once from the editor so Supabase is not paused during quiet months
5. Next to **Services**, click **+**, choose **Drive API**, and click **Add**.
6. Click **Deploy > New deployment**, choose **Web app**, set **Execute as: Me** and **Who has access: Anyone**, and click **Deploy**. Approve the permissions.
7. Copy the **Web app URL** (it ends in `/exec`) into the `VITE_APPS_SCRIPT_URL` variable from step 4.
8. After any later change to the script, use **Deploy > Manage deployments > Edit > Version: New version**. This keeps the same URL. A brand-new deployment gets a new URL and the hub stops sending.

Access-code forms in this hub: Monthly advisor report, Report a concern, the three SOP requests, and the Chapter visit notes builder.

### 6. Publish with everything connected

Open **Actions > Publish the hub > Run workflow**. When it finishes, the preview banner disappears from the site.

## Before you announce it

- [ ] Create an account, confirm the email, sign in, save a profile, reset the password
- [ ] Unlock a gated section with the right code, and try a wrong one
- [ ] Send each form, with and without files: check the Drive folder, the log Sheet and the notice email
- [ ] Use each builder: the Google Doc opens and you can edit it
- [ ] Open every link: templates open a copy, restricted files ask the right people for access
- [ ] Refresh a page like `/my-hub` and open a shared link in a new tab
- [ ] Try it on an iPhone and an Android phone

## Changing the access code

Change `ACCESS_CODE` in the Apps Script **Script Properties**. No redeploy is needed. People who unlocked the hub before will be asked for the new code the next time they open it in a new tab.

## When something breaks

| Symptom | Fix |
| --- | --- |
| A page shows GitHub's 404 | Check that the "Publish the hub" workflow finished and includes the `404.html` step |
| Blank page after publishing | The repository name changed; run the workflow again |
| Forms say they could not reach the region | Recheck step 5.6 and 5.8; open the `/exec` address in a browser, it should show `"ok":true` |
| Builder fails | The Drive API service is missing (step 5.5) |
| Confirmation emails never arrive | Connect SMTP (step 3.4) and check spam |
| Confirmation link opens localhost | Fix the Site URL (step 3.3) |
| Nobody can sign in after a quiet month | Restore the project in Supabase and run `installWeeklyPing` |
