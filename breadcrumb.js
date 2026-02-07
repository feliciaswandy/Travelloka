document.addEventListener('DOMContentLoaded', function(){
    try {
        const s = document.querySelector('script[type="application/ld+json"]');
        if (!s) return;
        const ld = JSON.parse(s.textContent);
        if (!ld || ld['@type'] !== 'BreadcrumbList') return;
        const list = ld.itemListElement || [];
        const container = document.querySelector('div[aria-label="Breadcrumb"]');
        if (!container) return;
        const html = list.map(i => {
            const href = (i.item && i.item['@id']) || '#';
            const name = (i.item && i.item.name) || '';
            return `<a href="${href}" style="color:inherit;text-decoration:none;margin-right:6px">${name}</a>`;
        }).join(' › ');
        container.innerHTML = html;
    } catch (e) {
        console.error('Render breadcrumb error', e);
    }
});
