// Banana Bash - Monkey Platformer Game
class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        // Game state
        this.gameState = 'loading'; // loading, menu, levelSelect, playing, gameOver, victory
        this.currentStage = 1;
        this.maxStages = 3;
        this.testMode = true; // Set to false for final release
        
        // Image assets
        this.images = {};
        this.imagesLoaded = 0;
        this.totalImages = 13;
        
        // Player
        this.monkey = {
            x: 175,
            y: 1050,
            width: 140,
            height: 140,
            velocityX: 0,
            velocityY: 0,
            speed: 17.5,
            jumpPower: 42,
            onGround: false,
            health: 2,
            maxHealth: 2,
            lives: 2,
            maxLives: 2
        };
        
        // Game objects
        this.platforms = [];
        this.baddies = [];
        this.projectiles = [];
        this.collectibles = [];
        this.spikes = [];
        
        // Input handling
        this.keys = {};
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
            'spike', 'tree', 'cave', 'platform', 'heart', 
            'background_sky', 'background_ground'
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
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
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
        this.setupStage(this.currentStage);
    }
    
    setupStage(stage) {
        // Clear previous stage objects
        this.platforms = [];
        this.baddies = [];
        this.projectiles = [];
        this.collectibles = [];
        this.spikes = [];
        
        // Reset monkey position
        this.monkey.x = 175;
        this.monkey.y = 1050;
        this.monkey.velocityX = 0;
        this.monkey.velocityY = 0;
        this.monkey.onGround = false;
        
        // Create ground platform
        this.platforms.push({
            x: 0,
            y: this.height - 70,
            width: this.width,
            height: 70
        });
        
        // Create starting tree platform
        this.platforms.push({
            x: 105,
            y: 1120,
            width: 210,
            height: 70
        });
        
        // Create cave finish line
        this.platforms.push({
            x: this.width - 350,
            y: this.height - 70,
            width: 350,
            height: 70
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
        // Add spike pits
        this.spikes.push({ x: 700, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 1400, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 2100, y: this.height - 140, width: 140, height: 70 });
        
        // Add eagle baddie
        this.baddies.push({
            x: 1050,
            y: 175,
            width: 175,
            height: 105,
            type: 'eagle',
            velocityX: 7,
            velocityY: 0,
            lastEggDrop: 0,
            eggDropInterval: 2000
        });
    }
    
    setupStage2() {
        // Add more spike pits for increased difficulty
        this.spikes.push({ x: 525, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 1050, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 1750, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 2275, y: this.height - 140, width: 140, height: 70 });
        
        // Add floating platforms
        this.platforms.push({ x: 700, y: 875, width: 210, height: 52 });
        this.platforms.push({ x: 1400, y: 700, width: 210, height: 52 });
        this.platforms.push({ x: 2100, y: 525, width: 210, height: 52 });
        
        // Add snake baddies that move on platforms
        this.baddies.push({
            x: 770,
            y: 840,
            width: 140,
            height: 140,
            type: 'snake',
            velocityX: 5.25,
            velocityY: 0,
            platformStart: 700,
            platformEnd: 910
        });
        
        this.baddies.push({
            x: 1470,
            y: 665,
            width: 140,
            height: 140,
            type: 'snake',
            velocityX: -5.25,
            velocityY: 0,
            platformStart: 1400,
            platformEnd: 1610
        });
        
        // Add banana collectibles
        this.collectibles.push({ x: 805, y: 770, width: 70, height: 105, type: 'banana' });
        this.collectibles.push({ x: 1505, y: 595, width: 70, height: 105, type: 'banana' });
        this.collectibles.push({ x: 2205, y: 420, width: 70, height: 105, type: 'banana' });
    }
    
    setupStage3() {
        // Add many spike pits for maximum difficulty
        this.spikes.push({ x: 350, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 700, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 1050, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 1400, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 1750, y: this.height - 140, width: 140, height: 70 });
        this.spikes.push({ x: 2100, y: this.height - 140, width: 140, height: 70 });
        
        // Add multiple floating platforms at different heights
        this.platforms.push({ x: 525, y: 1050, width: 175, height: 52 });
        this.platforms.push({ x: 875, y: 875, width: 175, height: 52 });
        this.platforms.push({ x: 1225, y: 700, width: 175, height: 52 });
        this.platforms.push({ x: 1575, y: 525, width: 175, height: 52 });
        this.platforms.push({ x: 1925, y: 350, width: 175, height: 52 });
        this.platforms.push({ x: 2275, y: 700, width: 175, height: 52 });
        
        // Add crocodile baddies that move between platforms
        this.baddies.push({
            x: 560,
            y: 1015,
            width: 157,
            height: 157,
            type: 'crocodile',
            velocityX: 7,
            velocityY: 0,
            platformStart: 525,
            platformEnd: 700
        });
        
        this.baddies.push({
            x: 1260,
            y: 840,
            width: 157,
            height: 157,
            type: 'crocodile',
            velocityX: -7,
            velocityY: 0,
            platformStart: 1225,
            platformEnd: 1400
        });
        
        this.baddies.push({
            x: 1960,
            y: 665,
            width: 157,
            height: 157,
            type: 'crocodile',
            velocityX: 7,
            velocityY: 0,
            platformStart: 1925,
            platformEnd: 2100
        });
        
        // Add more banana collectibles
        this.collectibles.push({ x: 595, y: 945, width: 70, height: 105, type: 'banana' });
        this.collectibles.push({ x: 945, y: 770, width: 70, height: 105, type: 'banana' });
        this.collectibles.push({ x: 1295, y: 595, width: 70, height: 105, type: 'banana' });
        this.collectibles.push({ x: 1645, y: 420, width: 70, height: 105, type: 'banana' });
        this.collectibles.push({ x: 1995, y: 245, width: 70, height: 105, type: 'banana' });
    }
    
    update(deltaTime) {
        if (this.gameState === 'playing') {
            this.updateMonkey(deltaTime);
            this.updateBaddies(deltaTime);
            this.updateProjectiles(deltaTime);
            this.checkCollisions();
            this.checkWinCondition();
        }
    }
    
    updateMonkey(deltaTime) {
        // Handle input
        if (this.keys['KeyA'] || this.keys['ArrowLeft']) {
            this.monkey.velocityX = -this.monkey.speed;
        } else if (this.keys['KeyD'] || this.keys['ArrowRight']) {
            this.monkey.velocityX = this.monkey.speed;
        } else {
            this.monkey.velocityX = 0;
        }
        
        if ((this.keys['KeyW'] || this.keys['ArrowUp'] || this.keys['Space']) && this.monkey.onGround) {
            this.monkey.velocityY = -this.monkey.jumpPower;
            this.monkey.onGround = false;
        }
        
        // Apply gravity
        this.monkey.velocityY += 2.8;
        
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
        
        // Check if monkey falls off screen
        if (this.monkey.y > this.height) {
            this.takeDamage();
        }
    }
    
    updateBaddies(deltaTime) {
        for (let baddie of this.baddies) {
            if (baddie.type === 'eagle') {
                // Eagle flies back and forth
                baddie.x += baddie.velocityX;
                if (baddie.x <= 350 || baddie.x >= this.width - 525) {
                    baddie.velocityX *= -1;
                }
                
                // Drop eggs
                if (Date.now() - baddie.lastEggDrop > baddie.eggDropInterval) {
                    this.projectiles.push({
                        x: baddie.x + baddie.width / 2,
                        y: baddie.y + baddie.height,
                        width: 52,
                        height: 52,
                        velocityX: 0,
                        velocityY: 10.5,
                        type: 'egg'
                    });
                    baddie.lastEggDrop = Date.now();
                }
            } else if (baddie.type === 'snake') {
                // Snake moves back and forth on platform
                baddie.x += baddie.velocityX;
                if (baddie.platformStart && baddie.platformEnd) {
                    if (baddie.x <= baddie.platformStart || baddie.x + baddie.width >= baddie.platformEnd) {
                        baddie.velocityX *= -1;
                    }
                } else {
                    if (baddie.x <= 150 || baddie.x >= this.width - 200) {
                        baddie.velocityX *= -1;
                    }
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
    
    checkCollisions() {
        // Check spike collisions
        for (let spike of this.spikes) {
            if (this.checkCollision(this.monkey, spike)) {
                this.takeDamage();
            }
        }
        
        // Check projectile collisions
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            let projectile = this.projectiles[i];
            if (this.checkCollision(this.monkey, projectile)) {
                this.takeDamage();
                this.projectiles.splice(i, 1);
            }
        }
        
        // Check baddie collisions
        for (let baddie of this.baddies) {
            if (this.checkCollision(this.monkey, baddie)) {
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
    }
    
    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }
    
    takeDamage() {
        this.monkey.health--;
        if (this.monkey.health <= 0) {
            this.monkey.lives--;
            this.monkey.health = this.monkey.maxHealth;
            if (this.monkey.lives <= 0) {
                this.gameState = 'gameOver';
            } else {
                // Restart level
                this.setupStage(this.currentStage);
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
        this.ctx.font = '112px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('Loading Banana Bash...', this.width / 2, this.height / 2 - 175);
        
        this.ctx.font = '63px Arial';
        this.ctx.fillText(`Loading assets: ${this.imagesLoaded}/${this.totalImages}`, this.width / 2, this.height / 2);
        
        // Draw loading bar
        const barWidth = 1050;
        const barHeight = 70;
        const barX = (this.width - barWidth) / 2;
        const barY = this.height / 2 + 105;
        
        this.ctx.fillStyle = '#654321';
        this.ctx.fillRect(barX, barY, barWidth, barHeight);
        
        this.ctx.fillStyle = '#FFD700';
        const progress = this.imagesLoaded / this.totalImages;
        this.ctx.fillRect(barX, barY, barWidth * progress, barHeight);
        
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(barX, barY, barWidth, 7);
        this.ctx.fillRect(barX, barY + barHeight - 7, barWidth, 7);
        this.ctx.fillRect(barX, barY, 7, barHeight);
        this.ctx.fillRect(barX + barWidth - 7, barY, 7, barHeight);
    }
    
    renderMenu() {
        this.ctx.fillStyle = '#8B4513';
        this.ctx.font = '168px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('BANANA BASH', this.width / 2, 525);
        
        this.ctx.font = '84px Arial';
        this.ctx.fillText('Help the monkey recover stolen bananas!', this.width / 2, 700);
        
        this.ctx.font = '70px Arial';
        this.ctx.fillText('Press SPACE to start', this.width / 2, 875);
        
        // Draw monkey
        if (this.images.monkey) {
            this.ctx.drawImage(this.images.monkey, this.width / 2 - 70, 1050, 140, 140);
        } else {
            this.ctx.fillStyle = '#8B4513';
            this.ctx.fillRect(this.width / 2 - 70, 1050, 140, 140);
            this.ctx.fillStyle = '#FFD700';
            this.ctx.fillRect(this.width / 2 - 52, 1067, 35, 35);
        }
    }
    
    renderLevelSelect() {
        this.ctx.fillStyle = '#8B4513';
        this.ctx.font = '126px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('TEST MODE - SELECT LEVEL', this.width / 2, 350);
        
        this.ctx.font = '70px Arial';
        this.ctx.fillText('Press 1, 2, or 3 to select a level', this.width / 2, 490);
        this.ctx.fillText('Press ESC to return to menu', this.width / 2, 595);
        
        // Draw level options
        const levelInfo = [
            { num: 1, name: 'Eagle\'s Domain', enemy: 'Eagle', desc: 'Flying enemy with egg attacks' },
            { num: 2, name: 'Snake\'s Lair', enemy: 'Snakes', desc: 'Platform enemies with collectibles' },
            { num: 3, name: 'Crocodile\'s Swamp', enemy: 'Crocodiles', desc: 'Multiple enemies, maximum difficulty' }
        ];
        
        levelInfo.forEach((level, index) => {
            const y = 770 + index * 175;
            
            // Level number
            this.ctx.fillStyle = '#8B4513';
            this.ctx.font = '84px Arial';
            this.ctx.fillText(`${level.num}. ${level.name}`, this.width / 2, y);
            
            // Level description
            this.ctx.fillStyle = '#654321';
            this.ctx.font = '56px Arial';
            this.ctx.fillText(`${level.enemy} - ${level.desc}`, this.width / 2, y + 87);
        });
        
        // Draw monkey
        if (this.images.monkey) {
            this.ctx.drawImage(this.images.monkey, this.width / 2 - 70, 1225, 140, 140);
        } else {
            this.ctx.fillStyle = '#8B4513';
            this.ctx.fillRect(this.width / 2 - 70, 1225, 140, 140);
        }
    }
    
    renderGame() {
        // Draw background
        if (this.images.background_sky) {
            this.ctx.drawImage(this.images.background_sky, 0, 0, this.width, this.height);
        }
        
        // Draw platforms
        for (let platform of this.platforms) {
            // Check if this is a ground platform (at the bottom of the screen)
            const isGroundPlatform = platform.y >= this.height - 105;
            
            if (isGroundPlatform && this.images.background_ground) {
                // Use background_ground.png for ground platforms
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
                this.ctx.fillStyle = isGroundPlatform ? '#8B4513' : '#8B4513';
                this.ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            }
        }
        
        // Draw spikes
        for (let spike of this.spikes) {
            if (this.images.spike) {
                this.ctx.drawImage(this.images.spike, spike.x, spike.y, spike.width, spike.height);
            } else {
                this.ctx.fillStyle = '#FF0000';
                this.ctx.fillRect(spike.x, spike.y, spike.width, spike.height);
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
        
        // Draw monkey
        if (this.images.monkey) {
            this.ctx.drawImage(this.images.monkey, this.monkey.x, this.monkey.y, this.monkey.width, this.monkey.height);
        } else {
            this.ctx.fillStyle = '#8B4513';
            this.ctx.fillRect(this.monkey.x, this.monkey.y, this.monkey.width, this.monkey.height);
        }
        
        // Draw cave
        if (this.images.cave) {
            this.ctx.drawImage(this.images.cave, this.width - 350, this.height - 210, 280, 210);
        } else {
            this.ctx.fillStyle = '#654321';
            this.ctx.fillRect(this.width - 350, this.height - 210, 280, 140);
            this.ctx.fillStyle = '#000000';
            this.ctx.fillRect(this.width - 315, this.height - 175, 210, 70);
        }
        
        // Draw UI
        this.renderUI();
    }
    
    renderUI() {
        // Health
        this.ctx.fillStyle = '#FF0000';
        this.ctx.font = '56px Arial';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`Health: ${this.monkey.health}/${this.monkey.maxHealth}`, 35, 105);
        
        // Lives
        this.ctx.fillText(`Lives: ${this.monkey.lives}/${this.monkey.maxLives}`, 35, 175);
        
        // Stage
        this.ctx.fillText(`Stage: ${this.currentStage}/${this.maxStages}`, 35, 245);
        
        // Draw health hearts
        for (let i = 0; i < this.monkey.maxHealth; i++) {
            if (this.images.heart) {
                if (i < this.monkey.health) {
                    this.ctx.drawImage(this.images.heart, 525 + i * 87, 52, 70, 70);
                } else {
                    // Draw grayed out heart
                    this.ctx.save();
                    this.ctx.globalAlpha = 0.3;
                    this.ctx.drawImage(this.images.heart, 525 + i * 87, 52, 70, 70);
                    this.ctx.restore();
                }
            } else {
                this.ctx.fillStyle = i < this.monkey.health ? '#FF0000' : '#666666';
                this.ctx.fillRect(525 + i * 87, 52, 70, 70);
            }
        }
    }
    
    renderGameOver() {
        this.ctx.fillStyle = '#FF0000';
        this.ctx.font = '168px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('GAME OVER', this.width / 2, 525);
        
        this.ctx.font = '84px Arial';
        this.ctx.fillText('The monkey failed to recover the bananas!', this.width / 2, 700);
        
        this.ctx.font = '70px Arial';
        if (this.testMode) {
            this.ctx.fillText('Press SPACE to return to level select', this.width / 2, 875);
        } else {
            this.ctx.fillText('Press SPACE to restart', this.width / 2, 875);
        }
    }
    
    renderVictory() {
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '168px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('VICTORY!', this.width / 2, 525);
        
        this.ctx.font = '84px Arial';
        this.ctx.fillText('The monkey recovered all the bananas!', this.width / 2, 700);
        
        this.ctx.font = '70px Arial';
        if (this.testMode) {
            this.ctx.fillText('Press SPACE to return to level select', this.width / 2, 875);
        } else {
            this.ctx.fillText('Press SPACE to play again', this.width / 2, 875);
        }
    }
    
    gameLoop(currentTime) {
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        // Handle menu input
        if (this.gameState === 'menu' && this.keys['Space']) {
            this.gameState = this.testMode ? 'levelSelect' : 'playing';
            if (!this.testMode) {
                this.currentStage = 1;
                this.monkey.health = this.monkey.maxHealth;
                this.monkey.lives = this.monkey.maxLives;
                this.setupStage(this.currentStage);
            }
            // Clear the space key to prevent multiple triggers
            this.keys['Space'] = false;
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
        if ((this.gameState === 'gameOver' || this.gameState === 'victory') && this.keys['Space']) {
            this.gameState = this.testMode ? 'levelSelect' : 'menu';
            this.currentStage = 1;
            this.monkey.health = this.monkey.maxHealth;
            this.monkey.lives = this.monkey.maxLives;
            // Clear the space key to prevent multiple triggers
            this.keys['Space'] = false;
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
