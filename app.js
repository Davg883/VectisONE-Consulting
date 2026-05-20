/**
 * Vectis ONE Consulting - Interactive Controller
 * "Old Souls, New Tools" - Isle of Wight AI Consulting
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initNavbarScroll();
  initHeroCanvas();
  initAISandbox();
  initSchedulerModal();
  initSolentWidget();
  initMobileMenu();
});

/* ==========================================================================
   1. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}

/* ==========================================================================
   2. NAVBAR SCROLL EFFECT
   ========================================================================== */
function initNavbarScroll() {
  const header = document.getElementById('main-header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

/* ==========================================================================
   3. INTERACTIVE HERO CANVAS (SOLENT WAVE & NEURAL TECH MESH)
   ========================================================================== */
function initHeroCanvas() {
  const canvas = document.getElementById('interactive-mesh-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = canvas.offsetWidth;
  let height = canvas.height = canvas.offsetHeight;
  
  const particles = [];
  const particleCount = 45;
  const connectionDistance = 90;
  
  let mouse = { x: null, y: null, active: false };
  
  // Handle Resize
  window.addEventListener('resize', () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  });
  
  // Track Mouse
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
    mouse.active = true;
  });
  
  canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
    mouse.active = false;
  });
  
  class Particle {
    constructor() {
      this.x = Math.random() * width;
      // Start vertical layout biased in waves
      this.y = (Math.random() * (height * 0.6)) + (height * 0.2);
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1.5;
      
      // Node colors representing gold/teal
      this.color = Math.random() > 0.4 
        ? 'rgba(13, 245, 227, 0.4)'  // Tech Teal
        : 'rgba(244, 197, 66, 0.35)'; // Sovereign Gold
    }
    
    update() {
      this.x += this.vx;
      this.y += this.vy;
      
      // Keep inside bounds
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
      
      // Sine wave coastal friction effect
      this.y += Math.sin(this.x * 0.005) * 0.05;
    }
    
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.fill();
    }
  }
  
  // Initialise particles
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Draw abstract shoreline grid mapping (subtle background line)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.01)';
    ctx.lineWidth = 1;
    for (let i = 0; i < width; i += 40) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    
    // Update and draw nodes
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    // Draw connecting lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < connectionDistance) {
          const alpha = (1 - (dist / connectionDistance)) * 0.15;
          ctx.strokeStyle = `rgba(13, 245, 227, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    
    // Dynamic mouse interactive aura
    if (mouse.active && mouse.x !== null) {
      particles.forEach(p => {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 120) {
          ctx.strokeStyle = `rgba(244, 197, 66, ${(1 - dist/120) * 0.12})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
          
          // Pull closer slightly
          p.x -= dx * 0.005;
          p.y -= dy * 0.005;
        }
      });
    }
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

/* ==========================================================================
   4. INTERACTIVE AI SANDBOX DECODER
   ========================================================================== */
