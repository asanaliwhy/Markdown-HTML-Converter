const markDown = document.getElementById("markdown-input");
const rawHTML = document.getElementById("html-output");
const preview = document.getElementById("preview");

const convertMarkdown = () => {
    let value = markDown.value;
    const lines = value.split('\n');

    const processedLines = lines.map(line => {
        let html = line;

        // 1. Headings
        html = html.replace(/^(#{1,6})\s+(.+)$/g, (match, hashes, text) => {
            return `<h${hashes.length}>${text}</h${hashes.length}>`;
        });

        // 2. Blockquotes
        html = html.replace(/^>\s+(.+)$/g, '<blockquote>$1</blockquote>');

        // 3. Bold (use .+? instead of [^*]+ and [^_]+)
        html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/__(.+?)__/g, '<strong>$1</strong>');

        // 4. Italics (use .+? instead of [^*]+ and [^_]+)
        html = html.replace(/\*(.+?)\*/g, '<em>$1</em>');
        html = html.replace(/_(.+?)_/g, '<em>$1</em>');

        // 5. Images and Links
        html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">');
        html = html.replace(/\[([^\]]*)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

        return html;
    });

    const result = processedLines.join('');
    rawHTML.textContent = result;
    preview.innerHTML = result;

    return result;
};
markDown.addEventListener("input", convertMarkdown);
