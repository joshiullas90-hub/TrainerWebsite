# HTML Web Application

A modern, responsive HTML web application template with clean structure and best practices.

## 📁 Project Structure

```
NewWebsite/
├── css/
│   └── styles.css          # Main stylesheet
├── js/
│   └── script.js           # JavaScript functionality
├── images/                 # Image assets
├── index.html              # Main HTML file
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A code editor (VS Code recommended)
- Optional: Live Server extension for VS Code

### Running the Application

#### Option 1: Direct File Opening
1. Navigate to the project folder
2. Double-click `index.html` to open in your default browser

#### Option 2: Live Server (Recommended)
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. The application will open at `http://localhost:5500`

#### Option 3: Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000 in your browser
```

## 🎨 Features

- **Responsive Design**: Mobile-first approach with responsive breakpoints
- **Semantic HTML5**: Proper use of semantic elements
- **Modern CSS**: Flexbox layout, smooth transitions, and modern styling
- **Vanilla JavaScript**: No dependencies, pure JavaScript functionality
- **Clean Structure**: Organized folder structure for scalability

## 📝 Development

### HTML Structure
The application uses semantic HTML5 elements:
- `<header>` - Site header and navigation
- `<main>` - Main content area
- `<section>` - Content sections
- `<footer>` - Site footer

### CSS Organization
- Reset styles for consistency across browsers
- Responsive design using media queries
- CSS custom properties for easy theming
- Mobile-first approach

### JavaScript Features
- DOM manipulation examples
- Event handling
- Smooth scrolling navigation
- Commented examples for common patterns (API calls, form validation)

## 🛠️ Customization

### Changing Colors
Edit the color values in `css/styles.css`:
```css
/* Primary colors */
background-color: #2c3e50;  /* Dark blue */
color: #3498db;             /* Light blue */
```

### Adding New Pages
1. Create new HTML files in the root directory
2. Link them in the navigation menu
3. Ensure consistent styling with existing pages

### Adding Images
1. Place images in the `images/` folder
2. Reference them in HTML: `<img src="images/your-image.jpg" alt="Description">`

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

---

**Happy Coding!** 🎉
