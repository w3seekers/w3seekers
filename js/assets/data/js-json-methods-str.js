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
'const obj = {name:"John", age:24};',
'const srt = JSON.stringify(obj);',
'',
'document.getElementById("demo").innerHTML = srt;',
'</script>',
'',
'</body>',
'</html>'
].join('\n');