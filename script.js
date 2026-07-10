
// ===== DATA STORE =====
const bloodTypes = ['A+','A-','B+','B-','AB+','AB-','O+','O-'];

let bloodStock = {
    'A+': 45, 'A-': 18, 'B+': 38, 'B-': 12,
    'AB+': 15, 'AB-': 8, 'O+': 52, 'O-': 22
};

let donors = [
    { id: 1, name: 'Ahmed Khan', blood: 'O+', age: 28, gender: 'Male', phone: '0312-1234567', city: 'Lahore', lastDonate: '2024-12-15', status: 'Active' },
    { id: 2, name: 'Fatima Noor', blood: 'A-', age: 24, gender: 'Female', phone: '0333-9876543', city: 'Karachi', lastDonate: '2024-11-20', status: 'Active' },
    { id: 3, name: 'Ali Raza', blood: 'B+', age: 32, gender: 'Male', phone: '0300-5551234', city: 'Islamabad', lastDonate: '2024-10-05', status: 'Active' },
    { id: 4, name: 'Sara Malik', blood: 'AB+', age: 26, gender: 'Female', phone: '0345-7778899', city: 'Rawalpindi', lastDonate: '2025-01-02', status: 'Active' },
    { id: 5, name: 'Usman Tariq', blood: 'O-', age: 35, gender: 'Male', phone: '0321-4443322', city: 'Faisalabad', lastDonate: '2024-09-18', status: 'Inactive' },
    { id: 6, name: 'Ayesha Siddiqui', blood: 'A+', age: 22, gender: 'Female', phone: '0306-1112233', city: 'Multan', lastDonate: '2025-01-10', status: 'Active' },
    { id: 7, name: 'Hassan Mehmood', blood: 'B-', age: 30, gender: 'Male', phone: '0315-6667788', city: 'Peshawar', lastDonate: '2024-08-25', status: 'Active' },
    { id: 8, name: 'Zainab Shah', blood: 'O+', age: 27, gender: 'Female', phone: '0347-2223344', city: 'Quetta', lastDonate: '2024-12-28', status: 'Active' },
];

let requests = [
    { id: 1, patient: 'Bilal Ahmed', blood: 'O+', units: 2, hospital: 'Mayo Hospital', doctor: 'Dr. Aslam', urgency: 'Critical', status: 'Pending' },
    { id: 2, patient: 'Nadia Bibi', blood: 'A-', units: 1, hospital: 'Jinnah Hospital', doctor: 'Dr. Farooq', urgency: 'Urgent', status: 'Pending' },
    { id: 3, patient: 'Tariq Jameel', blood: 'B+', units: 3, hospital: 'Shaukat Khanum', doctor: 'Dr. Hussain', urgency: 'Normal', status: 'Fulfilled' },
    { id: 4, patient: 'Mariam Yousuf', blood: 'AB+', units: 1, hospital: 'Ag Khan Hospital', doctor: 'Dr. Rehan', urgency: 'Urgent', status: 'Pending' },
    { id: 5, patient: 'Imran Khan', blood: 'O-', units: 2, hospital: 'Services Hospital', doctor: 'Dr. Nadir', urgency: 'Critical', status: 'Pending' },
];

let activityLog = [
    { text: '<strong>Ahmed Khan</strong> ne <strong>O+</strong> blood donate kiya — 2 units added', time: '2 ghante pehle', color: '#10B981' },
    { text: '<strong>Bilal Ahmed</strong> ke liye <strong>O+</strong> blood request aayi — Critical', time: '3 ghante pehle', color: '#EF4444' },
    { text: '<strong>Tariq Jameel</strong> ki request fulfill ho gayi — 3 units B+', time: '5 ghante pehle', color: '#3B82F6' },
    { text: '<strong>Fatima Noor</strong> registered as new donor — A-', time: '1 din pehle', color: '#F59E0B' },
    { text: '<strong>O-</strong> blood stock critically low — sirf 12 units bache', time: '1 din pehle', color: '#EF4444' },
    { text: '<strong>Sara Malik</strong> ne blood donate kiya — AB+ 1 unit', time: '2 din pehle', color: '#10B981' },
    { text: 'Monthly blood donation camp successfully complete — 45 donors', time: '3 din pehle', color: '#3B82F6' },
    { text: '<strong>Imran Khan</strong> ke liye emergency request — O- 2 units', time: '4 din pehle', color: '#EF4444' },
];

