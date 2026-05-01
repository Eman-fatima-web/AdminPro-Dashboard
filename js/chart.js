function renderSalesChart(canvasId) {
  const el = document.getElementById(canvasId);
  if (!el) return;

  new Chart(el, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      datasets: [{
        label: 'Revenue',
        data: [40, 55, 35, 70, 60, 90],
        backgroundColor: '#4f46e5'
      }]
    }
  });
}