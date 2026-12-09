# Gadha 2.5D Story — Ready-to-Render YouTube Project (9:16, 2m 15s)

## 3 Steps to Render Final YouTube MP4

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add voiceover audio:**
   - Put your `voiceover.mp3` inside the `public/` folder.
   - Open `src/FullStory25D.tsx` and change `const ENABLE_VOICEOVER = false;` to `true`.

3. **Render YouTube-ready 1080x1920 MP4:**
   ```bash
   npm run render
   ```
   Your final video will be saved at `out/gadha-story-25d-yt.mp4`.

4. **Upload to YouTube:**
   - Open `YOUTUBE_UPLOAD_KIT.txt` and copy-paste the Title, Description, and Tags.
