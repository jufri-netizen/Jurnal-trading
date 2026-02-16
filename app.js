// Trading Journal Mobile App
let trades = [];
let equityChart = null;
let winLossChart = null;
let editingTradeId = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadTrades();
    initCharts();
    updateAll();
    
    // Set default date
    document.getElementById('tradeDate').valueAsDate = new Date();
    
    // Install PWA prompt
    setupPWA();
});

// Load trades from localStorage
function loadTrades() {
    const stored = localStorage.getItem('tradingJournalTrades');
    trades = stored ? JSON.parse(stored) : [];
}

// Save trades to localStorage
function saveTrades() {
    localStorage.setItem('tradingJournalTrades', JSON.stringify(trades));
}

// Calculate statistics
function calculateStats() {
    const stats = {
        totalTrades: trades.length,
        wins: 0,
        losses: 0,
        totalPnL: 0,
        totalPnLPercent: 0,
        totalWinAmount: 0,
        totalLossAmount: 0,
        largestWin: 0,
        largestLoss: 0
    };
    
    if (trades.length === 0) return stats;
    
    trades.forEach(trade => {
        const pnl = parseFloat(trade.pnl);
        const pnlPercent = parseFloat(trade.pnlPercent);
        
        stats.totalPnL += pnl;
        stats.totalPnLPercent += pnlPercent;
        
        if (pnl > 0) {
            stats.wins++;
            stats.totalWinAmount += pnl;
            if (pnl > stats.largestWin) stats.largestWin = pnl;
        } else if (pnl < 0) {
            stats.losses++;
            stats.totalLossAmount += Math.abs(pnl);
            if (pnl < stats.largestLoss) stats.largestLoss = pnl;
        }
    });
    
    stats.winRate = (stats.wins / stats.totalTrades * 100).toFixed(0);
    stats.avgWin = stats.wins > 0 ? (stats.totalWinAmount / stats.wins).toFixed(2) : '0.00';
    stats.avgLoss = stats.losses > 0 ? (stats.totalLossAmount / stats.losses).toFixed(2) : '0.00';
    stats.profitFactor = stats.totalLossAmount > 0 ? (stats.totalWinAmount / stats.totalLossAmount).toFixed(2) : '0.00';
    
    return stats;
}

// Update dashboard
function updateDashboard() {
    const stats = calculateStats();
    
    // Update dashboard stats
    document.getElementById('dashTotalPnL').textContent = `$${stats.totalPnL.toFixed(2)}`;
    document.getElementById('dashTotalPnL').style.color = stats.totalPnL >= 0 ? '#10b981' : '#ef4444';
    document.getElementById('dashTotalPercent').textContent = `${stats.totalPnLPercent.toFixed(2)}%`;
    
    document.getElementById('dashWinRate').textContent = `${stats.winRate}%`;
    document.getElementById('dashWinCount').textContent = `${stats.wins}/${stats.totalTrades} wins`;
    
    document.getElementById('dashAvgWin').textContent = `$${stats.avgWin}`;
    document.getElementById('dashAvgLoss').textContent = `$${stats.avgLoss}`;
    
    // Update recent trades
    const recentTrades = [...trades].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);
    document.getElementById('recentCount').textContent = `${trades.length} trades`;
    
    const recentList = document.getElementById('recentTradesList');
    if (recentTrades.length === 0) {
        recentList.innerHTML = '<div class="empty-state"><div class="text-4xl mb-2">📊</div><div>No trades yet</div></div>';
    } else {
        recentList.innerHTML = recentTrades.map(trade => renderTradeCard(trade)).join('');
    }
}

// Update statistics page
function updateStatsPage() {
    const stats = calculateStats();
    
    document.getElementById('statTotalTrades').textContent = stats.totalTrades;
    document.getElementById('statWinTrades').textContent = stats.wins;
    document.getElementById('statLossTrades').textContent = stats.losses;
    document.getElementById('statLargestWin').textContent = `$${stats.largestWin.toFixed(2)}`;
    document.getElementById('statLargestLoss').textContent = `$${Math.abs(stats.largestLoss).toFixed(2)}`;
    document.getElementById('statProfitFactor').textContent = stats.profitFactor;
}

