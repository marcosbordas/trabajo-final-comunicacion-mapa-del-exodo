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
      labels: ['La Habana', 'Santiago de Cuba', 'Holguín', 'Matanzas', 'Villa Clara', 'Camagüey'],
      datasets: [
        {
          label: 'Pérdida neta de habitantes (2025)',
          data: [-57433, -21763, -17861, -17486, -14000, -12000],
          backgroundColor: '#7b2d3b',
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
            color: '#3a2f2b',
            font: {
              family: 'Roboto, sans-serif',
              size: 12
            }
          }
        },
        title: {
          display: true,
          text: 'Pérdida neta de habitantes por provincia (2025)',
          color: '#4a242c',
          font: {
            family: 'Playfair Display, serif',
            size: 17,
            weight: '700'
          },
          padding: {
            bottom: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(255, 255, 255, 0.98)',
          titleColor: '#4a242c',
          bodyColor: '#3a2f2b',
          borderColor: '#7b2d3b',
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
              return formatoMiles(contexto.parsed.x) + ' habitantes';
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Pérdida neta de habitantes (2025)',
            color: '#3a2f2b',
            font: {
              family: 'Roboto, sans-serif',
              size: 12
            }
          },
          ticks: {
            color: '#6b554b',
            font: {
              family: 'Roboto, sans-serif',
              size: 11
            },
            callback: function (valor) {
              return formatoMiles(valor);
            }
          },
          grid: {
            color: 'rgba(74, 36, 44, 0.12)'
          }
        },
        y: {
          ticks: {
            color: '#3a2f2b',
            font: {
              family: 'Roboto, sans-serif',
              size: 13,
              weight: '500'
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
