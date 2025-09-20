// Banana Bash - Monkey Platformer Game
class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        // Game state
        this.gameState = 'menu'; // menu, playing, gameOver, victory
        this.currentStage = 1;
        this.maxStages = 3;
        
        // Player
        this.monkey = {
            x: 50,
            y: 300,
            width: 40,
            height: 40,
            velocityX: 0,
            velocityY: 0,
            speed: 5,
            jumpPower: 12,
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
        this.init();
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
        this.setupStage(this.currentStage);
        this.gameLoop();
    }
    
    setupStage(stage) {
        // Clear previous stage objects
        this.platforms = [];
        this.baddies = [];
        this.projectiles = [];
        this.collectibles = [];
        this.spikes = [];
        
        // Reset monkey position
        this.monkey.x = 50;
        this.monkey.y = 300;
        this.monkey.velocityX = 0;
        this.monkey.velocityY = 0;
        this.monkey.onGround = false;
        
        // Create ground platform
        this.platforms.push({
            x: 0,
            y: this.height - 20,
            width: this.width,
            height: 20
        });
        
        // Create starting tree platform
        this.platforms.push({
            x: 30,
            y: 320,
            width: 60,
            height: 20
        });
        
        // Create cave finish line
        this.platforms.push({
            x: this.width - 100,
            y: this.height - 20,
            width: 100,
            height: 20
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
        this.spikes.push({ x: 200, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 400, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 600, y: this.height - 40, width: 40, height: 20 });
        
        // Add eagle baddie
        this.baddies.push({
            x: 300,
            y: 50,
            width: 50,
            height: 30,
            type: 'eagle',
            velocityX: 2,
            velocityY: 0,
            lastEggDrop: 0,
            eggDropInterval: 2000
        });
    }
    
    setupStage2() {
        // Add more spike pits for increased difficulty
        this.spikes.push({ x: 150, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 300, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 500, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 650, y: this.height - 40, width: 40, height: 20 });
        
        // Add floating platforms
        this.platforms.push({ x: 200, y: 250, width: 60, height: 15 });
        this.platforms.push({ x: 400, y: 200, width: 60, height: 15 });
        this.platforms.push({ x: 600, y: 150, width: 60, height: 15 });
        
        // Add snake baddies that move on platforms
        this.baddies.push({
            x: 220,
            y: 240,
            width: 40,
            height: 40,
            type: 'snake',
            velocityX: 1.5,
            velocityY: 0,
            platformStart: 200,
            platformEnd: 260
        });
        
        this.baddies.push({
            x: 420,
            y: 190,
            width: 40,
            height: 40,
            type: 'snake',
            velocityX: -1.5,
            velocityY: 0,
            platformStart: 400,
            platformEnd: 460
        });
        
        // Add banana collectibles
        this.collectibles.push({ x: 230, y: 220, width: 20, height: 30, type: 'banana' });
        this.collectibles.push({ x: 430, y: 170, width: 20, height: 30, type: 'banana' });
        this.collectibles.push({ x: 630, y: 120, width: 20, height: 30, type: 'banana' });
    }
    
    setupStage3() {
        // Add many spike pits for maximum difficulty
        this.spikes.push({ x: 100, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 200, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 300, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 400, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 500, y: this.height - 40, width: 40, height: 20 });
        this.spikes.push({ x: 600, y: this.height - 40, width: 40, height: 20 });
        
        // Add multiple floating platforms at different heights
        this.platforms.push({ x: 150, y: 300, width: 50, height: 15 });
        this.platforms.push({ x: 250, y: 250, width: 50, height: 15 });
        this.platforms.push({ x: 350, y: 200, width: 50, height: 15 });
        this.platforms.push({ x: 450, y: 150, width: 50, height: 15 });
        this.platforms.push({ x: 550, y: 100, width: 50, height: 15 });
        this.platforms.push({ x: 650, y: 200, width: 50, height: 15 });
        
        // Add crocodile baddies that move between platforms
        this.baddies.push({
            x: 160,
            y: 290,
            width: 45,
            height: 45,
            type: 'crocodile',
            velocityX: 2,
            velocityY: 0,
            platformStart: 150,
            platformEnd: 200
        });
        
        this.baddies.push({
            x: 360,
            y: 190,
            width: 45,
            height: 45,
            type: 'crocodile',
            velocityX: -2,
            velocityY: 0,
            platformStart: 350,
            platformEnd: 400
        });
        
        this.baddies.push({
            x: 560,
            y: 90,
            width: 45,
            height: 45,
            type: 'crocodile',
            velocityX: 2,
            velocityY: 0,
            platformStart: 550,
            platformEnd: 600
        });
        
        // Add more banana collectibles
        this.collectibles.push({ x: 170, y: 270, width: 20, height: 30, type: 'banana' });
        this.collectibles.push({ x: 270, y: 220, width: 20, height: 30, type: 'banana' });
        this.collectibles.push({ x: 370, y: 170, width: 20, height: 30, type: 'banana' });
        this.collectibles.push({ x: 470, y: 120, width: 20, height: 30, type: 'banana' });
        this.collectibles.push({ x: 570, y: 70, width: 20, height: 30, type: 'banana' });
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
                if (baddie.x <= 100 || baddie.x >= this.width - 150) {
                    baddie.velocityX *= -1;
                }
                
                // Drop eggs
                if (Date.now() - baddie.lastEggDrop > baddie.eggDropInterval) {
                    this.projectiles.push({
                        x: baddie.x + baddie.width / 2,
                        y: baddie.y + baddie.height,
                        width: 15,
                        height: 15,
                        velocityX: 0,
                        velocityY: 3,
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
        
        if (this.gameState === 'menu') {
            this.renderMenu();
        } else if (this.gameState === 'playing') {
            this.renderGame();
        } else if (this.gameState === 'gameOver') {
            this.renderGameOver();
        } else if (this.gameState === 'victory') {
            this.renderVictory();
        }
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
        
        // Draw monkey
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(this.width / 2 - 20, 300, 40, 40);
        this.ctx.fillStyle = '#FFD700';
        this.ctx.fillRect(this.width / 2 - 15, 305, 10, 10);
    }
    
    renderGame() {
        // Draw platforms
        this.ctx.fillStyle = '#8B4513';
        for (let platform of this.platforms) {
            this.ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
        }
        
        // Draw spikes
        this.ctx.fillStyle = '#FF0000';
        for (let spike of this.spikes) {
            this.ctx.fillRect(spike.x, spike.y, spike.width, spike.height);
        }
        
        // Draw baddies
        for (let baddie of this.baddies) {
            if (baddie.type === 'eagle') {
                this.ctx.fillStyle = '#8B4513';
            } else if (baddie.type === 'snake') {
                this.ctx.fillStyle = '#228B22';
            } else if (baddie.type === 'crocodile') {
                this.ctx.fillStyle = '#006400';
            }
            this.ctx.fillRect(baddie.x, baddie.y, baddie.width, baddie.height);
        }
        
        // Draw projectiles
        this.ctx.fillStyle = '#FFFFFF';
        for (let projectile of this.projectiles) {
            this.ctx.fillRect(projectile.x, projectile.y, projectile.width, projectile.height);
        }
        
        // Draw collectibles
        for (let collectible of this.collectibles) {
            if (collectible.type === 'banana') {
                this.ctx.fillStyle = '#FFD700';
                this.ctx.fillRect(collectible.x, collectible.y, collectible.width, collectible.height);
                // Add banana tip
                this.ctx.fillStyle = '#8B4513';
                this.ctx.fillRect(collectible.x + 2, collectible.y + 2, 3, 3);
            }
        }
        
        // Draw monkey
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(this.monkey.x, this.monkey.y, this.monkey.width, this.monkey.height);
        
        // Draw cave
        this.ctx.fillStyle = '#654321';
        this.ctx.fillRect(this.width - 100, this.height - 60, 80, 40);
        this.ctx.fillStyle = '#000000';
        this.ctx.fillRect(this.width - 90, this.height - 50, 60, 20);
        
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
            this.ctx.fillStyle = i < this.monkey.health ? '#FF0000' : '#666666';
            this.ctx.fillRect(150 + i * 25, 15, 20, 20);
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
        this.ctx.fillText('Press SPACE to restart', this.width / 2, 250);
    }
    
    renderVictory() {
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '48px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('VICTORY!', this.width / 2, 150);
        
        this.ctx.font = '24px Arial';
        this.ctx.fillText('The monkey recovered all the bananas!', this.width / 2, 200);
        
        this.ctx.font = '20px Arial';
        this.ctx.fillText('Press SPACE to play again', this.width / 2, 250);
    }
    
    gameLoop(currentTime) {
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        // Handle menu input
        if (this.gameState === 'menu' && this.keys['Space']) {
            this.gameState = 'playing';
            this.currentStage = 1;
            this.monkey.health = this.monkey.maxHealth;
            this.monkey.lives = this.monkey.maxLives;
            this.setupStage(this.currentStage);
        }
        
        // Handle game over/victory input
        if ((this.gameState === 'gameOver' || this.gameState === 'victory') && this.keys['Space']) {
            this.gameState = 'menu';
            this.currentStage = 1;
            this.monkey.health = this.monkey.maxHealth;
            this.monkey.lives = this.monkey.maxLives;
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
