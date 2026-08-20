var content = [
'<!DOCTYPE html>',
'<html>',
'<body onafterprint="myFunction()">',
'',
'<h1>The onafterprint Event Attribute</h1>',
'',
'<p>Try to print this document</p>',
'<p><b>Tip:</b> Keyboard shortcuts, such as Ctrl+P sets the page to print.</p>',
'',
'<script>',
'function myFunction() {',
'  alert("This document is now being printed");',
'}',
'</script>',
'',
'</body>',
'</html>'
].join('\n');