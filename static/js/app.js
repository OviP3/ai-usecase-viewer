// Global data storage
let allData = {
    usecases: [],
    roles: [],
    meetings: [],
    operations: []
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    setupEventListeners();
});

// Load data from API
async function loadData() {
    showLoading(true);
    try {
        const response = await fetch('/api/data');
        allData = await response.json();
        
        // Populate selectors
        populateRoleSelector();
        populateMeetingSelector();
        
        // Show all use cases by default in "All" tab
        displayAllUseCases();
        
        // Update statistics
        updateStatistics(allData.usecases.length, allData.usecases.length);
        
        showLoading(false);
    } catch (error) {
        console.error('Error loading data:', error);
        showError('Failed to load data. Please refresh the page.');
        showLoading(false);
    }
}

// Populate role selector
function populateRoleSelector() {
    const selector = document.getElementById('roleSelector');
    selector.innerHTML = '';
    
    allData.roles.forEach(role => {
        const option = document.createElement('option');
        option.value = role.name;
        option.textContent = role.name + (role.domain ? ` (${role.domain})` : '');
        selector.appendChild(option);
    });
}

// Populate meeting selector
function populateMeetingSelector() {
    const selector = document.getElementById('meetingSelector');
    selector.innerHTML = '';
    
    allData.meetings.forEach(meeting => {
        const option = document.createElement('option');
        option.value = meeting.name;
        option.textContent = meeting.name + (meeting.domain ? ` (${meeting.domain})` : '');
        selector.appendChild(option);
    });
}

// Setup event listeners
function setupEventListeners() {
    // Role selector
    document.getElementById('roleSelector').addEventListener('change', filterByRoles);
    document.getElementById('clearRoleSelection').addEventListener('click', clearRoleSelection);
    document.getElementById('selectAllRoles').addEventListener('click', selectAllRoles);
    
    // Meeting selector
    document.getElementById('meetingSelector').addEventListener('change', filterByMeetings);
    document.getElementById('clearMeetingSelection').addEventListener('click', clearMeetingSelection);
    document.getElementById('selectAllMeetings').addEventListener('click', selectAllMeetings);
    
    // Search input
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    
    // Tab changes
    document.querySelectorAll('button[data-bs-toggle="tab"]').forEach(tab => {
        tab.addEventListener('shown.bs.tab', handleTabChange);
    });
}

// Filter use cases by selected roles
function filterByRoles() {
    const selector = document.getElementById('roleSelector');
    const selectedRoles = Array.from(selector.selectedOptions).map(opt => opt.value);
    
    if (selectedRoles.length === 0) {
        document.getElementById('rolesResults').innerHTML = `
            <div class="alert alert-info">
                <i class="fas fa-info-circle"></i> Select one or more roles to view related use cases
            </div>
        `;
        updateStatistics(allData.usecases.length, 0);
        return;
    }
    
    // Filter use cases that contain any of the selected roles
    const filteredUseCases = allData.usecases.filter(usecase => {
        return selectedRoles.some(role => 
            usecase.roles.toLowerCase().includes(role.toLowerCase())
        );
    });
    
    displayUseCases(filteredUseCases, 'rolesResults');
    updateStatistics(allData.usecases.length, filteredUseCases.length);
}

// Filter use cases by selected meetings
function filterByMeetings() {
    const selector = document.getElementById('meetingSelector');
    const selectedMeetings = Array.from(selector.selectedOptions).map(opt => opt.value);
    
    if (selectedMeetings.length === 0) {
        document.getElementById('meetingsResults').innerHTML = `
            <div class="alert alert-info">
                <i class="fas fa-info-circle"></i> Select one or more meetings to view related use cases
            </div>
        `;
        updateStatistics(allData.usecases.length, 0);
        return;
    }
    
    // Filter use cases that contain any of the selected meetings
    const filteredUseCases = allData.usecases.filter(usecase => {
        return selectedMeetings.some(meeting => 
            usecase.meetings.toLowerCase().includes(meeting.toLowerCase())
        );
    });
    
    displayUseCases(filteredUseCases, 'meetingsResults');
    updateStatistics(allData.usecases.length, filteredUseCases.length);
}

// Handle search
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase();
    
    if (searchTerm === '') {
        displayAllUseCases();
        return;
    }
    
    const filteredUseCases = allData.usecases.filter(usecase => {
        return (
            usecase.name.toLowerCase().includes(searchTerm) ||
            usecase.description.toLowerCase().includes(searchTerm) ||
            usecase.roles.toLowerCase().includes(searchTerm) ||
            usecase.meetings.toLowerCase().includes(searchTerm) ||
            usecase.operations.toLowerCase().includes(searchTerm)
        );
    });
    
    displayUseCases(filteredUseCases, 'allResults');
    updateStatistics(allData.usecases.length, filteredUseCases.length);
}

// Display all use cases
function displayAllUseCases() {
    displayUseCases(allData.usecases, 'allResults');
    updateStatistics(allData.usecases.length, allData.usecases.length);
}

