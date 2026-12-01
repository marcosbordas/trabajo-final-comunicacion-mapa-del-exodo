document.addEventListener('DOMContentLoaded', function () {
  const canvas = document.getElementById('graficoProvincias');

  canvas.setAttribute(
    'aria-label',
    'Gráfico de barras horizontales con la pérdida neta de habitantes por provincia en 2025'
  );

  const formatoMiles = function (valor) {
    return valor.toLocaleString('es-ES');
  };

  new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['La Habana', 'Santiago de Cuba', 'Holguín', 'Matanzas'],
      datasets: [
        {
          label: 'Pérdida neta de habitantes (2025)',
          data: [-57433, -21763, -17861, -17486],
          backgroundColor: '#e63946',
          borderColor: '#b32d36',
          borderWidth: 1,
          borderRadius: 6,
          maxBarThickness: 70
        }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 1200,
        easing: 'easeOutQuart'
      },
      plugins: {
        legend: {
          display: false
        },
        title: {
          display: true,
          text: 'Provincias con mayor pérdida neta por migración',
          color: '#1b263b',
          font: {
            family: 'Poppins, sans-serif',
            size: 16,
            weight: '600'
          },
          padding: {
            bottom: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(13, 27, 42, 0.95)',
          titleFont: {
            family: 'Inter, sans-serif',
            size: 13
          },
          bodyFont: {
            family: 'Inter, sans-serif',
            size: 13
          },
          padding: 12,
          cornerRadius: 8,
          displayColors: true,
          callbacks: {
            label: function (contexto) {
              return ' ' + formatoMiles(contexto.parsed.x) + ' habitantes';
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Pérdida neta de habitantes (2025)',
            color: '#495057',
            font: {
              family: 'Inter, sans-serif',
              size: 12
            }
          },
          ticks: {
            color: '#6c757d',
            font: {
              family: 'Inter, sans-serif',
              size: 12
            },
            callback: function (valor) {
              return formatoMiles(valor);
            }
          },
          grid: {
            color: 'rgba(0, 0, 0, 0.06)'
          }
        },
        y: {
          title: {
            display: false
          },
          ticks: {
            color: '#343a40',
            font: {
              family: 'Inter, sans-serif',
              size: 13,
              weight: '600'
            }
          },
          grid: {
            display: false
          }
        }
      }
    }
  });
});
