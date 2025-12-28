// Global Variables
let currentPage = 'dashboard';
let sidebarCollapsed = false;
let charts = {};

// Sample Data
const sampleData = {
    rooms: [
        { id: 1, number: '101', type: 'Single', rent: 5000, status: 'occupied', student: 'John Doe' },
        { id: 2, number: '102', type: 'Double', rent: 7000, status: 'vacant', student: null },
        { id: 3, number: '103', type: 'Single', rent: 5000, status: 'maintenance', student: null },
        { id: 4, number: '201', type: 'Triple', rent: 9000, status: 'occupied', student: 'Jane Smith' },
        { id: 5, number: '202', type: 'Double', rent: 7000, status: 'occupied', student: 'Mike Johnson' },
        { id: 6, number: '203', type: 'Single', rent: 5000, status: 'vacant', student: null },
    ],
    students: [
        { id: 1, studentId: 'STU001', name: 'John Doe', room: '101', contact: '+1-555-0101', feeStatus: 'paid' },
        { id: 2, studentId: 'STU002', name: 'Jane Smith', room: '201', contact: '+1-555-0102', feeStatus: 'pending' },
        { id: 3, studentId: 'STU003', name: 'Mike Johnson', room: '202', contact: '+1-555-0103', feeStatus: 'overdue' },
        { id: 4, studentId: 'STU004', name: 'Sarah Wilson', room: '301', contact: '+1-555-0104', feeStatus: 'paid' },
        { id: 5, studentId: 'STU005', name: 'David Brown', room: '302', contact: '+1-555-0105', feeStatus: 'pending' },
    ],
    fees: [
        { id: 1, student: 'John Doe', room: '101', amount: 5000, dueDate: '2024-01-15', status: 'paid' },
        { id: 2, student: 'Jane Smith', room: '201', amount: 9000, dueDate: '2024-01-15', status: 'pending' },
        { id: 3, student: 'Mike Johnson', room: '202', amount: 7000, dueDate: '2024-01-10', status: 'overdue' },
        { id: 4, student: 'Sarah Wilson', room: '301', amount: 5000, dueDate: '2024-01-15', status: 'paid' },
        { id: 5, student: 'David Brown', room: '302', amount: 7000, dueDate: '2024-01-20', status: 'pending' },
    ],
    complaints: [
        { id: 1, title: 'AC not working', description: 'Air conditioning unit in room 301 is not cooling properly', room: '301', student: 'Sarah Wilson', status: 'pending', date: '2024-01-10' },
        { id: 2, title: 'Water leakage', description: 'Bathroom tap is leaking continuously', room: '202', student: 'Mike Johnson', status: 'in-progress', date: '2024-01-08' },
        { id: 3, title: 'WiFi connectivity issues', description: 'Internet connection is very slow in the common area', room: 'Common Area', student: 'John Doe', status: 'resolved', date: '2024-01-05' },
        { id: 4, title: 'Broken window', description: 'Window glass is cracked and needs replacement', room: '101', student: 'John Doe', status: 'pending', date: '2024-01-12' },
    ]
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupEventListeners();
    animateKPINumbers();
    initializeCharts();
    renderRooms();
    renderStudents();
    renderFees();
    renderComplaints();
    
    // Set initial page
    showPage('dashboard');
    
    // Add staggered animations to elements
    addStaggeredAnimations();
}

// Event Listeners
function setupEventListeners() {
    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    
    sidebarToggle.addEventListener('click', function() {
        sidebarCollapsed = !sidebarCollapsed;
        sidebar.classList.toggle('collapsed');
        
        // Animate toggle button
        this.style.transform = 'rotate(180deg)';
        setTimeout(() => {
            this.style.transform = 'rotate(0deg)';
        }, 300);
    });
    
    // Navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const page = this.dataset.page;
            if (page !== currentPage) {
                showPage(page);
                updateBreadcrumb(page);
                
                // Update active nav item
                navItems.forEach(nav => nav.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
    
    // Modal controls
    setupModalControls();
    
    // Drawer controls
    setupDrawerControls();
    
    // Search functionality
    setupSearchFunctionality();
    
    // Filter functionality
    setupFilterFunctionality();
    
    // Settings toggles
    setupSettingsToggles();
}

// Page Navigation
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page with animation
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        setTimeout(() => {
            targetPage.classList.add('active');
        }, 150);
    }
    
    currentPage = pageId;
    
    // Trigger page-specific animations
    setTimeout(() => {
        triggerPageAnimations(pageId);
    }, 200);
}

