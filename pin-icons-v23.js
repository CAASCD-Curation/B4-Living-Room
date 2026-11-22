/* PIN furniture silhouettes. One palette color per icon; transparent cutouts. */
function pinIcon20(name, options = {}) {
  const tones = ['#89CAEA','#00BEFF','#FFFF00','#F1F0ED'];
  const tone = tones.includes(options.tone) ? options.tone : '#89CAEA';
  const colors = {cabinet:'#89CAEA',drawer:'#00BEFF',download:'#00BEFF',compare:'#89CAEA',note:'#89CAEA',move:'#00BEFF',resize:'#89CAEA'};
  const icons = {
    cabinet: '<path fill-rule="evenodd" d="M8 4H40Q42 4 42 6V41H38V46H34V41H14V46H10V41H6V6Q6 4 8 4ZM11 9V17H37V9ZM11 22V29H37V22ZM11 34V37H37V34Z"/><path d="M13 11h3v6h-3ZM18 10h3v7h-3ZM29 24h3v5h-3ZM33 23h2v6h-2Z"/>',
    drawer: '<path d="M11 6H21L25 10H37V21H11ZM7 23H41V39Q41 42 38 42H36V46H32V42H16V46H12V42H10Q7 42 7 39Z M19 30V33H29V30Z" fill-rule="evenodd"/>',
    download: '<path d="M21 4H27V19H34L24 29L14 19H21ZM7 27H12V35H36V27H41V41H37V46H33V41H15V46H11V41H7Z"/>',
    compare: '<path fill-rule="evenodd" d="M7 7Q7 4 10 4H22V40H15V46H11V40H7ZM26 4H38Q41 4 41 7V40H37V46H33V40H26ZM16 22V29H19V22ZM29 22V29H32V22Z"/>',
    note: '<path fill-rule="evenodd" d="M15 4H34Q37 4 37 7V28H15ZM20 11V14H32V11ZM20 18V21H29V18ZM5 30H43V35H39V46H34V35H14V46H9V35H5Z"/>',
    move: '<path d="M21 4 15 10H19V16H13V12L7 18 13 24V20H19V26H15L21 32 27 26H23V20H29V24L35 18 29 12V16H23V10H27ZM8 33H40V39H8Z"/><circle cx="13" cy="44" r="3"/><circle cx="35" cy="44" r="3"/>',
    resize: '<path fill-rule="evenodd" d="M8 5H40V41H36V46H32V41H16V46H12V41H8ZM13 10V35H35V10Z"/><path d="M21 15H31V25H27V22L19 30 16 27 24 19H21Z"/>'
  };
  const escape = value => String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const size = Number.isFinite(Number(options.size)) ? Math.max(12, Math.min(256, Number(options.size))) : 48;
  const label = options.label || options.title;
  const accessible = label ? `role="img" aria-label="${escape(label)}"` : 'aria-hidden="true"';
  const color = options.folder ? tone : colors[name] || colors.cabinet;
  const className = 'pin-silhouette23' + (options.className ? ' ' + options.className : '');
  const geometry = (icons[name] || icons.cabinet).replace(/<(path|rect|circle|ellipse)\b/g, '<$1 vector-effect="non-scaling-stroke"');
  return `<svg class="${escape(className)}" style="color:${color}" data-pin-icon23="${escape(name)}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${size}" height="${size}" ${accessible} focusable="false"><g fill="currentColor" stroke="currentColor" stroke-width=".25" stroke-linecap="round" stroke-linejoin="round">${geometry}</g></svg>`;
}
function folderTone21(value,index=0){const colors=['#89CAEA','#00BEFF','#FFFF00','#F1F0ED'];return colors.includes(value)?value:colors[index%colors.length];}
