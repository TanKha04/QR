let qrcode = null;
let currentFileName = '';

const urlInput = document.getElementById('urlInput');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');
const qrResult = document.getElementById('qrResult');
const qrcodeDiv = document.getElementById('qrcode');

// Modal elements
const modalOverlay = document.getElementById('modalOverlay');
const modalFileName = document.getElementById('modalFileName');
const modalConfirm = document.getElementById('modalConfirm');
const modalCancel = document.getElementById('modalCancel');

// Tạo hiệu ứng Tết
createTetEffects();

// Tạo mã QR - Hiển thị modal đặt tên
generateBtn.addEventListener('click', showFileNameModal);
urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        showFileNameModal();
    }
});

// Modal handlers
modalConfirm.addEventListener('click', confirmAndGenerate);
modalCancel.addEventListener('click', hideModal);
modalFileName.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        confirmAndGenerate();
    }
});

// Click outside modal to close
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        hideModal();
    }
});

function showFileNameModal() {
    const url = urlInput.value.trim();
    
    if (!url) {
        showNotification('Vui lòng nhập đường dẫn website!', 'error');
        urlInput.focus();
        return;
    }
    
    // Tạo tên file gợi ý
    const timestamp = new Date().getTime();
    modalFileName.value = `qr-tet-${timestamp}`;
    
    modalOverlay.classList.add('show');
    setTimeout(() => {
        modalFileName.focus();
        modalFileName.select();
    }, 300);
}

function hideModal() {
    modalOverlay.classList.remove('show');
}

function confirmAndGenerate() {
    currentFileName = modalFileName.value.trim();
    
    if (!currentFileName) {
        const timestamp = new Date().getTime();
        currentFileName = `qr-tet-${timestamp}`;
    }
    
    hideModal();
    generateQRCode();
}

// Reset form
resetBtn.addEventListener('click', () => {
    qrResult.classList.add('hidden');
    urlInput.value = '';
    currentFileName = '';
    urlInput.focus();
    showNotification('🎊 Sẵn sàng tạo mã QR mới!', 'success');
});