// Update Breadcrumb
function updateBreadcrumb(page) {
    const breadcrumb = document.getElementById('breadcrumbText');
    const pageNames = {
        dashboard: 'Dashboard',
        rooms: 'Room Management',
        students: 'Student Management',
        fees: 'Fee Management',
        complaints: 'Complaint Management',
        reports: 'Reports & Analytics',
        settings: 'Settings'
    };
    
    breadcrumb.textContent = pageNames[page] || 'Dashboard';
    
    // Animate breadcrumb change
    breadcrumb.style.opacity = '0';
    breadcrumb.style.transform = 'translateY(-10px)';
    
    setTimeout(() => {
        breadcrumb.style.opacity = '1';
        breadcrumb.style.transform = 'translateY(0)';
    }, 150);
}

// KPI Number Animation
function animateKPINumbers() {
    const kpiNumbers = document.querySelectorAll('.kpi-number');
    
    kpiNumbers.forEach((number, index) => {
        const target = parseInt(number.dataset.target);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        setTimeout(() => {
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                number.textContent = Math.floor(current);
            }, 16);
        }, index * 200);
    });
}

// Chart Initialization
function initializeCharts() {
    // Occupancy Chart
    const occupancyCtx = document.getElementById('occupancyChart');
    if (occupancyCtx) {
        charts.occupancy = new Chart(occupancyCtx, {
            type: 'doughnut',
            data: {
                labels: ['Occupied', 'Vacant'],
                datasets: [{
                    data: [128, 22],
                    backgroundColor: ['#10b981', '#94a3b8'],
                    borderWidth: 0,
                    cutout: '70%'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                animation: {
                    animateRotate: true,
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }
    
    // Fee Collection Chart
    const feeCtx = document.getElementById('feeChart');
    if (feeCtx) {
        charts.fee = new Chart(feeCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'Paid',
                        data: [245000, 230000, 250000, 240000, 260000, 245000],
                        backgroundColor: '#10b981',
                        borderRadius: 8,
                        borderSkipped: false,
                    },
                    {
                        label: 'Pending',
                        data: [45000, 50000, 40000, 55000, 35000, 45000],
                        backgroundColor: '#f59e0b',
                        borderRadius: 8,
                        borderSkipped: false,
                    },
                    {
                        label: 'Overdue',
                        data: [22000, 18000, 25000, 20000, 15000, 22000],
                        backgroundColor: '#ef4444',
                        borderRadius: 8,
                        borderSkipped: false,
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        }
                    },
                    y: {
                        grid: {
                            color: '#f1f5f9'
                        },
                        ticks: {
                            callback: function(value) {
                                return '₹' + (value / 1000) + 'K';
                            }
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }
    
    // Report Charts
    setTimeout(() => {
        initializeReportCharts();
    }, 1000);
}

// Initialize Report Charts
function initializeReportCharts() {
    const occupancyReportCtx = document.getElementById('occupancyReportChart');
    if (occupancyReportCtx) {
        charts.occupancyReport = new Chart(occupancyReportCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'Occupancy Rate',
                    data: [85, 88, 92, 87],
                    borderColor: '#4f46e5',
                    backgroundColor: 'rgba(79, 70, 229, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#4f46e5',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }
    
    const revenueReportCtx = document.getElementById('revenueReportChart');
    if (revenueReportCtx) {
        charts.revenueReport = new Chart(revenueReportCtx, {
            type: 'bar',
            data: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [{
                    label: 'Revenue',
                    data: [750000, 820000, 780000, 850000],
                    backgroundColor: '#06b6d4',
                    borderRadius: 8,
                    borderSkipped: false,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        ticks: {
                            callback: function(value) {
                                return '₹' + (value / 1000) + 'K';
                            }
                        }
                    }
                },
                animation: {
                    duration: 2000,
                    easing: 'easeOutQuart'
                }
            }
        });
    }
}

// Render Functions
function renderRooms(filter = 'all') {
    const roomsGrid = document.getElementById('roomsGrid');
    if (!roomsGrid) return;
    
    let filteredRooms = sampleData.rooms;
    if (filter !== 'all') {
        filteredRooms = sampleData.rooms.filter(room => room.status === filter);
    }
    
    roomsGrid.innerHTML = '';
    
    filteredRooms.forEach((room, index) => {
        const roomCard = createRoomCard(room);
        roomCard.style.animationDelay = `${index * 0.1}s`;
        roomsGrid.appendChild(roomCard);
    });
}

function createRoomCard(room) {
    const card = document.createElement('div');
    card.className = 'room-card';
    
    card.innerHTML = `
        <div class="room-header">
            <div>
                <div class="room-number">Room ${room.number}</div>
                <div class="room-type">${room.type} Occupancy</div>
            </div>
            <div class="room-status ${room.status}">${room.status}</div>
        </div>
        <div class="room-body">
            <div class="room-details">
                <div class="room-rent">₹${room.rent.toLocaleString()}/month</div>
                ${room.student ? `<div class="room-student">${room.student}</div>` : '<div class="room-student">Available</div>'}
            </div>
            <div class="room-actions">
                <button class="action-btn">View</button>
                <button class="action-btn">Edit</button>
                ${room.status === 'vacant' ? '<button class="action-btn">Assign</button>' : ''}
            </div>
        </div>
    `;
    
    // Add hover animation
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
    
    return card;
}

function renderStudents() {
    const tableBody = document.getElementById('studentsTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    sampleData.students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.style.animationDelay = `${index * 0.1}s`;
        
        row.innerHTML = `
            <td>${student.studentId}</td>
            <td>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <img src="https://images.unsplash.com/photo-150700321116${index + 9}-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face" 
                         alt="${student.name}" style="width: 32px; height: 32px; border-radius: 50%;">
                    ${student.name}
                </div>
            </td>
            <td>${student.room}</td>
            <td>${student.contact}</td>
            <td><span class="status-badge ${student.feeStatus}">${student.feeStatus}</span></td>
            <td>
                <button class="action-btn" onclick="openStudentDrawer('${student.id}')">View</button>
                <button class="action-btn">Edit</button>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

function renderFees() {
    const tableBody = document.getElementById('feesTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    sampleData.fees.forEach((fee, index) => {
        const row = document.createElement('tr');
        row.style.animationDelay = `${index * 0.1}s`;
        
        row.innerHTML = `
            <td>${fee.student}</td>
            <td>${fee.room}</td>
            <td>₹${fee.amount.toLocaleString()}</td>
            <td>${fee.dueDate}</td>
            <td><span class="status-badge ${fee.status}">${fee.status}</span></td>
            <td>
                <button class="action-btn">View Receipt</button>
                ${fee.status !== 'paid' ? '<button class="action-btn">Send Reminder</button>' : ''}
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

function renderComplaints(filter = 'all') {
    const complaintsList = document.getElementById('complaintsList');
    if (!complaintsList) return;
    
    let filteredComplaints = sampleData.complaints;
    if (filter !== 'all') {
        filteredComplaints = sampleData.complaints.filter(complaint => complaint.status === filter);
    }
    
    complaintsList.innerHTML = '';
    
    filteredComplaints.forEach((complaint, index) => {
        const card = createComplaintCard(complaint);
        card.style.animationDelay = `${index * 0.1}s`;
        complaintsList.appendChild(card);
    });
}

function createComplaintCard(complaint) {
    const card = document.createElement('div');
    card.className = 'complaint-card';
    
    card.innerHTML = `
        <div class="complaint-header">
            <div>
                <div class="complaint-title">${complaint.title}</div>
                <div class="complaint-meta">Room ${complaint.room} • ${complaint.student} • ${complaint.date}</div>
            </div>
            <div class="complaint-status ${complaint.status}">${complaint.status.replace('-', ' ')}</div>
        </div>
        <div class="complaint-description">${complaint.description}</div>
    `;
    
    return card;
}

// Modal Controls
function setupModalControls() {
    const modalOverlay = document.getElementById('modalOverlay');
    const addRoomBtn = document.getElementById('addRoomBtn');
    const modalCloses = document.querySelectorAll('.modal-close');
    
    if (addRoomBtn) {
        addRoomBtn.addEventListener('click', function() {
            openModal('addRoomModal');
        });
    }
    
    modalCloses.forEach(close => {
        close.addEventListener('click', function() {
            closeModal();
        });
    });
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeModal();
            }
        });
    }
}

function openModal(modalId) {
    const modalOverlay = document.getElementById('modalOverlay');
    const modal = document.getElementById(modalId);
    
    if (modalOverlay && modal) {
        modalOverlay.classList.add('active');
        
        // Add zoom animation
        modal.style.transform = 'scale(0.7)';
        setTimeout(() => {
            modal.style.transform = 'scale(1)';
        }, 100);
    }
}

function closeModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    
    if (modalOverlay) {
        modalOverlay.classList.remove('active');
    }
}

// Drawer Controls
function setupDrawerControls() {
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawerClose = document.querySelector('.drawer-close');
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    if (drawerClose) {
        drawerClose.addEventListener('click', function() {
            closeDrawer();
        });
    }
    
    if (drawerOverlay) {
        drawerOverlay.addEventListener('click', function(e) {
            if (e.target === drawerOverlay) {
                closeDrawer();
            }
        });
    }
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tab = this.dataset.tab;
            switchTab(tab);
            
            // Update active tab
            tabBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function openStudentDrawer(studentId) {
    const drawerOverlay = document.getElementById('drawerOverlay');
    
    if (drawerOverlay) {
        drawerOverlay.classList.add('active');
    }
}

function closeDrawer() {
    const drawerOverlay = document.getElementById('drawerOverlay');
    
    if (drawerOverlay) {
        drawerOverlay.classList.remove('active');
    }
}

function switchTab(tabId) {
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabContents.forEach(content => {
        content.classList.remove('active');
    });
    
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }
}

// Search Functionality
function setupSearchFunctionality() {
    const roomSearch = document.getElementById('roomSearch');
    
    if (roomSearch) {
        let searchTimeout;
        roomSearch.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                const query = this.value.toLowerCase();
                filterRoomsBySearch(query);
            }, 300);
        });
    }
}

