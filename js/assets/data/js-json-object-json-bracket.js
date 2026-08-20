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
`const jsonObj = '{"name":"John", "age":24, "eligible":true}';`,
'const obj = JSON.parse(jsonObj);',
'',
'document.getElementById("demo").innerHTML = obj["name"];',
'</script>',
'',
'</body>',
'</html>'
].join('\n');