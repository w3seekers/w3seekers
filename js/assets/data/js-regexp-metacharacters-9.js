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
'let x = "^&$|√π÷";',
'',
'document.getElementById("demo").innerHTML = x.match(/[&$√|π^]/g);',
'</script>',
'',
'</body>',
'</html>'
].join('\n');