function filterRoomsBySearch(query) {
    const roomCards = document.querySelectorAll('.room-card');
    
    roomCards.forEach(card => {
        const roomNumber = card.querySelector('.room-number').textContent.toLowerCase();
        const roomType = card.querySelector('.room-type').textContent.toLowerCase();
        
        if (roomNumber.includes(query) || roomType.includes(query)) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.3s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
}

// Filter Functionality
function setupFilterFunctionality() {
    const roomFilters = document.querySelectorAll('.filter-pill[data-filter]');
    const complaintFilters = document.querySelectorAll('.filter-pill[data-status]');
    
    roomFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            const filterValue = this.dataset.filter;
            
            // Update active filter
            roomFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            // Filter rooms
            renderRooms(filterValue);
        });
    });
    
    complaintFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            const filterValue = this.dataset.status;
            
            // Update active filter
            complaintFilters.forEach(f => f.classList.remove('active'));
            this.classList.add('active');
            
            // Filter complaints
            renderComplaints(filterValue);
        });
    });
}

// Settings Toggles
function setupSettingsToggles() {
    const themeToggle = document.getElementById('themeToggle');
    const saveBtn = document.querySelector('.save-btn');
    
    if (themeToggle) {
        themeToggle.addEventListener('change', function() {
            // Theme toggle animation
            document.body.style.transition = 'all 0.3s ease';
            
            if (this.checked) {
                // Dark mode (placeholder - would implement dark theme)
                console.log('Dark mode enabled');
            } else {
                // Light mode
                console.log('Light mode enabled');
            }
        });
    }
    
    if (saveBtn) {
        saveBtn.addEventListener('click', function() {
            // Save animation
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Saved!';
            this.style.background = 'linear-gradient(135deg, #10b981, #059669)';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.background = 'linear-gradient(135deg, var(--primary-color), var(--primary-dark))';
            }, 2000);
        });
    }
}

