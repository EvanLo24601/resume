/* Only the selected clip plays; collapsed tests release their playback. */
document.addEventListener('play', (event) => {
  if (!(event.target instanceof HTMLVideoElement)) return;
  document.querySelectorAll('video').forEach((video) => {
    if (video !== event.target) video.pause();
  });
}, true);
document.querySelectorAll('details.more-clips').forEach((details) => {
  details.addEventListener('toggle', () => {
    if (!details.open) details.querySelectorAll('video').forEach(video => video.pause());
  });
});
