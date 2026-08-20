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
`const jsonArr = '["Apple", "Samsung", "Google"]';`,
'const arr = JSON.parse(jsonArr);',
'',
'document.getElementById("demo").innerHTML = arr[1];',
'</script>',
'',
'</body>',
'</html>'
].join('\n');
