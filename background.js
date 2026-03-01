const HIDE_CHAT_FUNC = () => {
    const chatFrame = document.querySelector('ytd-live-chat-frame#chat');
    if (!chatFrame || chatFrame.hasAttribute('collapsed')) return;

    const showHide = chatFrame.querySelector('#show-hide-button');
    if (showHide) {
        const targets = showHide.querySelectorAll(
            'button, ytd-toggle-button-renderer, yt-button-shape, [role="button"]',
        );
        if (targets.length > 0) {
            targets[0].click();
        } else {
            showHide.click();
        }
    }
};

function hideChatOnTab(tabId, retriesLeft = 20) {
    chrome.storage.sync.get(
        { enabled: true, fullscreenOnly: false },
        ({ enabled, fullscreenOnly }) => {
            if (fullscreenOnly) return;
            if (!enabled) return;

            chrome.scripting
                .executeScript({
                    target: { tabId },
                    func: HIDE_CHAT_FUNC,
                })
                .catch(() => {});

            if (retriesLeft > 0) {
                setTimeout(() => hideChatOnTab(tabId, retriesLeft - 1), 1500);
            }
        },
    );
}

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (
        tab.url &&
        tab.url.includes('youtube.com/watch') &&
        (changeInfo.status === 'complete' || changeInfo.url)
    ) {
        setTimeout(() => hideChatOnTab(tabId), 2000);
    }
});

const SHOW_CHAT_FUNC = () => {
    const chatFrame = document.querySelector('ytd-live-chat-frame#chat');
    if (!chatFrame || !chatFrame.hasAttribute('collapsed')) return;

    const showHide = chatFrame.querySelector('#show-hide-button');
    if (showHide) {
        const targets = showHide.querySelectorAll(
            'button, ytd-toggle-button-renderer, yt-button-shape, [role="button"]',
        );
        if (targets.length > 0) {
            targets[0].click();
        } else {
            showHide.click();
        }
    }
};

chrome.storage.onChanged.addListener((changes) => {
    if (changes.enabled && changes.enabled.newValue) {
        chrome.tabs.query(
            { url: '*://www.youtube.com/*', active: true, currentWindow: true },
            (tabs) => {
                for (const tab of tabs) {
                    hideChatOnTab(tab.id);
                }
            },
        );
    }

    if (changes.enabled && !changes.enabled.newValue) {
        chrome.tabs.query(
            { url: '*://www.youtube.com/*', active: true, currentWindow: true },
            (tabs) => {
                for (const tab of tabs) {
                    chrome.scripting
                        .executeScript({ target: { tabId: tab.id }, func: SHOW_CHAT_FUNC })
                        .catch(() => {});
                }
            },
        );
    }
});
