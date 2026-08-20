var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript ES5</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
`const x = '{"name":"John", "age":24}';`,
'const obj = JSON.parse(x);',
'',
'document.getElementById("demo").innerHTML = obj.name;',
'</script>',
'',
'</body>',
'</html>'
].join('\n');