# Forever With You 💖

A beautiful, romantic single-page website built with Next.js 14 and Tailwind CSS.

## Features

- 🌸 Beautiful soft pastel design with gradient backgrounds
- 💝 Smooth scroll and fade-in animations
- 💌 Interactive "Open When" cards with heartfelt messages
- 🎉 Confetti animation on proposal acceptance
- 😄 Playful interactions with moving buttons
- 💕 Floating hearts background animation
- 🎵 Background music player with romantic Hindi song support
- 📱 Fully responsive (mobile + desktop)
- ✨ Clean, modern, and emotional UI

## Getting Started

### Installation

1. Install dependencies:

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the website.

### Adding Background Music 🎵

1. Download your favorite romantic Hindi song in MP3 format
2. Rename it to `tum-hi-ho.mp3`
3. Place it in the `public` folder
4. The music will automatically start playing when the website loads (or on first user interaction if browser blocks autoplay)

**Note:** Some browsers (especially mobile) may block autoplay. The music will automatically start when the user clicks anywhere on the page.

**Recommended songs:**
- "Tum Hi Ho" - Arijit Singh
- "Tera Ban Jaunga" - Akhil Sachdeva  
- "Raabta" - Arijit Singh
- "Tujhe Kitna Chahne Lage" - Arijit Singh

### Building for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14** (App Router)
- **React 18**
- **TypeScript**
- **Tailwind CSS**
- **canvas-confetti** for celebration effects

## Project Structure

```
d:\website\
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Main romantic page
│   └── globals.css      # Global styles & animations
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## Sections

1. **Hero Section** - Opening statement with scroll indicator
2. **What These Days Taught Me** - Reflection on love and fighting
3. **When We Fight** - Understanding and real love
4. **Open When** - Interactive cards with messages for different situations
5. **Final Proposal** - Interactive proposal with Yes/No buttons

## Customization

Feel free to modify:
- Messages in the `openWhenMessages` object in [app/page.tsx](app/page.tsx)
- Background music by placing your chosen MP3 file in the `public` folder as `tum-hi-ho.mp3`
- Colors and styling in [tailwind.config.ts](tailwind.config.ts) and [app/globals.css](app/globals.css)

## License

This is a personal project. Use it to express your love! 💕
