# rizkiskey | Personal Portfolio

A responsive, accessible portfolio website for Mochamad Rizki, a full-stack developer who builds with AI. It is built with semantic HTML, CSS Flexbox, CSS Grid, and vanilla JavaScript, with no frameworks or build tools.

**Live demo:** https://rizkiskey.github.io/personal-portfolio/

![Desktop screenshot](images/screenshot-desktop.png)

<img src="images/screenshot-mobile.png" alt="Mobile screenshot" width="280">

## Features

- **Neo-brutalist design:** thick borders, hard shadows, and bold flat colors
- **Dark mode:** follows the system preference, can be toggled manually, and remembers the choice
- **Projects by category:** Frontend, Backend, and Full Stack tabs, each with its own pagination
- **Scalable project list:** add a project by copying one object in a data file, no HTML needed
- **Experience timeline and certifications**
- **Responsive layout** with Flexbox and Grid, built mobile-first
- **Fluid typography** using `clamp()`
- **Accessible by design:**
  - Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `address`, `footer`)
  - Skip link, visible focus styles, and labeled form fields
  - Collapsible mobile menu with ARIA attributes
  - Keyboard-friendly tabs (arrow keys, Home, End) and pagination
  - Screen reader announcements when the project list changes
  - Respects `prefers-reduced-motion`
- **Active navigation link** that follows the current section

## Tech Stack

- HTML5
- CSS3 (custom properties, Flexbox, Grid, media queries)
- Vanilla JavaScript (no libraries)
- Formspree (contact form backend)
- GitHub Pages (hosting)

## Project Structure

```
personal-portfolio/
├── css/
│   └── style.css          # All styles, light and dark theme tokens
├── images/                # Profile photo, project screenshots, README screenshots
├── js/
│   ├── main.js            # Mobile menu and active nav link
│   ├── theme.js           # Dark mode toggle
│   ├── projects-data.js   # Project list (edit this to add projects)
│   └── projects.js        # Project tabs, rendering, and pagination
├── .gitignore
├── index.html
├── LICENSE
└── README.md
```

## Getting Started

No installation is needed.

```bash
# Clone the repository
git clone https://github.com/rizkiskey/personal-portfolio.git
cd personal-portfolio

# Open index.html in your browser,
# or serve it locally (for example with the VS Code Live Server extension)
```

## Customization

### Add or edit a project

Open `js/projects-data.js`, copy one project object, paste it at the end of the list, and edit it:

```js
{
  title: 'My New Project',
  category: 'fullstack',            // 'frontend' | 'backend' | 'fullstack'
  description: 'One or two short sentences about the project.',
  tags: ['React', 'Node.js'],
  demo: 'https://example.com',      // optional
  repo: 'https://github.com/rizkiskey/my-new-project', // optional
  image: 'images/projects/my-new-project.jpg',        // optional
  imageAlt: 'Screenshot of My New Project'            // required if image is set
}
```

Cards appear in the same order as the list, inside their category. Projects without an `image` get a colored placeholder.

### Projects per page and default tab

- **Projects per page:** change `data-page-size="3"` on `#project-panel` in `index.html`.
- **Default tab:** move `aria-selected="true"` and `tabindex="0"` to another tab in `index.html`, and update the panel's `aria-labelledby` to match.

### Colors and theme

Edit the CSS variables at the top of `css/style.css`. Light theme values are in `:root`, and dark theme values are in `:root[data-theme="dark"]`.

### Content

Edit the text, links, and images directly in `index.html` (About, Experience, Skills, Contact).

### Contact form

