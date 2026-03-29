// Tab Navigation Function
window.showTab = function (tabName) {
    // Hide all tab contents
    const allTabs = document.querySelectorAll('.tab-content');
    allTabs.forEach(tab => {
        tab.classList.add('hidden');
    });

    // Show selected tab
    const selectedTab = document.getElementById(`content-${tabName}`);
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
    }

    // Load dynamic content based on tab
    if (tabName === 'historial' && typeof loadHistoryContent === 'function') {
        loadHistoryContent();
    }

    // For estadisticas, it should already have its initialization logic
    // If needed, we can add it here
};
