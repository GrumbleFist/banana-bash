# Banana Bash - Monkey Platformer Game

A side-scrolling platform game where a brave monkey must recover stolen bananas from various baddies across three challenging stages.

## Game Overview

**Banana Bash** is an HTML5 Canvas-based platformer game featuring:
- A monkey protagonist with 2 health points and 2 lives
- Three progressively difficult stages with unique enemies
- Collectible bananas scattered throughout each level
- Spike pits and other obstacles to navigate
- Multiple enemy types with different attack patterns

## How to Play

### Controls
- **WASD** or **Arrow Keys**: Move the monkey left/right
- **SPACE**: Jump
- **SPACE** (on menu screens): Start game or restart

### Objective
Navigate through three stages, avoid enemies and obstacles, collect bananas, and reach the cave at the end of each level to recover the stolen bananas.

### Health & Lives System
- The monkey starts with **2 health points** and **2 lives**
- Taking damage reduces health by 1 and triggers **2-second invulnerability**
- **Invulnerability Frames**: Monkey flashes during invulnerability period
- When health reaches 0, the monkey loses a life and restarts the current level
- When all lives are lost, it's Game Over
- Complete all three stages to achieve Victory!

## Game Stages

### Stage 1: Eagle's Domain
- **Enemy**: Eagle that flies at the top of the screen
- **Attack**: Drops eggs that fall toward the monkey
- **Obstacles**: Three sets of 3 spikes each (9 total spikes) spread across the level
- **Difficulty**: Beginner

### Stage 2: Snake's Lair
- **Enemy**: Snakes that jump randomly from ground positions
- **Attack**: Direct contact damage with unpredictable timing
- **Obstacles**: Nine snakes in three sets of 3, positioned under bananas
- **Collectibles**: Three bananas positioned above the snakes
- **Special**: Same layout as Stage 1 but with jumping snakes instead of spikes
- **Difficulty**: Intermediate

### Stage 3: Crocodile's Swamp
- **Enemy**: Crocodiles (170x56px) positioned on the ground with platforms above them
- **Attack**: Direct contact damage
- **Obstacles**: Three crocodiles with platforms above them and pushable boulders
- **Collectibles**: Three bananas positioned above the platforms
- **Special**: Boulder-pushing mechanics - push boulders off platforms onto crocodiles
- **Difficulty**: Expert

## Game Assets

The game includes the following visual assets (currently rendered as colored rectangles with basic shapes):

### Character Assets
- **monkey.png** (50x50px) - The main character, brown with black eyes and mouth
- **eagle.png** (60x40px) - Flying enemy with brown body and orange beak
- **snake.png** (50x50px) - Green snake with red tongue and body patterns
- **crocodile.png** (170x56px) - Dark green crocodile with white teeth, elongated for Stage 3

### Collectible Assets
- **banana.png** (25x35px) - Golden banana with brown tip
- **egg.png** (20x20px) - White egg with subtle shell pattern

### Environment Assets
- **spike.png** (40x40px) - Red triangular spikes on brown base, 100% taller
- **tree.png** (50x50px) - Green tree with brown trunk and layered leaves
- **cave.png** (80x60px) - Brown cave entrance with black opening
- **platform.png** (100x20px) - Brown wooden platform with texture
- **boulder.png** (30x30px) - Gray boulder for Stage 3 pushing mechanics

### UI Assets
- **heart.png** (20x20px) - Red heart shape for health display

### Background Assets
- **background_sky.png** (800x400px) - Sky gradient with white clouds
- **background_ground.png** (800x100px) - Brown ground with green grass and texture
- **background_layer.png** (800x400px) - Additional background layer for Stage 1 only
- **jungle_background.png** (800x400px) - Jungle-themed background for Stage 2
- **waterfall_background.png** (800x400px) - Waterfall-themed background for Stage 3
- **sun.png** (100x100px) - Happy sun with rays and face
- **clouds.png** (300x150px) - Multiple fluffy white clouds

## File Structure

```
Banana Bash/
├── index.html              # Main game HTML file
├── game.js                 # Core game logic and mechanics
├── create_assets.html      # Asset creation tool (browser-based)
├── create_simple_assets.html # Simple asset generator
├── generate_assets.js      # Node.js asset generator script
├── package.json            # Project dependencies and scripts
├── assets/                 # Directory for PNG assets
│   ├── monkey.png
│   ├── eagle.png
│   ├── snake.png
│   ├── crocodile.png
│   ├── banana.png
│   ├── egg.png
│   ├── spike.png
│   ├── tree.png
│   ├── cave.png
│   ├── platform.png
│   ├── heart.png
│   ├── background_sky.png
│   ├── background_ground.png
│   ├── background_layer.png
│   ├── jungle_background.png
│   ├── waterfall_background.png
│   ├── boulder.png
│   ├── sun.png
│   └── clouds.png
└── README.md               # This documentation file
```

## Installation & Setup

### Option 1: Direct Browser Play
1. Download all files to a local directory
2. Open `index.html` in a web browser
3. Start playing immediately!

### Option 2: Local Server (Recommended)
1. Install Python (if not already installed)
2. Navigate to the game directory in terminal/command prompt
3. Run: `python -m http.server 8000`
4. Open browser and go to: `http://localhost:8000`

### Option 3: Node.js Asset Generation
1. Install Node.js
2. Run: `npm install` to install dependencies
3. Run: `npm run generate-assets` to create PNG assets
4. Open `index.html` in browser

## Asset Creation Tools

### Browser-Based Asset Creator
- Open `create_assets.html` in a web browser
- View all game assets with detailed drawings
- Click "Download All Assets" to save PNG files
- Assets are generated using HTML5 Canvas

