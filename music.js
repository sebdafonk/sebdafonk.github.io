// Swaps an album's track list for the Bandcamp player when the visitor asks for it.
document.querySelectorAll('.album').forEach((album) => {
  const box = album.querySelector('.player');
  const button = album.querySelector('.listen');
  button.hidden = false;
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.title = 'Bandcamp player: ' + box.dataset.title;
    frame.height = 134 + 33 * box.dataset.tracks;
    frame.src = 'https://bandcamp.com/EmbeddedPlayer/album=' + box.dataset.album +
      '/size=large/bgcol=333333/linkcol=c9a9ff/tracklist=true/artwork=none/transparent=true/';
    box.replaceChildren(frame);
    button.hidden = true;
    frame.focus();
  });
});
