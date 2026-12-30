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
        beep: false,
        micRecord: false,
        fontFamily: 'font-sans',
        fontSize: 'size-md',
        textAlign: 'align-left',
        focusMode: false,
        granularity: 'sentence',
        lastLessonIndex: 0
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
            return { ...defaultSettings, ...parsed };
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
    const previewNum = document.getElementById('preview-lesson-num');
    const previewTitle = document.getElementById('preview-lesson-title');
    const previewDuration = document.getElementById('preview-lesson-duration');
    const previewWords = document.getElementById('preview-lesson-words');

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
    const GRANULARITY_CYCLE = ['sentence', 'comma', 'word'];
    const GRANULARITY_LABELS = { sentence: 'Phrases', comma: 'Virgules', word: 'Mots' };
    const drawerLoopPills = document.querySelectorAll('#drawer-loop-pills .loop-pill');
    const drawerAutoPause = document.getElementById('drawer-auto-pause');
    const drawerAutoNext = document.getElementById('drawer-auto-next');
    const drawerHideText = document.getElementById('drawer-hide-text');
    const drawerHighlightWord = document.getElementById('drawer-highlight-word');
    const drawerBeep = document.getElementById('drawer-beep');
    const drawerMic = document.getElementById('drawer-mic');

    // Status & Feedback
    const shadStatus = document.getElementById('shadowing-status');
    const statusIcon = document.getElementById('status-icon');
    const shadStatusText = document.getElementById('shadowing-status-text');
    const countdownTimer = document.getElementById('countdown-timer');
    const comparisonCard = document.getElementById('comparison-card');
    const compSegmentLabel = document.getElementById('comp-segment-label');
    const compPlayOriginalBtn = document.getElementById('comp-play-original');
    const compPlayUserBtn = document.getElementById('comp-play-user');
    const compRetrySegBtn = document.getElementById('comp-retry-seg');
    const shadProgress = document.getElementById('shadowing-progress');

    // Text Display
    const textAreaCard = document.getElementById('text-area-card');
    const shadTextDisplay = document.getElementById('shadowing-text');
    const btnFontDecrease = document.getElementById('btn-font-decrease');
    const btnFontIncrease = document.getElementById('btn-font-increase');
    const btnToggleFocus = document.getElementById('btn-toggle-focus');
    const btnCopyText = document.getElementById('btn-copy-text');

    // Audio elements
    const shadAudio = document.getElementById('shadowing-audio-player');
    const userAudio = document.getElementById('user-audio-player');

    // Upload
    const shadAudioInput = document.getElementById('shadowing-audio');
    const shadJsonInput = document.getElementById('shadowing-json');
    const shadLoadBtn = document.getElementById('shadowing-load');

    // The old invisible container ref for backward compat with keyboard shortcuts check
    const shadControlsBar = document.getElementById('shadowing-controls-bar');

    // ========================================================
    // SHADOWING STATE
    // ========================================================
    let libraryLessons = [];
    let currentLessonIndex = -1;
    let currentLessonId = null;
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
    let microphoneRequest = null;
    let microphoneEpoch = 0;
    let recordingGeneration = 0;
    let comparisonPlaybackToken = 0;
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
        stopRecording();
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

    function resetComparison() {
        recordingGeneration++;
        comparisonPlaybackToken++;
        stopRecording();
        if (userAudio) { userAudio.pause(); userAudio.removeAttribute('src'); userAudio.load(); }
        if (lastUserAudioBlobUrl) URL.revokeObjectURL(lastUserAudioBlobUrl);
        lastUserAudioBlobUrl = null;
        lastOriginalSegmentSlice = null;
        lastRecordedSegmentIndex = -1;
        comparisonCard?.classList.add('hidden');
    }

    async function startRecording(segmentIndex, playback = playbackGeneration) {
        if (!isMicEnabled()) return;
        isRecordingIntended = true;
        try {
            const stream = await ensureMicrophone();
            if (!stream || !isRecordingIntended || !shadIsPlaying || playback !== playbackGeneration) return;
            const generation = recordingGeneration;
            const originalSlice = { start: shadSegments[segmentIndex].start, end: shadSegments[segmentIndex].end };
            const chunks = [];
            const mimeType = (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported('audio/webm;codecs=opus'))
                ? 'audio/webm;codecs=opus'
                : ((typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported('audio/webm')) ? 'audio/webm'
                : ((typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported('audio/mp4')) ? 'audio/mp4' : ''));
            const recorder = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
            mediaRecorder = recorder;
            recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
            recorder.onstop = () => {
                if (generation !== recordingGeneration) return;
                const blob = new Blob(chunks, { type: recorder.mimeType || mimeType || 'audio/webm' });
                if (!blob.size) { setMicFeedback('Aucun son enregistré. Activez le micro puis réessayez.', 'error'); return; }
                if (lastUserAudioBlobUrl) URL.revokeObjectURL(lastUserAudioBlobUrl);
                lastUserAudioBlobUrl = URL.createObjectURL(blob);
                if (userAudio) { userAudio.src = lastUserAudioBlobUrl; userAudio.load(); }
                lastOriginalSegmentSlice = originalSlice;
                if (comparisonCard && compSegmentLabel) {
                    lastRecordedSegmentIndex = segmentIndex;
                    compSegmentLabel.textContent = `Segment ${segmentIndex + 1}`;
                    comparisonCard.classList.remove('hidden');
                    if (compAudioStatus) compAudioStatus.textContent = 'Prêt à réécouter';
                    setMicFeedback('');
                }
            };
            recorder.start();
            setMicFeedback('Enregistrement en cours. Répétez à voix haute.');
        } catch (err) {
            console.warn("Micro:", err);
            syncMicToggle(false);
            userSettings.micRecord = false;
            saveSettings(userSettings);
            releaseMicrophone();
            setMicFeedback(microphoneErrorMessage(err), 'error');
        }
    }

    function stopRecording() {
        isRecordingIntended = false;
        if (mediaRecorder && mediaRecorder.state === 'recording') {
            try { mediaRecorder.stop(); } catch (e) {}
        }
    }

    if (compPlayOriginalBtn) {
        compPlayOriginalBtn.addEventListener('click', async () => {
            if (lastOriginalSegmentSlice && shadAudio) {
                stopShadowing();
                userAudio?.pause();
                const token = ++comparisonPlaybackToken;
                const slice = { ...lastOriginalSegmentSlice };
                shadAudio.currentTime = slice.start;
                try { await shadAudio.play(); } catch (err) {
                    if (compAudioStatus) compAudioStatus.textContent = 'Lecture impossible. Réessayez.';
                    return;
                }
                if (compAudioStatus) compAudioStatus.textContent = 'Écoute du modèle';
                const stopAt = () => {
                    if (token !== comparisonPlaybackToken) return;
                    if (shadAudio.currentTime >= slice.end) {
                        shadAudio.pause();
                        if (compAudioStatus) compAudioStatus.textContent = 'Prêt à réécouter';
                    }
                    else requestAnimationFrame(stopAt);
                };
                requestAnimationFrame(stopAt);
            }
        });
    }
    if (compPlayUserBtn) {
        compPlayUserBtn.addEventListener('click', async () => {
            if (!userAudio || !lastUserAudioBlobUrl) return;
            if (!userAudio.paused) { userAudio.pause(); return; }
            stopShadowing();
            comparisonPlaybackToken++;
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
        if (compAudioStatus) compAudioStatus.textContent = playing ? 'Écoute de votre voix' : 'Prêt à réécouter';
    }
    if (userAudio) ['play', 'pause', 'ended'].forEach(event => userAudio.addEventListener(event, updateUserPlayback));
    if (compRetrySegBtn) {
        compRetrySegBtn.addEventListener('click', () => {
            if (lastRecordedSegmentIndex >= 0) { jumpToSegment(lastRecordedSegmentIndex); startShadowing(); }
        });
    }

    // ========================================================
    // SYNC CONTROLS (desktop ↔ drawer ↔ mobile)
    // ========================================================
    function syncSpeedUI(newSpeed) {
        if (shadSpeedInput) shadSpeedInput.value = newSpeed;
        if (shadSpeedVal) shadSpeedVal.textContent = parseFloat(newSpeed).toFixed(2) + 'x';
        if (drawerSpeed) drawerSpeed.value = newSpeed;
        if (drawerSpeedVal) drawerSpeedVal.textContent = parseFloat(newSpeed).toFixed(2) + 'x';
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

    function syncBeep(checked) {
        if (beepToggle) beepToggle.checked = checked;
        if (drawerBeep) drawerBeep.checked = checked;
    }

    function syncMicToggle(checked) {
        if (micRecordToggle) micRecordToggle.checked = checked;
        if (drawerMic) drawerMic.checked = checked;
        if (mobileMicBtn) {
            mobileMicBtn.classList.toggle('is-active', checked);
            mobileMicBtn.setAttribute('aria-pressed', String(checked));
            mobileMicBtn.setAttribute('aria-label', checked ? 'Désactiver le micro' : 'Activer le micro');
        }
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
        if ((hideTextToggle && hideTextToggle.checked) || (drawerHideText && drawerHideText.checked)) {
            shadTextDisplay.classList.add('text-hidden');
        }
        if (btnToggleFocus) btnToggleFocus.classList.toggle('active', userSettings.focusMode);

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
    async function handleMicToggle(checked) {
        syncMicToggle(checked);
        userSettings.micRecord = checked;
        saveSettings(userSettings);
        if (checked) {
            setMicFeedback('Autorisez le micro pour enregistrer votre répétition.');
            try {
                const stream = await ensureMicrophone();
                if (stream) {
                    syncAutoPause(true);
                    userSettings.autoPause = true;
                    saveSettings(userSettings);
                    setMicFeedback('Micro prêt. Votre voix sera enregistrée pendant la pause.');
                }
            } catch (e) {
                syncMicToggle(false);
                userSettings.micRecord = false;
                saveSettings(userSettings);
                releaseMicrophone();
                setMicFeedback(microphoneErrorMessage(e), 'error');
            }
        } else {
            releaseMicrophone();
            setMicFeedback('');
        }
    }

    [micRecordToggle, drawerMic].forEach(el => {
        if (el) el.addEventListener('change', () => handleMicToggle(el.checked));
    });
    if (mobileMicBtn) {
        mobileMicBtn.addEventListener('click', () => {
            const newState = !isMicEnabled();
            handleMicToggle(newState);
        });
    }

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
    if (btnToggleFocus) {
        btnToggleFocus.addEventListener('click', () => {
            userSettings.focusMode = !userSettings.focusMode;
            applyTypographySettings(); saveSettings(userSettings);
        });
    }
    if (btnCopyText) {
        btnCopyText.addEventListener('click', () => {
            if (shadWords.length > 0) {
                const fullText = shadSegments.map(s => s.text).join(' ');
                navigator.clipboard.writeText(fullText).then(() => showToast("Texte copié", APP_ICONS.clipboard))
                    .catch(() => showToast("Échec de la copie", APP_ICONS.warning));
            }
        });
    }

    function formatTime(seconds) {
        if (isNaN(seconds) || !isFinite(seconds) || seconds < 0) return '0:00';
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s.toString().padStart(2, '0')}`;
    }

    // ========================================================
    // LIBRARY
    // ========================================================
    sourceTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            closeLibraryPicker();
            sourceTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            if (tab.dataset.source === 'library') {
                sourceLibrary.classList.remove('hidden');
                sourceCustom.classList.add('hidden');
            } else {
                sourceLibrary.classList.add('hidden');
                sourceCustom.classList.remove('hidden');
            }
        });
    });

    async function initLibrary() {
        try {
            const resp = await fetch('audio/lessons.json');
            if (!resp.ok) throw new Error("HTTP " + resp.status);
            libraryLessons = await resp.json();
            populateLibrarySelect(libraryLessons);
            if (searchCountBadge) searchCountBadge.textContent = `${libraryLessons.length} textes`;
            const initialIdx = userSettings.lastLessonIndex && userSettings.lastLessonIndex < libraryLessons.length ? userSettings.lastLessonIndex : 0;
            if (libraryLessons.length > 0) {
                librarySelect.value = initialIdx;
                updatePreviewCard(libraryLessons[initialIdx]);
                libraryPickerTrigger.disabled = false;
            }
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
        lessons.forEach(l => {
            const opt = document.createElement('option');
            opt.value = libraryLessons.indexOf(l);
            opt.textContent = `${l.id}. ${l.title} (${l.duration})`;
            librarySelect.appendChild(opt);
        });
    }

    function updatePreviewCard(lesson) {
        if (!lesson) return;
        if (previewNum) previewNum.textContent = `Texte ${lesson.id}`;
        if (previewTitle) previewTitle.textContent = lesson.title;
        if (previewDuration) previewDuration.textContent = lesson.duration;
        if (previewWords) previewWords.textContent = `${lesson.wordsCount} mots`;
        if (libraryPickerTitle) libraryPickerTitle.textContent = `${lesson.id}. ${lesson.title} (${lesson.duration})`;
    }

    if (librarySelect) {
        librarySelect.addEventListener('change', () => {
            const idx = parseInt(librarySelect.value, 10);
            if (!isNaN(idx) && libraryLessons[idx]) updatePreviewCard(libraryLessons[idx]);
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
        renderLessonChoiceList(libraryPickerList, librarySearch?.value || '', parseInt(librarySelect.value, 10), index => {
            librarySelect.value = index;
            updatePreviewCard(libraryLessons[index]);
            closeLibraryPicker(true);
        }, 'Sélectionné');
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
    }

    function showLibrary() {
        closeLessonSwitcher();
        lessonLoadGeneration++;
        if (libraryStartBtn) { libraryStartBtn.disabled = false; libraryStartBtn.textContent = "Commencer l'entraînement"; }
        stopShadowing();
        handleMicToggle(false);
        userAudio?.pause();
        viewPlayer.classList.add('hidden');
        viewLibrary.classList.remove('hidden');
        shadControlsBar.classList.add('hidden');
        if (shadTextDisplay) shadTextDisplay.innerHTML = '';
        document.body.classList.remove('training-active');
        window.scrollTo({ top: 0, behavior: 'instant' });
    }

    async function loadLibraryLesson(index) {
        if (index < 0 || index >= libraryLessons.length) return;
        const lesson = libraryLessons[index];
        const request = ++lessonLoadGeneration;

        if (libraryStartBtn) { libraryStartBtn.disabled = true; libraryStartBtn.textContent = "Chargement…"; }
        if (lessonSwitcherFeedback) {
            lessonSwitcherFeedback.textContent = 'Chargement du texte…';
            lessonSwitcherFeedback.classList.remove('hidden');
        }

        try {
            const res = await fetch(lesson.jsonUrl);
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
            currentLessonIndex = index;
            currentLessonId = lesson.id;
            userSettings.lastLessonIndex = index;
            saveSettings(userSettings);
            filterOnlyStarred = false;
            closeLessonSwitcher(true);
            shadAudio.src = lesson.audioUrl;
            shadAudio.load(); // Reinitialize the audio element properly
            shadAudio.playbackRate = userSettings.speed;
            preloadLessonAudioBuffer(lesson.audioUrl, request);
            buildSegments(); renderText();

            if (activeLessonNum) activeLessonNum.textContent = `Texte ${lesson.id}`;
            if (activeLessonTitle) activeLessonTitle.textContent = lesson.title;
            if (prevLessonBtn) prevLessonBtn.disabled = (index === 0);
            if (nextLessonBtn) nextLessonBtn.disabled = (index === libraryLessons.length - 1);

            updateStarredCounter();
            showPlayer();

            setStatusReady();
            segmentTotalDisplay.textContent = shadSegments.length;
            shadAudio.addEventListener('loadedmetadata', updateTimelineUI, { once: true });
            shadCurrentSegmentIndex = 0;
            segmentCurrentDisplay.textContent = '1';
            highlightSegment(0);
        } catch (err) {
            if (request !== lessonLoadGeneration) return;
            if (lessonSwitcherFeedback) {
                lessonSwitcherFeedback.textContent = 'Texte indisponible. Votre séance actuelle est conservée.';
                lessonSwitcherFeedback.classList.remove('hidden');
            }
            showToast("Texte indisponible. Réessayez.", APP_ICONS.warning);
        } finally {
            if (request === lessonLoadGeneration && libraryStartBtn) { libraryStartBtn.disabled = false; libraryStartBtn.textContent = "Commencer l'entraînement"; }
        }
    }

    function closeLessonSwitcher(restoreFocus = false) {
        lessonSwitcher?.classList.add('hidden');
        lessonSwitcherTrigger?.setAttribute('aria-expanded', 'false');
        if (restoreFocus) lessonSwitcherTrigger?.focus();
    }

    function renderLessonChoiceList(list, search, selectedIndex, onChoose, selectedLabel) {
        if (!list) return;
        const query = search.toLocaleLowerCase().trim();
        list.replaceChildren();
        libraryLessons.forEach((lesson, index) => {
            if (query && !`${lesson.id} ${lesson.title}`.toLocaleLowerCase().includes(query)) return;
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'lesson-choice';
            button.dataset.lessonIndex = index;
            button.setAttribute('aria-current', String(index === selectedIndex));
            const number = document.createElement('span');
            number.className = 'lesson-choice-number';
            number.textContent = String(lesson.id).padStart(2, '0');
            const title = document.createElement('span');
            title.className = 'lesson-choice-title';
            title.textContent = lesson.title;
            const meta = document.createElement('span');
            meta.className = 'lesson-choice-meta';
            meta.textContent = index === selectedIndex ? selectedLabel : lesson.duration;
            button.append(number, title, meta);
            button.addEventListener('click', () => onChoose(index));
            list.append(button);
        });
        if (!list.childElementCount) {
            const empty = document.createElement('p');
            empty.className = 'lesson-switcher-feedback';
            empty.textContent = libraryLessons.length ? 'Aucun texte ne correspond.' : 'Bibliothèque indisponible. Vous pouvez importer un texte.';
            list.append(empty);
        }
        list.scrollTop = 0;
    }
    function renderLessonChoices() {
        renderLessonChoiceList(lessonSwitcherList, lessonSwitcherSearch?.value || '', currentLessonIndex, index => {
            if (index === currentLessonIndex) {
                lessonLoadGeneration++;
                if (libraryStartBtn) { libraryStartBtn.disabled = false; libraryStartBtn.textContent = "Commencer l'entraînement"; }
                closeLessonSwitcher(true);
            } else loadLibraryLesson(index);
        }, 'En cours');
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
        lessonSwitcherSearch.value = '';
        lessonSwitcherFeedback.classList.add('hidden');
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
            if (!isNaN(selectedIdx)) loadLibraryLesson(selectedIdx);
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
    if (prevLessonBtn) prevLessonBtn.addEventListener('click', () => { if (currentLessonIndex > 0) loadLibraryLesson(currentLessonIndex - 1); });
    if (nextLessonBtn) nextLessonBtn.addEventListener('click', () => { if (currentLessonIndex < libraryLessons.length - 1) loadLibraryLesson(currentLessonIndex + 1); });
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
                    wSpan.title = `Clic droit : écouter « ${w.text} »`;
                    wSpan.addEventListener('mousedown', (e) => {
                        if (e.button === 2) e.preventDefault();
                    });
                    wSpan.addEventListener('contextmenu', (e) => {
                        e.preventDefault();
                        e.stopPropagation();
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

    function clearActiveWordHighlight() {
        document.querySelectorAll('.word-span.is-active-word').forEach(el => el.classList.remove('is-active-word'));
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
        if ((!dur || isNaN(dur) || !isFinite(dur)) && currentLessonIndex >= 0 && libraryLessons[currentLessonIndex]) {
            dur = libraryLessons[currentLessonIndex].durationSec || 0;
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
        shadCurrentSegmentIndex = index;
        segmentLoopCounter = 0;
        if (shadIsPlaying) { stopShadowing(); startShadowing(); }
        else highlightSegment(index);
    }

    function stopShadowing() {
        stopWordSnippet(false);
        if (activeSegmentSource) {
            stopBufferSource(activeSegmentSource);
            activeSegmentSource = null;
        }
        playbackGeneration++;
        comparisonPlaybackToken++;
        shadIsPlaying = false;
        updatePlayButtonUI(false);
        shadAudio.pause();
        cancelAnimationFrame(shadAnimFrame);
        stopTimeUpdater();
        stopRecording();
        clearActiveWordHighlight();
        if (shadStatus) {
            shadStatus.className = 'status-bar';
            shadStatusText.textContent = 'En pause';
            if (statusIcon) statusIcon.innerHTML = APP_ICONS.pause;
            shadProgress.style.width = '0%';
            countdownTimer.classList.add('hidden');
        }
    }

    function startShadowing() {
        stopWordSnippet(false);
        comparisonPlaybackToken++;
        userAudio?.pause();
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
            stopShadowing();
            shadStatusText.textContent = "Terminé ! Bravo";
            if (statusIcon) statusIcon.innerHTML = APP_ICONS.trophy;
            shadStatus.className = "status-bar state-done";
            showToast("Leçon terminée", APP_ICONS.success);
            return;
        }
        const seg = shadSegments[index];
        const isWordMode = userSettings.granularity === 'word';
        const wordBounds = isWordMode ? getSegmentWordBounds(seg) : null;
        const playStart = isWordMode ? wordBounds.start : seg.start;
        const getPlayEnd = () => {
            const rawEnd = isWordMode ? wordBounds.end : seg.end;
            return Number.isFinite(shadAudio.duration) ? Math.min(shadAudio.duration, rawEnd) : rawEnd;
        };
        lastOriginalSegmentSlice = { start: playStart, end: getPlayEnd() };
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
                    lastOriginalSegmentSlice = { start: playStart, end: endSec };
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
                    lastOriginalSegmentSlice = { start: playStart, end: getPlayEnd() };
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
        playBeep();
        const isRecording = isMicEnabled();
        if (isRecording) {
            startRecording(index, generation);
            shadStatus.className = "status-bar state-recording";
            shadStatusText.textContent = "À vous ! (Enregistrement)";
            if (statusIcon) statusIcon.innerHTML = APP_ICONS.mic;
        } else {
            shadStatus.className = "status-bar state-speaking";
            shadStatusText.textContent = "À vous !";
            if (statusIcon) statusIcon.innerHTML = APP_ICONS.speaker;
        }
        countdownTimer.classList.remove('hidden');
        const mult = parseFloat(userSettings.pauseMult);
        const duration = Math.max(1.0, (seg.end - seg.start) * mult);
        const pauseStartTime = performance.now();
        const pauseDurationMs = duration * 1000;

        const updateProgress = () => {
            if (!shadIsPlaying || generation !== playbackGeneration) return;
            const elapsed = performance.now() - pauseStartTime;
            shadProgress.style.width = Math.min(100, (elapsed / pauseDurationMs) * 100) + '%';
            countdownTimer.textContent = Math.max(0, (pauseDurationMs - elapsed) / 1000).toFixed(1) + 's';
            if (elapsed < pauseDurationMs) {
                shadAnimFrame = requestAnimationFrame(updateProgress);
            } else {
                stopRecording();
                shadProgress.style.width = '0%';
                countdownTimer.classList.add('hidden');
                if (isRecording) {
                    stopShadowing();
                    return;
                }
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
            if (settingsDrawer && settingsDrawer.classList.contains('open')) { closeDrawer(); return; }
            if (settingsModal && !settingsModal.classList.contains('hidden')) { closeModal(settingsModal); return; }
            if (!shortcutsModal.classList.contains('hidden')) { closeModal(shortcutsModal); return; }
            if (shadIsPlaying) { stopShadowing(); return; }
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
                if (currentLessonIndex > 0) loadLibraryLesson(currentLessonIndex - 1);
                break;
            case 'ArrowDown':
                e.preventDefault();
                if (currentLessonIndex < libraryLessons.length - 1) loadLibraryLesson(currentLessonIndex + 1);
                break;
            case 'KeyR':
                e.preventDefault();
                handleReplaySeg();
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
