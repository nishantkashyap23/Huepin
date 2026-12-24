# Huepin

Huepin is a free, browser-based tool that helps people with colour vision differences identify colours in a live camera view or a photo. It started with a simple question. How do you tell similar-looking jumper wires apart?

**[Open Huepin](https://nishantkashyap23.github.io/Huepin/)** · No installation or account required to use Huepin.

## 1. Get started

Try the demo by tapping one of the wires. To use your own image, select **Start camera** or **Open photo**. Review the terms and allow camera access if prompted.

### Save Huepin on your phone

- **Android** — Open Huepin in Chrome and choose **⋮ → Add to Home screen**.
- **iPhone** — In Safari, choose **Share → Add to Home Screen**, enable **Open as Web App** and tap **Add**.

Open the shortcut once while online. When **Ready offline** appears, the browser has saved the app. You can then reopen Huepin and identify colours without internet access. Camera permission is still required for live use. Clearing site data or browser storage eviction can remove the offline copy. The optional feedback form needs an internet connection.

The offline menu also offers an HTML download. Some phones restrict local HTML files or camera access, so the home screen shortcut is preferable.

## 2. Identify a colour

Read the **colour family** first, then the **shade**. For example, **Red — Burgundy** means Huepin estimates a dark red. The hex code describes the sampled pixels before enhancement.

A **?** means the sample contains mixed colours, the closest reference is a poor fit, or two names are close. Tap the marked point for details below the image. With Auto tags on, the main readout describes the tag nearest the centre.

- **Tap or click** a spot to see its estimated colour name and hex code. On a computer, use the arrow keys to move the sample one pixel at a time.
- **Pin centre** keeps the sample in the middle of the screen. Move the camera to check different objects. The pin stays in place on the screen as the scene changes.
- **Auto tags** shows up to five colour labels at once. Live tags stay near matching colours as the camera moves slightly. New labels may take a moment to appear. Tags follow colour samples, so they can switch between similar objects. Use **Freeze** for a steady view. Tap **Auto tags** to return to multiple labels after checking a single spot.

## 3. Check small details

For a thin wire, use even lighting and tap **Freeze** to hold one frame in memory and release the camera. Tap the middle of the insulation, then use the zoom button to cycle through **1×**, **2×** and **4×**. Check that the pin is still on the wire. Tap **Resume** to reopen the camera or **Clear frame** to return to the demo. Switching tabs or apps stops live capture. Start the camera again manually when you return.

For patterned fabric, tap several spots between the threads. A gold stitch and the red fabric underneath can give different readings.

## 4. Enhance (optional)

**You don’t need to know what a colour “should” look like. Use Enhance to tell colours apart and the labels to identify them.**

### Try it in Help

Open **? → Enhance → Try Enhance here**. You can practise without opening the camera or changing your saved settings.

1. Compare the left and right patches in the **Original** row. Then compare the two patches in the **Enhanced** row.
2. Move the **Strength** slider. Only the bottom row changes. Try both **Red / green** and **Blue / yellow**.
3. Ask yourself, **“Which row makes the two patches easier to tell apart?”** You don’t have to name either patch.

### Apply it to your image

1. Close Help and tap **Enhance**. This turns on the filter and opens its controls. Choose the colour pair and strength you preferred in the example.
2. Tap **Done** to hide the controls. A tick beside **Enhance** shows that the filter is still on.
3. Tap **Enhance** again whenever you want to adjust the settings. To see the original image, select **Turn off Enhance** inside the panel. Huepin keeps your preferred pair and strength for next time.

Try this with a photo or frozen frame so you can compare the same scene. If the original is easier to read, leave the filter off.

A wire labelled **Red** may look purple with Enhance on. The label and hex code still come from the original image. The filter changes how colours appear on screen and cannot restore colour vision.

## How colour matching works

Huepin samples a patch up to 9 × 9 pixels, favouring pixels similar to the one at the centre. On very narrow details it can fall back to the centre pixel. It converts the sampled sRGB colour to CIELAB (D65) and uses CIEDE2000 to find the closest of 177 named reference colours. These names are estimates, and the labels refer to sampled points rather than entire objects.

## Privacy and preferences

Huepin analyses camera frames and photos in memory on your device. It does not upload or save them. Your browser may remember camera permission and stores Enhance preferences and an offline copy when available. Reset clears Enhance preferences. You can revoke camera access in site settings.

GitHub Pages logs visitors’ IP addresses for security. Optional feedback opens Google Forms and requires Google sign-in. Check the form’s email collection notice before submitting. Huepin sends no images or colour readings to the form.

Your browser remembers the selected colour pair, strength and whether Enhance is on. **Reset** clears these preferences. They don’t sync across devices and may be lost if you clear site data or use private browsing.

## Accuracy and safety

Huepin is experimental. Lighting, reflections and camera settings can affect colour estimates. Use it at your own risk. Never rely on Huepin for electrical connections, medicines, traffic signals or other safety decisions. See **Disclaimer** in the app for the full terms.

## Help improve Huepin

[Share feedback in Google Forms](https://forms.gle/s1CMjxF7GudwngRa9) or tap **Help improve Huepin** below the viewer controls. It takes about two minutes. Google sign-in is required to limit responses to one per account. You can use Huepin without signing in.

If a tag jumps or a colour seems wrong, tell us what happened and what the lighting was like. Please leave out personal or medical details. Huepin does not attach images or camera frames to the form.

## Hosting

Publish `index.html` and `sw.js` together in the same folder over HTTPS. The service worker saves only the app page and checks for updates on online visits.

### Before releasing an update

- Use two-factor authentication, restrict repository write access and check that Pages enforces HTTPS. Review changes before merging to the publishing branch.
- Other sites on the same GitHub Pages hostname share browser storage and may share permissions. Use a dedicated hostname for isolation. Avoid publishing untrusted content on this hostname.
- Review network access in both files. The page policy restricts scripts and connections on the page. It does not govern the separate service worker. Keep worker requests limited to this app.
- Match the footer, README and worker cache versions. After changing inline JavaScript, run the following from the project folder and replace the script hash in the page policy with the output.

```sh
node -e "const s=require('fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0].replaceAll('\\r\\n','\\n');console.log('sha256-'+require('crypto').createHash('sha256').update(s).digest('base64'))"
```

- Test the demo, Enhance, photos, camera, Freeze, Resume and backgrounding on desktop and phones. Check the console for policy violations and confirm that only opening feedback leads to Google. Test an upgrade and an offline reopen. Verify the form’s sign-in and email settings before inviting testers.

---

**Huepin v1.9.2** · Created by Nishant Kashyap with ChatGPT. Check the app footer for your version.
