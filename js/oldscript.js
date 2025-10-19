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
}

function handleFormSubmissions() {
    // Login Form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const role = document.getElementById('role').value;
            
            // Simulasi login berhasil
            alert(`Login berhasil sebagai ${role}`);
            window.location.href = 'dashboard.html';
        });
    }
    
    // Pengajuan Form
    const pengajuanForm = document.getElementById('pengajuanForm');
    if (pengajuanForm) {
        pengajuanForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simulasi pengajuan berhasil
            alert('Pengajuan berhasil dikirim! Anda akan menerima notifikasi via email.');
            window.location.href = 'dashboard.html';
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
                alert('Format nomor permohonan tidak valid. Contoh: PTSP/2024/00123');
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

function initFileUpload() {
    const fileInput = document.getElementById('dokumen');
    const fileList = document.getElementById('fileList');
    
    if (fileInput && fileList) {
        fileInput.addEventListener('change', function(e) {
            fileList.innerHTML = '';
            
            Array.from(e.target.files).forEach((file, index) => {
                const fileItem = document.createElement('div');
                fileItem.style.cssText = `
                    display: flex; 
                    justify-content: between; 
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
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 5px;
        color: white;
        z-index: 1000;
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
    
    notification.style.background = colors[type] || colors.info;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Tambahkan CSS animations
const style = document.createElement('style');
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
}

// Call this in your initApp function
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

// Add these utility functions for admin
function exportToExcel() {
    alert('Fitur export ke Excel akan diimplementasikan!');
}

function bulkApprove() {
    const selected = document.querySelectorAll('.row-select:checked');
    if (selected.length === 0) {
        alert('Pilih setidaknya satu pengajuan!');
        return;
    }
    
    if (confirm(`Apakah Anda yakin ingin menyetujui ${selected.length} pengajuan?`)) {
        alert(`${selected.length} pengajuan berhasil disetujui!`);
    }
}

function bulkReject() {
    const selected = document.querySelectorAll('.row-select:checked');
    if (selected.length === 0) {
        alert('Pilih setidaknya satu pengajuan!');
        return;
    }
    
    const reason = prompt('Alasan penolakan untuk semua pengajuan terpilih:');
    if (reason) {
        alert(`${selected.length} pengajuan telah ditolak!`);
    }
}