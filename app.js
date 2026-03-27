const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const loading = document.getElementById('loading');
const result = document.getElementById('result');
const error = document.getElementById('error');
const originalImg = document.getElementById('originalImg');
const resultImg = document.getElementById('resultImg');
const downloadBtn = document.getElementById('downloadBtn');
const resetBtn = document.getElementById('resetBtn');

let processedImageUrl = '';

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('border-purple-500', 'bg-purple-50');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('border-purple-500', 'bg-purple-50');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('border-purple-500', 'bg-purple-50');
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleFile(file);
    }
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) handleFile(file);
});

async function handleFile(file) {
    error.classList.add('hidden');
    originalImg.src = URL.createObjectURL(file);
    uploadArea.classList.add('hidden');
    loading.classList.remove('hidden');

    try {
        const formData = new FormData();
        formData.append('image', file);

        const response = await fetch('/api/remove-bg', {
            method: 'POST',
            body: formData
        });

        if (!response.ok) throw new Error('处理失败，请重试');

        const blob = await response.blob();
        processedImageUrl = URL.createObjectURL(blob);
        resultImg.src = processedImageUrl;

        loading.classList.add('hidden');
        result.classList.remove('hidden');
    } catch (err) {
        error.textContent = err.message;
        error.classList.remove('hidden');
        reset();
    }
}

downloadBtn.addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = processedImageUrl;
    a.download = 'removed-bg.png';
    a.click();
});

resetBtn.addEventListener('click', reset);

function reset() {
    uploadArea.classList.remove('hidden');
    result.classList.add('hidden');
    loading.classList.add('hidden');
    fileInput.value = '';
}
