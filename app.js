/**
 * NexCPU Barter System - Main Application Logic
 * Simplified Vanilla SPA Router & State
 */

const AppState = {
    user: null, // { faceData: "...", ... }
    myComponent: null,
    desiredComponent: null,
    inventory: [
        { id: 'c1', name: 'Ryzen 9 7950X3D', brand: 'AMD', cores: 16, threads: 32, value: 599, img: 'cpu-amd' },
        { id: 'c2', name: 'Core i9-14900K', brand: 'Intel', cores: 24, threads: 32, value: 589, img: 'cpu-intel' },
        { id: 'c3', name: 'Ryzen 7 7800X3D', brand: 'AMD', cores: 8, threads: 16, value: 399, img: 'cpu-amd' },
        { id: 'c4', name: 'Core i5-13600K', brand: 'Intel', cores: 14, threads: 20, value: 299, img: 'cpu-intel' },
        { id: 'c5', name: 'Ryzen 9 7900X', brand: 'AMD', cores: 12, threads: 24, value: 429, img: 'cpu-amd' },
        { id: 'c6', name: 'Core i9-13900K', brand: 'Intel', cores: 24, threads: 32, value: 529, img: 'cpu-intel' },
        { id: 'c7', name: 'Ryzen 5 7600X', brand: 'AMD', cores: 6, threads: 12, value: 249, img: 'cpu-amd' },
        { id: 'c8', name: 'Core i7-14700K', brand: 'Intel', cores: 20, threads: 28, value: 409, img: 'cpu-intel' },
        { id: 'c9', name: 'Ryzen 9 5950X', brand: 'AMD', cores: 16, threads: 32, value: 449, img: 'cpu-amd' },
        { id: 'c10', name: 'Core i9-12900K', brand: 'Intel', cores: 16, threads: 24, value: 349, img: 'cpu-intel' },
        { id: 'c11', name: 'Ryzen 7 5800X3D', brand: 'AMD', cores: 8, threads: 16, value: 329, img: 'cpu-amd' },
        { id: 'c12', name: 'Core i5-14600K', brand: 'Intel', cores: 14, threads: 20, value: 319, img: 'cpu-intel' },
        { id: 'c13', name: 'Ryzen 5 5600X', brand: 'AMD', cores: 6, threads: 12, value: 159, img: 'cpu-amd' },
        { id: 'c14', name: 'Core i7-13700K', brand: 'Intel', cores: 16, threads: 24, value: 369, img: 'cpu-intel' },
        { id: 'c15', name: 'Ryzen 9 5900X', brand: 'AMD', cores: 12, threads: 24, value: 349, img: 'cpu-amd' },
        { id: 'c16', name: 'Core i5-12400F', brand: 'Intel', cores: 6, threads: 12, value: 149, img: 'cpu-intel' },
        { id: 'c17', name: 'Ryzen 7 5700X', brand: 'AMD', cores: 8, threads: 16, value: 199, img: 'cpu-amd' },
        { id: 'c18', name: 'Core i7-12700K', brand: 'Intel', cores: 12, threads: 20, value: 279, img: 'cpu-intel' },
        { id: 'c19', name: 'Ryzen 5 7600', brand: 'AMD', cores: 6, threads: 12, value: 229, img: 'cpu-amd' },
        { id: 'c20', name: 'Core i3-14100', brand: 'Intel', cores: 4, threads: 8, value: 139, img: 'cpu-intel' },
        { id: 'c21', name: 'Ryzen 7 7700X', brand: 'AMD', cores: 8, threads: 16, value: 349, img: 'cpu-amd' },
        { id: 'c22', name: 'Core i9-11900K', brand: 'Intel', cores: 8, threads: 16, value: 259, img: 'cpu-intel' },
        { id: 'c23', name: 'Ryzen 5 8600G', brand: 'AMD', cores: 6, threads: 12, value: 229, img: 'cpu-amd' },
        { id: 'c24', name: 'Core i7-11700K', brand: 'Intel', cores: 8, threads: 16, value: 219, img: 'cpu-intel' },
        { id: 'c25', name: 'Ryzen 7 8700G', brand: 'AMD', cores: 8, threads: 16, value: 329, img: 'cpu-amd' },
        { id: 'c26', name: 'Core i5-11600K', brand: 'Intel', cores: 6, threads: 12, value: 179, img: 'cpu-intel' },
        { id: 'c27', name: 'Ryzen 5 4600G', brand: 'AMD', cores: 6, threads: 12, value: 99, img: 'cpu-amd' },
        { id: 'c28', name: 'Core i3-13100', brand: 'Intel', cores: 4, threads: 8, value: 119, img: 'cpu-intel' },
        { id: 'c29', name: 'Ryzen 9 3950X', brand: 'AMD', cores: 16, threads: 32, value: 299, img: 'cpu-amd' },
        { id: 'c30', name: 'Core i9-10900K', brand: 'Intel', cores: 10, threads: 20, value: 249, img: 'cpu-intel' },
        { id: 'c31', name: 'Ryzen 9 3900X', brand: 'AMD', cores: 12, threads: 24, value: 219, img: 'cpu-amd' },
        { id: 'c32', name: 'Core i7-10700K', brand: 'Intel', cores: 8, threads: 16, value: 199, img: 'cpu-intel' },
        { id: 'c33', name: 'Ryzen 7 3800X', brand: 'AMD', cores: 8, threads: 16, value: 179, img: 'cpu-amd' },
        { id: 'c34', name: 'Core i5-10600K', brand: 'Intel', cores: 6, threads: 12, value: 149, img: 'cpu-intel' },
        { id: 'c35', name: 'Ryzen 5 3600', brand: 'AMD', cores: 6, threads: 12, value: 89, img: 'cpu-amd' },
        { id: 'c36', name: 'Core i3-12100F', brand: 'Intel', cores: 4, threads: 8, value: 99, img: 'cpu-intel' },
        { id: 'c37', name: 'Ryzen 3 3300X', brand: 'AMD', cores: 4, threads: 8, value: 79, img: 'cpu-amd' },
        { id: 'c38', name: 'Core i9-9900K', brand: 'Intel', cores: 8, threads: 16, value: 189, img: 'cpu-intel' },
        { id: 'c39', name: 'Ryzen 3 3100', brand: 'AMD', cores: 4, threads: 8, value: 69, img: 'cpu-amd' },
        { id: 'c40', name: 'Core i7-9700K', brand: 'Intel', cores: 8, threads: 8, value: 159, img: 'cpu-intel' },
        { id: 'c41', name: 'Ryzen 7 2700X', brand: 'AMD', cores: 8, threads: 16, value: 119, img: 'cpu-amd' },
        { id: 'c42', name: 'Core i5-9600K', brand: 'Intel', cores: 6, threads: 6, value: 119, img: 'cpu-intel' },
        { id: 'c43', name: 'Ryzen 5 2600', brand: 'AMD', cores: 6, threads: 12, value: 79, img: 'cpu-amd' },
        { id: 'c44', name: 'Core i7-8700K', brand: 'Intel', cores: 6, threads: 12, value: 129, img: 'cpu-intel' },
        { id: 'c45', name: 'Ryzen 3 2200G', brand: 'AMD', cores: 4, threads: 4, value: 49, img: 'cpu-amd' },
        { id: 'c46', name: 'Core i5-8600K', brand: 'Intel', cores: 6, threads: 6, value: 99, img: 'cpu-intel' },
        { id: 'c47', name: 'Ryzen 7 1800X', brand: 'AMD', cores: 8, threads: 16, value: 89, img: 'cpu-amd' },
        { id: 'c48', name: 'Core i7-7700K', brand: 'Intel', cores: 4, threads: 8, value: 89, img: 'cpu-intel' },
        { id: 'c49', name: 'Ryzen 5 1600', brand: 'AMD', cores: 6, threads: 12, value: 59, img: 'cpu-amd' },
        { id: 'c50', name: 'Core i5-7600K', brand: 'Intel', cores: 4, threads: 4, value: 69, img: 'cpu-intel' },
        { id: 'c51', name: 'Ryzen 3 1200', brand: 'AMD', cores: 4, threads: 4, value: 39, img: 'cpu-amd' },
        { id: 'c52', name: 'Core i7-6700K', brand: 'Intel', cores: 4, threads: 8, value: 79, img: 'cpu-intel' },
        { id: 'c53', name: 'Athlon 3000G', brand: 'AMD', cores: 2, threads: 4, value: 49, img: 'cpu-amd' },
        { id: 'c54', name: 'Core i5-6600K', brand: 'Intel', cores: 4, threads: 4, value: 59, img: 'cpu-intel' }
    ],
    currentView: 'landing' // landing, register, storefront, barter
};