// Page-specific Animations
function triggerPageAnimations(pageId) {
    switch (pageId) {
        case 'dashboard':
            animateKPINumbers();
            break;
        case 'rooms':
            animateRoomCards();
            break;
        case 'students':
            animateTableRows();
            break;
        case 'fees':
            animateProgressBars();
            break;
        case 'complaints':
            animateComplaintCards();
            break;
        case 'reports':
            if (charts.occupancyReport) charts.occupancyReport.update();
            if (charts.revenueReport) charts.revenueReport.update();
            break;
    }
}

function animateRoomCards() {
    const roomCards = document.querySelectorAll('.room-card');
    roomCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

function animateTableRows() {
    const rows = document.querySelectorAll('.data-table tbody tr');
    rows.forEach((row, index) => {
        row.style.opacity = '0';
        row.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            row.style.transition = 'all 0.4s ease-out';
            row.style.opacity = '1';
            row.style.transform = 'translateX(0)';
        }, index * 50);
    });
}

function animateProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach((bar, index) => {
        const width = bar.style.width;
        bar.style.width = '0';
        
        setTimeout(() => {
            bar.style.transition = 'width 1s ease-out';
            bar.style.width = width;
        }, index * 200);
    });
}

function animateComplaintCards() {
    const complaintCards = document.querySelectorAll('.complaint-card');
    complaintCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease-out';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Staggered Animations
function addStaggeredAnimations() {
    const animatedElements = document.querySelectorAll('.kpi-card, .chart-card, .activity-card');
    
    animatedElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
    });
}

