# CLAUDE.md - AI Assistant Guide for adamcolejenkins.com

## Project Overview

This is a portfolio website for Adam Cole Jenkins, a Full Stack Designer & Developer. The site is built using the ZURB Foundation for Sites framework with a static site generation workflow powered by Gulp and Panini (Handlebars-based templating system).

**Repository**: adamcolejenkins.com
**Build Output**: `docs/` directory (used for GitHub Pages deployment)
**Development Server**: Runs on `localhost:8000`

---

## Technology Stack

### Core Technologies
- **Foundation for Sites 6.3.0**: Responsive front-end framework
- **Gulp 4**: Task runner and build automation
- **Panini**: Handlebars-based static site generator
- **Sass**: CSS preprocessor
- **Babel**: ES2015 JavaScript transpiler
- **Bower**: Front-end package manager

### Key Libraries
- **jQuery**: DOM manipulation and Foundation dependency
- **what-input**: Input detection library
- **Motion UI**: Animation library for Foundation
- **Typed.js**: Typing animation effects
- **Bourbon**: Sass mixin library
- **Handlebars**: Templating engine
- **Browser-Sync**: Live reloading development server

---

## Directory Structure

```
adamcolejenkins.com/
├── src/                          # Source files (work here)
│   ├── assets/
│   │   ├── img/                 # Images and icons
│   │   ├── js/                  # JavaScript source files
│   │   │   └── app.js           # Main JavaScript file
│   │   └── scss/                # Sass stylesheets
│   │       ├── animations/      # Animation keyframes
│   │       ├── base/            # Base styles, mixins, settings
│   │       ├── bourbon/         # Bourbon mixin library
│   │       ├── components/      # UI component styles
│   │       ├── elements/        # HTML element styles
│   │       └── app.scss         # Main Sass entry point
│   ├── data/                    # YAML data files
│   │   ├── site.yml            # Site metadata
│   │   ├── resume.yml          # Resume/contact information
│   │   ├── skills.yml          # Skills data
│   │   ├── expertise.yml       # Expertise areas
│   │   ├── projects.yml        # Portfolio projects
│   │   └── lang.yml            # Content/language strings
│   ├── helpers/                 # Handlebars custom helpers
│   │   ├── helpers.js          # Imports handlebars-helpers
│   │   ├── gravatar.js         # Gravatar URL generator
│   │   ├── headline.js         # Headline helper
│   │   └── hgroup.js           # Heading group helper
│   ├── layouts/                 # Page layout templates
│   │   └── default.html        # Main layout template
│   ├── pages/                   # Page templates
│   │   └── index.html          # Homepage template
│   ├── partials/                # Reusable template partials
│   │   ├── header.hbs
│   │   ├── hero.hbs
│   │   ├── footer.hbs
│   │   ├── about.hbs
│   │   ├── experience.hbs
│   │   ├── skills.hbs
│   │   ├── work.hbs
│   │   ├── testimonial.hbs
│   │   ├── resume.hbs
│   │   ├── social.hbs
│   │   ├── signature.hbs
│   │   └── hgroup.hbs
│   └── styleguide/              # Style guide files
│       ├── index.md            # Style guide content
│       └── template.html       # Style guide template
├── docs/                        # Build output (GitHub Pages)
│   ├── assets/
│   │   ├── css/                # Compiled CSS
│   │   ├── js/                 # Compiled JavaScript
│   │   └── img/                # Optimized images
│   ├── index.html              # Built homepage
│   └── styleguide.html         # Built style guide
├── bower_components/            # Bower dependencies (gitignored)
├── node_modules/               # npm dependencies (gitignored)
├── config.yml                  # Build configuration
├── gulpfile.babel.js          # Gulp build tasks
├── package.json               # npm dependencies
├── bower.json                 # Bower dependencies
└── .gitignore                 # Git ignore rules
```

---

## Development Workflow

### Initial Setup
```bash
# Install dependencies
npm install
bower install

# Start development server (builds, serves, watches)
npm start
# or
gulp

# Production build only
npm run build
# or
gulp build --production
```

### Build Process (Automated by Gulp)