// Render trade card
function renderTradeCard(trade) {
    const pnl = parseFloat(trade.pnl);
    const pnlPercent = parseFloat(trade.pnlPercent);
    const pnlColor = pnl >= 0 ? 'text-green-400' : 'text-red-400';
    const badgeClass = trade.type === 'long' ? 'badge-long' : 'badge-short';
    
    return `
        <div class="trade-card" onclick="editTrade('${trade.id}')">
            <div class="flex items-start justify-between mb-2">
                <div>
                    <div class="font-bold text-lg">${trade.symbol}</div>
                    <div class="text-xs text-gray-400">${formatDate(trade.date)}</div>
                </div>
                <span class="badge ${badgeClass}">${trade.type.toUpperCase()}</span>
            </div>
            
            <div class="grid grid-cols-2 gap-2 text-sm mb-2">
                <div>
                    <div class="text-xs text-gray-400">Entry</div>
                    <div class="font-mono">${parseFloat(trade.entry).toFixed(5)}</div>
                </div>
                <div>
                    <div class="text-xs text-gray-400">Exit</div>
                    <div class="font-mono">${parseFloat(trade.exit).toFixed(5)}</div>
                </div>
            </div>
            
            <div class="flex items-center justify-between">
                <div class="${pnlColor} font-bold">
                    ${pnl >= 0 ? '+' : ''}$${pnl.toFixed(2)}
                </div>
                <div class="${pnlColor} text-sm">
                    ${pnlPercent >= 0 ? '+' : ''}${pnlPercent.toFixed(2)}%
                </div>
            </div>
        </div>
    `;
}

// Update trades page
function updateTradesPage() {
    const filterType = document.getElementById('filterType').value;
    const filterTime = document.getElementById('filterTime').value;
    
    let filtered = filterTradesArray(trades, filterType, filterTime);
    filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    const tradesList = document.getElementById('allTradesList');
    if (filtered.length === 0) {
        tradesList.innerHTML = '<div class="empty-state"><div class="text-4xl mb-2">🔍</div><div>No trades found</div></div>';
    } else {
        tradesList.innerHTML = filtered.map(trade => renderTradeCard(trade)).join('');
    }
}

// Filter trades
function filterTradesArray(tradesArray, type, timeframe) {
    let filtered = tradesArray;
    
    // Filter by type
    if (type === 'long') {
        filtered = filtered.filter(t => t.type === 'long');
    } else if (type === 'short') {
        filtered = filtered.filter(t => t.type === 'short');
    } else if (type === 'win') {
        filtered = filtered.filter(t => parseFloat(t.pnl) > 0);
    } else if (type === 'loss') {
        filtered = filtered.filter(t => parseFloat(t.pnl) < 0);
    }
    
    // Filter by timeframe
    const now = new Date();
    if (timeframe !== 'all') {
        filtered = filtered.filter(t => {
            const tradeDate = new Date(t.date);
            
            if (timeframe === 'today') {
                return tradeDate.toDateString() === now.toDateString();
            } else if (timeframe === 'week') {
                const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                return tradeDate >= weekAgo;
            } else if (timeframe === 'month') {
                return tradeDate.getMonth() === now.getMonth() && 
                       tradeDate.getFullYear() === now.getFullYear();
            }
            return true;
        });
    }
    
    return filtered;
}

function filterTrades() {
    updateTradesPage();
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

// Initialize charts
function initCharts() {
    // Equity chart
    const equityCtx = document.getElementById('equityChart').getContext('2d');
    equityChart = new Chart(equityCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Equity',
                data: [],
                borderColor: '#fda085',
                backgroundColor: 'rgba(253, 160, 133, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: 'rgba(255, 255, 255, 0.5)', font: { size: 10 } }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: 'rgba(255, 255, 255, 0.5)', font: { size: 10 } }
                }
            }
        }
    });
    
    // Win/Loss chart
    const winLossCtx = document.getElementById('winLossChart').getContext('2d');
    winLossChart = new Chart(winLossCtx, {
        type: 'doughnut',
        data: {
            labels: ['Wins', 'Losses'],
            datasets: [{
                data: [0, 0],
                backgroundColor: ['#10b981', '#ef4444'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: 'rgba(255, 255, 255, 0.8)', font: { size: 12 } }
                }
            }
        }
    });
}

// Update charts
function updateCharts() {
    if (trades.length === 0) {
        equityChart.data.labels = [];
        equityChart.data.datasets[0].data = [];
        winLossChart.data.datasets[0].data = [0, 0];
        equityChart.update();
        winLossChart.update();
        return;
    }
    
    // Equity curve
    const sortedTrades = [...trades].sort((a, b) => new Date(a.date) - new Date(b.date));
    let equity = 0;
    const equityData = [];
    const labels = [];
    
    sortedTrades.forEach(trade => {
        equity += parseFloat(trade.pnl);
        equityData.push(equity);
        labels.push(formatDate(trade.date));
    });
    
    equityChart.data.labels = labels;
    equityChart.data.datasets[0].data = equityData;
    equityChart.update();
    
    // Win/Loss distribution
    const stats = calculateStats();
    winLossChart.data.datasets[0].data = [stats.wins, stats.losses];
    winLossChart.update();
}

