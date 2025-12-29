export const printElement = (elementId) => {
    const originalElement = document.getElementById(elementId);
    if (!originalElement) {
        console.error(`Print element not found: ${elementId}`);
        return;
    }

    // Create a hidden iframe
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    // Get the iframe's document
    const doc = iframe.contentWindow.document;

    // 1. Copy Styles (Link and Style tags)
    // In Vite dev, styles might be in <style> tags injected by Vite.
    const styles = document.querySelectorAll('style, link[rel="stylesheet"]');
    styles.forEach((node) => {
        doc.head.appendChild(node.cloneNode(true));
    });

    // 2. Clone the Content
    const clone = originalElement.cloneNode(true);

    // 3. Handle Canvas Elements (Manual copy required)
    // cloneNode does not copy canvas content. We must copy it manually.
    const originalCanvases = originalElement.querySelectorAll('canvas');
    const clonedCanvases = clone.querySelectorAll('canvas');

    originalCanvases.forEach((orig, index) => {
        const dest = clonedCanvases[index];
        const ctx = dest.getContext('2d');
        ctx.drawImage(orig, 0, 0);
    });

    doc.body.appendChild(clone);

    // 4. Print
    // Give some time for styles to apply and images/fonts to load
    setTimeout(() => {
        iframe.contentWindow.focus();
        iframe.contentWindow.print();

        // Remove iframe after user interacts with print dialog (or after delay)
        // We can't know exactly when they are done, but removing after 1s determines cleanup
        // Note: Safari/Chrome might stop script execution during print dialog.
        // Usually safe to leave it or remove on next interaction. 
        // We'll remove it after a generous delay or not remove it immediately.
        setTimeout(() => {
            document.body.removeChild(iframe);
        }, 2000);
    }, 500);
};
