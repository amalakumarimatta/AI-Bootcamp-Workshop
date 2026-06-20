// Aura University Portal System logic

// --- Global Constants & Mock Data Seeding ---
const DEFAULT_AVATAR = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23cbd5e1" width="100" height="100"><rect width="100%25" height="100%25" fill="%23e2e8f0"/><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-5.33 0-8 2.67-8 8v1h16v-1c0-5.33-2.67-8-8-8z"/></svg>`;
const DEFAULT_AVATAR_DARK = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%23475569" width="100" height="100"><rect width="100%25" height="100%25" fill="%231e293b"/><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-5.33 0-8 2.67-8 8v1h16v-1c0-5.33-2.67-8-8-8z"/></svg>`;

const DEPARTMENTS_COURSES = {
  "Computer Science": [
    "Software Engineering",
    "Computer Science Major",
    "Cybersecurity & Networks",
    "Artificial Intelligence & Data Science"
  ],
  "Business School": [
    "Business Administration",
    "Finance & Investment",
    "Marketing & Digital Brand",
    "International Economics"
  ],
  "Creative Arts": [
    "Graphic & UX Design",
    "Fine Arts",
    "Fashion & Textile Design",
    "Digital Animation & VFX"
  ],
  "Natural Sciences": [
    "Theoretical Physics",
    "Organic Chemistry",
    "Molecular Biology",
    "Environmental Sciences"
  ]
};

const MOCK_RECORDS = [
  {
    id: "AU-82931",
    name: "Sarah Jenkins",
    email: "sarah.j@aura.edu",
    phone: "+1 (555) 012-3847",
    dob: "2005-04-12",
    gender: "Female",
    department: "Computer Science",
    course: "Artificial Intelligence & Data Science",
    enrollmentTerm: "Fall 2026",
    studyMode: "Full-Time",
    avatar: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100" height="100"><rect width="100%25" height="100%25" fill="%23f472b6"/><circle cx="12" cy="8" r="4" fill="%23ffffff"/><path d="M12 14c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" fill="%23ffffff"/></svg>`,
    createdAt: Date.now() - 3600000 * 2 // 2 hours ago
  },
  {
    id: "AU-49210",
    name: "Michael Chen",
    email: "m.chen@aura.edu",
    phone: "+1 (555) 832-9014",
    dob: "2006-08-30",
    gender: "Male",
    department: "Business School",
    course: "Finance & Investment",
    enrollmentTerm: "Fall 2026",
    studyMode: "Full-Time",
    avatar: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100" height="100"><rect width="100%25" height="100%25" fill="%2360a5fa"/><circle cx="12" cy="8" r="4" fill="%23ffffff"/><path d="M12 14c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" fill="%23ffffff"/></svg>`,
    createdAt: Date.now() - 3600000 * 5 // 5 hours ago
  },
  {
    id: "AU-31089",
    name: "Elena Rostova",
    email: "e.rostova@aura.edu",
    phone: "+1 (555) 309-1182",
    dob: "2004-11-05",
    gender: "Female",
    department: "Creative Arts",
    course: "Graphic & UX Design",
    enrollmentTerm: "Spring 2027",
    studyMode: "Distance",
    avatar: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100" height="100"><rect width="100%25" height="100%25" fill="%2334d399"/><circle cx="12" cy="8" r="4" fill="%23ffffff"/><path d="M12 14c-4.4 0-8 2.2-8 5v1h16v-1c0-2.8-3.6-5-8-5z" fill="%23ffffff"/></svg>`,
    createdAt: Date.now() - 3600000 * 24 // 24 hours ago
  }
];

class AuraPortalApp {
  constructor() {
    this.students = JSON.parse(localStorage.getItem('aura_students')) || [];
    this.currentFormStep = 1;
    this.uploadedAvatarBase64 = null;
    this.activeView = "dashboardPanel";
    this.directoryViewMode = "grid"; // grid | table

    this.initElements();
    this.initListeners();
    this.initTheme();
    this.updateStats();
    this.renderDirectory();
    this.renderRecentActivity();
  }