class AppRouter {
    constructor() {
        this.container = document.getElementById('app-container');
        this.render();
    }

    navigate(view) {
        AppState.currentView = view;
        this.render();
    }

    render() {
        this.container.innerHTML = ''; // Clear current view
        
        switch (AppState.currentView) {
            case 'landing':
                this.renderLanding();
                break;
            case 'register':
                this.renderRegister();
                break;
            case 'storefront':
                this.renderStorefront();
                break;
            case 'barter':
                this.renderBarter();
                break;
            default:
                this.renderLanding();
        }
        
        // Re-initialize icons after rendering new HTML
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    /* --- Views --- */
    
    renderLanding() {
        this.container.innerHTML = `
            <div style="flex: 1; display: flex; align-items: center; justify-content: center; padding: 2rem;">
                <div class="glass-panel" style="max-width: 800px; padding: 4rem; text-align: center;">
                    <i data-lucide="cpu" style="width: 80px; height: 80px; color: var(--accent-purple); margin-bottom: 2rem; animation: float 3s ease-in-out infinite;"></i>
                    <h1 style="font-size: 3.5rem; margin-bottom: 1.5rem;">Trade up to the <br/><span class="gradient-text">Next Generation</span></h1>
                    <p style="font-size: 1.25rem; color: var(--text-secondary); margin-bottom: 3rem;">
                        Don't let your old silicon gather dust. Use our exclusive barter system to trade in your old CPU for massive discounts on the latest cutting-edge processors.
                    </p>
                    <div style="display: flex; gap: 1rem; justify-content: center;">
                        <button class="btn btn-primary" id="btn-start-barter" style="font-size: 1.2rem; padding: 16px 36px;">
                            Start Bartering Now <i data-lucide="arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('btn-start-barter').addEventListener('click', () => {
            if (!AppState.user) {
                this.navigate('register');
            } else {
                this.navigate('storefront');
            }
        });
    }

    renderRegister() {
        this.container.innerHTML = `
            <div class="container" style="padding: 4rem 0; max-width: 600px;">
                <div class="glass-panel" style="padding: 2.5rem; border-radius: 20px;">
                    <button class="btn btn-outline" onclick="app.navigate('landing')" style="margin-bottom: 2rem;">
                        <i data-lucide="arrow-left"></i> Back
                    </button>
                    
                    <h2 style="font-size: 2rem; margin-bottom: 1.5rem;" class="gradient-text">Barter Registration</h2>
                    
                    <div class="form-group" style="margin-bottom: 1.5rem;">
                        <label style="display: block; margin-bottom: 0.5rem; color: var(--text-secondary);">Desired Username</label>
                        <input type="text" id="reg-username" class="form-input" placeholder="e.g. Neo" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid var(--border-light); background: rgba(0,0,0,0.5); color: white;">
                    </div>

                    <div id="face-scan-section" style="margin-bottom: 2rem; text-align: center;">
                        <h3 style="margin-bottom: 1rem; color: var(--text-secondary);">Step 1: Identity Biometrics</h3>
                        <div id="video-container" style="position: relative; width: 100%; max-width: 300px; margin: 0 auto; border-radius: 50%; overflow: hidden; border: 4px solid var(--accent-purple); box-shadow: var(--shadow-glow); aspect-ratio: 1/1; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.8);">
                            <video id="webcam" autoplay playsinline style="width: 100%; height: 100%; object-fit: cover; transform: scaleX(-1); display: none;"></video>
                            <i data-lucide="camera" id="camera-placeholder" style="width: 48px; height: 48px; color: var(--text-muted);"></i>
                            <!-- Scanner Overlay -->
                            <div id="scanner-line" style="position: absolute; width: 100%; height: 4px; background: var(--accent-blue); box-shadow: 0 0 10px var(--accent-blue); top: 0; left: 0; animation: scan 2s linear infinite; display: none;"></div>
                        </div>
                        
                        <div style="margin-top: 1.5rem;">
                            <button class="btn btn-outline" id="btn-start-camera">
                                <i data-lucide="power"></i> Enable Scanner
                            </button>
                            <button class="btn btn-primary" id="btn-capture" style="display: none;">
                                <i data-lucide="focus"></i> Capture Face
                            </button>
                        </div>
                        
                        <canvas id="canvas" style="display: none;"></canvas>
                        <img id="captured-image" style="display: none; width: 100px; height: 100px; border-radius: 50%; margin: 1rem auto; border: 2px solid var(--accent-green);" />
                    </div>

                    <div id="captcha-section" style="display: none; margin-bottom: 2rem;">
                        <h3 style="margin-bottom: 1rem; color: var(--text-secondary);">Step 2: Are you human?</h3>
                        <div id="rage-captcha-container" class="glass-panel" style="padding: 1.5rem; text-align: center; border-color: var(--accent-red); position: relative; overflow: hidden; min-height: 150px;">
                            <p id="captcha-text">Verify humanity below</p>
                            <button id="btn-captcha-fake" class="btn btn-primary" style="margin-top: 1rem; position: relative; transition: all 0.1s;">I am Human</button>
                            <div id="captcha-success" style="display: none; color: var(--accent-green); align-items: center; justify-content: center; gap: 8px;">
                                <i data-lucide="check-circle"></i> Verification Complete
                            </div>
                        </div>
                    </div>
                    
                    <button id="btn-complete-reg" class="btn btn-primary" style="width: 100%; display: none; margin-top: 2rem;">
                        Enter the Store <i data-lucide="log-in"></i>
                    </button>
                </div>
            </div>
            
            <style>
                @keyframes scan {
                    0% { top: 0%; opacity: 0; }
                    10% { opacity: 1; }
                    90% { opacity: 1; }
                    100% { top: 100%; opacity: 0; }
                }
                .form-input:focus {
                    outline: none;
                    border-color: var(--accent-purple);
                    box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.2);
                }
            </style>
        `;

        this.initWebcamLogic();
        this.initRageCaptcha();
    }

    initWebcamLogic() {
        const video = document.getElementById('webcam');
        const canvas = document.getElementById('canvas');
        const startBtn = document.getElementById('btn-start-camera');
        const captureBtn = document.getElementById('btn-capture');
        const placeholder = document.getElementById('camera-placeholder');
        const scannerLine = document.getElementById('scanner-line');
        const capturedImg = document.getElementById('captured-image');
        const captchaSection = document.getElementById('captcha-section');

        let stream = null;

        startBtn.addEventListener('click', async () => {
            try {
                stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
                video.srcObject = stream;
                video.style.display = 'block';
                placeholder.style.display = 'none';
                scannerLine.style.display = 'block';
                startBtn.style.display = 'none';
                captureBtn.style.display = 'inline-flex';
            } catch (err) {
                console.error("Camera access denied", err);
                alert("Please enable camera access to register for the barter program.");
            }
        });

        // Add a click listener for development without camera (bypass) just in case
        placeholder.addEventListener('dblclick', () => {
            AppState.user = { faceData: "development-bypass" };
            placeholder.style.color = "var(--accent-green)";
            captchaSection.style.display = 'block';
        });

        captureBtn.addEventListener('click', () => {
            if (!stream) return;
            const context = canvas.getContext('2d');
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            context.translate(canvas.width, 0); // Mirror
            context.scale(-1, 1);
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            
            const imageData = canvas.toDataURL('image/png');
            AppState.user = { ...AppState.user, faceData: imageData };
            
            capturedImg.src = imageData;
            capturedImg.style.display = 'block';
            
            // Stop camera
            stream.getTracks().forEach(track => track.stop());
            video.style.display = 'none';
            scannerLine.style.display = 'none';
            captureBtn.style.display = 'none';

            // Show captcha
            captchaSection.style.display = 'block';
        });
    }

    initRageCaptcha() {
        const btn = document.getElementById('btn-captcha-fake');
        const container = document.getElementById('rage-captcha-container');
        const successMsg = document.getElementById('captcha-success');
        const completeRegBtn = document.getElementById('btn-complete-reg');
        const text = document.getElementById('captcha-text');
        
        let hoverCount = 0;
        
        btn.addEventListener('mouseover', () => {
            if (hoverCount > 4) return; // Eventually let them click it
            hoverCount++;
            
            // Randomly move the button inside the container
            const maxW = container.clientWidth - btn.clientWidth - 40;
            const maxH = container.clientHeight - btn.clientHeight - 40;
            
            const randomX = Math.floor(Math.random() * maxW) - (maxW / 2);
            const randomY = Math.floor(Math.random() * maxH) - (maxH / 2);
            
            btn.style.transform = `translate(${randomX}px, ${randomY}px)`;
            
            if (hoverCount === 3) {
                text.textContent = "Are you too slow?";
                container.classList.add('rage-shaker');
                setTimeout(() => container.classList.remove('rage-shaker'), 400);
            }
        });
        
        btn.addEventListener('click', () => {
            if (hoverCount <= 4) {
                // Pre-mature click (they somehow caught it)
                text.textContent = "Sneaky! But you caught it.";
            } else {
                text.textContent = "Fine.";
            }
            
            btn.style.display = 'none';
            successMsg.style.display = 'flex';
            completeRegBtn.style.display = 'block';
            
            // Re-render icons for the success message
            if (window.lucide) window.lucide.createIcons();
        });
        
        completeRegBtn.addEventListener('click', () => {
            const usernameInput = document.getElementById('reg-username').value || "Anonymous Trader";
            AppState.user = { ...AppState.user, username: usernameInput };
            app.navigate('storefront');
        });
    }

    renderStorefront() {
        const username = AppState.user ? AppState.user.username : "";
        const faceData = AppState.user && AppState.user.faceData ? AppState.user.faceData : "";
        let faceImgHtml = '';
        if (faceData && faceData !== 'development-bypass') {
            faceImgHtml = `<img src="${faceData}" style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid var(--accent-green); object-fit: cover; margin-right: 12px; vertical-align: middle;">`;
        }

