var content = [
'<!DOCTYPE html>',
'<html>',
'<body onbeforeprint="myFunction()">',
'',
'<h1>The onbeforeprint Event Attribute</h1>',
'',
'<p>Try to print this document</p>',
'<p><b>Tip:</b> Keyboard shortcuts, such as Ctrl+P sets the page to print.</p>',
'',
'<script>',
'function myFunction() {',
'  alert("You are trying to print this document!");',
'}',
'</script>',
'',
'</body>',
'</html>'
].join('\n');