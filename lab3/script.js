const poolsContainer = document.getElementById('poolsContainer');
const searchInput = document.getElementById('searchInput');
const sortToggle = document.getElementById('sortToggle');
const calculateBtn = document.getElementById('calculateBtn');
const totalVolumeDisplay = document.getElementById('totalVolumeDisplay');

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
                    <button type="button" class="btn btn-edit">Edit</button>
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

searchInput.addEventListener('input', renderPools);
sortToggle.addEventListener('change', renderPools);
calculateBtn.addEventListener('click', calculateTotalVolume);

renderPools();
