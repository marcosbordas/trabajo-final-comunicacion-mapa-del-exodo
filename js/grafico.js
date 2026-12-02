document.addEventListener('DOMContentLoaded', function () {
  const formatoMiles = function (valor) {
    return valor.toLocaleString('es-ES');
  };

  /* ---------- Aparición suave al hacer scroll ---------- */
  const secciones = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver(
      function (entradas) {
        entradas.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('is-visible');
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    secciones.forEach(function (seccion) {
      observador.observe(seccion);
    });
  } else {
    secciones.forEach(function (seccion) {
      seccion.classList.add('is-visible');
    });
  }

  /* ---------- Gráfico de barras ---------- */
  const canvas = document.getElementById('graficoProvincias');

  if (!canvas) {
    return;
  }

  canvas.setAttribute(
    'aria-label',
    'Gráfico de barras horizontales con la pérdida neta de habitantes por provincia en 2025'
  );

  new Chart(canvas.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['La Habana', 'Santiago de Cuba', 'Holguín', 'Matanzas'],
      datasets: [
        {
          label: 'Pérdida neta de habitantes (2025)',
          data: [-57433, -21763, -17861, -17486],
          backgroundColor: '#6b1d2f',
          borderColor: '#8b263e',
          borderWidth: 1,
          borderRadius: 6,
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
            color: '#2b1a1e',
            font: {
              family: 'Outfit, sans-serif',
              size: 12,
              weight: '500'
            }
          }
        },
        title: {
          display: true,
          text: 'Pérdida neta de habitantes (2025)',
          color: '#2b1a1e',
          font: {
            family: 'Oswald, sans-serif',
            size: 18,
            weight: '600'
          },
          padding: {
            bottom: 20
          }
        },
        tooltip: {
          backgroundColor: 'rgba(107, 29, 47, 0.96)',
          titleColor: '#f5f1ea',
          bodyColor: '#f5f1ea',
          borderColor: '#8b263e',
          borderWidth: 1,
          titleFont: {
            family: 'Outfit, sans-serif',
            size: 13
          },
          bodyFont: {
            family: 'Outfit, sans-serif',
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
            color: '#2b1a1e',
            font: {
              family: 'Outfit, sans-serif',
              size: 12
            }
          },
          ticks: {
            color: '#2b1a1e',
            font: {
              family: 'Outfit, sans-serif',
              size: 11
            },
            callback: function (valor) {
              return formatoMiles(valor);
            }
          },
          grid: {
            color: 'rgba(107, 29, 47, 0.12)'
          }
        },
        y: {
          ticks: {
            color: '#2b1a1e',
            font: {
              family: 'Outfit, sans-serif',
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
