// Global JavaScript untuk aplikasi PTSP MAN Ambon

document.addEventListener('DOMContentLoaded', function() {
    // Initialize aplikasi
    initApp();
});

function initApp() {
    // Handle form submissions
    handleFormSubmissions();
    
    // Initialize file upload
    initFileUpload();
    
    // Initialize tracking
    initTracking();
    
    // Initialize admin functions
    initAdminFunctions();
}

function handleFormSubmissions() {
    // Login Form - FIXED ROLE-BASED REDIRECTION
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;
            
            // Validasi form
            if (!username || !password || !role) {
                showNotification('Harap isi semua field!', 'error');
                return;
            }
            
            // Simulasi login berhasil dengan redirect berdasarkan role
            showNotification(`Login berhasil sebagai ${role}`, 'success');
            
            // Redirect berdasarkan role yang dipilih
            setTimeout(() => {
                switch(role) {
                    case 'admin':
                        window.location.href = '../admin/admin-dashboard.html';
                        break;
                    case 'guru':
                        window.location.href = 'dashboard.html?role=guru';
                        break;
                    case 'orangtua':
                        window.location.href = 'dashboard.html?role=orangtua';
                        break;
                    case 'siswa':
                    default:
                        window.location.href = 'dashboard.html';
                        break;
                }
            }, 1000);
        });
    }
    
    // Pengajuan Form
    const pengajuanForm = document.getElementById('pengajuanForm');
    if (pengajuanForm) {
        pengajuanForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validasi form pengajuan
            const jenisLayanan = document.getElementById('jenisLayanan').value;
            const keterangan = document.getElementById('keterangan').value;
            
            if (!jenisLayanan || !keterangan) {
                showNotification('Harap isi semua field yang wajib!', 'error');
                return;
            }
            
            // Simulasi pengajuan berhasil
            showNotification('Pengajuan berhasil dikirim! Anda akan menerima notifikasi via email.', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 2000);
        });
    }
    
    // Tracking Form
    const trackingForm = document.getElementById('trackingForm');
    if (trackingForm) {
        trackingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const nomorPermohonan = document.getElementById('nomorPermohonan').value;
            
            // Validasi format nomor permohonan
            if (!nomorPermohonan.match(/^PTSP\/\d{4}\/\d+$/)) {
                showNotification('Format nomor permohonan tidak valid. Contoh: PTSP/2024/00123', 'error');
                return;
            }
            
            // Tampilkan hasil tracking
            document.getElementById('trackingResult').style.display = 'block';
            
            // Scroll ke hasil
            document.getElementById('trackingResult').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }
}

// Admin specific functions
function initAdminFunctions() {
    // Initialize admin sidebar toggle for mobile
    const adminSidebar = document.querySelector('.admin-sidebar');
    const adminContent = document.querySelector('.admin-content');
    
    if (adminSidebar && adminContent) {
        // Add mobile menu toggle if needed
        if (window.innerWidth < 768) {
            // You can add a hamburger menu here for mobile
        }
    }
    
    // Handle admin specific form submissions
    const adminForms = document.querySelectorAll('form[id^="admin"]');
    adminForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Aksi admin berhasil dilakukan!', 'success');
        });
    });
}