  // --- Element Initialization ---
  initElements() {
    // Navigation
    this.navLinks = document.querySelectorAll('.nav-link');
    this.panels = document.querySelectorAll('.app-panel');
    this.themeToggleBtn = document.getElementById('themeToggleBtn');

    // Registration Form Steps
    this.regForm = document.getElementById('registrationForm');
    this.formSteps = document.querySelectorAll('.form-step');
    this.progressSteps = document.querySelectorAll('.progress-step');
    this.progressLine = document.getElementById('progressLine');
    this.prevStepBtn = document.getElementById('prevStepBtn');
    this.nextStepBtn = document.getElementById('nextStepBtn');

    // Form inputs
    this.inputAvatar = document.getElementById('studentAvatar');
    this.uploadArea = document.getElementById('avatarUploadArea');
    this.previewContainer = document.getElementById('imagePreviewContainer');
    this.photoPreview = document.getElementById('photoPreview');
    this.removePhotoBtn = document.getElementById('removePhotoBtn');

    this.inputName = document.getElementById('fullName');
    this.inputEmail = document.getElementById('emailAddress');
    this.inputPhone = document.getElementById('phoneNumber');
    this.inputBirthDate = document.getElementById('birthDate');
    this.inputDept = document.getElementById('department');
    this.inputCourse = document.getElementById('course');
    this.inputTerm = document.getElementById('enrollmentTerm');
    this.inputStudyMode = document.getElementById('studyMode');
    this.checkboxIdAgreement = document.getElementById('idAgreement');
    this.checkboxTerms = document.getElementById('termsAgreement');

    // Review fields
    this.reviewPhoto = document.getElementById('reviewPhoto');
    this.reviewName = document.getElementById('reviewName');
    this.reviewDeptBadge = document.getElementById('reviewDeptBadge');
    this.reviewEmail = document.getElementById('reviewEmail');
    this.reviewPhone = document.getElementById('reviewPhone');
    this.reviewDOB = document.getElementById('reviewDOB');
    this.reviewGender = document.getElementById('reviewGender');
    this.reviewCourse = document.getElementById('reviewCourse');
    this.reviewTerm = document.getElementById('reviewTerm');
    this.reviewMode = document.getElementById('reviewMode');

    // Directory
    this.searchField = document.getElementById('searchField');
    this.filterDept = document.getElementById('filterDept');
    this.viewGridBtn = document.getElementById('viewGridBtn');
    this.viewTableBtn = document.getElementById('viewTableBtn');
    this.studentListContainer = document.getElementById('studentListContainer');
    this.recentActivityList = document.getElementById('recentActivityList');
    this.exportMockDataBtn = document.getElementById('exportMockDataBtn');

    // Statistics
    this.statTotalStudents = document.getElementById('statTotalStudents');
    this.statDepartments = document.getElementById('statDepartments');

    // Badge Modal
    this.printModalOverlay = document.getElementById('printModalOverlay');
    this.closeModalBtn = document.getElementById('closeModalBtn');
    this.modalCancelBtn = document.getElementById('modalCancelBtn');
    this.modalPrintBtn = document.getElementById('modalPrintBtn');
    this.badgeAvatar = document.getElementById('badgeAvatar');
    this.badgeName = document.getElementById('badgeName');
    this.badgeID = document.getElementById('badgeID');
    this.badgeDept = document.getElementById('badgeDept');
    this.badgeCourse = document.getElementById('badgeCourse');
    this.badgeTerm = document.getElementById('badgeTerm');
    this.badgeStudyMode = document.getElementById('badgeStudyMode');
    this.badgeBarcodeText = document.getElementById('badgeBarcodeText');
  }

