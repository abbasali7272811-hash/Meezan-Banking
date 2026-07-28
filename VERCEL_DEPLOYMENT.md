# Vercel Deployment Instructions (Meezan Bank Portal)

This project is fully configured and ready for 1-click deployment on **Vercel**.

---

### Step-by-Step Deployment Instructions (Vercel Pr Shift Karne Ka Tariqa)

1. **Push Code to GitHub / GitLab / Bitbucket**:
   - Save all files or export the repository to GitHub.

2. **Login to Vercel**:
   - Go to [vercel.com](https://vercel.com) and log in with your GitHub account.

3. **Import Project**:
   - Click **"Add New..."** -> **"Project"**.
   - Select your GitHub repository (`meezan-bank-portal`).

4. **Framework Preset**:
   - Vercel will automatically detect **Vite**.
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

5. **Environment Variables (Optional)**:
   - Add `GEMINI_API_KEY` under Environment Variables if you want live AI responses for MeezanGPT.
   - If `GEMINI_API_KEY` is not added, MeezanGPT automatically uses built-in smart fallback answers!

6. **Click "Deploy"**:
   - Vercel will build the frontend and deploy serverless `/api` routes in ~30 seconds.
