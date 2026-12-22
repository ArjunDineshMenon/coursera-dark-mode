(() => {
    const setting = 'darkModeEnabled';
    const theme = {
        brightness: 100,
        contrast: 100,
        sepia: 0,
        darkSchemeBackgroundColor: '#15181f',
        darkSchemeTextColor: '#e5e8ef',
        scrollbarColor: 'auto',
        selectionColor: 'auto',
    };

    DarkReader.setFetchMethod(async (url) => {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Unable to load theme resource (${response.status})`);
        }
        return response;
    });

    function apply(enabled) {
        if (enabled === true) {
            DarkReader.enable(theme);
        } else if (DarkReader.isEnabled()) {
            DarkReader.disable();
        }
    }

    let receivedChange = false;
    chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'local' && setting in changes) {
            receivedChange = true;
            apply(changes[setting].newValue);
        }
    });

    chrome.storage.local.get(setting).then((values) => {
        if (!receivedChange) {
            apply(values[setting]);
        }
    }).catch((error) => console.error('Coursera dark mode could not start.', error));
})();