        let inventoryHtml = AppState.inventory.map(cpu => `
            <div class="glass-panel cpu-card" style="padding: 2rem; text-align: left; transition: transform 0.3s; cursor: pointer; border-color: ${cpu.brand === 'AMD' ? 'var(--accent-red)' : 'var(--accent-blue)'};">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                    <i data-lucide="cpu" style="width: 48px; height: 48px; color: ${cpu.brand === 'AMD' ? 'var(--accent-red)' : 'var(--accent-blue)'}"></i>
                    <span style="background: rgba(255,255,255,0.1); padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">$${cpu.value} Estimated Value</span>
                </div>
                <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${cpu.name}</h3>
                <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">${cpu.cores} Cores / ${cpu.threads} Threads</p>
                
                <div style="display: flex; gap: 0.5rem; flex-direction: column;">
                    <button class="btn btn-outline" style="width: 100%; border-color: var(--accent-purple);" onclick="app.selectMyComponent('${cpu.id}')">
                        Select as My Setup
                    </button>
                    <button class="btn btn-primary" style="width: 100%;" onclick="app.selectDesiredComponent('${cpu.id}')">
                        Select to Barter For
                    </button>
                </div>
            </div>
        `).join('');

        this.container.innerHTML = `
            <div class="container" style="padding: 2rem 0;">
                <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem; flex-wrap: wrap;">
                    <div>
                        <h2>Welcome to the Vault, <span class="gradient-text">${username || 'Guest'}</span></h2>
                        <p style="color: var(--text-secondary);">Select the hardware you own, and the hardware you desire.</p>
                    </div>
                    <div style="display: flex; align-items: center; background: rgba(0,0,0,0.5); padding: 8px 16px; border-radius: 30px; border: 1px solid var(--border-light);">
                        ${faceImgHtml}
                        <span style="font-weight: bold; color: var(--accent-green);"><i data-lucide="shield-check" style="width: 18px; display: inline-block; vertical-align: middle; margin-right: 4px;"></i>Biometrics Verified</span>
                    </div>
                </header>

                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; margin-bottom: 3rem;">
                    ${inventoryHtml}
                </div>
                
                <div class="glass-panel" style="padding: 2rem; border-color: var(--accent-purple); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <h3 style="margin-bottom: 0.5rem;">Barter Status</h3>
                        <p style="color: var(--text-secondary);">
                            Trading: <strong style="color: white;">${AppState.myComponent ? AppState.myComponent.name : 'None'}</strong> 
                            for 
                            <strong style="color: white;">${AppState.desiredComponent ? AppState.desiredComponent.name : 'None'}</strong>
                        </p>
                    </div>
                    <button class="btn btn-primary" id="btn-goto-barter" ${(!AppState.myComponent || !AppState.desiredComponent) ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : 'style="box-shadow: 0 0 20px rgba(139, 92, 246, 0.6);"'}>
                        Initialize Trade <i data-lucide="arrow-right"></i>
                    </button>
                </div>
            </div>
            
            <style>
                .cpu-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                }
            </style>
        `;