  // --- Attach Event Listeners ---
  initListeners() {
    // Navigation / Routing
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const target = link.getAttribute('data-target');
        this.switchView(target);
      });
    });

    // Theme Toggle
    this.themeToggleBtn.addEventListener('click', () => this.toggleTheme());

    // Populate Mock Data
    if (this.exportMockDataBtn) {
      this.exportMockDataBtn.addEventListener('click', () => this.populateMockRecords());
    }

    // Step Nav Button Events
    this.nextStepBtn.addEventListener('click', () => this.handleNextStep());
    this.prevStepBtn.addEventListener('click', () => this.handlePrevStep());

    // File Upload handling
    this.uploadArea.addEventListener('click', () => this.inputAvatar.click());
    
    // Drag and drop avatar
    this.uploadArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      this.uploadArea.style.borderColor = 'var(--primary)';
      this.uploadArea.style.background = 'var(--primary-glow)';
    });
    this.uploadArea.addEventListener('dragleave', () => {
      this.uploadArea.style.borderColor = 'var(--border-color)';
      this.uploadArea.style.background = 'var(--bg-secondary)';
    });
    this.uploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      this.uploadArea.style.borderColor = 'var(--border-color)';
      this.uploadArea.style.background = 'var(--bg-secondary)';
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        this.processAvatar(e.dataTransfer.files[0]);
      }
    });

    this.inputAvatar.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        this.processAvatar(e.target.files[0]);
      }
    });

    this.removePhotoBtn.addEventListener('click', () => this.removeAvatar());

    // Department / Course dynamic loading
    this.inputDept.addEventListener('change', () => {
      this.populateCourses(this.inputDept.value);
    });

    // Real-time input validation cleanups
    const inputsToValidate = [
      this.inputName, this.inputEmail, this.inputPhone, 
      this.inputBirthDate, this.inputDept, this.inputCourse
    ];
    inputsToValidate.forEach(input => {
      input.addEventListener('input', () => this.clearGroupError(input));
      input.addEventListener('blur', () => this.validateField(input));
    });

    this.checkboxIdAgreement.addEventListener('change', () => this.clearGroupError(this.checkboxIdAgreement));
    this.checkboxTerms.addEventListener('change', () => this.clearGroupError(this.checkboxTerms));

    // Directory Search & Filters
    this.searchField.addEventListener('input', () => this.renderDirectory());
    this.filterDept.addEventListener('change', () => this.renderDirectory());

    this.viewGridBtn.addEventListener('click', () => this.setDirectoryView('grid'));
    this.viewTableBtn.addEventListener('click', () => this.setDirectoryView('table'));

    // Modal Events
    this.closeModalBtn.addEventListener('click', () => this.closePrintModal());
    this.modalCancelBtn.addEventListener('click', () => this.closePrintModal());
    this.modalPrintBtn.addEventListener('click', () => window.print());
    this.printModalOverlay.addEventListener('click', (e) => {
      if (e.target === this.printModalOverlay) this.closePrintModal();
    });
  }

  // --- Theme Switching logic ---
  initTheme() {
    const savedTheme = localStorage.getItem('aura_theme') || 'dark';
    if (savedTheme === 'light') {
      document.body.classList.remove('dark-theme');
    } else {
      document.body.classList.add('dark-theme');
    }
  }

  toggleTheme() {
    if (document.body.classList.contains('dark-theme')) {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('aura_theme', 'light');
    } else {
      document.body.classList.add('dark-theme');
      localStorage.setItem('aura_theme', 'dark');
    }
  }

  // --- Router / Switching Views ---
  switchView(viewId) {
    this.activeView = viewId;
    this.panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === viewId);
    });

    this.navLinks.forEach(link => {
      const isMatch = link.getAttribute('data-target') === viewId;
      link.classList.toggle('active', isMatch);
    });

    if (viewId === 'directoryPanel') {
      this.renderDirectory();
    } else if (viewId === 'dashboardPanel') {
      this.updateStats();
      this.renderRecentActivity();
    }
  }

  // --- File Upload Processing ---
  processAvatar(file) {
    if (!file.type.startsWith('image/')) {
      alert("Invalid file format. Please upload an image file (PNG/JPEG/WebP).");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      alert("Image is too large. Size limit is 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      this.uploadedAvatarBase64 = event.target.result;
      this.photoPreview.src = this.uploadedAvatarBase64;
      this.uploadArea.style.display = 'none';
      this.previewContainer.style.display = 'flex';
    };
    reader.readAsDataURL(file);
  }

  removeAvatar() {
    this.uploadedAvatarBase64 = null;
    this.photoPreview.src = '';
    this.inputAvatar.value = '';
    this.previewContainer.style.display = 'none';
    this.uploadArea.style.display = 'flex';
  }

  // --- Course Dropdown Handler ---
  populateCourses(deptName) {
    this.inputCourse.innerHTML = '<option value="" disabled selected>Choose a major course...</option>';
    if (!deptName || !DEPARTMENTS_COURSES[deptName]) {
      this.inputCourse.disabled = true;
      return;
    }

    const courses = DEPARTMENTS_COURSES[deptName];
    courses.forEach(course => {
      const opt = document.createElement('option');
      opt.value = course;
      opt.textContent = course;
      this.inputCourse.appendChild(opt);
    });
    this.inputCourse.disabled = false;
  }

  // --- Step Navigation & Validation logic ---
  handleNextStep() {
    if (this.currentFormStep < 4) {
      if (this.validateStep(this.currentFormStep)) {
        this.currentFormStep++;
        this.updateFormDisplay();
      }
    } else {
      // Step 4 is Review -> Submit
      this.submitRegistration();
    }
  }

  handlePrevStep() {
    if (this.currentFormStep > 1) {
      this.currentFormStep--;
      this.updateFormDisplay();
    }
  }

  updateFormDisplay() {
    // Show/Hide steps
    this.formSteps.forEach(step => {
      const stepNum = parseInt(step.getAttribute('data-step'));
      step.classList.toggle('active', stepNum === this.currentFormStep);
    });

    // Update Progress Circles
    this.progressSteps.forEach(step => {
      const stepNum = parseInt(step.getAttribute('data-step'));
      if (stepNum < this.currentFormStep) {
        step.className = 'progress-step completed';
      } else if (stepNum === this.currentFormStep) {
        step.className = 'progress-step active';
      } else {
        step.className = 'progress-step';
      }
    });

    // Update Progress Line
    const percent = ((this.currentFormStep - 1) / 3) * 100;
    this.progressLine.style.width = `${percent}%`;

    // Manage Buttons
    this.prevStepBtn.style.visibility = this.currentFormStep === 1 ? 'hidden' : 'visible';
    
    if (this.currentFormStep === 4) {
      this.nextStepBtn.innerHTML = `
        Complete Submission
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      `;
      this.nextStepBtn.classList.remove('btn-primary');
      this.nextStepBtn.classList.add('btn-accent');
      this.renderReviewData();
    } else {
      this.nextStepBtn.innerHTML = `
        Next Step
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      `;
      this.nextStepBtn.classList.remove('btn-accent');
      this.nextStepBtn.classList.add('btn-primary');
    }
  }

  // Render Review Screen Data
  renderReviewData() {
    const isDark = document.body.classList.contains('dark-theme');
    const defaultImg = isDark ? DEFAULT_AVATAR_DARK : DEFAULT_AVATAR;
    this.reviewPhoto.src = this.uploadedAvatarBase64 || defaultImg;
    
    this.reviewName.textContent = this.inputName.value;
    this.reviewDeptBadge.textContent = this.inputDept.value;
    this.reviewEmail.textContent = this.inputEmail.value;
    this.reviewPhone.textContent = this.inputPhone.value;
    
    // Format birth date
    const dob = new Date(this.inputBirthDate.value);
    this.reviewDOB.textContent = dob.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
    
    // Selected gender
    const activeGenderInput = document.querySelector('input[name="gender"]:checked');
    this.reviewGender.textContent = activeGenderInput ? activeGenderInput.value : '-';
    
    this.reviewCourse.textContent = this.inputCourse.value;
    this.reviewTerm.textContent = this.inputTerm.value;
    this.reviewMode.textContent = this.inputStudyMode.value;
  }

  // --- Step-wise Form Validation Logic ---
  validateStep(step) {
    let isValid = true;

    if (step === 1) {
      // Validate Name
      if (this.inputName.value.trim().length < 3) {
        this.setGroupError(this.inputName);
        isValid = false;
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.inputEmail.value.trim())) {
        this.setGroupError(this.inputEmail);
        isValid = false;
      }

      // Validate Phone
      const phoneRegex = /^\+?[0-9\s\-()]{10,20}$/;
      if (!phoneRegex.test(this.inputPhone.value.trim())) {
        this.setGroupError(this.inputPhone);
        isValid = false;
      }

      // Validate Date of Birth (Age >= 16)
      if (!this.inputBirthDate.value) {
        this.setGroupError(this.inputBirthDate);
        isValid = false;
      } else {
        const birthDate = new Date(this.inputBirthDate.value);
        const ageDifMs = Date.now() - birthDate.getTime();
        const ageDate = new Date(ageDifMs);
        const age = Math.abs(ageDate.getUTCFullYear() - 1970);
        if (age < 16 || birthDate > new Date()) {
          this.setGroupError(this.inputBirthDate);
          isValid = false;
        }
      }
    } else if (step === 2) {
      // Validate Department
      if (!this.inputDept.value) {
        this.setGroupError(this.inputDept);
        isValid = false;
      }
      // Validate Course
      if (!this.inputCourse.value) {
        this.setGroupError(this.inputCourse);
        isValid = false;
      }
    } else if (step === 3) {
      // Validate verifications
      if (!this.checkboxIdAgreement.checked) {
        this.setGroupError(this.checkboxIdAgreement);
        isValid = false;
      }
      if (!this.checkboxTerms.checked) {
        this.setGroupError(this.checkboxTerms);
        isValid = false;
      }
    }

    return isValid;
  }

  validateField(input) {
    if (!input.required) return;
    if (input.value.trim() === '') {
      this.setGroupError(input);
      return;
    }
    
    // Detailed fields
    if (input.id === 'fullName' && input.value.trim().length < 3) {
      this.setGroupError(input);
    } else if (input.id === 'emailAddress') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(input.value.trim())) this.setGroupError(input);
    } else if (input.id === 'phoneNumber') {
      const phoneRegex = /^\+?[0-9\s\-()]{10,20}$/;
      if (!phoneRegex.test(input.value.trim())) this.setGroupError(input);
    } else if (input.id === 'birthDate') {
      const birthDate = new Date(input.value);
      const ageDifMs = Date.now() - birthDate.getTime();
      const ageDate = new Date(ageDifMs);
      const age = Math.abs(ageDate.getUTCFullYear() - 1970);
      if (age < 16 || birthDate > new Date()) this.setGroupError(input);
    }
  }

  setGroupError(element) {
    const group = element.closest('.form-group');
    if (group) {
      group.classList.add('error');
      // Shake effect
      group.style.animation = 'none';
      group.offsetHeight; /* trigger reflow */
      group.style.animation = 'shake 0.35s cubic-bezier(.36,.07,.19,.97) both';
    }
  }

  clearGroupError(element) {
    const group = element.closest('.form-group');
    if (group) {
      group.classList.remove('error');
      group.style.animation = 'none';
    }
  }

  // --- Submit form ---
  submitRegistration() {
    const newId = `AU-${Math.floor(10000 + Math.random() * 90000)}`;
    const activeGenderInput = document.querySelector('input[name="gender"]:checked');
    
    const newStudent = {
      id: newId,
      name: this.inputName.value.trim(),
      email: this.inputEmail.value.trim(),
      phone: this.inputPhone.value.trim(),
      dob: this.inputBirthDate.value,
      gender: activeGenderInput ? activeGenderInput.value : 'Other',
      department: this.inputDept.value,
      course: this.inputCourse.value,
      enrollmentTerm: this.inputTerm.value,
      studyMode: this.inputStudyMode.value,
      avatar: this.uploadedAvatarBase64 || null,
      createdAt: Date.now()
    };

    // Save student
    this.students.unshift(newStudent);
    localStorage.setItem('aura_students', JSON.stringify(this.students));

    // Reset variables and views
    this.resetForm();
    this.updateStats();
    this.renderRecentActivity();
    
    // Switch to directory and showcase
    this.switchView('directoryPanel');
    alert(`Success! ${newStudent.name} is successfully enrolled. ID: ${newStudent.id}`);
  }

  resetForm() {
    this.regForm.reset();
    this.removeAvatar();
    this.currentFormStep = 1;
    this.inputCourse.disabled = true;
    this.inputCourse.innerHTML = '<option value="" disabled selected>Please select a department first...</option>';
    
    // Clear validation error classes
    document.querySelectorAll('.form-group.error').forEach(g => {
      g.classList.remove('error');
    });

    this.updateFormDisplay();
  }

  // --- Statistics ---
  updateStats() {
    const count = this.students.length;
    this.statTotalStudents.textContent = count;
    
    const departments = new Set(this.students.map(s => s.department));
    this.statDepartments.textContent = departments.size;
  }

  renderRecentActivity() {
    this.recentActivityList.innerHTML = '';
    const isDark = document.body.classList.contains('dark-theme');
    const defaultImg = isDark ? DEFAULT_AVATAR_DARK : DEFAULT_AVATAR;
    
    // Show top 3 recent students
    const sorted = [...this.students].sort((a, b) => b.createdAt - a.createdAt).slice(0, 3);
    
    if (sorted.length === 0) {
      this.recentActivityList.innerHTML = `<div class="empty-state-small">No recent registrations.</div>`;
      return;
    }

    sorted.forEach(student => {
      const item = document.createElement('div');
      item.className = 'activity-item';
      
      const timeStr = this.formatTimeAgo(student.createdAt);
      
      item.innerHTML = `
        <div class="activity-user">
          <img src="${student.avatar || defaultImg}" class="activity-avatar" alt="${student.name}">
          <div>
            <div class="activity-name">${student.name}</div>
            <div class="activity-dept">${student.course}</div>
          </div>
        </div>
        <span class="activity-time">${timeStr}</span>
      `;
      this.recentActivityList.appendChild(item);
    });
  }

  formatTimeAgo(timestamp) {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 600);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return new Date(timestamp).toLocaleDateString();
  }

  // --- Seed Mock Data ---
  populateMockRecords() {
    if (confirm("Populate demographic demonstration data? (This will add mock students)")) {
      MOCK_RECORDS.forEach(record => {
        // Only push if not already seeded (by email verification check)
        if (!this.students.some(s => s.email === record.email)) {
          this.students.push({
            ...record,
            createdAt: Date.now() - Math.floor(Math.random() * 86400000 * 3) // random time in last 3 days
          });
        }
      });
      localStorage.setItem('aura_students', JSON.stringify(this.students));
      this.updateStats();
      this.renderRecentActivity();
      this.renderDirectory();
      alert("Mock records added successfully!");
    }
  }

  // --- Directory Layout & Actions ---
  setDirectoryView(mode) {
    this.directoryViewMode = mode;
    this.viewGridBtn.classList.toggle('active', mode === 'grid');
    this.viewTableBtn.classList.toggle('active', mode === 'table');
    this.renderDirectory();
  }

  renderDirectory() {
    this.studentListContainer.innerHTML = '';
    const isDark = document.body.classList.contains('dark-theme');
    const defaultImg = isDark ? DEFAULT_AVATAR_DARK : DEFAULT_AVATAR;

    // Filter & Search
    const searchVal = this.searchField.value.toLowerCase().trim();
    const deptFilter = this.filterDept.value;

    const filtered = this.students.filter(student => {
      const matchSearch = student.name.toLowerCase().includes(searchVal) || 
                          student.email.toLowerCase().includes(searchVal) || 
                          student.id.toLowerCase().includes(searchVal);
      const matchDept = deptFilter === 'All' || student.department === deptFilter;
      return matchSearch && matchDept;
    });

    if (filtered.length === 0) {
      this.studentListContainer.innerHTML = `
        <div class="empty-state">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 15.75l-2.489-2.489m0 0a3.375 3.375 0 10-4.773-4.773 3.375 3.375 0 004.774 4.774zM21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div class="empty-state-title">No Students Found</div>
          <p class="empty-state-subtitle">We couldn't locate any records matching your search queries or department filters.</p>
        </div>
      `;
      return;
    }

    if (this.directoryViewMode === 'grid') {
      const grid = document.createElement('div');
      grid.className = 'student-grid';
      
      filtered.forEach(student => {
        const card = document.createElement('div');
        card.className = 'student-card glass-card-hover';
        card.innerHTML = `
          <div class="student-card-header">
            <img src="${student.avatar || defaultImg}" class="student-card-avatar" alt="${student.name}">
            <span class="badge badge-info">${student.department}</span>
          </div>
          <div class="student-card-body">
            <div>
              <div class="student-card-name">${student.name}</div>
              <div class="student-card-id">${student.id}</div>
            </div>
            
            <div class="student-card-meta">
              <div class="meta-item">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                ${student.email}
              </div>
              <div class="meta-item">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.824-1.802-5.194-4.172-7-7l1.293-1.02c.362-.272.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                ${student.phone}
              </div>
              <div class="meta-item">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.62 48.62 0 0112 20.9c4.756 0 9.213-1.354 13-3.707-.123-2.1-.284-4.2-.49-6.347m-20.26 0a48.167 48.167 0 00-2.122 3.196m20.26-3.196a48.168 48.168 0 012.122 3.196m-21.737-3.196l10.87-5.435a2.25 2.25 0 011.74 0l10.87 5.435m-21.737 0M12 14v4" /></svg>
                ${student.course}
              </div>
            </div>
          </div>
          <div class="student-card-actions">
            <button class="btn btn-primary" onclick="app.openPrintModal('${student.id}')" style="flex: 1; padding: 8px 12px; font-size: 0.85rem;">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-14.326 0C3.768 7.44 3 8.375 3 9.456v6.294a2.25 2.25 0 002.25 2.25h1.091" /></svg>
              Badge Receipt
            </button>
            <button class="btn btn-danger-outline btn-icon-only" onclick="app.deleteStudent('${student.id}')" title="Delete Profile">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M14.74 9l-.346 9m-4.788 0L9.24 9m4.788 0L9.24 18M18 19.128a12.3 12.3 0 001.218-4.321H4.782A12.3 12.3 0 006 19.128m12 0a11.959 11.959 0 01-12 0m12 0a11.954 11.954 0 003.88-9.756M12 21h-.008v-.008H12v.008zm4.782-12v-.008h-.008V9.12z" /></svg>
            </button>
          </div>
        `;
        grid.appendChild(card);
      });
      this.studentListContainer.appendChild(grid);
    } else {
      // Table View
      const wrapper = document.createElement('div');
      wrapper.className = 'table-responsive';
      
      const table = document.createElement('table');
      table.className = 'student-table';
      table.innerHTML = `
        <thead>
          <tr>
            <th>Student Profile</th>
            <th>Program course</th>
            <th>Term</th>
            <th>Study Mode</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
        </tbody>
      `;

      const tbody = table.querySelector('tbody');
      
      filtered.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>
            <div class="student-info-cell">
              <img src="${student.avatar || defaultImg}" class="student-table-avatar" alt="${student.name}">
              <div>
                <div class="student-name-detail">${student.name}</div>
                <div class="student-id-detail">${student.id} &bull; ${student.email}</div>
              </div>
            </div>
          </td>
          <td>
            <div style="font-weight: 500;">${student.course}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${student.department}</div>
          </td>
          <td><span class="badge badge-info">${student.enrollmentTerm}</span></td>
          <td><span class="badge badge-accent">${student.studyMode}</span></td>
          <td>
            <div class="table-actions">
              <button class="btn btn-secondary btn-icon-only" onclick="app.openPrintModal('${student.id}')" title="Print ID Badge">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-.662 0-1.18-.568-1.12-1.227L6.34 18m11.318 0h1.091A2.25 2.25 0 0021 15.75V9.456c0-1.081-.768-2.015-1.837-2.175a48.055 48.055 0 00-14.326 0C3.768 7.44 3 8.375 3 9.456v6.294a2.25 2.25 0 002.25 2.25h1.091" /></svg>
              </button>
              <button class="btn btn-danger-outline btn-icon-only" onclick="app.deleteStudent('${student.id}')" title="Delete Profile">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.74 9l-.346 9m-4.788 0L9.24 9m4.788 0L9.24 18M18 19.128a12.3 12.3 0 001.218-4.321H4.782A12.3 12.3 0 006 19.128m12 0a11.959 11.959 0 01-12 0m12 0a11.954 11.954 0 003.88-9.756M12 21h-.008v-.008H12v.008zm4.782-12v-.008h-.008V9.12z" /></svg>
              </button>
            </div>
          </td>
        `;
        tbody.appendChild(row);
      });
      wrapper.appendChild(table);
      this.studentListContainer.appendChild(wrapper);
    }
  }

  deleteStudent(id) {
    if (confirm(`Are you sure you want to delete student profile ${id}?`)) {
      this.students = this.students.filter(s => s.id !== id);
      localStorage.setItem('aura_students', JSON.stringify(this.students));
      this.updateStats();
      this.renderRecentActivity();
      this.renderDirectory();
    }
  }

  // --- Badge Printing Modal Handlers ---
  openPrintModal(id) {
    const student = this.students.find(s => s.id === id);
    if (!student) return;

    const isDark = document.body.classList.contains('dark-theme');
    const defaultImg = isDark ? DEFAULT_AVATAR_DARK : DEFAULT_AVATAR;

    this.badgeAvatar.src = student.avatar || defaultImg;
    this.badgeName.textContent = student.name;
    this.badgeID.textContent = student.id;
    this.badgeDept.textContent = student.department;
    this.badgeCourse.textContent = student.course;
    this.badgeTerm.textContent = student.enrollmentTerm;
    this.badgeStudyMode.textContent = student.studyMode;
    this.badgeBarcodeText.textContent = student.id.replace('-', '');

    this.printModalOverlay.classList.add('active');
  }

  closePrintModal() {
    this.printModalOverlay.classList.remove('active');
  }
}

// Custom Keyframe Shaking Animation on Error
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes shake {
    10%, 90% { transform: translate3d(-1px, 0, 0); }
    20%, 80% { transform: translate3d(2px, 0, 0); }
    30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
    40%, 60% { transform: translate3d(4px, 0, 0); }
  }
`;
document.head.appendChild(styleSheet);

// Initialize application on page load
let app;
window.addEventListener('DOMContentLoaded', () => {
  app = new AuraPortalApp();
});
