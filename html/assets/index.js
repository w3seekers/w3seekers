

var delay;
/* Initialize CodeMirror editor with a nice html5 canvas demo.*/
var editor = CodeMirror.fromTextArea(document.getElementById('sourceCode'), {
		lineNumbers: true,
		lineWrapping: true,
		mode: "text/html",
		theme: "twilight"
});
editor.on("change", function() {
  clearTimeout(delay);
  delay = setTimeout(updatePreview, 300);
});

function updatePreview() {
  var previewFrame = document.getElementById('preview');
  var preview =  previewFrame.contentDocument ||  previewFrame.contentWindow.document;
  preview.open();
  preview.write(editor.getValue());
  preview.close();
}
setTimeout(updatePreview, 300);


/*size*/
var elementPreview = document.getElementById("preview")
function PreviewWH() {
	document.getElementById("resW").innerText = elementPreview.offsetWidth + " × " + elementPreview.offsetHeight;; 
} 
window.onresize = PreviewWH()
new ResizeObserver(PreviewWH).observe(elementPreview);



/*loader*/

/*Download file*/
document.getElementById('save-file').onclick = function(e)
{
var url = window.location.pathname;


var urlFileName = url.substring(url.lastIndexOf('/')+1);

    var fname = prompt('Save As: Enter a file name', urlFileName);
    if (fname) {
        saveAsFile(fname, editor.getValue());
    }
}

function saveAsFile(filename, data)
{
    var blob = new Blob([data], {type: 'text/html'});

    if (window.navigator.msSaveOrOpenBlob) {
        window.navigator.msSaveBlob(blob, filename);

        return;
    }

    var elem = window.document.createElement('a');
    elem.href = window.URL.createObjectURL(blob);
    elem.download = filename;
    document.body.appendChild(elem);

    elem.click();
    document.body.removeChild(elem);

    window.URL.revokeObjectURL(blob);
}

/**/
window.onbeforeunload = function(e)
{
  if (e) {
/*    // Cancel the event*/
    e.preventDefault();
/*    // Chrome requires returnValue to be set*/
    e.returnValue = '';
  }

  return 'Are you sure want to exit?';
};






/* shortcut keys for desktop

document.onkeyup = function(e)
{
    e.preventDefault();

    // e.keyCode is deprecated from web standard and replaced with e.key
    var theChar = null;
    if (e.key !== undefined) {
        theChar = e.key.toUpperCase();
    }
    if (!theChar) {
        // Fallback to old standard
        theChar = String.fromCharCode(e.keyCode).toUpperCase();
    }

    if (e.ctrlKey && e.shiftKey && theChar == 'O') {
        document.getElementById('menu-open-file').click();
    }

    if (e.ctrlKey && e.shiftKey && theChar == 'S') {
        document.getElementById('menu-save-file').click();
    }

    if (e.ctrlKey && e.shiftKey && theChar == 'B') {
        document.getElementById('menu-word-wrap').click();
    }

    if (e.ctrlKey && e.shiftKey && theChar == 'E') {
        document.getElementById('menu-show-editor').click();
    }

    if (e.ctrlKey && e.shiftKey && theChar == 'W') {
        document.getElementById('menu-show-preview').click();
    }

    if (e.ctrlKey && e.shiftKey && theChar == 'P') {
        document.getElementById('menu-manual-preview').click();
    }

    if (e.ctrlKey && e.shiftKey && theChar == 'U') {
        updatePreview(cm.getValue());
    }
}


*/

	
/*copyright*/
document.getElementById("copyright").innerHTML = "2021";