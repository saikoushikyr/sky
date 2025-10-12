
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    setupSidebarNavigation();
    setupChartPlaceholder();
    loadDashboardData();
}

// Sidebar Navigation
function setupSidebarNavigation() {
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.dashboard-section');
    
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            
            // Update active menu item
            menuItems.forEach(menuItem => menuItem.classList.remove('active'));
            this.classList.add('active');
            
            // Show target section
            sections.forEach(section => section.classList.remove('active'));
            const targetElement = document.getElementById(targetSection);
            if (targetElement) {
                targetElement.classList.add('active');
            }
            
            // Update URL hash without scrolling
            history.pushState(null, null, `#${targetSection}`);
        });
    });
    
    // Handle initial hash
    const hash = window.location.hash.substring(1);
    if (hash) {
        const targetMenuItem = document.querySelector(`[data-section="${hash}"]`);
        if (targetMenuItem) {
            targetMenuItem.click();
        }
    }
}

// Chart Placeholder
function setupChartPlaceholder() {
    const chartContainer = document.getElementById('portfolioChart');
    if (chartContainer) {
        chartContainer.innerHTML = `
            <div style="text-align: center; color: #64748b;">
                <i class="fas fa-chart-line" style="font-size: 48px; margin-bottom: 16px; opacity: 0.5;"></i>
                <p>Portfolio performance chart will be displayed here</p>
                <p style="font-size: 14px; opacity: 0.7;">Interactive charts coming soon</p>
            </div>
        `;
    }
}

// Load Dashboard Data
function loadDashboardData() {
    // Simulate loading user data
    const userData = {
        name: 'John Doe',
        totalInvested: 12450,
        totalReturns: 2890,
        activeInvestments: 8,
        successfulProjects: 5,
        roi: 23.2
    };
    
    updateDashboardStats(userData);
    loadRecentActivity();
    loadInvestments();
}

function updateDashboardStats(data) {
    // Update stat cards with real data
    const statCards = document.querySelectorAll('.stat-card');
    
    if (statCards.length >= 4) {
        // Total Invested
        const totalInvestedCard = statCards[0];
        const totalInvestedValue = totalInvestedCard.querySelector('h3');
        if (totalInvestedValue) {
            totalInvestedValue.textContent = formatCurrency(data.totalInvested);
        }
        
        // Total Returns
        const totalReturnsCard = statCards[1];
        const totalReturnsValue = totalReturnsCard.querySelector('h3');
        if (totalReturnsValue) {
            totalReturnsValue.textContent = formatCurrency(data.totalReturns);
        }
        
        // Active Investments
        const activeInvestmentsCard = statCards[2];
        const activeInvestmentsValue = activeInvestmentsCard.querySelector('h3');
        if (activeInvestmentsValue) {
            activeInvestmentsValue.textContent = data.activeInvestments.toString();
        }
        
        // Successful Projects
        const successfulProjectsCard = statCards[3];
        const successfulProjectsValue = successfulProjectsCard.querySelector('h3');
        if (successfulProjectsValue) {
            successfulProjectsValue.textContent = data.successfulProjects.toString();
        }
    }
}

