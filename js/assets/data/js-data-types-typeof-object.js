var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'<h1>JavaScript typeof</h1>',
'',
'<p id="demo1"></p>',
'<p id="demo2"></p>',
'',
'<script>',
'document.getElementById("demo1").innerHTML = typeof {fname:"John", lname:"Doe", age:24};      // Returns "object"',
'document.getElementById("demo2").innerHTML = typeof ["dog","cat","cow"];  // Returns "object"',
'</script>',
'',
'</body>',
'</html>'
].join('\n');