Create a form at [Formspree](https://formspree.io) and replace `YOUR_FORM_ID` in the form `action` attribute in `index.html`.

## Accessibility and JavaScript

The page content, navigation links, and contact form work without JavaScript. The mobile menu, dark mode toggle, and project list need JavaScript. Without it, the menu stays fully visible, the theme stays light, and the Projects section shows a link to my GitHub profile instead.

## Browser Support

Latest versions of Chrome, Firefox, Safari, and Edge.

## What I Learned

- Structuring a page with semantic HTML and a proper heading hierarchy
- Choosing between Flexbox (one dimension) and Grid (two dimensions)
- Mobile-first responsive design with media queries and `clamp()`
- Building an accessible navigation menu with ARIA and `IntersectionObserver`
- Implementing dark mode with CSS variables, `prefers-color-scheme`, and `localStorage`
- Building accessible tabs and pagination with vanilla JavaScript, including keyboard support and focus management
- Separating data from rendering so content is easy to maintain
- Using Git with small, meaningful commits and deploying with GitHub Pages
- Using AI as a pair programmer while reviewing and testing everything myself

## License

This project is licensed under the [MIT License](LICENSE).# Mochamad Rizki | Personal Portfolio

A responsive, accessible portfolio website for Mochamad Rizki, a full-stack developer who builds with AI. It is built with semantic HTML, CSS Flexbox, CSS Grid, and vanilla JavaScript, with no frameworks or build tools.

**Live demo:** https://rizkiskey.github.io/personal-portfolio/

![Desktop screenshot](images/screenshot-desktop.png)

<img src="images/screenshot-mobile.png" alt="Mobile screenshot" width="280">

## Features

- **Neo-brutalist design:** thick borders, hard shadows, and bold flat colors
- **Dark mode:** follows the system preference, can be toggled manually, and remembers the choice
- **Projects by category:** Frontend, Backend, and Full Stack tabs, each with its own pagination
- **Scalable project list:** add a project by copying one object in a data file, no HTML needed
- **Experience timeline and certifications**
- **Responsive layout** with Flexbox and Grid, built mobile-first
- **Fluid typography** using `clamp()`
- **Accessible by design:**
  - Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `address`, `footer`)
  - Skip link, visible focus styles, and labeled form fields
  - Collapsible mobile menu with ARIA attributes
  - Keyboard-friendly tabs (arrow keys, Home, End) and pagination
  - Screen reader announcements when the project list changes
  - Respects `prefers-reduced-motion`
- **Active navigation link** that follows the current section

## Tech Stack

- HTML5
- CSS3 (custom properties, Flexbox, Grid, media queries)
- Vanilla JavaScript (no libraries)
- Formspree (contact form backend)
- GitHub Pages (hosting)

## Project Structure

```
personal-portfolio/
├── css/
│   └── style.css          # All styles, light and dark theme tokens
├── images/                # Profile photo, project screenshots, README screenshots
├── js/
│   ├── main.js            # Mobile menu and active nav link
│   ├── theme.js           # Dark mode toggle
│   ├── projects-data.js   # Project list (edit this to add projects)
│   └── projects.js        # Project tabs, rendering, and pagination
├── .gitignore
├── index.html
├── LICENSE
└── README.md
```

## Getting Started

No installation is needed.

```bash
# Clone the repository
git clone https://github.com/rizkiskey/personal-portfolio.git
cd personal-portfolio

# Open index.html in your browser,
# or serve it locally (for example with the VS Code Live Server extension)
```

## Customization

### Add or edit a project

Open `js/projects-data.js`, copy one project object, paste it at the end of the list, and edit it:

```js
{
  title: 'My New Project',
  category: 'fullstack',            // 'frontend' | 'backend' | 'fullstack'
  description: 'One or two short sentences about the project.',
  tags: ['React', 'Node.js'],
  demo: 'https://example.com',      // optional
  repo: 'https://github.com/rizkiskey/my-new-project', // optional
  image: 'images/projects/my-new-project.jpg',        // optional
  imageAlt: 'Screenshot of My New Project'            // required if image is set
}
```

Cards appear in the same order as the list, inside their category. Projects without an `image` get a colored placeholder.

### Projects per page and default tab

- **Projects per page:** change `data-page-size="3"` on `#project-panel` in `index.html`.
- **Default tab:** move `aria-selected="true"` and `tabindex="0"` to another tab in `index.html`, and update the panel's `aria-labelledby` to match.

### Colors and theme

Edit the CSS variables at the top of `css/style.css`. Light theme values are in `:root`, and dark theme values are in `:root[data-theme="dark"]`.

### Content

Edit the text, links, and images directly in `index.html` (About, Experience, Skills, Contact).

### Contact form

Create a form at [Formspree](https://formspree.io) and replace `YOUR_FORM_ID` in the form `action` attribute in `index.html`.

## Accessibility and JavaScript

The page content, navigation links, and contact form work without JavaScript. The mobile menu, dark mode toggle, and project list need JavaScript. Without it, the menu stays fully visible, the theme stays light, and the Projects section shows a link to my GitHub profile instead.

## Browser Support

Latest versions of Chrome, Firefox, Safari, and Edge.

## What I Learned

- Structuring a page with semantic HTML and a proper heading hierarchy
- Choosing between Flexbox (one dimension) and Grid (two dimensions)
- Mobile-first responsive design with media queries and `clamp()`
- Building an accessible navigation menu with ARIA and `IntersectionObserver`
- Implementing dark mode with CSS variables, `prefers-color-scheme`, and `localStorage`
- Building accessible tabs and pagination with vanilla JavaScript, including keyboard support and focus management
- Separating data from rendering so content is easy to maintain
- Using Git with small, meaningful commits and deploying with GitHub Pages
- Using AI as a pair programmer while reviewing and testing everything myself

## License

This project is licensed under the [MIT License](LICENSE).