// Display use cases in specified container
function displayUseCases(usecases, containerId) {
    const container = document.getElementById(containerId);
    
    if (usecases.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <h5>No use cases found</h5>
                <p>Try adjusting your filters or search terms</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = usecases.map((usecase, index) => 
        createUseCaseCard(usecase, `${containerId}-${index}`)
    ).join('');
    
    // Add click event listeners to cards
    container.querySelectorAll('.usecase-card').forEach(card => {
        card.addEventListener('click', toggleUseCaseDetails);
    });
}

// Create HTML for a use case card
function createUseCaseCard(usecase, id) {
    const hasDescription = usecase.description && usecase.description !== 'nan';
    const hasRoles = usecase.roles && usecase.roles !== 'nan' && usecase.roles !== '';
    const hasMeetings = usecase.meetings && usecase.meetings !== 'nan' && usecase.meetings !== '';
    const hasOperations = usecase.operations && usecase.operations !== 'nan' && usecase.operations !== '';
    
    return `
        <div class="card usecase-card shadow-sm" data-usecase-id="${id}">
            <div class="usecase-header">
                <h5 class="usecase-title">${escapeHtml(usecase.name)}</h5>
                <i class="fas fa-chevron-down expand-icon"></i>
            </div>
            <div class="usecase-details" id="details-${id}">
                ${hasDescription ? `
                    <div class="detail-item">
                        <span class="detail-label">Description</span>
                        <div class="detail-value">${escapeHtml(usecase.description)}</div>
                    </div>
                ` : ''}
                
                ${hasRoles ? `
                    <div class="detail-item">
                        <span class="detail-label">Roles</span>
                        <div class="detail-value">
                            ${parseList(usecase.roles).map(role => 
                                `<span class="badge bg-primary">${escapeHtml(role)}</span>`
                            ).join('')}
                        </div>
                    </div>
                ` : ''}
                
                ${hasMeetings ? `
                    <div class="detail-item">
                        <span class="detail-label">Meetings & Artifacts</span>
                        <div class="detail-value">
                            ${parseList(usecase.meetings).map(meeting => 
                                `<span class="badge bg-info">${escapeHtml(meeting)}</span>`
                            ).join('')}
                        </div>
                    </div>
                ` : ''}
                
                ${hasOperations ? `
                    <div class="detail-item">
                        <span class="detail-label">Operations</span>
                        <div class="detail-value">
                            ${parseList(usecase.operations).map(op => 
                                `<span class="badge bg-secondary">${escapeHtml(op)}</span>`
                            ).join('')}
                        </div>
                    </div>
                ` : ''}
                
                ${usecase.status && usecase.status !== 'nan' ? `
                    <div class="detail-item">
                        <span class="detail-label">Status</span>
                        <div class="detail-value">
                            <span class="badge bg-success status-badge">${escapeHtml(usecase.status)}</span>
                        </div>
                    </div>
                ` : ''}
                
                ${usecase.automatable && usecase.automatable !== 'nan' ? `
                    <div class="detail-item">
                        <span class="detail-label">Automatable</span>
                        <div class="detail-value">${escapeHtml(usecase.automatable)}</div>
                    </div>
                ` : ''}
                
                ${usecase.automated && usecase.automated !== 'nan' ? `
                    <div class="detail-item">
                        <span class="detail-label">Automated</span>
                        <div class="detail-value">${escapeHtml(usecase.automated)}</div>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
}

// Toggle use case details
function toggleUseCaseDetails(event) {
    const card = event.currentTarget;
    const usecaseId = card.getAttribute('data-usecase-id');
    const details = document.getElementById(`details-${usecaseId}`);
    const icon = card.querySelector('.expand-icon');
    
    details.classList.toggle('show');
    icon.classList.toggle('rotated');
    card.classList.toggle('expanded');
}

// Parse comma-separated list
function parseList(str) {
    if (!str || str === 'nan' || str === '') return [];
    return str.split(/[,\n]/).map(item => item.trim()).filter(item => item !== '');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Clear role selection
function clearRoleSelection() {
    const selector = document.getElementById('roleSelector');
    selector.selectedIndex = -1;
    document.getElementById('rolesResults').innerHTML = `
        <div class="alert alert-info">
            <i class="fas fa-info-circle"></i> Select one or more roles to view related use cases
        </div>
    `;
    updateStatistics(allData.usecases.length, 0);
}

// Select all roles
function selectAllRoles() {
    const selector = document.getElementById('roleSelector');
    for (let i = 0; i < selector.options.length; i++) {
        selector.options[i].selected = true;
    }
    filterByRoles();
}

// Clear meeting selection
function clearMeetingSelection() {
    const selector = document.getElementById('meetingSelector');
    selector.selectedIndex = -1;
    document.getElementById('meetingsResults').innerHTML = `
        <div class="alert alert-info">
            <i class="fas fa-info-circle"></i> Select one or more meetings to view related use cases
        </div>
    `;
    updateStatistics(allData.usecases.length, 0);
}

// Select all meetings
function selectAllMeetings() {
    const selector = document.getElementById('meetingSelector');
    for (let i = 0; i < selector.options.length; i++) {
        selector.options[i].selected = true;
    }
    filterByMeetings();
}

// Handle tab changes
function handleTabChange(event) {
    const targetId = event.target.getAttribute('data-bs-target');
    
    if (targetId === '#all-view') {
        displayAllUseCases();
    } else if (targetId === '#roles-view') {
        filterByRoles();
    } else if (targetId === '#meetings-view') {
        filterByMeetings();
    }
}

// Update statistics
function updateStatistics(total, displayed) {
    document.getElementById('totalUseCases').textContent = total;
    document.getElementById('displayedUseCases').textContent = displayed;
    document.getElementById('totalRoles').textContent = allData.roles.length;
}

// Show/hide loading spinner
function showLoading(show) {
    const spinner = document.getElementById('loadingSpinner');
    const content = document.querySelector('.container-fluid');
    
    if (show) {
        spinner.style.display = 'block';
        if (content) content.style.display = 'none';
    } else {
        spinner.style.display = 'none';
        if (content) content.style.display = 'block';
    }
}

// Show error message
function showError(message) {
    const container = document.querySelector('.container-fluid');
    container.innerHTML = `
        <div class="alert alert-danger" role="alert">
            <i class="fas fa-exclamation-triangle"></i> ${message}
        </div>
    `;
}
