# Contributing to Color Palette Generator

Thank you for your interest in contributing to the Color Palette Generator! 🎨

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- Git
- A GitHub account

### Setup Development Environment

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub, then clone your fork
   git clone https://github.com/YOUR_USERNAME/color-palette-generator.git
   cd color-palette-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Create a new branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📝 Development Guidelines

### Code Style
- Use ES6+ features
- Follow Vue 3 Composition API patterns
- Use SCSS for styling
- Keep components small and focused
- Write descriptive commit messages

### File Structure
```
src/
├── components/     # Vue components
├── styles/        # SCSS files
├── utils/         # Utility functions
└── ...
```

### Naming Conventions
- **Components**: PascalCase (`ColorCard.vue`)
- **Files**: camelCase (`colorUtils.js`)
- **CSS Classes**: kebab-case (`color-card`)
- **Variables**: camelCase (`primaryColor`)

## 🐛 Reporting Issues

### Bug Reports
Include:
- Steps to reproduce
- Expected behavior
- Actual behavior
- Browser/OS information
- Screenshots if applicable

### Feature Requests
Include:
- Clear description
- Use case examples
- Mockups/wireframes if applicable

## 🔧 Pull Request Process

1. **Ensure your code follows the style guidelines**
2. **Test your changes thoroughly**
3. **Update documentation if needed**
4. **Write a clear PR description**
5. **Link related issues**

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Tested locally
- [ ] All existing tests pass
- [ ] Added new tests if applicable

## Screenshots
If applicable, add screenshots
```

## 🎨 Contributing Ideas

### Easy First Contributions
- Fix typos in documentation
- Add new color generation algorithms
- Improve responsive design
- Add accessibility features

### Medium Complexity
- Add new export formats (CSS, SASS, etc.)
- Implement color harmony rules
- Add keyboard shortcuts
- Create color picker integration

### Advanced Features
- Add user accounts and saved palettes
- Implement API integration
- Add collaborative features
- Create browser extension

## 🧪 Testing

```bash
# Run linting
npm run lint

# Fix auto-fixable issues
npm run lint --fix

# Format code
npm run format

# Build for production
npm run build
```

## 📞 Questions?

- Open a [Discussion](https://github.com/f1ss1on/color-palette-generator/discussions)
- Create an [Issue](https://github.com/f1ss1on/color-palette-generator/issues)
- Contact [@f1ss1on](https://github.com/f1ss1on)

## 🎉 Recognition

Contributors will be:
- Added to the README contributors section
- Mentioned in release notes for significant contributions
- Invited to be maintainers for outstanding contributions

Thank you for making this project better! 🙏