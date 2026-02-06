# Rose Day Website 💕

A beautiful, romantic website to celebrate Rose Day (February 7) with your loved one. Features interactive clickable roses, floating petal animations, and smooth, elegant transitions.

## Features

- 🌹 **Interactive Roses**: Click on roses to reveal romantic messages
- 🌸 **Floating Petals**: Beautiful animated petals floating across the screen
- ✨ **Smooth Animations**: Elegant fade-in effects and transitions
- 💕 **Personalized**: Easy to customize with her name and messages
- 📱 **Responsive Design**: Works beautifully on all devices
- 🎨 **Romantic Design**: Soft pinks, roses, and gold accents

## Setup

1. **Open the website**: Simply open `index.html` in your web browser
   - Double-click the file, or
   - Right-click and select "Open with" → your preferred browser

2. **Customize** (optional): Edit `script.js` to personalize:
   ```javascript
   const CONFIG = {
       herName: 'Her Name', // Change to her name
       messages: [
           "Your custom message here",
           // Add more messages...
       ],
       numberOfRoses: 12 // Adjust number of roses
   };
   ```

## File Structure

```
/
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # Interactive functionality
└── README.md           # This file
```

## Customization Guide

### Change Her Name
Edit `script.js` and update the `herName` property in the `CONFIG` object:
```javascript
herName: 'Her Beautiful Name'
```

### Add Custom Messages
Edit the `messages` array in `script.js`:
```javascript
messages: [
    "Your custom romantic message",
    "Another sweet message",
    // Add as many as you like!
]
```

### Adjust Number of Roses
Change the `numberOfRoses` value in `script.js`:
```javascript
numberOfRoses: 15 // More roses = more messages to discover
```

### Change Colors
Edit `styles.css` and modify the CSS custom properties at the top:
```css
:root {
    --rose-pink: #ffb3d9;
    --deep-rose: #ff69b4;
    /* ... customize colors here */
}
```

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## Tips

- The website works best when viewed in fullscreen
- Click on different roses to discover all the messages
- Close messages by clicking the X button, clicking outside, or pressing ESC
- The animations are optimized for smooth performance

## Deployment

To share this website:

1. **Local File**: Simply send the entire folder and have them open `index.html`
2. **GitHub Pages**: Upload to a GitHub repository and enable GitHub Pages
3. **Netlify/Vercel**: Drag and drop the folder for instant deployment
4. **Any Web Host**: Upload all files to your web hosting service

## Made with Love 💕

Created to celebrate Rose Day and express love in a beautiful, digital way.

---

**Note**: Make sure all files (`index.html`, `styles.css`, `script.js`) are in the same folder for the website to work properly.
