const RECORDING_EMBEDS = [
  { title: 'Recording 1 — Ch. 2 Structure', url: 'https://drive.google.com/file/d/PASTE_DRIVE_FILE_ID_1/preview' },
  { title: 'Recording 2 — Front Matter & Ch. 1', url: 'https://drive.google.com/file/d/PASTE_DRIVE_FILE_ID_2/preview' },
  { title: 'Recording 3 — Life, Ops & Trade', url: 'https://drive.google.com/file/d/PASTE_DRIVE_FILE_ID_3/preview' }
];

window.playRecording = (idx) => {
  const item = RECORDING_EMBEDS[idx];
  document.getElementById('rec-title').textContent = item.title;
  document.getElementById('rec-frame').src = item.url;
};