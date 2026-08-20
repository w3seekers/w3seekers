var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript HTML DOM</h1>',
'',
'<h2 id="input">This is Heading</h2>',
'<p id="output"></p>',
'',
'<script>',
'let x = document.getElementById("input").innerText;',
'',
'document.getElementById("output").innerHTML = x;',
'</script>',
'',
'</body>',
'</html>'
].join('\n');