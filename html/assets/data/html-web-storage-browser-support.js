var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<output id="demo"></output>',
'',
'<script>',
'if(typeof(Storage)!=="undefined") {',
'  document.getElementById("demo").innerHTML = "Your browser supports the Web Storage.";',
'}',
'else{',
'  document.getElementById("demo").innerHTML = "Sorry, your browser does not support Web Storage";',
'}',
'</script>',
'',
'</body>',
'</html>'
].join('\n');