// Export Button Animation
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('export-btn') || e.target.closest('.export-btn')) {
        const btn = e.target.classList.contains('export-btn') ? e.target : e.target.closest('.export-btn');
        
        // Ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = '50%';
        ripple.style.top = '50%';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.marginLeft = '-10px';
        ripple.style.marginTop = '-10px';
        
        btn.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Notification Animation
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        transform: translateX(100%);
        transition: transform 0.3s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Mobile Responsiveness
function handleMobileNavigation() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    
    if (window.innerWidth <= 1024) {
        sidebar.classList.add('mobile');
        
        // Close sidebar when clicking outside
        mainContent.addEventListener('click', function() {
            if (sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        });
    } else {
        sidebar.classList.remove('mobile');
    }
}

// Window Resize Handler
window.addEventListener('resize', function() {
    handleMobileNavigation();
    
    // Resize charts
    Object.values(charts).forEach(chart => {
        if (chart && chart.resize) {
            chart.resize();
        }
    });
});

// Initial mobile check
handleMobileNavigation();

// Smooth Scrolling for Internal Links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const target = document.querySelector(e.target.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Loading Animation (for initial page load)
window.addEventListener('load', function() {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-spinner"></div>
            <p>Loading HostelPro...</p>
        </div>
    `;
    
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        opacity: 1;
        transition: opacity 0.5s ease-out;
    `;
    
    const loaderStyle = document.createElement('style');
    loaderStyle.textContent = `
        .loader-content {
            text-align: center;
        }
        .loader-spinner {
            width: 40px;
            height: 40px;
            border: 4px solid #f3f4f6;
            border-top: 4px solid #4f46e5;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto 1rem;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(loaderStyle);
    
    document.body.appendChild(loader);
    
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.remove();
            loaderStyle.remove();
        }, 500);
    }, 1500);
});

// Performance Optimization: Lazy Loading for Charts
const observerOptions = {
    threshold: 0.1,
    rootMargin: '50px'
};

const chartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const chartId = entry.target.id;
            if (chartId && !charts[chartId]) {
                // Initialize chart when it comes into view
                setTimeout(() => {
                    initializeCharts();
                }, 100);
            }
        }
    });
}, observerOptions);

// Observe chart containers
document.querySelectorAll('canvas').forEach(canvas => {
    chartObserver.observe(canvas);
});

console.log('HostelPro Management System initialized successfully! 🏢✨');