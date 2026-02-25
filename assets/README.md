# MHI Warehouse - Assets Directory

This directory contains all project assets organized by type.

## 📂 Directory Structure

### `/images`
- **MHI.webp** - Company logo (WebP format for optimal performance)
- Add other images and graphics here

### `/styles`
- **riverstone.css** - Main stylesheet with MHI corporate branding
  - Navy blue (#002E5D) and MHI red (#E60012) color scheme
  - Professional typography
  - Responsive navigation panel

### `/scripts`
- **menu_controls.js** - Navigation menu functionality
  - Camera animation controls
  - Area focus functions (Inbound, Storage, Cold, Outbound)
  - Verge3D integration

### `/models`
- **riverstone.gltf** - 3D warehouse model definition (GLTF format)
- **riverstone.bin** - Binary data for 3D model
- Contains all 3D scene data, meshes, materials, and animations

## 🎨 Asset Guidelines

### Images
- Use WebP format for photos and logos (better compression)
- PNG for graphics with transparency
- SVG for icons and simple graphics
- Keep file sizes optimized

### Styles
- Follow MHI brand guidelines
- Use CSS custom properties for colors
- Maintain responsive design principles
- Keep specificity low for maintainability

### Scripts
- Use ES6+ modern JavaScript
- Keep functions modular and reusable
- Comment complex logic
- Follow consistent naming conventions

### Models
- GLTF 2.0 format for 3D assets
- Optimize polygon count for web performance
- Use PBR materials when possible
- Include proper naming for objects (e.g., building_A_location)

## 📏 Best Practices

1. **Optimization** - Compress images, minify code for production
2. **Organization** - Keep related files together
3. **Naming** - Use descriptive, consistent file names
4. **Documentation** - Comment non-obvious implementations
5. **Version Control** - Track changes to assets

## 🔄 Updates

When updating assets:
- Test in multiple browsers
- Verify mobile responsiveness
- Check file paths in HTML/JS
- Update documentation if needed