let nextDonorId = 9;
let nextRequestId = 6;
let deleteTarget = null;
let currentTheme = 'dark';
let profilePhotoData = null;

// ===== LOGIN LOGIC =====
document.getElementById('loginBtn').addEventListener('click', function() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email.trim().length > 0 && password.trim().length > 0) {
        const firstLetter = email.trim().charAt(0).toUpperCase();
        document.getElementById('avatarLetter').textContent = firstLetter;
        document.getElementById('profilePlaceholder').textContent = firstLetter;

        // Profile info set karein
        const namePart = email.split('@')[0];
        const displayName = namePart.charAt(0).toUpperCase() + namePart.slice(1);
        document.getElementById('profileName').textContent = displayName;
        document.getElementById('profileEmail').textContent = email.trim();

        document.getElementById('loginPage').style.display = 'none';
        document.getElementById('dashboardPage').style.display = 'block';
        renderAll();
        showToast('Welcome! Login successful', 'success');
    } else {
        showToast('Email aur password dono daalein', 'error');
    }
});

document.getElementById('loginPassword').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') document.getElementById('loginBtn').click();
});
document.getElementById('loginEmail').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') document.getElementById('loginPassword').focus();
});

// ===== LOGOUT =====
document.getElementById('logoutBtn').addEventListener('click', function() {
    document.getElementById('dashboardPage').style.display = 'none';
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    showToast('Successfully logged out', 'info');
});

// ===== THEME TOGGLE =====
document.getElementById('themeToggle').addEventListener('click', function() {
    const icon = document.getElementById('themeIcon');
    if (currentTheme === 'dark') {
        currentTheme = 'light';
        document.documentElement.setAttribute('data-theme', 'light');
        icon.className = 'fas fa-sun';
        showToast('Light theme active ho gaya', 'info');
    } else {
        currentTheme = 'dark';
        document.documentElement.removeAttribute('data-theme');
        icon.className = 'fas fa-moon';
        showToast('Dark theme active ho gaya', 'info');
    }
});

// ===== PROFILE DROPDOWN =====
const profileWrap = document.getElementById('profileWrap');
const profileDropdown = document.getElementById('profileDropdown');

document.getElementById('userAvatar').addEventListener('click', function(e) {
    e.stopPropagation();
    profileDropdown.classList.toggle('show');
});

// Bahar click karne se band ho
document.addEventListener('click', function(e) {
    if (!profileWrap.contains(e.target)) {
        profileDropdown.classList.remove('show');
    }
});

// Photo click — circular photo pe bhi
document.getElementById('profilePhotoWrap').addEventListener('click', function() {
    document.getElementById('photoInput').click();
});

// Upload photo button
document.getElementById('uploadPhotoBtn').addEventListener('click', function() {
    document.getElementById('photoInput').click();
});

// Change photo button
document.getElementById('changePhotoBtn').addEventListener('click', function() {
    document.getElementById('photoInput').click();
});

// Delete photo button — modal kholein
document.getElementById('deletePhotoBtn').addEventListener('click', function() {
    if (!profilePhotoData) {
        showToast('Pehle koi photo upload karein', 'error');
        return;
    }
    document.getElementById('photoDeleteModal').classList.add('show');
});

// Photo delete confirm
document.getElementById('confirmPhotoDeleteBtn').addEventListener('click', function() {
    profilePhotoData = null;
    document.getElementById('profileImg').style.display = 'none';
    document.getElementById('profilePlaceholder').style.display = 'block';
    document.getElementById('avatarLetter').style.display = 'block';
    // Avatar image remove karein
    const avatarImg = document.getElementById('userAvatar').querySelector('img');
    if (avatarImg) avatarImg.remove();
    closeModal('photoDeleteModal');
    profileDropdown.classList.remove('show');
    showToast('Profile photo delete ho gayi', 'info');
});

