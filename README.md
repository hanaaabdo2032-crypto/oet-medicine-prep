# OET Medicine prep

A free study app for the OET Medicine English test. It runs in the browser on phones and computers, with no account.

Designed by **Dr. Mohamed Elzoghby Nasreldeen**.

- 56 short lessons on a 3D island map, with points, streaks and badges
- 3 full mock exams with timing and automatic marking
- 8 writing tasks with model letters, and 12 speaking role plays
- 100 medical words with patient-friendly versions
- A flowchart study plan, a score log for the official OET sample tests, and a daily calendar reminder

## Use it

Open the site, type your name and start. Several people can share one device: tap the circle at the top left to switch.

To install it, open the browser menu and choose **Add to Home screen**. After the first visit it also works offline.

Progress is saved in your own browser. Nothing is sent to a server. Use **Me > Back up your progress** to move it to another device.

## Run it yourself

The app is plain HTML, CSS and JavaScript, with no build step.

```
python3 -m http.server
```

Then open http://localhost:8000.

## Files

| File | Contents |
|---|---|
| `units.js`, `units2.js` | Short lessons |
| `content.js`, `more.js`, `more2.js` | Exercises, mock exams, letters, role plays, vocabulary |
| `media.js` | Animated lessons |
| `g3.js` | 3D scenes |
| `app.js`, `learn.js`, `boot.js` | App logic |

## Please note

This is an independent project. It is not connected to or endorsed by OET. All practice questions are original, and official sample tests are only linked. Scores in the app are practice estimates. The clinical texts are for language practice, not for treating patients.

3D graphics use [three.js](https://threejs.org) (MIT licence).
