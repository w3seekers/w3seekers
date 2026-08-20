var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript Strict Mode</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
'"use strict";',
'let x = "\010";',
'',
'document.getElementById("demo").innerHTML = x;',
'</script>',
'',
'</body>',
'</html>'
].join('\n');