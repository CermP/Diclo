// ========================================================
// Diclo — Web Application Logic (v3)
// ========================================================
// Redesigned for clarity: library → player flow,
// desktop/mobile dual interface, settings drawer.
// ========================================================

document.addEventListener('DOMContentLoaded', () => {
    // ========================================================
    // TOAST NOTIFICATIONS
    // ========================================================
    const APP_ICONS = {
        info: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
        success: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
        warning: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
        save: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
        clipboard: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
        folder: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>`,
        headphones: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
        mic: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>`,
        speaker: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
        pause: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`,
        trophy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10"/><path d="M17 4v8a5 5 0 0 1-10 0V4"/><path d="M7 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3"/><path d="M17 9h3a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-3"/></svg>`,
        hourglass: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
        starOutline: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
        starFilled: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="inline-icon"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`
    };

    const toastContainer = document.getElementById('toast-container');
    function showToast(message, iconSvg = APP_ICONS.info) {
        if (!toastContainer) return;
        toastContainer.replaceChildren();
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<span class="toast-icon">${iconSvg}</span> <span>${message}</span>`;
        toastContainer.appendChild(toast);
        setTimeout(() => { if (toast.parentNode) toast.remove(); }, 3000);
    }

    // ========================================================
    // LOCAL STORAGE SETTINGS
    // ========================================================
    const SETTINGS_KEY = 'diclo_settings_v2';
    const defaultSettings = {
        speed: 1.0,
        pauseMult: 1.2,
        prepTime: 1.0,
        autoPause: true,
        autoNextSentence: true,
        autoNextWord: false,
        loopMode: 0,
        hideText: false,
        highlightWord: true,
        highlightWordSpeaking: false,
        beep: false,
        micRecord: false,
        fontFamily: 'font-sans',
        fontSize: 'size-md',
        textAlign: 'align-left',
        focusMode: false,
        dicoMode: false,
        granularity: 'sentence',
        lastLessonIndex: 0,
        lastCollectionId: 'cc-inp',
        lastLessonKey: null
    };

    function loadSettings() {
        try {
            const saved = localStorage.getItem(SETTINGS_KEY);
            if (!saved) return { ...defaultSettings };
            const parsed = JSON.parse(saved);
            if (parsed.pauseMult === 2.0 || parsed.pauseMult === '2.0' || parsed.pauseMult === 2) {
                parsed.pauseMult = 1.2;
            }
            if (parsed.autoNextWord === undefined) {
                parsed.autoNextWord = false;
            }
            // Mic is always session-scoped (browsers drop MediaStream on reload)
            return { ...defaultSettings, ...parsed, micRecord: false };
        } catch (e) { return { ...defaultSettings }; }
    }
    function saveSettings(settings) {
        try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); }
        catch (e) {}
    }

    let userSettings = loadSettings();

    // ========================================================
    // STARRED / FAVORITES
    // ========================================================
    function getStarredKey(lessonId) { return `diclo_starred_lesson_${lessonId}`; }
    function getStarredSegments(lessonId) {
        try {
            const data = localStorage.getItem(getStarredKey(lessonId));
            return data ? JSON.parse(data) : [];
        } catch (e) { return []; }
    }
    function toggleStarredSegment(lessonId, segmentIndex) {
        let list = getStarredSegments(lessonId);
        const idx = list.indexOf(segmentIndex);
        if (idx === -1) {
            list.push(segmentIndex);
            list.sort((a, b) => a - b);
        } else {
            list.splice(idx, 1);
        }
        try { localStorage.setItem(getStarredKey(lessonId), JSON.stringify(list)); } catch (e) {}
        return list;
    }

    // ========================================================
    // PROGRESS TRACKING & RESUME (localStorage)
    // ========================================================
    const PROGRESS_KEY = 'diclo_progress_v1';
    function loadProgressMap() {
        try {
            const raw = localStorage.getItem(PROGRESS_KEY);
            const parsed = raw ? JSON.parse(raw) : {};
            return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
        } catch (e) { return {}; }
    }
    function saveProgressMap(map) {
        try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(map)); } catch (e) {}
    }
    let progressMap = loadProgressMap();

    function getLessonProgress(storageId) {
        if (!storageId) return null;
        const entry = progressMap[String(storageId)];
        return (entry && typeof entry === 'object') ? entry : null;
    }

    function getProgressPercent(prog) {
        if (!prog) return 0;
        if (prog.completed) return 100;
        const total = Math.max(1, Number(prog.totalSegments) || 1);
        const furthest = Math.max(Number(prog.lastSegmentIndex) || 0, Number(prog.maxSegmentIndex) || 0);
        return Math.min(99, Math.max(1, Math.round(((furthest + 1) / total) * 100)));
    }

    function recordLessonProgress(segmentIndex, { completed = false } = {}) {
        if (!currentLessonId || !shadSegments.length) return;
        const safeIdx = Math.max(0, Math.min(shadSegments.length - 1, Number(segmentIndex) || 0));
        const prev = getLessonProgress(currentLessonId);
        const sameGran = prev && prev.granularity === userSettings.granularity && prev.totalSegments === shadSegments.length;
        const prevMax = sameGran ? (Number(prev.maxSegmentIndex) || 0) : 0;
        const entry = {
            lastSegmentIndex: safeIdx,
            maxSegmentIndex: completed ? (shadSegments.length - 1) : Math.max(prevMax, safeIdx),
            totalSegments: shadSegments.length,
            granularity: userSettings.granularity || 'sentence',
            completed: Boolean(completed || (prev && prev.completed)),
            updatedAt: Date.now(),
            collectionId: currentLesson ? playingCollectionId : null,
            lessonKey: currentLesson ? currentLesson.key : null,
            title: currentLesson ? currentLesson.title : (activeLessonTitle?.textContent || String(currentLessonId))
        };
        progressMap[String(currentLessonId)] = entry;
        saveProgressMap(progressMap);
    }

    function resolveResumeSegmentIndex(prog, totalSegs) {
        if (!prog || !totalSegs) return 0;
        if (prog.completed) return 0;
        if (prog.granularity === userSettings.granularity && prog.totalSegments === totalSegs) {
            return Math.max(0, Math.min(totalSegs - 1, Number(prog.lastSegmentIndex) || 0));
        }
        const ratio = (Number(prog.lastSegmentIndex) || 0) / Math.max(1, Number(prog.totalSegments) || 1);
        return Math.max(0, Math.min(totalSegs - 1, Math.round(ratio * totalSegs)));
    }

    function findLessonLocationByKey(lessonKey, preferredColId) {
        if (!lessonKey || !catalogCollections.length) return null;
        const ordered = preferredColId
            ? [getCollection(preferredColId), ...catalogCollections.filter(c => c.id !== preferredColId)]
            : catalogCollections;
        for (const col of ordered) {
            if (!col || !Array.isArray(col.lessons)) continue;
            const idx = col.lessons.findIndex(l => l.key === lessonKey);
            if (idx >= 0) return { col, index: idx, lesson: col.lessons[idx] };
        }
        return null;
    }

    function getLatestInProgressEntry(excludeLessonKey = null) {
        let best = null;
        for (const [storageId, prog] of Object.entries(progressMap)) {
            if (!prog || prog.completed || !prog.lessonKey || !prog.collectionId) continue;
            if ((Number(prog.lastSegmentIndex) || 0) <= 0) continue;
            if (excludeLessonKey && prog.lessonKey === excludeLessonKey) continue;
            const loc = findLessonLocationByKey(prog.lessonKey, prog.collectionId);
            if (!loc) continue;
            if (!best || (prog.updatedAt || 0) > (best.prog.updatedAt || 0)) {
                best = { storageId, prog, ...loc };
            }
        }
        return best;
    }

    // ========================================================
    // MODE SWITCHING (Entraînement / Découpage)
    // ========================================================
    const modeBtns = document.querySelectorAll('.topbar-tab');
    const panels = document.querySelectorAll('.panel');

    function switchMode(targetPanelId) {
        modeBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.target === targetPanelId));
        panels.forEach(panel => panel.classList.toggle('active', panel.id === targetPanelId));
        window.scrollTo({ top: 0, behavior: 'instant' });
        
        const playerEl = document.getElementById('view-player');
        if (targetPanelId === 'panel-shadowing' && playerEl && !playerEl.classList.contains('hidden')) {
            document.body.classList.add('training-active');
        } else {
            document.body.classList.remove('training-active');
        }
    }
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            switchMode(btn.dataset.target);
            window.location.hash = btn.dataset.target === 'panel-decoupage' ? '#decoupage' : '#shadowing';
        });
    });
    function applyHashRoute() {
        switchMode(window.location.hash === '#decoupage' ? 'panel-decoupage' : 'panel-shadowing');
    }
    applyHashRoute();
    window.addEventListener('hashchange', applyHashRoute);

    // ========================================================
    // SETTINGS DRAWER
    // ========================================================
    const settingsDrawer = document.getElementById('settings-drawer');
    const settingsOverlay = document.getElementById('settings-drawer-overlay');
    const settingsCloseBtn = document.getElementById('settings-drawer-close');
    const btnOpenSettings = document.getElementById('btn-open-settings');

    function openDrawer() {
        updateDataSummary();
        settingsDrawer.classList.remove('hidden');
        settingsOverlay.classList.remove('hidden');
        requestAnimationFrame(() => settingsDrawer.classList.add('open'));
    }
    function closeDrawer() {
        settingsDrawer.classList.remove('open');
        setTimeout(() => {
            settingsDrawer.classList.add('hidden');
            settingsOverlay.classList.add('hidden');
        }, 250);
    }

    if (btnOpenSettings) btnOpenSettings.addEventListener('click', openDrawer);
    if (settingsCloseBtn) settingsCloseBtn.addEventListener('click', closeDrawer);
    if (settingsOverlay) settingsOverlay.addEventListener('click', closeDrawer);

    // ========================================================
    // SHORTCUTS MODAL
    // ========================================================
    const shortcutsModal = document.getElementById('shortcuts-modal');
    const btnOpenShortcuts = document.getElementById('btn-open-shortcuts');
    const shortcutsClose = document.getElementById('shortcuts-modal-close');
    const shortcutsFooterClose = document.getElementById('btn-close-shortcuts-footer');

    // Also accept old settings modal IDs for backwards compat
    const settingsModal = document.getElementById('settings-modal');
    const settingsModalClose = document.getElementById('settings-modal-close');

    function openModal(modal) { if (modal) modal.classList.remove('hidden'); }
    function closeModal(modal) { if (modal) modal.classList.add('hidden'); }

    if (btnOpenShortcuts) btnOpenShortcuts.addEventListener('click', () => openModal(shortcutsModal));
    if (shortcutsClose) shortcutsClose.addEventListener('click', () => closeModal(shortcutsModal));
    if (shortcutsFooterClose) shortcutsFooterClose.addEventListener('click', () => closeModal(shortcutsModal));
    if (settingsModalClose) settingsModalClose.addEventListener('click', () => closeModal(settingsModal));

    [shortcutsModal, settingsModal].forEach(modal => {
        if (modal) modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(modal); });
    });

    // ========================================================
    // DÉCOUPAGE LOGIC
    // ========================================================
    const dropZone = document.getElementById('decoupage-drop-zone');
    const fileInput = document.getElementById('decoupage-file');
    const browseBtn = document.getElementById('decoupage-browse');
    const fileNameDisplay = document.getElementById('decoupage-file-name');
    const processBtn = document.getElementById('decoupage-process');
    const statusDisplay = document.getElementById('decoupage-status');
    const resultArea = document.getElementById('decoupage-result');
    const playBtn = document.getElementById('decoupage-play');
    const downloadBtn = document.getElementById('decoupage-download');
    const minSilenceInput = document.getElementById('min-silence');
    const threshDbInput = document.getElementById('thresh-db');
    const pauseMultInput = document.getElementById('pause-mult');
    const exportFormatSelect = document.getElementById('export-format');
    const decoupagePresetPills = document.querySelectorAll('.preset-pill');

    let decoupageAudioCtx = null;
    let decoupageOriginalBuffer = null;
    let decoupageResultBlob = null;
    let decoupageWs = null;
    let decoupageOutputFilename = "diclo_audio";

    const presetsConfig = {
        standard: { silence: 700, thresh: -16, mult: 1.2 },
        slow: { silence: 500, thresh: -18, mult: 1.5 },
        fast: { silence: 900, thresh: -14, mult: 0.8 }
    };

    decoupagePresetPills.forEach(pill => {
        pill.addEventListener('click', () => {
            decoupagePresetPills.forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            const p = presetsConfig[pill.dataset.preset];
            if (p) {
                if (minSilenceInput) minSilenceInput.value = p.silence;
                if (threshDbInput) threshDbInput.value = p.thresh;
                if (pauseMultInput) pauseMultInput.value = p.mult;
            }
        });
    });

    if (browseBtn) browseBtn.addEventListener('click', () => fileInput.click());
    if (fileInput) fileInput.addEventListener('change', handleDecoupageFile);

    if (dropZone) {
        dropZone.addEventListener('click', () => fileInput.click());
        dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('dragover'); });
        dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
            if (e.dataTransfer.files.length) {
                fileInput.files = e.dataTransfer.files;
                handleDecoupageFile();
            }
        });
    }

    function handleDecoupageFile() {
        if (fileInput.files.length > 0) {
            const file = fileInput.files[0];
            fileNameDisplay.textContent = `${file.name} (${(file.size / 1024 / 1024).toFixed(1)} Mo)`;
            decoupageOriginalBuffer = null;
            resultArea.classList.add('hidden');
            statusDisplay.textContent = "Prêt pour le traitement.";
            const parts = file.name.split('.'); parts.pop();
            decoupageOutputFilename = parts.join('.') + "_diclo";
        }
    }

    if (processBtn) {
        processBtn.addEventListener('click', async () => {
            if (!fileInput.files.length) {
                statusDisplay.textContent = "⚠️ Sélectionnez un fichier audio.";
                return;
            }
            const file = fileInput.files[0];
            const minSilenceMs = parseFloat(minSilenceInput.value);
            const threshDb = parseFloat(threshDbInput.value);
            const pauseMult = parseFloat(pauseMultInput.value);
            const format = exportFormatSelect.value;

            try {
                statusDisplay.textContent = "Chargement de l'audio…";
                processBtn.disabled = true;
                if (!decoupageAudioCtx) decoupageAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
                if (decoupageAudioCtx.state === 'suspended') await decoupageAudioCtx.resume();
                if (!decoupageOriginalBuffer) {
                    const arrayBuffer = await file.arrayBuffer();
                    decoupageOriginalBuffer = await decoupageAudioCtx.decodeAudioData(arrayBuffer);
                }
                statusDisplay.textContent = "Analyse des silences…";
                await new Promise(r => setTimeout(r, 60));
                const resultBuffer = await processAudioAlgorithm(decoupageOriginalBuffer, minSilenceMs, threshDb, pauseMult);
                if (!resultBuffer) {
                    statusDisplay.textContent = "Aucun segment détecté. Ajustez les seuils.";
                    processBtn.disabled = false;
                    return;
                }
                statusDisplay.textContent = `Encodage en .${format.toUpperCase()}…`;
                await new Promise(r => setTimeout(r, 60));
                if (format === 'wav') {
                    decoupageResultBlob = audioBufferToWav(resultBuffer);
                    decoupageOutputFilename = decoupageOutputFilename.replace(/\.(wav|mp3)$/i, '') + ".wav";
                } else {
                    decoupageResultBlob = audioBufferToMp3(resultBuffer);
                    decoupageOutputFilename = decoupageOutputFilename.replace(/\.(wav|mp3)$/i, '') + ".mp3";
                }
                statusDisplay.textContent = "✅ Traitement terminé.";
                resultArea.classList.remove('hidden');
                if (decoupageWs) decoupageWs.destroy();
                decoupageWs = WaveSurfer.create({
                    container: '#waveform',
                    waveColor: '#6b6965',
                    progressColor: '#5eadb6',
                    cursorColor: '#5eadb6',
                    barWidth: 2, barRadius: 2, barGap: 1,
                    height: 70, normalize: true,
                });
                decoupageWs.loadBlob(decoupageResultBlob);
                showToast("Fichier prêt !", APP_ICONS.success);
            } catch (err) {
                console.error(err);
                statusDisplay.textContent = "❌ Erreur: " + err.message;
            } finally {
                processBtn.disabled = false;
            }
        });
    }

    if (playBtn) playBtn.addEventListener('click', () => { if (decoupageWs) decoupageWs.playPause(); });
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            if (decoupageResultBlob) {
                const url = URL.createObjectURL(decoupageResultBlob);
                const a = document.createElement('a');
                a.style.display = 'none'; a.href = url; a.download = decoupageOutputFilename;
                document.body.appendChild(a); a.click();
                URL.revokeObjectURL(url); a.remove();
                showToast("Téléchargement lancé", APP_ICONS.save);
            }
        });
    }

    // Audio processing algorithm (unchanged)
    async function processAudioAlgorithm(buffer, minSilenceMs, threshDb, pauseMult) {
        const data = buffer.getChannelData(0);
        const sampleRate = buffer.sampleRate;
        const step = 10;
        let totalSum = 0;
        for (let i = 0; i < data.length; i += step) totalSum += data[i] * data[i];
        const overallRMS = Math.sqrt(totalSum / (data.length / step));
        const dbfs = overallRMS > 0 ? 20 * Math.log10(overallRMS) : -100;
        const thresholdDb = dbfs + threshDb;
        const windowSize = Math.floor(sampleRate * 0.01);
        const minSilenceSamples = Math.floor((minSilenceMs / 1000) * sampleRate);

        function getRMS(arr, start, end) {
            let sum = 0;
            for (let i = start; i < end; i++) sum += arr[i] * arr[i];
            return Math.sqrt(sum / (end - start));
        }

        const silences = [];
        let inSilence = false, silenceStart = 0;
        for (let i = 0; i < data.length - windowSize; i += windowSize) {
            const rms = getRMS(data, i, i + windowSize);
            const currentDb = rms > 0 ? 20 * Math.log10(rms) : -100;
            if (currentDb < thresholdDb) {
                if (!inSilence) { inSilence = true; silenceStart = i; }
            } else {
                if (inSilence) {
                    inSilence = false;
                    if (i - silenceStart >= minSilenceSamples) silences.push({ start: silenceStart, end: i });
                }
            }
        }
        if (inSilence && (data.length - silenceStart >= minSilenceSamples)) silences.push({ start: silenceStart, end: data.length });

        const segments = [];
        let lastEnd = 0;
        for (const s of silences) {
            if (s.start > lastEnd) segments.push({ start: lastEnd, end: s.start });
            lastEnd = s.end;
        }
        if (lastEnd < data.length) segments.push({ start: lastEnd, end: data.length });
        if (segments.length === 0) return null;

        let totalNewSamples = 0;
        for (const seg of segments) {
            totalNewSamples += (seg.end - seg.start) + Math.floor((seg.end - seg.start) * pauseMult);
        }

        const outCtx = new (window.AudioContext || window.webkitAudioContext)();
        const newBuffer = outCtx.createBuffer(buffer.numberOfChannels, totalNewSamples, sampleRate);
        for (let c = 0; c < buffer.numberOfChannels; c++) {
            const inChan = buffer.getChannelData(c);
            const outChan = newBuffer.getChannelData(c);
            let writePtr = 0;
            for (const seg of segments) {
                const segLength = seg.end - seg.start;
                outChan.set(inChan.subarray(seg.start, seg.end), writePtr);
                writePtr += segLength + Math.floor(segLength * pauseMult);
            }
        }
        return newBuffer;
    }

    function audioBufferToWav(buffer) {
        const numChannels = buffer.numberOfChannels;
        const sampleRate = buffer.sampleRate;
        const bitDepth = 16;
        const bytesPerSample = bitDepth / 8;
        const blockAlign = numChannels * bytesPerSample;
        const numSamples = buffer.length;
        const dataByteCount = numSamples * blockAlign;
        const totalByteCount = 44 + dataByteCount;
        const out = new Uint8Array(totalByteCount);
        const view = new DataView(out.buffer);
        function writeString(offset, str) { for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i)); }
        writeString(0, 'RIFF'); view.setUint32(4, totalByteCount - 8, true); writeString(8, 'WAVE');
        writeString(12, 'fmt '); view.setUint32(16, 16, true); view.setUint16(20, 1, true);
        view.setUint16(22, numChannels, true); view.setUint32(24, sampleRate, true);
        view.setUint32(28, sampleRate * blockAlign, true); view.setUint16(32, blockAlign, true);
        view.setUint16(34, bitDepth, true); writeString(36, 'data'); view.setUint32(40, dataByteCount, true);
        let offset = 44;
        const channels = [];
        for (let i = 0; i < numChannels; i++) channels.push(buffer.getChannelData(i));
        for (let i = 0; i < numSamples; i++) {
            for (let c = 0; c < numChannels; c++) {
                let sample = Math.max(-1, Math.min(1, channels[c][i]));
                sample = (0.5 + sample < 0 ? sample * 32768 : sample * 32767) | 0;
                view.setInt16(offset, sample, true); offset += 2;
            }
        }
        return new Blob([out.buffer], { type: 'audio/wav' });
    }

    function audioBufferToMp3(buffer) {
        if (typeof lamejs === 'undefined') return audioBufferToWav(buffer);
        const channels = buffer.numberOfChannels;
        const sampleRate = buffer.sampleRate;
        const mp3encoder = new lamejs.Mp3Encoder(channels, sampleRate, 128);
        const mp3Data = [];
        function floatToInt16(floatArr) {
            const int16 = new Int16Array(floatArr.length);
            for (let i = 0; i < floatArr.length; i++) {
                let s = Math.max(-1, Math.min(1, floatArr[i]));
                int16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
            }
            return int16;
        }
        const sampleBlockSize = 1152;
        if (channels === 1) {
            const samples = floatToInt16(buffer.getChannelData(0));
            for (let i = 0; i < samples.length; i += sampleBlockSize) {
                const mp3buf = mp3encoder.encodeBuffer(samples.subarray(i, i + sampleBlockSize));
                if (mp3buf.length > 0) mp3Data.push(mp3buf);
            }
        } else {
            const left = floatToInt16(buffer.getChannelData(0));
            const right = floatToInt16(buffer.getChannelData(1));
            for (let i = 0; i < left.length; i += sampleBlockSize) {
                const mp3buf = mp3encoder.encodeBuffer(left.subarray(i, i + sampleBlockSize), right.subarray(i, i + sampleBlockSize));
                if (mp3buf.length > 0) mp3Data.push(mp3buf);
            }
        }
        const endBuf = mp3encoder.flush();
        if (endBuf.length > 0) mp3Data.push(endBuf);
        return new Blob(mp3Data, { type: 'audio/mp3' });
    }

    // ========================================================
    // SHADOWING — DOM REFERENCES
    // ========================================================
    const sourceTabs = document.querySelectorAll('.source-tab');
    const sourceLibrary = document.getElementById('source-library');
    const sourceCustom = document.getElementById('source-custom');
    const libraryEyebrow = document.getElementById('library-eyebrow');
    const libraryDescription = document.getElementById('library-description');
    const libraryPickerLabel = document.getElementById('library-picker-label');
    const librarySearch = document.getElementById('library-search');
    const clearSearchBtn = document.getElementById('clear-search');
    const searchCountBadge = document.getElementById('search-count');
    const btnRandomLesson = document.getElementById('btn-random-lesson');
    const librarySelect = document.getElementById('library-select');
    const libraryPickerTrigger = document.getElementById('library-picker-trigger');
    const libraryPickerTitle = document.getElementById('library-picker-title');
    const libraryPicker = document.getElementById('library-picker');
    const libraryPickerList = document.getElementById('library-picker-list');
    const libraryStartBtn = document.getElementById('library-start-btn');
    const libraryRestartBtn = document.getElementById('library-restart-btn');
    const previewProgressWrap = document.getElementById('preview-lesson-progress');
    const previewProgressLabel = document.getElementById('preview-progress-label');
    const previewProgressPct = document.getElementById('preview-progress-pct');
    const previewProgressFill = document.getElementById('preview-progress-fill');
    const resumeBanner = document.getElementById('resume-banner');
    const resumeBannerTitle = document.getElementById('resume-banner-title');
    const resumeBannerMeta = document.getElementById('resume-banner-meta');
    const resumeBannerBtn = document.getElementById('resume-banner-btn');
    const previewNum = document.getElementById('preview-lesson-num');
    const previewTitle = document.getElementById('preview-lesson-title');
    const previewSpeaker = document.getElementById('preview-lesson-speaker');
    const previewDuration = document.getElementById('preview-lesson-duration');
    const previewWords = document.getElementById('preview-lesson-words');
    const previewAccent = document.getElementById('preview-lesson-accent');
    const previewAccentSep = document.getElementById('preview-lesson-accent-sep');
    const previewSource = document.getElementById('preview-lesson-source');

    // Views
    const viewLibrary = document.getElementById('view-library');
    const viewPlayer = document.getElementById('view-player');

    // Player header
    const activeLessonNum = document.getElementById('active-lesson-num');
    const activeLessonTitle = document.getElementById('active-lesson-title');
    const prevLessonBtn = document.getElementById('prev-lesson-btn');
    const nextLessonBtn = document.getElementById('next-lesson-btn');
    const changeLessonBtn = document.getElementById('change-lesson-btn');
    const filterStarredBtn = document.getElementById('filter-starred-btn');
    const filterStarredCount = document.getElementById('filter-starred-count');
    const toolbarStarBtn = document.getElementById('toolbar-star-btn');
    const toolbarFilterBtn = document.getElementById('toolbar-filter-starred-btn');
    const toolbarStarredCount = document.getElementById('toolbar-starred-count');
    const lessonSwitcherTrigger = document.getElementById('lesson-switcher-trigger');
    const lessonSwitcher = document.getElementById('lesson-switcher');
    const lessonSwitcherLabel = document.getElementById('lesson-switcher-label');
    const lessonSwitcherCollections = document.getElementById('lesson-switcher-collections');
    const lessonSwitcherSearch = document.getElementById('lesson-switcher-search');
    const lessonSwitcherList = document.getElementById('lesson-switcher-list');
    const lessonSwitcherFeedback = document.getElementById('lesson-switcher-feedback');
    let lessonLoadGeneration = 0;

    // Timeline
    const timelineContainer = document.getElementById('timeline-container');
    const timelineTrack = document.getElementById('timeline-track');
    const timelineProgress = document.getElementById('timeline-progress');
    const timelineThumb = document.getElementById('timeline-thumb');
    const timeCurrentDisplay = document.getElementById('time-current');
    const timeTotalDisplay = document.getElementById('time-total');
    const segmentCurrentDisplay = document.getElementById('segment-current');
    const segmentTotalDisplay = document.getElementById('segment-total');

    // Desktop transport
    const shadPlayBtn = document.getElementById('shadowing-play');
    const playBtnLabel = document.getElementById('play-btn-label');
    const playIcon = document.getElementById('play-icon');
    const pauseIcon = document.getElementById('pause-icon');
    const prevSegBtn = document.getElementById('prev-seg-btn');
    const nextSegBtn = document.getElementById('next-seg-btn');
    const replaySegBtn = document.getElementById('replay-seg-btn');
    const starCurrentBtn = document.getElementById('star-current-btn');

    // Mobile controls
    const mobilePlayBtn = document.getElementById('mobile-play-btn');
    const mobilePlayIcon = document.getElementById('mobile-play-icon');
    const mobilePauseIcon = document.getElementById('mobile-pause-icon');
    const mobilePrevSeg = document.getElementById('mobile-prev-seg');
    const mobileNextSeg = document.getElementById('mobile-next-seg');
    const mobileReplaySeg = document.getElementById('mobile-replay-seg');
    const mobileStarBtn = document.getElementById('mobile-star-btn');
    const mobileMicBtn = document.getElementById('mobile-mic-btn');

    // Desktop controls
    const shadSpeedInput = document.getElementById('shadowing-speed');
    const shadSpeedVal = document.getElementById('shadowing-speed-val');
    const speedPills = document.querySelectorAll('#desktop-controls .speed-pill');
    const shadPauseMultInput = document.getElementById('shadowing-pause-mult');
    const shadPauseVal = document.getElementById('shadowing-pause-val');
    const shadPrepTimeInput = document.getElementById('shadowing-prep-time');
    const shadPrepVal = document.getElementById('shadowing-prep-val');
    const shadSegBtns = document.querySelectorAll('#desktop-controls .seg-btn');

    // Toggles (desktop)
    const autoPauseToggle = document.getElementById('auto-pause-toggle');
    const autoNextToggle = document.getElementById('auto-next-toggle');
    const hideTextToggle = document.getElementById('hide-text-toggle');
    const highlightWordToggle = document.getElementById('highlight-word-toggle');
    const highlightSpeakingToggle = document.getElementById('highlight-speaking-toggle');
    const beepToggle = document.getElementById('beep-toggle');
    const micRecordToggle = document.getElementById('mic-record-toggle');
    const loopPills = document.querySelectorAll('#desktop-controls .loop-pill');

    // Drawer controls (mirror)
    const drawerSpeed = document.getElementById('drawer-speed');
    const drawerSpeedVal = document.getElementById('drawer-speed-val');
    const drawerSpeedPills = document.querySelectorAll('#drawer-speed-pills .speed-pill');
    const drawerPauseMult = document.getElementById('drawer-pause-mult');
    const drawerPauseVal = document.getElementById('drawer-pause-val');
    const drawerPrepTime = document.getElementById('drawer-prep-time');
    const drawerPrepVal = document.getElementById('drawer-prep-val');
    const drawerGranularity = document.querySelectorAll('#drawer-granularity .seg-btn');
    const granularityCycleBtn = document.getElementById('granularity-cycle-btn');
    const dcMicBtn = document.getElementById('dc-mic-btn');
    const speedCycleBtn = document.getElementById('speed-cycle-btn');
    const toolbarSpeedBtn = document.getElementById('toolbar-speed-btn');
    const drawerCopyTextBtn = document.getElementById('drawer-copy-text');
    const SPEED_CYCLE = [0.75, 1.0, 1.25, 1.5];
    const GRANULARITY_CYCLE = ['sentence', 'comma', 'word'];
    const GRANULARITY_LABELS = { sentence: 'Phrases', comma: 'Virgules', word: 'Mots' };
    const drawerLoopPills = document.querySelectorAll('#drawer-loop-pills .loop-pill');
    const drawerAutoPause = document.getElementById('drawer-auto-pause');
    const drawerAutoNext = document.getElementById('drawer-auto-next');
    const drawerHideText = document.getElementById('drawer-hide-text');
    const drawerHighlightWord = document.getElementById('drawer-highlight-word');
    const drawerHighlightSpeaking = document.getElementById('drawer-highlight-speaking');
    const drawerBeep = document.getElementById('drawer-beep');
    const drawerMic = document.getElementById('drawer-mic');

    // Status & Feedback
    const shadStatus = document.getElementById('shadowing-status');
    const statusIcon = document.getElementById('status-icon');
    const shadStatusText = document.getElementById('shadowing-status-text');
    const countdownTimer = document.getElementById('countdown-timer');
    const btnFinishRecording = document.getElementById('btn-finish-recording');
    const comparisonCard = document.getElementById('comparison-card');
    const compSegmentLabel = document.getElementById('comp-segment-label');
    const compCloseBtn = document.getElementById('comp-close-btn');
    const compPlayOriginalBtn = document.getElementById('comp-play-original');
    const compPlayUserBtn = document.getElementById('comp-play-user');
    const compRetrySegBtn = document.getElementById('comp-retry-seg');
    const compNextSegBtn = document.getElementById('comp-next-seg');
    const compWaveNativeCanvas = document.getElementById('comp-wave-native');
    const compWaveUserCanvas = document.getElementById('comp-wave-user');
    const compWaveRowNative = document.getElementById('comp-wave-row-native');
    const compWaveRowUser = document.getElementById('comp-wave-row-user');
    const compNativeDur = document.getElementById('comp-native-dur');
    const compUserDur = document.getElementById('comp-user-dur');
    const shadProgress = document.getElementById('shadowing-progress');

    // Text Display & Dico
    const textAreaCard = document.getElementById('text-area-card');
    const shadTextDisplay = document.getElementById('shadowing-text');
    const btnFontDecrease = document.getElementById('btn-font-decrease');
    const btnFontIncrease = document.getElementById('btn-font-increase');
    const btnToggleDico = document.getElementById('btn-toggle-dico');
    const btnToggleFocus = document.getElementById('btn-toggle-focus');
    const btnCopyText = document.getElementById('btn-copy-text');
    const dicoPopover = document.getElementById('dico-popover');
    const dicoSheetHandle = document.getElementById('dico-sheet-handle');
    const dicoPopoverHead = document.getElementById('dico-popover-head');
    const dicoWordEl = document.getElementById('dico-word');
    const dicoIpaEl = document.getElementById('dico-ipa');
    const dicoBodyEl = document.getElementById('dico-body');
    const dicoReplayBtn = document.getElementById('dico-replay-btn');
    const dicoCloseBtn = document.getElementById('dico-close-btn');

    // Data export / import
    const dataSummaryEl = document.getElementById('data-summary');
    const btnExportData = document.getElementById('btn-export-data');
    const btnImportData = document.getElementById('btn-import-data');
    const importDataInput = document.getElementById('import-data-input');

    // Audio elements
    const shadAudio = document.getElementById('shadowing-audio-player');
    const userAudio = document.getElementById('user-audio-player');

    // Upload
    const shadAudioInput = document.getElementById('shadowing-audio');
    const shadJsonInput = document.getElementById('shadowing-json');
    const shadLoadBtn = document.getElementById('shadowing-load');

    function bindCustomFilePicker(inputEl, pickerId, nameId) {
        if (!inputEl) return;
        const pickerEl = document.getElementById(pickerId);
        const nameEl = document.getElementById(nameId);
        const ctaEl = pickerEl?.querySelector('.file-picker-cta');
        const sync = () => {
            const file = inputEl.files?.[0];
            if (nameEl) nameEl.textContent = file ? file.name : 'Aucun fichier sélectionné';
            if (ctaEl) ctaEl.textContent = file ? 'Changer' : 'Choisir';
            pickerEl?.classList.toggle('has-file', Boolean(file));
        };
        inputEl.addEventListener('change', sync);
        if (pickerEl) {
            pickerEl.addEventListener('dragover', (e) => { e.preventDefault(); pickerEl.classList.add('dragover'); });
            pickerEl.addEventListener('dragleave', () => pickerEl.classList.remove('dragover'));
            pickerEl.addEventListener('drop', (e) => {
                e.preventDefault();
                pickerEl.classList.remove('dragover');
                const file = e.dataTransfer?.files?.[0];
                if (file) {
                    const dt = new DataTransfer();
                    dt.items.add(file);
                    inputEl.files = dt.files;
                    sync();
                }
            });
        }
    }
    bindCustomFilePicker(shadAudioInput, 'picker-shadowing-audio', 'shadowing-audio-name');
    bindCustomFilePicker(shadJsonInput, 'picker-shadowing-json', 'shadowing-json-name');

    // The old invisible container ref for backward compat with keyboard shortcuts check
    const shadControlsBar = document.getElementById('shadowing-controls-bar');

    // ========================================================
    // SHADOWING STATE
    // ========================================================
    let catalogCollections = [];
    let activeCollectionId = 'cc-inp';
    let playingCollectionId = 'cc-inp';
    let switcherCollectionId = 'cc-inp';
    const selectedIndexByCollection = {};
    let libraryLessons = [];
    let playingLessons = [];
    let currentLesson = null;
    let currentLessonIndex = -1;
    let currentLessonId = null;
    let localCcInpAvailable = null;
    let shadWords = [];
    let shadSegments = [];
    let shadCurrentSegmentIndex = -1;
    let shadIsPlaying = false;
    let shadAnimFrame = null;
    let timeUpdateInterval = null;
    let loopMode = userSettings.loopMode;
    let segmentLoopCounter = 0;
    let filterOnlyStarred = false;
    let lastRecordedSegmentIndex = -1;
    let lastActiveWordIdx = -1;
    let lastHighlightPosition = -1;
    let playbackGeneration = 0;

    // Mic
    let mediaRecorder = null;
    let audioStream = null;
    let lastUserAudioBlobUrl = null;
    let lastOriginalSegmentSlice = null;
    let isRecordingIntended = false;
    let activeRecordingFinishFn = null;
    let microphoneRequest = null;
    let microphoneEpoch = 0;
    let recordingGeneration = 0;
    let comparisonPlaybackToken = 0;
    let activeCompNativeSource = null;
    let compNativePlayheadRaf = null;
    let compNativePlaying = false;
    const micFeedback = document.getElementById('mic-feedback');
    const compAudioStatus = document.getElementById('comp-audio-status');

    // Beep
    let beepCtx = null;
    function initBeepContext() {
        if (!(beepToggle && beepToggle.checked) && !(drawerBeep && drawerBeep.checked)) return;
        try {
            if (!beepCtx) beepCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (beepCtx.state === 'suspended') beepCtx.resume();
        } catch (e) {}
    }
    function playBeep() {
        const beepOn = (beepToggle && beepToggle.checked) || (drawerBeep && drawerBeep.checked);
        if (!beepOn) return;
        try {
            if (!beepCtx) initBeepContext();
            if (beepCtx.state === 'suspended') beepCtx.resume();
            const osc = beepCtx.createOscillator();
            const gain = beepCtx.createGain();
            osc.connect(gain); gain.connect(beepCtx.destination);
            osc.frequency.value = 880; osc.type = 'sine';
            gain.gain.setValueAtTime(0.15, beepCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, beepCtx.currentTime + 0.14);
            osc.start(beepCtx.currentTime); osc.stop(beepCtx.currentTime + 0.14);
        } catch (e) {}
    }

    // ========================================================
    // MIC RECORDING
    // ========================================================
    function isMicEnabled() {
        return (micRecordToggle && micRecordToggle.checked) || (drawerMic && drawerMic.checked);
    }

    function setMicFeedback(message, state = 'ready') {
        if (!micFeedback) return;
        micFeedback.textContent = message;
        micFeedback.dataset.state = state;
        micFeedback.classList.toggle('hidden', !message);
    }
    function microphoneErrorMessage(error) {
        if (/invalid security origin|permissions policy|disallowed by permissions/i.test(error.message || '')) {
            return 'Micro bloqué par cet aperçu. Cette fonction nécessite la version hébergée de Diclo en HTTPS.';
        }
        if (error.name === 'NotAllowedError') {
            return 'Micro non autorisé. Autorisez le microphone pour Diclo dans votre navigateur, puis réessayez.';
        }
        if (error.name === 'NotFoundError') return 'Aucun microphone détecté. Branchez un micro puis réessayez.';
        return error.message || 'Micro indisponible. Vérifiez votre entrée audio.';
    }

    function releaseMicrophone() {
        microphoneEpoch++;
        stopRecording({ discard: true });
        if (audioStream) audioStream.getTracks().forEach(track => track.stop());
        audioStream = null;
        microphoneRequest = null;
    }

    async function ensureMicrophone() {
        if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
            throw new Error('Le micro nécessite HTTPS et un navigateur compatible avec l’enregistrement.');
        }
        if (audioStream?.getAudioTracks().some(track => track.readyState === 'live')) return audioStream;
        if (microphoneRequest) return microphoneRequest;
        const epoch = microphoneEpoch;
        microphoneRequest = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } })
            .then(stream => {
                if (epoch !== microphoneEpoch || !isMicEnabled()) {
                    stream.getTracks().forEach(track => track.stop());
                    return null;
                }
                audioStream = stream;
                return stream;
            }).finally(() => {
                if (epoch === microphoneEpoch) microphoneRequest = null;
            });
        return microphoneRequest;
    }

    function stopCompNativePlayback({ redraw = true } = {}) {
        comparisonPlaybackToken++;
        if (compNativePlayheadRaf) {
            cancelAnimationFrame(compNativePlayheadRaf);
            compNativePlayheadRaf = null;
        }
        if (activeCompNativeSource) {
            stopBufferSource(activeCompNativeSource);
            activeCompNativeSource = null;
        }
        if (compNativePlaying && shadAudio && !shadIsPlaying) {
            shadAudio.pause();
        }
        compNativePlaying = false;
        compNativeProgress = -1;
        compWaveRowNative?.classList.remove('is-playing');
        if (compPlayOriginalBtn) {
            compPlayOriginalBtn.textContent = 'Modèle natif';
            compPlayOriginalBtn.setAttribute('aria-pressed', 'false');
        }
        if (redraw) {
            drawWaveformCanvas(compWaveNativeCanvas, compNativePeaks, '--accent', -1);
        }
    }

    function stopComparisonPlayback({ resetStatus = true, redraw = true } = {}) {
        stopCompNativePlayback({ redraw });
        stopCompUserPlayhead();
        if (userAudio && !userAudio.paused) {
            userAudio.pause();
        }
        compUserProgress = -1;
        compWaveRowUser?.classList.remove('is-playing');
        if (compPlayUserBtn) {
            compPlayUserBtn.textContent = 'Écouter ma voix';
            compPlayUserBtn.setAttribute('aria-pressed', 'false');
        }
        if (redraw) {
            drawWaveformCanvas(compWaveUserCanvas, compUserPeaks, '--illo-signal', -1);
        }
        if (resetStatus && compAudioStatus) {
            compAudioStatus.textContent = 'Prêt à réécouter';
        }
    }

    function resetComparison() {
        stopRecording({ discard: true });
        stopComparisonPlayback({ resetStatus: false, redraw: false });
        if (userAudio) { userAudio.pause(); userAudio.removeAttribute('src'); userAudio.load(); }
        if (lastUserAudioBlobUrl) URL.revokeObjectURL(lastUserAudioBlobUrl);
        lastUserAudioBlobUrl = null;
        lastOriginalSegmentSlice = null;
        lastRecordedSegmentIndex = -1;
        compNativePeaks = null;
        compUserPeaks = null;
        compNativeDuration = 0;
        compUserDuration = 0;
        compNativeProgress = -1;
        compUserProgress = -1;
        if (compNativeDur) compNativeDur.textContent = '--s';
        if (compUserDur) compUserDur.textContent = '--s';
        if (compAudioStatus) compAudioStatus.textContent = 'Prêt à réécouter';
        comparisonCard?.classList.add('hidden');
    }

    // ========================================================
    // VISUAL VOICE COMPARISON WAVEFORMS
    // ========================================================
    let compNativePeaks = null;
    let compUserPeaks = null;
    let compNativeDuration = 0;
    let compUserDuration = 0;
    let compNativeProgress = -1;
    let compUserProgress = -1;
    let compUserPlayheadRaf = null;

    function extractPeaksFromAudioBuffer(buffer, startSec = 0, endSec = null, barCount = 88) {
        if (!buffer || !buffer.length) return null;
        const sr = buffer.sampleRate;
        const s0 = Math.max(0, Math.min(buffer.length - 1, Math.floor(startSec * sr)));
        const s1 = Math.max(s0 + 1, Math.min(buffer.length, Math.floor((endSec ?? buffer.duration) * sr)));
        const data = buffer.getChannelData(0);
        const span = s1 - s0;
        const step = Math.max(1, span / barCount);
        const raw = new Float32Array(barCount);
        let maxRms = 0;
        for (let b = 0; b < barCount; b++) {
            const a = s0 + Math.floor(b * step);
            const z = Math.min(s1, s0 + Math.max(a - s0 + 1, Math.floor((b + 1) * step)));
            let sumSq = 0;
            let count = 0;
            const stride = Math.max(1, Math.floor((z - a) / 64));
            for (let i = a; i < z; i += stride) {
                const v = data[i];
                sumSq += v * v;
                count++;
            }
            const rms = count > 0 ? Math.sqrt(sumSq / count) : 0;
            raw[b] = rms;
            if (rms > maxRms) maxRms = rms;
        }
        const peaks = new Array(barCount);
        const norm = maxRms > 0.002 ? maxRms : 1;
        for (let b = 0; b < barCount; b++) {
            peaks[b] = maxRms > 0.002 ? Math.max(0.08, Math.min(1, Math.pow(raw[b] / norm, 0.72))) : 0.08;
        }
        return peaks;
    }

    function drawWaveformCanvas(canvas, peaks, colorToken, progressRatio = -1) {
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const cssW = Math.max(160, Math.round(rect.width || canvas.width || 300));
        const cssH = Math.max(24, Math.round(rect.height || canvas.height || 34));
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        if (canvas.width !== Math.round(cssW * dpr) || canvas.height !== Math.round(cssH * dpr)) {
            canvas.width = Math.round(cssW * dpr);
            canvas.height = Math.round(cssH * dpr);
        }
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.clearRect(0, 0, cssW, cssH);

        const styles = getComputedStyle(document.documentElement);
        const color = (styles.getPropertyValue(colorToken) || '').trim() || '#3456d1';
        const datumColor = (styles.getPropertyValue('--border') || '').trim() || 'rgba(128,128,128,0.25)';

        const midY = cssH / 2;
        ctx.strokeStyle = datumColor;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, midY);
        ctx.lineTo(cssW, midY);
        ctx.stroke();

        if (!peaks || !peaks.length) {
            ctx.restore();
            return;
        }

        const n = peaks.length;
        const slot = cssW / n;
        const barW = Math.max(1.5, Math.min(3.2, slot * 0.62));
        const maxHalfH = (cssH - 6) / 2;
        const playing = progressRatio >= 0 && progressRatio <= 1;

        for (let i = 0; i < n; i++) {
            const x = i * slot + (slot - barW) / 2;
            const halfH = Math.max(1.5, peaks[i] * maxHalfH);
            const barCenter = (i + 0.5) / n;
            ctx.fillStyle = color;
            ctx.globalAlpha = playing ? (barCenter <= progressRatio ? 0.96 : 0.3) : 0.84;
            const y = midY - halfH;
            const h = halfH * 2;
            const r = Math.min(barW / 2, h / 2);
            ctx.beginPath();
            if (typeof ctx.roundRect === 'function') {
                ctx.roundRect(x, y, barW, h, r);
            } else {
                ctx.rect(x, y, barW, h);
            }
            ctx.fill();
        }

        if (playing) {
            const px = Math.max(1, Math.min(cssW - 1, progressRatio * cssW));
            ctx.globalAlpha = 1;
            ctx.fillStyle = color;
            ctx.fillRect(px - 1, 2, 2, cssH - 4);
        }
        ctx.restore();
    }

    function redrawComparisonWaveforms() {
        if (!comparisonCard || comparisonCard.classList.contains('hidden')) return;
        drawWaveformCanvas(compWaveNativeCanvas, compNativePeaks, '--accent', compNativeProgress);
        drawWaveformCanvas(compWaveUserCanvas, compUserPeaks, '--illo-signal', compUserProgress);
    }

    function stopCompUserPlayhead() {
        if (compUserPlayheadRaf) {
            cancelAnimationFrame(compUserPlayheadRaf);
            compUserPlayheadRaf = null;
        }
    }

    async function prepareComparisonWaveforms(originalSlice, userBlob, generation) {
        const nativeDur = originalSlice ? Math.max(0, originalSlice.end - originalSlice.start) : 0;
        compNativeDuration = nativeDur;
        if (compNativeDur) compNativeDur.textContent = nativeDur > 0 ? `${nativeDur.toFixed(1)}s` : '--s';
        compNativeProgress = -1;
        compUserProgress = -1;

        // Decode user recording blob and native buffer in parallel
        const decodeUser = (async () => {
            if (!userBlob) return null;
            try {
                const ctx = getPlaybackAudioCtx();
                if (!ctx) return null;
                const arr = await userBlob.arrayBuffer();
                return await ctx.decodeAudioData(arr.slice(0));
            } catch (e) { return null; }
        })();

        const [nativeBuf, userBuf] = await Promise.all([
            getReadyAudioBuffer(),
            decodeUser
        ]);

        if (generation !== recordingGeneration) return;

        compNativePeaks = (nativeBuf && originalSlice)
            ? extractPeaksFromAudioBuffer(nativeBuf, originalSlice.start, originalSlice.end, 88)
            : null;

        if (userBuf) {
            compUserDuration = userBuf.duration;
            compUserPeaks = extractPeaksFromAudioBuffer(userBuf, 0, userBuf.duration, 88);
            if (compUserDur) compUserDur.textContent = `${userBuf.duration.toFixed(1)}s`;
        } else {
            compUserPeaks = null;
            if (compUserDur) compUserDur.textContent = '--s';
        }

        requestAnimationFrame(redrawComparisonWaveforms);
    }

    // Redraw comparison waveforms cleanly on theme toggle or resize
    new MutationObserver(() => {
        if (comparisonCard && !comparisonCard.classList.contains('hidden')) {
            requestAnimationFrame(redrawComparisonWaveforms);
        }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('resize', () => {
        if (comparisonCard && !comparisonCard.classList.contains('hidden')) redrawComparisonWaveforms();
        if (dicoPopover && !dicoPopover.classList.contains('hidden') && activeDicoAnchor) positionDicoPopover(activeDicoAnchor);
    });

    async function startRecording(segmentIndex, playback = playbackGeneration) {
        if (!isMicEnabled()) return;
        const seg = shadSegments[segmentIndex];
        if (!seg) return;
        isRecordingIntended = true;
        try {
            const stream = await ensureMicrophone();
            if (!stream || !isRecordingIntended || !shadIsPlaying || playback !== playbackGeneration) return;
            const generation = recordingGeneration;
            const originalSlice = userSettings.granularity === 'word'
                ? getSegmentWordBounds(seg)
                : { start: seg.start, end: seg.end };
            const chunks = [];
            const mimeType = (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported('audio/webm;codecs=opus'))
                ? 'audio/webm;codecs=opus'
                : ((typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported('audio/webm')) ? 'audio/webm'
                : ((typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported('audio/mp4')) ? 'audio/mp4' : ''));
            const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
            mediaRecorder = recorder;
            recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
            recorder.onstop = () => {
                if (generation !== recordingGeneration || !isMicEnabled()) return;
                const blob = new Blob(chunks, { type: recorder.mimeType || mimeType || 'audio/webm' });
                if (!blob.size) {
                    showToast('Enregistrement trop court — réessayez', APP_ICONS.warning);
                    return;
                }
                if (lastUserAudioBlobUrl) URL.revokeObjectURL(lastUserAudioBlobUrl);
                lastUserAudioBlobUrl = URL.createObjectURL(blob);
                if (userAudio) { userAudio.src = lastUserAudioBlobUrl; userAudio.load(); }
                lastOriginalSegmentSlice = originalSlice;
                if (comparisonCard && compSegmentLabel) {
                    lastRecordedSegmentIndex = segmentIndex;
                    compSegmentLabel.textContent = `Segment ${segmentIndex + 1}`;
                    if (compNextSegBtn) {
                        compNextSegBtn.disabled = getNextSegmentIndex(segmentIndex) >= shadSegments.length;
                    }
                    comparisonCard.classList.remove('hidden');
                    if (toastContainer) toastContainer.replaceChildren();
                    if (compAudioStatus) compAudioStatus.textContent = 'Prêt à réécouter';
                    setMicFeedback('');
                    if (!shadIsPlaying && shadStatusText) {
                        shadStatusText.textContent = 'Enregistrement prêt — comparez votre voix';
                    }
                    prepareComparisonWaveforms(originalSlice, blob, generation);
                }
            };
            recorder.start();
            setMicFeedback('');
        } catch (err) {
            console.warn("Micro:", err);
            syncMicToggle(false);
            userSettings.micRecord = false;
            saveSettings(userSettings);
            releaseMicrophone();
            setMicFeedback(microphoneErrorMessage(err), 'error');
        }
    }

    function stopRecording({ discard = false } = {}) {
        if (discard) recordingGeneration++;
        isRecordingIntended = false;
        activeRecordingFinishFn = null;
        if (btnFinishRecording) btnFinishRecording.classList.add('hidden');
        if (mediaRecorder && mediaRecorder.state === 'recording') {
            try { mediaRecorder.stop(); } catch (e) {}
        }
    }

    if (btnFinishRecording) {
        btnFinishRecording.addEventListener('click', () => {
            if (typeof activeRecordingFinishFn === 'function') activeRecordingFinishFn();
        });
    }

    if (compPlayOriginalBtn) {
        compPlayOriginalBtn.addEventListener('click', async () => {
            if (compNativePlaying) {
                stopComparisonPlayback({ resetStatus: true });
                return;
            }
            if (!lastOriginalSegmentSlice || !shadAudio) return;
            if (shadIsPlaying) stopShadowing();
            stopComparisonPlayback({ resetStatus: false, redraw: true });
            const token = ++comparisonPlaybackToken;
            const slice = { ...lastOriginalSegmentSlice };
            const speed = parseFloat(userSettings.speed) || 1.0;

            const markNativeStopped = () => {
                if (token !== comparisonPlaybackToken) return;
                compNativePlaying = false;
                activeCompNativeSource = null;
                if (compNativePlayheadRaf) {
                    cancelAnimationFrame(compNativePlayheadRaf);
                    compNativePlayheadRaf = null;
                }
                compNativeProgress = -1;
                compWaveRowNative?.classList.remove('is-playing');
                compPlayOriginalBtn.textContent = 'Modèle natif';
                compPlayOriginalBtn.setAttribute('aria-pressed', 'false');
                drawWaveformCanvas(compWaveNativeCanvas, compNativePeaks, '--accent', -1);
                if (compAudioStatus) compAudioStatus.textContent = 'Prêt à réécouter';
            };

            compNativePlaying = true;
            compWaveRowNative?.classList.add('is-playing');
            compPlayOriginalBtn.textContent = 'Pause modèle';
            compPlayOriginalBtn.setAttribute('aria-pressed', 'true');
            if (compAudioStatus) compAudioStatus.textContent = 'Écoute du modèle';

            // Primary: Web Audio API for sample-accurate slice playback (no bleed in Mots mode)
            const buffer = await getReadyAudioBuffer();
            if (token !== comparisonPlaybackToken) return;
            if (buffer) {
                const handle = await playBufferSlice(buffer, slice.start, slice.end, speed, () => {
                    markNativeStopped();
                });
                if (token !== comparisonPlaybackToken) {
                    if (handle) stopBufferSource(handle.source);
                    return;
                }
                if (handle) {
                    activeCompNativeSource = handle.source;
                    const ctx = getPlaybackAudioCtx();
                    const wallDuration = Math.max(0.03, handle.bufDuration / handle.rate);
                    const tickWebAudio = () => {
                        if (token !== comparisonPlaybackToken || !compNativePlaying) return;
                        const elapsed = ctx ? Math.max(0, ctx.currentTime - handle.startedAt) : 0;
                        compNativeProgress = Math.max(0, Math.min(1, elapsed / wallDuration));
                        drawWaveformCanvas(compWaveNativeCanvas, compNativePeaks, '--accent', compNativeProgress);
                        if (compNativeProgress < 1) {
                            compNativePlayheadRaf = requestAnimationFrame(tickWebAudio);
                        }
                    };
                    compNativePlayheadRaf = requestAnimationFrame(tickWebAudio);
                    return;
                }
            }

            // Fallback: HTMLAudioElement
            const sliceSpan = Math.max(0.05, slice.end - slice.start);
            shadAudio.playbackRate = speed;
            shadAudio.currentTime = slice.start;
            try { await shadAudio.play(); } catch (err) {
                markNativeStopped();
                if (compAudioStatus) compAudioStatus.textContent = 'Lecture impossible. Réessayez.';
                return;
            }
            const stopAt = () => {
                if (token !== comparisonPlaybackToken || !compNativePlaying) return;
                const ratio = Math.max(0, Math.min(1, (shadAudio.currentTime - slice.start) / sliceSpan));
                compNativeProgress = ratio;
                drawWaveformCanvas(compWaveNativeCanvas, compNativePeaks, '--accent', compNativeProgress);
                if (shadAudio.currentTime >= slice.end || shadAudio.paused) {
                    shadAudio.pause();
                    markNativeStopped();
                } else {
                    compNativePlayheadRaf = requestAnimationFrame(stopAt);
                }
            };
            compNativePlayheadRaf = requestAnimationFrame(stopAt);
        });
    }
    if (compWaveRowNative) compWaveRowNative.addEventListener('click', () => compPlayOriginalBtn?.click());
    if (compWaveRowUser) compWaveRowUser.addEventListener('click', () => compPlayUserBtn?.click());
    if (compPlayUserBtn) {
        compPlayUserBtn.addEventListener('click', async () => {
            if (!userAudio || !lastUserAudioBlobUrl) return;
            if (!userAudio.paused) { userAudio.pause(); return; }
            if (shadIsPlaying) stopShadowing();
            stopCompNativePlayback({ redraw: true });
            userAudio.currentTime = 0;
            try { await userAudio.play(); } catch (err) {
                if (compAudioStatus) compAudioStatus.textContent = 'Lecture impossible. Réessayez.';
            }
        });
    }
    function updateUserPlayback() {
        const playing = userAudio && !userAudio.paused && !userAudio.ended;
        if (compPlayUserBtn) {
            compPlayUserBtn.textContent = playing ? 'Pause ma voix' : 'Écouter ma voix';
            compPlayUserBtn.setAttribute('aria-pressed', String(playing));
        }
        if (compAudioStatus && !compNativePlaying) {
            compAudioStatus.textContent = playing ? 'Écoute de votre voix' : 'Prêt à réécouter';
        }
        compWaveRowUser?.classList.toggle('is-playing', Boolean(playing));
        stopCompUserPlayhead();
        if (playing) {
            const tick = () => {
                if (!userAudio || userAudio.paused || userAudio.ended) {
                    compUserProgress = -1;
                    drawWaveformCanvas(compWaveUserCanvas, compUserPeaks, '--illo-signal', -1);
                    return;
                }
                const dur = (Number.isFinite(userAudio.duration) && userAudio.duration > 0) ? userAudio.duration : compUserDuration;
                compUserProgress = dur > 0 ? Math.max(0, Math.min(1, userAudio.currentTime / dur)) : 0;
                drawWaveformCanvas(compWaveUserCanvas, compUserPeaks, '--illo-signal', compUserProgress);
                compUserPlayheadRaf = requestAnimationFrame(tick);
            };
            compUserPlayheadRaf = requestAnimationFrame(tick);
        } else {
            compUserProgress = -1;
            drawWaveformCanvas(compWaveUserCanvas, compUserPeaks, '--illo-signal', -1);
        }
    }
    if (userAudio) ['play', 'pause', 'ended'].forEach(event => userAudio.addEventListener(event, updateUserPlayback));
    if (compCloseBtn) {
        compCloseBtn.addEventListener('click', () => resetComparison());
    }
    if (compRetrySegBtn) {
        compRetrySegBtn.addEventListener('click', () => {
            const targetIdx = lastRecordedSegmentIndex;
            resetComparison();
            if (targetIdx >= 0 && targetIdx < shadSegments.length) {
                jumpToSegment(targetIdx);
                startShadowing();
            }
        });
    }
    if (compNextSegBtn) {
        compNextSegBtn.addEventListener('click', () => {
            const nextIdx = getNextSegmentIndex(lastRecordedSegmentIndex);
            resetComparison();
            if (nextIdx >= 0 && nextIdx < shadSegments.length) {
                jumpToSegment(nextIdx);
                startShadowing();
            }
        });
    }

    // ========================================================
    // SYNC CONTROLS (desktop ↔ drawer ↔ mobile)
    // ========================================================
    function formatCompactSpeed(val) {
        const n = parseFloat(val);
        if (isNaN(n)) return '1.0×';
        return n.toFixed(2).replace(/0$/, '') + '×';
    }

    function syncSpeedUI(newSpeed) {
        if (shadSpeedInput) shadSpeedInput.value = newSpeed;
        if (shadSpeedVal) shadSpeedVal.textContent = parseFloat(newSpeed).toFixed(2) + 'x';
        if (drawerSpeed) drawerSpeed.value = newSpeed;
        if (drawerSpeedVal) drawerSpeedVal.textContent = parseFloat(newSpeed).toFixed(2) + 'x';
        const compact = formatCompactSpeed(newSpeed);
        [speedCycleBtn, toolbarSpeedBtn].forEach(btn => {
            if (!btn) return;
            btn.textContent = compact;
            btn.setAttribute('aria-label', `Vitesse de lecture : ${compact}`);
            btn.title = `Vitesse : ${compact} (cliquer pour changer)`;
        });
        [speedPills, drawerSpeedPills].forEach(pills => {
            pills.forEach(p => p.classList.toggle('active', parseFloat(p.dataset.speed) === parseFloat(newSpeed)));
        });
    }

    function syncPauseUI(val) {
        if (shadPauseMultInput) shadPauseMultInput.value = val;
        if (shadPauseVal) shadPauseVal.textContent = parseFloat(val).toFixed(1) + 'x';
        if (drawerPauseMult) drawerPauseMult.value = val;
        if (drawerPauseVal) drawerPauseVal.textContent = parseFloat(val).toFixed(1) + 'x';
    }

    function syncPrepUI(val) {
        if (shadPrepTimeInput) shadPrepTimeInput.value = val;
        if (shadPrepVal) shadPrepVal.textContent = parseFloat(val).toFixed(1) + 's';
        if (drawerPrepTime) drawerPrepTime.value = val;
        if (drawerPrepVal) drawerPrepVal.textContent = parseFloat(val).toFixed(1) + 's';
    }

    function syncAutoPause(checked) {
        if (autoPauseToggle) autoPauseToggle.checked = checked;
        if (drawerAutoPause) drawerAutoPause.checked = checked;
    }

    function syncAutoNext(checked) {
        const isChecked = Boolean(checked);
        if (autoNextToggle) autoNextToggle.checked = isChecked;
        if (drawerAutoNext) drawerAutoNext.checked = isChecked;
    }

    function isAutoNextActive() {
        if (userSettings.granularity === 'word') {
            const desktopChecked = autoNextToggle ? autoNextToggle.checked : false;
            const drawerChecked = drawerAutoNext ? drawerAutoNext.checked : false;
            return desktopChecked || drawerChecked;
        }
        if (autoNextToggle) return autoNextToggle.checked;
        if (drawerAutoNext) return drawerAutoNext.checked;
        return true;
    }

    function syncHideText(checked) {
        if (hideTextToggle) hideTextToggle.checked = checked;
        if (drawerHideText) drawerHideText.checked = checked;
        if (shadTextDisplay) shadTextDisplay.classList.toggle('text-hidden', checked);
    }

    function syncHighlightWord(checked) {
        if (highlightWordToggle) highlightWordToggle.checked = checked;
        if (drawerHighlightWord) drawerHighlightWord.checked = checked;
    }

    function syncHighlightWordSpeaking(checked) {
        const isChecked = Boolean(checked);
        if (highlightSpeakingToggle) highlightSpeakingToggle.checked = isChecked;
        if (drawerHighlightSpeaking) drawerHighlightSpeaking.checked = isChecked;
    }

    function syncBeep(checked) {
        if (beepToggle) beepToggle.checked = checked;
        if (drawerBeep) drawerBeep.checked = checked;
    }

    function syncMicToggle(checked) {
        if (micRecordToggle) micRecordToggle.checked = checked;
        if (drawerMic) drawerMic.checked = checked;
        [mobileMicBtn, dcMicBtn].forEach(btn => {
            if (!btn) return;
            btn.classList.toggle('is-active', checked);
            btn.setAttribute('aria-pressed', String(checked));
            const label = checked ? 'Désactiver le mode Micro (M)' : 'Activer le mode Micro (M)';
            btn.setAttribute('aria-label', label);
            btn.title = label;
        });
    }

    function syncLoopUI(mode) {
        loopMode = mode;
        [loopPills, drawerLoopPills].forEach(pills => {
            pills.forEach(p => p.classList.toggle('active', parseInt(p.dataset.loop, 10) === mode));
        });
    }

    function syncGranularityUI(gran) {
        const activeGran = GRANULARITY_CYCLE.includes(gran) ? gran : 'sentence';
        [shadSegBtns, drawerGranularity].forEach(btns => {
            btns.forEach(b => b.classList.toggle('active', b.dataset.granularity === activeGran));
        });
        if (granularityCycleBtn) {
            const currentLabel = GRANULARITY_LABELS[activeGran];
            const nextGran = GRANULARITY_CYCLE[(GRANULARITY_CYCLE.indexOf(activeGran) + 1) % GRANULARITY_CYCLE.length];
            const nextLabel = GRANULARITY_LABELS[nextGran];
            granularityCycleBtn.dataset.granularity = activeGran;
            const labelEl = granularityCycleBtn.querySelector('.granularity-cycle-label');
            if (labelEl) labelEl.textContent = currentLabel;
            granularityCycleBtn.querySelectorAll('.granularity-dot').forEach(dot => {
                dot.classList.toggle('active', dot.dataset.step === activeGran);
            });
            granularityCycleBtn.title = `Découpage : ${currentLabel} (cliquer pour passer à ${nextLabel})`;
            granularityCycleBtn.setAttribute('aria-label', `Découpage : ${currentLabel}. Cliquer pour passer au mode ${nextLabel}`);
        }
    }

    // ========================================================
    // APPLY SAVED SETTINGS
    // ========================================================
    function applySavedSettings() {
        syncSpeedUI(userSettings.speed);
        if (shadAudio) shadAudio.playbackRate = userSettings.speed;
        syncPauseUI(userSettings.pauseMult);
        syncPrepUI(userSettings.prepTime);
        syncAutoPause(userSettings.autoPause);
        if (userSettings.granularity === 'word') {
            syncAutoNext(Boolean(userSettings.autoNextWord));
        } else {
            syncAutoNext(userSettings.autoNextSentence !== false);
        }
        syncHideText(userSettings.hideText);
        syncHighlightWord(userSettings.highlightWord !== false);
        syncHighlightWordSpeaking(Boolean(userSettings.highlightWordSpeaking));
        syncBeep(userSettings.beep);
        syncMicToggle(userSettings.micRecord);
        syncLoopUI(userSettings.loopMode);
        syncGranularityUI(userSettings.granularity);
        applyTypographySettings();
    }

    function applyTypographySettings() {
        if (!shadTextDisplay) return;
        shadTextDisplay.className = 'text-display';
        shadTextDisplay.classList.add(userSettings.fontFamily || 'font-sans');
        shadTextDisplay.classList.add(userSettings.fontSize || 'size-md');
        shadTextDisplay.classList.add(userSettings.textAlign || 'align-left');
        if (userSettings.focusMode) shadTextDisplay.classList.add('mode-focus');
        if (userSettings.dicoMode) shadTextDisplay.classList.add('mode-dico');
        if ((hideTextToggle && hideTextToggle.checked) || (drawerHideText && drawerHideText.checked)) {
            shadTextDisplay.classList.add('text-hidden');
        }
        if (btnToggleFocus) btnToggleFocus.classList.toggle('active', userSettings.focusMode);
        if (btnToggleDico) {
            btnToggleDico.classList.toggle('active', Boolean(userSettings.dicoMode));
            btnToggleDico.setAttribute('aria-pressed', String(Boolean(userSettings.dicoMode)));
        }

        // Update option pills in drawer
        document.querySelectorAll('#font-family-options .option-pill').forEach(p => {
            p.classList.toggle('active', p.dataset.font === userSettings.fontFamily);
        });
        document.querySelectorAll('#font-size-options .option-pill').forEach(p => {
            p.classList.toggle('active', p.dataset.size === userSettings.fontSize);
        });
        document.querySelectorAll('#text-align-options .option-pill').forEach(p => {
            p.classList.toggle('active', p.dataset.align === userSettings.textAlign);
        });
        const focusPrefCheck = document.getElementById('focus-mode-pref');
        if (focusPrefCheck) focusPrefCheck.checked = userSettings.focusMode;
    }

    // ========================================================
    // EVENT BINDINGS — CONTROLS
    // ========================================================

    // Speed (desktop + drawer)
    function setPlaybackSpeed(newSpeed) {
        newSpeed = Math.max(0.5, Math.min(2.0, parseFloat(newSpeed.toFixed(2))));
        syncSpeedUI(newSpeed);
        if (shadAudio) shadAudio.playbackRate = newSpeed;
        userSettings.speed = newSpeed;
        saveSettings(userSettings);
    }

    [shadSpeedInput, drawerSpeed].forEach(el => {
        if (el) el.addEventListener('input', (e) => setPlaybackSpeed(parseFloat(e.target.value)));
    });

    [speedPills, drawerSpeedPills].forEach(pills => {
        pills.forEach(pill => {
            pill.addEventListener('click', () => setPlaybackSpeed(parseFloat(pill.dataset.speed)));
        });
    });

    function cycleQuickSpeed() {
        const cur = parseFloat(userSettings.speed) || 1.0;
        let next = SPEED_CYCLE.find(s => s > cur + 0.01);
        if (next === undefined) next = SPEED_CYCLE[0];
        setPlaybackSpeed(next);
    }
    [speedCycleBtn, toolbarSpeedBtn].forEach(btn => {
        if (btn) btn.addEventListener('click', cycleQuickSpeed);
    });

    // Pause mult
    [shadPauseMultInput, drawerPauseMult].forEach(el => {
        if (el) el.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            syncPauseUI(val);
            userSettings.pauseMult = val;
            saveSettings(userSettings);
        });
    });

    // Prep time
    [shadPrepTimeInput, drawerPrepTime].forEach(el => {
        if (el) el.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            syncPrepUI(val);
            userSettings.prepTime = val;
            saveSettings(userSettings);
        });
    });

    // Auto-pause
    [autoPauseToggle, drawerAutoPause].forEach(el => {
        if (el) el.addEventListener('change', () => {
            const checked = el.checked;
            syncAutoPause(checked);
            userSettings.autoPause = checked;
            saveSettings(userSettings);
        });
    });

    // Auto-next
    [autoNextToggle, drawerAutoNext].forEach(el => {
        if (el) el.addEventListener('change', () => {
            const checked = Boolean(el.checked);
            syncAutoNext(checked);
            if (userSettings.granularity === 'word') {
                userSettings.autoNextWord = checked;
            } else {
                userSettings.autoNextSentence = checked;
            }
            saveSettings(userSettings);
        });
    });

    // Hide text
    [hideTextToggle, drawerHideText].forEach(el => {
        if (el) el.addEventListener('change', () => {
            const checked = el.checked;
            syncHideText(checked);
            userSettings.hideText = checked;
            saveSettings(userSettings);
        });
    });

    // Highlight word
    [highlightWordToggle, drawerHighlightWord].forEach(el => {
        if (el) el.addEventListener('change', () => {
            const checked = el.checked;
            syncHighlightWord(checked);
            userSettings.highlightWord = checked;
            saveSettings(userSettings);
            if (!checked) clearActiveWordHighlight();
        });
    });

    // Highlight word during speaking phase (rhythm guide)
    [highlightSpeakingToggle, drawerHighlightSpeaking].forEach(el => {
        if (el) el.addEventListener('change', () => {
            const checked = Boolean(el.checked);
            syncHighlightWordSpeaking(checked);
            userSettings.highlightWordSpeaking = checked;
            saveSettings(userSettings);
            if (!checked) clearActiveWordHighlight();
        });
    });

    // Beep
    [beepToggle, drawerBeep].forEach(el => {
        if (el) el.addEventListener('change', () => {
            const checked = el.checked;
            syncBeep(checked);
            userSettings.beep = checked;
            saveSettings(userSettings);
        });
    });

    // Mic
    async function handleMicToggle(checked, { silent = false } = {}) {
        const hadMicOrCard = Boolean(audioStream) || Boolean(userSettings.micRecord) || Boolean(comparisonCard && !comparisonCard.classList.contains('hidden'));
        syncMicToggle(checked);
        userSettings.micRecord = checked;
        saveSettings(userSettings);
        if (checked) {
            setMicFeedback('');
            try {
                const stream = await ensureMicrophone();
                if (stream && isMicEnabled()) {
                    if (!silent) showToast('Micro activé — répétez pendant la pause', APP_ICONS.mic);
                }
            } catch (e) {
                syncMicToggle(false);
                userSettings.micRecord = false;
                saveSettings(userSettings);
                releaseMicrophone();
                setMicFeedback(microphoneErrorMessage(e), 'error');
            }
        } else {
            const wasRecordingActive = Boolean(activeRecordingFinishFn);
            releaseMicrophone();
            resetComparison();
            if (wasRecordingActive && shadIsPlaying) {
                stopShadowing();
            }
            setMicFeedback('');
            if (!silent && hadMicOrCard) {
                showToast('Micro désactivé', APP_ICONS.info);
            }
        }
    }

    [micRecordToggle, drawerMic].forEach(el => {
        if (el) el.addEventListener('change', () => handleMicToggle(el.checked));
    });
    [mobileMicBtn, dcMicBtn].forEach(btn => {
        if (btn) {
            btn.addEventListener('click', () => {
                const newState = !isMicEnabled();
                handleMicToggle(newState);
            });
        }
    });

    // Loop
    [loopPills, drawerLoopPills].forEach(pills => {
        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                const mode = parseInt(pill.dataset.loop, 10);
                syncLoopUI(mode);
                segmentLoopCounter = 0;
                userSettings.loopMode = mode;
                saveSettings(userSettings);
            });
        });
    });

    function cycleLoopMode() {
        const order = [0, 2, 3, -1];
        let idx = order.indexOf(loopMode);
        let next = order[(idx + 1) % order.length];
        syncLoopUI(next);
        segmentLoopCounter = 0;
        userSettings.loopMode = next;
        saveSettings(userSettings);
    }

    // Granularity
    function handleGranularityChange(gran) {
        resetComparison();
        syncGranularityUI(gran);
        userSettings.granularity = gran;
        if (gran === 'word') {
            userSettings.autoNextWord = false;
            syncAutoNext(false);
        } else {
            const shouldNext = userSettings.autoNextSentence !== false;
            userSettings.autoNextSentence = shouldNext;
            syncAutoNext(shouldNext);
        }
        saveSettings(userSettings);
        if (shadWords.length > 0) {
            const wasPlaying = shadIsPlaying;
            const currentTime = shadAudio.currentTime;
            if (wasPlaying) stopShadowing();
            buildSegments(); renderText();
            segmentTotalDisplay.textContent = shadSegments.length;
            let bestIndex = 0;
            for (let i = 0; i < shadSegments.length; i++) {
                if (shadSegments[i].start <= currentTime && currentTime <= shadSegments[i].end) { bestIndex = i; break; }
                if (currentTime > shadSegments[i].end) bestIndex = i;
            }
            shadCurrentSegmentIndex = bestIndex;
            segmentCurrentDisplay.textContent = bestIndex + 1;
            highlightSegment(bestIndex);
            if (wasPlaying) startShadowing();
        }
    }

    [shadSegBtns, drawerGranularity].forEach(btns => {
        btns.forEach(btn => {
            btn.addEventListener('click', () => handleGranularityChange(btn.dataset.granularity));
        });
    });

    if (granularityCycleBtn) {
        granularityCycleBtn.addEventListener('click', () => {
            const idx = GRANULARITY_CYCLE.indexOf(userSettings.granularity);
            const next = GRANULARITY_CYCLE[(idx + 1) % GRANULARITY_CYCLE.length];
            handleGranularityChange(next);
        });
    }

    // Typography pills in drawer
    document.querySelectorAll('#font-family-options .option-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('#font-family-options .option-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            userSettings.fontFamily = pill.dataset.font;
            applyTypographySettings(); saveSettings(userSettings);
        });
    });
    document.querySelectorAll('#font-size-options .option-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('#font-size-options .option-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            userSettings.fontSize = pill.dataset.size;
            applyTypographySettings(); saveSettings(userSettings);
        });
    });
    document.querySelectorAll('#text-align-options .option-pill').forEach(pill => {
        pill.addEventListener('click', () => {
            document.querySelectorAll('#text-align-options .option-pill').forEach(p => p.classList.remove('active'));
            pill.classList.add('active');
            userSettings.textAlign = pill.dataset.align;
            applyTypographySettings(); saveSettings(userSettings);
        });
    });

    const focusPrefCheck = document.getElementById('focus-mode-pref');
    if (focusPrefCheck) {
        focusPrefCheck.addEventListener('change', () => {
            userSettings.focusMode = focusPrefCheck.checked;
            applyTypographySettings(); saveSettings(userSettings);
        });
    }

    // Text toolbar buttons
    const fontSizesList = ['size-sm', 'size-md', 'size-lg', 'size-xl'];
    if (btnFontDecrease) {
        btnFontDecrease.addEventListener('click', () => {
            let idx = fontSizesList.indexOf(userSettings.fontSize);
            if (idx > 0) { userSettings.fontSize = fontSizesList[idx - 1]; applyTypographySettings(); saveSettings(userSettings); }
        });
    }
    if (btnFontIncrease) {
        btnFontIncrease.addEventListener('click', () => {
            let idx = fontSizesList.indexOf(userSettings.fontSize);
            if (idx < fontSizesList.length - 1) { userSettings.fontSize = fontSizesList[idx + 1]; applyTypographySettings(); saveSettings(userSettings); }
        });
    }
    if (btnToggleDico) {
        btnToggleDico.addEventListener('click', () => toggleDicoMode());
    }
    if (btnToggleFocus) {
        btnToggleFocus.addEventListener('click', () => {
            userSettings.focusMode = !userSettings.focusMode;
            applyTypographySettings(); saveSettings(userSettings);
        });
    }

    // ========================================================
    // DICTIONARY MODE ("DICO" POPOVER + CONTEXT + CACHE)
    // ========================================================
    const DICO_CACHE_KEY = 'diclo_dico_cache_v4';
    const DICO_SENT_CACHE_KEY = 'diclo_dico_sent_cache_v2';
    const DICO_CACHE_MAX = 250;
    const DICO_SENT_CACHE_MAX = 80;
    let dicoRequestToken = 0;
    let activeDicoAnchor = null;
    let activeDicoWordGlobalIdx = -1;

    // Clean up legacy cache keys from earlier versions
    try {
        localStorage.removeItem('diclo_dico_cache_v1');
        localStorage.removeItem('diclo_dico_cache_v2');
        localStorage.removeItem('diclo_dico_cache_v3');
        localStorage.removeItem('diclo_dico_sent_cache_v1');
    } catch (e) {}

    function loadJsonCache(key) {
        try {
            const raw = localStorage.getItem(key);
            const parsed = raw ? JSON.parse(raw) : {};
            return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
        } catch (e) { return {}; }
    }
    function saveJsonCache(key, cache, maxEntries) {
        try {
            const entries = Object.entries(cache);
            if (entries.length > maxEntries) {
                entries.sort((a, b) => (a[1]?.cachedAt || 0) - (b[1]?.cachedAt || 0));
                const trimmed = Object.fromEntries(entries.slice(entries.length - maxEntries));
                localStorage.setItem(key, JSON.stringify(trimmed));
            } else {
                localStorage.setItem(key, JSON.stringify(cache));
            }
        } catch (e) {}
    }
    let dicoCache = loadJsonCache(DICO_CACHE_KEY);
    let dicoSentenceCache = loadJsonCache(DICO_SENT_CACHE_KEY);

    function cleanLookupWord(raw) {
        if (!raw) return '';
        return String(raw)
            .replace(/[’‘`´]/g, "'")
            .replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '')
            .toLowerCase();
    }

    // Curated instant entries for English contractions & core function words
    // so dictionary APIs never return absurdities (e.g. "Latin letter I" for "I've" or "don" for "don't").
    function makeBuiltin(word, ipa, fr, pos, definition, example = '') {
        return {
            word,
            ipa,
            fr,
            frByPos: pos ? { [pos.toLowerCase()]: fr } : {},
            meanings: [{ pos, definitions: [{ definition, example }] }],
            isBuiltin: true
        };
    }

    const DICO_BUILTIN_WORDS = {
        // Contractions
        "i've": makeBuiltin("I've", "/aɪv/", "j’ai", "contraction", "Contraction of « I have »."),
        "i'm": makeBuiltin("I'm", "/aɪm/", "je suis", "contraction", "Contraction of « I am »."),
        "i'll": makeBuiltin("I'll", "/aɪl/", "je vais / je (+ futur)", "contraction", "Contraction of « I will » or « I shall »."),
        "i'd": makeBuiltin("I'd", "/aɪd/", "je (+ conditionnel) / j’avais", "contraction", "Contraction of « I would » or « I had »."),
        "you've": makeBuiltin("you've", "/juːv/", "tu as / vous avez", "contraction", "Contraction of « you have »."),
        "you're": makeBuiltin("you're", "/jʊə(r)/", "tu es / vous êtes", "contraction", "Contraction of « you are »."),
        "you'll": makeBuiltin("you'll", "/juːl/", "tu vas / vous allez (+ futur)", "contraction", "Contraction of « you will »."),
        "you'd": makeBuiltin("you'd", "/juːd/", "tu / vous (+ conditionnel ou plus-que-parfait)", "contraction", "Contraction of « you would » or « you had »."),
        "he's": makeBuiltin("he's", "/hiːz/", "il est / il a", "contraction", "Contraction of « he is » or « he has »."),
        "he'll": makeBuiltin("he'll", "/hiːl/", "il va / il (+ futur)", "contraction", "Contraction of « he will »."),
        "he'd": makeBuiltin("he'd", "/hiːd/", "il (+ conditionnel) / il avait", "contraction", "Contraction of « he would » or « he had »."),
        "she's": makeBuiltin("she's", "/ʃiːz/", "elle est / elle a", "contraction", "Contraction of « she is » or « she has »."),
        "she'll": makeBuiltin("she'll", "/ʃiːl/", "elle va / elle (+ futur)", "contraction", "Contraction of « she will »."),
        "she'd": makeBuiltin("she'd", "/ʃiːd/", "elle (+ conditionnel) / elle avait", "contraction", "Contraction of « she would » or « she had »."),
        "it's": makeBuiltin("it's", "/ɪts/", "c’est / il est / il a", "contraction", "Contraction of « it is » or « it has »."),
        "it'll": makeBuiltin("it'll", "/ˈɪtəl/", "cela va / ce sera", "contraction", "Contraction of « it will »."),
        "it'd": makeBuiltin("it'd", "/ˈɪtəd/", "cela (+ conditionnel) / cela avait", "contraction", "Contraction of « it would » or « it had »."),
        "we've": makeBuiltin("we've", "/wiːv/", "nous avons", "contraction", "Contraction of « we have »."),
        "we're": makeBuiltin("we're", "/wɪə(r)/", "nous sommes", "contraction", "Contraction of « we are »."),
        "we'll": makeBuiltin("we'll", "/wiːl/", "nous allons / nous (+ futur)", "contraction", "Contraction of « we will »."),
        "we'd": makeBuiltin("we'd", "/wiːd/", "nous (+ conditionnel) / nous avions", "contraction", "Contraction of « we would » or « we had »."),
        "they've": makeBuiltin("they've", "/ðeɪv/", "ils / elles ont", "contraction", "Contraction of « they have »."),
        "they're": makeBuiltin("they're", "/ðeə(r)/", "ils / elles sont", "contraction", "Contraction of « they are »."),
        "they'll": makeBuiltin("they'll", "/ðeɪl/", "ils / elles vont (+ futur)", "contraction", "Contraction of « they will »."),
        "they'd": makeBuiltin("they'd", "/ðeɪd/", "ils / elles (+ conditionnel ou plus-que-parfait)", "contraction", "Contraction of « they would » or « they had »."),
        "don't": makeBuiltin("don't", "/doʊnt/", "ne … pas (présent)", "contraction", "Contraction of « do not »."),
        "doesn't": makeBuiltin("doesn't", "/ˈdʌzənt/", "ne … pas (3e pers. sing.)", "contraction", "Contraction of « does not »."),
        "didn't": makeBuiltin("didn't", "/ˈdɪdənt/", "n’a pas / ne … pas (passé)", "contraction", "Contraction of « did not »."),
        "won't": makeBuiltin("won't", "/woʊnt/", "ne … pas (futur)", "contraction", "Contraction of « will not »."),
        "wouldn't": makeBuiltin("wouldn't", "/ˈwʊdənt/", "ne … pas (conditionnel)", "contraction", "Contraction of « would not »."),
        "can't": makeBuiltin("can't", "/kænt/", "ne peux / peut pas", "contraction", "Contraction of « cannot »."),
        "couldn't": makeBuiltin("couldn't", "/ˈkʊdənt/", "ne pouvais / pourrais pas", "contraction", "Contraction of « could not »."),
        "shouldn't": makeBuiltin("shouldn't", "/ˈʃʊdənt/", "ne devrais / devrait pas", "contraction", "Contraction of « should not »."),
        "shan't": makeBuiltin("shan't", "/ʃɑːnt/", "ne … pas (futur soutenu)", "contraction", "Contraction of « shall not »."),
        "mustn't": makeBuiltin("mustn't", "/ˈmʌsənt/", "ne dois / doit pas", "contraction", "Contraction of « must not »."),
        "mightn't": makeBuiltin("mightn't", "/ˈmaɪtənt/", "pourrait ne pas", "contraction", "Contraction of « might not »."),
        "needn't": makeBuiltin("needn't", "/ˈniːdənt/", "n’a pas besoin de", "contraction", "Contraction of « need not »."),
        "isn't": makeBuiltin("isn't", "/ˈɪzənt/", "n’est pas", "contraction", "Contraction of « is not »."),
        "aren't": makeBuiltin("aren't", "/ɑː(r)nt/", "ne sont pas / n’êtes pas", "contraction", "Contraction of « are not »."),
        "wasn't": makeBuiltin("wasn't", "/ˈwɒzənt/", "n’était pas / n’étais pas", "contraction", "Contraction of « was not »."),
        "weren't": makeBuiltin("weren't", "/wɜː(r)nt/", "n’étaient pas / n’étiez pas", "contraction", "Contraction of « were not »."),
        "haven't": makeBuiltin("haven't", "/ˈhævənt/", "n’ai pas / n’ont pas", "contraction", "Contraction of « have not »."),
        "hasn't": makeBuiltin("hasn't", "/ˈhæzənt/", "n’a pas", "contraction", "Contraction of « has not »."),
        "hadn't": makeBuiltin("hadn't", "/ˈhædənt/", "n’avais / n’avait pas", "contraction", "Contraction of « had not »."),
        "ain't": makeBuiltin("ain't", "/eɪnt/", "n’est pas / n’a pas (familier)", "contraction", "Informal contraction of « am/is/are not » or « have/has not »."),
        "that's": makeBuiltin("that's", "/ðæts/", "c’est / cela a", "contraction", "Contraction of « that is » or « that has »."),
        "there's": makeBuiltin("there's", "/ðeə(r)z/", "il y a", "contraction", "Contraction of « there is » or « there has »."),
        "here's": makeBuiltin("here's", "/hɪə(r)z/", "voici / voilà", "contraction", "Contraction of « here is »."),
        "what's": makeBuiltin("what's", "/wɒts/", "qu’est-ce qui / qu’est-ce que", "contraction", "Contraction of « what is » or « what has »."),
        "who's": makeBuiltin("who's", "/huːz/", "qui est / qui a", "contraction", "Contraction of « who is » or « who has »."),
        "where's": makeBuiltin("where's", "/weə(r)z/", "où est", "contraction", "Contraction of « where is »."),
        "when's": makeBuiltin("when's", "/wenz/", "quand est", "contraction", "Contraction of « when is »."),
        "how's": makeBuiltin("how's", "/haʊz/", "comment est / comment va", "contraction", "Contraction of « how is »."),
        "let's": makeBuiltin("let's", "/lets/", "allons / faisons (+ impératif)", "contraction", "Contraction of « let us » (used to make a suggestion)."),
        "who've": makeBuiltin("who've", "/huːv/", "qui ont", "contraction", "Contraction of « who have »."),
        "who'll": makeBuiltin("who'll", "/huːl/", "qui va / qui (+ futur)", "contraction", "Contraction of « who will »."),
        "who'd": makeBuiltin("who'd", "/huːd/", "qui (+ conditionnel) / qui avait", "contraction", "Contraction of « who would » or « who had »."),
        "that'll": makeBuiltin("that'll", "/ˈðætəl/", "cela va / ce sera", "contraction", "Contraction of « that will »."),
        "there'll": makeBuiltin("there'll", "/ðeə(r)l/", "il y aura", "contraction", "Contraction of « there will »."),
        "what'll": makeBuiltin("what'll", "/ˈwɒtəl/", "qu’est-ce qui va", "contraction", "Contraction of « what will »."),
        "o'clock": makeBuiltin("o'clock", "/əˈklɒk/", "heure(s) pile", "adverb", "Used after a number from one to twelve to specify the hour of the day."),
        "ma'am": makeBuiltin("ma'am", "/mæm/", "madame", "noun", "Polite form of address for a woman (contraction of « madam »)."),
        "y'all": makeBuiltin("y'all", "/jɔːl/", "vous tous (US familier)", "pronoun", "Contraction of « you all »."),
        // Core function words often mangled by Wiktionary/Oxford #1 senses
        "i": makeBuiltin("I", "/aɪ/", "je, moi", "pronoun", "First-person singular subject pronoun (the speaker or writer)."),
        "a": makeBuiltin("a", "/ə/", "un, une", "article", "Indefinite article used before singular countable nouns starting with a consonant sound."),
        "an": makeBuiltin("an", "/æn/", "un, une", "article", "Indefinite article used before singular countable nouns starting with a vowel sound."),
        "the": makeBuiltin("the", "/ðə/", "le, la, les", "article", "Definite article referring to a specific or already known person, thing, or idea."),
        "my": makeBuiltin("my", "/maɪ/", "mon, ma, mes", "determiner", "Belonging to or associated with the speaker."),
        "your": makeBuiltin("your", "/jʊə(r)/", "ton, ta, tes / votre, vos", "determiner", "Belonging to or associated with the person or people being addressed."),
        "his": makeBuiltin("his", "/hɪz/", "son, sa, ses (à lui)", "determiner", "Belonging to or associated with a male person or animal previously mentioned."),
        "her": makeBuiltin("her", "/hɜː(r)/", "son, sa, ses (à elle) / la, lui", "determiner", "Belonging to or associated with a female person, or object pronoun for « she »."),
        "its": makeBuiltin("its", "/ɪts/", "son, sa, ses (chose / animal)", "determiner", "Belonging to or associated with a thing or animal previously mentioned."),
        "our": makeBuiltin("our", "/aʊə(r)/", "notre, nos", "determiner", "Belonging to or associated with the speaker and one or more other people."),
        "their": makeBuiltin("their", "/ðeə(r)/", "leur, leurs", "determiner", "Belonging to or associated with people or things previously mentioned."),
        "me": makeBuiltin("me", "/miː/", "me, moi", "pronoun", "Object form of « I » (used after a verb or preposition)."),
        "us": makeBuiltin("us", "/ʌs/", "nous", "pronoun", "Object form of « we » (used after a verb or preposition)."),
        "him": makeBuiltin("him", "/hɪm/", "le, lui", "pronoun", "Object form of « he »."),
        "them": makeBuiltin("them", "/ðem/", "les, leur, eux, elles", "pronoun", "Object form of « they »."),
        "we": makeBuiltin("we", "/wiː/", "nous", "pronoun", "First-person plural subject pronoun."),
        "you": makeBuiltin("you", "/juː/", "tu, toi, vous", "pronoun", "Second-person singular or plural pronoun."),
        "he": makeBuiltin("he", "/hiː/", "il, lui", "pronoun", "Third-person singular masculine subject pronoun."),
        "she": makeBuiltin("she", "/ʃiː/", "elle", "pronoun", "Third-person singular feminine subject pronoun."),
        "it": makeBuiltin("it", "/ɪt/", "il, elle, ce, cela", "pronoun", "Third-person singular pronoun for a thing, animal, or idea."),
        "they": makeBuiltin("they", "/ðeɪ/", "ils, elles", "pronoun", "Third-person plural subject pronoun."),
        "am": makeBuiltin("am", "/æm/", "suis", "verb", "First-person singular present tense of « be »."),
        "is": makeBuiltin("is", "/ɪz/", "est", "verb", "Third-person singular present tense of « be »."),
        "are": makeBuiltin("are", "/ɑː(r)/", "es, sommes, êtes, sont", "verb", "Second-person singular and plural present tense of « be »."),
        "was": makeBuiltin("was", "/wɒz/", "étais, était, fus, fut", "verb", "First- and third-person singular past tense of « be »."),
        "were": makeBuiltin("were", "/wɜː(r)/", "étais, étions, étiez, étaient", "verb", "Second-person singular and plural past tense of « be »."),
        "be": makeBuiltin("be", "/biː/", "être", "verb", "To exist, occur, or have the quality or state described."),
        "been": makeBuiltin("been", "/biːn/", "été", "verb", "Past participle of « be »."),
        "no": makeBuiltin("no", "/noʊ/", "non / aucun(e)", "determiner", "Used to give a negative response, or meaning « not any » before a noun."),
        "not": makeBuiltin("not", "/nɒt/", "ne … pas, non", "adverb", "Used with an auxiliary verb or « be » to form the negative."),
        "and": makeBuiltin("and", "/ænd/", "et", "conjunction", "Used to connect words, clauses, or sentences that go together."),
        "or": makeBuiltin("or", "/ɔː(r)/", "ou", "conjunction", "Used to link alternatives."),
        "but": makeBuiltin("but", "/bʌt/", "mais, sauf", "conjunction", "Used to introduce a phrase or clause contrasting with what was just said."),
        "of": makeBuiltin("of", "/ʌv/", "de, du, des", "preposition", "Expressing possession, origin, composition, or relationship."),
        "in": makeBuiltin("in", "/ɪn/", "dans, en, à", "preposition", "Expressing position inside a place, period of time, or state."),
        "to": makeBuiltin("to", "/tuː/", "à, vers, pour, de", "preposition", "Expressing direction or purpose, or introducing an infinitive verb.")
    };

    const DICO_MODALS = new Set(['will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must', 'do', 'does', 'did', "don't", "doesn't", "didn't", "won't", "can't", "couldn't", "shouldn't", "wouldn't", "mustn't", "i'll", "you'll", "he'll", "she'll", "we'll", "they'll", "i'd", "you'd", "he'd", "she'd", "we'd", "they'd"]);
    const DICO_SUBJ_PRON = new Set(['i', 'we', 'you', 'they', 'he', 'she', 'it', 'who']);
    const DICO_OBJ_PRON = new Set(['me', 'him', 'her', 'us', 'them', 'it', 'myself', 'yourself', 'himself', 'herself', 'ourselves', 'themselves']);
    const DICO_BE_HAVE = new Set(['am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', "haven't", "hasn't", "hadn't", "i've", "you've", "we've", "they've", "i'm", "you're", "we're", "they're", "he's", "she's", "it's", "isn't", "aren't", "wasn't", "weren't"]);
    const DICO_DETERMINERS = new Set(['the', 'a', 'an', 'this', 'that', 'these', 'those', 'my', 'your', 'his', 'her', 'its', 'our', 'their', 'some', 'any', 'every', 'each', 'no', 'much', 'many', 'several', 'few', 'other', 'another', 'such']);
    const DICO_PREPS = new Set(['of', 'in', 'on', 'at', 'for', 'with', 'without', 'by', 'from', 'into', 'onto', 'about', 'over', 'under', 'through', 'between', 'among', 'against', 'during', 'before', 'after', 'beyond', 'within', 'across', 'toward', 'towards', 'upon']);
    const DICO_CONJ = new Set(['and', 'or', 'but', 'nor', 'yet', 'so', 'because', 'although', 'though', 'while', 'when', 'where', 'if', 'unless', 'until', 'since', 'whether']);
    const DICO_DEGREE_ADV = new Set(['very', 'so', 'too', 'quite', 'rather', 'extremely', 'more', 'most', 'less', 'least', 'highly', 'deeply', 'truly', 'completely', 'almost', 'nearly', 'really', 'utterly', 'far']);
    const DICO_PREP_TO_PREV = new Set(['go', 'goes', 'went', 'gone', 'going', 'come', 'came', 'return', 'returned', 'back', 'look', 'listen', 'close', 'near', 'next', 'belong', 'refer', 'lead', 'led', 'contribute', 'dedicated', 'similar', 'according', 'welcome', 'subject', 'down', 'up', 'privy']);
    const DICO_LY_ADJECTIVES = new Set(['only', 'early', 'daily', 'weekly', 'monthly', 'yearly', 'likely', 'unlikely', 'friendly', 'lonely', 'lovely', 'ugly', 'silly', 'holy', 'lively', 'costly', 'deadly', 'elderly', 'timely']);
    const DICO_NEG_ADV = new Set(['not', 'never', 'always', 'only', 'just', 'also', 'still', 'already', 'often', 'even', 'almost', 'soon', 'ever', 'perhaps', 'probably']);
    const DICO_NOISY_POS = new Set(['abbreviation', 'prefix', 'suffix', 'combining form', 'symbol', 'letter', 'initialism', 'acronym', 'abréviation', 'préfixe', 'suffixe', 'symbole', 'lettre', 'élément de composition']);

    const DICO_POS_ALIAS = {
        noun: 'noun', nom: 'noun', n: 'noun',
        verb: 'verb', verbe: 'verb', v: 'verb',
        adjective: 'adjective', adjectif: 'adjective', adj: 'adjective',
        adverb: 'adverb', adverbe: 'adverb', adv: 'adverb',
        preposition: 'preposition', 'préposition': 'preposition', prep: 'preposition',
        pronoun: 'pronoun', pronom: 'pronoun', pron: 'pronoun',
        conjunction: 'conjunction', conjonction: 'conjunction', conj: 'conjunction',
        interjection: 'interjection', exclamation: 'interjection',
        article: 'article',
        determiner: 'determiner', 'déterminant': 'determiner',
        contraction: 'contraction'
    };

    const DICO_POS_FR_LABEL = {
        noun: 'nom',
        verb: 'verbe',
        adjective: 'adjectif',
        adverb: 'adverbe',
        preposition: 'préposition',
        pronoun: 'pronom',
        conjunction: 'conjonction',
        interjection: 'interjection',
        article: 'article',
        determiner: 'déterminant',
        contraction: 'contraction'
    };

    function normalizePosKey(raw) {
        const k = String(raw || '').trim().toLowerCase();
        return DICO_POS_ALIAS[k] || k;
    }

    function formatPosLabel(pos) {
        const key = normalizePosKey(pos);
        return DICO_POS_FR_LABEL[key] || key;
    }

    function isSentenceStopToken(text) {
        return /[.!?]["'”’)\]]*$/.test((text || '').trim());
    }
    function isClauseStopToken(text) {
        return /[,;:.!?]["'”’)\]]*$/.test((text || '').trim());
    }

    function extractSentenceAroundWord(globalIdx) {
        if (!Array.isArray(shadWords) || !shadWords.length || globalIdx < 0 || globalIdx >= shadWords.length) return '';
        let start = globalIdx;
        while (start > 0 && !isSentenceStopToken(shadWords[start - 1]?.text)) start--;
        let end = globalIdx;
        while (end < shadWords.length - 1 && !isSentenceStopToken(shadWords[end]?.text)) end++;
        let sentence = shadWords.slice(start, end + 1).map(w => w.text).join(' ').replace(/\s+/g, ' ').trim();
        if (sentence.length > 260) {
            const wStart = Math.max(start, globalIdx - 14);
            const wEnd = Math.min(end, globalIdx + 14);
            sentence = shadWords.slice(wStart, wEnd + 1).map(w => w.text).join(' ').replace(/\s+/g, ' ').trim();
        }
        return sentence;
    }

    function inferContextPos(globalIdx) {
        const scores = { verb: 0, noun: 0, adjective: 0, adverb: 0, preposition: 0, pronoun: 0, conjunction: 0 };
        if (!Array.isArray(shadWords) || globalIdx < 0 || globalIdx >= shadWords.length) return scores;

        const curRaw = shadWords[globalIdx]?.text || '';
        const cur = cleanLookupWord(curRaw);
        const curEndsClause = isClauseStopToken(curRaw);

        const prevRaw = globalIdx > 0 && !isSentenceStopToken(shadWords[globalIdx - 1]?.text) ? shadWords[globalIdx - 1]?.text : '';
        const prev2Raw = globalIdx > 1 && prevRaw && !isSentenceStopToken(shadWords[globalIdx - 2]?.text) ? shadWords[globalIdx - 2]?.text : '';
        const nextRaw = !curEndsClause && globalIdx + 1 < shadWords.length ? shadWords[globalIdx + 1]?.text : '';

        const prev = cleanLookupWord(prevRaw);
        const prev2 = cleanLookupWord(prev2Raw);
        const next = cleanLookupWord(nextRaw);
        const prevEndsClause = isClauseStopToken(prevRaw);

        // 1. Direct closed-class cues on the word itself
        if (DICO_NEG_ADV.has(cur)) scores.adverb += 4;
        if (DICO_PREPS.has(cur)) scores.preposition += 3;
        if (DICO_CONJ.has(cur)) scores.conjunction += 3;
        if (DICO_SUBJ_PRON.has(cur) || DICO_OBJ_PRON.has(cur)) scores.pronoun += 4;

        // Bridge an intervening adverb (e.g. "was unjustly accused", "have never seen", "is widely known")
        const isPrevAdv = Boolean(prev && !prevEndsClause && (DICO_NEG_ADV.has(prev) || (prev.endsWith('ly') && prev.length > 4 && !DICO_LY_ADJECTIVES.has(prev))));
        const effPrev = (isPrevAdv && prev2 && (DICO_BE_HAVE.has(prev2) || DICO_MODALS.has(prev2) || prev2 === 'to')) ? prev2 : prev;

        // 2. Previous token cues (within same clause)
        if (effPrev && !prevEndsClause) {
            if (effPrev === 'to') {
                if (DICO_PREP_TO_PREV.has(prev2)) {
                    scores.noun += 3;
                    scores.verb += 1;
                } else {
                    scores.verb += 5;
                }
            } else if (DICO_MODALS.has(effPrev)) {
                scores.verb += 5;
                if (DICO_NEG_ADV.has(cur)) scores.adverb += 3;
            } else if (DICO_SUBJ_PRON.has(effPrev)) {
                scores.verb += 4.5;
            } else if (DICO_BE_HAVE.has(effPrev)) {
                if (/(ed|en|ing)$/.test(cur)) {
                    scores.verb += 4.5;
                    scores.adjective += 2;
                } else if (DICO_DEGREE_ADV.has(cur) || cur.endsWith('ly')) {
                    scores.adverb += 4;
                } else if (next === 'to' || DICO_PREPS.has(next) || !next) {
                    scores.adjective += 4.5;
                } else {
                    scores.adjective += 3;
                    scores.verb += 1.5;
                }
            } else if (DICO_DETERMINERS.has(effPrev) || effPrev.endsWith("'s")) {
                const nextEndsOrFunc = !next || DICO_PREPS.has(next) || DICO_CONJ.has(next) || DICO_MODALS.has(next) || DICO_BE_HAVE.has(next) || next === 'to' || next === 'that' || next === 'which' || next === 'who';
                if (nextEndsOrFunc) {
                    scores.noun += 5.5;
                } else {
                    scores.adjective += 3.5;
                    scores.noun += 2.5;
                }
            } else if (DICO_PREPS.has(effPrev) || effPrev === 'like') {
                if (cur.endsWith('ing')) {
                    scores.verb += 4;
                    scores.noun += 1.5;
                } else if (!next || DICO_PREPS.has(next) || DICO_CONJ.has(next) || DICO_BE_HAVE.has(next)) {
                    scores.noun += 4.5;
                } else {
                    scores.noun += 3;
                    scores.adjective += 2.5;
                }
            } else if (DICO_DEGREE_ADV.has(effPrev)) {
                scores.adjective += 4;
                scores.adverb += 2;
            } else if (DICO_DETERMINERS.has(prev2) && (!next || DICO_PREPS.has(next) || DICO_CONJ.has(next))) {
                // Pattern like "a few veteran bores" / "the secret griefs"
                scores.noun += 4;
            }
        }

        // 3. Next token cues
        if (next) {
            if (next === 'to' && !DICO_DETERMINERS.has(prev) && !DICO_PREPS.has(prev)) {
                // Pattern like "Minecraft aims to teach", "wants to go", "seeks to explain"
                scores.verb += 3.5;
            }
            if (DICO_OBJ_PRON.has(next) || DICO_DETERMINERS.has(next)) {
                if (!DICO_DETERMINERS.has(prev) && !DICO_PREPS.has(prev)) {
                    scores.verb += 3.5;
                }
            }
            if (cur.length > 3 && cur.endsWith('s') && !/(ss|us|is|ous)$/.test(cur) &&
                (next === 'to' || DICO_OBJ_PRON.has(next) || DICO_DETERMINERS.has(next)) &&
                !DICO_DETERMINERS.has(prev) && !DICO_PREPS.has(prev)) {
                scores.verb += 1.5;
            }
            if (next === 'down' || next === 'up' || next === 'out' || next === 'off' || next === 'away' || next === 'back' || next === 'over') {
                if (!DICO_DETERMINERS.has(prev)) scores.verb += 3;
            }
            if (DICO_MODALS.has(next) || DICO_BE_HAVE.has(next)) {
                if (!DICO_SUBJ_PRON.has(prev) && !DICO_MODALS.has(prev)) scores.noun += 2.5;
            }
        }

        // 4. Morphology hints
        if (cur.endsWith('ly') && cur.length > 4 && !DICO_LY_ADJECTIVES.has(cur)) scores.adverb += 4;
        if (/(tion|sion|ment|ness|ity|ance|ence|ship|ism|ist)$/.test(cur)) scores.noun += 3;
        if (/(ous|ful|less|able|ible|ive)$/.test(cur)) scores.adjective += 2.5;
        if (/(ize|ise|ify)$/.test(cur)) scores.verb += 2.5;

        return scores;
    }

    function deriveBaseVerbCandidates(word) {
        const out = [];
        if (word.endsWith('ing') && word.length > 5) {
            const stem = word.slice(0, -3);
            out.push(stem);
            out.push(stem + 'e');
            if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
                out.push(stem.slice(0, -1));
            }
        } else if (word.endsWith('ed') && word.length > 4) {
            const stem = word.slice(0, -2);
            if (word.endsWith('ied')) out.push(word.slice(0, -3) + 'y');
            out.push(stem);
            out.push(stem + 'e');
            if (stem.length >= 2 && stem[stem.length - 1] === stem[stem.length - 2]) {
                out.push(stem.slice(0, -1));
            }
        } else if (word.length > 3 && word.endsWith('s') && !/(ss|us|is|ous)$/.test(word)) {
            if (word.endsWith('ies') && word.length > 4) {
                out.push(word.slice(0, -3) + 'y');
            }
            if (/(ches|shes|xes|zes|oes|sses)$/.test(word)) {
                out.push(word.slice(0, -2));
            }
            out.push(word.slice(0, -1));
        }
        return [...new Set(out.filter(c => c.length >= 2))];
    }

    function rankMeaningsByContext(meanings, posScores) {
        if (!Array.isArray(meanings) || !meanings.length) return { ranked: [], matchedPos: '' };
        const decorated = meanings.map((m, idx) => {
            const key = (m.pos || '').toLowerCase();
            const score = posScores[key] || 0;
            return { ...m, _score: score, _idx: idx };
        });
        decorated.sort((a, b) => (b._score - a._score) || (a._idx - b._idx));
        const top = decorated[0];
        const distinctPos = new Set(meanings.map(m => (m.pos || '').toLowerCase()).filter(Boolean)).size;
        const matchedPos = (distinctPos > 1 && top._score >= 3) ? top.pos : '';
        return { ranked: decorated, matchedPos };
    }

    function toggleDicoMode(forceState) {
        const next = typeof forceState === 'boolean' ? forceState : !userSettings.dicoMode;
        userSettings.dicoMode = next;
        saveSettings(userSettings);
        applyTypographySettings();
        if (!next) closeDicoPopover();
        const isTouch = window.matchMedia('(pointer: coarse)').matches;
        showToast(next ? `Mode Dico activé — ${isTouch ? 'touchez' : 'cliquez'} un mot` : 'Mode Dico désactivé', APP_ICONS.info);
    }

    function isDicoSheetMode() {
        return window.innerWidth <= 768 || (window.innerWidth <= 900 && window.innerHeight > window.innerWidth);
    }

    function closeDicoPopover() {
        dicoRequestToken++;
        if (activeDicoAnchor) {
            activeDicoAnchor.classList.remove('is-dico-selected');
            activeDicoAnchor = null;
        }
        activeDicoWordGlobalIdx = -1;
        if (dicoPopover) {
            dicoPopover.classList.add('hidden');
            dicoPopover.classList.remove('is-sheet');
            dicoPopover.style.transform = '';
            dicoPopover.style.transition = '';
        }
    }

    function positionDicoPopover(anchorEl) {
        if (!dicoPopover || !anchorEl) return;
        if (isDicoSheetMode()) {
            dicoPopover.classList.add('is-sheet');
            dicoPopover.style.left = '';
            dicoPopover.style.top = '';
            dicoPopover.style.width = '';
            // Ensure the inspected word stays visible above the bottom sheet
            requestAnimationFrame(() => {
                if (!dicoPopover || dicoPopover.classList.contains('hidden') || !anchorEl.isConnected) return;
                const sheetRect = dicoPopover.getBoundingClientRect();
                const wordRect = anchorEl.getBoundingClientRect();
                const safeBottom = sheetRect.top - 16;
                if (shadTextDisplay && wordRect.bottom > safeBottom) {
                    const delta = wordRect.bottom - safeBottom + 24;
                    dicoOpenedAt = Date.now();
                    shadTextDisplay.scrollTop += delta;
                    dicoOpenedScrollTop = shadTextDisplay.scrollTop;
                }
            });
            return;
        }

        dicoPopover.classList.remove('is-sheet');
        dicoPopover.style.transform = '';
        const rect = anchorEl.getBoundingClientRect();
        const margin = 12;
        const bottomSafe = 16;
        const popW = Math.min(352, window.innerWidth - margin * 2);
        dicoPopover.style.width = `${popW}px`;
        const popH = Math.min(dicoPopover.offsetHeight || 190, window.innerHeight - margin - bottomSafe);

        let left = rect.left + rect.width / 2 - popW / 2;
        left = Math.max(margin, Math.min(window.innerWidth - popW - margin, left));

        const spaceBelow = window.innerHeight - rect.bottom - bottomSafe;
        const spaceAbove = rect.top - margin;
        let top;
        if (spaceBelow >= popH + 8 || spaceBelow >= spaceAbove) {
            top = Math.min(window.innerHeight - popH - bottomSafe, rect.bottom + 8);
        } else {
            top = Math.max(margin, rect.top - popH - 8);
        }
        top = Math.max(margin, top);
        dicoPopover.style.left = `${Math.round(left)}px`;
        dicoPopover.style.top = `${Math.round(top)}px`;
    }

    // Swipe-down gesture to dismiss Dico bottom sheet
    function bindDicoSheetSwipe(dragTarget) {
        if (!dragTarget || !dicoPopover) return;
        let startY = 0;
        let currentDy = 0;
        let dragging = false;
        dragTarget.addEventListener('pointerdown', (e) => {
            if (!dicoPopover.classList.contains('is-sheet')) return;
            if (e.target.closest('button')) return;
            dragging = true;
            startY = e.clientY;
            currentDy = 0;
            dicoPopover.style.transition = 'none';
            try { dragTarget.setPointerCapture(e.pointerId); } catch (err) {}
        });
        dragTarget.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const dy = Math.max(0, e.clientY - startY);
            currentDy = dy;
            dicoPopover.style.transform = `translateY(${dy}px)`;
        });
        const finishDrag = () => {
            if (!dragging) return;
            dragging = false;
            dicoPopover.style.transition = 'transform .18s ease';
            if (currentDy > 64) {
                closeDicoPopover();
            } else {
                dicoPopover.style.transform = '';
                setTimeout(() => { if (dicoPopover) dicoPopover.style.transition = ''; }, 190);
            }
        };
        dragTarget.addEventListener('pointerup', finishDrag);
        dragTarget.addEventListener('pointercancel', finishDrag);
    }
    bindDicoSheetSwipe(dicoSheetHandle);
    bindDicoSheetSwipe(dicoPopoverHead);

    window.addEventListener('resize', () => {
        if (dicoPopover && !dicoPopover.classList.contains('hidden') && activeDicoAnchor) {
            positionDicoPopover(activeDicoAnchor);
        }
    });

    function appendMeaningBlock(container, m, isContextMatch = false) {
        const block = document.createElement('div');
        block.className = 'dico-meaning';
        if (m.pos) {
            const posRow = document.createElement('div');
            posRow.className = 'dico-pos-row';
            const posEl = document.createElement('span');
            posEl.className = 'dico-pos';
            posEl.textContent = formatPosLabel(m.pos);
            posRow.appendChild(posEl);
            if (isContextMatch) {
                const badge = document.createElement('span');
                badge.className = 'dico-context-badge';
                badge.textContent = 'dans ce contexte';
                posRow.appendChild(badge);
            }
            block.appendChild(posRow);
        }
        const defs = Array.isArray(m.definitions) && m.definitions.length
            ? m.definitions
            : (m.definition ? [{ definition: m.definition, example: m.example || '' }] : []);
        defs.forEach((d, idx) => {
            if (!d.definition) return;
            const defEl = document.createElement('p');
            defEl.className = idx === 0 ? 'dico-def' : 'dico-def dico-def--secondary';
            defEl.textContent = d.definition;
            block.appendChild(defEl);
            if (idx === 0 && d.example) {
                const exEl = document.createElement('p');
                exEl.className = 'dico-example';
                exEl.textContent = `« ${d.example} »`;
                block.appendChild(exEl);
            }
        });
        container.appendChild(block);
    }

    function renderDicoEntry(word, data, contextInfo = {}) {
        if (!dicoWordEl || !dicoIpaEl || !dicoBodyEl) return;
        dicoWordEl.textContent = data?.word || word;
        if (data?.ipa) {
            dicoIpaEl.textContent = data.ipa;
            dicoIpaEl.classList.remove('hidden');
        } else {
            dicoIpaEl.textContent = '';
            dicoIpaEl.classList.add('hidden');
        }

        dicoBodyEl.replaceChildren();

        const rawMeanings = Array.isArray(data?.meanings) ? data.meanings : [];
        const { ranked, matchedPos } = rankMeaningsByContext(rawMeanings, contextInfo.posScores || {});

        // Prefer context-matched POS French translations when available (e.g. verb "set" -> "fixer, installer, poser" instead of "ensemble")
        const matchedPosKey = matchedPos ? matchedPos.toLowerCase() : (ranked[0]?.pos || '').toLowerCase();
        const contextFr = (matchedPos && data?.frByPos?.[matchedPosKey])
            ? data.frByPos[matchedPosKey]
            : (data?.fr || data?.frByPos?.[matchedPosKey] || '');

        if (contextFr) {
            const frRow = document.createElement('div');
            frRow.className = 'dico-fr';
            const tag = document.createElement('span');
            tag.className = 'dico-fr-tag';
            tag.textContent = 'FR';
            const txt = document.createElement('span');
            txt.textContent = contextFr;
            frRow.append(tag, txt);
            dicoBodyEl.appendChild(frRow);
        }

        if (ranked.length) {
            const primaryCount = matchedPos ? 1 : Math.min(2, ranked.length);
            ranked.slice(0, primaryCount).forEach((m, idx) => {
                appendMeaningBlock(dicoBodyEl, m, Boolean(matchedPos && idx === 0));
            });

            const rest = ranked.slice(primaryCount);
            if (rest.length) {
                const moreWrap = document.createElement('div');
                moreWrap.className = 'dico-more-meanings hidden';
                rest.forEach(m => appendMeaningBlock(moreWrap, m, false));

                const toggleMoreBtn = document.createElement('button');
                toggleMoreBtn.type = 'button';
                toggleMoreBtn.className = 'dico-link-btn';
                const moreLabel = `Voir ${rest.length} autre${rest.length > 1 ? 's' : ''} sens (${rest.map(r => formatPosLabel(r.pos)).filter(Boolean).join(', ')})`;
                toggleMoreBtn.textContent = moreLabel;
                toggleMoreBtn.setAttribute('aria-expanded', 'false');
                toggleMoreBtn.addEventListener('click', () => {
                    const isHidden = moreWrap.classList.toggle('hidden');
                    toggleMoreBtn.textContent = isHidden ? moreLabel : 'Masquer les autres sens';
                    toggleMoreBtn.setAttribute('aria-expanded', String(!isHidden));
                    if (activeDicoAnchor) positionDicoPopover(activeDicoAnchor);
                });
                dicoBodyEl.append(toggleMoreBtn, moreWrap);
            }
        }

        if (!dicoBodyEl.childElementCount) {
            const empty = document.createElement('p');
            empty.className = 'dico-empty';
            empty.textContent = navigator.onLine === false
                ? 'Hors ligne — définition non mise en cache. Vous pouvez réécouter la prononciation.'
                : 'Définition introuvable pour ce mot. Vous pouvez réécouter sa prononciation.';
            dicoBodyEl.appendChild(empty);
        }

        // Optional contextual sentence translation
        const sentence = contextInfo.sentence || '';
        if (sentence && sentence.split(/\s+/).length >= 3) {
            const sentWrap = document.createElement('div');
            sentWrap.className = 'dico-sentence-wrap';
            const cachedSent = dicoSentenceCache[sentence]?.fr || '';

            const renderTranslatedSentence = (frText) => {
                sentWrap.replaceChildren();
                const box = document.createElement('div');
                box.className = 'dico-sentence-fr';
                const tag = document.createElement('span');
                tag.className = 'dico-fr-tag';
                tag.textContent = 'PHRASE · FR';
                const p = document.createElement('p');
                p.textContent = frText;
                box.append(tag, p);
                sentWrap.appendChild(box);
                if (activeDicoAnchor) positionDicoPopover(activeDicoAnchor);
            };

            if (cachedSent) {
                renderTranslatedSentence(cachedSent);
            } else {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'dico-sentence-btn';
                btn.id = 'dico-translate-sentence-btn';
                btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg><span>Traduire la phrase en contexte</span>`;
                btn.addEventListener('click', async () => {
                    const reqToken = dicoRequestToken;
                    btn.disabled = true;
                    btn.querySelector('span').textContent = 'Traduction de la phrase…';
                    const frSent = await fetchFrenchTranslation(sentence);
                    if (reqToken !== dicoRequestToken) return;
                    if (frSent) {
                        dicoSentenceCache[sentence] = { fr: frSent, cachedAt: Date.now() };
                        saveJsonCache(DICO_SENT_CACHE_KEY, dicoSentenceCache, DICO_SENT_CACHE_MAX);
                        renderTranslatedSentence(frSent);
                    } else {
                        btn.disabled = false;
                        btn.querySelector('span').textContent = navigator.onLine === false
                            ? 'Hors ligne — réessayer'
                            : 'Traduction indisponible — réessayer';
                    }
                });
                sentWrap.appendChild(btn);
            }
            dicoBodyEl.appendChild(sentWrap);
        }

        if (activeDicoAnchor) positionDicoPopover(activeDicoAnchor);
    }

    async function fetchWithTimeout(url, ms = 6000) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), ms);
        try {
            return await fetch(url, { signal: ctrl.signal });
        } finally {
            clearTimeout(timer);
        }
    }

    function sanitizeDefinitionText(text) {
        if (!text) return '';
        return String(text)
            .replace(/^\(heading\)\s*/i, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function isJunkDefinition(def) {
        if (!def || def.length < 3) return true;
        return /^(the name of the latin(-script)? letter|plural of |simple past (and past participle )?of |present participle of |third-person singular |alternative (spelling|form) of |\(crosswords\))/i.test(def);
    }

    async function fetchGoogleDict(word) {
        try {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&hl=en&sl=en&tl=fr&dt=t&dt=bd&dt=md&q=${encodeURIComponent(word)}`;
            const res = await fetchWithTimeout(url, 5500);
            if (!res.ok) return null;
            const json = await res.json();
            if (!Array.isArray(json)) return null;

            const frRaw = Array.isArray(json[0]) ? json[0].map(p => p?.[0] || '').join('').trim() : '';
            const fr = (frRaw && frRaw.toLowerCase() !== word.toLowerCase()) ? frRaw : '';

            const frByPos = {};
            if (Array.isArray(json[1])) {
                for (const group of json[1]) {
                    const pos = normalizePosKey(group?.[0]);
                    const terms = Array.isArray(group?.[1]) ? group[1].filter(Boolean).slice(0, 3) : [];
                    if (pos && terms.length) {
                        frByPos[pos] = terms.join(', ');
                    }
                }
            }

            const rawMeanings = [];
            if (Array.isArray(json[12])) {
                for (const group of json[12]) {
                    const pos = normalizePosKey(group?.[0]);
                    if (!pos || !Array.isArray(group?.[1])) continue;
                    const defs = [];
                    for (const item of group[1]) {
                        if (defs.length >= 2) break;
                        const def = sanitizeDefinitionText(item?.[0]);
                        if (!def || isJunkDefinition(def)) continue;
                        if (defs.some(d => d.definition === def)) continue;
                        defs.push({
                            definition: def,
                            example: typeof item?.[2] === 'string' ? item[2].trim() : ''
                        });
                    }
                    if (defs.length) {
                        rawMeanings.push({ pos, definitions: defs });
                    }
                }
            }

            const cleanMeanings = rawMeanings.filter(m => !DICO_NOISY_POS.has(m.pos));
            const meanings = (cleanMeanings.length ? cleanMeanings : rawMeanings).slice(0, 6);
            return { fr, frByPos, meanings };
        } catch (e) {
            return null;
        }
    }

    async function fetchDictionaryApi(word) {
        try {
            const res = await fetchWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`, 5500);
            if (!res.ok) return null;
            const json = await res.json();
            if (!Array.isArray(json) || !json.length) return null;

            let canonicalWord = json[0]?.word || word;
            let ipa = '';
            const byPos = new Map();

            for (const entry of json) {
                if (!ipa) {
                    ipa = entry.phonetic || '';
                    if (!ipa && Array.isArray(entry.phonetics)) {
                        const found = entry.phonetics.find(p => p && p.text);
                        if (found) ipa = found.text;
                    }
                }
                if (!Array.isArray(entry.meanings)) continue;
                for (const m of entry.meanings) {
                    const pos = (m.partOfSpeech || '').trim().toLowerCase();
                    if (!pos || DICO_NOISY_POS.has(pos) || !Array.isArray(m.definitions) || !m.definitions.length) continue;
                    let bucket = byPos.get(pos);
                    if (!bucket) {
                        bucket = { pos, definitions: [] };
                        byPos.set(pos, bucket);
                    }
                    for (const d of m.definitions) {
                        if (bucket.definitions.length >= 2) break;
                        const def = sanitizeDefinitionText(d?.definition);
                        if (!def || isJunkDefinition(def)) continue;
                        if (!bucket.definitions.some(x => x.definition === def)) {
                            bucket.definitions.push({
                                definition: def,
                                example: typeof d?.example === 'string' ? d.example.trim() : ''
                            });
                        }
                    }
                }
            }
            const meanings = [...byPos.values()].filter(b => b.definitions.length > 0).slice(0, 6);
            return { word: canonicalWord, ipa, meanings };
        } catch (e) {
            return null;
        }
    }

    async function fetchDatamuseFallback(word) {
        const POS_MAP = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb' };
        try {
            const res = await fetchWithTimeout(`https://api.datamuse.com/words?sp=${encodeURIComponent(word)}&md=d&max=1`, 4500);
            if (!res.ok) return [];
            const json = await res.json();
            const defs = json?.[0]?.defs;
            if (!Array.isArray(defs) || !defs.length) return [];
            const byPos = new Map();
            for (const raw of defs) {
                const tab = raw.indexOf('\t');
                if (tab < 0) continue;
                const pos = POS_MAP[raw.slice(0, tab)] || raw.slice(0, tab);
                const def = sanitizeDefinitionText(raw.slice(tab + 1));
                if (!def || isJunkDefinition(def)) continue;
                if (!byPos.has(pos)) byPos.set(pos, { pos, definitions: [] });
                const bucket = byPos.get(pos);
                if (bucket.definitions.length < 2) bucket.definitions.push({ definition: def, example: '' });
            }
            return [...byPos.values()].slice(0, 4);
        } catch (e) {
            return [];
        }
    }

    async function fetchFrenchTranslation(text) {
        // Primary: Google Translate (clean literary & idiomatic quality)
        try {
            const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=fr&dt=t&q=${encodeURIComponent(text)}`;
            const res = await fetchWithTimeout(url, 5500);
            if (res.ok) {
                const json = await res.json();
                const translated = Array.isArray(json?.[0]) ? json[0].map(p => p?.[0] || '').join('').trim() : '';
                if (translated && translated.toLowerCase() !== text.toLowerCase()) {
                    return translated;
                }
            }
        } catch (e) {}
        // Fallback: MyMemory
        try {
            const res = await fetchWithTimeout(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|fr`, 5500);
            if (!res.ok) return '';
            const json = await res.json();
            const translated = (json?.responseData?.translatedText || '').trim();
            if (!translated || /MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(translated)) return '';
            if (translated.toLowerCase() === text.toLowerCase()) return '';
            return translated;
        } catch (e) {
            return '';
        }
    }

    async function openDicoForWord(wordObj, wSpan) {
        if (!wordObj || !wSpan) return;
        const clean = cleanLookupWord(wordObj.text);
        if (!clean) return;
        // Clear transient toasts so they never overlap the mobile Dico bottom sheet
        if (toastContainer && isDicoSheetMode()) toastContainer.replaceChildren();

        // Play isolated native word audio immediately
        const gIdx = typeof wordObj._globalIndex === 'number' ? wordObj._globalIndex : -1;
        if (gIdx >= 0) {
            playWordSnippet(gIdx, wSpan);
        }

        if (activeDicoAnchor && activeDicoAnchor !== wSpan) {
            activeDicoAnchor.classList.remove('is-dico-selected');
        }
        activeDicoAnchor = wSpan;
        activeDicoAnchor.classList.add('is-dico-selected');
        activeDicoWordGlobalIdx = gIdx;
        dicoOpenedScrollTop = shadTextDisplay ? shadTextDisplay.scrollTop : 0;
        dicoOpenedAt = Date.now();

        const contextInfo = {
            posScores: inferContextPos(gIdx),
            sentence: extractSentenceAroundWord(gIdx)
        };

        const token = ++dicoRequestToken;

        // 1. Instant curated entry for contractions & core function words
        if (DICO_BUILTIN_WORDS[clean]) {
            dicoPopover?.classList.remove('hidden');
            renderDicoEntry(clean, DICO_BUILTIN_WORDS[clean], contextInfo);
            return;
        }

        // Normalize possessive "'s" (only after builtin contractions like "it's", "that's", "he's")
        const lookupKey = clean.endsWith("'s") && clean.length > 3 ? clean.slice(0, -2) : clean;
        const isInflectedVerb = /(ing|ed)$/.test(lookupKey) || (lookupKey.length > 3 && /s$/.test(lookupKey) && !/(ss|us|is|ous)$/.test(lookupKey));
        const expectsVerb = (contextInfo.posScores.verb || 0) >= 3 && isInflectedVerb;

        if (dicoWordEl) dicoWordEl.textContent = lookupKey;
        if (dicoIpaEl) { dicoIpaEl.textContent = ''; dicoIpaEl.classList.add('hidden'); }
        if (dicoBodyEl) {
            dicoBodyEl.replaceChildren();
            const loading = document.createElement('p');
            loading.className = 'dico-loading';
            loading.textContent = 'Recherche de la définition…';
            dicoBodyEl.appendChild(loading);
        }
        dicoPopover?.classList.remove('hidden');
        positionDicoPopover(wSpan);

        const cached = dicoCache[lookupKey];
        if (cached && (!expectsVerb || (cached.meanings?.some(m => m.pos === 'verb') && cached.frByPos?.verb))) {
            cached.cachedAt = Date.now();
            renderDicoEntry(lookupKey, cached, contextInfo);
            return;
        }

        const [gRes, dictRes] = await Promise.all([
            fetchGoogleDict(lookupKey),
            fetchDictionaryApi(lookupKey)
        ]);
        if (token !== dicoRequestToken) return;

        let meanings = (gRes?.meanings && gRes.meanings.length)
            ? [...gRes.meanings]
            : (dictRes?.meanings ? [...dictRes.meanings] : []);
        const frByPos = { ...(gRes?.frByPos || {}) };
        let fr = gRes?.fr || '';
        let ipa = dictRes?.ipa || '';

        // If sentence context clearly expects a verb for an -ing/-ed/-s form (e.g. "been turning", "was accused", "aims to teach")
        // and the primary entry lacks a verb meaning or a verb FR translation, supplement from the base verb lemma!
        if (expectsVerb && (!meanings.some(m => m.pos === 'verb') || !frByPos.verb)) {
            const lemmaCandidates = deriveBaseVerbCandidates(lookupKey);
            for (const lemma of lemmaCandidates) {
                const lemmaRes = await fetchGoogleDict(lemma);
                if (token !== dicoRequestToken) return;
                const verbMeaning = lemmaRes?.meanings?.find(m => m.pos === 'verb');
                if (verbMeaning || lemmaRes?.frByPos?.verb) {
                    if (verbMeaning && !meanings.some(m => m.pos === 'verb')) {
                        meanings.unshift(verbMeaning);
                    }
                    if (lemmaRes.frByPos?.verb && !frByPos.verb) {
                        frByPos.verb = lemmaRes.frByPos.verb;
                    }
                    break;
                }
            }
        }

        // Secondary fallback for adverbs/rare words (e.g. "snobbishly") when Oxford & dictionaryapi have no definitions
        if (!meanings.length) {
            const dmMeanings = await fetchDatamuseFallback(lookupKey);
            if (token !== dicoRequestToken) return;
            if (dmMeanings.length) meanings = dmMeanings;
        }

        // Fallback FR translation if Google Translate was unreachable
        if (!fr && !Object.keys(frByPos).length) {
            fr = await fetchFrenchTranslation(lookupKey);
            if (token !== dicoRequestToken) return;
        }

        const merged = {
            word: lookupKey,
            ipa,
            fr,
            frByPos,
            meanings,
            cachedAt: Date.now()
        };

        if (merged.ipa || merged.fr || Object.keys(merged.frByPos).length || merged.meanings.length) {
            dicoCache[lookupKey] = merged;
            saveJsonCache(DICO_CACHE_KEY, dicoCache, DICO_CACHE_MAX);
        }
        renderDicoEntry(lookupKey, merged, contextInfo);
    }

    if (dicoCloseBtn) dicoCloseBtn.addEventListener('click', closeDicoPopover);
    if (dicoReplayBtn) {
        dicoReplayBtn.addEventListener('click', () => {
            if (activeDicoWordGlobalIdx >= 0) {
                playWordSnippet(activeDicoWordGlobalIdx, activeDicoAnchor);
            }
        });
    }
    document.addEventListener('pointerdown', (e) => {
        if (!dicoPopover || dicoPopover.classList.contains('hidden')) return;
        if (dicoPopover.contains(e.target)) return;
        if ((userSettings.dicoMode || e.altKey) && e.target.closest?.('.word-span[data-spoken="1"]')) return;
        closeDicoPopover();
    });
    let dicoOpenedScrollTop = 0;
    let dicoOpenedAt = 0;
    shadTextDisplay?.addEventListener('scroll', () => {
        if (!dicoPopover || dicoPopover.classList.contains('hidden')) return;
        if (dicoPopover.classList.contains('is-sheet')) return; // keep bottom sheet open while user scrolls text above
        if (Date.now() - dicoOpenedAt < 250) return;
        if (Math.abs((shadTextDisplay.scrollTop || 0) - dicoOpenedScrollTop) > 12) {
            closeDicoPopover();
        }
    });

    // ========================================================
    // DATA BACKUP: JSON EXPORT / IMPORT
    // ========================================================
    function collectAllStarred() {
        const starred = {};
        try {
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (!k || !k.startsWith('diclo_starred_lesson_')) continue;
                const lessonId = k.slice('diclo_starred_lesson_'.length);
                const val = JSON.parse(localStorage.getItem(k) || '[]');
                if (Array.isArray(val) && val.length) {
                    const clean = val.filter(n => Number.isInteger(n) && n >= 0);
                    if (clean.length) starred[lessonId] = [...new Set(clean)].sort((a, b) => a - b);
                }
            }
        } catch (e) {}
        return starred;
    }

    function updateDataSummary() {
        if (!dataSummaryEl) return;
        const starred = collectAllStarred();
        const starredTotal = Object.values(starred).reduce((acc, arr) => acc + arr.length, 0);
        const trackedCount = Object.keys(progressMap).length;
        const completedCount = Object.values(progressMap).filter(p => p && p.completed).length;
        const parts = [];
        parts.push(`${starredTotal} ${starredTotal > 1 ? 'favoris' : 'favori'}`);
        parts.push(`${trackedCount} ${trackedCount > 1 ? 'textes suivis' : 'texte suivi'}`);
        if (completedCount > 0) parts.push(`${completedCount} terminé${completedCount > 1 ? 's' : ''}`);
        dataSummaryEl.textContent = parts.join(' · ');
    }

    if (btnExportData) {
        btnExportData.addEventListener('click', () => {
            const payload = {
                app: 'Diclo',
                version: 1,
                exportedAt: new Date().toISOString(),
                settings: userSettings,
                progress: progressMap,
                starred: collectAllStarred()
            };
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const dateStr = new Date().toISOString().slice(0, 10);
            const a = document.createElement('a');
            a.style.display = 'none';
            a.href = url;
            a.download = `diclo-sauvegarde-${dateStr}.json`;
            document.body.appendChild(a);
            a.click();
            URL.revokeObjectURL(url);
            a.remove();
            showToast('Sauvegarde exportée (.json)', APP_ICONS.save);
        });
    }

    if (btnImportData && importDataInput) {
        btnImportData.addEventListener('click', () => importDataInput.click());
        importDataInput.addEventListener('change', async () => {
            const file = importDataInput.files?.[0];
            importDataInput.value = '';
            if (!file) return;
            try {
                const raw = JSON.parse(await file.text());
                if (!raw || typeof raw !== 'object' || (raw.app && raw.app !== 'Diclo')) {
                    throw new Error('Format de sauvegarde Diclo non reconnu.');
                }
                let importedStarredCount = 0;
                let importedProgressCount = 0;

                if (raw.settings && typeof raw.settings === 'object' && !Array.isArray(raw.settings)) {
                    const nextSettings = { ...defaultSettings };
                    for (const key of Object.keys(defaultSettings)) {
                        if (key in raw.settings && typeof raw.settings[key] === typeof defaultSettings[key]) {
                            nextSettings[key] = raw.settings[key];
                        } else if (key === 'lastLessonKey' && (typeof raw.settings[key] === 'string' || raw.settings[key] === null)) {
                            nextSettings[key] = raw.settings[key];
                        }
                    }
                    userSettings = nextSettings;
                    saveSettings(userSettings);
                    applySavedSettings();
                }

                if (raw.progress && typeof raw.progress === 'object' && !Array.isArray(raw.progress)) {
                    for (const [id, p] of Object.entries(raw.progress)) {
                        if (!p || typeof p !== 'object') continue;
                        if (typeof p.lastSegmentIndex !== 'number' || typeof p.totalSegments !== 'number') continue;
                        progressMap[String(id)] = {
                            lastSegmentIndex: Math.max(0, Math.floor(p.lastSegmentIndex)),
                            maxSegmentIndex: Math.max(0, Math.floor(typeof p.maxSegmentIndex === 'number' ? p.maxSegmentIndex : p.lastSegmentIndex)),
                            totalSegments: Math.max(1, Math.floor(p.totalSegments)),
                            granularity: GRANULARITY_CYCLE.includes(p.granularity) ? p.granularity : 'sentence',
                            completed: Boolean(p.completed),
                            updatedAt: typeof p.updatedAt === 'number' ? p.updatedAt : Date.now(),
                            collectionId: typeof p.collectionId === 'string' ? p.collectionId : null,
                            lessonKey: typeof p.lessonKey === 'string' ? p.lessonKey : null,
                            title: typeof p.title === 'string' ? p.title : String(id)
                        };
                        importedProgressCount++;
                    }
                    saveProgressMap(progressMap);
                }

                if (raw.starred && typeof raw.starred === 'object' && !Array.isArray(raw.starred)) {
                    for (const [lessonId, list] of Object.entries(raw.starred)) {
                        if (!Array.isArray(list)) continue;
                        const clean = [...new Set(list.filter(n => Number.isInteger(n) && n >= 0))].sort((a, b) => a - b);
                        if (clean.length) {
                            try { localStorage.setItem(getStarredKey(lessonId), JSON.stringify(clean)); } catch (e) {}
                            importedStarredCount += clean.length;
                        }
                    }
                }

                updateDataSummary();
                if (currentLessonId) {
                    updateStarredCounter();
                    if (shadWords.length) { renderText(); highlightSegment(Math.max(0, shadCurrentSegmentIndex)); }
                }
                const selIdx = parseInt(librarySelect?.value, 10);
                if (!isNaN(selIdx) && libraryLessons[selIdx]) {
                    updatePreviewCard(libraryLessons[selIdx]);
                }
                const txtLbl = importedProgressCount > 1 ? 'textes' : 'texte';
                const favLbl = importedStarredCount > 1 ? 'favoris' : 'favori';
                showToast(`Sauvegarde importée (${importedProgressCount} ${txtLbl}, ${importedStarredCount} ${favLbl})`, APP_ICONS.success);
            } catch (err) {
                showToast(err.message || 'Fichier JSON invalide.', APP_ICONS.warning);
            }
        });
    }
    function copyFullTranscript() {
        if (shadWords.length > 0) {
            const fullText = shadSegments.map(s => s.text).join(' ');
            navigator.clipboard.writeText(fullText).then(() => showToast("Texte copié", APP_ICONS.clipboard))
                .catch(() => showToast("Échec de la copie", APP_ICONS.warning));
        }
    }
    if (btnCopyText) btnCopyText.addEventListener('click', copyFullTranscript);
    if (drawerCopyTextBtn) {
        drawerCopyTextBtn.addEventListener('click', () => {
            copyFullTranscript();
            closeDrawer();
        });
    }

    function formatTime(seconds) {
        if (isNaN(seconds) || !isFinite(seconds) || seconds < 0) return '0:00';
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    }

    // ========================================================
    // LIBRARY (MULTI-COLLECTIONS)
    // ========================================================
    function getCollection(colId) {
        return catalogCollections.find(c => c.id === colId) || catalogCollections[0] || null;
    }

    function formatCollectionCount(col) {
        const n = col?.lessons?.length || 0;
        const unit = n <= 1 ? (col?.unitSingular || 'texte') : (col?.unitPlural || 'textes');
        return `${n} ${unit}`;
    }

    function formatLessonBadge(lesson, col) {
        const prefix = col?.itemPrefix || 'Texte';
        return `${prefix} ${lesson.id}`;
    }

    async function resolveLessonAudioUrl(lesson) {
        if (!lesson.remoteAudioUrl) return lesson.audioUrl;
        const isLocal = location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.protocol === 'file:';
        if (!isLocal) return lesson.audioUrl;
        if (localCcInpAvailable === null) {
            try {
                const probe = await fetch(lesson.audioUrl, { method: 'HEAD' });
                localCcInpAvailable = probe.ok;
            } catch (e) {
                localCcInpAvailable = false;
            }
        }
        return localCcInpAvailable ? lesson.audioUrl : lesson.remoteAudioUrl;
    }

    function selectCollectionTab(colId, persist = true) {
        const col = getCollection(colId);
        if (!col) return;
        activeCollectionId = col.id;
        libraryLessons = col.lessons || [];

        sourceTabs.forEach(t => {
            const isActive = t.dataset.source === 'library' && t.dataset.collection === col.id;
            t.classList.toggle('active', isActive);
            t.setAttribute('aria-selected', String(isActive));
        });
        sourceLibrary?.classList.remove('hidden');
        sourceCustom?.classList.add('hidden');

        if (libraryEyebrow) libraryEyebrow.textContent = col.eyebrow || `L’ATELIER / ${col.label.toUpperCase()}`;
        if (libraryDescription) libraryDescription.textContent = col.description || 'Un sujet, quelques minutes et le temps de vous écouter.';
        if (searchCountBadge) searchCountBadge.textContent = formatCollectionCount(col);
        if (libraryPickerLabel) libraryPickerLabel.textContent = `Choisir un texte · ${col.fullTitle}`;
        if (libraryPickerTrigger) libraryPickerTrigger.setAttribute('aria-label', `Choisir un texte · ${col.fullTitle}`);
        if (libraryPicker) libraryPicker.setAttribute('aria-label', `Choisir un texte · ${col.fullTitle}`);

        populateLibrarySelect(libraryLessons);
        const savedIdx = selectedIndexByCollection[col.id];
        const idx = (typeof savedIdx === 'number' && savedIdx >= 0 && savedIdx < libraryLessons.length) ? savedIdx : 0;
        selectedIndexByCollection[col.id] = idx;

        if (libraryLessons.length > 0) {
            librarySelect.value = idx;
            updatePreviewCard(libraryLessons[idx], col);
            if (libraryPickerTrigger) libraryPickerTrigger.disabled = false;
            if (libraryStartBtn) libraryStartBtn.disabled = false;
        } else {
            if (libraryPickerTitle) libraryPickerTitle.textContent = 'Aucun texte disponible';
            if (libraryPickerTrigger) libraryPickerTrigger.disabled = true;
            if (libraryStartBtn) libraryStartBtn.disabled = true;
        }

        if (persist) {
            userSettings.lastCollectionId = col.id;
            saveSettings(userSettings);
        }
    }

    sourceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            closeLibraryPicker();
            if (tab.dataset.source === 'library') {
                selectCollectionTab(tab.dataset.collection || 'cc-inp', true);
            } else {
                sourceTabs.forEach(t => {
                    const isSelf = t === tab;
                    t.classList.toggle('active', isSelf);
                    t.setAttribute('aria-selected', String(isSelf));
                });
                sourceLibrary?.classList.add('hidden');
                sourceCustom?.classList.remove('hidden');
                if (libraryEyebrow) libraryEyebrow.textContent = 'L’ATELIER / IMPORTER';
                if (libraryDescription) libraryDescription.textContent = 'Importez votre propre audio et sa synchronisation mot à mot.';
                if (searchCountBadge) searchCountBadge.textContent = 'Audio + JSON';
            }
        });
    });

    async function initLibrary() {
        try {
            let catalog = null;
            try {
                const resp = await fetch('audio/catalog.json');
                if (resp.ok) catalog = await resp.json();
            } catch (e) {}

            if (catalog && Array.isArray(catalog.collections) && catalog.collections.length) {
                catalogCollections = catalog.collections;
            } else {
                const resp = await fetch('audio/lessons.json');
                if (!resp.ok) throw new Error("HTTP " + resp.status);
                const legacyLessons = await resp.json();
                catalogCollections = [{
                    id: 'cc-inp',
                    label: 'CC-INP',
                    fullTitle: 'Annales CC-INP 2026',
                    eyebrow: 'L’ATELIER / CC-INP',
                    description: '134 articles de presse contemporains issus du recueil officiel d’anglais oral.',
                    itemPrefix: 'Texte',
                    unitSingular: 'texte',
                    unitPlural: 'textes',
                    emblem: 'cc-inp',
                    lessons: legacyLessons.map(l => ({
                        ...l,
                        key: `cc-inp:${l.id}`,
                        storageId: String(l.id),
                        collection: 'cc-inp',
                        accent: 'UK / US',
                        source: 'Annales CC-INP 2026',
                    }))
                }];
            }

            let initialColId = userSettings.lastCollectionId || 'cc-inp';
            let col = getCollection(initialColId);
            if (!col || !col.lessons.length) col = catalogCollections.find(c => c.lessons.length) || catalogCollections[0];
            initialColId = col.id;

            let initialIdx = 0;
            if (userSettings.lastLessonKey) {
                const found = col.lessons.findIndex(l => l.key === userSettings.lastLessonKey);
                if (found >= 0) initialIdx = found;
            } else if (col.id === 'cc-inp' && userSettings.lastLessonIndex && userSettings.lastLessonIndex < col.lessons.length) {
                initialIdx = userSettings.lastLessonIndex;
            }
            selectedIndexByCollection[initialColId] = initialIdx;
            selectCollectionTab(initialColId, false);
        } catch (e) {
            console.warn("Bibliothèque indisponible:", e);
            if (librarySelect) librarySelect.innerHTML = '<option value="">⚠️ Ouvrir en serveur local</option>';
            if (libraryPickerTitle) libraryPickerTitle.textContent = 'Bibliothèque indisponible';
            if (libraryStartBtn) libraryStartBtn.disabled = true;
        }
    }

    function populateLibrarySelect(lessons) {
        if (!librarySelect) return;
        librarySelect.innerHTML = '';
        lessons.forEach((l, i) => {
            const opt = document.createElement('option');
            opt.value = i;
            opt.textContent = `${l.id}. ${l.title} (${l.duration})`;
            librarySelect.appendChild(opt);
        });
    }

    function updatePreviewCard(lesson, col = getCollection(activeCollectionId)) {
        if (!lesson) return;
        if (previewNum) {
            const colLabel = col?.label || 'CC-INP';
            const badge = formatLessonBadge(lesson, col);
            previewNum.textContent = badge.toLowerCase().startsWith(colLabel.toLowerCase())
                ? `${colLabel} · N° ${lesson.id}`
                : `${colLabel} · ${badge}`;
        }
        if (previewTitle) previewTitle.textContent = lesson.title;
        if (previewSpeaker) {
            const speakerParts = [];
            if (lesson.speaker) speakerParts.push(lesson.speaker);
            if (lesson.year) speakerParts.push(String(lesson.year));
            const speakerLine = speakerParts.join(' · ');
            previewSpeaker.textContent = speakerLine;
            previewSpeaker.classList.toggle('hidden', !speakerLine);
        }
        if (previewDuration) previewDuration.textContent = lesson.duration;
        if (previewWords) previewWords.textContent = `${lesson.wordsCount} mots`;
        if (previewAccent) {
            const hasAccent = Boolean(lesson.accent);
            previewAccent.textContent = lesson.accent || '';
            previewAccent.classList.toggle('hidden', !hasAccent);
            if (previewAccentSep) previewAccentSep.classList.toggle('hidden', !hasAccent);
        }
        if (previewSource) {
            const srcParts = [];
            if (lesson.source) srcParts.push(lesson.source);
            if (lesson.license && col?.id !== 'cc-inp') srcParts.push(lesson.license);
            previewSource.textContent = srcParts.join(' · ') || col?.label || 'CC-INP';
        }
        if (libraryPickerTitle) libraryPickerTitle.textContent = `${lesson.id}. ${lesson.title} (${lesson.duration})`;

        // Update progress bar & start/resume CTA
        const storageId = lesson.storageId || String(lesson.id);
        const prog = getLessonProgress(storageId);
        const hasResume = Boolean(prog && !prog.completed && (prog.lastSegmentIndex || 0) > 0);
        if (previewProgressWrap && previewProgressLabel && previewProgressPct && previewProgressFill) {
            if (prog) {
                const pct = getProgressPercent(prog);
                previewProgressWrap.classList.remove('hidden');
                previewProgressWrap.classList.toggle('is-completed', Boolean(prog.completed));
                previewProgressLabel.textContent = prog.completed
                    ? 'Terminé'
                    : `En cours · Segment ${(prog.lastSegmentIndex || 0) + 1} / ${prog.totalSegments || '—'}`;
                previewProgressPct.textContent = prog.completed ? '100%' : `${pct}%`;
                previewProgressFill.style.width = `${pct}%`;
            } else {
                previewProgressWrap.classList.add('hidden');
                previewProgressWrap.classList.remove('is-completed');
                previewProgressFill.style.width = '0%';
            }
        }
        if (libraryStartBtn && !libraryStartBtn.disabled) {
            if (hasResume) {
                libraryStartBtn.textContent = `Reprendre (segment ${(prog.lastSegmentIndex || 0) + 1} / ${prog.totalSegments})`;
            } else if (prog?.completed) {
                libraryStartBtn.textContent = 'Réviser ce texte';
            } else {
                libraryStartBtn.textContent = "Commencer l'entraînement";
            }
        }
        if (libraryRestartBtn) {
            libraryRestartBtn.classList.toggle('hidden', !hasResume);
        }
        updateResumeBanner(lesson);
    }

    let pendingResumeTarget = null;
    function updateResumeBanner(currentPreviewLesson = null) {
        if (!resumeBanner || !resumeBannerTitle || !resumeBannerMeta) return;
        const latest = getLatestInProgressEntry(currentPreviewLesson?.key || null);
        pendingResumeTarget = latest;
        if (!latest) {
            resumeBanner.classList.add('hidden');
            return;
        }
        const pct = getProgressPercent(latest.prog);
        resumeBannerTitle.textContent = latest.lesson.title;
        resumeBannerMeta.textContent = `${latest.col.label} · Segment ${(latest.prog.lastSegmentIndex || 0) + 1} / ${latest.prog.totalSegments} (${pct}%)`;
        resumeBanner.classList.remove('hidden');
    }

    if (resumeBannerBtn) {
        resumeBannerBtn.addEventListener('click', () => {
            if (!pendingResumeTarget) return;
            loadLibraryLesson(pendingResumeTarget.index, pendingResumeTarget.col.id, { resume: true });
        });
    }

    if (librarySelect) {
        librarySelect.addEventListener('change', () => {
            const idx = parseInt(librarySelect.value, 10);
            if (!isNaN(idx) && libraryLessons[idx]) {
                selectedIndexByCollection[activeCollectionId] = idx;
                updatePreviewCard(libraryLessons[idx]);
            }
        });
    }

    librarySearch?.addEventListener('input', () => {
        clearSearchBtn?.classList.toggle('hidden', !librarySearch.value);
        renderLibraryChoices();
    });

    function resetSearch() {
        if (librarySearch) librarySearch.value = '';
        if (clearSearchBtn) clearSearchBtn.classList.add('hidden');
        renderLibraryChoices();
    }

    if (clearSearchBtn) clearSearchBtn.addEventListener('click', resetSearch);

    if (btnRandomLesson) {
        btnRandomLesson.addEventListener('click', () => {
            if (!libraryLessons.length) return;
            const randIdx = Math.floor(Math.random() * libraryLessons.length);
            closeLibraryPicker();
            resetSearch();
            selectedIndexByCollection[activeCollectionId] = randIdx;
            if (librarySelect) librarySelect.value = randIdx;
            updatePreviewCard(libraryLessons[randIdx]);
        });
    }

    function closeLibraryPicker(restoreFocus = false) {
        libraryPicker?.classList.add('hidden');
        libraryPickerTrigger?.setAttribute('aria-expanded', 'false');
        if (restoreFocus) libraryPickerTrigger?.focus();
    }
    function renderLibraryChoices() {
        renderLessonChoiceList(
            libraryPickerList,
            libraryLessons,
            librarySearch?.value || '',
            parseInt(librarySelect.value, 10),
            index => {
                selectedIndexByCollection[activeCollectionId] = index;
                librarySelect.value = index;
                updatePreviewCard(libraryLessons[index]);
                closeLibraryPicker(true);
            },
            'Sélectionné',
            activeCollectionId !== 'cc-inp'
        );
    }
    function positionLibraryPicker() {
        const rect = libraryPickerTrigger.getBoundingClientRect();
        const viewportTop = window.visualViewport?.offsetTop || 0;
        const viewportHeight = window.visualViewport?.height || window.innerHeight;
        const bottomSpace = viewportTop + viewportHeight - rect.bottom - 16;
        const topSpace = rect.top - viewportTop - 16;
        const below = bottomSpace >= 220 || bottomSpace >= topSpace;
        const height = Math.min(440, below ? bottomSpace : topSpace);
        libraryPicker.style.left = `${Math.max(12, rect.left)}px`;
        libraryPicker.style.width = `${Math.min(rect.width, innerWidth - 24)}px`;
        libraryPicker.style.top = below ? `${rect.bottom + 8}px` : 'auto';
        libraryPicker.style.bottom = below ? 'auto' : `${innerHeight - rect.top + 8}px`;
        libraryPicker.style.maxHeight = `${Math.max(120, height)}px`;
    }
    libraryPickerTrigger?.addEventListener('click', () => {
        if (!libraryPicker.classList.contains('hidden')) { closeLibraryPicker(); return; }
        closeLessonSwitcher();
        resetSearch();
        positionLibraryPicker();
        libraryPicker.classList.remove('hidden');
        libraryPickerTrigger.setAttribute('aria-expanded', 'true');
        // No autofocus on touch: keep the full list visible before typing.
        if (!matchMedia('(pointer: coarse)').matches) librarySearch.focus({ preventScroll: true });
    });
    libraryPicker?.addEventListener('keydown', e => handleLessonPickerKeydown(e, libraryPickerList, () => closeLibraryPicker(true)));
    document.addEventListener('pointerdown', e => {
        if (!libraryPicker?.contains(e.target) && !libraryPickerTrigger?.contains(e.target)) closeLibraryPicker();
    });
    document.addEventListener('focusin', e => {
        if (!libraryPicker?.contains(e.target) && !libraryPickerTrigger?.contains(e.target)) closeLibraryPicker();
    });
    function repositionOpenLibraryPicker() {
        if (libraryPicker && !libraryPicker.classList.contains('hidden')) positionLibraryPicker();
    }
    window.addEventListener('resize', repositionOpenLibraryPicker);
    window.visualViewport?.addEventListener('resize', repositionOpenLibraryPicker);
    window.visualViewport?.addEventListener('scroll', repositionOpenLibraryPicker);
    window.addEventListener('scroll', e => {
        if (!libraryPicker?.contains(e.target)) repositionOpenLibraryPicker();
    }, true);

    // ========================================================
    // LOAD LESSON
    // ========================================================
    function showPlayer() {
        closeLibraryPicker();
        viewLibrary.classList.add('hidden');
        viewPlayer.classList.remove('hidden');
        // Mark hidden controls bar visible for keyboard shortcut checks
        shadControlsBar.classList.remove('hidden');
        document.body.classList.add('training-active');
        window.scrollTo({ top: 0, behavior: 'instant' });
        try {
            if (window.matchMedia('(pointer: coarse)').matches && !localStorage.getItem('diclo_touch_hint_v1')) {
                localStorage.setItem('diclo_touch_hint_v1', '1');
                setTimeout(() => {
                    if (document.body.classList.contains('training-active')) {
                        showToast('Astuce : appui long sur un mot pour l’écouter', APP_ICONS.speaker);
                    }
                }, 700);
            }
        } catch (e) {}
    }

    function showLibrary() {
        closeLessonSwitcher();
        closeDicoPopover();
        lessonLoadGeneration++;
        if (libraryStartBtn) { libraryStartBtn.disabled = false; libraryStartBtn.textContent = "Commencer l'entraînement"; }
        stopShadowing();
        handleMicToggle(false, { silent: true });
        resetComparison();
        userAudio?.pause();
        viewPlayer.classList.add('hidden');
        viewLibrary.classList.remove('hidden');
        shadControlsBar.classList.add('hidden');
        if (shadTextDisplay) shadTextDisplay.innerHTML = '';
        document.body.classList.remove('training-active');
        const selIdx = parseInt(librarySelect?.value, 10);
        if (!isNaN(selIdx) && libraryLessons[selIdx]) {
            updatePreviewCard(libraryLessons[selIdx]);
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
    }

    async function loadLibraryLesson(index, colId = activeCollectionId, options = {}) {
        const col = getCollection(colId);
        const lessons = col?.lessons || [];
        if (index < 0 || index >= lessons.length) return;
        const lesson = lessons[index];
        const request = ++lessonLoadGeneration;
        closeDicoPopover();

        if (libraryStartBtn) { libraryStartBtn.disabled = true; libraryStartBtn.textContent = "Chargement…"; }
        if (lessonSwitcherFeedback) {
            lessonSwitcherFeedback.textContent = 'Chargement du texte…';
            lessonSwitcherFeedback.classList.remove('hidden');
        }

        try {
            const [res, resolvedAudioUrl] = await Promise.all([
                fetch(lesson.jsonUrl),
                resolveLessonAudioUrl(lesson),
            ]);
            if (!res.ok) throw new Error("Échec du chargement JSON.");
            const words = await res.json();
            if (request !== lessonLoadGeneration) return;
            // Commit only after the new text is available; opening/searching
            // the selector (or a failed request) leaves the session untouched.
            stopShadowing();
            resetComparison();
            shadAudio.pause();
            shadAudio.currentTime = 0;
            shadWords = words;
            playingCollectionId = col.id;
            playingLessons = lessons;
            currentLesson = lesson;
            currentLessonIndex = index;
            currentLessonId = lesson.storageId || String(lesson.id);
            selectedIndexByCollection[col.id] = index;
            if (activeCollectionId !== col.id) {
                selectCollectionTab(col.id, false);
            } else if (librarySelect) {
                librarySelect.value = index;
                updatePreviewCard(lesson, col);
            }
            userSettings.lastCollectionId = col.id;
            userSettings.lastLessonKey = lesson.key;
            if (col.id === 'cc-inp') userSettings.lastLessonIndex = index;
            saveSettings(userSettings);
            filterOnlyStarred = false;
            closeLessonSwitcher(true);
            shadAudio.src = resolvedAudioUrl;
            shadAudio.load(); // Reinitialize the audio element properly
            shadAudio.playbackRate = userSettings.speed;
            preloadLessonAudioBuffer(resolvedAudioUrl, request);
            buildSegments(); renderText();

            if (activeLessonNum) activeLessonNum.textContent = `${col.label} · ${lesson.id}`;
            if (activeLessonTitle) activeLessonTitle.textContent = lesson.title;
            if (prevLessonBtn) prevLessonBtn.disabled = (index === 0);
            if (nextLessonBtn) nextLessonBtn.disabled = (index === lessons.length - 1);

            const savedProg = options.resume ? getLessonProgress(currentLessonId) : null;
            const startSegIndex = (savedProg && !savedProg.completed && (savedProg.lastSegmentIndex || 0) > 0)
                ? resolveResumeSegmentIndex(savedProg, shadSegments.length)
                : 0;

            updateStarredCounter();
            showPlayer();

            setStatusReady();
            segmentTotalDisplay.textContent = shadSegments.length;
            shadCurrentSegmentIndex = startSegIndex;
            segmentCurrentDisplay.textContent = String(startSegIndex + 1);
            shadAudio.addEventListener('loadedmetadata', () => {
                if (startSegIndex > 0 && shadSegments[startSegIndex]) {
                    try { shadAudio.currentTime = shadSegments[startSegIndex].start; } catch (e) {}
                }
                updateTimelineUI();
            }, { once: true });
            highlightSegment(startSegIndex);
            if (startSegIndex > 0) {
                showToast(`Reprise au segment ${startSegIndex + 1} / ${shadSegments.length}`, APP_ICONS.info);
            }
        } catch (err) {
            if (request !== lessonLoadGeneration) return;
            if (lessonSwitcherFeedback) {
                lessonSwitcherFeedback.textContent = 'Texte indisponible. Votre séance actuelle est conservée.';
                lessonSwitcherFeedback.classList.remove('hidden');
            }
            showToast("Texte indisponible. Réessayez.", APP_ICONS.warning);
        } finally {
            if (request === lessonLoadGeneration && libraryStartBtn) {
                libraryStartBtn.disabled = false;
                const selIdx = parseInt(librarySelect?.value, 10);
                if (!isNaN(selIdx) && libraryLessons[selIdx]) updatePreviewCard(libraryLessons[selIdx]);
                else libraryStartBtn.textContent = "Commencer l'entraînement";
            }
        }
    }

    function closeLessonSwitcher(restoreFocus = false) {
        lessonSwitcher?.classList.add('hidden');
        lessonSwitcherTrigger?.setAttribute('aria-expanded', 'false');
        if (restoreFocus) lessonSwitcherTrigger?.focus();
    }

    function renderLessonChoiceList(list, lessons, search, selectedIndex, onChoose, selectedLabel, showSubtitle = false) {
        if (!list) return;
        const query = search.toLocaleLowerCase().trim();
        list.replaceChildren();
        lessons.forEach((lesson, index) => {
            const haystack = `${lesson.id} ${lesson.title} ${lesson.speaker || ''} ${lesson.accent || ''} ${lesson.source || ''}`.toLocaleLowerCase();
            if (query && !haystack.includes(query)) return;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'lesson-choice';
            button.dataset.lessonIndex = index;
            button.setAttribute('aria-current', String(index === selectedIndex));
            const number = document.createElement('span');
            number.className = 'lesson-choice-number';
            number.textContent = String(lesson.id).padStart(2, '0');
            const body = document.createElement('span');
            body.className = 'lesson-choice-body';
            const title = document.createElement('span');
            title.className = 'lesson-choice-title';
            title.textContent = lesson.title;
            body.appendChild(title);
            if (showSubtitle && (lesson.speaker || lesson.accent)) {
                const sub = document.createElement('span');
                sub.className = 'lesson-choice-sub';
                sub.textContent = [lesson.speaker, lesson.accent].filter(Boolean).join(' · ');
                body.appendChild(sub);
            }
            const meta = document.createElement('span');
            meta.className = 'lesson-choice-meta';
            const prog = getLessonProgress(lesson.storageId || String(lesson.id));
            if (prog) {
                const pill = document.createElement('span');
                pill.className = 'lesson-progress-pill' + (prog.completed ? ' is-done' : '');
                pill.textContent = prog.completed ? '✓' : `${getProgressPercent(prog)}%`;
                pill.title = prog.completed ? 'Texte terminé' : `Progression : ${getProgressPercent(prog)}%`;
                meta.appendChild(pill);
            }
            const metaText = document.createElement('span');
            metaText.textContent = index === selectedIndex ? selectedLabel : lesson.duration;
            meta.appendChild(metaText);
            button.append(number, body, meta);
            button.addEventListener('click', () => onChoose(index));
            list.append(button);
        });
        if (!list.childElementCount) {
            const empty = document.createElement('p');
            empty.className = 'lesson-switcher-feedback';
            empty.textContent = lessons.length ? 'Aucun texte ne correspond.' : 'Bibliothèque indisponible. Vous pouvez importer un texte.';
            list.append(empty);
        }
        list.scrollTop = 0;
    }

    function renderSwitcherCollections() {
        if (!lessonSwitcherCollections) return;
        lessonSwitcherCollections.replaceChildren();
        catalogCollections.forEach(col => {
            if (!col.lessons || !col.lessons.length) return;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'lesson-switcher-col-btn';
            btn.setAttribute('role', 'tab');
            const isActive = col.id === switcherCollectionId;
            btn.classList.toggle('active', isActive);
            btn.setAttribute('aria-selected', String(isActive));
            btn.textContent = col.label;
            btn.addEventListener('click', () => {
                switcherCollectionId = col.id;
                renderSwitcherCollections();
                renderLessonChoices();
            });
            lessonSwitcherCollections.appendChild(btn);
        });
        const col = getCollection(switcherCollectionId);
        if (lessonSwitcherLabel && col) {
            lessonSwitcherLabel.textContent = `Choisir un texte · ${col.fullTitle}`;
        }
    }

    function renderLessonChoices() {
        const col = getCollection(switcherCollectionId);
        const lessons = col?.lessons || [];
        const selectedIdx = (switcherCollectionId === playingCollectionId && currentLesson) ? currentLessonIndex : -1;
        renderLessonChoiceList(
            lessonSwitcherList,
            lessons,
            lessonSwitcherSearch?.value || '',
            selectedIdx,
            index => {
                if (switcherCollectionId === playingCollectionId && index === currentLessonIndex) {
                    lessonLoadGeneration++;
                    if (libraryStartBtn) { libraryStartBtn.disabled = false; libraryStartBtn.textContent = "Commencer l'entraînement"; }
                    closeLessonSwitcher(true);
                } else {
                    loadLibraryLesson(index, switcherCollectionId);
                }
            },
            'En cours',
            switcherCollectionId !== 'cc-inp'
        );
    }
    function handleLessonPickerKeydown(e, list, close) {
        if (e.key === 'Escape') {
            e.preventDefault(); e.stopPropagation(); close();
        } else if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
            e.preventDefault(); e.stopPropagation();
            const choices = [...list.querySelectorAll('button')];
            if (!choices.length) return;
            const index = choices.indexOf(document.activeElement);
            choices[(index + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length].focus();
        }
    }
    lessonSwitcherTrigger?.addEventListener('click', () => {
        if (!lessonSwitcher.classList.contains('hidden')) { closeLessonSwitcher(); return; }
        switcherCollectionId = playingCollectionId || activeCollectionId || 'cc-inp';
        lessonSwitcherSearch.value = '';
        lessonSwitcherFeedback.classList.add('hidden');
        renderSwitcherCollections();
        renderLessonChoices();
        lessonSwitcher.classList.remove('hidden');
        lessonSwitcherTrigger.setAttribute('aria-expanded', 'true');
        lessonSwitcherSearch.focus({ preventScroll: true });
    });
    lessonSwitcherSearch?.addEventListener('input', renderLessonChoices);
    lessonSwitcher?.addEventListener('keydown', e => handleLessonPickerKeydown(e, lessonSwitcherList, () => closeLessonSwitcher(true)));
    document.addEventListener('pointerdown', e => {
        if (!lessonSwitcher?.contains(e.target) && !lessonSwitcherTrigger?.contains(e.target)) closeLessonSwitcher();
    });
    document.addEventListener('focusin', e => {
        if (!lessonSwitcher?.contains(e.target) && !lessonSwitcherTrigger?.contains(e.target)) closeLessonSwitcher();
    });
    document.getElementById('lesson-switcher-import')?.addEventListener('click', showLibrary);

    if (libraryStartBtn) {
        libraryStartBtn.addEventListener('click', () => {
            const selectedIdx = parseInt(librarySelect.value, 10);
            if (!isNaN(selectedIdx)) loadLibraryLesson(selectedIdx, activeCollectionId, { resume: true });
        });
    }
    if (libraryRestartBtn) {
        libraryRestartBtn.addEventListener('click', () => {
            const selectedIdx = parseInt(librarySelect.value, 10);
            if (!isNaN(selectedIdx)) loadLibraryLesson(selectedIdx, activeCollectionId, { resume: false });
        });
    }

    // Custom upload
    if (shadLoadBtn) {
        shadLoadBtn.addEventListener('click', async () => {
            if (!shadAudioInput.files.length || !shadJsonInput.files.length) {
                alert("Sélectionnez le fichier audio ET le JSON.");
                return;
            }
            stopShadowing();
            lessonLoadGeneration++;
            closeLessonSwitcher();
            resetComparison();
            shadAudio.pause();
            shadAudio.currentTime = 0;
            const customUrl = URL.createObjectURL(shadAudioInput.files[0]);
            shadAudio.src = customUrl;
            shadAudio.load();
            shadAudio.playbackRate = userSettings.speed;
            preloadLessonAudioBuffer(customUrl, lessonLoadGeneration);
            try {
                shadWords = JSON.parse(await shadJsonInput.files[0].text());
                currentLesson = null;
                currentLessonIndex = -1;
                currentLessonId = 'custom_' + shadAudioInput.files[0].name;
                filterOnlyStarred = false;
                buildSegments(); renderText();
                if (activeLessonNum) activeLessonNum.textContent = "Import";
                if (activeLessonTitle) activeLessonTitle.textContent = shadAudioInput.files[0].name;
                if (prevLessonBtn) prevLessonBtn.disabled = true;
                if (nextLessonBtn) nextLessonBtn.disabled = true;
                showPlayer();
                setStatusReady();
                segmentTotalDisplay.textContent = shadSegments.length;
                shadAudio.addEventListener('loadedmetadata', updateTimelineUI, { once: true });
                shadCurrentSegmentIndex = 0;
                segmentCurrentDisplay.textContent = '1';
                highlightSegment(0);
                updateStarredCounter();
                showToast("Fichier importé", APP_ICONS.folder);
            } catch (e) { alert("Erreur JSON."); }
        });
    }

    // Nav
    if (prevLessonBtn) prevLessonBtn.addEventListener('click', () => { if (currentLessonIndex > 0) loadLibraryLesson(currentLessonIndex - 1, playingCollectionId); });
    if (nextLessonBtn) nextLessonBtn.addEventListener('click', () => { if (currentLessonIndex >= 0 && currentLessonIndex < playingLessons.length - 1) loadLibraryLesson(currentLessonIndex + 1, playingCollectionId); });
    if (changeLessonBtn) changeLessonBtn.addEventListener('click', showLibrary);

    // ========================================================
    // SEGMENTATION & RENDERING
    // ========================================================
    function isSpokenWord(w) {
        if (!w || !w.text) return false;
        if (typeof w.start !== 'number' || typeof w.end !== 'number' || w.end <= w.start) return false;
        return /[a-zA-Z0-9\u00C0-\u024F]/.test(w.text);
    }

    function getWordPlaybackBounds(globalIdx) {
        const w = shadWords[globalIdx];
        if (!w) return { start: 0, end: 0 };
        let prevEnd = 0;
        for (let j = globalIdx - 1; j >= 0; j--) {
            if (isSpokenWord(shadWords[j])) { prevEnd = shadWords[j].end; break; }
        }
        let nextStart = null;
        for (let j = globalIdx + 1; j < shadWords.length; j++) {
            if (isSpokenWord(shadWords[j])) { nextStart = shadWords[j].start; break; }
        }
        const gapBefore = Math.max(0, w.start - prevEnd);
        const gapAfter = nextStart !== null ? Math.max(0, nextStart - w.end) : 0.05;
        const preRoll = Math.min(0.03, gapBefore * 0.8);
        const postRoll = Math.min(0.025, gapAfter * 0.7);
        const maxDur = lessonAudioBuffer?.duration || (Number.isFinite(shadAudio?.duration) ? shadAudio.duration : null);
        const start = Math.max(0, w.start - preRoll);
        let end = w.end + postRoll;
        if (nextStart !== null) end = Math.min(end, nextStart);
        if (maxDur !== null) end = Math.min(end, maxDur);
        if (end < start + 0.03) end = Math.min(maxDur ?? (start + 0.03), start + 0.03);
        return { start, end };
    }

    function getSegmentWordBounds(seg) {
        if (!seg || !seg.words || !seg.words.length) return { start: seg?.start || 0, end: seg?.end || 0 };
        const spokenIndices = seg.words
            .filter(w => isSpokenWord(w) && typeof w._globalIndex === 'number')
            .map(w => w._globalIndex);
        if (!spokenIndices.length) return { start: seg.start, end: seg.end };
        const firstBounds = getWordPlaybackBounds(spokenIndices[0]);
        const lastBounds = getWordPlaybackBounds(spokenIndices[spokenIndices.length - 1]);
        return { start: firstBounds.start, end: Math.max(firstBounds.end, lastBounds.end) };
    }

    function buildSegments() {
        shadSegments = [];
        const gran = userSettings.granularity;
        let currentSeg = { text: "", start: -1, end: -1, words: [] };
        for (let i = 0; i < shadWords.length; i++) {
            const w = shadWords[i];
            w._globalIndex = i;
            const spoken = isSpokenWord(w);
            if (spoken) {
                if (currentSeg.start === -1) currentSeg.start = w.start;
                currentSeg.end = w.end;
            }
            currentSeg.words.push(w);
            currentSeg.text += (currentSeg.text ? " " : "") + w.text;

            let cut = false;
            if (gran === 'word') {
                // Ne jamais isoler un tiret '–' ou '[…]' en segment autonome de 0s
                if (spoken) cut = true;
            } else if (gran === 'comma') {
                if (/[.,;!?]/.test(w.text) && currentSeg.start !== -1) cut = true;
            } else {
                if (/[.!?]/.test(w.text) && currentSeg.start !== -1) cut = true;
            }

            if (cut) {
                shadSegments.push({ ...currentSeg, originalIndex: shadSegments.length });
                currentSeg = { text: "", start: -1, end: -1, words: [] };
            }
        }
        if (currentSeg.words.length > 0) {
            if (currentSeg.start === -1 && shadSegments.length > 0) {
                // Rattacher les tokens non prononcés de fin (ex: '[…]' ou '–') au dernier segment
                const last = shadSegments[shadSegments.length - 1];
                last.words.push(...currentSeg.words);
                last.text += " " + currentSeg.text;
            } else {
                if (currentSeg.start === -1) {
                    currentSeg.start = currentSeg.words[0].start || 0;
                    currentSeg.end = currentSeg.words[currentSeg.words.length - 1].end || currentSeg.start;
                }
                shadSegments.push({ ...currentSeg, originalIndex: shadSegments.length });
            }
        }
    }

    let suppressWordClickUntil = 0;

    function bindTouchWordLongPress(wSpan, wordObj) {
        let pressVisualTimer = null;
        let longPressTimer = null;
        let startX = 0;
        let startY = 0;
        let activePointerId = null;

        const clearTimers = () => {
            if (pressVisualTimer) { clearTimeout(pressVisualTimer); pressVisualTimer = null; }
            if (longPressTimer) { clearTimeout(longPressTimer); longPressTimer = null; }
            wSpan.classList.remove('is-long-pressing');
            activePointerId = null;
        };

        wSpan.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
            clearTimers();
            activePointerId = e.pointerId;
            startX = e.clientX;
            startY = e.clientY;
            pressVisualTimer = setTimeout(() => {
                wSpan.classList.add('is-long-pressing');
            }, 85);
            longPressTimer = setTimeout(() => {
                suppressWordClickUntil = Date.now() + 500;
                clearTimers();
                try { navigator.vibrate?.(15); } catch (err) {}
                playWordSnippet(wordObj._globalIndex, wSpan);
            }, 340);
        });

        wSpan.addEventListener('pointermove', (e) => {
            if (activePointerId !== e.pointerId) return;
            if (Math.hypot(e.clientX - startX, e.clientY - startY) > 10) {
                clearTimers();
            }
        });

        wSpan.addEventListener('pointerup', (e) => {
            if (activePointerId === e.pointerId) clearTimers();
        });
        wSpan.addEventListener('pointercancel', clearTimers);
        wSpan.addEventListener('pointerleave', (e) => {
            if (activePointerId === e.pointerId) clearTimers();
        });
    }

    function renderText() {
        shadTextDisplay.innerHTML = '';
        const starredList = getStarredSegments(currentLessonId);
        if (filterOnlyStarred && !starredList.length) {
            const empty = document.createElement('p');
            empty.className = 'favorites-empty';
            empty.textContent = 'Aucun passage favori. Désactivez le filtre, puis marquez un passage avec l’étoile.';
            shadTextDisplay.append(empty);
            return;
        }
        shadSegments.forEach((seg, i) => {
            const isStarred = starredList.includes(i);
            if (filterOnlyStarred && !isStarred) return;
            const span = document.createElement('span');
            span.className = 'segment-span future';
            span.setAttribute('role', 'button');
            span.setAttribute('tabindex', '0');
            span.setAttribute('aria-label', `Segment ${i + 1}`);
            if (isStarred) span.classList.add('is-starred');
            span.dataset.index = i;
            seg.words.forEach((w, wIdx) => {
                const wSpan = document.createElement('span');
                wSpan.className = 'word-span';
                wSpan.textContent = w.text + ' ';
                wSpan.dataset.start = w.start;
                wSpan.dataset.end = w.end;
                wSpan.dataset.wordIndex = wIdx;
                if (isSpokenWord(w)) {
                    wSpan.dataset.spoken = '1';
                    wSpan.title = `Clic droit : écouter « ${w.text} » · Alt+clic : dico`;
                    bindTouchWordLongPress(wSpan, w);
                    wSpan.addEventListener('mousedown', (e) => {
                        if (e.button === 2) e.preventDefault();
                    });
                    wSpan.addEventListener('click', (e) => {
                        if (Date.now() < suppressWordClickUntil) {
                            e.preventDefault();
                            e.stopPropagation();
                            return;
                        }
                        if (!userSettings.dicoMode && !e.altKey) return;
                        e.preventDefault();
                        e.stopPropagation();
                        openDicoForWord(w, wSpan);
                    });
                    wSpan.addEventListener('contextmenu', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (Date.now() < suppressWordClickUntil) return;
                        if (document.activeElement?.classList?.contains('segment-span')) {
                            document.activeElement.blur();
                        }
                        playWordSnippet(w._globalIndex, wSpan);
                    });
                }
                span.appendChild(wSpan);
            });
            span.addEventListener('mousedown', (e) => {
                if (e.button === 2) e.preventDefault();
            });
            span.addEventListener('click', (e) => {
                if (Date.now() < suppressWordClickUntil) {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }
                jumpToSegment(i);
                if (e.detail > 0) span.blur();
            });
            span.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); jumpToSegment(i); } });
            shadTextDisplay.appendChild(span);
        });
    }

    // ========================================================
    // WEB AUDIO SAMPLE-ACCURATE ENGINE (mots isolés & mode Mots)
    // ========================================================
    let playbackAudioCtx = null;
    let lessonAudioBuffer = null;
    let lessonAudioBufferPromise = null;
    let lessonAudioBufferGen = 0;
    let activeSnippetSource = null;
    let activeSegmentSource = null;

    function getPlaybackAudioCtx() {
        if (!playbackAudioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (Ctx) playbackAudioCtx = new Ctx();
        }
        return playbackAudioCtx;
    }

    function stopBufferSource(src) {
        if (!src) return;
        try { src.onended = null; src.stop(); } catch (e) {}
        try { src.disconnect(); } catch (e) {}
    }

    function preloadLessonAudioBuffer(url, gen) {
        lessonAudioBufferGen = gen;
        lessonAudioBuffer = null;
        lessonAudioBufferPromise = null;
        const ctx = getPlaybackAudioCtx();
        if (!ctx || !url) return;
        const promise = fetch(url)
            .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.arrayBuffer(); })
            .then(arr => ctx.decodeAudioData(arr))
            .then(buf => {
                if (gen === lessonAudioBufferGen) {
                    lessonAudioBuffer = buf;
                    return buf;
                }
                return null;
            })
            .catch(() => null);
        lessonAudioBufferPromise = promise;
    }

    async function getReadyAudioBuffer() {
        if (lessonAudioBuffer) return lessonAudioBuffer;
        if (lessonAudioBufferPromise) {
            try { return await lessonAudioBufferPromise; } catch (e) { return null; }
        }
        return null;
    }

    async function playBufferSlice(buffer, startSec, endSec, speed, onEnded) {
        const ctx = getPlaybackAudioCtx();
        if (!ctx || !buffer) return null;
        if (ctx.state === 'suspended') {
            try { await ctx.resume(); } catch (e) {}
        }
        const rate = Math.max(0.5, Math.min(2.0, parseFloat(speed) || 1.0));
        const safeStart = Math.max(0, Math.min(startSec, Math.max(0, buffer.duration - 0.01)));
        const bufDuration = Math.max(0.03, Math.min(endSec, buffer.duration) - safeStart);
        const wallDuration = bufDuration / rate;

        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.playbackRate.value = rate;

        const gain = ctx.createGain();
        const now = ctx.currentTime;
        const fadeIn = Math.min(0.008, wallDuration * 0.2);
        const fadeOut = Math.min(0.014, wallDuration * 0.25);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(1.0, now + fadeIn);
        gain.gain.setValueAtTime(1.0, Math.max(now + fadeIn, now + wallDuration - fadeOut));
        gain.gain.linearRampToValueAtTime(0.0001, now + wallDuration);

        source.connect(gain);
        gain.connect(ctx.destination);
        source.onended = () => {
            try { gain.disconnect(); } catch (e) {}
            if (onEnded) onEnded();
        };
        source.start(now, safeStart, bufDuration);
        return { source, startedAt: now, safeStart, bufDuration, rate };
    }

    let wordSnippetRaf = null;
    let wordSnippetToken = 0;
    let activeSnippetEl = null;

    function stopWordSnippet(pauseAudio = false) {
        wordSnippetToken++;
        if (wordSnippetRaf) {
            cancelAnimationFrame(wordSnippetRaf);
            wordSnippetRaf = null;
        }
        if (activeSnippetSource) {
            stopBufferSource(activeSnippetSource);
            activeSnippetSource = null;
        }
        if (activeSnippetEl) {
            activeSnippetEl.classList.remove('is-playing-snippet');
            activeSnippetEl = null;
        }
        if (pauseAudio && shadAudio && !shadIsPlaying) {
            shadAudio.pause();
        }
    }

    async function playWordSnippet(globalIdx, wSpan) {
        if (!shadAudio) return;
        const bounds = getWordPlaybackBounds(globalIdx);
        if (bounds.end <= bounds.start) return;
        if (shadIsPlaying) stopShadowing();
        stopComparisonPlayback({ resetStatus: true });
        stopWordSnippet(true);
        const token = ++wordSnippetToken;
        if (wSpan) {
            activeSnippetEl = wSpan;
            wSpan.classList.add('is-playing-snippet');
        }
        const speed = parseFloat(userSettings.speed) || 1.0;

        // Voie prioritaire : Web Audio API (précision à l'échantillon près, zéro débordement sur le mot suivant)
        const buffer = await getReadyAudioBuffer();
        if (token !== wordSnippetToken) return;
        if (buffer) {
            const handle = await playBufferSlice(buffer, bounds.start, bounds.end, speed, () => {
                if (token === wordSnippetToken) {
                    activeSnippetSource = null;
                    stopWordSnippet(false);
                }
            });
            if (token !== wordSnippetToken) {
                if (handle) stopBufferSource(handle.source);
                return;
            }
            if (handle) {
                activeSnippetSource = handle.source;
                return;
            }
        }

        // Repli HTMLAudioElement uniquement si le buffer Web Audio n'est pas disponible
        const playStart = bounds.start;
        const playEnd = bounds.end;

        const checkSnippetEnd = () => {
            if (token !== wordSnippetToken) return;
            if (shadAudio.paused || shadAudio.seeking) {
                if (shadAudio.ended) { stopWordSnippet(false); return; }
                wordSnippetRaf = requestAnimationFrame(checkSnippetEnd);
                return;
            }
            if (shadAudio.currentTime < playStart - 0.08) {
                wordSnippetRaf = requestAnimationFrame(checkSnippetEnd);
                return;
            }
            if (shadAudio.ended || shadAudio.currentTime >= playEnd) {
                shadAudio.pause();
                stopWordSnippet(false);
                return;
            }
            wordSnippetRaf = requestAnimationFrame(checkSnippetEnd);
        };

        const runSnippet = async () => {
            if (token !== wordSnippetToken) return;
            try {
                shadAudio.playbackRate = speed;
                shadAudio.currentTime = playStart;
                const seekApplied = Math.abs(shadAudio.currentTime - playStart) <= 0.08;
                const playPromise = shadAudio.play();
                if (seekApplied) wordSnippetRaf = requestAnimationFrame(checkSnippetEnd);
                await playPromise;
                if (token !== wordSnippetToken) return;
                if (shadAudio.currentTime < playStart - 0.08 || (!seekApplied && shadAudio.currentTime > playEnd + 0.08)) {
                    shadAudio.currentTime = playStart;
                }
                if (!seekApplied) wordSnippetRaf = requestAnimationFrame(checkSnippetEnd);
            } catch (e) {
                if (token === wordSnippetToken) stopWordSnippet(false);
            }
        };

        if (shadAudio.readyState >= 1) runSnippet();
        else shadAudio.addEventListener('loadedmetadata', runSnippet, { once: true });
    }

    function updateActiveWordHighlight(segmentIndex, currentTime) {
        if (userSettings.highlightWord === false) return;
        const seg = shadSegments[segmentIndex];
        if (!seg || !seg.words) return;
        // Prefer the latest-started word when source timestamps overlap.
        let activeWordIdx = -1;
        for (let i = seg.words.length - 1; i >= 0; i--) {
            const word = seg.words[i];
            if (currentTime >= word.start && currentTime < word.end) {
                activeWordIdx = i;
                break;
            }
        }
        // A clock correction must not briefly reactivate an earlier word.
        // An intentional jump/replay resets this marker in highlightSegment.
        if (activeWordIdx >= 0 && activeWordIdx < lastHighlightPosition) return;
        if (activeWordIdx >= 0) lastHighlightPosition = activeWordIdx;
        if (activeWordIdx === lastActiveWordIdx) return;
        lastActiveWordIdx = activeWordIdx;
        const currentSegEl = document.querySelector(`.segment-span[data-index="${segmentIndex}"]`);
        if (!currentSegEl) return;
        currentSegEl.querySelectorAll('.word-span').forEach((wEl, idx) => {
            wEl.classList.toggle('is-active-word', idx === activeWordIdx);
        });
    }

    function updateSpeakingWordHighlight(segmentIndex, virtualTime, isRecording = false) {
        if (!userSettings.highlightWordSpeaking) return;
        const seg = shadSegments[segmentIndex];
        if (!seg || !seg.words) return;

        let activeWordIdx = -1;
        if (virtualTime < seg.end) {
            for (let i = seg.words.length - 1; i >= 0; i--) {
                const word = seg.words[i];
                if (!isSpokenWord(word)) continue;
                if (virtualTime >= word.start && virtualTime < word.end) {
                    activeWordIdx = i;
                    break;
                }
            }
            // Bridge tiny WhisperX inter-word quantization gaps (<= 140ms) for smooth pacing,
            // while preserving genuine pauses (commas, breaths, sentence transitions).
            if (activeWordIdx === -1) {
                for (let i = 0; i < seg.words.length; i++) {
                    const word = seg.words[i];
                    if (!isSpokenWord(word)) continue;
                    if (virtualTime < word.end) break;
                    let nextSpoken = null;
                    for (let j = i + 1; j < seg.words.length; j++) {
                        if (isSpokenWord(seg.words[j])) { nextSpoken = seg.words[j]; break; }
                    }
                    if (nextSpoken && virtualTime < nextSpoken.start && (nextSpoken.start - word.end) <= 0.14) {
                        activeWordIdx = i;
                        break;
                    }
                }
            }
        }

        if (activeWordIdx >= 0 && activeWordIdx < lastHighlightPosition) return;
        if (activeWordIdx >= 0) lastHighlightPosition = activeWordIdx;
        if (activeWordIdx === lastActiveWordIdx) return;
        lastActiveWordIdx = activeWordIdx;

        const currentSegEl = document.querySelector(`.segment-span[data-index="${segmentIndex}"]`);
        if (!currentSegEl) return;
        currentSegEl.querySelectorAll('.word-span').forEach((wEl, idx) => {
            const isCurrent = idx === activeWordIdx;
            wEl.classList.toggle('is-speaking-word', isCurrent);
            wEl.classList.toggle('is-recording-word', isCurrent && isRecording);
        });
    }

    function clearActiveWordHighlight() {
        document.querySelectorAll('.word-span.is-active-word, .word-span.is-speaking-word, .word-span.is-recording-word').forEach(el => {
            el.classList.remove('is-active-word', 'is-speaking-word', 'is-recording-word');
        });
        lastActiveWordIdx = -1;
        lastHighlightPosition = -1;
    }

    function updateStarredCounter() {
        const list = getStarredSegments(currentLessonId);
        [filterStarredCount, toolbarStarredCount].forEach(el => { if (el) el.textContent = list.length; });
        const isStarred = list.includes(shadCurrentSegmentIndex);
        [starCurrentBtn, toolbarStarBtn].forEach(button => {
            if (!button) return;
            button.classList.toggle('is-starred', isStarred);
            button.setAttribute('aria-pressed', String(isStarred));
            const label = isStarred ? 'Retirer le passage des favoris' : 'Ajouter le passage aux favoris';
            button.setAttribute('aria-label', label);
            button.title = label;
            const icon = button.querySelector('.star-icon');
            if (icon) icon.innerHTML = isStarred ? APP_ICONS.starFilled : APP_ICONS.starOutline;
        });
        [filterStarredBtn, toolbarFilterBtn].forEach(button => {
            if (!button) return;
            button.classList.toggle('active', filterOnlyStarred);
            button.setAttribute('aria-pressed', String(filterOnlyStarred));
            const label = filterOnlyStarred ? 'Afficher tous les passages' : `Afficher uniquement les favoris (${list.length})`;
            button.setAttribute('aria-label', label);
            button.title = label;
        });
        const filterIcon = toolbarFilterBtn?.querySelector('.favorite-filter-icon');
        if (filterIcon) filterIcon.innerHTML = APP_ICONS.starFilled;
        // Mobile star
        if (mobileStarBtn) {
            const icon = mobileStarBtn.querySelector('.star-icon');
            if (icon) icon.innerHTML = isStarred ? APP_ICONS.starFilled : APP_ICONS.starOutline;
        }
    }

    function handleStarClick() {
        if (shadCurrentSegmentIndex >= 0 && currentLessonId) {
            toggleStarredSegment(currentLessonId, shadCurrentSegmentIndex);
            updateStarredCounter();
            const currentEl = document.querySelector(`.segment-span[data-index="${shadCurrentSegmentIndex}"]`);
            if (currentEl) {
                currentEl.classList.toggle('is-starred', getStarredSegments(currentLessonId).includes(shadCurrentSegmentIndex));
            }
            if (filterOnlyStarred) { renderText(); highlightSegment(shadCurrentSegmentIndex); }
        }
    }

    if (starCurrentBtn) starCurrentBtn.addEventListener('click', handleStarClick);
    if (mobileStarBtn) mobileStarBtn.addEventListener('click', handleStarClick);
    if (toolbarStarBtn) toolbarStarBtn.addEventListener('click', handleStarClick);

    [filterStarredBtn, toolbarFilterBtn].forEach(button => {
        button?.addEventListener('click', () => {
            filterOnlyStarred = !filterOnlyStarred;
            renderText(); highlightSegment(shadCurrentSegmentIndex);
        });
    });

    function highlightSegment(index) {
        clearActiveWordHighlight();
        let targetElement = null;
        document.querySelectorAll('.segment-span').forEach(el => {
            const elIdx = parseInt(el.dataset.index, 10);
            el.classList.remove('active', 'past', 'future');
            if (elIdx < index) el.classList.add('past');
            else if (elIdx === index) { el.classList.add('active'); targetElement = el; }
            else el.classList.add('future');
        });
        if (targetElement && shadTextDisplay) {
            const containerRect = shadTextDisplay.getBoundingClientRect();
            const elRect = targetElement.getBoundingClientRect();
            const relativeTop = elRect.top - containerRect.top + shadTextDisplay.scrollTop;
            const targetScrollTop = Math.max(0, relativeTop - (containerRect.height / 2) + (elRect.height / 2));
            shadTextDisplay.scrollTo({ top: targetScrollTop, behavior: 'smooth' });
        }
        segmentCurrentDisplay.textContent = index + 1;
        updateStarredCounter();
        updateTimelineUI();
    }

    // ========================================================
    // TIMELINE
    // ========================================================
    function updateTimelineUI() {
        const cur = shadAudio.currentTime;
        let dur = shadAudio.duration;
        if ((!dur || isNaN(dur) || !isFinite(dur)) && currentLesson) {
            dur = currentLesson.durationSec || 0;
        }
        timeCurrentDisplay.textContent = formatTime(cur);
        timeTotalDisplay.textContent = formatTime(dur);
        if (dur > 0) {
            const percent = Math.min(100, Math.max(0, (cur / dur) * 100));
            timelineProgress.style.width = percent + '%';
            timelineThumb.style.left = percent + '%';
            if (timelineTrack) timelineTrack.setAttribute('aria-valuenow', Math.round(percent));
        }
    }

    if (timelineTrack) {
        timelineTrack.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' && shadAudio.duration > 0) { e.preventDefault(); shadAudio.currentTime = Math.max(0, shadAudio.currentTime - 5); updateTimelineUI(); }
            if (e.key === 'ArrowRight' && shadAudio.duration > 0) { e.preventDefault(); shadAudio.currentTime = Math.min(shadAudio.duration, shadAudio.currentTime + 5); updateTimelineUI(); }
        });
    }

    if (timelineContainer) {
        timelineContainer.addEventListener('click', (e) => {
            const rect = timelineTrack.getBoundingClientRect();
            const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
            if (shadAudio.duration > 0) {
                const targetTime = ratio * shadAudio.duration;
                shadAudio.currentTime = targetTime;
                let match = 0;
                for (let i = 0; i < shadSegments.length; i++) {
                    if (targetTime >= shadSegments[i].start && targetTime <= shadSegments[i].end) { match = i; break; }
                    if (targetTime > shadSegments[i].end) match = i;
                }
                jumpToSegment(match);
            }
        });
    }

    function startTimeUpdater() { stopTimeUpdater(); timeUpdateInterval = setInterval(updateTimelineUI, 200); }
    function stopTimeUpdater() { if (timeUpdateInterval) { clearInterval(timeUpdateInterval); timeUpdateInterval = null; } }

    // ========================================================
    // PLAYBACK
    // ========================================================
    function setStatusReady() {
        if (shadStatus) {
            shadStatus.className = 'status-bar';
            shadStatusText.textContent = 'Prêt';
            if (statusIcon) statusIcon.innerHTML = APP_ICONS.headphones;
            shadProgress.style.width = '0%';
            countdownTimer.classList.add('hidden');
        }
    }

    function updatePlayButtonUI(playing) {
        // Desktop
        if (playing) {
            playBtnLabel.textContent = 'Pause';
            playIcon.classList.add('hidden');
            pauseIcon.classList.remove('hidden');
            shadPlayBtn.classList.add('is-playing');
        } else {
            playBtnLabel.textContent = 'Démarrer';
            playIcon.classList.remove('hidden');
            pauseIcon.classList.add('hidden');
            shadPlayBtn.classList.remove('is-playing');
        }
        // Mobile
        if (mobilePlayBtn) {
            if (playing) {
                mobilePlayIcon.classList.add('hidden');
                mobilePauseIcon.classList.remove('hidden');
                mobilePlayBtn.classList.add('is-playing');
            } else {
                mobilePlayIcon.classList.remove('hidden');
                mobilePauseIcon.classList.add('hidden');
                mobilePlayBtn.classList.remove('is-playing');
            }
        }
    }

    function handlePlayClick() {
        if (shadIsPlaying) {
            stopShadowing();
        } else {
            if (shadCurrentSegmentIndex === -1) shadCurrentSegmentIndex = 0;
            initBeepContext();
            startShadowing();
        }
    }

    shadPlayBtn.addEventListener('click', handlePlayClick);
    if (mobilePlayBtn) mobilePlayBtn.addEventListener('click', handlePlayClick);

    // Segment navigation
    function handlePrevSeg() { if (shadCurrentSegmentIndex > 0) jumpToSegment(shadCurrentSegmentIndex - 1); }
    function handleNextSeg() { if (shadCurrentSegmentIndex < shadSegments.length - 1) jumpToSegment(shadCurrentSegmentIndex + 1); }
    function handleReplaySeg() { if (shadCurrentSegmentIndex >= 0) jumpToSegment(shadCurrentSegmentIndex); }

    if (prevSegBtn) prevSegBtn.addEventListener('click', handlePrevSeg);
    if (nextSegBtn) nextSegBtn.addEventListener('click', handleNextSeg);
    if (replaySegBtn) replaySegBtn.addEventListener('click', handleReplaySeg);
    if (mobilePrevSeg) mobilePrevSeg.addEventListener('click', handlePrevSeg);
    if (mobileNextSeg) mobileNextSeg.addEventListener('click', handleNextSeg);
    if (mobileReplaySeg) mobileReplaySeg.addEventListener('click', handleReplaySeg);

    function jumpToSegment(index) {
        closeDicoPopover();
        if (lastRecordedSegmentIndex !== -1 && index !== lastRecordedSegmentIndex) {
            resetComparison();
        }
        shadCurrentSegmentIndex = index;
        segmentLoopCounter = 0;
        if (index > 0 || getLessonProgress(currentLessonId)) {
            recordLessonProgress(index);
        }
        if (shadIsPlaying) { stopShadowing(); startShadowing(); }
        else highlightSegment(index);
    }

    function stopShadowing({ keepRecording = false, statusLabel = 'En pause', statusIconSvg = APP_ICONS.pause } = {}) {
        stopWordSnippet(false);
        if (activeSegmentSource) {
            stopBufferSource(activeSegmentSource);
            activeSegmentSource = null;
        }
        playbackGeneration++;
        shadIsPlaying = false;
        updatePlayButtonUI(false);
        shadAudio.pause();
        cancelAnimationFrame(shadAnimFrame);
        stopTimeUpdater();
        if (!keepRecording) {
            stopRecording({ discard: true });
            stopComparisonPlayback({ resetStatus: true });
        } else {
            activeRecordingFinishFn = null;
            if (btnFinishRecording) btnFinishRecording.classList.add('hidden');
        }
        clearActiveWordHighlight();
        if (shadStatus) {
            shadStatus.className = 'status-bar';
            shadStatusText.textContent = statusLabel;
            if (statusIcon) statusIcon.innerHTML = statusIconSvg;
            shadProgress.style.width = '0%';
            countdownTimer.classList.add('hidden');
        }
    }

    function startShadowing() {
        stopWordSnippet(false);
        stopComparisonPlayback({ resetStatus: true });
        if (isMicEnabled() && comparisonCard && !comparisonCard.classList.contains('hidden')) {
            resetComparison();
        }
        if (shadCurrentSegmentIndex >= shadSegments.length) shadCurrentSegmentIndex = 0;
        shadIsPlaying = true;
        updatePlayButtonUI(true);
        shadAudio.playbackRate = parseFloat(userSettings.speed);
        startTimeUpdater();
        playSegment(shadCurrentSegmentIndex);
    }

    function getNextSegmentIndex(fromIndex) {
        if (!filterOnlyStarred) return fromIndex + 1;
        const starred = getStarredSegments(currentLessonId);
        for (let i = fromIndex + 1; i < shadSegments.length; i++) {
            if (starred.includes(i)) return i;
        }
        return shadSegments.length;
    }

    function playSegment(index) {
        if (!shadIsPlaying) return;
        if (activeSegmentSource) {
            stopBufferSource(activeSegmentSource);
            activeSegmentSource = null;
        }
        const generation = ++playbackGeneration;
        cancelAnimationFrame(shadAnimFrame);
        if (index >= shadSegments.length) {
            recordLessonProgress(Math.max(0, shadSegments.length - 1), { completed: true });
            stopShadowing();
            shadStatusText.textContent = "Terminé ! Bravo";
            if (statusIcon) statusIcon.innerHTML = APP_ICONS.trophy;
            shadStatus.className = "status-bar state-done";
            showToast("Leçon terminée", APP_ICONS.success);
            return;
        }
        recordLessonProgress(index);
        const seg = shadSegments[index];
        const isWordMode = userSettings.granularity === 'word';
        const wordBounds = isWordMode ? getSegmentWordBounds(seg) : null;
        const playStart = isWordMode ? wordBounds.start : seg.start;
        const getPlayEnd = () => {
            const rawEnd = isWordMode ? wordBounds.end : seg.end;
            return Number.isFinite(shadAudio.duration) ? Math.min(shadAudio.duration, rawEnd) : rawEnd;
        };
        highlightSegment(index);

        shadStatus.className = "status-bar state-listening";
        shadStatusText.textContent = "Écoutez…";
        if (statusIcon) statusIcon.innerHTML = APP_ICONS.headphones;
        shadProgress.style.width = '0%';
        countdownTimer.classList.add('hidden');

        const finishListening = () => {
            if (!shadIsPlaying || generation !== playbackGeneration) return;
            clearActiveWordHighlight();
            shadAudio.pause();
            if (activeSegmentSource) {
                stopBufferSource(activeSegmentSource);
                activeSegmentSource = null;
            }
            const isAutoPause = isMicEnabled() || (autoPauseToggle && autoPauseToggle.checked) || (drawerAutoPause && drawerAutoPause.checked);
            if (isAutoPause) {
                doPausePhase(seg, index, generation);
            } else {
                const isAutoNext = isAutoNextActive();
                if (!isAutoNext) {
                    stopShadowing();
                } else {
                    shadCurrentSegmentIndex = getNextSegmentIndex(index);
                    playSegment(shadCurrentSegmentIndex);
                }
            }
        };

        // En mode Mots, utiliser Web Audio API pour un découpage exact à l'échantillon près
        if (isWordMode) {
            (async () => {
                const buffer = await getReadyAudioBuffer();
                if (!shadIsPlaying || generation !== playbackGeneration) return;
                if (buffer) {
                    const speed = parseFloat(userSettings.speed) || 1.0;
                    const endSec = Math.min(buffer.duration, wordBounds.end);
                    if (shadAudio.readyState >= 1) shadAudio.currentTime = playStart;
                    updateTimelineUI();
                    updateActiveWordHighlight(index, seg.start);
                    const handle = await playBufferSlice(buffer, playStart, endSec, speed, () => {
                        if (generation === playbackGeneration) {
                            activeSegmentSource = null;
                            finishListening();
                        }
                    });
                    if (!shadIsPlaying || generation !== playbackGeneration) {
                        if (handle) stopBufferSource(handle.source);
                        return;
                    }
                    if (handle) {
                        activeSegmentSource = handle.source;
                        return;
                    }
                }
                // Repli HTMLAudioElement si le buffer Web Audio n'est pas disponible
                runHtmlAudioPlayback();
            })();
            return;
        }

        function runHtmlAudioPlayback() {
            const checkEnd = () => {
                if (!shadIsPlaying || generation !== playbackGeneration) return;
                if (shadAudio.paused || shadAudio.seeking || shadAudio.currentTime < playStart - 0.08) {
                    shadAnimFrame = requestAnimationFrame(checkEnd);
                    return;
                }
                updateTimelineUI();
                updateActiveWordHighlight(index, shadAudio.currentTime);
                if (shadAudio.ended || shadAudio.currentTime >= getPlayEnd()) {
                    finishListening();
                } else {
                    shadAnimFrame = requestAnimationFrame(checkEnd);
                }
            };
            let started = false;
            const doPlay = async () => {
                if (!shadIsPlaying || generation !== playbackGeneration || started) return;
                started = true;
                try {
                    shadAudio.currentTime = playStart;
                    const seekApplied = Math.abs(shadAudio.currentTime - playStart) <= 0.08;
                    const playPromise = shadAudio.play();
                    if (seekApplied) shadAnimFrame = requestAnimationFrame(checkEnd);
                    await playPromise;
                    if (!shadIsPlaying || generation !== playbackGeneration) return;
                    if (shadAudio.currentTime < playStart - 0.08 || (!seekApplied && shadAudio.currentTime > getPlayEnd() + 0.08)) {
                        shadAudio.currentTime = playStart;
                    }
                    if (!seekApplied) shadAnimFrame = requestAnimationFrame(checkEnd);
                } catch (error) {
                    if (generation !== playbackGeneration) return;
                    stopShadowing();
                    shadStatusText.textContent = 'Lecture impossible. Réessayez.';
                }
            };
            if (shadAudio.readyState >= 1) doPlay();
            else shadAudio.addEventListener('loadedmetadata', doPlay, { once: true });
        }

        runHtmlAudioPlayback();
    }

    function doPausePhase(seg, index, generation) {
        if (!shadIsPlaying || generation !== playbackGeneration) return;
        const prepTime = parseFloat(userSettings.prepTime) * 1000;
        if (prepTime > 0) {
            shadStatus.className = "status-bar state-prep";
            shadStatusText.textContent = "Préparez-vous…";
            if (statusIcon) statusIcon.innerHTML = APP_ICONS.hourglass;
            countdownTimer.classList.remove('hidden');
            const prepStart = performance.now();
            const animatePrep = () => {
                if (!shadIsPlaying || generation !== playbackGeneration) return;
                const elapsed = performance.now() - prepStart;
                countdownTimer.textContent = Math.max(0, (prepTime - elapsed) / 1000).toFixed(1) + 's';
                if (elapsed >= prepTime) doSpeakingPhase(seg, index, generation);
                else shadAnimFrame = requestAnimationFrame(animatePrep);
            };
            shadAnimFrame = requestAnimationFrame(animatePrep);
        } else {
            doSpeakingPhase(seg, index, generation);
        }
    }

    function doSpeakingPhase(seg, index, generation) {
        if (!shadIsPlaying || generation !== playbackGeneration) return;
        clearActiveWordHighlight();
        playBeep();
        const isRecording = isMicEnabled();
        if (isRecording) {
            startRecording(index, generation);
            shadStatus.className = "status-bar state-recording";
            shadStatusText.textContent = "À vous ! (Enregistrement)";
            if (statusIcon) statusIcon.innerHTML = APP_ICONS.mic;
            if (btnFinishRecording) btnFinishRecording.classList.remove('hidden');
        } else {
            shadStatus.className = "status-bar state-speaking";
            shadStatusText.textContent = "À vous !";
            if (statusIcon) statusIcon.innerHTML = APP_ICONS.speaker;
            if (btnFinishRecording) btnFinishRecording.classList.add('hidden');
        }
        countdownTimer.classList.remove('hidden');
        const mult = parseFloat(userSettings.pauseMult);
        const segSpan = Math.max(0.05, seg.end - seg.start);
        const duration = Math.max(1.0, segSpan * mult);
        const speed = parseFloat(userSettings.speed) || 1.0;
        const speakingPaceSec = Math.min(segSpan / speed, duration);
        const pauseStartTime = performance.now();
        const pauseDurationMs = duration * 1000;

        const finishRecordingNow = () => {
            if (!shadIsPlaying || generation !== playbackGeneration || !isMicEnabled()) return;
            cancelAnimationFrame(shadAnimFrame);
            clearActiveWordHighlight();
            stopRecording({ discard: false });
            shadProgress.style.width = '0%';
            countdownTimer.classList.add('hidden');
            stopShadowing({
                keepRecording: true,
                statusLabel: 'Enregistrement prêt — comparez votre voix',
                statusIconSvg: APP_ICONS.mic
            });
        };
        activeRecordingFinishFn = isRecording ? finishRecordingNow : null;

        const updateProgress = () => {
            if (!shadIsPlaying || generation !== playbackGeneration) return;
            const elapsed = performance.now() - pauseStartTime;
            shadProgress.style.width = Math.min(100, (elapsed / pauseDurationMs) * 100) + '%';
            countdownTimer.textContent = Math.max(0, (pauseDurationMs - elapsed) / 1000).toFixed(1) + 's';
            if (userSettings.highlightWordSpeaking) {
                const virtualTime = seg.start + ((elapsed / 1000) / speakingPaceSec) * segSpan;
                updateSpeakingWordHighlight(index, virtualTime, isRecording);
            }
            if (elapsed < pauseDurationMs) {
                shadAnimFrame = requestAnimationFrame(updateProgress);
            } else {
                clearActiveWordHighlight();
                if (isRecording) {
                    finishRecordingNow();
                    return;
                }
                shadProgress.style.width = '0%';
                countdownTimer.classList.add('hidden');
                segmentLoopCounter++;
                let shouldRepeat = false;
                if (loopMode === -1) shouldRepeat = true;
                else if (loopMode > 1 && segmentLoopCounter < loopMode) shouldRepeat = true;
                if (shouldRepeat) {
                    playSegment(index);
                } else {
                    segmentLoopCounter = 0;
                    const isAutoNext = isAutoNextActive();
                    if (!isAutoNext) {
                        stopShadowing();
                    } else {
                        shadCurrentSegmentIndex = getNextSegmentIndex(index);
                        playSegment(shadCurrentSegmentIndex);
                    }
                }
            }
        };
        shadAnimFrame = requestAnimationFrame(updateProgress);
    }

    // ========================================================
    // KEYBOARD SHORTCUTS
    // ========================================================
    document.addEventListener('keydown', (e) => {
        if (e.defaultPrevented || lessonSwitcher?.contains(e.target) || e.target === lessonSwitcherTrigger ||
            libraryPicker?.contains(e.target) || e.target === libraryPickerTrigger) return;
        if (['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;

        if (e.key === '?' || (e.shiftKey && e.code === 'Slash')) {
            e.preventDefault();
            shortcutsModal.classList.contains('hidden') ? openModal(shortcutsModal) : closeModal(shortcutsModal);
            return;
        }

        if (e.code === 'Escape') {
            if (dicoPopover && !dicoPopover.classList.contains('hidden')) { closeDicoPopover(); return; }
            if (settingsDrawer && settingsDrawer.classList.contains('open')) { closeDrawer(); return; }
            if (settingsModal && !settingsModal.classList.contains('hidden')) { closeModal(settingsModal); return; }
            if (!shortcutsModal.classList.contains('hidden')) { closeModal(shortcutsModal); return; }
            if (shadIsPlaying) { stopShadowing(); return; }
            if (comparisonCard && !comparisonCard.classList.contains('hidden')) { resetComparison(); return; }
            return;
        }

        const shadPanel = document.getElementById('panel-shadowing');
        if (!shadPanel.classList.contains('active')) return;
        if (shadControlsBar.classList.contains('hidden')) return;

        switch (e.code) {
            case 'Space':
                e.preventDefault();
                handlePlayClick();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                handlePrevSeg();
                break;
            case 'ArrowRight':
                e.preventDefault();
                handleNextSeg();
                break;
            case 'ArrowUp':
                e.preventDefault();
                if (currentLessonIndex > 0) loadLibraryLesson(currentLessonIndex - 1, playingCollectionId);
                break;
            case 'ArrowDown':
                e.preventDefault();
                if (currentLessonIndex >= 0 && currentLessonIndex < playingLessons.length - 1) loadLibraryLesson(currentLessonIndex + 1, playingCollectionId);
                break;
            case 'KeyR':
                e.preventDefault();
                if (dicoPopover && !dicoPopover.classList.contains('hidden') && activeDicoWordGlobalIdx >= 0) {
                    playWordSnippet(activeDicoWordGlobalIdx, activeDicoAnchor);
                } else {
                    handleReplaySeg();
                }
                break;
            case 'KeyS':
                e.preventDefault();
                handleStarClick();
                break;
            case 'KeyH':
                e.preventDefault();
                const newHide = !(hideTextToggle && hideTextToggle.checked);
                syncHideText(newHide);
                userSettings.hideText = newHide;
                saveSettings(userSettings);
                break;
            case 'KeyL':
                e.preventDefault();
                cycleLoopMode();
                break;
            case 'KeyM':
                e.preventDefault();
                handleMicToggle(!isMicEnabled());
                break;
            case 'KeyD':
                e.preventDefault();
                toggleDicoMode();
                break;
            case 'KeyO':
                if (comparisonCard && !comparisonCard.classList.contains('hidden')) {
                    e.preventDefault();
                    compPlayOriginalBtn?.click();
                }
                break;
            case 'KeyV':
                if (comparisonCard && !comparisonCard.classList.contains('hidden')) {
                    e.preventDefault();
                    compPlayUserBtn?.click();
                }
                break;
            case 'Equal':
            case 'NumpadAdd':
                e.preventDefault();
                setPlaybackSpeed(parseFloat(userSettings.speed) + 0.1);
                break;
            case 'Minus':
            case 'NumpadSubtract':
                e.preventDefault();
                setPlaybackSpeed(parseFloat(userSettings.speed) - 0.1);
                break;
        }
    });

    // Prevent double-click / double-tap zoom on buttons and interactive controls
    document.addEventListener('dblclick', (e) => {
        if (e.target.closest('button, .mobile-bar-btn, .dc-btn, .btn, [role="button"], a, input, select')) {
            e.preventDefault();
        }
    }, { passive: false });

    // ========================================================
    // INIT
    // ========================================================
    applySavedSettings();
    initLibrary();
    window.addEventListener('pagehide', () => {
        recordingGeneration++;
        releaseMicrophone();
        userAudio?.pause();
        if (lastUserAudioBlobUrl) URL.revokeObjectURL(lastUserAudioBlobUrl);
    });
});
