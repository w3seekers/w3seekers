var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript Date and Time Methods</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
'const x = new Date();',
'const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];',
'',
'document.getElementById("demo").innerHTML = days[x.getDay()];',
'</script>',
'',
'</body>',
'</html>'
].join('\n');
