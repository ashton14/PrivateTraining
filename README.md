# Pure Soccer Training Website

A professional, responsive single-page website for a private soccer training coach serving the Conejo Valley area.

## Features

- **Responsive Design**: Optimized for all devices (desktop, tablet, mobile)
- **Modern UI**: Clean, professional design with custom color palette
- **Smooth Navigation**: Fixed navigation bar with smooth scrolling between sections
- **Contact Form**: Integrated EmailJS for form submissions
- **Three Main Sections**:
  - Home: Hero section with session overview
  - Meet the Coach: Background, credentials, and philosophy
  - Contact: Contact form for inquiries

## Technology Stack

- **React** - Frontend framework
- **Vite** - Build tool and development server
- **CSS3** - Styling with custom properties and responsive design
- **EmailJS** - Contact form email service

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure EmailJS

To enable the contact form functionality, you need to set up EmailJS:

1. Go to [EmailJS.com](https://www.emailjs.com/) and create a free account
2. Create a new service (Gmail, Outlook, etc.)
3. Create an email template with the following variables:
   - `{{name}}` - Sender's name
   - `{{email}}` - Sender's email
   - `{{phone}}` - Sender's phone (optional)
   - `{{message}}` - Sender's message
4. Get your Service ID, Template ID, and Public Key
5. Update the EmailJS configuration in `src/App.jsx`:

```javascript
const EMAILJS_SERVICE_ID = 'your_service_id_here'
const EMAILJS_TEMPLATE_ID = 'your_template_id_here'
const EMAILJS_PUBLIC_KEY = 'your_public_key_here'
```

### 3. Run Development Server

```bash
npm run dev
```

The website will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
```

## Color Palette

The website uses a custom color palette:

- **Brown**: `#813405ff` - Primary brand color
- **Syracuse Red Orange**: `#d45113ff` - Accent color
- **Carrot Orange**: `#f9a03fff` - Secondary accent
- **Lavender Web**: `#d9d0deff` - Light background
- **Process Cyan**: `#08b2e3ff` - Call-to-action color

## Customization

### Adding a Coach Photo

Replace the placeholder in the About section by:

1. Adding a professional headshot to the `public` folder
2. Updating the coach image section in `src/App.jsx`:

```jsx
<div className="coach-image">
  <img src="/coach-photo.jpg" alt="Coach Name" />
</div>
```

### Modifying Content

All text content can be easily modified in `src/App.jsx`. The component is well-structured with clear sections for:

- Hero content
- Session descriptions
- Coach background
- Philosophy
- Contact information

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

- Optimized for fast loading
- Responsive images
- Smooth animations
- Accessible design with proper focus states

## License

This project is created for Pure Soccer Training services in the Conejo Valley area.