// File input change — photo load karein
document.getElementById('photoInput').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;

    // Size check — 5MB max
    if (file.size > 5 * 1024 * 1024) {
        showToast('Photo 5MB se chhoti honi chahiye', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(ev) {
        profilePhotoData = ev.target.result;

        // Dropdown mein photo dikhayein
        const profileImg = document.getElementById('profileImg');
        profileImg.src = profilePhotoData;
        profileImg.style.display = 'block';
        document.getElementById('profilePlaceholder').style.display = 'none';

        // Avatar mein bhi photo dikhayein
        const avatar = document.getElementById('userAvatar');
        document.getElementById('avatarLetter').style.display = 'none';
        let avatarImg = avatar.querySelector('img');
        if (!avatarImg) {
            avatarImg = document.createElement('img');
            avatar.appendChild(avatarImg);
        }
        avatarImg.src = profilePhotoData;

        profileDropdown.classList.remove('show');
        showToast('Profile photo update ho gayi!', 'success');
    };
    reader.readAsDataURL(file);
    // Reset input taake same file dobara select ho sake
    e.target.value = '';
});

// ===== NAVIGATION =====
const pageTitles = {
    dashboard: ['Dashboard', 'Blood Bank overview'],
    donors: ['Donors', 'All registered blood donors'],
    bloodstock: ['Blood Stock', 'Current inventory levels'],
    requests: ['Requests', 'Blood request management'],
    adddonor: ['Add Donor', 'Register a new blood donor'],
    newrequest: ['New Request', 'Create a blood request'],
    activity: ['Activity Log', 'Complete system history']
};

function navigateTo(page) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelector(`.nav-item[data-page="${page}"]`).classList.add('active');
    document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
    document.getElementById(`sec-${page}`).classList.add('active');
    document.getElementById('pageTitle').textContent = pageTitles[page][0];
    document.getElementById('pageSubtitle').textContent = pageTitles[page][1];
    document.getElementById('sidebar').classList.remove('open');
}

document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => navigateTo(item.dataset.page));
});

document.getElementById('mobileToggle').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
});

// ===== RENDER FUNCTIONS =====
function renderAll() {
    renderStats();
    renderBloodStockGrid();
    renderStockChart();
    renderStockDistChart();
    renderStockAlerts();
    renderDonorsTable();
    renderRequestsTable();
    renderRecentActivity();
    renderFullActivity();
}

function renderStats() {
    const totalUnits = Object.values(bloodStock).reduce((a, b) => a + b, 0);
    animateNumber('totalUnits', totalUnits);
    animateNumber('totalDonors', donors.length);
    animateNumber('totalRequests', requests.filter(r => r.status === 'Pending').length);
    animateNumber('totalFulfilled', requests.filter(r => r.status === 'Fulfilled').length);
}

function animateNumber(id, target) {
    const el = document.getElementById(id);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 30));
    const interval = setInterval(() => {
        current += step;
        if (current >= target) {
            current = target;
            clearInterval(interval);
        }
        el.textContent = current;
    }, 30);
}

function renderBloodStockGrid() {
    const grid = document.getElementById('bloodStockGrid');
    const maxUnits = Math.max(...Object.values(bloodStock), 1);
    grid.innerHTML = bloodTypes.map(bt => {
        const units = bloodStock[bt];
        const pct = Math.round((units / maxUnits) * 100);
        const isPos = bt.includes('+');
        return `
            <div class="blood-type-card ${isPos ? 'bt-positive' : 'bt-negative'}">
                <div class="bt-type">${bt}</div>
                <div class="bt-units">${units}</div>
                <div class="bt-label">Units</div>
                <div class="bt-bar"><div class="bt-bar-fill" style="width:${pct}%"></div></div>
            </div>
        `;
    }).join('');
}

