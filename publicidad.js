(() => {
    const placement = document.getElementById('publicidad-portada');
    if (new URLSearchParams(window.location.search).get('vista-anuncio') === '1') {
        const preview = document.getElementById('publicidad-plantilla');
        placement.replaceChildren(preview.content.cloneNode(true));
        placement.hidden = false;
        return;
    }

    const publisher = document.querySelector('meta[name="google-adsense-account"]').content.trim();
    const slot = placement.querySelector('.adsbygoogle');
    if (!/^ca-pub-\d{16}$/.test(publisher) || !/^\d+$/.test(slot.dataset.adSlot)) return;

    const loader = document.createElement('script');
    loader.async = true;
    loader.crossOrigin = 'anonymous';
    loader.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + publisher;
    loader.onload = () => {
        slot.dataset.adClient = publisher;
        placement.hidden = false;
        try {
            (window.adsbygoogle ||= []).push({});
        } catch {
            placement.hidden = true;
        }
    };
    document.head.append(loader);
})();
