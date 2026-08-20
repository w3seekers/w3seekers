var content = [
'<!DOCTYPE html>',
'<html>',
'<body>',
'',
'<h1>The Global data-* Attribute</h1>',
'',
'<p id="p1" data-userName="John Doe">This is a data-X example</p>',
'',
`<input type="button" value="Show name" onclick="alert(document.getElementById('p1').getAttribute('data-userName')); ">`,
'',
'</body>',
'</html>'
].join('\n');