        const barterBtn = document.getElementById('btn-goto-barter');
        if (barterBtn && !barterBtn.disabled) {
            barterBtn.addEventListener('click', () => {
                this.navigate('barter');
            });
        }
    }

    selectMyComponent(id) {
        AppState.myComponent = AppState.inventory.find(c => c.id === id);
        this.render(); // Re-render to update status
    }

    selectDesiredComponent(id) {
        AppState.desiredComponent = AppState.inventory.find(c => c.id === id);
        this.render();
    }

    renderBarter() {
        if (!AppState.myComponent || !AppState.desiredComponent) {
            this.navigate('storefront');
            return;
        }

        const m = AppState.myComponent;
        const d = AppState.desiredComponent;
        const diff = d.value - m.value;
        const isUpgrade = diff > 0;
        const tradeAmount = Math.abs(diff);

        this.container.innerHTML = `
            <div class="container" style="padding: 4rem 0; max-width: 800px;">
                <button class="btn btn-outline" onclick="app.navigate('storefront')" style="margin-bottom: 2rem;">
                    <i data-lucide="arrow-left"></i> Back to Store
                </button>
                
                <div class="glass-panel" style="padding: 3rem; text-align: center;">
                    <h2 style="font-size: 2.5rem; margin-bottom: 2rem;">Trade Agreement</h2>
                    
                    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 3rem; gap: 2rem; flex-wrap: wrap;">
                        
                        <!-- Giving -->
                        <div style="flex: 1; min-width: 200px; padding: 2rem; border-radius: 15px; background: rgba(255,255,255,0.05); border: 1px solid var(--border-light);">
                            <h4 style="color: var(--text-secondary); margin-bottom: 1rem;">You Surrender</h4>
                            <i data-lucide="cpu" style="width: 64px; height: 64px; color: ${m.brand === 'AMD' ? 'var(--accent-red)' : 'var(--accent-blue)'}; margin-bottom: 1rem;"></i>
                            <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${m.name}</h3>
                            <p style="color: var(--accent-green); font-weight: bold;">Value: $${m.value}</p>
                        </div>
                        
                        <div style="font-size: 3rem; color: var(--text-muted); animation: pulse-glow 2s infinite; border-radius: 50%;">
                            <i data-lucide="arrow-right-left"></i>
                        </div>
                        
                        <!-- Receiving -->
                        <div style="flex: 1; min-width: 200px; padding: 2rem; border-radius: 15px; background: rgba(255,255,255,0.05); border: 1px solid var(--border-light);">
                            <h4 style="color: var(--text-secondary); margin-bottom: 1rem;">You Receive</h4>
                            <i data-lucide="cpu" style="width: 64px; height: 64px; color: ${d.brand === 'AMD' ? 'var(--accent-red)' : 'var(--accent-blue)'}; margin-bottom: 1rem;"></i>
                            <h3 style="font-size: 1.5rem; margin-bottom: 0.5rem;">${d.name}</h3>
                            <p style="color: var(--accent-green); font-weight: bold;">Value: $${d.value}</p>
                        </div>
                    </div>
                    
                    <div style="background: rgba(0,0,0,0.5); padding: 2rem; border-radius: 15px; border: 1px dashed var(--accent-purple); margin-bottom: 2rem;">
                        <h3 style="font-size: 1.5rem; margin-bottom: 1rem;">Trade Balance</h3>
                        ${diff === 0 
                            ? `<p style="font-size: 1.5rem; color: var(--accent-green);">Even Trade. No extra cost.</p>` 
                            : isUpgrade 
                                ? `<p style="font-size: 1.5rem;">You pay the difference: <span style="color: var(--accent-red); font-weight: bold;">$${tradeAmount}</span></p>`
                                : `<p style="font-size: 1.5rem;">We pay you: <span style="color: var(--accent-green); font-weight: bold;">$${tradeAmount}</span></p>`
                        }
                    </div>
                    
                    <button class="btn btn-primary" onclick="alert('Trade Successfully Executed. A courier will arrive with your new CPU.')" style="font-size: 1.25rem; padding: 16px 48px;">
                        Confirm Barter Exchange <i data-lucide="check-circle"></i>
                    </button>
                </div>
            </div>
        `;
    }
}

// Initialize App
const app = new AppRouter();
window.app = app; // For easy debugging/access
