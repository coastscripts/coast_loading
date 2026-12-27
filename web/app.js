(() => {
    const $ = id => document.getElementById(id);
    const root = document.body.classList;
    const text = Locales[Config.Language] || Locales.en;
    const player = (window.nuiHandoverData && window.nuiHandoverData.coast) || {};
    const news = (player.news && player.news.length ? player.news : Config.News) || [];
    const store = JSON.parse(localStorage.getItem('coast_loading') || '{}');
    const save = values => localStorage.setItem('coast_loading', JSON.stringify(Object.assign(store, values)));
    const visit = url => window.invokeNative ? window.invokeNative('openUrl', url) : window.open(url);
    const youtube = url => (/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(url) || [])[1];
    const film = url => /\.(webm|mp4|ogv)(\?|$)/i.test(url);
    const ease = 'cubic-bezier(.22,1,.36,1)';
    const near = (from, to, rate, step) => from + (to - from) * (1 - Math.exp(-rate * step));
    const settle = element => element.getBoundingClientRect();

    function h(tag, options = {}, ...children) {
        const element = Object.assign(document.createElement(tag), options);
        element.append(...children.flat().filter(child => child !== null && child !== undefined && child !== false));
        return element;
    }

    function icon(name) {
        const [box, path] = Icons[name] || Icons.globe;
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const shape = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        svg.setAttribute('viewBox', box);
        shape.setAttribute('d', path);
        svg.append(shape);
        return svg;
    }

    function media(url, controls) {
        const id = youtube(url);
        if (id) {
            const options = controls ? 'autoplay=1' : `autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&rel=0`;
            return h('iframe', { src: `https://www.youtube.com/embed/${id}?${options}`, allow: 'autoplay' });
        }
        if (film(url)) return h('video', { src: url, autoplay: true, loop: true, muted: !controls, controls });
        return h('img', { src: url });
    }

    const camera = { zoom: 1.12 };

    function haze(image) {
        const canvas = h('canvas', { className: 'haze', width: 160, height: 90 }), context = canvas.getContext('2d');
        const draw = () => {
            context.filter = 'blur(4px)';
            const scale = Math.max(184 / image.naturalWidth, 104 / image.naturalHeight);
            const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
            context.drawImage(image, (160 - width) / 2, (90 - height) / 2, width, height);
        };
        image.complete ? draw() : image.addEventListener('load', draw, { once: true });
        return canvas;
    }

    function backgrounds() {
        const list = Config.Backgrounds.map(entry => {
            const picture = media(entry);
            return h('div', { className: 'slide' }, h('div', { className: 'scene' }, picture), picture.tagName === 'IMG' && haze(picture));
        });
        if (!list.length) return Promise.resolve();
        $('background').append(...list);
        let index = 0;
        list[0].classList.add('on');
        if (list.length > 1) {
            setInterval(() => {
                list[index].classList.remove('on');
                index = (index + 1) % list.length;
                list[index].classList.add('on');
            }, Config.BackgroundTime * 1000);
        }
        const first = list[0].querySelector('img');
        return first ? first.decode().catch(() => {}) : Promise.resolve();
    }

    function effect() {
        const snow = Config.Effect === 'snow';
        if (!snow && Config.Effect !== 'rain') return;
        for (const [size, seconds] of snow ? [[420, 11], [300, 14], [220, 19]] : [[380, 0.55], [260, 0.7]]) {
            const canvas = document.createElement('canvas'), context = canvas.getContext('2d');
            canvas.width = canvas.height = size;
            context.fillStyle = snow ? 'rgba(255,250,250,.8)' : 'rgba(235,220,225,.3)';
            for (let i = 0; i < 9; i++) {
                const x = 8 + Math.random() * (size - 16), y = 8 + Math.random() * (size - 50);
                context.beginPath();
                snow ? context.arc(x, y, size / 170 + Math.random(), 0, 7) : context.rect(x, y, 1.5, 34);
                context.fill();
            }
            const layer = h('i');
            layer.style.cssText = `background-image:url(${canvas.toDataURL()});--size:${size}px;animation-duration:${seconds}s`;
            $('effect').append(layer);
        }
        $('effect').className = Config.Effect;
        $('effect').hidden = false;
    }

    const heading = item => item.title || String(item.text || '').split('\n')[0].slice(0, 70);
    const body = item => item.title ? item.text : String(item.text || '').split('\n').slice(1).join('\n').trim();
    const panel = (name, content) => h('section', { className: 'panel' }, h('h2', { textContent: text[name] }), content);

    const clock = (Config.Events || []).map(item => ({ ...item, at: 0 }));
    const week = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const shift = (Config.TimeZone || 0) * 3600000, open = 2 * 3600000;
    function schedule() {
        const now = Date.now(), here = new Date(now + shift);
        for (const item of clock) {
            const [hour, minute] = String(item.time || '0:0').split(':').map(Number);
            if (item.date) {
                item.at = Date.parse(`${item.date}T00:00:00Z`) + hour * 3600000 + minute * 60000 - shift;
                continue;
            }
            const days = (week.indexOf(String(item.day).toLowerCase()) - here.getUTCDay() + 7) % 7;
            item.at = Date.UTC(here.getUTCFullYear(), here.getUTCMonth(), here.getUTCDate() + days, hour, minute) - shift;
            if (item.at + open < now) item.at += 7 * 86400000;
        }
        return clock.filter(item => item.at + open > now).sort((one, two) => one.at - two.at);
    }
    const when = item => new Date(item.at + shift).toLocaleDateString(Config.Language, { weekday: 'long', timeZone: 'UTC' }) + ' ' + item.time;
    const counters = new Set();
    function countdown(item) {
        const element = h('div', { className: 'count' }), parts = [text.day, text.hour, text.minute, text.second].map(unit => {
            const value = h('b');
            element.append(h('span', {}, value, unit));
            return value;
        });
        const tick = () => {
            const left = Math.floor((item.at - Date.now()) / 1000);
            if (left <= 0) {
                if (!element.dataset.now) element.replaceChildren(h('span', { className: 'live', textContent: text.now }));
                element.dataset.now = 1;
                return;
            }
            [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60].forEach((value, i) => {
                const shown = i ? String(value).padStart(2, '0') : String(value);
                if (parts[i].textContent !== shown) parts[i].textContent = shown;
            });
        };
        tick();
        tick.of = element;
        counters.add(tick);
        return element;
    }
    setInterval(() => {
        for (const tick of counters) tick.of.isConnected ? tick() : counters.delete(tick);
    }, 1000);

    const feature = (list, date, extra) => {
        const [first, ...rest] = list;
        const wide = h('article', { className: first.image ? 'wide' : 'wide plain' }, first.image && h('img', { src: first.image }),
            h('div', {}, h('span', { className: 'date', textContent: date(first) }), h('h3', { textContent: heading(first) }), h('p', { textContent: body(first) }), extra && extra(first)));
        return h('div', { className: rest.length ? 'feature' : 'feature alone' }, wide, rest.length > 0 && h('div', { className: 'scroll side' }, rest.map(item => h('article', {},
            item.image && h('img', { src: item.image }),
            h('div', {}, h('span', { className: 'date', textContent: date(item) }), h('h3', { textContent: heading(item) }), h('p', { textContent: body(item) }))))));
    };

    const views = {
        home: () => [],
        news: () => panel('news', feature(news, item => item.date || '')),
        events: () => panel('events', feature(schedule(), when, item => countdown(item))),
        rules: () => panel('rules', h('div', { className: 'scroll rules' }, Config.Rules.map((item, index) => h('article', {},
            h('b', { textContent: index + 1 }),
            h('div', {}, h('h3', { textContent: item.title }), h('p', { textContent: item.text })))))),
        team: () => panel('team', h('div', { className: 'scroll team' }, Config.Team.map(item => h('article', {},
            item.image && h('img', { src: item.image }),
            h('div', {}, h('p', { textContent: item.role }), h('h3', { textContent: item.name })))))),
        keys() {
            const rows = ['ESC F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12', '~ 1 2 3 4 5 6 7 8 9 0 - = BACK:2', 'TAB:1.5 Q W E R T Y U I O P [ ] \\:1.5', 'CAPS:1.8 A S D F G H J K L ; \' ENTER:2.2', 'SHIFT:2.4 Z X C V B N M , . / RSHIFT:2.6', 'CTRL:1.5 WIN ALT:1.5 SPACE:7 ALTGR:1.5 HOME END RCTRL:1.5'];
            const hint = h('div', { className: 'hint' });
            const tell = (key, label) => {
                for (const old of [...hint.children]) {
                    if (old.classList.contains('gone')) continue;
                    old.className = 'gone';
                    setTimeout(() => old.remove(), 400);
                }
                const next = h('div', { className: 'from' }, h('kbd', { textContent: key }), label);
                hint.append(next);
                settle(next);
                next.className = '';
            };
            const board = h('div', { className: 'board' }, rows.map(row => h('div', {}, row.split(' ').map(cell => {
                const [key, width] = cell.split(':');
                const bound = Config.Keys[key];
                const button = h('button', { textContent: key === 'SPACE' ? text.space : key.replace(/^R(SHIFT|CTRL)$/, '$1'), className: bound ? 'bound' : '' });
                button.style.flexGrow = width || 1;
                if (bound) {
                    button.onmouseenter = () => {
                        if (button.classList.contains('on')) return;
                        board.querySelector('.on')?.classList.remove('on');
                        button.classList.add('on');
                        tell(button.textContent, bound);
                    };
                }
                return button;
            }))));
            const lit = board.querySelector('.bound');
            if (lit) lit.onmouseenter();
            else hint.remove();
            return panel('keys', h('div', { className: 'scroll' }, board, hint,
                h('div', { className: 'commands' }, Config.Commands.map(item => h('div', {}, h('b', { textContent: item.name }), h('span', { textContent: item.text }))))));
        },
        gallery: () => panel('gallery', h('div', { className: 'scroll gallery' }, Config.Gallery.map(url => {
            const id = youtube(url), video = id || film(url);
            const cover = id ? h('img', { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` }) : video ? h('video', { src: url, muted: true, preload: 'metadata' }) : h('img', { src: url });
            const button = h('button', { onclick: () => zoom(url, video, button) }, cover, video && icon('play'));
            return button;
        }))),
    };

    let source = null, paused = false;
    function flight(element) {
        const from = settle(source), to = settle(element);
        return `translate3d(${from.left + from.width / 2 - to.left - to.width / 2}px, ${from.top + from.height / 2 - to.top - to.height / 2}px, 0) scale(${from.width / to.width}, ${from.height / to.height})`;
    }
    function zoom(url, video, button) {
        const element = media(url, video);
        source = button;
        $('zoom').replaceChildren(element);
        button.style.visibility = 'hidden';
        $('zoom').classList.add('on');
        element.animate([{ transform: flight(element) }, { transform: 'none' }], { duration: 750, easing: ease });
        if (video && Sound.playing()) {
            paused = true;
            Sound.toggle();
        }
    }
    function unzoom() {
        const element = $('zoom').firstElementChild;
        if (!element || !source) return;
        const target = flight(element), button = source, back = () => {
            element.remove();
            button.style.visibility = '';
        };
        $('zoom').classList.remove('on');
        source = null;
        element.animate([{ transform: getComputedStyle(element).transform }, { transform: target }], { duration: 550, easing: ease, fill: 'forwards' })
            .finished.then(back, back);
        if (paused) Sound.toggle();
        paused = false;
    }
    $('zoom').onclick = unzoom;

    const visible = {
        home: true, news: news.length, events: schedule().length, rules: Config.Rules.length, team: Config.Team.length,
        keys: Object.keys(Config.Keys).length || Config.Commands.length, gallery: Config.Gallery.length,
    };
    const names = Object.keys(views).filter(name => visible[name]);
    const tabs = {};
    let pill, page, current;

    function mark() {
        const bar = settle($('tabs')), tab = settle(tabs[current]), edge = bar.height * 0.11;
        pill.style.clipPath = `inset(${edge}px ${bar.right - tab.right}px ${edge}px ${tab.left - bar.left}px round 100px)`;
    }

    function fit() {
        mark();
        if (current !== 'home') $('sheet').style.height = `${page.firstElementChild.offsetHeight}px`;
    }

    function show(name) {
        if (name === current) name = 'home';
        if (name === current) return;
        const side = current && names.indexOf(name) < names.indexOf(current) ? -1 : 1, opening = !root.contains('open');
        if (page) {
            const old = page;
            old.style.setProperty('--dir', name === 'home' ? 0 : side);
            old.classList.add('out');
            setTimeout(() => old.remove(), 260);
        }
        page = h('div', { className: 'page' }, views[name]());
        page.style.setProperty('--dir', opening ? 0 : side);
        page.querySelectorAll('h2, article, .board > div, .hint, .commands > div, .gallery > button').forEach((part, index) => {
            part.classList.add('move');
            part.style.setProperty('--i', Math.min(index, 12));
        });
        $('view').append(page);
        current = name;
        fit();
        root.toggle('open', name !== 'home');
    }

    const Sound = (() => {
        const list = Config.Music || [];
        if (!list.length) return { loud: () => Config.Volume / 100, playing: () => false, toggle() {}, fade() {}, tick() {} };
        const song = new Audio();
        let volume = store.volume ?? Config.Volume, muted = store.muted ?? false, shuffle = store.shuffle ?? Config.Shuffle;
        let index = shuffle ? Math.floor(Math.random() * list.length) : 0;
        let wanted = true, dragging = false, gain = 0, level = 0, next = null, ended = false, drawn = -1;
        const flip = (one, two, options) => h('button', { className: 'flip', ...options }, icon(one), icon(two));
        const art = h('div', { className: 'art' }), title = h('b'), artist = h('span'), name = h('div', { className: 'name' }, title, artist);
        const main = flip('play', 'pause'), mute = flip('volume-high', 'volume-xmark'), mix = h('button', {}, icon('shuffle'));
        main.classList.add('main');
        const seek = h('input', { type: 'range', id: 'seek', min: 0, max: 1000, step: 0.1, value: 0 }), knob = h('input', { type: 'range', id: 'volume', min: 0, max: 100 });
        const songs = h('div', { id: 'songs' }, list.map((item, at) => h('button', { onclick: () => pick(at) }, h('span', { textContent: item.title }), h('span', { textContent: item.artist || '' }))));
        const fill = (input, value) => {
            input.value = value;
            input.style.setProperty('--v', value / input.max * 100 + '%');
        };
        const refresh = () => {
            main.classList.toggle('alt', wanted);
            mute.classList.toggle('alt', muted || !volume);
            mix.classList.toggle('on', shuffle);
            fill(knob, muted ? 0 : volume);
        };
        const play = () => song.play().catch(() => {});
        const cover = url => {
            const old = [...art.children];
            if (url) {
                const image = h('img', { src: url });
                image.style.opacity = old.length ? 0 : 1;
                art.append(image);
                settle(image);
                image.style.opacity = 1;
            }
            setTimeout(() => old.forEach(item => item.remove()), 700);
        };
        const start = at => {
            index = at;
            song.src = list[index].file;
            fill(seek, 0);
            if (wanted) play();
        };
        const label = at => {
            name.classList.add('swap');
            setTimeout(() => {
                title.textContent = list[at].title;
                artist.textContent = list[at].artist || '';
                name.classList.replace('swap', 'come');
                settle(name);
                name.classList.remove('come');
            }, title.textContent ? 300 : 0);
            cover(list[at].cover);
            [...songs.children].forEach((row, i) => row.classList.toggle('on', i === at));
        };
        const pick = at => {
            next = (at + list.length) % list.length;
            wanted = true;
            label(next);
            refresh();
        };
        const skip = side => {
            const from = next ?? index;
            if (!shuffle || list.length < 3) return pick(from + side);
            let at = from;
            while (at === from) at = Math.floor(Math.random() * list.length);
            pick(at);
        };
        const toggle = () => {
            wanted = !wanted;
            if (wanted) play();
            refresh();
        };
        const keep = () => {
            save({ volume, muted, shuffle });
            refresh();
        };
        song.onended = () => {
            gain = 0;
            skip(1);
        };
        seek.oninput = () => {
            dragging = true;
            fill(seek, Number(seek.value));
        };
        seek.onchange = () => {
            dragging = false;
            if (song.duration) song.currentTime = seek.value / 1000 * song.duration;
        };
        knob.oninput = () => {
            volume = Number(knob.value);
            muted = false;
            keep();
        };
        main.onclick = toggle;
        mute.onclick = () => {
            muted = !muted;
            if (!muted && !volume) volume = Config.Volume;
            keep();
        };
        mix.onclick = () => {
            shuffle = !shuffle;
            keep();
        };
        const listing = h('button', { onclick: () => listing.classList.toggle('on', songs.classList.toggle('on')) }, icon('list'));
        $('player').append(songs,
            h('div', { className: 'song' }, art, name,
                h('button', { onclick: () => skip(-1) }, icon('backward-step')), main,
                h('button', { onclick: () => skip(1) }, icon('forward-step'))),
            h('div', { className: 'row' }, seek, mix, listing, mute, knob));
        $('player').hidden = false;
        art.hidden = !list.some(item => item.cover);
        label(index);
        start(index);
        refresh();
        addEventListener('pointerdown', event => {
            if (wanted && song.paused && !$('player').contains(event.target)) play();
            if (!$('player').contains(event.target)) {
                songs.classList.remove('on');
                listing.classList.remove('on');
            }
        });
        return {
            loud: () => muted ? 0 : Math.pow(volume / 100, 0.8),
            playing: () => wanted,
            toggle,
            fade: () => { ended = true; },
            tick(step) {
                const open = wanted && next === null && !ended && !song.paused;
                gain = open ? Math.min(1, gain + step / 1.4) : Math.max(0, gain - step / (ended ? 0.9 : 0.35));
                level = near(level, muted ? 0 : Math.pow(volume / 100, 1.6), 12, step);
                song.volume = Math.max(0, Math.min(1, level * gain * gain));
                if (!gain && next !== null) {
                    start(next);
                    next = null;
                } else if (!gain && !wanted && !song.paused) song.pause();
                if (dragging || !song.duration) return;
                const at = Math.round(song.currentTime / song.duration * 10000) / 10;
                if (at !== drawn) fill(seek, drawn = at);
            },
        };
    })();

    function swap(element, value) {
        if (element.dataset.text === value) return;
        const wait = element.textContent ? 380 : 0;
        element.dataset.text = value;
        if (wait) element.classList.add('swap');
        setTimeout(() => {
            element.textContent = element.dataset.text;
            element.classList.remove('swap');
            element.classList.add('come');
            settle(element);
            element.classList.remove('come');
        }, wait);
    }

    const tips = [Config.About, ...(Config.Tips.length ? Config.Tips : text.tips)].filter(Boolean);
    function tip(index) {
        swap($('tip'), tips[index % tips.length]);
        setTimeout(tip, 8000, index + 1);
    }

    const scrolls = new Map();
    addEventListener('wheel', event => {
        const box = event.target.closest && event.target.closest('.scroll, #songs');
        if (!box || box.scrollHeight <= box.clientHeight) return;
        event.preventDefault();
        const state = scrolls.get(box) || { at: box.scrollTop, to: box.scrollTop };
        state.to = Math.max(0, Math.min(box.scrollHeight - box.clientHeight, state.to + event.deltaY));
        scrolls.set(box, state);
    }, { passive: false });

    let target = 0, middle = 0, shown = 0, printed = -1, last = performance.now(), ready = false, entered = false;
    const tell = (name, data) => fetch(`https://${window.GetParentResourceName ? window.GetParentResourceName() : 'coast_loading'}/${name}`, { method: 'POST', mode: 'no-cors', body: JSON.stringify(data) }).catch(() => {});
    function enter() {
        if (!root.contains('ready') || entered) return;
        tell('enter', {});
        events.leave();
    }

    const events = {
        startInitFunctionOrder: () => swap($('status'), text.prepare),
        startDataFileEntries: () => swap($('status'), text.files),
        performMapLoadFunction: () => swap($('status'), text.map),
        loadProgress: data => { target = Math.max(target, Math.min(1, data.loadFraction || 0)); },
        ready() {
            if (ready) return;
            ready = true;
            target = 1;
            swap($('status'), text.ready);
            if (Config.PressToEnter) setTimeout(() => root.add('ready'), 1300);
        },
        leave() {
            if (entered) return;
            entered = true;
            root.add('leave');
            Sound.fade();
        },
    };
    addEventListener('message', ({ data }) => { if (data && Object.hasOwn(events, data.eventName)) events[data.eventName](data); });
    addEventListener('keydown', event => {
        if (event.code === 'Space') {
            event.preventDefault();
            enter();
        }
        if (event.code === 'Escape') source ? unzoom() : root.contains('hide') ? root.remove('hide') : show('home');
    });

    function frame(now) {
        const step = Math.min(0.05, (now - last) / 1000);
        last = now;

        const zoom = near(camera.zoom, entered ? 1.2 : root.contains('boot') ? 1.12 : root.contains('open') ? 1.06 : 1, entered ? 2.6 : 2, step);
        if (Math.abs(zoom - camera.zoom) > 0.000005) $('background').style.transform = `scale(${(camera.zoom = zoom).toFixed(5)})`;

        if (Math.abs(target - shown) > 0.0002) {
            middle = near(middle, target, ready ? 7 : 2.6, step);
            shown = near(shown, middle, ready ? 9 : 3.4, step);
            $('bar').style.transform = `translate3d(${((shown - 1) * 100).toFixed(3)}%, 0, 0)`;
            const percent = Math.min(100, Math.round(shown * 100));
            if (percent !== printed) $('percent').textContent = printed = percent;
        }

        for (const [box, state] of scrolls) {
            state.at = near(state.at, state.to, 11, step);
            box.scrollTop = state.at;
            if (Math.abs(state.to - state.at) < 0.3 || !box.isConnected) scrolls.delete(box);
        }
        Sound.tick(step);
        requestAnimationFrame(frame);
    }

    document.documentElement.lang = Config.Language;
    document.documentElement.style.setProperty('--accent', Config.Accent);
    $('brand').append(Config.Logo ? h('img', { src: Config.Logo }) : icon('coast'), h('b', { textContent: Config.ServerName }),
        ...(player.slots ? [h('span', {}, icon('user-group'), `${player.online}/${player.slots}`)] : []));
    $('tabs').append(h('div', {}, names.map(name => tabs[name] = h('button', { textContent: text[name], onclick: () => show(name) }))),
        pill = h('div', { className: 'pill' }, names.map(name => h('span', { textContent: text[name] }))));
    $('hello').append(...(Config.PlayerName && player.name ? `${text.hello}, ${player.name}` : text.hello).split(' ').map((word, index) => {
        const inner = h('i', { textContent: word });
        inner.style.setProperty('--i', index);
        return h('span', {}, inner);
    }));
    $('links').append(...Config.Links.map(link => h('button', { onclick: () => visit(link.url) }, icon(link.icon))), h('button', { onclick: () => root.add('hide') }, icon('eye-slash')));
    $('show').append(icon('eye'));
    $('show').onclick = () => root.remove('hide');
    $('enter').append(h('span', { textContent: text.enter }), h('kbd', { textContent: text.space }));
    $('enter').onclick = enter;
    addEventListener('resize', fit);
    effect();
    swap($('status'), text.prepare);
    tip(0);

    const limit = new Promise(done => setTimeout(done, 1500));
    Promise.race([limit, Promise.all([backgrounds(), document.fonts.load('800 50px Jakarta', 'Şğ')])]).then(() => {
        show('home');
        requestAnimationFrame(now => {
            last = now;
            frame(now);
            root.remove('boot');
        });
    });
})();
