const toggle = document.getElementById('toggle');
const fullscreenToggle = document.getElementById('fullscreenToggle');
const status = document.getElementById('status');

function updateStatus(enabled, fullscreenOnly) {
    if (fullscreenOnly) {
        status.textContent = 'Chat hidden in fullscreen';
    } else if (enabled) {
        status.textContent = 'Chat is always hidden';
    } else {
        status.textContent = 'Chat is visible';
    }
}

chrome.storage.sync.get({ enabled: true, fullscreenOnly: false }, ({ enabled, fullscreenOnly }) => {
    toggle.checked = enabled;
    fullscreenToggle.checked = fullscreenOnly;
    updateStatus(enabled, fullscreenOnly);
});

toggle.addEventListener('change', () => {
    const enabled = toggle.checked;
    if (enabled) {
        fullscreenToggle.checked = false;
        chrome.storage.sync.set({ enabled, fullscreenOnly: false });
    } else {
        chrome.storage.sync.set({ enabled });
    }
    updateStatus(enabled, fullscreenToggle.checked);
});

fullscreenToggle.addEventListener('change', () => {
    const fullscreenOnly = fullscreenToggle.checked;
    if (fullscreenOnly) {
        toggle.checked = false;
        chrome.storage.sync.set({ fullscreenOnly, enabled: false });
    } else {
        chrome.storage.sync.set({ fullscreenOnly });
    }
    updateStatus(toggle.checked, fullscreenOnly);
});