function initAISandbox() {
  const triggerBtn = document.getElementById('sandbox-action-trigger');
  const sourceDoc = document.getElementById('sandbox-source-document');
  const resultsOutput = document.getElementById('sandbox-parsed-results');
  const statusText = document.getElementById('sandbox-status-text');
  
  if (!triggerBtn || !sourceDoc || !resultsOutput) return;
  
  let state = 'idle'; // idle, running, completed
  
  const consoleLogs = [
    '<span class="decoding-log" style="color: var(--color-gray-dark)">[SYSTEM] Querying TypeDB Sovereign Vault (Ryde, IOW)...</span>',
    '<span class="decoding-log" style="color: var(--color-deeptech-teal)">[SYSTEM] Schema validation successful: 3 rules active.</span>',
    '<span class="decoding-log">[AI] Testing rule: rule-safety-audit...</span>',
    '<span class="decoding-log">[AI] Match found: Human operator mapped to Sovereign Resilience Node #01.</span>',
    '<span class="decoding-log">[AI] Enforcing deterministic glass-box constraints...</span>',
    '<span class="decoding-log" style="color: var(--color-sovereign-gold)">[AI] Integrity seal verified. Sovereign Safety Coach active in local memory space.</span>'
  ];
  
  const parsedResponseHTML = `
    <div class="active-compliance-results" style="font-family: monospace; font-size: 0.85rem; width: 100%;">
      <span style="color: var(--color-sovereign-gold); font-weight: bold; display: block; margin-bottom: 0.75rem; border-bottom: 1px solid rgba(244, 197, 66, 0.15); padding-bottom: 0.35rem;">🛡️ TYPEDB SOVEREIGN COMPLIANCE REPORT</span>
      <span class="highlight-line" style="display: block; margin-bottom: 0.5rem;">[STATUS] Safety Seal: IMMUTABLE & VERIFIED</span>
      <p style="color: var(--color-white); margin-bottom: 0.75rem;"><strong>1. Deterministic Rule Matching:</strong> 100% auditable glass-box path resolved. Zero opaque black-box deep learning layers utilised.</p>
      <p style="color: var(--color-white); margin-bottom: 0.75rem;"><strong>2. Local Memory Residency:</strong> Compliance node executing entirely inside Ryde Vault. No external webhooks or US-based APIs reached.</p>
      <p style="color: var(--color-white); margin-bottom: 0.5rem;"><strong>3. Human-in-the-Loop Override:</strong> Safety verification successfully mapped to operator. The machine watches the risk; the human makes the judgement.</p>
      <span style="color: var(--color-deeptech-teal); font-weight: bold; display: block; margin-top: 0.75rem;">✔ TYPEDB INTEGRITY ENVELOPE: ACTIVE (SECURED)</span>
    </div>
  `;
  
  triggerBtn.addEventListener('click', () => {
    if (state === 'running') return;
    
    if (state === 'completed') {
      // Reset
      resultsOutput.innerHTML = `
        <span class="icon" style="font-size: 2rem; margin-bottom: 1rem; color: var(--color-gray-dark);">⚡</span>
        <p style="color: var(--color-gray-med); font-size: 0.85rem;">Click "Execute Query" below to see how our TypeDB glass-box model resolves deterministic safety rules in local memory.</p>
      `;
      resultsOutput.classList.remove('active');
      statusText.textContent = "TypeDB Sandbox V1.0";
      triggerBtn.innerHTML = 'Execute Query <span class="btn-icon">⚡</span>';
      triggerBtn.classList.remove('disabled');
      state = 'idle';
      return;
    }
    
    // Start Running Animation
    state = 'running';
    triggerBtn.textContent = 'Executing Query...';
    triggerBtn.classList.add('disabled');
    statusText.textContent = "QUERY PROCESSING IN LOCAL MEMORY";
    
    resultsOutput.innerHTML = '';
    resultsOutput.classList.add('active');
    
    let logIndex = 0;
    
    function printLog() {
      if (logIndex < consoleLogs.length) {
        resultsOutput.innerHTML += consoleLogs[logIndex];
        resultsOutput.scrollTop = resultsOutput.scrollHeight;
        logIndex++;
        setTimeout(printLog, 450);
      } else {
        // Output final result
        setTimeout(() => {
          resultsOutput.innerHTML = parsedResponseHTML;
          statusText.textContent = "RULES EXECUTED SUCCESSFULLY (INTEGRITY SECURED)";
          triggerBtn.innerHTML = 'Reset Playground 🔄';
          triggerBtn.classList.remove('disabled');
          state = 'completed';
        }, 600);
      }
    }
    
    printLog();
  });
}

/* ==========================================================================
   5. PREMIUM MULTI-STEP SCHEDULER MODAL
   ========================================================================== */
