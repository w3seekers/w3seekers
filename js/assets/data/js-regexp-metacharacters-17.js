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
'let x = "123456123456789";',
'',
'document.getElementById("demo").innerHTML = x.match(/[1-4]{1,2}/g);',
'</script>',
'',
'</body>',
'</html>'
].join('\n');