function loadRecentActivity() {
    const activities = [
        {
            type: 'return',
            icon: 'fas fa-dollar-sign',
            title: 'Return received',
            description: 'from "The Last Frontier"',
            time: '2 hours ago',
            amount: '+$245',
            positive: true
        },
        {
            type: 'investment',
            icon: 'fas fa-film',
            title: 'New investment',
            description: 'in "Urban Legends"',
            time: '1 day ago',
            amount: '$500',
            positive: false
        },
        {
            type: 'award',
            icon: 'fas fa-star',
            title: '"Summer Dreams"',
            description: 'won Best Comedy at Indie Film Festival',
            time: '3 days ago',
            amount: null,
            positive: false
        },
        {
            type: 'production',
            icon: 'fas fa-play',
            title: '"Midnight Express"',
            description: 'started production',
            time: '1 week ago',
            amount: null,
            positive: false
        }
    ];
    
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <p><strong>${activity.title}</strong> ${activity.description}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
                ${activity.amount ? `<div class="activity-amount ${activity.positive ? 'positive' : ''}">${activity.amount}</div>` : ''}
            </div>
        `).join('');
    }
}

function loadInvestments() {
    const investments = [
        {
            id: 'last-frontier',
            title: 'The Last Frontier',
            genre: 'Sci-Fi Drama • 2024',
            poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=300',
            investment: 2000,
            currentValue: 2680,
            roi: 34,
            status: 'released',
            boxOffice: 2400000,
            yourShare: 680,
            progress: null
        },
        {
            id: 'urban-legends',
            title: 'Urban Legends',
            genre: 'Horror Thriller • 2024',
            poster: 'https://images.pexels.com/photos/7991225/pexels-photo-7991225.jpeg?auto=compress&cs=tinysrgb&w=300',
            investment: 1000,
            currentValue: 1180,
            roi: 18,
            status: 'production',
            boxOffice: null,
            yourShare: null,
            progress: {
                percentage: 65,
                release: 'Q2 2024'
            }
        }
    ];
    
    const investmentsGrid = document.querySelector('#investments .investments-grid');
    if (investmentsGrid) {
        investmentsGrid.innerHTML = investments.map(investment => `
            <div class="investment-card">
                <div class="investment-poster">
                    <img src="${investment.poster}" alt="${investment.title}">
                    <div class="investment-status">
                        <span class="status ${investment.status}">${investment.status === 'released' ? 'Released' : 'In Production'}</span>
                    </div>
                </div>
                <div class="investment-info">
                    <h3>${investment.title}</h3>
                    <p class="investment-genre">${investment.genre}</p>
                    <div class="investment-stats">
                        <div class="stat">
                            <span class="label">Your Investment</span>
                            <span class="value">${formatCurrency(investment.investment)}</span>
                        </div>
                        <div class="stat">
                            <span class="label">${investment.status === 'released' ? 'Current Value' : 'Estimated Value'}</span>
                            <span class="value positive">${formatCurrency(investment.currentValue)}</span>
                        </div>
                        <div class="stat">
                            <span class="label">${investment.status === 'released' ? 'ROI' : 'Projected ROI'}</span>
                            <span class="value positive">+${investment.roi}%</span>
                        </div>
                    </div>
                    <div class="investment-progress">
                        ${investment.status === 'released' ? `
                            <div class="progress-info">
                                <span>Box Office: ${formatCurrency(investment.boxOffice)}</span>
                                <span>Your Share: ${formatCurrency(investment.yourShare)}</span>
                            </div>
                        ` : `
                            <div class="progress-info">
                                <span>Production: ${investment.progress.percentage}% Complete</span>
                                <span>Release: ${investment.progress.release}</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress" style="width: ${investment.progress.percentage}%"></div>
                            </div>
                        `}
                    </div>
                    <button class="btn btn-secondary btn-small">${investment.status === 'released' ? 'View Details' : 'View Updates'}</button>
                </div>
            </div>
        `).join('');
    }
}

// Filter functionality for investments
function setupInvestmentFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const investmentCards = document.querySelectorAll('.investment-card');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.textContent.toLowerCase();
            
            // Filter investments
            investmentCards.forEach(card => {
                const status = card.querySelector('.status').textContent.toLowerCase();
                
                if (filter.includes('all') || 
                    (filter.includes('production') && status.includes('production')) ||
                    (filter.includes('released') && status.includes('released'))) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Portfolio performance simulation
function simulatePortfolioPerformance() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const values = [8500, 9200, 10100, 11300, 11800, 12450];
    
    return {
        labels: months,
        datasets: [{
            label: 'Portfolio Value',
            data: values,
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            tension: 0.4
        }]
    };
}

// Investment performance calculations
function calculateInvestmentMetrics(investments) {
    const totalInvested = investments.reduce((sum, inv) => sum + inv.investment, 0);
    const totalCurrentValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
    const totalReturns = totalCurrentValue - totalInvested;
    const averageROI = (totalReturns / totalInvested) * 100;
    
    return {
        totalInvested,
        totalCurrentValue,
        totalReturns,
        averageROI
    };
}

// Export functions for use in other scripts
window.dashboardFunctions = {
    setupInvestmentFilters,
    simulatePortfolioPerformance,
    calculateInvestmentMetrics,
    formatCurrency,
    formatPercentage
};

// Initialize additional features when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Setup investment filters if on investments page
    if (document.querySelector('.investments-filters')) {
        setupInvestmentFilters();
    }
    
    // Add smooth transitions to dashboard sections
    const sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(section => {
        section.style.transition = 'opacity 0.3s ease';
    });
});

// Handle responsive dashboard navigation
function handleResponsiveDashboard() {
    const sidebar = document.querySelector('.dashboard-sidebar');
    const content = document.querySelector('.dashboard-content');
    
    if (window.innerWidth <= 1024) {
        // Mobile/tablet view adjustments
        if (sidebar) {
            sidebar.style.position = 'static';
            sidebar.style.width = '100%';
        }
        if (content) {
            content.style.padding = '16px';
        }
    } else {
        // Desktop view
        if (sidebar) {
            sidebar.style.position = 'sticky';
            sidebar.style.width = '280px';
        }
        if (content) {
            content.style.padding = '32px';
        }
    }
}

// Listen for window resize
window.addEventListener('resize', handleResponsiveDashboard);

// Initialize responsive dashboard on load
document.addEventListener('DOMContentLoaded', handleResponsiveDashboard);