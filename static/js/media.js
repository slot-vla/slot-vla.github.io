// Native video controls and overview chapter navigation.
document.addEventListener('DOMContentLoaded', function () {
  const overview = document.getElementById('overview-video');
  document.querySelectorAll('[data-seek]').forEach(function (button) {
    button.addEventListener('click', function () {
      const playChapter = function () {
        overview.currentTime = Number(button.dataset.seek);
        overview.play().catch(function () {});
      };
      if (overview.readyState >= 1) playChapter();
      else {
        overview.addEventListener('loadedmetadata', playChapter, { once: true });
        overview.load();
      }
    });
  });
  document.querySelectorAll('video').forEach(function (video) {
    video.addEventListener('play', function () {
      document.querySelectorAll('video').forEach(function (other) {
        if (other !== video) other.pause();
      });
    });
  });
});
