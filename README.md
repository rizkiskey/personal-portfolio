# Personal Portfolio

A responsive personal portfolio website built with semantic HTML, CSS Flexbox, and CSS Grid. It works on phones, tablets, and desktops without any frameworks or build tools.

**Live demo:** https://USERNAME.github.io/personal-portfolio/

![Desktop screenshot](images/screenshot-desktop.png)

<img src="images/screenshot-mobile.png" alt="Mobile screenshot" width="280">

## Features

- Semantic HTML5 structure (`header`, `nav`, `main`, `section`, `article`, `address`, `footer`)
- Four main sections: About, Skills, Projects, and Contact
- Responsive layout with Flexbox and Grid, built mobile-first
- Fluid typography using `clamp()`
- Collapsible mobile menu with ARIA attributes and keyboard support
- Active navigation link that follows the current section
- Smooth scrolling that respects `prefers-reduced-motion`
- Accessible by design: skip link, visible focus styles, labeled form fields, sufficient color contrast
- Works without JavaScript (the menu stays fully visible)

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
│   └── style.css
├── images/
├── js/
│   └── main.js
├── .gitignore
├── index.html
├── LICENSE
└── README.md
```

## Getting Started

No installation is needed.

```bash
# Clone the repository
git clone https://github.com/USERNAME/personal-portfolio.git
cd personal-portfolio

# Open index.html in your browser,
# or serve it locally (for example with the VS Code Live Server extension)
```

## Customization

- **Colors and spacing:** edit the CSS variables in the `:root` block at the top of `css/style.css`.
- **Content:** edit the text, links, and images in `index.html`.
- **Contact form:** create a form at [Formspree](https://formspree.io) and replace `YOUR_FORM_ID` in the form `action` attribute.

## Browser Support

Latest versions of Chrome, Firefox, Safari, and Edge.

## What I Learned

- Structuring a page with semantic HTML and a proper heading hierarchy
- Choosing between Flexbox (one dimension) and Grid (two dimensions)
- Mobile-first responsive design with media queries and `clamp()`
- Building an accessible navigation menu with ARIA and `IntersectionObserver`
- Using Git with small, meaningful commits and deploying with GitHub Pages

## License

This project is licensed under the [MIT License](LICENSE).
