# Website Plan: Doubly Ruled Quadric Surfaces in Architecture

## Tech Stack Recommendation

### Primary Choice: **Next.js with TypeScript**
- **Framework**: Next.js (React-based)
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for modern, responsive design
- **Math Rendering**: KaTeX for mathematical equations
- **3D Visualization**: Three.js for interactive 3D models
- **Animations**: Framer Motion for smooth transitions

### Why This Stack?
1. **SEO-friendly**: Next.js provides excellent SEO with server-side rendering
2. **Performance**: Built-in optimization and fast loading
3. **Interactive Elements**: Easy integration of 3D visualizations and animations
4. **Mathematical Content**: Excellent support for LaTeX/KaTeX rendering
5. **Responsive Design**: Tailwind CSS ensures mobile-first approach
6. **Scalability**: Easy to add new sections and features

## Site Structure

### 1. Homepage (`/`)
**Hero Section**
- Striking visual with animated 3D model of a hyperboloid
- Title: "Doubly Ruled Quadric Surfaces in Architecture"
- Subtitle: "Where Mathematics Meets Structural Beauty"
- Navigation to main sections

**Quick Overview**
- Brief introduction to doubly ruled surfaces
- Visual preview of architectural examples
- Call-to-action buttons to explore sections

### 2. Mathematical Foundation (`/mathematics`)
**2.1 Introduction to Doubly Ruled Surfaces**
- Definition and basic properties
- Interactive visualization showing ruling lines
- Mathematical significance

**2.2 Hyperboloid of One Sheet (`/mathematics#hyperboloid`)**
- Canonical equation: $\frac{x^2}{a^2} + \frac{y^2}{b^2} - \frac{z^2}{c^2} = 1$
- Interactive 3D model with adjustable parameters
- Properties and ruling families
- Tangent plane visualization

**2.3 Hyperbolic Paraboloid (`/mathematics#paraboloid`)**
- Equation: $\frac{x^2}{a^2} - \frac{y^2}{b^2} = z$
- "Saddle shape" visualization
- Cross-sections and ruling lines
- Interactive parameter adjustment

### 3. Architectural Applications (`/architecture`)
**3.1 Structural Advantages**
- Why architects choose these surfaces
- Engineering benefits (load distribution, material efficiency)
- Construction feasibility with straight beams

**3.2 Aesthetic Appeal**
- Visual impact and modern design
- Light and shadow effects
- Integration with landscape

### 4. Case Studies (`/case-studies`)
**4.1 Hyperbolic Paraboloid Buildings**
- **Predeal Railway Station, Romania** (`/case-studies/predeal`)
  - Historical context (1962-1968)
  - Architects: Nicolae Mincu & Mircea Mihăilescu
  - Asymmetric hyperbolic paraboloid roof
  - Photo gallery and technical details
  
- **Scotiabank Saddledome, Calgary** (`/case-studies/saddledome`)
  - Sports arena architecture
  - Roof structure analysis
  - Engineering challenges and solutions

**4.2 Hyperboloid Buildings**
- **Kobe Port Tower, Japan** (`/case-studies/kobe-tower`)
  - 90-meter observation tower
  - Structural efficiency at height
  - Load-bearing analysis
  
- **Sagrada Família, Barcelona** (`/case-studies/sagrada-familia`)
  - Antoni Gaudí's innovative use
  - Hyperboloidal vaults and windows
  - Acoustic properties
  - Construction timeline and techniques

### 5. Famous Architects (`/architects`)
**5.1 Antoni Gaudí (1852-1926)**
- Biography and architectural philosophy
- Integration of natural and geometric forms
- Hyperboloidal structures in Sagrada Família
- Innovation timeline (especially post-1914)

**5.2 Modern Architects**
- Nicolae Mincu and the Predeal Station
- Contemporary applications
- Future trends in geometric architecture

### 6. Interactive Features (`/interactive`)
**6.1 3D Model Explorer**
- Adjustable parameters for both surfaces
- Real-time equation updates
- Ruling line visualization
- Cross-section analysis

**6.2 Virtual Building Tour**
- 360° views of featured buildings
- Architectural detail highlights
- Structural analysis overlays

**6.3 Design Your Own**
- Simple tool to create hyperbolic paraboloid roofs
- Parameter adjustment interface
- Export/share functionality

### 7. Resources (`/resources`)
**7.1 Mathematical References**
- Detailed derivations
- Additional reading materials
- Academic papers and sources

**7.2 Architectural Resources**
- Building plans and technical drawings
- Construction techniques
- Material considerations

**7.3 Bibliography**
- All sources from referat.md
- Additional curated resources
- Links to museums and architectural sites

## Technical Implementation Details

### 3D Visualizations
```javascript
// Example Three.js setup for hyperboloid
const geometry = new THREE.ParametricGeometry(
  hyperboloidFunction, 
  50, 50
);
const material = new THREE.MeshPhongMaterial({
  color: 0x4a90e2,
  transparent: true,
  opacity: 0.8
});
```

### Mathematical Rendering
- Use KaTeX for fast, beautiful math rendering
- Interactive equation editor for parameter changes
- Real-time updates of 3D models based on equation parameters

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Touch-friendly 3D controls
- Optimized loading for different devices

### Performance Optimization
- Lazy loading for 3D models
- Progressive image loading
- Code splitting for different sections

## Content Enhancement Suggestions

### Additional Sections to Consider
1. **Engineering Analysis**
   - Stress distribution patterns
   - Material efficiency calculations
   - Comparison with traditional structures

2. **Construction Techniques**
   - Formwork design for curved surfaces
   - Modern construction methods
   - Cost analysis

3. **Future Applications**
   - Emerging architectural trends
   - Sustainable design considerations
   - Smart building integration

### Interactive Elements
1. **Augmented Reality Preview**
   - View structures in real environment
   - Scale comparison tools

2. **Timeline Visualization**
   - Historical development of these architectural forms
   - Interactive timeline with key buildings

3. **Quiz Section**
   - Test understanding of mathematical concepts
   - Architectural identification challenges