function renderStockChart() {
    const container = document.getElementById('stockChart');
    const maxUnits = Math.max(...Object.values(bloodStock), 1);
    container.innerHTML = bloodTypes.map(bt => {
        const units = bloodStock[bt];
        const heightPct = Math.round((units / maxUnits) * 100);
        const isPos = bt.includes('+');
        const color = isPos ? 'linear-gradient(to top, #DC2626, #F87171)' : 'linear-gradient(to top, #2563EB, #60A5FA)';
        return `
            <div class="chart-bar-wrap">
                <div class="chart-value">${units}</div>
                <div class="chart-bar" style="height:${heightPct}%;background:${color}"></div>
                <div class="chart-label">${bt}</div>
            </div>
        `;
    }).join('');
}

function renderStockDistChart() {
    const container = document.getElementById('stockDistChart');
    const positive = bloodTypes.filter(b => b.includes('+')).reduce((s, b) => s + bloodStock[b], 0);
    const negative = bloodTypes.filter(b => b.includes('-')).reduce((s, b) => s + bloodStock[b], 0);
    const total = positive + negative;
    const posPct = Math.round((positive / total) * 100);
    const negPct = 100 - posPct;

    container.innerHTML = `
        <div style="width:100%;height:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:20px;">
            <div style="display:flex;gap:24px;align-items:center;">
                <div style="text-align:center;">
                    <div style="width:80px;height:80px;border-radius:50%;border:6px solid #EF4444;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;color:#EF4444;">${posPct}%</div>
                    <div style="margin-top:8px;font-size:12px;color:var(--fg-muted);">Positive (${positive})</div>
                </div>
                <div style="text-align:center;">
                    <div style="width:80px;height:80px;border-radius:50%;border:6px solid #3B82F6;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;color:#3B82F6;">${negPct}%</div>
                    <div style="margin-top:8px;font-size:12px;color:var(--fg-muted);">Negative (${negative})</div>
                </div>
            </div>
            <div style="font-size:13px;color:var(--fg-muted);">Total: <strong style="color:var(--fg)">${total} units</strong></div>
        </div>
    `;
}

function renderStockAlerts() {
    const container = document.getElementById('stockAlerts');
    const alerts = bloodTypes
        .filter(bt => bloodStock[bt] < 15)
        .sort((a, b) => bloodStock[a] - bloodStock[b]);

    if (alerts.length === 0) {
        container.innerHTML = '<div style="padding:24px;text-align:center;color:var(--fg-muted);font-size:13px;"><i class="fas fa-check-circle" style="color:var(--success);font-size:24px;display:block;margin-bottom:8px;"></i>Sab blood types ki stock theek hai</div>';
        return;
    }

    container.innerHTML = alerts.map(bt => `
        <div class="activity-item">
            <div class="activity-dot" style="background:#EF4444;"></div>
            <div>
                <div class="activity-text"><span class="pulse-dot"></span><strong>${bt}</strong> blood stock low — sirf <strong>${bloodStock[bt]} units</strong> bache</div>
                <div class="activity-time">Immediate donation zaroori hai</div>
            </div>
        </div>
    `).join('');
}

function renderDonorsTable() {
    const tbody = document.getElementById('donorsTableBody');
    const search = document.getElementById('globalSearch').value.toLowerCase();
    const filtered = donors.filter(d =>
        d.name.toLowerCase().includes(search) ||
        d.blood.toLowerCase().includes(search) ||
        d.city.toLowerCase().includes(search)
    );

    tbody.innerHTML = filtered.map(d => {
        const isPos = d.blood.includes('+');
        const statusClass = d.status === 'Active' ? 'badge-success' : 'badge-warning';
        return `
            <tr>
                <td><strong>${d.name}</strong></td>
                <td><span class="blood-badge ${isPos ? 'pos' : 'neg'}">${d.blood}</span></td>
                <td>${d.age}</td>
                <td>${d.phone}</td>
                <td>${d.lastDonate}</td>
                <td><span class="badge ${statusClass}">${d.status}</span></td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="confirmDelete('donor', ${d.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `;
    }).join('');

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--fg-muted);">Koi donor nahi mila</td></tr>';
    }
}