1. **Clean**: Removes `docs/` directory
2. **Pages**: Compiles Handlebars templates with Panini
3. **Sass**: Compiles Sass to CSS, autoprefixes, minifies in production
4. **JavaScript**: Concatenates, transpiles with Babel, minifies in production
5. **Images**: Copies and optimizes images in production
6. **Copy**: Copies static assets to `docs/`
7. **Style Guide**: Generates style guide from Markdown
8. **Serve**: Starts BrowserSync server on port 8000
9. **Watch**: Monitors file changes and triggers rebuilds

### Gulp Tasks (gulpfile.babel.js:28-142)

- `gulp build`: Complete production build
- `gulp` (default): Build + serve + watch
- Individual tasks: `clean`, `pages`, `sass`, `javascript`, `images`, `copy`, `styleGuide`

---

## Key Conventions

### Templating with Panini (Handlebars)

**Layout Structure**:
- Layouts wrap pages with common HTML structure
- Use `{{> body}}` in layouts to inject page content
- Access data files via root-level variables: `{{site.title}}`, `{{resume.contact.email}}`

**Partials**:
- Reusable template fragments stored in `src/partials/`
- Include with: `{{> partial-name}}`
- Pass data to partials: `{{> hgroup h2=lang.experience.heading}}`

**Helpers**:
- Custom Handlebars helpers in `src/helpers/`
- Example: `{{gravatar resume.contact.email 400}}` generates Gravatar URLs
- Standard handlebars-helpers library is available

**Data Files (YAML)**:
- All data stored in `src/data/*.yml`
- Automatically available in templates by filename
- Use dot notation to access nested properties

### Sass/CSS Architecture

**Entry Point**: `src/assets/scss/app.scss`

**Structure**:
- `base/`: Settings, variables, mixins, typography
- `components/`: Reusable UI components
- `elements/`: HTML element styles
- `animations/`: Keyframe definitions
- `bourbon/`: Bourbon Sass mixin library

**Foundation Integration**:
- Foundation Sass imported from `bower_components/foundation-sites/scss`
- Customize in `src/assets/scss/base/_settings.scss`

### JavaScript Architecture

**Build Order** (config.yml:31-64):
1. jQuery
2. what-input
3. Foundation core and utilities
4. Foundation components (as needed)
5. Third-party plugins (Typed.js)
6. Custom JavaScript (`src/assets/js/*.js`)
7. Main app file last (`src/assets/js/app.js`)

**ES2015**:
- Use modern JavaScript syntax
- Babel transpiles to browser-compatible code
- `what-input.js` is excluded from transpilation

---

## Data Structure

### site.yml (src/data/site.yml:1-14)
```yaml
title: Adam Cole Jenkins
headline: Full Stack Designer & Developer
logo: "assets/img/aj-logo.svg"
description: "Site description..."
keywords: web, developer, designer...
```

### resume.yml
- Contact information
- Professional details
- Used in resume partial

### skills.yml
- Technical skills listing
- Skill categories and proficiency levels

### expertise.yml
- Areas of expertise
- Detailed capability descriptions

### projects.yml
- Portfolio project listings
- Project details, images, links

### lang.yml
- Content strings and labels
- Section headings and subheadings
- Allows for easy content updates

---

## Common Tasks

### Adding New Content

**New Section**:
1. Create partial in `src/partials/your-section.hbs`
2. Add data file `src/data/your-section.yml`
3. Include in page: `{{> your-section}}`
4. Add styles in `src/assets/scss/components/_your-section.scss`

**New Page**:
1. Create HTML file in `src/pages/your-page.html`
2. Specify layout: Use default layout or create new one
3. Build process generates `docs/your-page.html`

**Update Content**:
- Edit YAML files in `src/data/`
- Changes reflected on next build

### Styling

**Modify Existing Styles**:
1. Locate component in `src/assets/scss/`
2. Edit Sass files
3. Gulp watch auto-rebuilds

**Add New Styles**:
1. Create new `.scss` file in appropriate subdirectory
2. Import in `app.scss`: `@import 'components/your-component';`

**Foundation Customization**:
- Modify `src/assets/scss/base/_settings.scss`
- Override Foundation variables before import

### JavaScript

**Add Custom JavaScript**:
1. Create new file in `src/assets/js/`
2. Will be automatically included (see config.yml:63)
3. Ensure it loads before `app.js`

