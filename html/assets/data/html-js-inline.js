var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<output id="demo"></output>',
'',
`<button onclick="document.getElementById('demo').innerHTML = 'Hello World';">Click me!</button>`,
'',
'<script>',
'function myFunction(){',
'  document.getElementById("demo").innerHTML = "Hello World";',
'}',
'</script>',
'',
'</body>',
'</html>'
].join('\n');