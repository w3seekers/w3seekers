var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript Arrays</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
'const mobiles = ["Apple", "Samsung", "Google"];',
'',
'mobiles.splice(2, 0, "Motorola", "Nokia");',
'document.getElementById("demo").innerHTML = mobiles;',
'</script>',
'',
'</body>',
'</html>'
].join('\n');