function renderRequestsTable() {
    const tbody = document.getElementById('requestsTableBody');
    const search = document.getElementById('globalSearch').value.toLowerCase();
    const filtered = requests.filter(r =>
        r.patient.toLowerCase().includes(search) ||
        r.blood.toLowerCase().includes(search) ||
        r.hospital.toLowerCase().includes(search)
    );

    tbody.innerHTML = filtered.map(r => {
        const isPos = r.blood.includes('+');
        let urgencyClass = 'badge-info';
        if (r.urgency === 'Urgent') urgencyClass = 'badge-warning';
        if (r.urgency === 'Critical') urgencyClass = 'badge-danger';
        let statusClass = 'badge-warning';
        if (r.status === 'Fulfilled') statusClass = 'badge-success';
        if (r.status === 'Rejected') statusClass = 'badge-danger';

        const actionBtn = r.status === 'Pending'
            ? `<button class="btn btn-primary btn-sm" onclick="fulfillRequest(${r.id})"><i class="fas fa-check"></i> Fulfill</button>`
            : `<span style="font-size:12px;color:var(--fg-muted);">—</span>`;

        return `
            <tr>
                <td><strong>${r.patient}</strong></td>
                <td><span class="blood-badge ${isPos ? 'pos' : 'neg'}">${r.blood}</span></td>
                <td>${r.units}</td>
                <td>${r.hospital}</td>
                <td><span class="badge ${urgencyClass}">${r.urgency === 'Critical' ? '<span class="pulse-dot"></span>' : ''}${r.urgency}</span></td>
                <td><span class="badge ${statusClass}">${r.status}</span></td>
                <td>${actionBtn}</td>
            </tr>
        `;
    }).join('');

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:32px;color:var(--fg-muted);">Koi request nahi mili</td></tr>';
    }
}

function renderRecentActivity() {
    const container = document.getElementById('recentActivityDash');
    container.innerHTML = activityLog.slice(0, 5).map(a => `
        <div class="activity-item">
            <div class="activity-dot" style="background:${a.color};"></div>
            <div>
                <div class="activity-text">${a.text}</div>
                <div class="activity-time">${a.time}</div>
            </div>
        </div>
    `).join('');
}

function renderFullActivity() {
    const container = document.getElementById('fullActivityLog');
    container.innerHTML = activityLog.map(a => `
        <div class="activity-item">
            <div class="activity-dot" style="background:${a.color};"></div>
            <div>
                <div class="activity-text">${a.text}</div>
                <div class="activity-time">${a.time}</div>
            </div>
        </div>
    `).join('');
}

// ===== ACTIONS =====
function addDonor() {
    const name = document.getElementById('donorName').value.trim();
    const blood = document.getElementById('donorBlood').value;
    const age = parseInt(document.getElementById('donorAge').value);
    const gender = document.getElementById('donorGender').value;
    const phone = document.getElementById('donorPhone').value.trim();
    const city = document.getElementById('donorCity').value.trim();

    if (!name || !blood || !age || !gender || !phone || !city) {
        showToast('Sab fields bharein', 'error');
        return;
    }

    if (age < 18 || age > 65) {
        showToast('Age 18-65 ke beech honi chahiye', 'error');
        return;
    }

    const today = new Date().toISOString().split('T')[0];
    donors.push({
        id: nextDonorId++,
        name, blood, age, gender, phone, city,
        lastDonate: today,
        status: 'Active'
    });

    bloodStock[blood] = (bloodStock[blood] || 0) + 1;

    activityLog.unshift({
        text: `<strong>${name}</strong> registered as new donor — ${blood}`,
        time: 'Abhi',
        color: '#F59E0B'
    });

    clearDonorForm();
    renderAll();
    showToast(`${name} successfully registered!`, 'success');
    navigateTo('donors');
}

function clearDonorForm() {
    document.getElementById('donorName').value = '';
    document.getElementById('donorBlood').value = '';
    document.getElementById('donorAge').value = '';
    document.getElementById('donorGender').value = '';
    document.getElementById('donorPhone').value = '';
    document.getElementById('donorCity').value = '';
}

