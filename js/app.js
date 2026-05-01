document.addEventListener('DOMContentLoaded', () => {
  loadComponents();
  applySavedTheme();
  renderStats();
  renderUsers();
  renderOrders();
  initButtons();
  initCharts();
});

function loadComponents() {
  const items = [
    { slot: 'navbar-slot', file: '../components/navbar.html' },
    { slot: 'sidebar-slot', file: '../components/sidebar.html' },
    { slot: 'card-slot', file: '../components/card.html' },
    { slot: 'modal-slot', file: '../components/modal.html' }
  ];

  items.forEach(({ slot, file }) => {
    const el = document.getElementById(slot);
    if (!el) return;
    fetch(file)
      .then(res => res.text())
      .then(html => {
        el.innerHTML = html;
        bindComponentEvents();
      })
      .catch(() => {});
  });
}

function bindComponentEvents() {
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn && !themeBtn.dataset.bound) {
    themeBtn.dataset.bound = '1';
    themeBtn.addEventListener('click', toggleTheme);
  }

  const mobileBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  if (mobileBtn && sidebar && !mobileBtn.dataset.bound) {
    mobileBtn.dataset.bound = '1';
    mobileBtn.addEventListener('click', () => sidebar.classList.toggle('hidden'));
  }

  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => openModal(btn.dataset.openModal));
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    if (btn.dataset.bound) return;
    btn.dataset.bound = '1';
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  highlightActiveNav();
}

function applySavedTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') document.documentElement.classList.add('dark');
  if (saved === 'light') document.documentElement.classList.remove('dark');
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem(
    'theme',
    document.documentElement.classList.contains('dark') ? 'dark' : 'light'
  );
}

function renderStats() {
  const container = document.getElementById('statsGrid');
  if (!container || typeof stats === 'undefined') return;

  container.innerHTML = stats.map(item => `
    <div class="bg-white dark:bg-gray-900 p-6 rounded-xl shadow hover:scale-[1.02] transition">
      <p class="text-gray-500">${item.title}</p>
      <h3 class="text-2xl font-bold mt-2">${item.value}</h3>
      <p class="text-green-500 mt-2">${item.change}</p>
    </div>
  `).join('');
}

function renderUsers() {
  const tbody = document.getElementById('usersTableBody');
  if (!tbody || typeof users === 'undefined') return;

  tbody.innerHTML = users.map(user => `
    <tr class="border-b border-gray-200 dark:border-gray-800">
      <td class="py-3">${user.name}</td>
      <td>${user.email}</td>
      <td>${badge(user.status)}</td>
      <td>${user.date}</td>
    </tr>
  `).join('');
}

function renderOrders() {
  const tbody = document.getElementById('ordersTableBody');
  if (!tbody || typeof orders === 'undefined') return;

  tbody.innerHTML = orders.map(order => `
    <tr class="border-b border-gray-200 dark:border-gray-800">
      <td class="py-3">${order.id}</td>
      <td>${order.customer}</td>
      <td>${badge(order.status)}</td>
      <td>${order.total}</td>
    </tr>
  `).join('');
}

function badge(text) {
  const map = {
    Active: 'bg-green-100 text-green-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    Inactive: 'bg-gray-200 text-gray-700',
    Paid: 'bg-green-100 text-green-700',
    Shipped: 'bg-blue-100 text-blue-700'
  };
  const cls = map[text] || 'bg-gray-200 text-gray-700';
  return `<span class="px-3 py-1 rounded-full ${cls}">${text}</span>`;
}

function initButtons() {
  highlightActiveNav();
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('hidden');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('hidden');
}

function highlightActiveNav() {
  const links = document.querySelectorAll('nav a');
  const current = window.location.pathname.split('/').pop();

  links.forEach(link => {
    const file = (link.getAttribute('href') || '').split('/').pop();
    if (file === current) {
      link.classList.add('bg-indigo-50', 'dark:bg-gray-800', 'font-semibold');
    }
  });
}