// Update all
function updateAll() {
    updateDashboard();
    updateTradesPage();
    updateStatsPage();
    updateCharts();
}

// Page navigation
function switchPage(page) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    
    // Remove active from nav items
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    
    // Show selected page
    document.getElementById(page + 'Page').classList.add('active');
    
    // Add active to nav item
    event.currentTarget.classList.add('active');
    
    // Update content
    if (page === 'dashboard') {
        updateDashboard();
        updateCharts();
    } else if (page === 'trades') {
        updateTradesPage();
    } else if (page === 'stats') {
        updateStatsPage();
        updateCharts();
    }
}

// Modal functions
function openAddTradeModal() {
    editingTradeId = null;
    document.getElementById('modalTitle').textContent = 'Add Trade';
    document.getElementById('tradeForm').reset();
    document.getElementById('tradeDate').valueAsDate = new Date();
    document.getElementById('tradeModal').classList.add('active');
}

function closeTradeModal() {
    document.getElementById('tradeModal').classList.remove('active');
}

// Edit trade
function editTrade(id) {
    const trade = trades.find(t => t.id === id);
    if (!trade) return;
    
    editingTradeId = id;
    document.getElementById('modalTitle').textContent = 'Edit Trade';
    document.getElementById('tradeDate').value = trade.date;
    document.getElementById('tradeSymbol').value = trade.symbol;
    document.getElementById('tradeType').value = trade.type;
    document.getElementById('tradeSize').value = trade.size;
    document.getElementById('tradeEntry').value = trade.entry;
    document.getElementById('tradeExit').value = trade.exit;
    document.getElementById('tradeNotes').value = trade.notes || '';
    
    document.getElementById('tradeModal').classList.add('active');
}

// Save trade
function saveTrade(event) {
    event.preventDefault();
    
    const date = document.getElementById('tradeDate').value;
    const symbol = document.getElementById('tradeSymbol').value.toUpperCase();
    const type = document.getElementById('tradeType').value;
    const size = parseFloat(document.getElementById('tradeSize').value);
    const entry = parseFloat(document.getElementById('tradeEntry').value);
    const exit = parseFloat(document.getElementById('tradeExit').value);
    const notes = document.getElementById('tradeNotes').value;
    
    let pnl, pnlPercent;
    if (type === 'long') {
        pnl = (exit - entry) * size;
        pnlPercent = ((exit - entry) / entry) * 100;
    } else {
        pnl = (entry - exit) * size;
        pnlPercent = ((entry - exit) / entry) * 100;
    }
    
    const trade = {
        id: editingTradeId || Date.now().toString(),
        date,
        symbol,
        type,
        size,
        entry,
        exit,
        pnl: pnl.toFixed(2),
        pnlPercent: pnlPercent.toFixed(2),
        notes: notes || null
    };
    
    if (editingTradeId) {
        const index = trades.findIndex(t => t.id === editingTradeId);
        trades[index] = trade;
    } else {
        trades.push(trade);
    }
    
    saveTrades();
    updateAll();
    closeTradeModal();
    
    // Show success message
    showToast('Trade saved successfully!');
}

// Export data
function exportData() {
    if (trades.length === 0) {
        showToast('No trades to export');
        return;
    }
    
    let csv = 'Date,Symbol,Type,Size,Entry,Exit,P/L $,P/L %,Notes\n';
    
    trades.forEach(trade => {
        csv += `${trade.date},${trade.symbol},${trade.type},${trade.size},${trade.entry},${trade.exit},`;
        csv += `${trade.pnl},${trade.pnlPercent},"${trade.notes || ''}"\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trading-journal-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showToast('Data exported successfully!');
}

// Backup data
function backupData() {
    const backup = {
        version: '1.0.0',
        timestamp: new Date().toISOString(),
        trades: trades
    };
    
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `trading-journal-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    window.URL.revokeObjectURL(url);
    
    showToast('Backup created successfully!');
}

// Clear all data
function clearAllData() {
    if (!confirm('Are you sure? This will delete all your trades permanently!')) return;
    
    trades = [];
    saveTrades();
    updateAll();
    showToast('All data cleared');
}

// Toast notification
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(16, 185, 129, 0.9);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        font-weight: 600;
        z-index: 99999;
        animation: slideDown 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 2000);
}

// PWA Setup
function setupPWA() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    }
    
    let deferredPrompt;
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        // Show install prompt after 3 seconds
        setTimeout(() => {
            if (confirm('Install Trading Journal app for better experience?')) {
                deferredPrompt.prompt();
            }
        }, 3000);
    });
}

// Prevent zoom on double tap
let lastTouchEnd = 0;
document.addEventListener('touchend', (event) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);
