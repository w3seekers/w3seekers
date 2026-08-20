var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript ES2020</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
'const notAFunction = null;',
'',
'document.getElementById("demo").innerHTML = notAFunction?.();',
'</script>',
'',
'</body>',
'</html>'
].join('\n');