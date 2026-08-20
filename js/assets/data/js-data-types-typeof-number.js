var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'<h1>JavaScript typeof</h1>',
'',
'<p id="demo1"></p>',
'<p id="demo2"></p>',
'<p id="demo3"></p>',
'',
'<script>',
'document.getElementById("demo1").innerHTML = typeof 2;      //Returns "number"',
'document.getElementById("demo2").innerHTML = typeof 2.2;    // Returns "number"',
'document.getElementById("demo3").innerHTML = typeof (2);  // Returns "number"',
'</script>',
'',
'</body>',
'</html>'
].join('\n');