function initFileUpload() {
    const fileInput = document.getElementById('dokumen');
    const fileList = document.getElementById('fileList');
    
    if (fileInput && fileList) {
        fileInput.addEventListener('change', function(e) {
            fileList.innerHTML = '';
            
            Array.from(e.target.files).forEach((file, index) => {
                // Validasi ukuran file (maks 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    showNotification(`File ${file.name} terlalu besar. Maksimal 5MB.`, 'error');
                    return;
                }
                
                // Validasi tipe file
                const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'];
                if (!allowedTypes.includes(file.type)) {
                    showNotification(`File ${file.name} harus berupa JPG, PNG, atau PDF.`, 'error');
                    return;
                }
                
                const fileItem = document.createElement('div');
                fileItem.style.cssText = `
                    display: flex; 
                    justify-content: space-between; 
                    align-items: center; 
                    padding: 10px; 
                    background: #f8fafc; 
                    border-radius: 5px; 
                    margin-bottom: 10px;
                `;
                
                fileItem.innerHTML = `
                    <div style="flex: 1;">
                        <i class="fas fa-file" style="margin-right: 10px;"></i>
                        ${file.name}
                    </div>
                    <div style="color: var(--gray); font-size: 0.9rem;">
                        ${formatFileSize(file.size)}
                    </div>
                    <button type="button" onclick="removeFile(${index})" style="background: none; border: none; color: var(--danger); margin-left: 10px; cursor: pointer;">
                        <i class="fas fa-times"></i>
                    </button>
                `;
                
                fileList.appendChild(fileItem);
            });
        });
    }
}

function initTracking() {
    // Prefill nomor permohonan dari URL parameter (jika ada)
    const urlParams = new URLSearchParams(window.location.search);
    const nomor = urlParams.get('nomor');
    if (nomor) {
        document.getElementById('nomorPermohonan').value = nomor;
        
        // Trigger tracking
        setTimeout(() => {
            document.getElementById('trackingForm').dispatchEvent(new Event('submit'));
        }, 500);
    }
}

// Utility Functions
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function removeFile(index) {
    const fileInput = document.getElementById('dokumen');
    const files = Array.from(fileInput.files);
    files.splice(index, 1);
    
    // Create new FileList (simulasi)
    const dt = new DataTransfer();
    files.forEach(file => dt.items.add(file));
    fileInput.files = dt.files;
    
    // Trigger change event untuk update UI
    fileInput.dispatchEvent(new Event('change'));
}

// Smooth scrolling untuk anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.custom-notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = 'custom-notification';
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        animation: slideIn 0.3s ease;
    `;
    
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    
    // Add icon based on type
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    notification.style.background = colors[type] || colors.info;
    notification.innerHTML = `
        <i class="fas ${icons[type]}" style="margin-right: 10px;"></i>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add CSS animations for notifications
if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Admin specific bulk actions
function exportToExcel() {
    showNotification('Fitur export ke Excel akan diimplementasikan!', 'info');
}

function bulkApprove() {
    const selected = document.querySelectorAll('.row-select:checked');
    if (selected.length === 0) {
        showNotification('Pilih setidaknya satu pengajuan!', 'warning');
        return;
    }
    
    if (confirm(`Apakah Anda yakin ingin menyetujui ${selected.length} pengajuan?`)) {
        showNotification(`${selected.length} pengajuan berhasil disetujui!`, 'success');
    }
}

function bulkReject() {
    const selected = document.querySelectorAll('.row-select:checked');
    if (selected.length === 0) {
        showNotification('Pilih setidaknya satu pengajuan!', 'warning');
        return;
    }
    
    const reason = prompt('Alasan penolakan untuk semua pengajuan terpilih:');
    if (reason) {
        showNotification(`${selected.length} pengajuan telah ditolak!`, 'success');
    }
}

// Role-based dashboard customization
function customizeDashboardByRole() {
    const urlParams = new URLSearchParams(window.location.search);
    const role = urlParams.get('role');
    
    if (role) {
        const dashboardTitle = document.querySelector('.dashboard h2');
        if (dashboardTitle) {
            switch(role) {
                case 'guru':
                    dashboardTitle.textContent = 'Dashboard Guru/Staff';
                    break;
                case 'orangtua':
                    dashboardTitle.textContent = 'Dashboard Orang Tua';
                    break;
            }
        }
    }
}

// Panggil fungsi kustomisasi dashboard saat halaman dimuat
if (window.location.pathname.includes('dashboard.html')) {
    document.addEventListener('DOMContentLoaded', customizeDashboardByRole);
}