**Add Third-Party Library**:
1. Install via Bower: `bower install package-name --save`
2. Add to `config.yml` JavaScript paths
3. Maintain proper load order

---

## Build Configuration (config.yml)

### Key Settings

**Port**: `8000` - Development server port

**Autoprefixer Compatibility** (config.yml:5-8):
- Last 2 versions
- IE >= 9
- iOS >= 7

**Paths** (config.yml:19-64):
- `dist`: Build output directory (`docs/`)
- `assets`: Static files to copy
- `sass`: Sass library paths
- `javascript`: JS files and load order

### Production Build

**Production Flag**: `--production`

**Production Optimizations**:
- CSS minification (cssnano)
- JavaScript uglification
- Image optimization (imagemin)
- No source maps

---

## Important Notes for AI Assistants

### File Modification Guidelines

1. **Work in `src/` directory**: Never directly edit files in `docs/` - they are generated
2. **Data-driven content**: Update content in YAML files, not templates
3. **Build required**: Changes require rebuild to see in browser
4. **Preserve Handlebars syntax**: Maintain template delimiters `{{}}` carefully

### Common Pitfalls

1. **Editing compiled files**: `docs/` is regenerated on each build
2. **Missing build step**: Changes won't appear without running Gulp
3. **Bower dependencies**: Ensure `bower install` is run after package changes
4. **Image paths**: Use `{{root}}` helper for proper path resolution
5. **Panini caching**: Use `panini.refresh()` if templates don't update (Gulp handles this)

### Testing Changes

1. **Development**: Run `npm start` and edit source files
2. **Production build**: Test with `npm run build --production` before deployment
3. **Browser-Sync**: Automatically reloads on file changes

### Deployment

- **Target**: GitHub Pages
- **Source**: `docs/` directory
- **Process**:
  1. Run production build: `npm run build`
  2. Commit changes including `docs/`
  3. Push to repository
  4. GitHub Pages serves from `docs/` folder

### Version Control

**Commit Source Files**:
- All `src/` files
- Configuration files
- `docs/` directory (for GitHub Pages)

**Ignore**:
- `node_modules/`
- `bower_components/`
- `build/` (if exists)
- `.DS_Store`
- `*.swp`

### Code Quality

- **Sass**: Follow BEM or component-based naming
- **JavaScript**: ES2015 syntax preferred
- **Templates**: Keep logic minimal, use helpers for complex operations
- **Data**: YAML format with consistent indentation (2 spaces)

### Browser Support

Target browsers defined in config.yml:
- Modern browsers (last 2 versions)
- IE 9+
- iOS 7+

Foundation and Autoprefixer handle cross-browser compatibility.

---

## Helpful Commands Reference

```bash
# Development
npm start                    # Start dev server with watch
gulp                        # Same as npm start

# Building
npm run build               # Production build
gulp build --production     # Same as npm run build

# Dependencies
npm install                 # Install npm packages
bower install              # Install Bower components
npm update                 # Update npm packages
bower update              # Update Bower packages

# Git (assuming GitHub Pages setup)
git add .
git commit -m "Description"
git push origin main       # Or master, depending on default branch
```

---

## Architecture Patterns

### Separation of Concerns
- **Content** (data/): YAML files
- **Structure** (pages/, layouts/, partials/): Handlebars templates
- **Presentation** (assets/scss/): Sass stylesheets
- **Behavior** (assets/js/): JavaScript
- **Output** (docs/): Generated static site

### Template Hierarchy
```
Layout (default.html)
  └── Page (index.html)
        └── Partials (hero.hbs, experience.hbs, etc.)
              └── Data (site.yml, resume.yml, etc.)
```

### Build Pipeline
```
Source Files → Gulp Tasks → Compilation/Optimization → docs/ → Deployment
```

---

## Getting Help

- **Foundation Docs**: https://get.foundation/sites/docs/
- **Panini Docs**: https://github.com/foundation/panini
- **Handlebars Docs**: https://handlebarsjs.com/
- **Gulp Docs**: https://gulpjs.com/

---

## Changelog

When making significant changes, consider updating CHANGELOG.md to track project evolution.

---

*Last Updated: 2025-12-16*
*For: AI Assistant (Claude) Documentation*
