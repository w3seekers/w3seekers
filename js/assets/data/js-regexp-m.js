var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript Regular Expression</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
'let x = "Hello \\nWorld! \\nok and Hello \\nEarth! ok";',
'',
'document.getElementById("demo").innerHTML = x.match(/^ok/m);',
'</script>',
'',
'</body>',
'</html>'
].join('\n');