function initCharts() {
  if (typeof Chart === 'undefined') return;

  // Dashboard Sales Chart with advanced animations
  const sales = document.getElementById('salesChart');
  if (sales) {
    new Chart(sales, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Revenue',
          data: [20, 35, 28, 50, 48, 65, 72],
          borderColor: '#4f46e5',
          backgroundColor: function(context) {
            const chart = context.chart;
            const {ctx, chartArea} = chart;
            if (!chartArea) return null;
            const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
            gradient.addColorStop(0, 'rgba(79, 70, 229, 0)');
            gradient.addColorStop(1, 'rgba(79, 70, 229, 0.25)');
            return gradient;
          },
          fill: true,
          tension: 0.4,
          pointRadius: 5,
          pointHoverRadius: 8,
          pointBackgroundColor: '#4f46e5',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: '#4f46e5',
          pointHoverBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 1500,
          easing: 'easeInOutQuart',
          loop: false
        },
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              usePointStyle: true,
              padding: 20,
              font: { size: 12, family: 'system-ui' }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(79, 70, 229, 0.9)',
            titleColor: '#fff',
            bodyColor: '#fff',
            padding: 12,
            cornerRadius: 8,
            displayColors: false,
            callbacks: {
              label: function(context) {
                return 'Revenue: $' + (context.raw * 100).toLocaleString();
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(156, 163, 175, 0.1)'
            },
            ticks: {
              callback: function(value) {
                return '$' + value * 100;
              }
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        },
        interaction: {
          intersect: false,
          mode: 'index'
        }
      }
    });
  }

  // Orders Chart with advanced animations
  const ordersChart = document.getElementById('ordersChart');
  if (ordersChart) {
    new Chart(ordersChart, {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Orders',
          data: [15, 22, 18, 30, 26, 40],
          backgroundColor: function(context) {
            const chart = context.chart;
            const {ctx, chartArea} = chart;
            if (!chartArea) return null;
            const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
            gradient.addColorStop(0, '#8b5cf6');
            gradient.addColorStop(1, '#a78bfa');
            return gradient;
          },
          borderRadius: 8,
          borderSkipped: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 1200,
          easing: 'easeOutQuart',
          delay: function(context) {
            return context.dataIndex * 100;
          }
        },
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              usePointStyle: true,
              padding: 20
            }
          },
          tooltip: {
            backgroundColor: 'rgba(139, 92, 246, 0.9)',
            titleColor: '#fff',
            bodyColor: '#fff',
            padding: 12,
            cornerRadius: 8
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: 'rgba(156, 163, 175, 0.1)'
            }
          },
          x: {
            grid: {
              display: false
            }
          }
        }
      }
    });
  }

  // Users Chart - NEW with advanced analytics
  const usersChart = document.getElementById('usersChart');
  if (usersChart) {
    new Chart(usersChart, {
      type: 'doughnut',
      data: {
        labels: ['Active', 'Pending', 'Inactive'],
        datasets: [{
          data: [65, 20, 15],
          backgroundColor: [
            '#10b981',
            '#f59e0b',
            '#6b7280'
          ],
          borderWidth: 0,
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        animation: {
          duration: 1500,
          easing: 'easeInOutQuart',
          animateRotate: true,
          animateScale: true
        },
        plugins: {
          legend: {
            display: true,
            position: 'right',
            labels: {
              usePointStyle: true,
              padding: 20,
              font: { size: 13 }
            }
          },
          tooltip: {
            backgroundColor: 'rgba(16, 185, 129, 0.9)',
            titleColor: '#fff',
            bodyColor: '#fff',
            padding: 12,
            cornerRadius: 8,
            callbacks: {
              label: function(context) {
                return context.label + ': ' + context.raw + '%';
              }
            }
          }
        }
      }
    });
  }
}