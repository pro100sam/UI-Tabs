document.querySelector('.tabs').addEventListener('click', (event) => {
  if (!event.target.closest('.tab')) return;
  let tab = event.target.closest('.tab');
  let subtitle = event.target.closest('.tab').querySelector('.subtitle');
  if (subtitle.style.display === 'block') {
    subtitle.style.display = 'none';
  } else {
    let visibleSubtitle = document.querySelector('.visible');
    if (visibleSubtitle) {
      visibleSubtitle.style.display = 'none';
      visibleSubtitle.classList.remove('visible');
      visibleSubtitle.closest('.tab').style.backgroundColor = '';
    }
    subtitle.style.display = 'block';
    subtitle.classList.add('visible');
    tab.style.backgroundColor = '#e4c9ddff';
  }
});
