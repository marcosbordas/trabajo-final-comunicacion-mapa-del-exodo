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
          backgroundColor: '#5b8db8',
          borderColor: '#3f6d94',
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
            color: '#2b3440',
            font: {
              family: 'Roboto, sans-serif',
              size: 12
            }
          }
        },
        title: {
          display: true,
          text: 'Pérdida neta de habitantes por provincia (2025)',
          color: '#1f3b52',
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
          titleColor: '#1f3b52',
          bodyColor: '#2b3440',
          borderColor: '#5b8db8',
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
            color: '#2b3440',
            font: {
              family: 'Roboto, sans-serif',
              size: 12
            }
          },
          ticks: {
            color: '#475569',
            font: {
              family: 'Roboto, sans-serif',
              size: 11
            },
            callback: function (valor) {
              return formatoMiles(valor);
            }
          },
          grid: {
            color: 'rgba(31, 59, 82, 0.10)'
          }
        },
        y: {
          ticks: {
            color: '#2b3440',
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
