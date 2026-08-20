var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript Loops</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
'const mobiles = ["Apple", "Samsung", "Google", "Motorola", "Nokia"];',
'let x = "";',
'',
'\ for (let [index, elem] of mobiles.entries()) {\',
'  x += index + " - " + elem + "<br>";',
'}',
'',
'document.getElementById("demo").innerHTML = x;',
'</script>',
'',
'</body>',
'</html>'
].join('\n');