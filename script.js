function runCode() {
const htmlCode = document.getElementById('html-code').value;
const cssCode = document.getElementById('css-code').value;
const jsCode = document.getElementById('js-code').value;

document.getElementById('output').srcdoc = `
<html>
<head><style>${cssCode}</style></head>
<body>
${htmlCode}
<script>${jsCode}<\/script>
</body>
</html>`;
}