# Running and publishing the Wellness Planner on Replit

The zip `wellness_replit.zip` holds the backend (`wellness_planner`), the front end
(`wellness_frontend`), and three Replit files: `.replit` (settings), `start.sh` (the Run button:
starts both servers for development) and `deploy.sh` (the Publish button: builds and runs the published app).

## Setting it up (one person, about 10 minutes)

1. In Replit, click **New → Empty project**. If it asks for a language or template, pick any blank one; our `.replit` file replaces it. Don't describe the app to the Agent or start from Chat or Website, because those have the AI build its own version and use credits.
2. In the file panel, open the **⋮** menu and choose **Upload folder**. Upload the `wellness_replit` folder.
3. Open the **Shell** tab and run this, which moves everything out of the folder to the top level (our `.replit` replaces the template's):
   ```bash
   cp -a wellness_replit/. . && rm -rf wellness_replit
   ```
   (If you uploaded the zip file instead, run `unzip -o wellness_replit.zip && rm wellness_replit.zip`.)
4. Press **Run**. The first run takes a few minutes because it installs packages and creates the demo account. Later runs take about 20 seconds.
5. When the Console shows `Local: http://localhost:5173/`, the preview opens. To use the app in a full browser tab, click the **open in new tab** icon in the preview's address bar.

The demo login is in `wellness_planner/wellness/seed.py` (DEMO_EMAIL / DEMO_PASSWORD).

## Sharing with the team

- **Invite them:** click **Invite** at the top right and add their Replit accounts. They open the app and press **Run**.
- **Or share the preview address** (ending in `.replit.dev`) while you have it running. It stops working when the app stops, and anyone with the link can open it, so share it only with the team.

## Rules

- **Publish only from the team's final copy**, and only code that is on GitHub `main` (see "Publishing the final app" below).
- **Don't ask the Agent or Assistant to change or fix things.** That uses credits and edits the code. Make code changes on our own computers, then upload a new zip.
- **Running and clicking around doesn't use AI credits.**

## Troubleshooting

| Problem | Fix |
|---|---|
| "The server isn't responding" | The backend didn't start. Check the Console for a Python error, then press Stop and Run again. |
| Login works in a new tab but not in the small preview | The browser blocks cookies inside the preview frame. Use the full tab. |
| Reset the demo data | In the Shell: `cd wellness_planner && python3 -m flask --app wellness seed-demo` |
| Start over completely | In the Shell: `rm wellness_planner/instance/wellness.sqlite`, then press Run. |
| Updating to a newer version | Upload the new folder, run the `cp -a` command again, then Stop and Run. Your demo data is kept. |

## Publishing the final app

The published app runs one server: `deploy.sh build` builds the React pages, then `deploy.sh run`
creates fresh demo data and starts Flask (with waitress) to serve both the pages and the API.
`.replit`'s `[deployment]` section already points Publish at these, so nothing needs typing in
Replit's publish settings.

**Test it first (in any copy, about 5 minutes).** Press **Stop**, then in the Shell:
```bash
bash deploy.sh build
PORT=5173 bash deploy.sh run
```
Open the preview: you should see the landing page, log in as the demo student, and every page
should work. Press Ctrl+C to stop, then use **Run** again for normal development.
(`deploy.sh run` replaces the database with fresh demo data each time.)

**Publish from the existing published copy (Malika's Replit), so the address stays the same.**
In that Replit's Shell, replace its files with GitHub `main` (its old version stays in Replit's
history), then publish again:
```bash
git remote add github https://github.com/daniellaMukolo/CSCE-3444_Demo.git
git fetch github
git reset --hard github/main
```
Then open **Publishing** and click **Republish** (Autoscale). In its settings, set the maximum
number of machines to **1**, so every visitor reaches the same server and demo data.

**What to expect from the published copy**
- Each time the server starts (after a publish, or after it has been idle), it creates fresh demo
  data: the demo student's 14 days ending yesterday. Accounts made by visitors last only until then.
- The login screen shows the demo login while `SHOW_DEMO_LOGIN` is on (the default). To hide it,
  add a Replit Secret `SHOW_DEMO_LOGIN` = `0` and republish.
- Optional: add a Replit Secret `SECRET_KEY` (any long random text); otherwise each start makes one.
