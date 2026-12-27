(() => {
  'use strict';
  // Track-specific streaming and Marketplace licensing links.
  const allEntries = [
    {
      genre:'lo-fi', title:'Afternoon Is Mine', image:'./track-afternoon-is-mine.webp',
      description:'Unhurried grooves and dreamy textures for an afternoon of your own.',
      preview:'./afternoon-is-mine-preview.mp3',
      soundcloud:'https://soundcloud.com/audia-optima/afternoon-is-mine',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/afternoon-is-mine',
      license:'https://elevenlabs.io/app/music/explore/creator/m40jkfA1AsBjYwQVJ2LN?selectedSongId=ClyRSxOUDdmJ1bS6Gzp8'
    },
    {
      genre:'lo-fi', title:'Colour in the Grey', image:'./track-colour-in-the-grey.jpg',
      description:'Soulful melodies, vintage funk and laid-back Caribbean rhythms meet an infectious urban lo-fi groove.',
      preview:'./colour-in-the-grey-preview.mp3',
      soundcloud:'https://soundcloud.com/audia-optima/colour-in-the-grey',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/colour-in-the-grey',
      license:'https://elevenlabs.io/app/music/explore/creator/m40jkfA1AsBjYwQVJ2LN?selectedSongId=U67L6KAolCGCIUjhpC2I'
    },
    {
      genre:'lo-fi', title:'Wilderness Within', image:'./track-wilderness-within-no-badge.png',
      description:'A soulful escape into organic textures, mellow grooves and atmospheric lo-fi.',
      preview:'./wilderness-within-preview.mp3',
      soundcloud:'https://soundcloud.com/audia-optima/wilderness-within',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/wilderness-within',
      license:'https://elevenlabs.io/app/music/explore/creator/m40jkfA1AsBjYwQVJ2LN?selectedSongId=OmL9zrKMVS7cTDJH0fWD'
    },
    {
      genre:'lo-fi', title:'Tangerine Avenue', image:'./track-tangerine-avenue.jpg',
      description:'Sun-drenched acoustic neo-soul, island rhythms and vintage textures for a golden afternoon.',
      preview:'./tangerine-avenue-preview.mp3',
      soundcloud:'https://soundcloud.com/audia-optima/tangerine-avenue',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/tangerine-avenue',
      license:'https://elevenlabs.io/app/music/explore/creator/m40jkfA1AsBjYwQVJ2LN?selectedSongId=eSMUdk3XY0EkadDm0nyk'
    },
    {
      genre:'lo-fi', title:'Afternoon Off', image:'./track-afternoon-off.webp',
      description:'Urban cool meets island soul in a laid-back, feel-good lo-fi groove.',
      preview:'./afternoon-off-preview.mp3',
      soundcloud:'https://soundcloud.com/audia-optima/afternoon-off',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/afternoon-off',
      license:'https://elevenlabs.io/app/music/explore/creator/m40jkfA1AsBjYwQVJ2LN?selectedSongId=fys1rRu9mE2hF8ddpNjr'
    },
    {
      genre:'lo-fi', title:'NEON SUNSET (Album)', slug:'neon-sunset', image:'./track-neon-sunset.webp',
      description:'Five original lo-fi compositions blending soulful melodies, mellow grooves, vintage textures and atmospheric soundscapes. 5 tracks · 27 minutes.',
      album:true,
      soundcloud:'https://soundcloud.com/audia-optima/sets/neon-sunset',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/neon-sunset'
    },
    {
      genre:'lo-fi', title:'Velvet Lemonade', image:'./track-velvet-lemonade.jpg',
      description:'Latin-inspired indie folk, intimate acoustic textures and smooth downtempo rhythms.',
      preview:'./velvet-lemonade-preview.mp3',
      soundcloud:'https://soundcloud.com/audia-optima/velvet-lemonade',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/velvet-lemonade',
      license:'https://elevenlabs.io/app/music/explore/creator/m40jkfA1AsBjYwQVJ2LN?selectedSongId=glkdS3MHILIWe12Z86nG'
    },
    {
      genre:'lo-fi', title:'Counting Little Moments', image:'./track-counting-little-moments.webp',
      description:'Psychedelic lo-fi meets vintage jazz-funk, broken beats and a warm, weathered jazz vocal.',
      preview:'./counting-little-moments-preview.mp3',
      soundcloud:'https://soundcloud.com/audia-optima/counting-little-moments',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/counting-little-moments',
      license:'https://elevenlabs.io/app/music/explore/creator/m40jkfA1AsBjYwQVJ2LN?selectedSongId=XbCqp11MeWG74Ytb30A0'
    },
    {
      genre:'lo-fi', title:'Pocket Full of Rhythm', image:'./track-pocket-full-of-rhythm.jpg',
      description:'Old-school soul meets contemporary hip-hop with jazzy melodies, infectious rhythms and vintage warmth.',
      preview:'./pocket-full-of-rhythm-preview.mp3',
      soundcloud:'https://soundcloud.com/audia-optima/pocket-full-of-rhythm',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/pocket-full-of-rhythm',
      license:'https://elevenlabs.io/app/music/explore/creator/m40jkfA1AsBjYwQVJ2LN?selectedSongId=hh6TJLzOI91zGnsSHbyD'
    },
    {
      genre:'lo-fi', title:'Sunny Side of Slow', image:'./track-sunny-side-of-slow.webp',
      description:'Vintage lo-fi warmth, Caribbean-inspired rhythms and playful melodies for the sunny side of life.',
      preview:'./sunny-side-of-slow-preview.mp3',
      soundcloud:'https://soundcloud.com/audia-optima/sunny-side-of-slow',
      hyperfollow:'https://distrokid.com/hyperfollow/audiaoptima/sunny-side-of-slow',
      license:'https://elevenlabs.io/app/music/explore/creator/m40jkfA1AsBjYwQVJ2LN?selectedSongId=itlEnHwut8fM3NURw8Aj'
    }
  ];
  const albumEntries = allEntries.filter(entry => entry.album);
  const trackEntries = allEntries.filter(entry => !entry.album);
  let entries = trackEntries;
  const $ = id => document.getElementById(id);
  const banner = $('track-artwork'), browse = $('track-browse'), audio = $('track-audio');
  if (!banner || !browse || !audio) return;
  const frames = [...banner.querySelectorAll('img')];
  let index = 0, activeFrame = 0, generation = 0, detailsAnimation;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  window.aoReserveReleaseText($('track-title'), trackEntries.map(item=>item.title));
  window.aoReserveReleaseText($('track-description'), trackEntries.map(item=>item.description));
  const images = new Map(entries.map(entry => {
    const img = new Image(); img.src = entry.image; return [entry.image,img];
  }));
  function addLink(parent, label, url) {
    if (!url) return;
    const link = document.createElement('a');
    link.className = 'track-platform'; link.href = url;
    link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.textContent = label;
    const arrow = document.createElement('span'); arrow.textContent = '↗'; arrow.setAttribute('aria-hidden','true');
    link.append(arrow); parent.append(link);
  }
  const albumPanel = $('featured-album'), albumBrowse = $('album-browse');
  let filteredAlbums = albumEntries, albumIndex = 0;
  function showAlbum(entry) {
    albumPanel.hidden = !entry;
    if (!entry) return;
    $('album-cover').src = entry.image;
    $('album-cover').alt = entry.title+' official artwork';
    $('album-title').textContent = entry.title;
    $('album-description').textContent = entry.description;
    const links = $('album-platforms');
    links.replaceChildren();
    addLink(links,'SoundCloud',entry.soundcloud);
    addLink(links,'HyperFollow',entry.hyperfollow);
  }
  function updateAlbumNavigation() {
    albumBrowse.disabled = filteredAlbums.length === 0;
    albumBrowse.title = 'Browse next album';
    const back = $('album-back');
    if (back) back.disabled = albumBrowse.disabled;
  }
  const requestedAlbumSlug = new URLSearchParams(location.search).get('track');
  const albumSlug = entry => entry.slug || entry.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const requestedAlbumIndex = filteredAlbums.findIndex(entry => albumSlug(entry) === requestedAlbumSlug);
  if (requestedAlbumIndex >= 0) albumIndex = requestedAlbumIndex;
  showAlbum(filteredAlbums[albumIndex]);
  {
    window.aoReserveReleaseText($('album-title'), albumEntries.map(entry => entry.title));
    window.aoReserveReleaseText($('album-description'), albumEntries.map(entry => entry.description));
    const albumRotation = createReleaseRotation({
      button:albumBrowse, roots:[albumPanel], interval:3000, offset:1700,
      advance(manual, direction=1) {
        if (filteredAlbums.length < 2) return;
        albumIndex = (albumIndex + direction + filteredAlbums.length) % filteredAlbums.length;
        showAlbum(filteredAlbums[albumIndex]);
      }
    });
    if (requestedAlbumIndex >= 0) albumRotation.activate();
  }
  updateAlbumNavigation();
  window.aoReleaseGenre.register(albumEntries, genre => {
    const current = filteredAlbums[albumIndex];
    filteredAlbums = albumEntries.filter(entry => genre === 'all' || entry.genre === genre);
    albumIndex = Math.max(0, filteredAlbums.indexOf(current));
    showAlbum(filteredAlbums[albumIndex]);
    updateAlbumNavigation();
  });
  function update(entry, switchImage = true) {
    if (switchImage) {
      const next = 1-activeFrame;
      const incoming=frames[next], outgoing=frames[activeFrame];
      incoming.src=entry.image; incoming.alt=entry.title+' official artwork';
      incoming.removeAttribute('aria-hidden'); incoming.classList.add('is-current');
      outgoing.classList.remove('is-current'); outgoing.setAttribute('aria-hidden','true'); outgoing.alt='';
      activeFrame=next;
    }
    banner.style.setProperty('--cover-bg','url("'+entry.image+'")');
    $('track-title').textContent=entry.title;
    $('track-description').textContent=entry.description;
    const previewStatus=$('track-preview-status');
    audio.hidden=!entry.preview;
    previewStatus.hidden=!!entry.preview;
    if (entry.preview) {
      if (audio.getAttribute('src')!==entry.preview) {
        audio.pause(); audio.src=entry.preview; audio.load();
      }
      audio.setAttribute('aria-label',entry.title+' audio preview');
    } else {
      audio.pause(); audio.removeAttribute('src'); audio.load();
    }
    const platforms=$('track-platforms'); platforms.replaceChildren();
    addLink(platforms,'SoundCloud',entry.soundcloud);
    addLink(platforms,'HyperFollow',entry.hyperfollow);
    const streamStatus=$('track-stream-status');
    streamStatus.hidden=false;
    streamStatus.textContent=entry.hyperfollow
      ? 'Listen on SoundCloud or explore Spotify, Apple Music, YouTube Music and other services via HyperFollow.'
      : 'Streaming links not yet confirmed.';
    $('track-availability-note').hidden=!entry.hyperfollow;
    const license=$('track-license-link');
    license.hidden=!entry.license;
    if(entry.license) {
      license.href=entry.license;
      license.setAttribute('aria-label','License '+entry.title+' on ElevenLabs Marketplace (new tab)');
      license.title='Open the selected track on ElevenLabs Marketplace';
    } else {
      license.removeAttribute('href');
      license.removeAttribute('aria-label');
    }
    $('track-license-info').hidden=!entry.license;
    $('track-license-note').hidden=!entry.license;
    $('track-license-status').hidden=!!entry.license;
    if(switchImage && !reduced.matches){
      detailsAnimation?.cancel();
      detailsAnimation=$('track-title').parentElement.animate([{opacity:.45},{opacity:1}],{duration:420,easing:'ease-out'});
    }
  }
  async function advance(manual, direction=1) {
    if (!entries.length) return;
    const token=++generation;
    if(manual) audio.pause();
    const next=(index+direction+entries.length)%entries.length, entry=entries[next], preload=images.get(entry.image);
    // Commit artwork, title, preview and outbound links together.
    try {
      if(!preload.complete) await preload.decode();
      if(token!==generation) return;
      if(!preload.naturalWidth) throw Error('Cover unavailable');
      index=next; update(entry);
    } catch (err) { console.warn('Track cover unavailable',entry.title); }
  }
  // Durable per-release website link: select the release and start its normal one-minute hold.
  const requested=new URLSearchParams(location.search).get('track');
  const slug=title=>title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const initial=entries.findIndex(entry=>(entry.slug || slug(entry.title))===requested);
  if(initial>=0) index=initial;
  update(entries[index],index!==0);
  const rotation=createReleaseRotation({
    button:browse, roots:[$('featured-tracks')], interval:3000, offset:1100, advance
  });
  if(initial>=0) rotation.activate();
  if(albumEntries.some(entry => (entry.slug || slug(entry.title)) === requested)) {
    window.addEventListener('load', () => {
      requestAnimationFrame(() => albumPanel.scrollIntoView({block:'start'}));
    }, {once:true});
  }
  window.aoReleaseGenre.register(trackEntries, genre => {
    const current = entries[index];
    const filtered = genre === 'all' ? trackEntries : trackEntries.filter(entry => entry.genre === genre);
    if (filtered.length === entries.length && filtered.every((item, i) => item === entries[i])) return;
    ++generation;
    entries = filtered;
    $('featured-tracks').hidden = !entries.length;
    if (!entries.length) { audio.pause(); index=0; return; }
    index = entries.indexOf(current);
    if (index < 0) { index=0; audio.pause(); advance(false, 0); }
  });
  // Native audio controls may not bubble a click; play still selects the track.
  audio.addEventListener('play',rotation.activate);
})();
