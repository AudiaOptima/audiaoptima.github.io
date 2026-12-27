(() => {
  'use strict';
  // Add another release here with its own title, description, artwork and video URL.
  const collections = [
    {
      genre: 'lo-fi',
      title: 'NEON SUNSET',
      description: 'A journey through soulful lo-fi, laid-back rhythms and atmospheric soundscapes.',
      url: 'https://www.youtube.com/watch?v=tTR-CbgktZw',
      artwork: ['./neon-sunset-a.webp?v=2', './neon-sunset-b.webp?v=2', './neon-sunset-c.webp?v=2']
    }
  ];
  const singles = [
  {
    "genre": "lo-fi",
    "title": "Afterlight",
    "description": "A mellow soundtrack for the quiet moments after a long day.",
    "url": "https://www.youtube.com/watch?v=LZfvbt3yz5o",
    "artwork": [
      "./single-afterlight.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Afternoon Off",
    "description": "Take a moment away from the rush and settle into a laid-back mood.",
    "url": "https://youtu.be/AnEHTacRIO4",
    "artwork": [
      "./single-afternoon-off.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Afternoon Is Mine",
    "description": "Unhurried grooves and dreamy textures for an afternoon of your own.",
    "url": "https://youtu.be/RVLC1w1vUcc",
    "artwork": [
      "./single-afternoon-is-mine.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Counting Little Moments",
    "description": "A reflective journey through gentle rhythms and the beauty of small moments.",
    "url": "https://youtu.be/jAaa4N9MVIQ",
    "artwork": [
      "./single-counting-little-moments.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Drifting",
    "description": "Ease into a relaxed soundscape and let the day drift by.",
    "url": "https://youtu.be/Q_hFVyDktFk",
    "artwork": [
      "./single-drifting.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Golden Groove",
    "description": "Warm, easygoing sounds with a golden-hour feel.",
    "url": "https://youtu.be/2rvhuDNDDg4",
    "artwork": [
      "./single-golden-groove.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Good Frequency",
    "description": "Find your frequency with a little warmth and laid-back energy.",
    "url": "https://youtu.be/3rRMtYTveFA",
    "artwork": [
      "./single-good-frequency.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Lucid Dreams",
    "description": "Escape into a dreamlike atmosphere beyond the everyday.",
    "url": "https://youtu.be/deIkXD0uACw",
    "artwork": [
      "./single-lucid-dreams.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Offbeat Avenue",
    "description": "An easygoing musical detour with a playful sense of escape.",
    "url": "https://youtu.be/2kymah_41Ag",
    "artwork": [
      "./single-offbeat-avenue.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Pocket Full of Time",
    "description": "Slow down and make a little space for yourself.",
    "url": "https://youtu.be/opcF4KPA6T4",
    "artwork": [
      "./single-pocket-full-of-time.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Sunny Side of Slow",
    "description": "A sunny, unhurried groove for taking life at your own pace.",
    "url": "https://youtu.be/hkoAH3tHFhw",
    "artwork": [
      "./single-sunny-side-of-slow.webp"
    ]
  },
  {
    "genre": "lo-fi",
    "title": "Wilderness Within",
    "description": "A soulful escape into organic textures, mellow grooves and atmospheric lo-fi.",
    "url": "https://youtu.be/KKW-D-FPbwo",
    "artwork": [
      "./single-wilderness-within.webp"
    ]
  }
];

  function init(prefix, releases, autoInterval, initialOffset = 0) {
  const allSlides = releases.flatMap(release => release.artwork.map(image => ({...release, image})));
  let slides = allSlides;
  const billboard = document.getElementById(prefix + '-artwork');
  const browse = document.getElementById(prefix + '-browse');
  const watch = document.getElementById(prefix + '-watch');
  const title = document.getElementById(prefix + '-title');
  const description = document.getElementById(prefix + '-description');
  const coming = document.getElementById(prefix + '-coming');
  if (!billboard || !browse || !watch || !title || !description || !slides.length) return;

  const frames = [...billboard.querySelectorAll('img')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, activeFrame = 0, generation = 0, detailsAnimation;
  // Preload posters so manual browsing and automatic transitions use ready images.
  const images = new Map();
  for (const slide of slides) {
    if (images.has(slide.image)) continue;
    const image = new Image();
    image.src = slide.image;
    images.set(slide.image, image);
  }
  window.aoReserveReleaseText(title, releases.map(item=>item.title));
  window.aoReserveReleaseText(description, releases.map(item=>item.description));
  if (coming) coming.hidden = releases.length >= 5;

  function advance(manual, direction=1) {
    if (!slides.length || (slides.length < 2 && direction !== 0)) return;
    index = (index + direction + slides.length) % slides.length;
    const slide = slides[index];
    const token = ++generation;
    const preload = images.get(slide.image);
    const present = () => {
      if (token !== generation) return;
      if (preload && preload.complete && !preload.naturalWidth) return;
      const nextFrame = 1 - activeFrame;
      const incoming = frames[nextFrame];
      const outgoing = frames[activeFrame];
      incoming.src = slide.image;
      incoming.alt = slide.title + ' official artwork';
      incoming.removeAttribute('aria-hidden');
      incoming.classList.add('is-current');
      outgoing.classList.remove('is-current');
      outgoing.setAttribute('aria-hidden', 'true');
      outgoing.alt = '';
      activeFrame = nextFrame;

      // Keep both click targets and all visible metadata on the same release.
      const changed = title.textContent !== slide.title;
      title.textContent = slide.title;
      description.textContent = slide.description;
      billboard.href = watch.href = slide.url;
      if ((manual || changed) && !reduced.matches && typeof title.parentElement.animate === 'function') {
        detailsAnimation?.cancel();
        detailsAnimation = title.closest('.release-content').querySelector('#'+prefix+'-details').animate(
          [{opacity:.45}, {opacity:1}],
          {duration:420, easing:'ease-out'}
        );
      }
    };
    if (!preload || preload.complete) present();
    else preload.addEventListener('load', present, {once:true});
  }

  const requested = new URLSearchParams(location.search).get('track');
  const selected = prefix === 'single' ? slides.findIndex(s=>s.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')===requested) : -1;
  if(selected>=0) {
    index=selected;
    const slide=slides[index];
    frames[0].src=slide.image;
    frames[0].alt=slide.title+' official artwork';
    title.textContent=slide.title;
    description.textContent=slide.description;
    billboard.href=watch.href=slide.url;
  }
  const rotation=createReleaseRotation({
    button: browse, roots:[billboard, browse.closest('.release-content')],
    interval:autoInterval, offset:initialOffset, advance
  });
  if(selected>=0) rotation.activate();
  window.aoReleaseGenre.register(releases, genre => {
    const current = slides[index];
    const filtered = genre === 'all' ? allSlides : allSlides.filter(slide => slide.genre === genre);
    if (filtered.length === slides.length && filtered.every((item, i) => item === slides[i])) return;
    ++generation;
    slides = filtered;
    const content = browse.closest('.release-content');
    billboard.hidden = content.hidden = slides.length === 0;
    const panel = billboard.closest('article');
    panel.hidden = [...panel.querySelectorAll('.video-billboard')].every(item => item.hidden);
    if (coming) coming.hidden = new Set(slides.map(slide => slide.title)).size >= 5;
    if (!slides.length) { index = 0; return; }
    index = slides.indexOf(current);
    if (index < 0) { index = 0; advance(false, 0); }
  });
  }
  init('video', collections, 2000);
  init('single', singles, 2700, 650);
})();
