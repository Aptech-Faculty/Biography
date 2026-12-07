/**
 * timeline.js
 * ---------------------------------------------------------------------------
 * Interactive Historical Career Milestone Chart (Chart.js + Inspector Panel).
 *
 * Strictly represents verified historical milestones from 1891 to 1934
 * categorized by career phase—without fabricated numerical scores.
 */
(function () {
  'use strict';

  var PHASE_LABELS = {
    1: 'Academic Formation',
    2: 'Breakthrough Discovery',
    3: 'Global Recognition',
    4: 'Humanitarian & Institutional'
  };

  var MILESTONES = [
    {
      year: 1891,
      dateLabel: 'November 1891',
      phase: 1,
      title: 'Enrollment at the Sorbonne',
      location: 'University of Paris, France',
      description: 'After years studying at Warsaw’s clandestine Flying University and working as a governess, Maria Skłodowska moved to Paris to study physics and mathematics at the Sorbonne.'
    },
    {
      year: 1894,
      dateLabel: '1893 & 1894',
      phase: 1,
      title: 'Physics & Mathematics Degrees; Meets Pierre Curie',
      location: 'Paris, France',
      description: 'Earned first place in her physics licence (1893) and second in mathematics (1894), then began studying steel magnetism with physicist Pierre Curie.'
    },
    {
      year: 1898,
      dateLabel: 'July & December 1898',
      phase: 2,
      title: 'Discovery of Polonium & Radium',
      location: 'ESPCI Shed Laboratory, Rue Lhomond, Paris',
      description: 'Marie coined the term "radioactivity" and, with Pierre Curie and Gustave Bémont, announced two new radioactive elements from pitchblende: polonium and radium.'
    },
    {
      year: 1902,
      dateLabel: '1902',
      phase: 2,
      title: 'Isolation of Pure Radium Chloride',
      location: 'Paris, France',
      description: 'After processing tons of pitchblende ore residue by hand, Marie isolated 0.1 grams of pure radium chloride and determined radium’s atomic weight.'
    },
    {
      year: 1903,
      dateLabel: 'June & December 1903',
      phase: 3,
      title: 'Doctorate & First Nobel Prize (Physics)',
      location: 'Sorbonne & Stockholm',
      description: 'Defended her doctoral thesis "Recherches sur les substances radioactives" and became the first woman in history to win a Nobel Prize, shared with Pierre Curie and Henri Becquerel.'
    },
    {
      year: 1906,
      dateLabel: 'November 1906',
      phase: 4,
      title: 'First Female Professor at the Sorbonne',
      location: 'University of Paris, France',
      description: 'Following Pierre Curie’s tragic death in April 1906, Marie accepted his vacant chair of physics, becoming the first woman to hold a professorship at the Sorbonne.'
    },
    {
      year: 1910,
      dateLabel: '1910',
      phase: 2,
      title: 'Pure Metallic Radium & Traité de radioactivité',
      location: 'Paris, France',
      description: 'Isolated pure metallic radium alongside André-Louis Debierne and published her monumental two-volume "Traité de radioactivité."'
    },
    {
      year: 1911,
      dateLabel: 'December 1911',
      phase: 3,
      title: 'Second Nobel Prize (Chemistry)',
      location: 'Royal Swedish Academy of Sciences, Stockholm',
      description: 'Awarded solely to Marie Curie for discovering polonium and radium and isolating metallic radium—making her the first person to win Nobel Prizes in two different sciences.'
    },
    {
      year: 1914,
      dateLabel: '1914 &ndash; 1918',
      phase: 4,
      title: 'WWI Mobile X-Ray Service & Radium Institute',
      location: 'Western Front & Paris',
      description: 'Co-founded the Institut du Radium (1914) and deployed 20 "Petite Curie" mobile X-ray vehicles and 200 field radiology posts during World War I.'
    },
    {
      year: 1932,
      dateLabel: 'May 1932',
      phase: 4,
      title: 'Inauguration of the Warsaw Radium Institute',
      location: 'Warsaw, Poland',
      description: 'Returned to independent Poland to inaugurate the Maria Skłodowska-Curie Radium Institute for cancer research and therapy, two years before her death in 1934.'
    }
  ];

  function initTimelineChart() {
    var canvas = document.getElementById('careerChart');
    var filterButtons = Array.prototype.slice.call(document.querySelectorAll('.filter-chip'));
    var yearEl = document.getElementById('inspector-year');
    var catEl = document.getElementById('inspector-category');
    var titleEl = document.getElementById('inspector-title');
    var descEl = document.getElementById('inspector-desc');
    var locEl = document.getElementById('inspector-location');
    var counterEl = document.getElementById('inspector-counter');
    var prevBtn = document.getElementById('prev-milestone');
    var nextBtn = document.getElementById('next-milestone');

    if (!yearEl || !titleEl) return;

    var activePhase = 'all';
    var filteredMilestones = MILESTONES.slice();
    var selectedIndex = 2; // Default focus: 1898 Discovery of Polonium & Radium
    var chartInstance = null;

    function updateInspector(index) {
      if (!filteredMilestones.length) return;
      if (index < 0) index = filteredMilestones.length - 1;
      if (index >= filteredMilestones.length) index = 0;
      selectedIndex = index;

      var m = filteredMilestones[selectedIndex];
      yearEl.innerHTML = m.dateLabel;
      catEl.textContent = PHASE_LABELS[m.phase];
      titleEl.textContent = m.title;
      descEl.textContent = m.description;
      locEl.textContent = m.location;
      counterEl.textContent = (selectedIndex + 1) + ' / ' + filteredMilestones.length;

      if (chartInstance) {
        var pointRadii = filteredMilestones.map(function (_, idx) {
          return idx === selectedIndex ? 10 : 6;
        });
        var pointColors = filteredMilestones.map(function (item, idx) {
          if (idx === selectedIndex) return '#FFFFFF';
          return item.phase === 2 || item.phase === 3 ? '#C5A46D' : '#287C80';
        });
        chartInstance.data.datasets[0].pointRadius = pointRadii;
        chartInstance.data.datasets[0].pointBackgroundColor = pointColors;
        chartInstance.update('none');
      }
    }

    function renderChart() {
      if (!canvas || typeof window.Chart === 'undefined') {
        return;
      }

      var dataPoints = filteredMilestones.map(function (m) {
        return {
          x: m.year,
          y: m.phase,
          milestone: m
        };
      });

      if (chartInstance) {
        chartInstance.destroy();
      }

      var ctx = canvas.getContext('2d');
      chartInstance = new window.Chart(ctx, {
        type: 'line',
        data: {
          datasets: [{
            label: 'Historical Career Milestones',
            data: dataPoints,
            borderColor: 'rgba(197, 164, 109, 0.72)',
            borderWidth: 2,
            tension: 0.15,
            fill: false,
            pointBorderColor: '#C5A46D',
            pointBorderWidth: 2,
            pointHoverRadius: 11,
            pointRadius: filteredMilestones.map(function (_, idx) {
              return idx === selectedIndex ? 10 : 6;
            }),
            pointBackgroundColor: filteredMilestones.map(function (item, idx) {
              if (idx === selectedIndex) return '#FFFFFF';
              return item.phase === 2 || item.phase === 3 ? '#C5A46D' : '#287C80';
            })
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          onClick: function (_, elements) {
            if (elements && elements.length > 0) {
              updateInspector(elements[0].index);
            }
          },
          plugins: {
            legend: {
              display: false
            },
            tooltip: {
              backgroundColor: '#101C2C',
              titleColor: '#C5A46D',
              bodyColor: '#F5F0E7',
              borderColor: '#C5A46D',
              borderWidth: 1,
              padding: 12,
              callbacks: {
                title: function (items) {
                  var raw = items[0] && items[0].raw;
                  return raw ? raw.milestone.year + ' — ' + raw.milestone.title : '';
                },
                label: function (item) {
                  var m = item.raw.milestone;
                  return PHASE_LABELS[m.phase] + ' (' + m.location + ')';
                }
              }
            }
          },
          scales: {
            x: {
              type: 'linear',
              min: 1890,
              max: 1935,
              ticks: {
                stepSize: 5,
                color: 'rgba(245, 240, 231, 0.75)',
                callback: function (value) {
                  return String(value);
                }
              },
              grid: {
                color: 'rgba(245, 240, 231, 0.08)'
              }
            },
            y: {
              min: 0.5,
              max: 4.5,
              ticks: {
                stepSize: 1,
                color: 'rgba(245, 240, 231, 0.85)',
                callback: function (value) {
                  return PHASE_LABELS[value] || '';
                }
              },
              grid: {
                color: 'rgba(245, 240, 231, 0.08)'
              }
            }
          }
        }
      });
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
        activePhase = btn.getAttribute('data-phase') || 'all';

        if (activePhase === 'all') {
          filteredMilestones = MILESTONES.slice();
        } else {
          var phaseNum = parseInt(activePhase, 10);
          filteredMilestones = MILESTONES.filter(function (m) {
            return m.phase === phaseNum;
          });
        }

        selectedIndex = 0;
        renderChart();
        updateInspector(0);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        updateInspector(selectedIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        updateInspector(selectedIndex + 1);
      });
    }

    renderChart();
    updateInspector(selectedIndex);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTimelineChart);
  } else {
    initTimelineChart();
  }
})();