### Simple Asset Generator
- Open `create_simple_assets.html` in a web browser
- Automatically downloads basic colored rectangle assets
- Quick way to get placeholder assets for testing

### Node.js Asset Generator
- Requires Node.js and canvas package
- Run `node generate_assets.js` to generate all assets
- Creates high-quality PNG files in the assets directory

## Recent Updates

### Gameplay Enhancements (Latest)
- **Invulnerability System**: 2-second invulnerability with flashing effect after taking damage
- **Improved Damage System**: Single heart loss instead of instant death
- **Stage 2 Redesign**: Replaced with Stage 1 layout using jumping snakes instead of spikes
- **Stage 3 Redesign**: Crocodiles with platforms and pushable boulders
- **Snake AI**: Random jumping behavior with 1-3 second intervals
- **Boulder Mechanics**: Push boulders off platforms onto crocodiles
- **Enhanced Spikes**: 100% taller spikes (40px height) with triangular appearance
- **Background Layer**: Reintroduced background_layer.png for Stage 1 visual enhancement
- **Monkey Direction Flipping**: Monkey image flips when changing direction

### Visual Enhancements
- **Tree Assets**: Added beautiful tree on starting platform with layered green leaves
- **Sun & Clouds**: Happy sun with rays and multiple fluffy clouds across all levels
- **Enhanced Ground**: Made ground 50% taller (45px height) for better visual presence
- **Expanded Background**: Sky background 50% larger to prevent edge gaps
- **Improved Character Sizes**: All characters and enemies are larger for better visibility
- **Stage 1 Spike Layout**: Three sets of 3 spikes each, spread strategically across the level
- **Stage-Specific Backgrounds**: Jungle background for Stage 2, waterfall background for Stage 3
- **Crocodile Size Optimization**: Final size 170x56px for optimal gameplay balance

### Technical Improvements
- **Asset Loading**: Updated to include all visual elements (19 total assets)
- **Collision Detection**: Dual system - standard AABB for platforms, tight collision for enemies
- **Rendering Optimization**: Enhanced background rendering with proper scaling
- **Visual Polish**: Professional appearance with atmospheric elements
- **Invulnerability Mechanics**: Timer-based system with visual feedback
- **Boulder Physics**: Gravity, platform collision, and pushing mechanics
- **Stage-Specific Rendering**: Different backgrounds and mechanics per stage

## Game Features

### Core Mechanics
- **Physics**: Gravity, jumping, collision detection
- **Health System**: Damage tracking with invulnerability frames and visual feedback
- **Lives System**: Level restart on health depletion
- **Progressive Difficulty**: Each stage increases in challenge
- **Collectibles**: Bananas to collect for bonus points
- **Invulnerability System**: 2-second protection with flashing effect after damage

### Visual Elements
- **Menu System**: Start screen, game over, and victory screens
- **UI Display**: Health hearts, lives counter, stage indicator
- **Enemy AI**: Different movement patterns for each enemy type (eagle drops eggs, snakes jump randomly)
- **Platform Mechanics**: Ground platforms and floating platforms
- **Atmospheric Elements**: Sun, clouds, and trees for enhanced visuals
- **Enhanced Ground**: 50% taller ground platforms (45px height) for better visual presence
- **Expanded Background**: 50% larger sky background to prevent edge gaps
- **Stage-Specific Backgrounds**: Background layer for Stage 1, clean backgrounds for Stages 2-3

### Audio (Future Enhancement)
- Background music for each stage
- Sound effects for jumping, collecting, and damage
- Victory and game over music

## Technical Details

### Technologies Used
- **HTML5 Canvas**: For rendering graphics and game loop
- **JavaScript ES6+**: Modern JavaScript features and classes
- **CSS3**: Styling and layout
- **Node.js**: Optional asset generation (with canvas package)

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance
- 60 FPS game loop using requestAnimationFrame
- Efficient collision detection using AABB (Axis-Aligned Bounding Box)
- Optimized rendering with minimal redraws

## Future Enhancements

### Planned Features
- **Sound Effects**: Audio feedback for all game actions
- **Background Music**: Stage-specific music tracks
- **Power-ups**: Temporary abilities like invincibility or double jump
- **More Stages**: Additional levels with new enemies
- **Score System**: Points for bananas collected and enemies avoided
- **High Score**: Local storage for best times and scores
- **Mobile Support**: Touch controls for mobile devices

### Potential Additions
- **Boss Battles**: End-of-stage boss enemies
- **Secret Areas**: Hidden collectibles and bonus levels
- **Character Customization**: Different monkey skins
- **Level Editor**: Create custom stages
- **Multiplayer**: Co-op or competitive modes

## Development Notes

### Code Structure
- **Game Class**: Main game controller with state management
- **Modular Design**: Separate methods for different game systems
- **Event-Driven**: Input handling and game loop separation
- **Extensible**: Easy to add new enemies, stages, and features

### Asset Guidelines
- All assets are pixel-art style with simple shapes
- Consistent color palette for cohesive visual design
- Optimized sizes for web performance
- Transparent backgrounds where appropriate
- Enhanced character visibility with larger sizes
- Atmospheric elements (sun, clouds, trees) for immersive gameplay

## Credits

**Banana Bash** was created as a complete HTML5 platformer game featuring:
- Original game design and mechanics
- Custom JavaScript game engine
- Pixel-art style assets
- Progressive difficulty system
- Complete three-stage adventure

## License

This project is open source and available under the MIT License. Feel free to modify, distribute, and enhance the game!

---

**Enjoy playing Banana Bash! Help the monkey recover those stolen bananas! 🐒🍌**
