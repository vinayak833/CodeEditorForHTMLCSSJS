const htmlEditor = document.getElementById("html-code");
const cssEditor = document.getElementById("css-code");
const jsEditor = document.getElementById("js-code");
const output = document.getElementById("output");

// Run Code
function runCode() {

    const htmlCode = htmlEditor.value;
    const cssCode = cssEditor.value;
    const jsCode = jsEditor.value;

    output.srcdoc = `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                ${cssCode}
            </style>
        </head>
        <body>

            ${htmlCode}

            <script>
                ${jsCode}
            <\/script>

        </body>
        </html>
    `;
}

// Auto Run
htmlEditor.addEventListener("input", runCode);
cssEditor.addEventListener("input", runCode);
jsEditor.addEventListener("input", runCode);

// Reset
function resetCode(){

    if(confirm("Clear all code?")){

        htmlEditor.value = "";
        cssEditor.value = "";
        jsEditor.value = "";

        runCode();
    }
}

// Download Helper
function downloadFile(filename, content){

    const blob = new Blob(
        [content],
        {type:"text/plain"}
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(link.href);
}

// Download Project
function downloadFiles(){

    downloadFile(
        "index.html",
        htmlEditor.value
    );

    downloadFile(
        "style.css",
        cssEditor.value
    );

    downloadFile(
        "script.js",
        jsEditor.value
    );
}

// Fullscreen Preview
function fullscreenPreview(){

    if(output.requestFullscreen){
        output.requestFullscreen();
    }
    else if(output.webkitRequestFullscreen){
        output.webkitRequestFullscreen();
    }
    else if(output.msRequestFullscreen){
        output.msRequestFullscreen();
    }
}

// Default Sample
window.onload = () => {

    htmlEditor.value =
`<h1>Hello World</h1>
<p>Welcome to Online Code Editor</p>`;

    cssEditor.value =
`body{
    text-align:center;
    font-family:Arial;
}

h1{
    color:blue;
}`;

    jsEditor.value =
`console.log("Hello World");`;

    runCode();
};
