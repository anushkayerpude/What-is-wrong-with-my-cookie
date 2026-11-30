<div align="center">

<img src="assets/cookies.jpg" alt="Watercolor Chocolate Chip Cookies" width="260" />

# 🍪 What Is Wrong With My Cookie?

**Your sweet-tooth computer-vision baking companion.**  
*Pick a dessert, tailor it to your pantry & goals, and scan mid-bake to rescue texture, colour, and consistency.*

</div>

---

### ✨ Sweet Features
- **🧁 Desserts Only:** Cookies, Brownies, Sponge Cake, Muffins, Cheesecake, Mousse & Pancakes — illustrated on an aged Veda manuscript folio.
- **🥣 Made to Craving:** Scale batch size (`0.5×`–`4×`), choose **Classic (Egg)**, **Eggless**, **High-Protein**, or **Vegan**, and uncheck missing ingredients for instant smart swaps.
- **📷 Live Prep Oracle:** Snap or stream your bowl/tray mid-recipe to catch **texture**, **colour**, and **consistency** mistakes with instant fixes and *"Did you add sugar?"* reminders.

---

### 🍫 Quick Taste (Run Locally)

```sh
python3 -m http.server 8000
```
Open `http://localhost:8000` in your browser.

---

### 🔌 Plug In Your Trained Model
Swap the simulated inference in `analyzeDessertFrame()` inside [`app.js`](app.js) with your CV model API endpoint.
