document.addEventListener('DOMContentLoaded', () => {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const targetId = header.getAttribute('data-target');
            const content = document.getElementById(targetId);

            accordionHeaders.forEach(otherHeader => {
                const otherTargetId = otherHeader.getAttribute('data-target');
                const otherContent = document.getElementById(otherTargetId);
                
                if (otherContent !== content && otherContent.style.maxHeight) {
                    otherContent.style.maxHeight = null;
                }
            });

            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
});