function generateQRCode() {
    const url = urlInput.value.trim();
    
    // Xóa QR code cũ nếu có
    qrcodeDiv.innerHTML = '';
    
    // Màu trắng đen truyền thống
    const colorDark = '#000000'; // Đen
    const colorLight = '#ffffff'; // Trắng
    
    // Tạo QR code mới
    qrcode = new QRCode(qrcodeDiv, {
        text: url,
        width: 300,
        height: 300,
        colorDark: colorDark,
        colorLight: colorLight,
        correctLevel: QRCode.CorrectLevel.H
    });
    
    // Hiển thị tên file
    const displayFileName = document.getElementById('displayFileName');
    displayFileName.textContent = `${currentFileName}.png`;
    
    // Hiển thị kết quả
    qrResult.classList.remove('hidden');
    
    // Scroll đến kết quả
    setTimeout(() => {
        qrResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
    
    showNotification('🎉 Mã QR đã được tạo thành công!', 'success');
}

// Tải ảnh QR code
downloadBtn.addEventListener('click', () => {
    const canvas = qrcodeDiv.querySelector('canvas');
    const img = qrcodeDiv.querySelector('img');
    
    if (canvas) {
        downloadFromCanvas(canvas);
    } else if (img) {
        downloadFromImage(img);
    }
});

function showNotification(message, type) {
    // Xóa notification cũ nếu có
    const oldNotif = document.querySelector('.notification');
    if (oldNotif) {
        oldNotif.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${message}
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function downloadFromCanvas(canvas) {
    // Tạo canvas mới với độ phân giải cao, padding và tên file
    const padding = 40;
    const textHeight = 60;
    const size = 600;
    const newCanvas = document.createElement('canvas');
    newCanvas.width = size;
    newCanvas.height = size + textHeight;
    const ctx = newCanvas.getContext('2d');
    
    // Vẽ nền trắng
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size + textHeight);
    
    // Vẽ QR code với padding
    const qrSize = size - (padding * 2);
    ctx.drawImage(canvas, padding, padding, qrSize, qrSize);
    
    // Vẽ tên file phía dưới
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(currentFileName, size / 2, size + (textHeight / 2));
    
    // Tải ảnh chất lượng cao
    const url = newCanvas.toDataURL('image/png', 1.0);
    downloadImage(url);
}

function downloadFromImage(img) {
    // Tạo canvas từ image với padding và tên file
    const padding = 40;
    const textHeight = 60;
    const size = 600;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size + textHeight;
    const ctx = canvas.getContext('2d');
    
    // Vẽ nền trắng
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size + textHeight);
    
    // Vẽ QR code với padding
    const qrSize = size - (padding * 2);
    ctx.drawImage(img, padding, padding, qrSize, qrSize);
    
    // Vẽ tên file phía dưới
    ctx.fillStyle = '#000000';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(currentFileName, size / 2, size + (textHeight / 2));
    
    const url = canvas.toDataURL('image/png', 1.0);
    downloadImage(url);
}

function downloadImage(dataUrl) {
    // Lấy tên file từ input hoặc dùng tên mặc định
    let fileName = qrNameInput.value.trim();
    
    if (!fileName) {
        const timestamp = new Date().getTime();
        fileName = `qrcode-${timestamp}`;
    }
    
    // Đảm bảo tên file không có ký tự đặc biệt
    fileName = fileName.replace(/[^a-zA-Z0-9-_]/g, '-');
    
    const link = document.createElement('a');
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification(`Đã tải về: ${fileName}.png`, 'success');
}


function createTetEffects() {
    const bgAnimation = document.getElementById('bgAnimation');
    
    // Tạo hoa mai rơi
    const flowers = ['🌸', '🌼', '🏵️', '💐', '🌺'];
    for (let i = 0; i < 15; i++) {
        const flower = document.createElement('div');
        flower.className = 'flower';
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        flower.style.left = Math.random() * 100 + '%';
        flower.style.animationDuration = (Math.random() * 5 + 5) + 's';
        flower.style.animationDelay = Math.random() * 5 + 's';
        bgAnimation.appendChild(flower);
    }
    
    // Tạo pháo hoa
    const colors = ['#fbbf24', '#dc2626', '#f59e0b', '#fef3c7'];
    for (let i = 0; i < 8; i++) {
        const firework = document.createElement('div');
        firework.className = 'firework';
        firework.style.background = colors[Math.floor(Math.random() * colors.length)];
        firework.style.left = Math.random() * 100 + '%';
        firework.style.top = Math.random() * 100 + '%';
        firework.style.animationDelay = Math.random() * 2 + 's';
        bgAnimation.appendChild(firework);
    }
    
    // Tạo đèn lồng
    const lanterns = ['🏮', '🎆', '🧧'];
    for (let i = 0; i < 6; i++) {
        const lantern = document.createElement('div');
        lantern.className = 'lantern';
        lantern.textContent = lanterns[Math.floor(Math.random() * lanterns.length)];
        lantern.style.left = (i * 20) + '%';
        lantern.style.top = Math.random() * 30 + '%';
        lantern.style.animationDelay = (i * 0.5) + 's';
        bgAnimation.appendChild(lantern);
    }
}

function downloadImage(dataUrl) {
    // Đảm bảo tên file không có ký tự đặc biệt
    let fileName = currentFileName.replace(/[^a-zA-Z0-9-_]/g, '-');
    
    const link = document.createElement('a');
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification(`🎊 Đã tải về: ${fileName}.png`, 'success');
}

function showNotification(message, type) {
    // Xóa notification cũ nếu có
    const oldNotif = document.querySelector('.notification');
    if (oldNotif) {
        oldNotif.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${message}
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}
