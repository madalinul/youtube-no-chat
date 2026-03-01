(() => {
    function clickShowHideButton() {
        const chatFrame = document.querySelector('ytd-live-chat-frame#chat');
        if (!chatFrame) return;

        const showHide = chatFrame.querySelector('#show-hide-button');
        if (!showHide) return;

        const targets = showHide.querySelectorAll(
            'button, ytd-toggle-button-renderer, yt-button-shape, [role="button"]',
        );
        if (targets.length > 0) {
            targets[0].click();
        } else {
            showHide.click();
        }
    }

    function isChatCollapsed() {
        const chatFrame = document.querySelector('ytd-live-chat-frame#chat');
        return chatFrame && chatFrame.hasAttribute('collapsed');
    }

    function handleFullscreenChange() {
        chrome.storage.sync.get({ fullscreenOnly: false }, ({ fullscreenOnly }) => {
            if (!fullscreenOnly) return;

            const isFullscreen = !!document.fullscreenElement;

            if (isFullscreen && !isChatCollapsed()) {
                clickShowHideButton();
            } else if (!isFullscreen && isChatCollapsed()) {
                clickShowHideButton();
            }
        });
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange);

    const observer = new MutationObserver(() => {
        chrome.storage.sync.get({ fullscreenOnly: false }, ({ fullscreenOnly }) => {
            if (!fullscreenOnly) return;

            const player = document.querySelector('ytd-watch-flexy');
            if (!player) return;

            const isYtFullscreen = player.hasAttribute('fullscreen');

            if (isYtFullscreen && !isChatCollapsed()) {
                clickShowHideButton();
            } else if (!isYtFullscreen && isChatCollapsed()) {
                clickShowHideButton();
            }
        });
    });

    function startObserving() {
        const player = document.querySelector('ytd-watch-flexy');
        if (player) {
            observer.observe(player, { attributes: true, attributeFilter: ['fullscreen'] });
        }
    }

    startObserving();
    window.addEventListener('yt-navigate-finish', startObserving);
})();
