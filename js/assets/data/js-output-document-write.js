var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The document.write()</h1>',
'',
'<p>My first paragraph.</p>',
'',
'<p>You should not call <b>document.write()</b> after the document has finished loading otherwise it will overwrite the whole document.</p>',
'',
'<script>',
'  document.write(2 + 2);',
'</script>',
'',
'</body>',
'</html>'
].join('\n');