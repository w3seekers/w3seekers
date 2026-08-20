var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript JSON</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
`const json = '{"name":"John", "age":24}';`,
'const obj = JSON.parse(json);',
'',
'document.getElementById("demo").innerHTML = obj.name;',
'</script>',
'',
'</body>',
'</html>'
].join('\n');