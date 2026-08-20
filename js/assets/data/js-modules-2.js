var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript Modules</h1>',
'',
'<p id="demo"></p>',
'',
'<script type="module">',
'import user from "./user-default.js";',
'',
'document.getElementById("demo").innerHTML = user();',
'</script>',
'',
'</body>',
'</html>'
].join('\n');