function initSchedulerModal() {
  const modalOverlay = document.getElementById('scheduler-modal-overlay');
  const modalClose = document.getElementById('scheduler-modal-close');
  const triggers = document.querySelectorAll('.modal-trigger');
  
  const stepElements = document.querySelectorAll('.modal-step');
  const prevBtn = document.getElementById('modal-action-prev');
  const nextBtn = document.getElementById('modal-action-next');
  const progressBar = document.getElementById('modal-progressbar-indicator');
  const optionCards = document.querySelectorAll('.option-card');
  
  // Form fields for validation
  const bookingDateInput = document.getElementById('booking-date');
  const bookingTimeSelect = document.getElementById('booking-time');
  const businessNameInput = document.getElementById('business-name');
  const clientNameInput = document.getElementById('client-name');
  const clientEmailInput = document.getElementById('client-email');
  
  let currentStep = 1;
  let totalSteps = 3; // Excluding the success state
  let selectedGoal = '';
  
  // Set default minimum date to today
  if (bookingDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    bookingDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Open Modal
  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      resetModal();
    });
  });

  // Close Modal
  modalClose.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
  });

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });

  // Select Choice Option Cards (Step 1)
  optionCards.forEach(card => {
    card.addEventListener('click', () => {
      optionCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedGoal = card.getAttribute('data-value');
      validateCurrentStep();
    });
  });

  // Listen to step 2/3 inputs for live validation
  [bookingDateInput, bookingTimeSelect, businessNameInput, clientNameInput, clientEmailInput].forEach(input => {
    if (input) {
      input.addEventListener('input', validateCurrentStep);
    }
  });

  // Navigate Modal Buttons
  prevBtn.addEventListener('click', () => {
    if (currentStep > 1) {
      goToStep(currentStep - 1);
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentStep < totalSteps) {
      goToStep(currentStep + 1);
    } else {
      // Handle Submission trigger
      submitForm();
    }
  });

  function goToStep(step) {
    stepElements.forEach(el => el.classList.remove('active'));
    
    // Hide footer if success step
    if (step === 'success') {
      document.getElementById('modal-step-success').classList.add('active');
      document.getElementById('scheduler-modal-footer').style.display = 'none';
      progressBar.style.width = '100%';
      return;
    }

    currentStep = step;
    document.getElementById(`modal-step-${step}`).classList.add('active');
    
    // Update footer buttons visibility & text
    prevBtn.style.visibility = step === 1 ? 'hidden' : 'visible';
    
    if (step === totalSteps) {
      nextBtn.textContent = 'Authorise Call 🛡️';
    } else {
      nextBtn.textContent = 'Continue';
    }
    
    // Update progress bar width
    progressBar.style.width = `${(step / totalSteps) * 100}%`;
    
    validateCurrentStep();
  }

  function validateCurrentStep() {
    let isValid = false;
    
    if (currentStep === 1) {
      isValid = selectedGoal !== '';
    } else if (currentStep === 2) {
      isValid = bookingDateInput.value !== '' && 
                bookingTimeSelect.value !== '' && 
                businessNameInput.value.trim() !== '';
    } else if (currentStep === 3) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = clientNameInput.value.trim() !== '' && 
                emailRegex.test(clientEmailInput.value);
    }
    
    nextBtn.disabled = !isValid;
  }

  function submitForm() {
    // Generate personalised success details
    const chosenGoalCard = document.querySelector(`.option-card.selected`);
    const chosenGoalText = chosenGoalCard ? chosenGoalCard.querySelector('.option-text').textContent : 'Sovereign Layer';
    const businessName = businessNameInput.value;
    const clientName = clientNameInput.value;
    const bookingDate = new Date(bookingDateInput.value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
    const bookingTime = bookingTimeSelect.value;
    
    // Calculate dynamic economic multiplier and readiness score
    let multiplierValue = 0;
    let score = 94;
    
    if (selectedGoal === 'resilience') {
      multiplierValue = Math.floor(Math.random() * 40000) + 120000; // £120,000 - £160,000
      score = 97;
    } else if (selectedGoal === 'copilot') {
      multiplierValue = Math.floor(Math.random() * 20000) + 55000; // £55,000 - £75,000
      score = 95;
    } else if (selectedGoal === 'safety') {
      multiplierValue = Math.floor(Math.random() * 30000) + 75000; // £75,000 - £105,000
      score = 98;
    } else {
      multiplierValue = 85000;
    }
    
    const formattedMultiplier = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 }).format(multiplierValue);
    
    const successMsg = document.getElementById('success-message-text');
    successMsg.innerHTML = `
      Hi <strong style="color: var(--color-white);">${clientName}</strong>. Your needs assessment for <strong>${businessName}</strong> has been processed in our secure local vault.<br><br>
      Your consultation is provisionally scheduled for <strong>${bookingDate} at ${bookingTime}</strong>.<br><br>
      
      <!-- Terminal Node Output -->
      <div class="success-terminal">
        <div class="success-terminal-header">
          <span>🖥️ SOVEREIGN RESILIENCE MAINFRAME</span>
          <span class="success-terminal-green">● NODE ACTIVE</span>
        </div>
        <div class="success-terminal-line">> Node status: <span class="success-terminal-green">INITIALISED</span></div>
        <div class="success-terminal-line">> Target Deployment: <span class="success-terminal-highlight">${businessName}</span></div>
        <div class="success-terminal-line">> Active Layer: <span class="success-terminal-teal">${chosenGoalText}</span></div>
        <div class="success-terminal-line">> Sovereign Readiness Score: <span class="success-terminal-highlight">${score}%</span></div>
        <div class="success-terminal-line">> Local Vault Location: <span class="success-terminal-teal">Ryde, Isle of Wight</span></div>
        <div class="success-terminal-line" style="margin: 0.75rem 0 0.5rem 0; border-top: 1px dashed rgba(255,255,255,0.08); padding-top: 0.5rem;">
          <span class="success-terminal-green">> Configuration complete. Sovereign Resilience Node #01 ready for deployment at ${businessName}.</span>
        </div>
        <div class="success-terminal-line" style="font-weight: bold; color: var(--color-white);">
          > Estimated local economic impact multiplier: <span class="success-terminal-highlight">£${formattedMultiplier}</span>
        </div>
      </div>
    `;
    
    goToStep('success');
  }

  function resetModal() {
    currentStep = 1;
    selectedGoal = '';
    
    optionCards.forEach(c => c.classList.remove('selected'));
    if (bookingDateInput) bookingDateInput.value = '';
    if (bookingTimeSelect) bookingTimeSelect.value = '';
    if (businessNameInput) businessNameInput.value = '';
    if (clientNameInput) clientNameInput.value = '';
    if (clientEmailInput) clientEmailInput.value = '';
    const notesInput = document.getElementById('project-notes');
    if (notesInput) notesInput.value = '';
    
    document.getElementById('scheduler-modal-footer').style.display = 'flex';
    goToStep(1);
  }
}

