document.addEventListener('DOMContentLoaded', function () {
  const canvas = document.getElementById('graficoProvincias');

  canvas.setAttribute(
    'aria-label',
    'Gráfico de barras horizontales con la tasa de saldo migratorio por cada 1.000 habitantes en cinco provincias de Cuba en 2025'
  );

  const formatoMiles = function (valor) {
    return valor.toLocaleString('es-ES', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  };

  new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['La Habana', 'Matanzas', 'Cienfuegos', 'Las Tunas', 'Holguín'],
      datasets: [
        {
          label: 'Tasa de saldo migratorio (por 1.000 hab.)',
          data: [-33.6, -28.8, -28.0, -20.5, -19.8],
          backgroundColor: '#8a3547',
          borderColor: '#5c1f2b',
          borderWidth: 1,
          borderRadius: 4,
          maxBarThickness: 46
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
          labels: {
            color: '#4a3a35',
            font: {
              family: 'Roboto, sans-serif',
              size: 12,
              weight: '500'
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(42, 30, 32, 0.96)',
          titleColor: '#efe3d2',
          bodyColor: '#efe3d2',
          borderColor: '#8a3547',
          borderWidth: 1,
          titleFont: {
            family: 'Roboto, sans-serif',
            size: 13
          },
          bodyFont: {
            family: 'Roboto, sans-serif',
            size: 13
          },
          padding: 12,
          displayColors: false,
          callbacks: {
            label: function (contexto) {
              return formatoMiles(contexto.parsed.x) + ' por 1.000 hab.';
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Tasa de saldo migratorio por 1.000 habitantes',
            color: '#4a3a35',
            font: {
              family: 'Roboto, sans-serif',
              size: 12
            }
          },
          ticks: {
            color: '#5b4842',
            font: {
              family: 'Roboto, sans-serif',
              size: 11
            },
            callback: function (valor) {
              return formatoMiles(valor);
            }
          },
          grid: {
            color: 'rgba(92, 31, 43, 0.14)'
          }
        },
        y: {
          ticks: {
            color: '#4a3a35',
            font: {
              family: 'Roboto, sans-serif',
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
