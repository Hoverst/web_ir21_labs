const API_URL = '/api/pools';

let pools = [];
let currentEditId = null;

const poolsContainer = document.getElementById('poolsContainer');
const searchInput = document.getElementById('searchInput');
const sortToggle = document.getElementById('sortToggle');
const calculateBtn = document.getElementById('calculateBtn');
const totalVolumeDisplay = document.getElementById('totalVolumeDisplay');

const createForm = document.getElementById('createForm');
const editForm = document.getElementById('editForm');
const errorMessage = document.getElementById('errorMessage');

const VALIDATION_MESSAGE =
    'Please ensure all fields are filled out correctly. Numeric values must be greater than 0.';

async function request(url, options = {}) {
    let response;
    try {
        response = await fetch(url, {
            headers: { 'Content-Type': 'application/json' },
            ...options
        });
    } catch (err) {
        throw new Error('Cannot reach the server. Is it running?');
    }

    const data = response.status === 204 ? null : await response.json();

    if (!response.ok) {
        throw new Error((data && data.error) || 'Something went wrong.');
    }
    return data;
}

async function loadPools() {
    try {
        pools = await request(API_URL);              
        renderPools();
    } catch (err) {
        showErrorModal(err.message);
    }
}

async function deletePool(id) {
    if (!confirm('Delete this pool?')) return;

    try {
        await request(`${API_URL}/${id}`, { method: 'DELETE' });  
        await loadPools();
        resetTotal();
    } catch (err) {
        showErrorModal(err.message);
    }
}


function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getVisiblePools() {
    const searchTerm = searchInput.value.toLowerCase();
    return pools.filter(pool => pool.address.toLowerCase().includes(searchTerm));
}

function renderPools() {
    const filteredPools = getVisiblePools();

    if (sortToggle.checked) {
        filteredPools.sort((a, b) => b.volume - a.volume);
    }

    poolsContainer.innerHTML = filteredPools.map(pool => `
        <div class="pool-card">
            <div class="pool-image"></div>
            <div class="pool-body">
                <h3 class="pool-address">${escapeHtml(pool.address)}</h3>
                <div class="pool-row">
                    <span class="pool-row-label">Volume:</span>
                    <span>${pool.volume.toLocaleString()} L</span>
                </div>
                <div class="pool-row pool-row-last">
                    <span class="pool-row-label">Max visitors:</span>
                    <span>${pool.maxVisitors}</span>
                </div>
                <div class="pool-actions">
                    <button class="btn btn-edit" onclick="openEditModal(${pool.id})">Edit</button>
                    <button class="btn btn-danger btn-delete" onclick="deletePool(${pool.id})">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

function calculateTotalVolume() {
    const total = getVisiblePools().reduce((sum, pool) => sum + pool.volume, 0);
    totalVolumeDisplay.textContent = `${total.toLocaleString()} L`;
}

function resetTotal() {
    totalVolumeDisplay.textContent = '0 L';
}


function openModal(modalId) {
    document.getElementById(modalId).classList.add('is-open');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('is-open');
}

function showErrorModal(message) {
    errorMessage.textContent = message;
    openModal('errorModal');
}

function openEditModal(id) {
    const pool = pools.find(p => p.id === id);
    if (!pool) return;

    currentEditId = id;
    document.getElementById('editAddress').value = pool.address;
    document.getElementById('editVolume').value = pool.volume;
    document.getElementById('editMaxVisitors').value = pool.maxVisitors;

    openModal('editModal');
}


searchInput.addEventListener('input', renderPools);
sortToggle.addEventListener('change', renderPools);
calculateBtn.addEventListener('click', calculateTotalVolume);

createForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (!this.checkValidity()) {
        showErrorModal(VALIDATION_MESSAGE);
        return;
    }

    const body = {
        address: document.getElementById('createAddress').value.trim(),
        volume: parseInt(document.getElementById('createVolume').value, 10),
        maxVisitors: parseInt(document.getElementById('createMaxVisitors').value, 10)
    };

    try {
        await request(API_URL, { method: 'POST', body: JSON.stringify(body) });  
        closeModal('createModal');
        this.reset();
        await loadPools();
        resetTotal();
    } catch (err) {
        showErrorModal(err.message);
    }
});

editForm.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (!this.checkValidity()) {
        showErrorModal(VALIDATION_MESSAGE);
        return;
    }

    const body = {
        address: document.getElementById('editAddress').value.trim(),
        volume: parseInt(document.getElementById('editVolume').value, 10),
        maxVisitors: parseInt(document.getElementById('editMaxVisitors').value, 10)
    };

    try {
        await request(`${API_URL}/${currentEditId}`, {                            
            method: 'PUT',
            body: JSON.stringify(body)
        });
        closeModal('editModal');
        await loadPools();
        resetTotal();
    } catch (err) {
        showErrorModal(err.message);
    }
});

const blockedKeys = ['e', 'E', '+', '.', ','];

document.querySelectorAll('input[type="number"]').forEach(input => {
    input.addEventListener('keydown', e => {
        if (blockedKeys.includes(e.key)) e.preventDefault();
    });

    input.addEventListener('paste', e => {
        const text = (e.clipboardData || window.clipboardData).getData('text');
        if (!/^-?\d+$/.test(text)) e.preventDefault();
    });

    input.addEventListener('drop', e => {
        const text = e.dataTransfer.getData('text');
        if (!/^-?\d+$/.test(text)) e.preventDefault();
    });
});

loadPools();
