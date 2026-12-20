let pools = [
    { id: 1, address: "10 Shevchenko St, Lviv", volume: 55000, maxVisitors: 15 },
    { id: 2, address: "45 Svobody Ave, Kyiv", volume: 120000, maxVisitors: 50 },
    { id: 3, address: "8 Franko St, Odesa", volume: 80000, maxVisitors: 30 }
];

let currentEditId = null;

const poolsContainer = document.getElementById('poolsContainer');
const searchInput = document.getElementById('searchInput');
const sortToggle = document.getElementById('sortToggle');
const calculateBtn = document.getElementById('calculateBtn');
const totalVolumeDisplay = document.getElementById('totalVolumeDisplay');

const createForm = document.getElementById('createForm');
const editForm = document.getElementById('editForm');
const errorMessage = document.getElementById('errorMessage');

function renderPools() {
    const searchTerm = searchInput.value.toLowerCase();
    const sortByVolume = sortToggle.checked;

    let filteredPools = pools.filter(pool =>
        pool.address.toLowerCase().includes(searchTerm)
    );

    if (sortByVolume) {
        filteredPools.sort((a, b) => b.volume - a.volume);
    }

    poolsContainer.innerHTML = '';

    const htmlContent = filteredPools.map(pool => `
        <div class="pool-card">
            <div class="pool-image"></div>
            <div class="pool-body">
                <h3 class="pool-address">${pool.address}</h3>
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
                </div>
            </div>
        </div>
    `).join('');

    poolsContainer.insertAdjacentHTML('beforeend', htmlContent);
}

function calculateTotalVolume() {
    const searchTerm = searchInput.value.toLowerCase();

    const visiblePools = pools.filter(pool =>
        pool.address.toLowerCase().includes(searchTerm)
    );

    const total = visiblePools.reduce((sum, pool) => sum + pool.volume, 0);

    totalVolumeDisplay.textContent = `${total.toLocaleString()} L`;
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

createForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!this.checkValidity()) {
        showErrorModal('Please ensure all fields are filled out correctly. Numeric values must be greater than 0.');
        return;
    }

    const address = document.getElementById('createAddress').value.trim();
    const volume = parseInt(document.getElementById('createVolume').value, 10);
    const maxVisitors = parseInt(document.getElementById('createMaxVisitors').value, 10);

    const newPool = {
        id: Date.now(),
        address,
        volume,
        maxVisitors
    };

    pools.push(newPool);
    closeModal('createModal');
    this.reset();
    renderPools();

    totalVolumeDisplay.textContent = "0 L";
});

editForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!this.checkValidity()) {
        showErrorModal('Please ensure all fields are filled out correctly. Numeric values must be greater than 0.');
        return;
    }

    const address = document.getElementById('editAddress').value.trim();
    const volume = parseInt(document.getElementById('editVolume').value, 10);
    const maxVisitors = parseInt(document.getElementById('editMaxVisitors').value, 10);

    const index = pools.findIndex(p => p.id === currentEditId);
    if (index !== -1) {
        pools[index] = { ...pools[index], address, volume, maxVisitors };
    }

    closeModal('editModal');
    renderPools();

    totalVolumeDisplay.textContent = "0 L";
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

renderPools();