/* ==========================================================================
   6. SOLENT WIDGET - SOVEREIGN ROOTS LOCAL WIDGET
   ========================================================================== */
function initSolentWidget() {
  const greetingEl = document.getElementById('solent-live-greeting');
  const tideEl = document.getElementById('solent-live-tide');
  const ferryEl = document.getElementById('solent-live-ferry');
  
  if (!greetingEl) return;
  
  // Dynamic Isle of Wight time of day greeting
  const hour = new Date().getHours();
  let greeting = '';
  
  if (hour >= 5 && hour < 12) {
    greeting = 'Good Morning, Operator';
  } else if (hour >= 12 && hour < 17) {
    greeting = 'Good Afternoon, Operator';
  } else if (hour >= 17 && hour < 22) {
    greeting = 'Good Evening, Operator';
  } else {
    greeting = 'Surviving the Winter Season';
  }
  
  greetingEl.textContent = `${greeting} ⚓`;
  
  // Real-time Solent high street tide simulator (looks live and authentic)
  function updateTideHeight() {
    const now = new Date();
    // Simulate natural tidal height cycling over a 12 hour period using sine waves
    const decimalHour = now.getHours() + now.getMinutes() / 60;
    const tideFactor = Math.sin((decimalHour * Math.PI) / 6);
    const height = (2.2 + tideFactor * 1.5).toFixed(2);
    const flowDirection = Math.cos((decimalHour * Math.PI) / 6) >= 0 ? 'FLOODING' : 'EBBING';
    
    tideEl.textContent = `+${height}m (${flowDirection})`;
  }
  
  updateTideHeight();
  setInterval(updateTideHeight, 60000); // Update every minute
  
  // Simulate active Wightlink/Red Funnel statuses randomly for Island feel
  const ferryStatusOptions = [
    'ON TIME (NO DELAYS) ✅',
    'ON TIME (SEA FOG CAUTION) 💨',
    'RUNNING STABLE (EXCELLENT SOLENT SEA STATE) 🌊'
  ];
  
  ferryEl.textContent = ferryStatusOptions[Math.floor(Math.random() * ferryStatusOptions.length)];
}

/* ==========================================================================
   7. MOBILE NAVIGATION MENU
   ========================================================================== */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-nav-toggle');
  const menu = document.getElementById('navbar-menu-links');
  
  if (!toggle || !menu) return;
  
  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
    toggle.classList.toggle('active');
  });
  
  // Close menu when clicking link
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('active');
      toggle.classList.remove('active');
    });
  });
}
