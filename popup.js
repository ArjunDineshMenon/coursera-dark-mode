const toggle = document.querySelector('#dark-mode');
const status = document.querySelector('#status');
const setting = 'darkModeEnabled';
let savedEnabled = false;

function showPreference(enabled) {
    savedEnabled = enabled === true;
    toggle.checked = savedEnabled;
    status.textContent = savedEnabled ? 'On across Coursera' : 'Off across Coursera';
}

let receivedChange = false;
chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && setting in changes) {
        receivedChange = true;
        showPreference(changes[setting].newValue);
    }
});

chrome.storage.local.get(setting).then((values) => {
    if (!receivedChange) {
        showPreference(values[setting]);
    }
    toggle.disabled = false;
}).catch(() => {
    status.textContent = 'Couldn’t load the preference. Reopen the extension to retry.';
});

toggle.addEventListener('change', async () => {
    const enabled = toggle.checked;
    try {
        await chrome.storage.local.set({[setting]: enabled});
    } catch {
        toggle.checked = savedEnabled;
        status.textContent = 'Couldn’t save the preference. Try again.';
    }
});
