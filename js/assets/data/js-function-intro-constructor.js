var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript Function</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
'const myFunction = new Function("a", "b", "return a * b");',
'document.getElementById("demo").innerHTML = myFunction(2, 3);',
'</script>',
'',
'</body>',
'</html>'
].join('\n');