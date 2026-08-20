var content = [
'<!DOCTYPE html>',
'<html>',
'<body onbeforeunload="return myFunction()">',
'',
'<h1>The onbeforeunload Event Attribute</h1>',
'',
'<p>Try to close this window, press F5 or click on the link below to invoke the onbeforeunload event.</p>',
'<a href="https://www.google.com" >click me!</a>',
'',
'<script>',
'function myFunction() {',
'  return "You are trying to leave this page!";',
'}',
'</script>',
'',
'</body>',
'</html>'
].join('\n');