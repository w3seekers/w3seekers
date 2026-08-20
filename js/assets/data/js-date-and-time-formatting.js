var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript Date and Time</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
'const x = new Date();',
'const fullDate = x.getDate() + "/" + x.getMonth() + "/" + x.getFullYear();',
'',
'document.getElementById("demo").innerHTML = fullDate;',
'</script>',
'',
'</body>',
'</html>'
].join('\n');