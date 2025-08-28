# Job Finder

A modern React.js application for searching jobs using the Adzuna API. Features a clean, responsive interface with keyword and location-based filtering.

## Features

- 🔍 **Job Search**: Search by keywords, job titles, and location
- 🌍 **Multi-Country Support**: Search jobs in UK, US, Canada, Australia, Germany, France, Netherlands, South Africa, and India
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean glassmorphism design with smooth animations
- 📄 **Pagination**: Navigate through multiple pages of results
- ⚡ **Real-time Search**: Fast API integration with loading states
- 🚨 **Error Handling**: User-friendly error messages and fallbacks

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Adzuna API credentials (free registration required)

## Getting Started

### 1. Clone and Setup

```bash
# Navigate to the project directory
cd job-finder

# Install dependencies
npm install
```

### 2. API Configuration

1. Register for free API credentials at [Adzuna Developer Portal](https://developer.adzuna.com/)
2. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
3. Add your API credentials to `.env`:
   ```
   REACT_APP_ADZUNA_APP_ID=your_actual_app_id
   REACT_APP_ADZUNA_APP_KEY=your_actual_app_key
   ```

### 3. Run the Application

```bash
# Start the development server
npm start
```

The application will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── SearchForm.js       # Search form with filters
│   ├── SearchForm.css      # Search form styles
│   ├── JobResults.js       # Job listings display
│   └── JobResults.css      # Job results styles
├── services/
│   └── adzunaApi.js       # API service layer
├── App.js                 # Main application component
├── App.css               # Main app styles
├── index.js              # Application entry point
└── index.css             # Global styles
```

## API Integration

The application uses the Adzuna API v1 with the following endpoints:

- **Job Search**: `/jobs/{country}/search/{page}`
- **Categories**: `/jobs/{country}/categories`

### Supported Countries

- 🇬🇧 United Kingdom (`gb`)
- 🇺🇸 United States (`us`)
- 🇨🇦 Canada (`ca`)
- 🇦🇺 Australia (`au`)
- 🇩🇪 Germany (`de`)
- 🇫🇷 France (`fr`)
- 🇳🇱 Netherlands (`nl`)
- 🇿🇦 South Africa (`za`)
- 🇮🇳 India (`in`)

## Usage

1. **Search Jobs**: Enter keywords (job title, skills) and location
2. **Select Country**: Choose from the dropdown menu
3. **Browse Results**: View job listings with company, salary, and location info
4. **Apply**: Click "Apply Now" to visit the job posting
5. **Navigate**: Use pagination to browse more results

## Building for Production

```bash
# Create production build
npm run build

# The build folder contains the production-ready files
```

## Technologies Used

- **React.js 18**: Frontend framework
- **Axios**: HTTP client for API requests
- **CSS3**: Modern styling with gradients and animations
- **Adzuna API**: Job search data provider

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For issues or questions:
1. Check the API credentials are correctly set
2. Ensure you have a stable internet connection
3. Verify the Adzuna API service is operational

## Acknowledgments

- [Adzuna](https://www.adzuna.com/) for providing the job search API
- React team for the excellent framework
- Contributors and testers
