var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>JavaScript Hoisting</h1>',
'',
'<p id="demo"></p>',
'',
'<script>',
'var x;  // Declare x',
'x = 2; // Assign 2 to x',
'',
'document.getElementById("demo").innerHTML = x; // Displaying x',
'</script>',
'',
'</body>',
'</html>'
].join('\n');