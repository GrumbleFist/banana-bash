// Banana Bash - Monkey Platformer Game
class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = 800;
        this.height = 400;
        
        // Game state
        this.gameState = 'loading'; // loading, menu, levelSelect, playing, gameOver, victory
        this.currentStage = 1;
        this.maxStages = 3;
        this.testMode = true; // Set to false for final release
        
        // Image assets
        this.images = {};
        this.imagesLoaded = 0;
        this.totalImages = 19;
        
        // Player
        this.monkey = {
            x: 50,
            y: 300,
            width: 50,
            height: 50,
            velocityX: 0,
            velocityY: 0,
            speed: 6,
            jumpPower: 15,
            onGround: false,
            health: 2,
            maxHealth: 2,
            lives: 2,
            maxLives: 2,
            invulnerable: false,
            invulnerableTime: 0,
            flashTime: 0
        };
        
        // Game objects
        this.platforms = [];
        this.baddies = [];
        this.projectiles = [];
        this.collectibles = [];
        this.spikes = [];
        this.boulders = [];
        
        // Input handling
        this.keys = {};
        this.touchControls = {
            joystickActive: false,
            joystickX: 0,
            joystickY: 0,
            joystickCenterX: 0,
            joystickCenterY: 0,
            jumpPressed: false
        };
        this.setupInput();
        
        // Game loop
        this.lastTime = 0;
        this.gameLoop = this.gameLoop.bind(this);
        
        // Initialize game
        this.loadImages();
    }
    
    loadImages() {
        const imageFiles = [
            'monkey', 'eagle', 'snake', 'crocodile', 'banana', 'egg', 
            'spike', 'tree', 'cave', 'platform', 'heart', 'boulder',
            'background_sky', 'background_ground', 'background_layer', 'jungle_background', 'waterfall_background', 'sun', 'clouds'
        ];
        
        imageFiles.forEach(filename => {
            const img = new Image();
            img.onload = () => {
                this.imagesLoaded++;
                if (this.imagesLoaded === this.totalImages) {
                    this.init();
                }
            };
            img.onerror = () => {
                this.imagesLoaded++;
                if (this.imagesLoaded === this.totalImages) {
                    this.init();
                }
            };
            img.src = `assets/${filename}.png`;
            this.images[filename] = img;
        });
        
        // Fallback: if no images load within 3 seconds, start the game anyway
        setTimeout(() => {
            if (this.imagesLoaded < this.totalImages) {
                this.imagesLoaded = this.totalImages;
                this.init();
            }
        }, 3000);
    }
    
    setupInput() {
        // Keyboard input
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
        
        // Touch input for mobile
        this.setupTouchControls();
    }
    
    setupTouchControls() {
        const joystick = document.getElementById('virtualJoystick');
        const joystickKnob = document.getElementById('joystickKnob');
        const jumpButton = document.getElementById('jumpButton');
        
        if (!joystick || !joystickKnob || !jumpButton) return;
        
        // Get joystick center position
        const joystickRect = joystick.getBoundingClientRect();
        this.touchControls.joystickCenterX = joystickRect.left + joystickRect.width / 2;
        this.touchControls.joystickCenterY = joystickRect.top + joystickRect.height / 2;
        
        // Joystick touch events
        joystick.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.touchControls.joystickActive = true;
        });
        
        joystick.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (!this.touchControls.joystickActive) return;
            
            const touch = e.touches[0];
            const deltaX = touch.clientX - this.touchControls.joystickCenterX;
            const deltaY = touch.clientY - this.touchControls.joystickCenterY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            const maxDistance = 35; // Half of joystick radius
            
            if (distance <= maxDistance) {
                this.touchControls.joystickX = deltaX;
                this.touchControls.joystickY = deltaY;
            } else {
                // Clamp to joystick boundary
                const angle = Math.atan2(deltaY, deltaX);
                this.touchControls.joystickX = Math.cos(angle) * maxDistance;
                this.touchControls.joystickY = Math.sin(angle) * maxDistance;
            }
            
            // Update knob position
            joystickKnob.style.transform = `translate(calc(-50% + ${this.touchControls.joystickX}px), calc(-50% + ${this.touchControls.joystickY}px))`;
        });
        
        joystick.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.touchControls.joystickActive = false;
            this.touchControls.joystickX = 0;
            this.touchControls.joystickY = 0;
            joystickKnob.style.transform = 'translate(-50%, -50%)';
        });
        
        // Jump button events
        jumpButton.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.touchControls.jumpPressed = true;
        });
        
        jumpButton.addEventListener('touchend', (e) => {
            e.preventDefault();
            this.touchControls.jumpPressed = false;
        });
        
        // Mouse events for desktop testing
        joystick.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.touchControls.joystickActive = true;
        });
        
        joystick.addEventListener('mousemove', (e) => {
            e.preventDefault();
            if (!this.touchControls.joystickActive) return;
            
            const deltaX = e.clientX - this.touchControls.joystickCenterX;
            const deltaY = e.clientY - this.touchControls.joystickCenterY;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            const maxDistance = 35;
            
            if (distance <= maxDistance) {
                this.touchControls.joystickX = deltaX;
                this.touchControls.joystickY = deltaY;
            } else {
                const angle = Math.atan2(deltaY, deltaX);
                this.touchControls.joystickX = Math.cos(angle) * maxDistance;
                this.touchControls.joystickY = Math.sin(angle) * maxDistance;
            }
            
            joystickKnob.style.transform = `translate(calc(-50% + ${this.touchControls.joystickX}px), calc(-50% + ${this.touchControls.joystickY}px))`;
        });
        
        joystick.addEventListener('mouseup', (e) => {
            e.preventDefault();
            this.touchControls.joystickActive = false;
            this.touchControls.joystickX = 0;
            this.touchControls.joystickY = 0;
            joystickKnob.style.transform = 'translate(-50%, -50%)';
        });
        
        jumpButton.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.touchControls.jumpPressed = true;
        });
        
        jumpButton.addEventListener('mouseup', (e) => {
            e.preventDefault();
            this.touchControls.jumpPressed = false;
        });
    }
    
    init() {
        this.gameState = this.testMode ? 'levelSelect' : 'menu';
        this.setupStage(this.currentStage);
        this.gameLoop(0);
    }
    
    startLevel() {
        this.gameState = 'playing';
        this.monkey.health = this.monkey.maxHealth;
        this.monkey.lives = this.monkey.maxLives;
        this.monkey.invulnerable = false;
        this.monkey.invulnerableTime = 0;
        this.monkey.flashTime = 0;
        this.setupStage(this.currentStage);
    }
    
    setupStage(stage) {
        // Clear previous stage objects
        this.platforms = [];
        this.baddies = [];
        this.projectiles = [];
        this.collectibles = [];
        this.spikes = [];
        this.boulders = [];
        
        // Reset monkey position (on ground since no starting platform)
        this.monkey.x = 50;
        this.monkey.y = this.height - 45 - this.monkey.height; // Feet on ground level
        this.monkey.velocityX = 0;
        this.monkey.velocityY = 0;
        this.monkey.onGround = false;
        
        // Create ground platform (50% bigger - 45px height)
        if (stage !== 3) {
            this.platforms.push({
                x: 0,
                y: this.height - 45,
                width: this.width,
                height: 45
            });
        } else {
            // Stage 3: invisible floor to prevent falling
            this.platforms.push({
                x: 0,
                y: this.height - 10,
                width: this.width,
                height: 10,
                invisible: true
            });
        }
        
        // Starting tree platform removed for easier banana collection
        
        // Create cave finish line
        this.platforms.push({
            x: this.width - 100,
            y: this.height - 45,
            width: 100,
            height: 45
        });
        
        if (stage === 1) {
            this.setupStage1();
        } else if (stage === 2) {
            this.setupStage2();
        } else if (stage === 3) {
            this.setupStage3();
        }
    }
    
    setupStage1() {
        // Add three sets of 3 spikes each, spread across the map
        // First set of 3 spikes (early in level) - closer together, 100% taller, embedded in ground
        this.spikes.push({ x: 150, y: this.height - 45 - 20, width: 40, height: 40 });
        this.spikes.push({ x: 170, y: this.height - 45 - 20, width: 40, height: 40 });
        this.spikes.push({ x: 190, y: this.height - 45 - 20, width: 40, height: 40 });
        
        // Second set of 3 spikes (middle of level) - closer together, 100% taller, embedded in ground
        this.spikes.push({ x: 350, y: this.height - 45 - 20, width: 40, height: 40 });
        this.spikes.push({ x: 370, y: this.height - 45 - 20, width: 40, height: 40 });
        this.spikes.push({ x: 390, y: this.height - 45 - 20, width: 40, height: 40 });
        
        // Third set of 3 spikes (near the end) - closer together, 100% taller, embedded in ground
        this.spikes.push({ x: 550, y: this.height - 45 - 20, width: 40, height: 40 });
        this.spikes.push({ x: 570, y: this.height - 45 - 20, width: 40, height: 40 });
        this.spikes.push({ x: 590, y: this.height - 45 - 20, width: 40, height: 40 });
        
        // Add eagle baddie (keep large)
        this.baddies.push({
            x: 300,
            y: 50,
            width: 60,
            height: 40,
            type: 'eagle',
            velocityX: 2.5,
            velocityY: 0,
            lastEggDrop: 0,
            eggDropInterval: 2000
        });
        
        // Add bananas at monkey's jump height for perfect collection
        this.collectibles.push({ x: 165, y: this.height - 45 - this.monkey.height - 60, width: 25, height: 35, type: 'banana' });
        this.collectibles.push({ x: 365, y: this.height - 45 - this.monkey.height - 60, width: 25, height: 35, type: 'banana' });
        this.collectibles.push({ x: 565, y: this.height - 45 - this.monkey.height - 60, width: 25, height: 35, type: 'banana' });
    }
    
    setupStage2() {
        // Copy stage 1 layout but replace spikes with snakes
        
        // Add three sets of 3 snakes each, spread across the map (replacing spikes)
        // First set of 3 snakes (early in level) - under bananas, jump randomly
        this.baddies.push({
            x: 150,
            y: this.height - 45,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            type: 'snake',
            jumpTimer: 0,
            jumpInterval: 60 + Math.random() * 120 // Random jump every 1-3 seconds
        });
        this.baddies.push({
            x: 170,
            y: this.height - 45,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            type: 'snake',
            jumpTimer: 0,
            jumpInterval: 60 + Math.random() * 120
        });
        this.baddies.push({
            x: 190,
            y: this.height - 45,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            type: 'snake',
            jumpTimer: 0,
            jumpInterval: 60 + Math.random() * 120
        });
        
        // Second set of 3 snakes (middle of level) - under bananas, jump randomly
        this.baddies.push({
            x: 350,
            y: this.height - 45,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            type: 'snake',
            jumpTimer: 0,
            jumpInterval: 60 + Math.random() * 120
        });
        this.baddies.push({
            x: 370,
            y: this.height - 45,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            type: 'snake',
            jumpTimer: 0,
            jumpInterval: 60 + Math.random() * 120
        });
        this.baddies.push({
            x: 390,
            y: this.height - 45,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            type: 'snake',
            jumpTimer: 0,
            jumpInterval: 60 + Math.random() * 120
        });
        
        // Third set of 3 snakes (near the end) - under bananas, jump randomly
        this.baddies.push({
            x: 550,
            y: this.height - 45,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            type: 'snake',
            jumpTimer: 0,
            jumpInterval: 60 + Math.random() * 120
        });
        this.baddies.push({
            x: 570,
            y: this.height - 45,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            type: 'snake',
            jumpTimer: 0,
            jumpInterval: 60 + Math.random() * 120
        });
        this.baddies.push({
            x: 590,
            y: this.height - 45,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            type: 'snake',
            jumpTimer: 0,
            jumpInterval: 60 + Math.random() * 120
        });
        
        // Add eagle baddie (same as stage 1)
        this.baddies.push({
            x: 300,
            y: 50,
            width: 60,
            height: 40,
            type: 'eagle',
            velocityX: 2.5,
            velocityY: 0,
            lastEggDrop: 0,
            eggDropInterval: 2000
        });
        
        // Add bananas above the snakes (same positions as stage 1)
        this.collectibles.push({ x: 165, y: this.height - 45 - this.monkey.height - 60, width: 25, height: 35, type: 'banana' });
        this.collectibles.push({ x: 365, y: this.height - 45 - this.monkey.height - 60, width: 25, height: 35, type: 'banana' });
        this.collectibles.push({ x: 565, y: this.height - 45 - this.monkey.height - 60, width: 25, height: 35, type: 'banana' });
    }
    
    setupStage3() {
        // Copy stage 1 layout but replace spikes with crocodiles, platforms, and boulders
        
        // Add three crocodiles in the same positions as stage 1 spikes (50% longer - 170x56px)
        this.baddies.push({
            x: 150,
            y: this.height - 56,
            width: 170,
            height: 56,
            velocityX: 0,
            velocityY: 0,
            type: 'crocodile'
        });
        this.baddies.push({
            x: 350,
            y: this.height - 56,
            width: 170,
            height: 56,
            velocityX: 0,
            velocityY: 0,
            type: 'crocodile'
        });
        this.baddies.push({
            x: 550,
            y: this.height - 56,
            width: 170,
            height: 56,
            velocityX: 0,
            velocityY: 0,
            type: 'crocodile'
        });
        
        // Add platforms above the front half of each crocodile (200% longer)
        this.platforms.push({ x: 150, y: this.height - 120, width: 80, height: 15 });
        this.platforms.push({ x: 350, y: this.height - 120, width: 80, height: 15 });
        this.platforms.push({ x: 550, y: this.height - 120, width: 80, height: 15 });
        
        // Add boulders on the right side of each platform
        this.boulders.push({
            x: 190,
            y: this.height - 140,
            width: 30,
            height: 30,
            velocityX: 0,
            velocityY: 0,
            onPlatform: true,
            platformX: 150,
            platformWidth: 80
        });
        this.boulders.push({
            x: 390,
            y: this.height - 140,
            width: 30,
            height: 30,
            velocityX: 0,
            velocityY: 0,
            onPlatform: true,
            platformX: 350,
            platformWidth: 80
        });
        this.boulders.push({
            x: 590,
            y: this.height - 140,
            width: 30,
            height: 30,
            velocityX: 0,
            velocityY: 0,
            onPlatform: true,
            platformX: 550,
            platformWidth: 80
        });
        
        // Add eagle baddie (same as stage 1)
        this.baddies.push({
            x: 300,
            y: 50,
            width: 60,
            height: 40,
            type: 'eagle',
            velocityX: 2.5,
            velocityY: 0,
            lastEggDrop: 0,
            eggDropInterval: 2000
        });
        
        // Add bananas above the platforms (same positions as stage 1)
        this.collectibles.push({ x: 165, y: this.height - 45 - this.monkey.height - 60, width: 25, height: 35, type: 'banana' });
        this.collectibles.push({ x: 365, y: this.height - 45 - this.monkey.height - 60, width: 25, height: 35, type: 'banana' });
        this.collectibles.push({ x: 565, y: this.height - 45 - this.monkey.height - 60, width: 25, height: 35, type: 'banana' });
    }
    
    update(deltaTime) {
        if (this.gameState === 'playing') {
            this.updateMonkey(deltaTime);
            this.updateBaddies(deltaTime);
            this.updateProjectiles(deltaTime);
            this.updateBoulders(deltaTime);
            this.checkCollisions();
            this.checkWinCondition();
        }
    }
    
    updateMonkey(deltaTime) {
        // Update invulnerability
        if (this.monkey.invulnerable) {
            this.monkey.invulnerableTime--;
            this.monkey.flashTime++;
            
            if (this.monkey.invulnerableTime <= 0) {
                this.monkey.invulnerable = false;
                this.monkey.flashTime = 0;
            }
        }
        
        // Handle input - Keyboard and Touch
        let leftPressed = this.keys['KeyA'] || this.keys['ArrowLeft'];
        let rightPressed = this.keys['KeyD'] || this.keys['ArrowRight'];
        let jumpPressed = this.keys['KeyW'] || this.keys['ArrowUp'] || this.keys['Space'];
        
        // Touch controls
        if (this.touchControls.joystickActive) {
            const joystickThreshold = 10; // Minimum movement to register
            if (this.touchControls.joystickX < -joystickThreshold) {
                leftPressed = true;
            } else if (this.touchControls.joystickX > joystickThreshold) {
                rightPressed = true;
            }
        }
        
        if (this.touchControls.jumpPressed) {
            jumpPressed = true;
        }
        
        // Apply movement
        if (leftPressed) {
            this.monkey.velocityX = -this.monkey.speed;
        } else if (rightPressed) {
            this.monkey.velocityX = this.monkey.speed;
        } else {
            this.monkey.velocityX = 0;
        }
        
        if (jumpPressed && this.monkey.onGround) {
            this.monkey.velocityY = -this.monkey.jumpPower;
            this.monkey.onGround = false;
        }
        
        // Apply gravity
        this.monkey.velocityY += 0.8;
        
        // Update position
        this.monkey.x += this.monkey.velocityX;
        this.monkey.y += this.monkey.velocityY;
        
        // Keep monkey in bounds
        if (this.monkey.x < 0) this.monkey.x = 0;
        if (this.monkey.x + this.monkey.width > this.width) {
            this.monkey.x = this.width - this.monkey.width;
        }
        
        // Check platform collisions
        this.monkey.onGround = false;
        for (let platform of this.platforms) {
            if (this.checkCollision(this.monkey, platform)) {
                if (this.monkey.velocityY > 0 && this.monkey.y < platform.y) {
                    this.monkey.y = platform.y - this.monkey.height;
                    this.monkey.velocityY = 0;
                    this.monkey.onGround = true;
                }
            }
        }
        
        // Check boulder collisions - allow pushing but prevent phasing through
        for (let boulder of this.boulders) {
            if (this.checkCollision(this.monkey, boulder)) {
                // Only push monkey back if boulder can't be pushed
                if (!boulder.onPlatform || this.monkey.velocityX === 0) {
                    // Push monkey back from boulder
                    if (this.monkey.velocityX > 0) { // Moving right
                        this.monkey.x = boulder.x - this.monkey.width;
                    } else if (this.monkey.velocityX < 0) { // Moving left
                        this.monkey.x = boulder.x + boulder.width;
                    }
                    this.monkey.velocityX = 0;
                }
            }
        }
        
        // Keep monkey above ground level
        if (this.monkey.y > this.height - 45 - this.monkey.height) {
            this.monkey.y = this.height - 45 - this.monkey.height;
            this.monkey.velocityY = 0;
            this.monkey.onGround = true;
        }
        
        // Check if monkey falls off screen (safety check)
        if (this.monkey.y > this.height) {
            this.takeDamage();
        }
    }
    
    updateBaddies(deltaTime) {
        for (let baddie of this.baddies) {
            if (baddie.type === 'eagle') {
                // Eagle flies back and forth
                baddie.x += baddie.velocityX;
                if (baddie.x <= 100 || baddie.x >= this.width - 150) {
                    baddie.velocityX *= -1;
                }
                
                // Drop eggs
                if (Date.now() - baddie.lastEggDrop > baddie.eggDropInterval) {
                    this.projectiles.push({
                        x: baddie.x + baddie.width / 2,
                        y: baddie.y + baddie.height,
                        width: 20,
                        height: 20,
                        velocityX: 0,
                        velocityY: 4,
                        type: 'egg'
                    });
                    baddie.lastEggDrop = Date.now();
                }
            } else if (baddie.type === 'snake') {
                // Snake jumps randomly from ground position
                baddie.jumpTimer++;
                
                if (baddie.jumpTimer >= baddie.jumpInterval) {
                    // Jump up
                    baddie.velocityY = -8; // Jump power
                    baddie.jumpTimer = 0;
                    baddie.jumpInterval = 60 + Math.random() * 120; // Random next jump
                }
                
                // Apply gravity to snake
                baddie.velocityY += 0.5;
                baddie.y += baddie.velocityY;
                
                // Keep snake on ground level
                if (baddie.y > this.height - 45) {
                    baddie.y = this.height - 45;
                    baddie.velocityY = 0;
                }
            } else if (baddie.type === 'crocodile') {
                // Crocodile moves back and forth on platform
                baddie.x += baddie.velocityX;
                if (baddie.platformStart && baddie.platformEnd) {
                    if (baddie.x <= baddie.platformStart || baddie.x + baddie.width >= baddie.platformEnd) {
                        baddie.velocityX *= -1;
                    }
                } else {
                    if (baddie.x <= 200 || baddie.x >= this.width - 250) {
                        baddie.velocityX *= -1;
                    }
                }
            }
        }
    }
    
    updateProjectiles(deltaTime) {
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            let projectile = this.projectiles[i];
            projectile.x += projectile.velocityX;
            projectile.y += projectile.velocityY;
            
            // Remove projectiles that go off screen
            if (projectile.y > this.height || projectile.x < 0 || projectile.x > this.width) {
                this.projectiles.splice(i, 1);
            }
        }
    }
    
    updateBoulders(deltaTime) {
        for (let boulder of this.boulders) {
            // Apply gravity to boulders
            boulder.velocityY += 0.8;
            boulder.y += boulder.velocityY;
            
            // Check if boulder is on a platform
            let onPlatform = false;
            for (let platform of this.platforms) {
                if (boulder.x + boulder.width > platform.x && 
                    boulder.x < platform.x + platform.width &&
                    boulder.y + boulder.height >= platform.y &&
                    boulder.y + boulder.height <= platform.y + 20) {
                    boulder.y = platform.y - boulder.height;
                    boulder.velocityY = 0;
                    onPlatform = true;
                    break;
                }
            }
            
            // Check if boulder hits ground
            if (boulder.y > this.height - 45 - boulder.height) {
                boulder.y = this.height - 45 - boulder.height;
                boulder.velocityY = 0;
                onPlatform = false;
            }
            
            boulder.onPlatform = onPlatform;
        }
    }
    
    checkCollisions() {
        // Check spike collisions (tight collision)
        for (let spike of this.spikes) {
            if (this.checkCollisionTight(this.monkey, spike)) {
                this.takeDamage();
            }
        }
        
        // Check projectile collisions (tight collision)
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            let projectile = this.projectiles[i];
            if (this.checkCollisionTight(this.monkey, projectile)) {
                this.takeDamage();
                this.projectiles.splice(i, 1);
            }
        }
        
        // Check baddie collisions (tight collision)
        for (let baddie of this.baddies) {
            if (this.checkCollisionTight(this.monkey, baddie)) {
                this.takeDamage();
            }
        }
        
        // Check collectible collisions
        for (let i = this.collectibles.length - 1; i >= 0; i--) {
            let collectible = this.collectibles[i];
            if (this.checkCollision(this.monkey, collectible)) {
                this.collectibles.splice(i, 1);
                // Could add score or other effects here
            }
        }
        
        // Check boulder collisions and pushing
        for (let boulder of this.boulders) {
            if (this.checkCollision(this.monkey, boulder)) {
                // Check if monkey is pushing the boulder
                if (this.monkey.velocityX !== 0 && boulder.onPlatform) {
                    // Push boulder in the direction monkey is moving
                    boulder.velocityX = this.monkey.velocityX * 0.5; // Slower than monkey
                    boulder.x += boulder.velocityX;
                    
                    // Check if boulder falls off platform
                    if (boulder.x < boulder.platformX || boulder.x + boulder.width > boulder.platformX + boulder.platformWidth) {
                        boulder.onPlatform = false;
                    }
                }
            }
        }
    }
    
    checkCollision(rect1, rect2) {
        // Standard collision detection for platforms, tighter for enemies/obstacles
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }
    
    checkCollisionTight(rect1, rect2) {
        // Tighter collision detection with 2px buffer for enemies and obstacles
        const buffer = 2;
        return rect1.x + buffer < rect2.x + rect2.width - buffer &&
               rect1.x + rect1.width - buffer > rect2.x + buffer &&
               rect1.y + buffer < rect2.y + rect2.height - buffer &&
               rect1.y + rect1.height - buffer > rect2.y + buffer;
    }
    
    takeDamage() {
        if (this.monkey.invulnerable) return;
        
        this.monkey.health--;
        this.monkey.invulnerable = true;
        this.monkey.invulnerableTime = 120; // 2 seconds at 60fps
        this.monkey.flashTime = 0;
        
        if (this.monkey.health <= 0) {
            this.monkey.lives--;
            if (this.monkey.lives <= 0) {
                this.gameState = 'gameOver';
            } else {
                // Restart level
                this.monkey.health = this.monkey.maxHealth;
                this.startLevel();
            }
        }
    }
    
    checkWinCondition() {
        // Check if monkey reached the cave
        if (this.monkey.x + this.monkey.width >= this.width - 100) {
            this.currentStage++;
            if (this.currentStage > this.maxStages) {
                this.gameState = 'victory';
            } else {
                this.setupStage(this.currentStage);
            }
        }
    }
    
    render() {
        // Clear canvas
        this.ctx.fillStyle = '#87CEEB';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        if (this.imagesLoaded < this.totalImages) {
            this.renderLoading();
        } else if (this.gameState === 'menu') {
            this.renderMenu();
        } else if (this.gameState === 'levelSelect') {
            this.renderLevelSelect();
        } else if (this.gameState === 'playing') {
            this.renderGame();
        } else if (this.gameState === 'gameOver') {
            this.renderGameOver();
        } else if (this.gameState === 'victory') {
            this.renderVictory();
        }
    }
    
    renderLoading() {
        this.ctx.fillStyle = '#8B4513';
        this.ctx.font = '32px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Loading Banana Bash...', this.width / 2, this.height / 2 - 50);
        
        this.ctx.font = '18px Arial';
        this.ctx.fillText(`Loading assets: ${this.imagesLoaded}/${this.totalImages}`, this.width / 2, this.height / 2);
        
        // Draw loading bar
        const barWidth = 300;
        const barHeight = 20;
        const barX = (this.width - barWidth) / 2;
        const barY = this.height / 2 + 30;
        
        this.ctx.fillStyle = '#654321';
        this.ctx.fillRect(barX, barY, barWidth, barHeight);
        
        this.ctx.fillStyle = '#FFD700';
        const progress = this.imagesLoaded / this.totalImages;
        this.ctx.fillRect(barX, barY, barWidth * progress, barHeight);
        
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(barX, barY, barWidth, 2);
        this.ctx.fillRect(barX, barY + barHeight - 2, barWidth, 2);
        this.ctx.fillRect(barX, barY, 2, barHeight);
        this.ctx.fillRect(barX + barWidth - 2, barY, 2, barHeight);
    }
    
    renderMenu() {
        this.ctx.fillStyle = '#8B4513';
        this.ctx.font = '48px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('BANANA BASH', this.width / 2, 150);
        
        this.ctx.font = '24px Arial';
        this.ctx.fillText('Help the monkey recover stolen bananas!', this.width / 2, 200);
        
        this.ctx.font = '20px Arial';
        this.ctx.fillText('Press SPACE to start', this.width / 2, 250);
        
        // Draw monkey (keep larger)
        if (this.images.monkey) {
            this.ctx.drawImage(this.images.monkey, this.width / 2 - 25, 300, 50, 50);
        } else {
            this.ctx.fillStyle = '#8B4513';
            this.ctx.fillRect(this.width / 2 - 25, 300, 50, 50);
            this.ctx.fillStyle = '#FFD700';
            this.ctx.fillRect(this.width / 2 - 20, 305, 10, 10);
        }
    }
    
    renderLevelSelect() {
        this.ctx.fillStyle = '#8B4513';
        this.ctx.font = '36px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('TEST MODE - SELECT LEVEL', this.width / 2, 100);
        
        this.ctx.font = '20px Arial';
        this.ctx.fillText('Press 1, 2, or 3 to select a level', this.width / 2, 140);
        this.ctx.fillText('Press ESC to return to menu', this.width / 2, 170);
        
        // Draw level options
        const levelInfo = [
            { num: 1, name: 'Eagle\'s Domain', enemy: 'Eagle', desc: 'Flying enemy with egg attacks' },
            { num: 2, name: 'Snake\'s Lair', enemy: 'Snakes', desc: 'Platform enemies with collectibles' },
            { num: 3, name: 'Crocodile\'s Swamp', enemy: 'Crocodiles', desc: 'Multiple enemies, maximum difficulty' }
        ];
        
        levelInfo.forEach((level, index) => {
            const y = 220 + index * 50;
            
            // Level number
            this.ctx.fillStyle = '#8B4513';
            this.ctx.font = '24px Arial';
            this.ctx.fillText(`${level.num}. ${level.name}`, this.width / 2, y);
            
            // Level description
            this.ctx.fillStyle = '#654321';
            this.ctx.font = '16px Arial';
            this.ctx.fillText(`${level.enemy} - ${level.desc}`, this.width / 2, y + 25);
        });
        
        // Draw monkey (keep larger)
        if (this.images.monkey) {
            this.ctx.drawImage(this.images.monkey, this.width / 2 - 25, 350, 50, 50);
        } else {
            this.ctx.fillStyle = '#8B4513';
            this.ctx.fillRect(this.width / 2 - 25, 350, 50, 50);
        }
    }
    
    renderGame() {
        // Draw simple solid background for now - no background layers
        this.ctx.fillStyle = '#87CEEB';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        // Draw stage-specific backgrounds
        if (this.currentStage === 1 && this.images.background_layer) {
            // Draw background_layer for stage 1 covering full screen height
            this.ctx.drawImage(this.images.background_layer, 0, 0, this.width, this.height);
        } else if (this.currentStage === 2 && this.images.jungle_background) {
            // Draw jungle background for stage 2 covering full screen height
            this.ctx.drawImage(this.images.jungle_background, 0, 0, this.width, this.height);
        } else if (this.currentStage === 3 && this.images.waterfall_background) {
            // Draw waterfall background for stage 3 covering full screen height
            this.ctx.drawImage(this.images.waterfall_background, 0, 0, this.width, this.height);
        }
        
        // Draw middle layer - sun and clouds
        if (this.images.sun) {
            this.ctx.drawImage(this.images.sun, this.width - 100, 20, 60, 60);
        }
        if (this.images.clouds) {
            this.ctx.drawImage(this.images.clouds, 50, 30, 120, 60);
            this.ctx.drawImage(this.images.clouds, 200, 50, 100, 50);
            this.ctx.drawImage(this.images.clouds, 400, 25, 110, 55);
        }
        
        // Draw platforms
        for (let platform of this.platforms) {
            // Skip invisible platforms (like invisible floor)
            if (platform.invisible) {
                continue;
            }
            
            // Check if this is a ground platform (at the bottom of the screen)
            const isGroundPlatform = platform.y >= this.height - 45;
            
            if (isGroundPlatform && this.images.background_ground && this.currentStage !== 3) {
                // Use background_ground.png for ground platforms (except stage 3 - lake scene)
                const tileWidth = 800;
                const tileHeight = 100;
                for (let x = 0; x < platform.width; x += tileWidth) {
                    for (let y = 0; y < platform.height; y += tileHeight) {
                        this.ctx.drawImage(
                            this.images.background_ground, 
                            platform.x + x, 
                            platform.y + y, 
                            Math.min(tileWidth, platform.width - x), 
                            Math.min(tileHeight, platform.height - y)
                        );
                    }
                }
            } else if (this.images.platform) {
                // Use platform.png for floating platforms
                const tileWidth = 100;
                const tileHeight = 20;
                for (let x = 0; x < platform.width; x += tileWidth) {
                    for (let y = 0; y < platform.height; y += tileHeight) {
                        this.ctx.drawImage(
                            this.images.platform, 
                            platform.x + x, 
                            platform.y + y, 
                            Math.min(tileWidth, platform.width - x), 
                            Math.min(tileHeight, platform.height - y)
                        );
                    }
                }
            } else {
                // Fallback to colored rectangles
                this.ctx.fillStyle = isGroundPlatform ? '#8B4513' : '#654321';
                this.ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            }
        }
        
        // Tree removed since no starting platform
        
        // Draw spikes - triangular shape for better appearance
        for (let spike of this.spikes) {
            if (this.images.spike) {
                this.ctx.drawImage(this.images.spike, spike.x, spike.y, spike.width, spike.height);
            } else {
                // Draw triangular spikes
                this.ctx.fillStyle = '#8B4513'; // Brown base
                this.ctx.fillRect(spike.x, spike.y + spike.height - 8, spike.width, 8);
                
                // Draw triangular spike points
                this.ctx.fillStyle = '#FF0000';
                for (let i = 0; i < 3; i++) {
                    const spikeX = spike.x + 5 + i * 12;
                    this.ctx.beginPath();
                    this.ctx.moveTo(spikeX, spike.y + spike.height - 8);
                    this.ctx.lineTo(spikeX + 6, spike.y);
                    this.ctx.lineTo(spikeX + 12, spike.y + spike.height - 8);
                    this.ctx.closePath();
                    this.ctx.fill();
                }
            }
        }
        
        // Draw baddies
        for (let baddie of this.baddies) {
            if (baddie.type === 'eagle' && this.images.eagle) {
                this.ctx.drawImage(this.images.eagle, baddie.x, baddie.y, baddie.width, baddie.height);
            } else if (baddie.type === 'snake' && this.images.snake) {
                this.ctx.drawImage(this.images.snake, baddie.x, baddie.y, baddie.width, baddie.height);
            } else if (baddie.type === 'crocodile' && this.images.crocodile) {
                this.ctx.drawImage(this.images.crocodile, baddie.x, baddie.y, baddie.width, baddie.height);
            } else {
                // Fallback to colored rectangles
                if (baddie.type === 'eagle') {
                    this.ctx.fillStyle = '#8B4513';
                } else if (baddie.type === 'snake') {
                    this.ctx.fillStyle = '#228B22';
                } else if (baddie.type === 'crocodile') {
                    this.ctx.fillStyle = '#006400';
                }
                this.ctx.fillRect(baddie.x, baddie.y, baddie.width, baddie.height);
            }
        }
        
        // Draw projectiles
        for (let projectile of this.projectiles) {
            if (projectile.type === 'egg' && this.images.egg) {
                this.ctx.drawImage(this.images.egg, projectile.x, projectile.y, projectile.width, projectile.height);
            } else {
                this.ctx.fillStyle = '#FFFFFF';
                this.ctx.fillRect(projectile.x, projectile.y, projectile.width, projectile.height);
            }
        }
        
        // Draw collectibles
        for (let collectible of this.collectibles) {
            if (collectible.type === 'banana' && this.images.banana) {
                this.ctx.drawImage(this.images.banana, collectible.x, collectible.y, collectible.width, collectible.height);
            } else if (collectible.type === 'banana') {
                this.ctx.fillStyle = '#FFD700';
                this.ctx.fillRect(collectible.x, collectible.y, collectible.width, collectible.height);
                this.ctx.fillStyle = '#8B4513';
                this.ctx.fillRect(collectible.x + 2, collectible.y + 2, 3, 3);
            }
        }
        
        // Draw boulders
        for (let boulder of this.boulders) {
            if (this.images.boulder) {
                this.ctx.drawImage(this.images.boulder, boulder.x, boulder.y, boulder.width, boulder.height);
            } else {
                // Fallback: draw gray boulder
                this.ctx.fillStyle = '#696969';
                this.ctx.fillRect(boulder.x, boulder.y, boulder.width, boulder.height);
                this.ctx.fillStyle = '#808080';
                this.ctx.fillRect(boulder.x + 2, boulder.y + 2, boulder.width - 4, boulder.height - 4);
            }
        }
        
        // Draw monkey with flashing effect when invulnerable
        if (!this.monkey.invulnerable || Math.floor(this.monkey.flashTime / 10) % 2 === 0) {
            if (this.images.monkey) {
                // Check if monkey is moving left to flip the image
                const isMovingLeft = this.monkey.velocityX < 0;
                
                if (isMovingLeft) {
                    // Flip image horizontally when moving left
                    this.ctx.save();
                    this.ctx.scale(-1, 1);
                    this.ctx.drawImage(this.images.monkey, -(this.monkey.x + this.monkey.width), this.monkey.y, this.monkey.width, this.monkey.height);
                    this.ctx.restore();
                } else {
                    // Normal image when moving right or stationary
                    this.ctx.drawImage(this.images.monkey, this.monkey.x, this.monkey.y, this.monkey.width, this.monkey.height);
                }
            } else {
                this.ctx.fillStyle = '#8B4513';
                this.ctx.fillRect(this.monkey.x, this.monkey.y, this.monkey.width, this.monkey.height);
            }
        }
        
        // Draw cave (keep large)
        if (this.images.cave) {
            this.ctx.drawImage(this.images.cave, this.width - 100, this.height - 60, 80, 60);
        } else {
            this.ctx.fillStyle = '#654321';
            this.ctx.fillRect(this.width - 100, this.height - 60, 80, 40);
            this.ctx.fillStyle = '#000000';
            this.ctx.fillRect(this.width - 90, this.height - 50, 60, 20);
        }
        
        // Draw UI
        this.renderUI();
    }
    
    renderUI() {
        // Health
        this.ctx.fillStyle = '#FF0000';
        this.ctx.font = '16px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`Health: ${this.monkey.health}/${this.monkey.maxHealth}`, 10, 30);
        
        // Lives
        this.ctx.fillText(`Lives: ${this.monkey.lives}/${this.monkey.maxLives}`, 10, 50);
        
        // Stage
        this.ctx.fillText(`Stage: ${this.currentStage}/${this.maxStages}`, 10, 70);
        
        // Draw health hearts
        for (let i = 0; i < this.monkey.maxHealth; i++) {
            if (this.images.heart) {
                if (i < this.monkey.health) {
                    this.ctx.drawImage(this.images.heart, 150 + i * 25, 15, 20, 20);
                } else {
                    // Draw grayed out heart
                    this.ctx.save();
                    this.ctx.globalAlpha = 0.3;
                    this.ctx.drawImage(this.images.heart, 150 + i * 25, 15, 20, 20);
                    this.ctx.restore();
                }
            } else {
                this.ctx.fillStyle = i < this.monkey.health ? '#FF0000' : '#666666';
                this.ctx.fillRect(150 + i * 25, 15, 20, 20);
            }
        }
    }
    
    renderGameOver() {
        this.ctx.fillStyle = '#FF0000';
        this.ctx.font = '48px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('GAME OVER', this.width / 2, 150);
        
        this.ctx.font = '24px Arial';
        this.ctx.fillText('The monkey failed to recover the bananas!', this.width / 2, 200);
        
        this.ctx.font = '20px Arial';
        if (this.testMode) {
            this.ctx.fillText('Press SPACE to return to level select', this.width / 2, 250);
        } else {
            this.ctx.fillText('Press SPACE to restart', this.width / 2, 250);
        }
    }
    
    renderVictory() {
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '48px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('VICTORY!', this.width / 2, 150);
        
        this.ctx.font = '24px Arial';
        this.ctx.fillText('The monkey recovered all the bananas!', this.width / 2, 200);
        
        this.ctx.font = '20px Arial';
        if (this.testMode) {
            this.ctx.fillText('Press SPACE to return to level select', this.width / 2, 250);
        } else {
            this.ctx.fillText('Press SPACE to play again', this.width / 2, 250);
        }
    }
    
    gameLoop(currentTime) {
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        // Handle menu input
        if (this.gameState === 'menu' && (this.keys['Space'] || this.touchControls.jumpPressed)) {
            this.gameState = this.testMode ? 'levelSelect' : 'playing';
            if (!this.testMode) {
                this.currentStage = 1;
                this.monkey.health = this.monkey.maxHealth;
                this.monkey.lives = this.monkey.maxLives;
                this.setupStage(this.currentStage);
            }
            // Clear the space key to prevent multiple triggers
            this.keys['Space'] = false;
            this.touchControls.jumpPressed = false;
        }
        
        // Handle level selection input
        if (this.gameState === 'levelSelect') {
            if (this.keys['Digit1'] || this.keys['Numpad1']) {
                this.currentStage = 1;
                this.startLevel();
                this.keys['Digit1'] = false;
                this.keys['Numpad1'] = false;
            } else if (this.keys['Digit2'] || this.keys['Numpad2']) {
                this.currentStage = 2;
                this.startLevel();
                this.keys['Digit2'] = false;
                this.keys['Numpad2'] = false;
            } else if (this.keys['Digit3'] || this.keys['Numpad3']) {
                this.currentStage = 3;
                this.startLevel();
                this.keys['Digit3'] = false;
                this.keys['Numpad3'] = false;
            } else if (this.keys['Escape']) {
                this.gameState = 'menu';
                this.keys['Escape'] = false;
            }
        }
        
        // Handle game over/victory input
        if ((this.gameState === 'gameOver' || this.gameState === 'victory') && (this.keys['Space'] || this.touchControls.jumpPressed)) {
            this.gameState = this.testMode ? 'levelSelect' : 'menu';
            this.currentStage = 1;
            this.monkey.health = this.monkey.maxHealth;
            this.monkey.lives = this.monkey.maxLives;
            // Clear the space key to prevent multiple triggers
            this.keys['Space'] = false;
            this.touchControls.jumpPressed = false;
        }
        
        this.update(deltaTime);
        this.render();
        
        requestAnimationFrame(this.gameLoop);
    }
}

// Start the game when page loads
window.addEventListener('load', () => {
    new Game();
});
