var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<output id="demo"></output>',
'',
'<script>',
'// Storing Value',
'localStorage.setItem("fullname", "John Doe");',
'',
'// Retrieve',
'document.getElementById("demo").innerHTML = localStorage.getItem("fullname");',
'</script>',
'',
'</body>',
'</html>'
].join('\n');