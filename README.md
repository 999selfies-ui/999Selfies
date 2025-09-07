# 999SELFIES - Interactive 3D Globe

A modern web application that creates an interactive 3D globe where users can upload their selfies to become part of a global community. Built with Three.js, Node.js, and deployed on Vercel.

## 🌟 Features

- **3D Interactive Globe**: 999 hexagonal tiles with smooth rotation and zoom
- **Selfie Upload**: Upload images that get added to the globe
- **Cloudinary Integration**: Automatic image optimization and CDN delivery
- **Responsive Design**: Works on desktop and mobile devices
- **Real-time Preview**: See your uploaded selfie immediately on the globe

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Cloudinary account (free tier available)
- Vercel account (free tier available)

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd 999selfies
npm install
```

### 2. Set up Cloudinary

1. Create a free account at [cloudinary.com](https://cloudinary.com)
2. Get your credentials from the dashboard:
   - Cloud Name
   - API Key
   - API Secret

### 3. Environment Variables

Create a `.env.local` file in your project root:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 4. Local Development

```bash
npm run dev
```

Visit `http://localhost:3000` to see your app.

### 5. Deploy to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
vercel env add CLOUDINARY_CLOUD_NAME
vercel env add CLOUDINARY_API_KEY
vercel env add CLOUDINARY_API_SECRET
```

## 📁 Project Structure

```
999selfies/
├── public/                 # Static frontend files
│   ├── index.html         # Main page
│   ├── styles.css         # Styling
│   ├── sphere.js          # 3D globe logic
│   └── upload.js          # Frontend upload handling
├── api/                   # Serverless functions
│   └── upload.js          # Image upload endpoint
├── package.json           # Dependencies
├── vercel.json           # Vercel configuration
└── README.md             # This file
```

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **3D Graphics**: Three.js
- **Backend**: Node.js (Vercel Functions)
- **Image Storage**: Cloudinary
- **Deployment**: Vercel
- **File Upload**: Formidable

## 🎮 How It Works

1. **User visits the site** and sees an interactive 3D globe
2. **User uploads a selfie** using the upload form
3. **Image is processed** and uploaded to Cloudinary
4. **Selfie appears on the globe** in a random hexagonal tile
5. **Globe rotates automatically** and responds to user interaction

## 🔧 Configuration

### Cloudinary Settings

The app automatically optimizes uploaded images:
- **Size**: Resized to 800x800px
- **Format**: Auto-optimized (WebP, AVIF when supported)
- **Quality**: Auto-adjusted for best performance
- **Crop**: Face-focused cropping

### Vercel Settings

- **Function Timeout**: 30 seconds
- **Memory**: 1024MB
- **Region**: Auto-selected for best performance

## 🎨 Customization

### Adding More Hexagons

Edit `public/sphere.js` and change the loop limit:

```javascript
// Change from 999 to any number
for (let i = 0; i < 999; i++) {
    // ... hexagon creation code
}
```

### Styling Changes

Modify `public/styles.css` to customize:
- Colors and gradients
- Layout and spacing
- Responsive breakpoints
- Animation effects

### Upload Limits

Adjust limits in `api/upload.js`:

```javascript
maxFileSize: 10 * 1024 * 1024, // 10MB limit
```

## 🐛 Troubleshooting

### Common Issues

1. **Images not uploading**
   - Check Cloudinary environment variables
   - Verify file size is under 10MB
   - Ensure file is a valid image format

2. **Globe not loading**
   - Check browser console for Three.js errors
   - Ensure WebGL is supported
   - Try refreshing the page

3. **Deployment issues**
   - Verify all environment variables are set in Vercel
   - Check Vercel function logs
   - Ensure package.json dependencies are correct

### Debug Mode

Enable debug logging by adding to your browser console:

```javascript
localStorage.setItem('debug', 'true');
```

## 📈 Performance

- **Image Optimization**: Automatic compression and format conversion
- **CDN Delivery**: Global content delivery via Cloudinary
- **Lazy Loading**: Images load only when needed
- **Responsive Images**: Different sizes for different devices

## 🔒 Security

- **File Validation**: Only image files accepted
- **Size Limits**: 10MB maximum file size
- **CORS Headers**: Properly configured for cross-origin requests
- **Environment Variables**: Sensitive data stored securely

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

- **Issues**: Create a GitHub issue
- **Documentation**: Check this README
- **Community**: Join our Discord server

---

Built with ❤️ for the global selfie community!