function addRequest() {
    const patient = document.getElementById('reqPatient').value.trim();
    const blood = document.getElementById('reqBlood').value;
    const units = parseInt(document.getElementById('reqUnits').value);
    const urgency = document.getElementById('reqUrgency').value;
    const hospital = document.getElementById('reqHospital').value.trim();
    const doctor = document.getElementById('reqDoctor').value.trim();

    if (!patient || !blood || !units || !hospital || !doctor) {
        showToast('Sab fields bharein', 'error');
        return;
    }

    if (units < 1 || units > 5) {
        showToast('Units 1-5 ke beech honi chahiye', 'error');
        return;
    }

    requests.push({
        id: nextRequestId++,
        patient, blood, units, hospital, doctor, urgency,
        status: 'Pending'
    });

    const urgencyColor = urgency === 'Critical' ? '#EF4444' : urgency === 'Urgent' ? '#F59E0B' : '#3B82F6';
    activityLog.unshift({
        text: `<strong>${patient}</strong> ke liye ${blood} blood request — ${urgency} (${units} units)`,
        time: 'Abhi',
        color: urgencyColor
    });

    clearRequestForm();
    renderAll();
    showToast(`Request for ${patient} created!`, 'success');
    navigateTo('requests');
}

function clearRequestForm() {
    document.getElementById('reqPatient').value = '';
    document.getElementById('reqBlood').value = '';
    document.getElementById('reqUnits').value = '1';
    document.getElementById('reqUrgency').value = 'Normal';
    document.getElementById('reqHospital').value = '';
    document.getElementById('reqDoctor').value = '';
}

function fulfillRequest(id) {
    const req = requests.find(r => r.id === id);
    if (!req) return;

    if ((bloodStock[req.blood] || 0) < req.units) {
        showToast(`${req.blood} mein ${req.units} units available nahi hain!`, 'error');
        return;
    }

    bloodStock[req.blood] -= req.units;
    req.status = 'Fulfilled';

    activityLog.unshift({
        text: `<strong>${req.patient}</strong> ki request fulfill — ${req.blood} ${req.units} units delivered`,
        time: 'Abhi',
        color: '#10B981'
    });

    renderAll();
    showToast(`${req.patient} ki request fulfill ho gayi!`, 'success');
}

function confirmDelete(type, id) {
    deleteTarget = { type, id };
    document.getElementById('deleteModal').classList.add('show');
    document.getElementById('confirmDeleteBtn').onclick = function() {
        if (deleteTarget.type === 'donor') {
            const donor = donors.find(d => d.id === deleteTarget.id);
            donors = donors.filter(d => d.id !== deleteTarget.id);
            activityLog.unshift({
                text: `<strong>${donor ? donor.name : 'Donor'}</strong> ko system se hata diya gaya`,
                time: 'Abhi',
                color: '#EF4444'
            });
        }
        closeModal('deleteModal');
        renderAll();
        showToast('Successfully deleted', 'info');
    };
}

function closeModal(id) {
    document.getElementById(id).classList.remove('show');
    deleteTarget = null;
}

document.getElementById('deleteModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal('deleteModal');
});

document.getElementById('photoDeleteModal').addEventListener('click', function(e) {
    if (e.target === this) closeModal('photoDeleteModal');
});

// Global search
document.getElementById('globalSearch').addEventListener('input', function() {
    renderDonorsTable();
    renderRequestsTable();
});

// ===== TOAST =====
function showToast(message, type) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3200);
}

// ===== BLOOD DROP ANIMATION =====
function createDrops() {
    const container = document.getElementById('bloodDrops');
    for (let i = 0; i < 20; i++) {
        const drop = document.createElement('div');
        drop.className = 'drop';
        drop.innerHTML = '<i class="fas fa-tint"></i>';
        drop.style.left = Math.random() * 100 + '%';
        drop.style.fontSize = (12 + Math.random() * 20) + 'px';
        drop.style.animationDuration = (4 + Math.random() * 6) + 's';
        drop.style.animationDelay = Math.random() * 5 + 's';
        drop.style.opacity = 0.1 + Math.random() * 0.15;
        container.appendChild(drop);
    }
}
createDrops();

// Auto-focus
document.getElementById('loginEmail').focus();
