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
        title: {
          display: true,
          text: 'Pérdida neta de habitantes (2025)',
          color: '#5c1f2b',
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
              return formatoMiles(contexto.parsed.x) + ' habitantes';
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Personas',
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
